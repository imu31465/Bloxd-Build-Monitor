# Changed — Bundle Modifications Report (Part 013 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `13 / 76` (**309** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L24-L26` → after: `L33-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L33-L36) · [Before (L24-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L24-L26)

```diff
-     function wW(WW) {
-       return Math.pow(WW, EW.h)
-     }
+       function IC() {
+         const CC = null !== QC && void 0 !== QC ? QC : "Rested Speed";
+         vC.gameBridge.send("wakeUp", BC ? CC : null), MC.current = null, lC(!1), xC(null), uC(1), SC(!1), sC(!1)
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L28-L30` → after: `L38-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L38-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L38-L187) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L28-L30)

```diff
-     function tW(WW) {
-       return WW <= .0031308 ? 12.92 * WW : 1.055 * Math.pow(WW, .41666) - .055
-     }
+       function eC() {
+         return !jC && (IC(), !0)
+       }
+       return (0, aC.h)("PlayerPhysicsTypeUpdate", (CC => {
+         CC !== MC.current && (MC.current = CC, CC === AC.k.SLEEPING ? (TC.current || (ZC.current = vC.gameBridge.lookup("cameraZoom", null), TC.current = !0), UC.current = !0, vC.gameBridge.send("setCameraZoom", 3), lC(!0), uC(function() {
+           for (const CC of vC.gameBridge.lookup("blocksStandingOn", null)) {
+             if (kC.c.leafBeds.includes(CC)) return console.log(`Found leaf bed: ${CC}`), 1;
+             if (kC.c.woolBeds.includes(CC)) return console.log(`Found woold bed: ${CC}`), 2;
+             if (kC.c.strongBeds.includes(CC)) return console.log(`Found strong bed ${CC}`), 3
+           }
+           return 1
+         }())) : (TC.current = !1, lC(!1), xC(null), uC(1)))
+       })), (0, PC.useEffect)((() => () => {
+         (0, LC.t)(EC)
+       }), []), (0, PC.useEffect)((() => {
+         DC ? (0, LC.w)(EC) : ((0, LC.t)(EC), UC.current && (vC.gameBridge.send("setCameraZoom", ZC.current), UC.current = !1))
+ ... (134 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L33-L191` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L190) · [Before (L33-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L33-L191)

```diff
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         this.r = WW, this.g = iW, this.b = OW
-       }
-       toString() {
-         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
-       }
-       getClassName() {
-         return "Color3"
-       }
-       getHashCode() {
-         let WW = 255 * this.r | 0;
-         return WW = 397 * WW ^ 255 * this.g, WW = 397 * WW ^ 255 * this.b, WW
-       }
-       toArray(WW) {
- ... (143 more removed lines; see GitHub link above)
+         this.lostAtMs = null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L193-L197` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L192-L193) · [Before (L193-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L193-L197)

```diff
-       toHexString() {
-         const WW = Math.round(255 * this.r),
-           iW = Math.round(255 * this.g),
-           OW = Math.round(255 * this.b);
-         return "#" + (0, NW.ToHex)(WW) + (0, NW.ToHex)(iW) + (0, NW.ToHex)(OW)
+       update(CC, DC) {
+         return CC ? (this.lostAtMs = null, !1) : (this.lostAtMs ??= DC, DC - this.lostAtMs >= 250)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L199-L324` → after: `L195-L196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L195-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L195-L196) · [Before (L199-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L199-L324)

```diff
-       fromHexString(WW) {
-         return "#" !== WW.substring(0, 1) || 7 !== WW.length || (this.r = parseInt(WW.substring(1, 3), 16) / 255, this.g = parseInt(WW.substring(3, 5), 16) / 255, this.b = parseInt(WW.substring(5, 7), 16) / 255), this
-       }
-       toHSV() {
-         return this.toHSVToRef(new ZW)
-       }
-       toHSVToRef(WW) {
-         const iW = this.r,
-           OW = this.g,
-           mW = this.b,
-           EW = Math.max(iW, OW, mW),
-           NW = Math.min(iW, OW, mW);
-         let PW = 0,
-           LW = 0;
-         const cW = EW,
-           wW = EW - NW;
- ... (110 more removed lines; see GitHub link above)
+       reset() {
+         this.lostAtMs = null
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L329-L560` → after: `L200-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L200-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L200-L286) · [Before (L329-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L329-L560)

```diff
-       constructor() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
-           OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         this.r = WW, this.g = iW, this.b = OW, this.a = mW
-       }
-       wEW() {
-         return [this.r, this.g, this.b, this.a]
-       }
-       toArray(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
-         return WW[iW] = this.r, WW[iW + 1] = this.g, WW[iW + 2] = this.b, WW[iW + 3] = this.a, this
-       }
-       mZ(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
- ... (216 more removed lines; see GitHub link above)
+       constructor(CC, DC) {
+         this.press = CC, this.release = DC, this.downAtMs = null, this.token = null, this.latched = !1
+       }
+       update(CC, DC, lC, oC) {
+         if (CC && null === this.downAtMs) return this.downAtMs = lC, this.latched = oC, void(this.token = this.press(oC));
+         null !== this.downAtMs && (this.latched ? CC && this.end() : !DC && lC - this.downAtMs >= 40 && this.end())
+       }
+       isLatched() {
+         return null !== this.downAtMs && this.latched
+       }
+       unlatch() {
+         this.latched = !1
+       }
+       cancel() {
+         null !== this.downAtMs && this.end()
+       }
+ ... (71 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L564-L578` → after: `L289-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L289-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L289-L329) · [Before (L564-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L564-L578)

```diff
-         return WW
-       }
-     }
-     xW._V8PerformanceHack = new xW(.5, .5, .5, .5);
-     class lW {}
-     lW.Color3 = (0, mW.c)(3, ZW.Black), lW.Color4 = (0, mW.c)(3, (() => new xW(0, 0, 0, 0)));
-     let AW = !1;
- 
-     function bW() {
-       AW || (AW = !0, Object.defineProperties(ZW.prototype, {
-         dimension: {
-           value: [3]
-         },
-         rank: {
-           value: 1
+       };
+     var UC = lC(9569);
+     var TC = lC(43082),
+       dC = lC(10139),
+       MC = lC(3597),
+       IC = lC(9608),
+       eC = lC(10232);
+     var qC = lC(43075),
+       tC = lC(10238),
+       FC = lC(43097),
+       JC = lC(10216),
+       OC = lC(10141),
+       VC = lC(10145),
+       HC = lC(10154);
+     class WC {
+       constructor(CC) {
+ ... (25 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L580-L585` → after: `L331-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L331-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L331-L512) · [Before (L580-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L580-L585)

```diff
-       }), Object.defineProperties(xW.prototype, {
-         dimension: {
-           value: [4]
-         },
-         rank: {
-           value: 1
+       }), (CC => {
+         let {
+           bodies: DC,
+           press: oC
+         } = CC;
+         lC(DC, oC)
+       })),
+       YC = {
+         running: !1,
+         latchedAtMs: -1 / 0
+       },
+       NC = CC => {
+         const DC = {
+           x: 0,
+           y: 0,
+           magnitude: 0,
+ ... (166 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L587-L588` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L514) · [Before (L587-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L587-L588)

```diff
-       }), (0, PW.h)("BABYLON.Color3", ZW), (0, PW.h)("BABYLON.Color4", xW))
-     }
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L590` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L516) · [Before (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L590)

```diff
-   38249: (WW, iW, OW) => {
+   43082: (CC, DC, lC) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L593-L594` → after: `L520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L520) · [Before (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L593-L594)

```diff
-       h: () => mW,
-       i: () => EW
+       g: () => kC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L596-L599` → after: `L522-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L522-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L522-L547) · [Before (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L596-L599)

```diff
-     const mW = 1 / 2.2,
-       EW = 2.2;
-     Math.sqrt(5);
-     let NW = .001
+     var oC = lC(1438),
+       aC = lC(5218),
+       PC = lC(10181),
+       AC = lC(38983),
+       KC = lC(1980),
+       LC = lC(1304),
+       vC = lC(9628),
+       bC = lC(10107),
+       cC = lC(10198);
+     const hC = {
+         emoteWheel: PC.g,
+         quickChatWheel: bC.d,
+         actionWheel: cC.o
+       },
+       kC = Object.keys(hC),
+       QC = "dead",
+ ... (10 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L601-L748` → after: `L549-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L549-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L549-L658) · [Before (L601-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L601-L748)

```diff
-   38285: (WW, iW, OW) => {
-     function mW(WW) {
-       return parseInt(WW.toString().replace(/\W/g, ""))
-     }
- 
-     function EW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
-       return Math.abs(WW - iW) <= OW
-     }
- 
-     function NW(WW, iW, OW) {
-       let mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
-       return WW < iW - mW || WW > OW + mW
-     }
- 
-     function PW(WW, iW) {
- ... (132 more removed lines; see GitHub link above)
+   43075: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => aC,
+       g: () => LC,
+       h: () => KC,
+       i: () => bC,
+       l: () => AC,
+       n: () => PC,
+       o: () => vC,
+       p: () => cC
+     });
+     var oC = lC(9572);
+     class aC {
+       constructor() {
+         this.fullTiltSinceMs = null
+       }
+ ... (94 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L750-L759` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L660) · [Before (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L750-L759)

```diff
-   38253: (WW, iW, OW) => {
-     function mW(WW, iW) {
-       const OW = [];
-       for (let mW = 0; mW < WW; ++mW) OW.push(iW());
-       return OW
-     }
- 
-     function EW(WW, iW) {
-       return mW(WW, iW)
-     }
+   43097: (CC, DC, lC) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L761-L763` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L662-L663) · [Before (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L761-L763)

```diff
-       c: () => mW,
-       f: () => EW,
-       j: () => PW
+       b: () => aC,
+       f: () => oC
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L765-L780` → after: `L665-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L665-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L665-L702) · [Before (L765-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L765-L780)

```diff
-     const NW = ["push", "splice", "pop", "shift", "unshift"];
- 
-     function PW(WW, iW) {
-       const OW = NW.map((OW => function(WW, iW, OW) {
-         const mW = WW[iW];
-         if ("function" !== typeof mW) return null;
-         const EW = function() {
-           const mW = WW.length,
-             NW = EW.previous.apply(WW, arguments);
-           return OW(iW, mW), NW
-         };
-         return mW.next = EW, EW.previous = mW, WW[iW] = EW, () => {
-           const OW = EW.previous;
-           if (!OW) return;
-           const mW = EW.next;
-           mW ? (OW.next = mW, mW.previous = OW) : (OW.next = void 0, WW[iW] = OW), EW.next = void 0, EW.previous = void 0
+     const oC = CC => {
+       let {
+         mode: DC,
+         sneakHeld: lC,
+         sneakPressed: oC,
+         sneakTogglePressed: aC,
+         descending: PC,
+         canCrouch: AC,
+         toggled: KC
+       } = CC;
+       return AC ? PC ? {
+         crouchHeld: lC,
+         toggled: !1
+       } : "hold" === DC ? {
+         crouchHeld: lC,
+         toggled: aC ? !KC : KC
+ ... (22 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L788` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L707-L710) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L788)

```diff
-   38299: (WW, iW, OW) => {
+   43067: (CC, DC, lC) => {
+     lC(10238)
+   },
+   43072: (CC, DC, lC) => {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L790-L791` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L712) · [Before (L790-L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L790-L791)

```diff
-       d: () => NW,
-       h: () => EW
+       c: () => RC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L793-L801` → after: `L714-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/264.js#L714-L801) · [Before (L793-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/264.js#L793-L801)

```diff
-     const mW = {};
- 
-     function EW(WW, iW) {
-       mW[WW] = iW
-     }
- 
-     function NW(WW) {
-       return mW[WW]
-     }
+     var oC = lC(29),
+       aC = lC(10181),
+       PC = lC(10193),
+       AC = lC(9583),
+       KC = lC(9612),
+       LC = lC(9589),
+       vC = lC(43075),
+       bC = lC(43082),
+       cC = lC(9628),
+       hC = lC(9572),
+       kC = lC(10107),
+       QC = lC(10198);
+     const rC = [{
+         isOpen: aC.j,
+         openButton: () => (0, AC.i)("emoteWheel"),
+         aim: CC => {
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L4)

```diff
-   38270: (WW, iW, OW) => {
+   40543: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L8-L15` → after: `L8-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L8-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L8-L610) · [Before (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L8-L15)

```diff
-     var mW = OW(38276);
-     class EW {
-       static get LastCreatedEngine() {
-         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
-       }
-       static get LastCreatedScene() {
-         return this._LastCreatedScene
-       }
+     var oC = lC(226),
+       aC = lC(39732);
+     const PC = 1.2,
+       AC = {
+         poseRig: "golem",
+         physicsBodyDimensions: {
+           width: .5,
+           height: 2.5
+         },
+         hitBoxDimensions: {
+           width: 2.2,
+           height: 2.8
+         },
+         eyeHeight: 2.3,
+         rideHeight: 2.3,
+         MA: .5,
+ ... (587 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L19` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L613) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L19)

```diff
-   39908: (WW, iW, OW) => {
+   39121: (CC, DC, lC) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L21` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L615) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L21)

```diff
-       c: () => NW
+       d: () => oC
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L23-L57` → after: `L617-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L617-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L617-L733) · [Before (L23-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L23-L57)

```diff
-     var mW = OW(39911);
-     const EW = (WW, iW, OW) => WW ? WW.getClassName && "Mesh" === WW.getClassName() ? null : !WW.getClassName || "SubMesh" !== WW.getClassName() && "PhysicsBody" !== WW.getClassName() ? WW.clone ? WW.clone() : Array.isArray(WW) ? WW.slice() : OW && "object" === typeof WW ? {
-       ...WW
-     } : null : WW.clone(iW) : null;
-     class NW {
-       static DeepCopy(WW, iW, OW, NW) {
-         let PW = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const LW = function(WW) {
-           const iW = [];
-           do {
-             const OW = Object.getOwnPropertyNames(WW);
-             for (const WW of OW) - 1 === iW.indexOf(WW) && iW.push(WW)
-           } while (WW = Object.getPrototypeOf(WW));
-           return iW
-         }(WW);
-         for (const wW of LW) {
- ... (19 more removed lines; see GitHub link above)
+     const oC = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (101 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L62-L73` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L777) · [Before (L62-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L62-L73)

```diff
-   39088: (WW, iW, OW) => {
-     function mW() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (WW => {
-         const iW = 16 * Math.random() | 0;
-         return ("x" === WW ? iW : 3 & iW | 8).toString(16)
-       }))
-     }
-     OW.d(iW, {
-       b: () => mW
-     })
-   },
-   39911: (WW, iW, OW) => {
+   39740: (CC, DC, lC) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L77-L128` → after: `L781-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L781-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L781-L800) · [Before (L77-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L77-L128)

```diff
-     class mW {
-       static _CheckLimit(WW, iW) {
-         let OW = mW._LogLimitOutputs[WW];
-         return OW ? OW.current++ : (OW = {
-           limit: iW,
-           current: 1
-         }, mW._LogLimitOutputs[WW] = OW), OW.current <= OW.limit
-       }
-       static _GenerateLimitMessage(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const OW = mW._LogLimitOutputs[WW];
-         if (!OW || !mW.MessageLimitReached) return;
-         const EW = this._Levels[iW];
-         OW.current === OW.limit && mW[EW.name](mW.MessageLimitReached.replace(/%LIMIT%/g, "" + OW.limit).replace(/%TYPE%/g, EW.name ?? ""))
-       }
-       static _AddLogEntry(WW) {
- ... (36 more removed lines; see GitHub link above)
+     var oC = lC(393),
+       aC = lC.n(oC),
+       PC = lC(2178);
+     let AC;
+     var KC, LC, vC, bC, cC, hC, kC, QC, rC;
+     const yC = [2, 0, 1, 8, 3, 41, 193, 38, 187, 6, "d", 255, "length", 111, 4, "undefined", void 0, "c", 157, "a", 63, "fromCodePoint", 7, 12, "push", 208, 15, "h", 176, "g", 91, 172, 195, 8191, 88, 13, 14, 33554432, 67108864, "b", 167, "e", 94, 136, 186, 18, 52, 169, 155, "i",  … [truncated]
+ 
+     function iC(...CC) {
+       return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = function(...CC) {
+         for (sC(CC[yC[12]] = yC[2], CC[yC[5]] = '"kOFGfsToYc[;mCd{n0]?X,u<Vv8ry>4Jb7.!qS*}:|(egp@H&MB^=U56A1z)l2w~+KILDjNQ9Rx%a$/P`_W3ZitEh#', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[yC[4]] = CC[yC[0]].length, CC[yC[10]] = [], CC[yC[8]] = yC[1], CC[yC[9]] = yC[1], CC[-yC[7]] = -yC … [truncated]
+           if (CC[-yC[6]] = CC[yC[5]].indexOf(CC[yC[0]][CC[yC[3]]]), CC[-yC[6]] !== -yC[2])
+             if (CC[-yC[7]] < yC[1]) CC[-yC[7]] = CC[-yC[6]];
+             else {
+               sC(CC[-yC[7]] += CC[-yC[6]] * yC[30], CC[yC[8]] |= CC[-yC[7]] << CC[yC[9]], CC[yC[9]] += (CC[-yC[7]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
+               do {
+                 sC(CC[yC[10]].push(CC[yC[8]] & yC[11]), CC[yC[8]] >>= yC[3], CC[yC[9]] -= yC[3])
+ ... (4 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L130-L161` → after: `L802-L804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L802-L804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L802-L804) · [Before (L130-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L130-L161)

```diff
-     mW.NoneLogLevel = 0, mW.MessageLogLevel = 1, mW.WarningLogLevel = 2, mW.ErrorLogLevel = 4, mW.AllLogLevel = 7, mW.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", mW._LogCache = "", mW._LogLimitOutputs = {}, mW._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], mW.errorsCount = 0, mW.Log = mW._LogEnabled.bind(mW, mW.MessageLogLevel), mW.Warn = mW._LogEnabled.bind(mW, mW.WarningLogLevel), mW.Error = mW._LogEnabled.bind(mW, mW.ErrorLogLevel)
-   },
-   38276: (WW, iW, OW) => {
-     OW.d(iW, {
- ... (16 more removed lines; see GitHub link above)
+ 
+     function XC(...CC) {
+       return CC[yC[12]] = yC[2], typeof bC !== yC[15] && bC ? (new bC).decode(new cC(CC[yC[1]])) : typeof hC !== yC[15] && hC ? hC.from(CC[yC[1]]).toString("utf-8") : rC(CC[yC[1]])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L163-L171` → after: `L806-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L806-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L806-L862) · [Before (L163-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L163-L171)

```diff
-     class NW {
-       constructor(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-         this.callback = WW, this.mask = iW, this.scope = OW, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
-       }
-       remove() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._remove && this._remove(WW)
-       }
+ 
+     function RC() {}
+     sC(KC = {}, LC = ["^H1oNMQ1B]S", "2z|Qn%Psg0JnodAy^AnJ5B*@o+<2.Ss", "eB=%[5|p~=HD#Sk(9uxfdA*]F)*49<}SCk", 'I|3v>Z@:i]zCOfq]JAO8LpC!"Kxo4S*0)rlT"*<oUm', 'S(D4P2"', 'Hs`U5qZTHAZ`$VjVn(gT$%|>t?tINd3}")R=>@7OLAS/>Sr>^}QY&6"', "IH7xb.iiW]_y8C)|[0w%FiooFU(CZHK0.Hho+/&kq~Xq@OX8jLhB< … [truncated]
+       sC(CC[yC[12]] = yC[1], CC[-yC[13]] = [function() {
+         return globalThis
+       }, function() {
+         return global
+       }, function() {
+         return window
+       }, function() {
+         return new Function("return this")()
+       }], CC[yC[2]] = yC[16], CC[yC[0]] = []);
+       try {
+         sC(CC[yC[2]] = Object, CC[yC[0]][yC[24]]("".__proto__.constructor.name))
+       } catch (LC) {}
+       CC: for (CC[yC[10]] = yC[1]; CC[yC[10]] < CC[-yC[13]][yC[12]]; CC[yC[10]]++) try {
+ ... (41 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L173-L181` → after: `L864-L877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L864-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L864-L877) · [Before (L173-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L173-L181)

```diff
-     class PW {
-       static FromPromise(WW, iW) {
-         const OW = new PW;
-         return WW.then((WW => {
-           OW.notifyObservers(WW)
-         })).catch((WW => {
-           if (!iW) throw WW;
-           iW.notifyObservers(WW)
-         })), OW
+     AC = (...CC) => {
+       function DC(...CC) {
+         return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = function(...CC) {
+           for (sC(CC[yC[12]] = yC[2], CC[-yC[48]] = 'FrNhHtjUnB%?f(7G,:l$XK5}*+x1D|YWIbZ68=!;{c]4)MO>PVkL[w&3gmR"iS2zsq~T.#yd_/voA0eu@9JEQpC^`a<', CC[yC[45]] = "" + (CC[yC[1]] || ""), CC[yC[47]] = CC[yC[45]].length, CC[yC[14]] = [], CC[yC[51]] = yC[1], CC[yC[52]] = yC[1], CC[-yC[ … [truncated]
+             if (CC[yC[49]] = CC[-yC[48]].indexOf(CC[yC[45]][CC[yC[46]]]), CC[yC[49]] !== -yC[2])
+               if (CC[-yC[50]] < yC[1]) CC[-yC[50]] = CC[yC[49]];
+               else {
+                 sC(CC[-yC[50]] += CC[yC[49]] * yC[30], CC[yC[51]] |= CC[-yC[50]] << CC[yC[52]], CC[yC[52]] += (CC[-yC[50]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
+                 do {
+                   sC(CC[yC[14]].push(CC[yC[51]] & yC[11]), CC[yC[51]] >>= yC[3], CC[yC[52]] -= yC[3])
+                 } while (CC[yC[52]] > yC[22]);
+                 CC[-yC[50]] = -yC[2]
+               } return CC[-yC[50]] > -yC[2] && CC[yC[14]].push((CC[yC[51]] | CC[-yC[50]] << CC[yC[52]]) & yC[11]), XC(CC[yC[14]])
+         }(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L183-L216` → after: `L879-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L879-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L879-L1092) · [Before (L183-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L183-L216)

```diff
-       get observers() {
-         return this._observers
-       }
-       constructor(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         this.notifyIfTriggered = iW, this._observers = new Array, this._numObserversMarkedAsDeleted = 0, this._hasNotified = !1, this._eventState = new EW(0), WW && (this._onObserverAdded = WW)
-       }
-       add(WW) {
-         let iW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-           OW = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         if (!WW) return null;
-         const EW = new NW(WW, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1, arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null);
-         EW.unregisterOnNextCall = OW, iW ? this._observers.unshift(EW) : this._observers.push(EW), this._onObserverAdded && this._onObserverAdded(EW), this._hasNotified && this.notifyIfTriggered && this.notifyObserver(EW, this._lastNotifiedValue);
-         const PW = mW ? new WeakRef(this) : {
-           deref: () => this
-         };
- ... (18 more removed lines; see GitHub link above)
+       CC[yC[12]] = yC[3], iC(99) + "l" in RC && function(...CC) {
+         sC(CC[yC[12]] = yC[1], CC[yC[19]] = function(...CC) {
+           function DC(...CC) {
+             return CC[yC[12]] = yC[2], vC(PC(hC(CC[yC[1]])))
+           }
+ 
+           function lC(...CC) {
+             return CC[yC[12]] = yC[0], vC(AC(hC(CC[yC[1]]), hC(CC[yC[2]])))
+           }
+ 
+           function oC(CC, DC) {
+             return bC(AC(hC(CC), hC(DC)))
+           }
+ 
+           function aC(CC, DC, lC) {
+             return cC(AC(hC(CC), hC(DC)), lC)
+ ... (198 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L218-L261` → after: `L1094-L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1094-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L1094-L1096) · [Before (L218-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L218-L261)

```diff
-         return !1
-       }
-       _deferUnregister(WW) {
-         WW._willBeUnregistered || (this._numObserversMarkedAsDeleted++, WW.unregisterOnNextCall = !1, WW._willBeUnregistered = !0, setTimeout((() => {
-           this._remove(WW)
-         }), 0))
-       }
-       _remove(WW) {
-         let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!WW) return !1;
-         const OW = this._observers.indexOf(WW);
-         return -1 !== OW && (iW && this._numObserversMarkedAsDeleted--, this._observers.splice(OW, 1), !0)
-       }
-       makeObserverTopPriority(WW) {
-         this._remove(WW, !1), this._observers.unshift(WW)
-       }
- ... (28 more removed lines; see GitHub link above)
+ 
+         function rC(...CC) {
+           return CC[yC[12]] = yC[2], typeof KC[CC[yC[1]]] === yC[15] ? KC[CC[yC[1]]] = QC(LC[CC[yC[1]]]) : KC[CC[yC[1]]]
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L263-L266` → after: `L1098-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1098-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L1098-L1125) · [Before (L263-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L263-L266)

```diff
-         this._onObserverAdded = null, this._numObserversMarkedAsDeleted = 0, this.cleanLastNotifiedState()
-       }
-       cleanLastNotifiedState() {
-         this._hasNotified = !1, this._lastNotifiedValue = void 0
+         sC(BC(xC, EC, SC), BC(nC, SC, EC), aC()[DC(yC[96])](wC, SC, nC));
+         const jC = aC()[rC(yC[48])](SC),
+           ZC = aC()[rC(156)](EC, SC) / CC[yC[51]] / jC,
+           UC = Math[rC(yC[18])](ZC, yC[1]) + yC[2];
+         if (CC[yC[51]] * CC[yC[51]] < aC()[yC[94]](nC)) {
+           function TC(CC) {
+             var DC, lC, oC, aC, PC, AC, KC;
+             for (sC(DC = "" + (CC || ""), lC = DC.length, oC = [], aC = yC[1], PC = yC[1], AC = -yC[2]), KC = yC[1]; KC < lC; KC++) {
+               var LC = 'syptEfgZHAcruD?ioQ]9BqGM>#$Ra2Y/C03;|(^%5IvNLOK_z~{&wm`U*lxnF<@[4+)kW1S"h!djbe,.=T6PV:7X}J8'.indexOf(DC[KC]);
+               if (LC !== -yC[2])
+                 if (AC < yC[1]) AC = LC;
+                 else {
+                   sC(AC += LC * yC[30], aC |= AC << PC, PC += (AC & yC[33]) > yC[34] ? yC[35] : yC[36]);
+                   do {
+                     sC(oC.push(aC & yC[11]), aC >>= yC[3], PC -= yC[3])
+                   } while (PC > yC[22]);
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L268-L270` → after: `L1127-L1157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1127-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L1127-L1157) · [Before (L268-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L268-L270)

```diff
-       clone() {
-         const WW = new PW;
-         return WW._observers = this._observers.slice(0), WW
+       const bC = uC;
+       if (sC(aC()[DC(yC[96])](bC, EC, SC), bC[yC[2]] = yC[1], CC[yC[103]] = aC()[DC(161)](bC)), !vC) {
+         function MC(...CC) {
+           for (sC(CC[yC[12]] = yC[2], CC[yC[97]] = '#DJrK8v1<g}5hX/j|&^4G29SRus(,MbCB0l7qfQncI?P6*He$FmwZk@a+LoOpU{3`V=z%xAT.Yyd;W]>)!["t:N_~Ei', CC[yC[39]] = "" + (CC[yC[1]] || ""), CC[yC[4]] = CC[yC[39]].length, CC[-yC[98]] = [], CC[yC[41]] = yC[1], CC[yC[99]] = yC[1], CC[-yC[1 … [truncated]
+             if (CC[yC[49]] = CC[yC[97]].indexOf(CC[yC[39]][CC[-yC[100]]]), CC[yC[49]] !== -yC[2])
+               if (CC[-yC[101]] < yC[1]) CC[-yC[101]] = CC[yC[49]];
+               else {
+                 sC(CC[-yC[101]] += CC[yC[49]] * yC[30], CC[yC[41]] |= CC[-yC[101]] << CC[yC[99]], CC[yC[99]] += (CC[-yC[101]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
+                 do {
+                   sC(CC[-yC[98]].push(CC[yC[41]] & yC[11]), CC[yC[41]] >>= yC[3], CC[yC[99]] -= yC[3])
+                 } while (CC[yC[99]] > yC[22]);
+                 CC[-yC[101]] = -yC[2]
+               } return CC[-yC[101]] > -yC[2] && CC[-yC[98]].push((CC[yC[41]] | CC[-yC[101]] << CC[yC[99]]) & yC[11]), XC(CC[-yC[98]])
+         }
+ 
+         function IC(...CC) {
+ ... (15 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L272-L276` → after: `L1159-L1195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1159-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L1159-L1195) · [Before (L272-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L272-L276)

```diff
-       hasSpecificMask() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : -1;
-         for (const iW of this._observers)
-           if (iW.mask & WW || iW.mask === WW) return !0;
-         return !1
+       const cC = CC[yC[9]][DC(163) + DC(164) + DC(165)],
+         hC = cC ? Math[DC(166)](cC, CC[yC[103]]) : CC[yC[103]];
+       aC()[DC(yC[40]) + DC(168)](bC, bC);
+       const kC = CC[yC[22]] !== yC[85] && void 0 !== CC[yC[22]] ? CC[yC[22]] : CC[yC[9]][DC(yC[47]) + DC(170) + DC(171) + DC(yC[31])];
+       if (hC > yC[1]) {
+         function qC(...CC) {
+           for (sC(CC[yC[12]] = yC[2], CC[yC[2]] = 'deShlYGrXDKPmVAvcjJxH!+.ogZztqyN0w"TME={B%},>ab6(OnRp]IiF?^Csu@|UL:~WkQ`<&*)#8[27$/9f1_534;', CC[yC[0]] = "" + (CC[yC[1]] || ""), CC[yC[17]] = CC[yC[0]].length, CC[yC[14]] = [], CC[yC[51]] = yC[1], CC[yC[52]] = yC[1], CC[yC[29]]  … [truncated]
+             if (CC[yC[4]] = CC[yC[2]].indexOf(CC[yC[0]][CC[yC[104]]]), CC[yC[4]] !== -yC[2])
+               if (CC[yC[29]] < yC[1]) CC[yC[29]] = CC[yC[4]];
+               else {
+                 sC(CC[yC[29]] += CC[yC[4]] * yC[30], CC[yC[51]] |= CC[yC[29]] << CC[yC[52]], CC[yC[52]] += (CC[yC[29]] & yC[33]) > yC[34] ? yC[35] : yC[36]);
+                 do {
+                   sC(CC[yC[14]].push(CC[yC[51]] & yC[11]), CC[yC[51]] >>= yC[3], CC[yC[52]] -= yC[3])
+                 } while (CC[yC[52]] > yC[22]);
+                 CC[yC[29]] = -yC[2]
+               } return CC[yC[29]] > -yC[2] && CC[yC[14]].push((CC[yC[51]] | CC[yC[29]] << CC[yC[52]]) & yC[11]), XC(CC[yC[14]])
+ ... (21 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L280-L290` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L1200) · [Before (L280-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L280-L290)

```diff
-   64385: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       AsyncLoop: () => mW.b,
-       RegisterTools: () => mW.c,
-       Tools: () => mW.f,
-       className: () => mW.h
-     });
-     var mW = OW(41620);
-     (0, mW.c)()
-   },
-   38299: (WW, iW, OW) => {
+   39732: (CC, DC, lC) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L292-L293` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L1202-L1203) · [Before (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L292-L293)

```diff
-       d: () => NW,
-       h: () => EW
+       b: () => LC,
+       c: () => KC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L295` → after: `L1205-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1205-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L1205-L1247) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L295)

```diff
-     const mW = {};
+     var oC = lC(39740),
+       aC = lC(2178);
+     const PC = 2,
+       AC = 1,
+       KC = {
+         MA: 1,
+         fluidDrag: -1,
+         fluidDragHorizontal: -1,
+         fluidDragVertical: -1,
+         gravityMultiplier: 2,
+         width: .5,
+         height: 1.8,
+         canRun: !0,
+         jumpMultiplier: 1,
+         upwardImpulseOnUse: 0,
+         canAutoStep: !0,
+ ... (27 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L297-L302` → after: `L1249-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1249-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/265.js#L1249-L1259) · [Before (L297-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/265.js#L297-L302)

```diff
-     function EW(WW, iW) {
-       mW[WW] = iW
-     }
- 
-     function NW(WW) {
-       return mW[WW]
+     function LC(CC, DC, lC, KC, LC, vC, bC) {
+       if (LC.speed) return (0, oC.b)(DC, lC, KC, LC, vC, bC, CC), void(LC.ticksToReachMaxIdleFriction = PC);
+       const cC = KC.isOnGround(),
+         hC = DC.bloxd.getSyncedClientOptions(DC.bloxd.getPlayerReader(lC)),
+         kC = null === hC ? DC.bloxd.getClientPredictedOption(lC, "groundFrictionScale") : hC.groundFrictionScale,
+         QC = null === hC ? DC.bloxd.getClientPredictedOption(lC, "airFrictionScale") : hC.airFrictionScale,
+         rC = cC ? kC : QC,
+         yC = Math.max(AC, rC),
+         iC = LC.ticksToReachMaxIdleFriction / PC,
+         XC = (0, aC.B)(yC, rC, iC);
+       vC.friction = CC.standingFriction * ((null === hC ? DC.bloxd.getClientPredictedOption(lC, "airMomentumConservation") : hC.airMomentumConservation) ? XC : rC), LC.ticksToReachMaxIdleFriction > 0 && LC.ticksToReachMaxIdleFriction--
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/266.js#L4)

```diff
-   38323: (WW, iW, OW) => {
+   42331: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       getBlockFaces: () => hC,
+       getIngameIconUrl: () => rC,
+       getItemIconUrl: () => QC,
+       getItemTextureUrl: () => kC,
+       getParticleTextureUrl: () => yC
+     });
+     var oC = lC(5510),
+       aC = lC(39094),
+       PC = lC(10700),
+       AC = lC(4603);
+     const KC = new Set,
+       LC = new Set;
+     let vC = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L6-L8` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/266.js#L77) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/266.js#L6-L8)

```diff
-       c: () => LW,
-       g: () => PW,
-       i: () => EW
+       d: () => oC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L10-L15` → after: `L79-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L79-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/266.js#L79-L235) · [Before (L10-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/266.js#L10-L15)

```diff
-     const mW = 1024,
-       EW = 16,
-       NW = 36e4;
-     class PW {
-       constructor(WW) {
-         this.boneCount = WW, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * WW), this.position = new Float64Array(3 * WW), this.scale = new Float64Array(3 * WW).fill(1), this.touched = new Uint8Arra … [truncated]
+     const oC = {
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+ ... (141 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L17-L390` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/266.js#L237) · [Before (L17-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/266.js#L17-L390)

```diff
-       clampToLimits() {
-         for (let WW = 0; WW < this.boneCount; WW++)
-           if (0 !== this.touched[WW])
-             for (let iW = 3 * WW; iW < 3 * WW + 3; iW++) {
-               const WW = this.rotation[iW],
-                 OW = this.position[iW],
-                 PW = this.scale[iW];
-               WW >= -36e4 && WW <= NW || (this.rotation[iW] = cW(WW, NW)), OW >= -1024 && OW <= mW || (this.position[iW] = cW(OW, mW)), PW >= -EW && PW <= EW || (this.scale[iW] = cW(PW, EW, 1))
-             }
-       }
-       reset() {
-         for (let WW = 0; WW < this.boneCount; WW++)
-           if (0 !== this.touched[WW]) {
-             this.touched[WW] = 0;
-             for (let iW = 3 * WW; iW < 3 * WW + 3; iW++) this.rotation[iW] = 0, this.position[iW] = 0, this.scale[iW] = 1
-           }
- ... (358 more removed lines; see GitHub link above)
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   38369: (WW, iW, OW) => {
+   39147: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6-L9` → after: `L6-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L6-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/267.js#L6-L174) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/267.js#L6-L9)

```diff
-       Color3: () => mW.b,
-       c: () => mW.d
-     });
-     var mW = OW(38372);
+       c: () => PC,
+       e: () => oC,
+       i: () => aC
+     });
+     const oC = 1 / 2.2,
+       aC = 2.2;
+     Math.sqrt(5);
+     let PC = .001
+   },
+   39177: (CC, DC, lC) => {
+     function oC(CC) {
+       return parseInt(CC.toString().replace(/\W/g, ""))
+     }
+ 
+     function aC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+ ... (153 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (50 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L2)

```diff
- export const ids = [268];
+ export const ids = [268, 275];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4-L7` → after: `L5-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L5-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L5-L25) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L4-L7)

```diff
-   64410: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       DEVTOOLS_SHADERS: () => NW,
-       registerDevtoolsShader: () => PW
+   40373: CC => {
+     CC.exports = function(CC) {
+       return null != CC && null != CC.constructor && "function" === typeof CC.constructor.isBuffer && CC.constructor.isBuffer(CC)
+     }
+   },
+   40352: (CC, DC, lC) => {
+     var oC = lC(40359),
+       aC = lC(40364),
+       PC = lC(40373);
+     lC.g.__TYPEDARRAY_POOL || (lC.g.__TYPEDARRAY_POOL = {
+       UINT8: aC([32, 0]),
+       UINT16: aC([32, 0]),
+       UINT32: aC([32, 0]),
+       INT8: aC([32, 0]),
+       INT16: aC([32, 0]),
+       INT32: aC([32, 0]),
+ ... (5 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L9-L21` → after: `L27-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L27-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L27-L220) · [Before (L9-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L9-L21)

```diff
-     var mW = OW(41392),
-       EW = OW(38388);
-     const NW = {
-       devtoolsNormal: function(WW) {
-         return {
-           vertex: `\n\t\t\t${(0,EW.g)(WW,"position","vec3")}\n\t\t\t${(0,EW.g)(WW,"normal","vec3")}\n\t\t\t${(0,EW.Eb)(WW,"worldViewProjection","mat4")}\n\t\t\t${(0,EW.Eb)(WW,"world","mat4")}\n\t\t\t${(0,EW.Kb)(WW,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,EW.Ob)(WW,`\n\t\t\t\t${ … [truncated]
-           fragment: `\n\t\t\t${(0,EW.Kb)(WW,"vNormal","vec3","mediump")}\n\n\t\t\t${(0,EW.V)(WW,`\n\t\t\t\t\n\t\t\t\t${(0,EW.B)(WW,"vec3","normalColor",`abs(${(0,EW.W)(WW,"vNormal")})`)}\n\t\t\t\t${(0,EW.O)(WW)} = ${(0,EW.m)(WW,"vec4","normalColor","1.0")};\n\t\t\t`)}\n\t\t`
-         }
-       },
-       devtoolsWhite: function(WW) {
-         return {
-           vertex: `\n\t\t\t${(0,EW.g)(WW,"position","vec3")}\n\t\t\t${(0,EW.Eb)(WW,"worldViewProjection","mat4")}\n\n\t\t\t${(0,EW.Ob)(WW,`\n\t\t\t\t${(0,EW.l)(WW)} = ${(0,EW.Ib)(WW,"worldViewProjection")} * ${(0,EW.m)(WW,"vec4",(0,EW.Pb)(WW,"position"),"1.0")};\n\t\t\t`)}\n\t\t` … [truncated]
-           fragment: `\n\t\t\t${(0,EW.V)(WW,`\n\t\t\t\t${(0,EW.O)(WW)} = ${(0,EW.m)(WW,"vec4","1.0","1.0","1.0","1.0")};\n\t\t\t`)}\n\t\t`
+     var AC = "undefined" !== typeof Uint8ClampedArray,
+       KC = lC.g.__TYPEDARRAY_POOL;
+     KC.UINT8C || (KC.UINT8C = aC([32, 0])), KC.BUFFER || (KC.BUFFER = aC([32, 0]));
+     var LC = KC.DATA,
+       vC = KC.BUFFER;
+ 
+     function bC(CC) {
+       if (CC) {
+         var DC = CC.length || CC.byteLength,
+           lC = oC.log2(DC);
+         LC[lC].push(CC)
+       }
+     }
+ 
+     function cC(CC) {
+       CC = oC.nextPow2(CC);
+ ... (178 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L23-L27` → after: `L222-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L222-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L222-L243) · [Before (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L23-L27)

```diff
-       },
-       devtoolsDepth: function(WW) {
-         return {
-           vertex: `\n\t\t\t${(0,EW.g)(WW,"position","vec3")}\n\t\t\t${(0,EW.Eb)(WW,"worldViewProjection","mat4")}\n\t\t\t${(0,EW.Eb)(WW,"world","mat4")}\n\t\t\t${(0,EW.Eb)(WW,"cameraPosition","vec3")}\n\t\t\t${(0,EW.Kb)(WW,"vDepth","float","mediump")}\n\n\t\t\t${(0,EW.Ob)(WW,`\n\ … [truncated]
-           fragment: `\n\t\t\t${(0,EW.Kb)(WW,"vDepth","float","mediump")}\n\t\t\t${(0,EW.Eb)(WW,"maxDepth","float")}\n\t\t\t${(0,EW.Eb)(WW,"minDepth","float")}\n\n\t\t\t${(0,EW.V)(WW,`\n\t\t\t\t\n\t\t\t\t${(0,EW.B)(WW,"float","normalizedDepth",`clamp((${(0,EW.W)(WW,"vDepth")} - ${ … [truncated]
+       }
+       return PC
+     }
+ 
+     function vC(CC, DC, lC, oC) {
+       var KC = CC.length,
+         vC = DC.length;
+       if (!(KC <= 0 || vC <= 0)) {
+         var bC = CC[0].length >>> 1;
+         if (!(bC <= 0)) {
+           var cC, hC = aC.mallocDouble(2 * bC * KC),
+             kC = aC.mallocInt32(KC);
+           if ((KC = LC(CC, bC, hC, kC)) > 0) {
+             if (1 === bC && oC) PC.init(KC), cC = PC.sweepComplete(bC, lC, 0, KC, hC, kC, 0, KC, hC, kC);
+             else {
+               var QC = aC.mallocDouble(2 * bC * vC),
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L30` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L246) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L30)

```diff
-     };
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L33-L37` → after: `L249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L249) · [Before (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L33-L37)

```diff
-       const {
-         vertex: OW,
-         fragment: EW
-       } = NW[WW](iW), PW = mW.c.GetShadersStore(iW);
-       PW[`${WW}VertexShader`] = OW, PW[`${WW}FragmentShader`] = EW
+       oC.push([CC, DC])
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L40-L83` → after: `L252-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L252-L263) · [Before (L40-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L40-L83)

```diff
-   38388: (WW, iW, OW) => {
-     OW.d(iW, {
-       B: () => tW,
-       Db: () => wW,
-       Eb: () => UW,
-       F: () => yW,
-       Ib: () => nW,
-       J: () => oW,
-       K: () => NW,
-       Kb: () => jW,
-       O: () => vW,
-       Ob: () => sW,
-       Pb: () => JW,
-       Qb: () => hW,
-       R: () => eW,
-       V: () => MW,
- ... (28 more removed lines; see GitHub link above)
+   40386: (CC, DC) => {
+     var lC = "d",
+       oC = "ax",
+       aC = "fp",
+       PC = "es",
+       AC = "rs",
+       KC = "re",
+       LC = "rb",
+       vC = "bs",
+       bC = "be",
+       cC = "bb",
+       hC = [lC, oC, "vv", AC, KC, LC, "ri", vC, bC, cC, "bi"];
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L86` → after: `L266-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L266-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L266-L287) · [Before (L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L86)

```diff
-       return WW === mW.WGSL
+       var DC = "bruteForce" + (CC ? "Full" : "Partial"),
+         oC = [],
+         AC = hC.slice();
+       CC || AC.splice(3, 0, aC);
+       var KC = ["function " + DC + "(" + AC.join() + "){"];
+ 
+       function LC(DC, aC) {
+         var AC = function(CC, DC, oC) {
+           var aC = "bruteForce" + (CC ? "Red" : "Blue") + (DC ? "Flip" : "") + (oC ? "Full" : ""),
+             AC = ["function ", aC, "(", hC.join(), "){", "var ", PC, "=2*", lC, ";"],
+             KC = "for(var i=rs,rp=es*rs;i<re;++i,rp+=es){var x0=rb[ax+rp],x1=rb[ax+rp+d],xi=ri[i];",
+             LC = "for(var j=bs,bp=es*bs;j<be;++j,bp+=es){var y0=bb[ax+bp]," + (oC ? "y1=bb[ax+bp+d]," : "") + "yi=bi[j];";
+           return CC ? AC.push(KC, "Q", ":", LC) : AC.push(LC, "Q", ":", KC), oC ? AC.push("if(y1<x0||x1<y0)continue;") : DC ? AC.push("if(y0<=x0||x1<y0)continue;") : AC.push("if(y0<x0||x1<y0)continue;"), AC.push("for(var k=ax+1;k<d;++k){var r0=rb[k+rp],r1=rb[k+d+rp],b0=bb[k+bp],b … [truncated]
+             name: aC,
+             code: AC.join("")
+           }
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L89-L101` → after: `L389-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L389-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L389-L394) · [Before (L89-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L89-L101)

```diff
-     function NW(WW, iW, OW) {
-       return EW(WW) ? OW : iW
-     }
-     const PW = new Map([
-       ["int", "i32"],
-       ["float", "f32"],
-       ["vec2", "vec2f"],
-       ["vec3", "vec3f"],
-       ["vec4", "vec4f"],
-       ["mat2", "mat2x2f"],
-       ["mat3", "mat3x3f"],
-       ["mat4", "mat4x4f"]
-     ]);
+     function uC(CC, DC, lC, oC, aC, PC, AC, KC, LC) {
+       var vC = EC * CC;
+       nC[vC] = DC, nC[vC + 1] = lC, nC[vC + 2] = oC, nC[vC + 3] = aC, nC[vC + 4] = PC, nC[vC + 5] = AC;
+       var bC = xC * CC;
+       wC[bC] = KC, wC[bC + 1] = LC
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L103-L107` → after: `L396-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L396-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L396-L412) · [Before (L103-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L103-L107)

```diff
-     function LW(WW, iW) {
-       if (!EW(WW)) return iW;
-       const OW = PW.get(iW);
-       if (!OW) throw new Error(`No WGSL name for shader type "${iW}"`);
-       return OW
+     function jC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC, bC) {
+       var cC = 2 * CC,
+         hC = LC * cC,
+         kC = vC[hC + DC];
+       CC: for (var QC = aC, rC = aC * cC; QC < PC; ++QC, rC += cC) {
+         var yC = AC[rC + DC],
+           iC = AC[rC + DC + CC];
+         if (!(kC < yC || iC < kC) && (!oC || kC !== yC)) {
+           for (var XC, RC = KC[QC], EC = DC + 1; EC < CC; ++EC) {
+             yC = AC[rC + EC], iC = AC[rC + EC + CC];
+             var xC = vC[hC + EC],
+               nC = vC[hC + EC + CC];
+             if (iC < xC || nC < yC) continue CC
+           }
+           if (void 0 !== (XC = oC ? lC(bC, RC) : lC(RC, bC))) return XC
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L110-L112` → after: `L415-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L415-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L415-L493) · [Before (L110-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L110-L112)

```diff
-     function cW(WW, iW) {
-       for (var OW = arguments.length, mW = new Array(OW > 2 ? OW - 2 : 0), EW = 2; EW < OW; EW++) mW[EW - 2] = arguments[EW];
-       return `${LW(WW,iW)}(${mW.join(", ")})`
+     function SC(CC, DC, lC, oC, aC, PC, AC, KC, LC, vC) {
+       var bC = 2 * CC,
+         cC = KC * bC,
+         hC = LC[cC + DC];
+       CC: for (var kC = oC, QC = oC * bC; kC < aC; ++kC, QC += bC) {
+         var rC = AC[kC];
+         if (rC !== vC) {
+           var yC = PC[QC + DC],
+             iC = PC[QC + DC + CC];
+           if (!(hC < yC || iC < hC)) {
+             for (var XC = DC + 1; XC < CC; ++XC) {
+               yC = PC[QC + XC], iC = PC[QC + XC + CC];
+               var RC = LC[cC + XC],
+                 EC = LC[cC + XC + CC];
+               if (iC < RC || EC < yC) continue CC
+             }
+ ... (63 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L115-L116` → after: `L512-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L512-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L512-L522) · [Before (L115-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L115-L116)

```diff
-     function wW(WW, iW) {
-       return cW(WW, "int", iW)
+     function lC(CC, DC, lC) {
+       for (var oC = 2 * (CC + 1), aC = CC + 1; aC <= DC; ++aC) {
+         for (var PC = lC[oC++], AC = lC[oC++], KC = aC, LC = oC - 2; KC-- > CC;) {
+           var vC = lC[LC - 2],
+             bC = lC[LC - 1];
+           if (vC < PC) break;
+           if (vC === PC && bC < AC) break;
+           lC[LC] = vC, lC[LC + 1] = bC, LC -= 2
+         }
+         lC[LC] = PC, lC[LC + 1] = AC
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L119-L120` → after: `L525-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L525-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L525-L529) · [Before (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L119-L120)

```diff
-     function tW(WW, iW, OW, mW, NW) {
-       return EW(WW) ? `var ${OW}: ${LW(WW,iW)} = ${mW};` : `${AW(WW,NW)}${iW} ${OW} = ${mW};`
+     function oC(CC, DC, lC) {
+       DC *= 2;
+       var oC = lC[CC *= 2],
+         aC = lC[CC + 1];
+       lC[CC] = lC[DC], lC[CC + 1] = lC[DC + 1], lC[DC] = oC, lC[DC + 1] = aC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L124` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L533) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L124)

```diff
-       return EW(WW) ? `var ${OW}: ${LW(WW,iW)};` : `${iW} ${OW};`
+       DC *= 2, lC[CC *= 2] = lC[DC], lC[CC + 1] = lC[DC + 1]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L128` → after: `L537-L540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L537-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L537-L540) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L128)

```diff
-       return EW(WW) ? `const ${OW}: ${LW(WW,iW)} = ${mW};` : `const ${iW} ${OW} = ${mW};`
+       DC *= 2, lC *= 2;
+       var aC = oC[CC *= 2],
+         PC = oC[CC + 1];
+       oC[CC] = oC[DC], oC[CC + 1] = oC[DC + 1], oC[DC] = oC[lC], oC[DC + 1] = oC[lC + 1], oC[lC] = aC, oC[lC + 1] = PC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L132-L135` → after: `L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L544) · [Before (L132-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L132-L135)

```diff
-       if (EW(WW)) {
-         return `fn ${OW}(${mW.map((iW=>`${iW.name}: ${LW(WW,iW.type)}`)).join(", ")}) -> ${LW(WW,iW)} {${NW}}`
-       }
-       return `${iW} ${OW}(${mW.map((WW=>`${WW.type} ${WW.name}`)).join(", ")}) {${NW}}`
+       DC *= 2, aC[CC *= 2] = aC[DC], aC[DC] = lC, aC[CC + 1] = aC[DC + 1], aC[DC + 1] = oC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L138-L139` → after: `L547-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L547-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L547-L551) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L138-L139)

```diff
-     function AW(WW, iW) {
-       return !iW || EW(WW) ? "" : `${iW} `
+     function KC(CC, DC, lC) {
+       DC *= 2;
+       var oC = lC[CC *= 2],
+         aC = lC[DC];
+       return !(oC < aC) && (oC !== aC || lC[CC + 1] > lC[DC + 1])
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L143` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L555-L556) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L143)

```diff
-       return EW(WW) ? `attribute ${iW}: ${LW(WW,OW)};` : `attribute ${AW(WW,mW)}${OW} ${iW};`
+       var aC = oC[CC *= 2];
+       return aC < DC || aC === DC && oC[CC + 1] < lC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L147` → after: `L787-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L787-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L787-L789) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L147)

```diff
-       return EW(WW) ? `varying ${iW}: ${LW(WW,OW)};` : `varying ${AW(WW,mW)}${OW} ${iW};`
+       var aC = DC[oC],
+         PC = CC[lC - 1];
+       CC[aC] = PC, DC[PC] = aC
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L151` → after: `L798-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L798-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L798-L819) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L151)

```diff
-       return EW(WW) ? `uniform ${iW}: ${LW(WW,OW)};` : `uniform ${OW} ${iW};`
+       var aC = 0 | CC[oC];
+       if (aC <= 0) return [];
+       var PC, AC = new Array(aC);
+       if (oC === CC.length - 1)
+         for (PC = 0; PC < aC; ++PC) AC[PC] = lC;
+       else
+         for (PC = 0; PC < aC; ++PC) AC[PC] = DC(CC, lC, oC + 1);
+       return AC
+     }
+     CC.exports = function(CC, lC) {
+       switch ("undefined" === typeof lC && (lC = 0), typeof CC) {
+         case "number":
+           if (CC > 0) return function(CC, DC) {
+             var lC, oC;
+             for (lC = new Array(CC), oC = 0; oC < CC; ++oC) lC[oC] = DC;
+             return lC
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L154-L155` → after: `L837-L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L837-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L837-L1002) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L154-L155)

```diff
-     function kW(WW) {
-       return EW(WW) ? "vertexOutputs.position" : "gl_Position"
+       function LC(CC, lC) {
+         var oC = DC[lC],
+           PC = aC[lC],
+           AC = PC.hash[CC];
+         AC && (PC.remove(CC), oC.VJ && (oC.multi ? (AC.forEach((DC => {
+           DC && oC.VJ(CC, DC)
+         })), AC.length = 0) : oC.VJ(CC, AC)), KC.removals.push(PC), vC())
+       }
+ 
+       function vC() {
+         KC.timeout || (KC.timeout = !0, setTimeout(bC, 1))
+       }
+ 
+       function bC() {
+         KC.timeout = !1, cC()
+       }
+ ... (150 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L159` → after: `L1072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1072) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L159)

```diff
-       return EW(WW) ? `@vertex\nfn main(input: VertexInputs) -> FragmentInputs {${iW}}` : `void main() {${iW}}`
+       return CC.set(DC[0], DC[1]), CC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L163` → after: `L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1076) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L163)

```diff
-       return EW(WW) ? `@fragment\nfn main(input: FragmentInputs) -> FragmentOutputs {${iW}}` : `void main() {${iW}}`
+       return CC.add(DC), CC
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L166-L170` → after: `L1079-L1083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1079-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1079-L1083) · [Before (L166-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L166-L170)

```diff
-     function KW(WW, iW, OW) {
-       if (EW(WW)) {
-         return [`var ${iW}Sampler: sampler;`, `var ${iW}: ${"2dArray"===OW?"texture_2d_array<f32>":"texture_2d<f32>"};`].join("\n")
-       }
-       return `uniform highp ${"2dArray"===OW?"sampler2DArray":"sampler2D"} ${iW};`
+     function HC(CC, DC, lC, oC) {
+       var aC = -1,
+         PC = CC ? CC.length : 0;
+       for (oC && PC && (lC = CC[++aC]); ++aC < PC;) lC = DC(lC, CC[aC], aC, CC);
+       return lC
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L173-L174` → after: `L1086-L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1086-L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1086-L1091) · [Before (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L173-L174)

```diff
-     function SW(WW, iW, OW) {
-       return EW(WW) ? `textureSample(${iW}, ${iW}Sampler, ${OW})` : `texture2D(${iW}, ${OW})`
+     function WC(CC) {
+       var DC = !1;
+       if (null != CC && "function" != typeof CC.toString) try {
+         DC = !!(CC + "")
+       } catch (lC) {}
+       return DC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L177-L179` → after: `L1094-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1094-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1094-L1104) · [Before (L177-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L177-L179)

```diff
-     function YW(WW, iW, OW, mW, NW) {
-       if (EW(WW)) {
-         return `${NW?"textureSampleLevel":"textureSample"}(${iW}, ${iW}Sampler, ${OW}, ${wW(WW,`round(${mW})`)}${NW?`, ${NW}`:""})`
+     function mC(CC) {
+       var DC = -1,
+         lC = Array(CC.size);
+       return CC.forEach((function(CC, oC) {
+         lC[++DC] = [oC, CC]
+       })), lC
+     }
+ 
+     function fC(CC, DC) {
+       return function(lC) {
+         return CC(DC(lC))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L186` → after: `L1109-L1113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1109-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1109-L1113) · [Before (L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L186)

```diff
-       return EW(WW) ? "!baseColor\\=\\w+\\(diffuseSampler,diffuseSamplerSampler,fragmentInputs\\.vDiffuseUV\\+uvOffset\\);" : "!baseColor\\=\\w+\\(diffuseSampler,vDiffuseUV\\+uvOffset\\);"
+       var DC = -1,
+         lC = Array(CC.size);
+       return CC.forEach((function(CC) {
+         lC[++DC] = CC
+       })), lC
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L190-L193` → after: `L1152-L1156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1152-L1156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1152-L1156) · [Before (L190-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L190-L193)

```diff
-       return EW(WW) ? {
-         "!varying vMainUV1: vec2f;": "centroid varying vMainUV1: vec2f;"
-       } : {
-         "!varying vec2 vMainUV1;": "#ifdef WEBGL2\ncentroid varying vec2 vMainUV1;\n#else\nvarying vec2 vMainUV1;\n#endif"
+       var DC = -1,
+         lC = CC ? CC.length : 0;
+       for (this.clear(); ++DC < lC;) {
+         var oC = CC[DC];
+         this.set(oC[0], oC[1])
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L197-L198` → after: `L1160-L1166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1160-L1166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1160-L1166) · [Before (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L197-L198)

```diff
-     function JW(WW, iW) {
-       return EW(WW) ? `vertexInputs.${iW}` : iW
+     function sD(CC) {
+       var DC = -1,
+         lC = CC ? CC.length : 0;
+       for (this.clear(); ++DC < lC;) {
+         var oC = CC[DC];
+         this.set(oC[0], oC[1])
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L201-L202` → after: `L1169-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1169-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1169-L1175) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L201-L202)

```diff
-     function hW(WW, iW) {
-       return EW(WW) ? `vertexOutputs.${iW}` : iW
+     function ZD(CC) {
+       var DC = -1,
+         lC = CC ? CC.length : 0;
+       for (this.clear(); ++DC < lC;) {
+         var oC = CC[DC];
+         this.set(oC[0], oC[1])
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L205-L206` → after: `L1178-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1178-L1179) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L205-L206)

```diff
-     function HW(WW, iW) {
-       return EW(WW) ? `fragmentInputs.${iW}` : iW
+     function UD(CC) {
+       this.__data__ = new sD(CC)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L210` → after: `L1183-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1183-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1183-L1196) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L210)

```diff
-       return EW(WW) ? `uniforms.${iW}` : iW
+       var lC = GD(CC) || function(CC) {
+           return function(CC) {
+             return function(CC) {
+               return !!CC && "object" == typeof CC
+             }(CC) && gD(CC)
+           }(CC) && DD.call(CC, "callee") && (!vD.call(CC, "callee") || lD.call(CC) == PC)
+         }(CC) ? function(CC, DC) {
+           for (var lC = -1, oC = Array(CC); ++lC < CC;) oC[lC] = DC(lC);
+           return oC
+         }(CC.length, String) : [],
+         oC = lC.length,
+         aC = !!oC;
+       for (var AC in CC) !DC && !DD.call(CC, AC) || aC && ("length" == AC || HD(AC, oC)) || lC.push(AC);
+       return lC
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L214` → after: `L1200-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1200-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1200-L1201) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L214)

```diff
-       return EW(WW) ? `frame.${iW}` : OW
+       var oC = CC[DC];
+       DD.call(CC, DC) && fD(oC, lC) && (void 0 !== lC || DC in CC) || (CC[DC] = lC)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L217-L218` → after: `L1204-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1204-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1204-L1207) · [Before (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L217-L218)

```diff
-     function oW(WW) {
-       return EW(WW) ? "scene.vEyePosition" : "vEyePosition"
+     function MD(CC, DC) {
+       for (var lC = CC.length; lC--;)
+         if (fD(CC[lC][0], DC)) return lC;
+       return -1
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L221-L222` → after: `L1210-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1210-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1210-L1315) · [Before (L221-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L221-L222)

```diff
-     function dW(WW) {
-       return EW(WW) ? "mesh.visibility" : "visibility"
+     function ID(CC, DC, lC, oC, aC, kC, XC) {
+       var TC;
+       if (oC && (TC = kC ? oC(CC, aC, kC, XC) : oC(CC)), void 0 !== TC) return TC;
+       if (!ND(CC)) return CC;
+       var dC = GD(CC);
+       if (dC) {
+         if (TC = function(CC) {
+             var DC = CC.length,
+               lC = CC.constructor(DC);
+             DC && "string" == typeof CC[0] && DD.call(CC, "index") && (lC.index = CC.index, lC.input = CC.input);
+             return lC
+           }(CC), !DC) return function(CC, DC) {
+           var lC = -1,
+             oC = CC.length;
+           DC || (DC = Array(oC));
+           for (; ++lC < oC;) DC[lC] = CC[lC];
+ ... (90 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L226` → after: `L1319-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1319-L1320) · [Before (L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L226)

```diff
-       return EW(WW) ? "fragmentInputs.position" : "gl_FragCoord"
+       return !(!ND(CC) || (DC = CC, pC && pC in DC)) && (YD(CC) || WC(CC) ? oD : TC).test(mD(CC));
+       var DC
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L230` → after: `L1324-L1335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1324-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1324-L1335) · [Before (L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L230)

```diff
-       return EW(WW) ? "fragmentOutputs.color" : "gl_FragColor"
+       var DC = new CC.constructor(CC.byteLength);
+       return new AD(DC).set(new AD(CC)), DC
+     }
+ 
+     function tD(CC, DC, lC, oC) {
+       lC || (lC = {});
+       for (var aC = -1, PC = DC.length; ++aC < PC;) {
+         var AC = DC[aC],
+           KC = oC ? oC(lC[AC], CC[AC], AC, lC, CC) : void 0;
+         dD(lC, AC, void 0 === KC ? CC[AC] : KC)
+       }
+       return lC
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L234` → after: `L1339-L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1339-L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1339-L1343) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L234)

```diff
-       return EW(WW) ? `dpdx(${iW})` : `dFdx(${iW})`
+       var lC = CC.__data__;
+       return function(CC) {
+         var DC = typeof CC;
+         return "string" == DC || "number" == DC || "symbol" == DC || "boolean" == DC ? "__proto__" !== CC : null === CC
+       }(DC) ? lC["string" == typeof DC ? "string" : "hash"] : lC.map
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L238` → after: `L1347-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1347-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1347-L1350) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L238)

```diff
-       return EW(WW) ? `dpdy(${iW})` : `dFdy(${iW})`
+       var lC = function(CC, DC) {
+         return null == CC ? void 0 : CC[DC]
+       }(CC, DC);
+       return eD(lC) ? lC : void 0
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L242` → after: `L1423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1423) · [Before (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L242)

```diff
-       return EW(WW) ? `inverseSqrt(${iW})` : `inversesqrt(${iW})`
+       return !!(DC = null == DC ? aC : DC) && ("number" == typeof CC || dC.test(CC)) && CC > -1 && CC % 1 == 0 && CC < DC
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L245-L246` → after: `L1426-L1428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1426-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1426-L1428) · [Before (L245-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L245-L246)

```diff
-     function pW(WW, iW, OW, mW) {
-       return EW(WW) ? `select(${mW}, ${OW}, ${iW})` : `((${iW}) ? (${OW}) : (${mW}))`
+     function WD(CC) {
+       var DC = CC && CC.constructor;
+       return CC === ("function" == typeof DC && DC.prototype || YC)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L249-L250` → after: `L1431-L1440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1431-L1440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1431-L1440) · [Before (L249-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L249-L250)

```diff
-     function fW(WW, iW, OW) {
-       return EW(WW) ? `((${iW}) - (${OW}) * floor((${iW}) / (${OW})))` : `mod(${iW}, ${OW})`
+     function mD(CC) {
+       if (null != CC) {
+         try {
+           return CD.call(CC)
+         } catch (DC) {}
+         try {
+           return CC + ""
+         } catch (DC) {}
+       }
+       return ""
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L253-L254` → after: `L1443-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1443-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1443-L1468) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L253-L254)

```diff
-     function CW(WW, iW, OW) {
-       return EW(WW) ? `${iW} = vec4f(${OW}, ${iW}.a);` : `${iW}.rgb = ${OW};`
+     function fD(CC, DC) {
+       return CC === DC || CC !== CC && DC !== DC
+     }(QD && VD(new QD(new ArrayBuffer(1))) != EC || rD && VD(new rD) != bC || yD && VD(yD.resolve()) != kC || iD && VD(new iD) != rC || XD && VD(new XD) != XC) && (VD = function(CC) {
+       var DC = lD.call(CC),
+         lC = DC == hC ? CC.constructor : void 0,
+         oC = lC ? mD(lC) : void 0;
+       if (oC) switch (oC) {
+         case ED:
+           return EC;
+         case xD:
+           return bC;
+         case nD:
+           return kC;
+         case wD:
+           return rC;
+         case uD:
+ ... (10 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L257-L258` → after: `L1474-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1474-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1474-L1481) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L257-L258)

```diff
-     function XW(WW, iW, OW) {
-       return EW(WW) ? `${iW} = vec4f(${iW}.rgb * (${OW}), ${iW}.a);` : `${iW}.rgb *= ${OW};`
+     function YD(CC) {
+       var DC = ND(CC) ? lD.call(CC) : "";
+       return DC == LC || DC == vC
+     }
+ 
+     function ND(CC) {
+       var DC = typeof CC;
+       return !!CC && ("object" == DC || "function" == DC)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L262` → after: `L1498-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1498-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1498-L1657) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L262)

```diff
-       return EW(WW) ? `${iW} = vec4f(${OW}, ${iW}.w);` : `${iW}.xyz = ${OW};`
+       for (var oC = CC.length, aC = -1 / 0, PC = 1 / 0, AC = 0; AC < oC; AC++) {
+         var KC = (lC[0][AC] - CC[AC]) / DC[AC],
+           LC = (lC[1][AC] - CC[AC]) / DC[AC];
+         if (KC > LC) {
+           var vC = KC;
+           KC = LC, LC = vC
+         }
+         if (LC < aC || KC > PC) return 1 / 0;
+         KC > aC && (aC = KC), LC < PC && (PC = LC)
+       }
+       return aC > PC ? 1 / 0 : aC
+     }
+     CC.exports = function(CC, lC, oC, aC) {
+       var PC = DC(lC, oC, aC);
+       if (PC === 1 / 0) CC = null;
+       else {
+ ... (144 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L265` → after: `L1660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1660) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L265)

```diff
-   41392: (WW, iW, OW) => {
+   39854: (CC, DC, lC) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L270-L271` → after: `L1763-L1764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1763-L1764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1763-L1764) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L270-L271)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? mW.ShadersRepository : mW.ShadersRepositoryWGSL
+       constructor(CC, DC, lC, oC) {
+         this.x = CC, this.y = DC, this.width = lC, this.height = oC
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L273-L274` → after: `L1766-L1767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1766-L1767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1766-L1767) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L273-L274)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? mW.ShadersStore : mW.ShadersStoreWGSL
+       toGlobal(CC, DC) {
+         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L276-L277` → after: `L1769-L1770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1769-L1770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1769-L1770) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L276-L277)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? mW.IncludesShadersStore : mW.IncludesShadersStoreWGSL
+       toGlobalToRef(CC, DC, lC) {
+         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L280` → after: `L1784-L1786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R1784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L1784-L1786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/268.js#L1784-L1786) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/268.js#L280)

```diff
-     mW.ShadersRepository = "src/Shaders/", mW.ShadersStore = {}, mW.IncludesShadersStore = {}, mW.ShadersRepositoryWGSL = "src/ShadersWGSL/", mW.ShadersStoreWGSL = {}, mW.IncludesShadersStoreWGSL = {}
+     lC.d(DC, {
+       e: () => oC
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269];
+ export const ids = [269, 275, 279];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L4)

```diff
-   42543: (WW, iW, OW) => {
+   42781: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L6)

```diff
-       noaDevTools: () => ZW
+       b: () => AC,
+       d: () => KC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L8-L37` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L9-L24) · [Before (L8-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L37)

```diff
-     var mW = OW(38626),
-       EW = OW(38612),
-       NW = OW(2365),
-       PW = OW(1856),
-       LW = OW(42471);
- 
-     function cW(WW) {
-       const {
-         TZ: iW
-       } = WW, OW = iW.engine, mW = {
-         width: OW.getRenderWidth(),
-         height: OW.getRenderHeight()
-       };
-       return {
-         canvas: OW.getRenderingCanvas(),
-         maxTextureSize: OW.getCaps().maxTextureSize,
- ... (14 more removed lines; see GitHub link above)
+     var oC = lC(40814),
+       aC = lC(42557),
+       PC = lC(42756),
+       AC = {};
+     class KC {
+       constructor(CC) {
+         this.attachedToElement = !1, this.attached = {}, this.camera = CC, this.checkInputs = () => {}
+       }
+       add(CC) {
+         const DC = CC.getSimpleName();
+         this.attached[DC] ? oC.c.Warn("camera input of type " + DC + " already exists on camera") : (this.attached[DC] = CC, CC.camera = this.camera, CC.checkInputs && (this.checkInputs = this._addCheckInputs(CC.checkInputs.bind(CC))), this.attachedToElement && CC.attachControl(t … [truncated]
+       }
+       remove(CC) {
+         for (const DC in this.attached) {
+           const lC = this.attached[DC];
+           if (lC === CC) return lC.detachControl(), lC.camera = null, delete this.attached[DC], void this.rebuildInputCheck()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L40-L227` → after: `L27-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L27-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L27-L30) · [Before (L40-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L40-L227)

```diff
-     }
-     var wW = OW(35114);
- 
-     function tW(WW, iW) {
-       let {
-         width: wW,
-         height: tW,
-         colouring: ZW
-       } = iW;
-       const xW = "normals" === ZW,
-         lW = "depth" === ZW;
-       return new Promise((iW => {
-         try {
-           const AW = (0, NW.h)();
-           if (AW.TZ.Lb) return "screenshot" !== WW || null !== ZW ? (console.warn("GLB downloads and coloured screenshots need WebGPU off in Graphics settings"), void iW()) : void(0, LW.f)(cW(AW), wW, tW).finally(iW);
-           const bW = AW.TZ.engine,
- ... (172 more removed lines; see GitHub link above)
+       removeByType(CC) {
+         for (const DC in this.attached) {
+           const lC = this.attached[DC];
+           lC.getClassName() === CC && (lC.detachControl(), lC.camera = null, delete this.attached[DC], this.rebuildInputCheck())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L235-L236` → after: `L33-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L33-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L33-L37) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L235-L236)

```diff
-       downloadScene(WW, iW) {
-         return tW(WW, iW)
+       _addCheckInputs(CC) {
+         const DC = this.checkInputs;
+         return () => {
+           DC(), CC()
+         }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L238-L242` → after: `L39-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L39-L40) · [Before (L238-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L238-L242)

```diff
-       async setAmbientLightIntensity(WW) {
-         const {
-           Color3: iW
-         } = await Promise.all([OW.e(264), OW.e(267)]).then((() => OW(38369)));
-         (0, NW.h)().TZ.bD().ambientColor = iW.FromArray([WW, WW, WW])
+       attachInput(CC) {
+         this.attachedToElement && CC.attachControl(this.noPreventDefault)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L244-L247` → after: `L42-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L42-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L42-L47) · [Before (L244-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L244-L247)

```diff
-       capturePhoto(WW, iW, OW) {
-         return function(WW, iW, OW, mW) {
-           return (0, LW.d)(cW(WW), iW, OW, mW)
-         }((0, NW.h)(), WW, iW, OW)
+       attachElement() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (!this.attachedToElement) {
+           CC = !PC.d.ForceAttachControlToAlwaysPreventDefault && CC, this.attachedToElement = !0, this.noPreventDefault = CC;
+           for (const DC in this.attached) this.attached[DC].attachControl(CC)
+         }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L249-L277` → after: `L49-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L49-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L49-L83) · [Before (L249-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L249-L277)

```diff
-     }
-   },
-   42471: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => LW,
-       f: () => cW
-     });
-     var mW = OW(1876);
-     const EW = 33177600,
-       NW = 3e4;
-     let PW = !1;
- 
-     function LW(WW, iW, OW) {
-       let mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const {
-         scale: LW = 1,
- ... (13 more removed lines; see GitHub link above)
+       detachElement() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         for (const DC in this.attached) this.attached[DC].detachControl(), CC && (this.attached[DC].camera = null);
+         this.attachedToElement = !1
+       }
+       rebuildInputCheck() {
+         this.checkInputs = () => {};
+         for (const CC in this.attached) {
+           const DC = this.attached[CC];
+           DC.checkInputs && (this.checkInputs = this._addCheckInputs(DC.checkInputs.bind(DC)))
+         }
+       }
+       clear() {
+         this.attachedToElement && this.detachElement(!0), this.attached = {}, this.attachedToElement = !1, this.checkInputs = () => {}
+       }
+       serialize(CC) {
+ ... (19 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L279-L290` → after: `L85-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L85-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L85-L90) · [Before (L279-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L279-L290)

```diff
-         };
-         ZW = setTimeout((() => {
-           AW(), tW(new Error("No frame was drawn to capture"))
-         }), NW);
-         try {
-           const mW = function(WW, iW, OW) {
-             const mW = Math.max(1, WW),
-               NW = Math.max(1, iW),
-               PW = Math.min(1, OW / Math.max(mW, NW), Math.sqrt(EW / (mW * NW)));
-             return {
-               width: Math.max(1, Math.floor(mW * PW)),
-               height: Math.max(1, Math.floor(NW * PW))
+         } else
+           for (const lC in this.attached) {
+             const DC = AC[this.attached[lC].getClassName()];
+             if (DC) {
+               const oC = aC.e.Parse((() => new DC), CC, null);
+               this.remove(this.attached[lC]), this.add(oC)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L329` → after: `L96-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L96-L103) · [Before (L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L329)

```diff
-   38626: (WW, iW, OW) => {
+   42788: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => oC.d
+     });
+     var oC = lC(42796);
+     (0, oC.h)()
+   },
+   42796: (CC, DC, lC) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L332-L333` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L106) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L332-L333)

```diff
-       g: () => LW,
-       i: () => PW
+       h: () => hC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L335-L344` → after: `L108-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L108-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L108-L191) · [Before (L335-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L335-L344)

```diff
-     var mW = OW(38623),
-       EW = OW(38631);
-     let NW = 0;
- 
-     function PW(WW, iW) {
-       const OW = WW;
-       OW._noaFaceGroups = null !== iW && void 0 !== iW ? iW : null, OW._noaFaceEpoch = -1, OW._noaFaceMask = -1, OW._noaFaceCount = -1, OW._noaFaceMaterial = null;
-       const mW = WW.hY;
-       mW && 1 === mW.length && (mW[0].indexStart = 0, mW[0].indexCount = WW.getTotalIndices())
-     }
+     var oC = lC(42530),
+       aC = lC(42534),
+       PC = lC(39144),
+       AC = lC(39268),
+       KC = lC(42801),
+       LC = lC(42763),
+       vC = lC(39182);
+     let bC = (() => {
+         var CC;
+         let DC, lC, LC = KC.e,
+           vC = [],
+           bC = [],
+           cC = [],
+           hC = [];
+         return CC = class extends LC {
+           constructor(CC, DC, lC, aC) {
+ ... (68 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L346-L353` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L193-L194) · [Before (L346-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L346-L353)

```diff
-     function LW(WW, iW) {
-       if (iW) {
-         NW++;
-         for (const iW of WW) {
-           const WW = iW._noaFaceGroups;
-           WW && PW(iW, WW)
-         }
-       } else NW = Math.max(0, NW - 1)
+     function hC() {
+       cC || (cC = !0, LC.c.AddNodeConstructor("Light_Type_3", ((CC, DC) => () => new bC(CC, PC.k.Zero(), DC))), (0, vC.f)("BABYLON.HemisphericLight", bC))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L355-L362` → after: `L196-L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L196-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L196-L246) · [Before (L355-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L355-L362)

```diff
- 
-     function cW(WW, iW, OW) {
-       let EW = -1,
-         NW = 0;
-       for (let PW = 0; PW < mW.f; PW++) {
-         const OW = WW[PW],
-           LW = WW[PW + 1];
-         LW > OW && iW & 1 << mW.d[PW] && (EW < 0 && (EW = OW), NW = LW)
+   },
+   39266: (CC, DC, lC) => {
+     lC.d(DC, {
+       Color3: () => oC.e,
+       e: () => oC.f
+     });
+     var oC = lC(39268);
+     (0, oC.g)()
+   },
+   39847: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
+     });
+     var oC = lC(39854);
+     class aC {
+       static GetPlanes(CC) {
+ ... (35 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L367-L383` → after: `L256-L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L256-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L256-L273) · [Before (L367-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L367-L383)

```diff
-       constructor(WW, iW) {
-         this.jZ = WW, this.engine = iW, this.epoch = 0, this.eyeX = NaN, this.eyeY = NaN, this.eyeZ = NaN, this.focalPx = NaN, this.culling = !1, this.range = new Int32Array(2)
-       }
-       apply(WW, iW) {
-         if (!iW) return;
-         const OW = iW.getProjectionMatrix().m,
-           PW = 0 === NW && 0 === OW[15],
-           LW = iW.globalPosition,
-           {
-             engine: wW
-           } = this,
-           tW = PW ? (0, EW.e)(OW, wW.getRenderWidth(), wW.getRenderHeight()) : 0;
-         LW.x === this.eyeX && LW.y === this.eyeY && LW.z === this.eyeZ && tW === this.focalPx && PW === this.culling || (this.epoch++, this.eyeX = LW.x, this.eyeY = LW.y, this.eyeZ = LW.z, this.focalPx = tW, this.culling = PW);
-         const {
-           epoch: ZW,
-           range: xW
- ... (1 more removed lines; see GitHub link above)
+       constructor(CC, DC, lC, aC) {
+         this.normal = new oC.k(CC, DC, lC), this.d = aC
+       }
+       OaC() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+         return "Plane"
+       }
+       getHashCode() {
+         let CC = this.normal.getHashCode();
+         return CC = 397 * CC ^ this.d, CC
+       }
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L385-L412` → after: `L275-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L275-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L275-L330) · [Before (L385-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L385-L412)

```diff
-         for (let NW = 0; NW < jW; NW++) {
-           const WW = bW[NW],
-             iW = WW._noaFaceGroups;
-           if (iW && (WW._noaFaceEpoch !== ZW || WW._noaFaceMaterial !== WW.material)) {
-             WW._noaFaceEpoch = ZW, WW._noaFaceMaterial = WW.material;
-             const OW = WW.hY,
-               NW = OW && 1 === OW.length ? OW[0] : null;
-             let wW = -1;
-             if (PW && NW && (0, mW.w)(WW.material)) {
-               const OW = WW.position,
-                 mW = LW.x - OW.x,
-                 NW = LW.y - OW.y,
-                 PW = LW.z - OW.z,
-                 cW = mW - lW,
-                 ZW = NW - lW,
-                 xW = PW - lW,
- ... (12 more removed lines; see GitHub link above)
+         return 0 !== CC && (DC = 1 / CC), this.normal.x *= DC, this.normal.y *= DC, this.normal.z *= DC, this.d *= DC, this
+       }
+       transform(CC) {
+         const DC = aC._TmpMatrix;
+         CC.invertToRef(DC);
+         const lC = DC.m,
+           oC = this.normal.x,
+           PC = this.normal.y,
+           AC = this.normal.z,
+           KC = this.d,
+           LC = oC * lC[0] + PC * lC[1] + AC * lC[2] + KC * lC[3],
+           vC = oC * lC[4] + PC * lC[5] + AC * lC[6] + KC * lC[7],
+           bC = oC * lC[8] + PC * lC[9] + AC * lC[10] + KC * lC[11],
+           cC = oC * lC[12] + PC * lC[13] + AC * lC[14] + KC * lC[15];
+         return new aC(LC, vC, bC, cC)
+       }
+ ... (40 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L416` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L348) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L416)

```diff
-   38612: (WW, iW, OW) => {
+   40182: (CC, DC, lC) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L421-L431` → after: `L352-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L352-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L352-L364) · [Before (L421-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L421-L431)

```diff
-     const mW = new WeakSet;
-     let EW = 0;
-     const NW = new Set;
- 
-     function PW(WW, iW) {
-       WW._data = iW
-     }
- 
-     function LW(WW) {
-       var iW, OW;
-       (null !== (iW = null === (OW = WW.getBuffer()) || void 0 === OW ? void 0 : OW.aZ) && void 0 !== iW ? iW : 0) > 0 && (mW.add(WW), 0 === EW ? PW(WW, null) : NW.add(WW))
+     class oC {
+       constructor(CC, DC, lC, oC) {
+         this.x = CC, this.y = DC, this.width = lC, this.height = oC
+       }
+       toGlobal(CC, DC) {
+         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
+       }
+       toGlobalToRef(CC, DC, lC) {
+         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
+       }
+       clone() {
+         return new oC(this.x, this.y, this.width, this.height)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L435-L453` → after: `L378-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L378-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L378-L425) · [Before (L435-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L435-L453)

```diff
-       EW++;
-       for (const OW of function(WW) {
-           const iW = new Set;
-           for (const EW of WW) {
-             const WW = EW.geometry;
-             for (const EW of Object.values(null !== (OW = null === WW || void 0 === WW ? void 0 : WW.getVertexBuffers()) && void 0 !== OW ? OW : {})) {
-               var OW;
-               const WW = EW.getWrapperBuffer();
-               mW.has(WW) && iW.add(WW)
-             }
-           }
-           return iW
-         }(WW)) OW.getData() || wW(OW), NW.add(OW);
-       let iW = !0;
-       return () => {
-         if (iW && (iW = !1, EW--, 0 === EW)) {
- ... (3 more removed lines; see GitHub link above)
+       let DC = [0, 1, 2, 0, 2, 3, 4, 5, 6, 4, 6, 7, 8, 9, 10, 8, 10, 11, 12, 13, 14, 12, 14, 15, 16, 17, 18, 16, 18, 19, 20, 21, 22, 20, 22, 23];
+       const lC = [0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0, 0, -1, 0],
+         PC = [],
+         LC = CC.width || CC.size || 1,
+         vC = CC.height || CC.size || 1,
+         bC = CC.depth || CC.size || 1,
+         cC = CC.wrap || !1;
+       let hC = void 0 === CC.topBaseAt ? 1 : CC.topBaseAt,
+         kC = void 0 === CC.bottomBaseAt ? 0 : CC.bottomBaseAt;
+       hC = (hC + 4) % 4, kC = (kC + 4) % 4;
+       let QC = [2, 0, 3, 1][hC],
+         rC = [2, 0, 1, 3][kC],
+         yC = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1];
+       if (cC) {
+         DC = [2, 3, 0, 2, 0, 1, 4, 5, 6, 4, 6, 7, 9, 10, 11, 9, 11, 8, 12, 14, 15, 12, 13, 14], yC = [-1, 1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, 1, 1, 1, -1, 1, -1, -1, 1, -1, 1, -1, 1, -1, -1, 1, 1, -1, -1, 1, -1, -1, -1];
+         let CC = [
+ ... (32 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L458-L462` → after: `L431-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L431-L435) · [Before (L458-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L458-L462)

```diff
-       const iW = WW.getBuffer();
-       if (!iW || !(iW.aZ > 0)) return;
-       const OW = WW._engine,
-         mW = new Uint8Array(iW.aZ);
-       OW.bindArrayBuffer(iW), OW._gl.getBufferSubData(OW._gl.ARRAY_BUFFER, 0, mW), OW._resetVertexBufferBinding(), PW(WW, mW)
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+         lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const oC = new PC.b(CC, lC);
+       DC.sideOrientation = PC.b._GetDefaultSideOrientation(DC.sideOrientation), oC._originalBuilderSideOrientation = DC.sideOrientation;
+       return LC(DC).applyToMesh(oC, DC.updatable), oC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L465` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L446) · [Before (L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L465)

```diff
-   38623: (WW, iW, OW) => {
+   42983: (CC, DC, lC) => {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L467-L473` → after: `L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L448) · [Before (L467-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L467-L473)

```diff
-       d: () => PW,
-       f: () => NW,
-       g: () => cW,
-       k: () => mW,
-       o: () => LW,
-       s: () => EW,
-       w: () => wW
+       c: () => cC
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L475-L486` → after: `L450-L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L450-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L450-L455) · [Before (L475-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L475-L486)

```diff
-     const mW = 6,
-       EW = [0, 2, 4, 1, 3, 5, 0, 2],
-       NW = 6,
-       PW = [1, 0, 3, 2, 5, 4];
-     for (let tW = NW; tW < EW.length; tW++)
-       if (EW[tW] !== EW[tW - NW]) throw new Error("FACE_LAYOUT must repeat a prefix of its base groups");
-     const LW = EW.length + 1,
-       cW = (() => {
-         const WW = [];
-         for (let iW = 0; iW < NW; iW++) WW[EW[iW]] = iW;
-         return WW
-       })();
+     var oC = lC(39144),
+       aC = lC(42942),
+       PC = lC(42951),
+       AC = lC(42991),
+       KC = lC(42704),
+       LC = lC(40814);
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L489` → after: `L458-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L458-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L458-L486) · [Before (L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L489)

```diff
-       return !!WW && WW.backFaceCulling && (0 === WW.transparencyMode || 1 === WW.transparencyMode)
+       const DC = [],
+         lC = [],
+         oC = CC.lines,
+         aC = CC.colors,
+         AC = [];
+       let KC = 0;
+       for (let PC = 0; PC < oC.length; PC++) {
+         const CC = oC[PC];
+         for (let oC = 0; oC < CC.length; oC++) {
+           const {
+             x: LC,
+             y: vC,
+             z: bC
+           } = CC[oC];
+           if (lC.push(LC, vC, bC), aC) {
+             const CC = aC[PC],
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L506-L507` → after: `L489-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L489-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L489-L507) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L506-L507)

```diff
-     function LW(WW, iW, OW) {
-       return Math.min(Math.abs(WW[0] * iW), Math.abs(WW[5] * OW)) / 2
+     function bC(CC) {
+       const DC = CC.dashSize || 3,
+         lC = CC.gapSize || 1,
+         aC = CC.dashNb || 200,
+         AC = CC.points,
+         KC = [],
+         LC = [],
+         vC = oC.k.Zero();
+       let bC, cC, hC, kC = 0,
+         QC = 0;
+       for (hC = 0; hC < AC.length - 1; hC++) AC[hC + 1].subtractToRef(AC[hC], vC), kC += vC.length();
+       const rC = kC / aC,
+         yC = DC * rC / (DC + lC);
+       for (hC = 0; hC < AC.length - 1; hC++) {
+         AC[hC + 1].subtractToRef(AC[hC], vC), bC = Math.floor(vC.length() / rC), vC.normalize();
+         for (let CC = 0; CC < bC; CC++) cC = rC * CC, KC.push(AC[hC].x + cC * vC.x, AC[hC].y + cC * vC.y, AC[hC].z + cC * vC.z), KC.push(AC[hC].x + (cC + yC) * vC.x, AC[hC].y + (cC + yC) * vC.y, AC[hC].z + (cC + yC) * vC.z), LC.push(QC, QC + 1), QC += 2
+ ... (3 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L511` → after: `L511-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L511-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L511-L529) · [Before (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L511)

```diff
-       return EW + NW * WW * WW / iW
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const oC = DC.instance,
+         aC = DC.lines,
+         PC = DC.colors;
+       if (oC) {
+         const CC = oC.getVerticesData(KC.l.PositionKind);
+         let DC, lC;
+         PC && (DC = oC.getVerticesData(KC.l.ColorKind));
+         let AC = 0,
+           LC = 0;
+         for (let oC = 0; oC < aC.length; oC++) {
+           const KC = aC[oC];
+           for (let aC = 0; aC < KC.length; aC++) CC[AC] = KC[aC].x, CC[AC + 1] = KC[aC].y, CC[AC + 2] = KC[aC].z, PC && DC && (lC = PC[oC], DC[LC] = lC[aC].r, DC[LC + 1] = lC[aC].g, DC[LC + 2] = lC[aC].b, DC[LC + 3] = lC[aC].a, LC += 4), AC += 3
+         }
+         return oC.updateVerticesData(KC.l.PositionKind, CC, !1, !1), PC && DC && oC.updateVerticesData(KC.l.ColorKind, DC, !1, !1), oC.refreshBoundingInfo(), oC
+       }
+ ... (3 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L514-L516` → after: `L532-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L532-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L532-L542) · [Before (L514-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L514-L516)

```diff
-     function wW(WW, iW, OW, EW, NW) {
-       const PW = mW.o;
-       return tW(WW[PW], WW[PW + 1], WW[PW + 2], WW[PW + 3], WW[PW + 4], WW[PW + 5], iW, OW, EW, NW)
+     function hC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const oC = DC.colors ? [DC.colors] : null;
+       return cC(CC, {
+         lines: [DC.points],
+         updatable: DC.updatable,
+         instance: DC.instance,
+         colors: oC,
+         useVertexAlpha: DC.useVertexAlpha,
+         material: DC.material
+       }, lC)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L519-L520` → after: `L545-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L545-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L545-L568) · [Before (L519-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L519-L520)

```diff
-     function tW(WW, iW, OW, mW, EW, NW, PW, LW, cW, wW) {
-       return (PW <= WW - wW ? 0 : 1) | (PW >= iW + wW ? 0 : 2) | (LW <= OW - wW ? 0 : 4) | (LW >= mW + wW ? 0 : 8) | (cW <= EW - wW ? 0 : 16) | (cW >= NW + wW ? 0 : 32)
+     function kC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       const PC = DC.points,
+         KC = DC.instance,
+         vC = DC.gapSize || 1,
+         cC = DC.dashSize || 3;
+       if (KC) {
+         const CC = CC => {
+           const DC = oC.k.Zero(),
+             lC = CC.length / 6;
+           let aC, AC, LC, vC, bC = 0,
+             cC = 0;
+           for (LC = 0; LC < PC.length - 1; LC++) PC[LC + 1].subtractToRef(PC[LC], DC), bC += DC.length();
+           const hC = bC / lC,
+             kC = KC._creationDataStorage.dashSize,
+             QC = kC * hC / (kC + KC._creationDataStorage.gapSize);
+ ... (8 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L522-L534` → after: `L570-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L570-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L570-L681) · [Before (L522-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L522-L534)

```diff
-     const ZW = (() => {
-         const WW = [];
-         for (let iW = 0; iW < mW.s.length; iW++) {
-           let OW = 0;
-           for (let EW = iW + 1; EW <= mW.s.length; EW++) {
-             const NW = 1 << mW.s[EW - 1];
-             if (OW & NW) break;
-             OW |= NW, WW.push({
-               start: iW,
-               end: EW,
-               iW: OW
-             })
-           }
+     let QC = !1;
+     QC || (QC = !0, PC.e.CreateLineSystem = vC, PC.e.CreateDashedLines = bC, aC.b.CreateLines = function(CC, DC) {
+       return hC(CC, {
+         points: DC,
+         updatable: arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+         instance: arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null
+       }, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
+     }, aC.b.CreateDashedLines = function(CC, DC, lC, oC, aC) {
+       return kC(CC, {
+         points: DC,
+         dashSize: lC,
+         gapSize: oC,
+         dashNb: aC,
+         updatable: arguments.length > 6 ? arguments[6] : void 0,
+         instance: arguments.length > 7 ? arguments[7] : void 0
+       }, arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null)
+ ... (96 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L537-L542` → after: `L684-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L684-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L684-L691) · [Before (L537-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L537-L542)

```diff
-       })(),
-       xW = [];
- 
-     function lW(WW, iW) {
-       const OW = mW.g[iW];
-       return WW[OW + 1] - WW[OW]
+       }
+       serialize(CC) {
+         super.serialize(CC), CC.color = this.color.OaC(), CC.alpha = this.alpha
+       }
+       static Parse(CC, DC) {
+         const lC = new hC(CC.name, DC);
+         return lC.color = PC.e.FromArray(CC.color), lC.alpha = CC.alpha, lC
+       }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L545-L579` → after: `L704-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L704-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/269.js#L704-L756) · [Before (L545-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/269.js#L545-L579)

```diff
-     function AW(WW, iW, OW) {
-       let EW = 0;
-       for (let PW = 0; PW < mW.k; PW++) lW(WW, PW) > 0 && (EW |= 1 << PW);
-       if (0 === (iW &= EW)) return 0;
-       if (iW === EW) return OW[0] = 0, OW[1] = WW[mW.f], 1;
-       let NW = null,
-         LW = 1 / 0;
-       for (const wW of function(WW) {
-           let iW = xW[WW];
-           if (iW) return iW;
-           const OW = new Map,
-             mW = (WW, iW) => {
-               const mW = 4 * WW + iW.length / 2;
-               OW.has(mW) || OW.set(mW, {
-                 iW: WW,
-                 windows: iW
- ... (19 more removed lines; see GitHub link above)
+     function rC() {
+       QC || (QC = !0, KC.b._LinesMeshParser = (CC, DC) => hC.Parse(CC, DC))
+     }(oC = hC.prototype).enableEdgesRendering ?? (oC.enableEdgesRendering = (0, cC.i)("LinesMesh", "enableEdgesRendering")), (aC = kC.prototype).enableEdgesRendering ?? (aC.enableEdgesRendering = (0, cC.i)("InstancedLinesMesh", "enableEdgesRendering"))
+   },
+   40806: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC
+     });
+     var oC = lC(40814);
+     const aC = (CC, DC, lC) => CC ? CC.getClassName && "Mesh" === CC.getClassName() ? null : !CC.getClassName || "SubMesh" !== CC.getClassName() && "PhysicsBody" !== CC.getClassName() ? CC.clone ? CC.clone() : Array.isArray(CC) ? CC.slice() : lC && "object" === typeof CC ? {
+       ...CC
+     } : null : CC.clone(DC) : null;
+     class PC {
+       static DeepCopy(CC, DC, lC, PC) {
+         let AC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const KC = function(CC) {
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [270];
+ export const ids = [270, 275];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4-L5` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L10) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L5)

```diff
-   38900: (WW, iW, OW) => {
-     var mW = OW(38905);
+   54712: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(54648),
+       aC = lC(42521);
+     let PC = !1;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L7-L12` → after: `L12-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L12-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L12-L30) · [Before (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L7-L12)

```diff
-     function EW(WW) {
-       for (var iW, OW, EW = 0, NW = WW.length, PW = 0; PW < WW.length;) {
-         for (iW = WW[PW], OW = 0; PW < NW && WW[PW] === iW;) ++PW, ++OW;
-         EW += mW.log2(OW) / 7 | 0, EW += mW.log2(iW >>> 0) / 7 | 0, EW += 2
-       }
-       return EW
+     function AC() {
+       PC || (PC = !0, aC.b.prototype._sphericalPolynomialTargetSize = 0, aC.b.prototype.forceSphericalPolynomialsRecompute = function() {
+         this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+       }, Object.defineProperty(aC.b.prototype, "sphericalPolynomial", {
+         get: function() {
+           if (this._texture) {
+             if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+             if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = oC.d.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolynomialCo … [truncated]
+               this._texture._sphericalPolynomial = CC, this._texture._sphericalPolynomialComputed = !0
+             }))), null
+           }
+           return null
+         },
+         set: function(CC) {
+           this._texture && (this._texture._sphericalPolynomial = CC)
+         },
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L14-L22` → after: `L32-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L32-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L32-L50) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L14-L22)

```diff
-     iW.size = EW, iW.encode = function(WW, iW) {
-       iW || (iW = new Uint8Array(EW(WW)));
-       for (var OW, mW, NW = 0, PW = iW.length, LW = 0; LW < WW.length;) {
-         for (OW = WW[LW], mW = 0; LW < WW.length && WW[LW] === OW;) ++LW, ++mW;
-         for (; NW < PW && mW >= 128;) iW[NW++] = 128 + (127 & mW), mW >>>= 7;
-         if (NW >= PW) throw new Error("RLE buffer overflow");
-         for (iW[NW++] = mW, OW >>>= 0; NW < PW && OW >= 128;) iW[NW++] = 128 + (127 & OW), OW >>>= 7;
-         if (NW >= PW) throw new Error("RLE buffer overflow");
-         iW[NW++] = OW
+   },
+   39266: (CC, DC, lC) => {
+     lC.d(DC, {
+       Color3: () => oC.e,
+       e: () => oC.f
+     });
+     var oC = lC(39268);
+     (0, oC.g)()
+   },
+   39847: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
+     });
+     var oC = lC(39854);
+     class aC {
+       static GetPlanes(CC) {
+ ... (3 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L24-L32` → after: `L52-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L52-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L52-L82) · [Before (L24-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L24-L32)

```diff
-       return iW
-     }, iW.decode = function(WW, iW) {
-       for (var OW, mW, EW, NW, PW = iW.length, LW = WW.length, cW = 0, wW = 0; wW < LW;) {
-         for (OW = 0, mW = 0; wW < LW && WW[wW] >= 128;) OW += (127 & WW[wW++]) << mW, mW += 7;
-         if (OW += WW[wW++] << mW, wW >= LW) throw new Error("RLE buffer underrun");
-         if (cW + OW > PW) throw new Error("Chunk buffer overflow");
-         for (EW = 0, mW = 0; wW < LW && WW[wW] >= 128;) EW += (127 & WW[wW++]) << mW, mW += 7;
-         if (wW >= LW) throw new Error("RLE buffer underrun");
-         for (EW += WW[wW++] << mW, NW = 0; NW < OW; ++NW) iW[cW++] = EW
+       static GetNearPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[2], DC.normal.y = lC[7] + lC[6], DC.normal.z = lC[11] + lC[10], DC.d = lC[15] + lC[14], DC.normalize()
+       }
+       static GetFarPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[2], DC.normal.y = lC[7] - lC[6], DC.normal.z = lC[11] - lC[10], DC.d = lC[15] - lC[14], DC.normalize()
+       }
+       static GetLeftPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] + lC[0], DC.normal.y = lC[7] + lC[4], DC.normal.z = lC[11] + lC[8], DC.d = lC[15] + lC[12], DC.normalize()
+       }
+       static GetRightPlaneToRef(CC, DC) {
+         const lC = CC.m;
+         DC.normal.x = lC[3] - lC[0], DC.normal.y = lC[7] - lC[4], DC.normal.z = lC[11] - lC[8], DC.d = lC[15] - lC[12], DC.normalize()
+       }
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L37-L88` → after: `L86-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L86-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L86-L167) · [Before (L37-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L37-L88)

```diff
-   38905: (WW, iW) => {
-     function OW(WW) {
-       var iW = 32;
-       return (WW &= -WW) && iW--, 65535 & WW && (iW -= 16), 16711935 & WW && (iW -= 8), 252645135 & WW && (iW -= 4), 858993459 & WW && (iW -= 2), 1431655765 & WW && (iW -= 1), iW
-     }
-     iW.INT_BITS = 32, iW.INT_MAX = 2147483647, iW.INT_MIN = -1 << 31, iW.sign = function(WW) {
-       return (WW > 0) - (WW < 0)
-     }, iW.abs = function(WW) {
-       var iW = WW >> 31;
-       return (WW ^ iW) - iW
-     }, iW.min = function(WW, iW) {
-       return iW ^ (WW ^ iW) & -(WW < iW)
-     }, iW.max = function(WW, iW) {
-       return WW ^ (WW ^ iW) & -(WW < iW)
-     }, iW.isPow2 = function(WW) {
-       return !(WW & WW - 1) && !!WW
- ... (36 more removed lines; see GitHub link above)
+   39854: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC
+     });
+     var oC = lC(39144);
+     class aC {
+       constructor(CC, DC, lC, aC) {
+         this.normal = new oC.k(CC, DC, lC), this.d = aC
+       }
+       OaC() {
+         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       }
+       clone() {
+         return new aC(this.normal.x, this.normal.y, this.normal.z, this.d)
+       }
+       getClassName() {
+ ... (66 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L91` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L171) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L91)

```diff
-   41343: (WW, iW, OW) => {
+   39136: (CC, DC, lC) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L93-L95` → after: `L173-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L173-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L173-L179) · [Before (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L93-L95)

```diff
-       emptyColumnHeight: () => sW,
-       loadHeatmapSchematic: () => MW,
-       readSchematicBlocks: () => KW
+       Matrix: () => oC.d,
+       Quaternion: () => oC.e,
+       RegisterMathVector: () => oC.f,
+       TmpVectors: () => oC.g,
+       Vector2: () => oC.i,
+       tQ: () => oC.k,
+       Vector4: () => oC.l
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L97-L179` → after: `L181-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L181-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L181-L190) · [Before (L97-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L97-L179)

```diff
-     var mW = OW(2484),
-       EW = OW.n(mW),
-       NW = OW(2437),
-       PW = OW(38900),
-       LW = OW(182),
-       cW = OW(5725),
-       wW = OW(40748);
-     const tW = [{
-         name: "x",
-         type: "int"
-       }, {
-         name: "y",
-         type: "int"
-       }, {
-         name: "z",
-         type: "int"
- ... (67 more removed lines; see GitHub link above)
+     var oC = lC(39144);
+     (0, oC.f)()
+   },
+   40182: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC
+     });
+     class oC {
+       constructor(CC, DC, lC, oC) {
+         this.x = CC, this.y = DC, this.width = lC, this.height = oC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L181-L254` → after: `L192-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L192-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L192-L199) · [Before (L181-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L181-L254)

```diff
-     }
-     async function KW(WW, iW) {
-       var OW;
-       if (WW.byteLength < 4) throw new Error("The file is too short to be a schematic.");
-       const mW = new DataView(WW.buffer, WW.byteOffset, WW.byteLength).getUint32(0, !0);
-       if (mW > bW) throw new Error("The file isn't a schematic this version of Bloxd can read.");
-       const EW = (mW >= AW ? lW : xW).decode(NW.OZ.from(WW.subarray(4)), 0).value;
-       if (!EW) throw new Error("The file isn't a schematic.");
-       if (0 === EW.chunkData.length) throw new Error("The schematic has no blocks in it.");
-       const LW = null !== (OW = EW.pasteOffset) && void 0 !== OW ? OW : {
-           x: 0,
-           y: 0,
-           z: 0
-         },
-         cW = [LW.x, LW.y, LW.z].map((WW => Math.floor(WW / kW))),
-         wW = EW.chunkData.map((WW => ({
- ... (58 more removed lines; see GitHub link above)
+       toGlobal(CC, DC) {
+         return new oC(this.x * CC, this.y * DC, this.width * CC, this.height * DC)
+       }
+       toGlobalToRef(CC, DC, lC) {
+         return lC.x = this.x * CC, lC.y = this.y * DC, lC.width = this.width * CC, lC.height = this.height * DC, this
+       }
+       clone() {
+         return new oC(this.x, this.y, this.width, this.height)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L257-L261` → after: `L202-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L202-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L202-L215) · [Before (L257-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L257-L261)

```diff
- 
-     function SW(WW) {
-       if (0 === WW) return !0;
-       const iW = cW.j[WW];
-       return void 0 === iW || iW.dl || iW.transTex || !1 === iW.solid
+   },
+   54648: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => vC
+     });
+     var oC = lC(39144),
+       aC = lC(39177),
+       PC = lC(42517),
+       AC = lC(39147),
+       KC = lC(39268);
+     class LC {
+       constructor(CC, DC, lC, oC) {
+         this.name = CC, this.worldAxisForNormal = DC, this.worldAxisForFileX = lC, this.worldAxisForFileY = oC
+       }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L263-L272` → after: `L217-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L217-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L217-L284) · [Before (L263-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L263-L272)

```diff
- 
-     function YW(WW) {
-       let iW = 1 / 0,
-         OW = -1 / 0,
-         mW = 1 / 0,
-         EW = -1 / 0;
-       for (const {
-           chunkX: AW,
-           chunkZ: bW,
-           heights: jW
+     class vC {
+       static _NearestPow2Floor(CC) {
+         return CC <= 1 ? 1 : 1 << Math.floor(Math.log2(CC))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(CC) {
+         if (!CC.isCube) return null;
+         CC.YV()?.eQ().flushFramebuffer();
+         const DC = CC.getSize().width,
+           lC = CC._sphericalPolynomialTargetSize,
+           oC = lC > 0 ? this._NearestPow2Floor(lC) : 0,
+           aC = !CC.noMipmap && !0 === CC._texture?.generateMipMaps,
+           PC = oC > 0 && oC < DC && aC,
+           AC = PC ? Math.max(0, Math.round(Math.log2(DC / oC))) : 0,
+           KC = PC ? Math.max(1, Math.floor(DC / Math.pow(2, AC))) : DC,
+           LC = CC.readPixels(0, AC, void 0, !1),
+           vC = CC.readPixels(1, AC, void 0, !1);
+ ... (52 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L274-L308` → after: `L286-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L286-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L286-L341) · [Before (L274-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L274-L308)

```diff
-         of WW) jW.forEach(((WW, NW) => {
-         if (WW === sW) return;
-         const PW = AW * kW + NW % kW,
-           LW = bW * kW + Math.floor(NW / kW);
-         iW = Math.min(iW, PW), OW = Math.max(OW, PW), mW = Math.min(mW, LW), EW = Math.max(EW, LW)
-       }));
-       const NW = OW - iW + 1,
-         PW = EW - mW + 1,
-         LW = Math.max(1, Math.ceil(NW / UW), Math.ceil(PW / UW)),
-         cW = Math.ceil(NW / LW),
-         wW = Math.ceil(PW / LW),
-         tW = document.createElement("canvas");
-       tW.width = cW, tW.height = wW;
-       const ZW = tW.getContext("2d");
-       if (!ZW) throw new Error("Couldn't draw the schematic from above.");
-       const xW = ZW.createImageData(cW, wW),
- ... (19 more removed lines; see GitHub link above)
+         if (CC instanceof Float32Array) return AC;
+         const vC = new(0, CC.constructor)(PC);
+         for (let bC = 0; bC < PC; bC++) vC[bC] = AC[bC] + .5 | 0;
+         return vC
+       }
+       static ConvertCubeMapToSphericalPolynomial(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const lC = DC > 0 ? this._NearestPow2Floor(DC) : 0;
+         if (lC > 0 && CC.size > lC) {
+           const DC = 5 === CC.format ? 4 : 3,
+             oC = ["right", "left", "up", "down", "front", "back"],
+             aC = {};
+           for (const PC of oC) aC[PC] = this._DownsampleFace(CC[PC], CC.size, lC, DC);
+           CC = {
+             ...CC,
+             ...aC,
+ ... (40 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L311` → after: `L344-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L344-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L344-L354) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L311)

```diff
- 
+     vC._FileFaces = [new LC("right", new oC.k(1, 0, 0), new oC.k(0, 0, -1), new oC.k(0, -1, 0)), new LC("left", new oC.k(-1, 0, 0), new oC.k(0, 0, 1), new oC.k(0, -1, 0)), new LC("up", new oC.k(0, 1, 0), new oC.k(1, 0, 0), new oC.k(0, 0, 1)), new LC("down", new oC.k(0, -1, 0), ne … [truncated]
+   },
+   54484: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => oC.i,
+       d: () => oC.n
+     });
+     var oC = lC(42585);
+     (0, oC.q)()
+   },
+   40003: (CC, DC, lC) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L313-L314` → after: `L356-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L356-L358) · [Before (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L313-L314)

```diff
-       return new Promise((WW => {
-         setTimeout(WW, 0)
+       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (CC => {
+         const DC = 16 * Math.random() | 0;
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L322-L327` → after: `L369-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L369-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L369-L407) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L322-L327)

```diff
-     var mW = OW(40751);
-     async function EW() {
-       const {
-         averageColors: WW
-       } = await OW.e(234).then((() => OW(35332)));
-       return new mW.d(WW)
+     var oC = lC(54675),
+       aC = lC(54691);
+     class PC {
+       static ExpandRGBDTexture(CC) {
+         const DC = CC._texture;
+         if (!DC || !CC.isRGBD) return;
+         const aC = DC.eQ(),
+           PC = aC.getCaps(),
+           AC = DC.isReady;
+         let KC = !1;
+         PC.textureHalfFloatRender && PC.textureHalfFloatLinearFiltering ? (KC = !0, DC.type = 2) : PC.textureFloatRender && PC.textureFloatLinearFiltering && (KC = !0, DC.type = 1), KC && (DC.isReady = !1, DC._isRGBD = !1, DC.invertY = !1);
+         const LC = async () => {
+           const PC = aC.isWebGPU,
+             AC = PC ? 1 : 0;
+           DC.isReady = !1, PC ? await lC.e(666).then((() => lC(65190))) : await lC.e(648).then((() => lC(65195)));
+           const KC = new oC.d("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, aC, !1, void 0, DC.type, void 0, null, !1, void 0, AC);
+ ... (23 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L330` → after: `L410-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L410-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L410-L420) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L330)

```diff
-   40751: (WW, iW, OW) => {
+   65022: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       AsyncLoop: () => oC.d,
+       RegisterTools: () => oC.h,
+       Tools: () => oC.j,
+       className: () => oC.k
+     });
+     var oC = lC(42651);
+     (0, oC.h)()
+   },
+   54730: (CC, DC, lC) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L332-L333` → after: `L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L422) · [Before (L332-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L332-L333)

```diff
-       d: () => LW,
-       e: () => PW
+       d: () => aC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L344` → after: `L426-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L426-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L426-L429) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L344)

```diff
-         this.averages = WW, this.byId = new Map
+         this._pendingActions = new Array, this._workerInfos = CC.map((CC => ({
+           workerPromise: Promise.resolve(CC),
+           idle: !0
+         })))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L346-L354` → after: `L431-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L431-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L431-L435) · [Before (L346-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L346-L354)

```diff
-       get(WW) {
-         var iW, OW, PW, LW, cW;
-         const wW = this.byId.get(WW);
-         if (void 0 !== wW) return wW;
-         const tW = null !== (iW = null === (OW = mW.j[WW]) || void 0 === OW ? void 0 : OW.name) && void 0 !== iW ? iW : "",
-           ZW = tW.split("|")[0],
-           xW = null !== (PW = this.averages[tW]) && void 0 !== PW ? PW : this.averages[ZW],
-           lW = null !== (LW = null !== (cW = null === xW || void 0 === xW ? void 0 : xW[0]) && void 0 !== cW ? cW : EW[ZW]) && void 0 !== LW ? LW : 0 === (null === xW || void 0 === xW ? void 0 : xW.length) ? null : NW;
-         return this.byId.set(WW, lW), lW
+       dispose() {
+         for (const CC of this._workerInfos) CC.workerPromise.then((CC => {
+           CC.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L356-L359` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L437-L438) · [Before (L356-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L356-L359)

```diff
-       getDrawnIds() {
-         const WW = new Uint8Array(65536);
-         for (let iW = 1; iW < 65536; iW++) void 0 !== mW.j[iW] && null !== this.get(iW) && (WW[iW] = 1);
-         return WW
+       push(CC) {
+         this._executeOnIdleWorker(CC) || this._pendingActions.push(CC)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L361-L367` → after: `L440-L16191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L440-L16191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/270.js#L440-L16191) · [Before (L361-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/270.js#L361-L367)

```diff
-       drawPixel(WW, iW, OW, mW, EW, NW) {
-         const LW = function(WW, iW, OW) {
-             const mW = WW - iW + (WW - OW);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * mW))
-           }(mW, EW === PW ? mW : EW, NW === PW ? mW : NW),
-           cW = this.get(OW);
-         WW[iW] = cW[0] * LW, WW[iW + 1] = cW[1] * LW, WW[iW + 2] = cW[2] * LW, WW[iW + 3] = 255
+       _executeOnIdleWorker(CC) {
+         for (const DC of this._workerInfos)
+           if (DC.idle) return this._execute(DC, CC), !0;
+         return !1
+       }
+       _execute(CC, DC) {
+         CC.idle = !1, CC.workerPromise.then((lC => {
+           DC(lC, (() => {
+             const DC = this._pendingActions.shift();
+             DC ? this._execute(CC, DC) : CC.idle = !0
+           }))
+         }))
+       }
+     }
+     class aC extends oC {
+       constructor(CC, DC) {
+ ... (15736 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (120 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L2)

```diff
- export const ids = [271, 272];
+ export const ids = [271];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   41765: (WW, iW, OW) => {
+   39165: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L6-L7)

```diff
-       c: () => tW,
-       e: () => xW
+       b: () => aC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L9-L54` → after: `L8-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L30) · [Before (L9-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L9-L54)

```diff
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(38241),
-       PW = OW(38372),
-       LW = OW(41773),
-       cW = OW(41732),
-       wW = OW(38299);
-     let tW = (() => {
-         var WW;
-         let iW, OW, cW = LW.b,
-           wW = [],
-           tW = [],
-           ZW = [],
-           xW = [];
-         return WW = class extends cW {
-           constructor(WW, iW, OW, EW) {
- ... (30 more removed lines; see GitHub link above)
+     var oC = lC(39174);
+     class aC {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     aC.Instances = [], aC.OnEnginesDisposedObservable = new oC.c, aC._LastCreatedScene = null, aC.UseFallbackTexture = !0, aC.FallbackTexture = ""
+   },
+   39157: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => oC
+     });
+     class oC {
+ ... (7 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L56-L92` → after: `L32-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L32-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L32-L46) · [Before (L56-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L56-L92)

```diff
-         }, (() => {
-           const NW = "function" === typeof Symbol && Symbol.metadata ? Object.create(cW[Symbol.metadata] ?? null) : void 0;
-           iW = [(0, EW.n)()], OW = [(0, EW.K)()], (0, mW.e)(null, null, iW, {
-             kind: "field",
-             name: "groundColor",
-             static: !1,
-             private: !1,
-             access: {
-               has: WW => "groundColor" in WW,
-               get: WW => WW.groundColor,
-               set: (WW, iW) => {
-                 WW.groundColor = iW
-               }
-             },
-             metadata: NW
-           }, wW, tW), (0, mW.e)(null, null, OW, {
- ... (21 more removed lines; see GitHub link above)
+         oC.MatrixUse64Bits = CC, oC.MatrixCurrentType = oC.MatrixUse64Bits ? Array : Float32Array, oC.MatrixTrackedMatrices = null
+       }
+     }
+     oC.MatrixUse64Bits = !1, oC.MatrixTrackPrecisionChange = !0, oC.MatrixCurrentType = Float32Array, oC.MatrixTrackedMatrices = []
+   },
+   39179: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => KC,
+       g: () => vC,
+       i: () => LC,
+       m: () => oC,
+       n: () => PC,
+       p: () => AC
+     });
+     class oC {}
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L94-L95` → after: `L48-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L48-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L48-L162) · [Before (L94-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L94-L95)

```diff
-     function xW() {
-       ZW || (ZW = !0, cW.d.AddNodeConstructor("Light_Type_3", ((WW, iW) => () => new tW(WW, NW.q.Zero(), iW))), (0, wW.h)("BABYLON.HemisphericLight", tW))
+     function aC(CC) {
+       CC.updateFlag = oC._UpdateFlagSeed++
+     }
+ 
+     function PC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const aC = CC.OaC(),
+         PC = DC.OaC(),
+         AC = aC[0],
+         KC = aC[1],
+         LC = aC[2],
+         vC = aC[3],
+         bC = aC[4],
+         cC = aC[5],
+         hC = aC[6],
+         kC = aC[7],
+ ... (99 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L98` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L166) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L98)

```diff
-   38937: (WW, iW, OW) => {
+   39144: (CC, DC, lC) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L100` → after: `L168-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L168-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L168-L174) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L100)

```diff
-       e: () => EW
+       d: () => rC,
+       e: () => QC,
+       f: () => EC,
+       g: () => iC,
+       i: () => cC,
+       k: () => hC,
+       l: () => kC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L102` → after: `L176-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L176-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L176-L183) · [Before (L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L102)

```diff
-     var mW = OW(38939);
+     var oC = lC(39147),
+       aC = lC(39150),
+       PC = lC(39157),
+       AC = lC(39165),
+       KC = lC(39177),
+       LC = lC(39179),
+       vC = lC(39182);
+     const bC = CC => parseInt(CC.toString().replace(/\W/g, ""));
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L104-L107` → after: `L185-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L185-L188) · [Before (L104-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L104-L107)

```diff
-       static GetPlanes(WW) {
-         const iW = [];
-         for (let OW = 0; OW < 6; OW++) iW.push(new mW.c(0, 0, 0, 0));
-         return EW.GetPlanesToRef(WW, iW), iW
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         this.x = CC, this.y = DC
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L109-L111` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L190-L191) · [Before (L109-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L109-L111)

```diff
-       static GetNearPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] + OW[2], iW.normal.y = OW[7] + OW[6], iW.normal.z = OW[11] + OW[10], iW.d = OW[15] + OW[14], iW.normalize()
+       toString() {
+         return `{X: ${this.x} Y: ${this.y}}`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L113-L115` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L193-L194) · [Before (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L113-L115)

```diff
-       static GetFarPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] - OW[2], iW.normal.y = OW[7] - OW[6], iW.normal.z = OW[11] - OW[10], iW.d = OW[15] - OW[14], iW.normalize()
+       getClassName() {
+         return "Vector2"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L117-L119` → after: `L196-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L196-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L196-L198) · [Before (L117-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L117-L119)

```diff
-       static GetLeftPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] + OW[0], iW.normal.y = OW[7] + OW[4], iW.normal.z = OW[11] + OW[8], iW.d = OW[15] + OW[12], iW.normalize()
+       getHashCode() {
+         let CC = bC(this.x);
+         return CC = 397 * CC ^ bC(this.y), CC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L121-L123` → after: `L200-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L200-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L200-L665) · [Before (L121-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L121-L123)

```diff
-       static GetRightPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] - OW[0], iW.normal.y = OW[7] - OW[4], iW.normal.z = OW[11] - OW[8], iW.d = OW[15] - OW[12], iW.normalize()
+       toArray(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return CC[DC] = this.x, CC[DC + 1] = this.y, this
+       }
+       Nb(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return cC.FromArrayToRef(CC, DC, this), this
+       }
+       OaC() {
+         return [this.x, this.y]
+       }
+       mF(CC) {
+         return this.x = CC.x, this.y = CC.y, this
+       }
+       ZDC(CC, DC) {
+         return this.x = CC, this.y = DC, this
+ ... (450 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L125` → after: `L667-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L667-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L667-L908) · [Before (L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L125)

```diff
-       static GetTopPlaneToRef(WW, iW) {
+       maximizeInPlace(CC) {
+         return this.maximizeInPlaceFromFloats(CC._x, CC._y, CC._z)
+       }
+       minimizeInPlaceFromFloats(CC, DC, lC) {
+         return CC < this._x && (this.x = CC), DC < this._y && (this.y = DC), lC < this._z && (this.z = lC), this
+       }
+       maximizeInPlaceFromFloats(CC, DC, lC) {
+         return CC > this._x && (this.x = CC), DC > this._y && (this.y = DC), lC > this._z && (this.z = lC), this
+       }
+       isNonUniformWithinEpsilon(CC) {
+         const DC = Math.abs(this._x),
+           lC = Math.abs(this._y);
+         if (!(0, KC.WithinEpsilon)(DC, lC, CC)) return !0;
+         const oC = Math.abs(this._z);
+         return !(0, KC.WithinEpsilon)(DC, oC, CC) || !(0, KC.WithinEpsilon)(lC, oC, CC)
+       }
+ ... (226 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L127` → after: `L910-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L910-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L910-L1401) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L127)

```diff
-         iW.normal.x = OW[3] - OW[1], iW.normal.y = OW[7] - OW[5], iW.normal.z = OW[11] - OW[9], iW.d = OW[15] - OW[13], iW.normalize()
+         return aC._x = CC * PC[0] + DC * PC[4] + lC * PC[8], aC._y = CC * PC[1] + DC * PC[5] + lC * PC[9], aC._z = CC * PC[2] + DC * PC[6] + lC * PC[10], aC._isDirty = !0, aC
+       }
+       static CatmullRom(CC, DC, lC, oC, aC) {
+         const PC = aC * aC,
+           AC = aC * PC,
+           KC = .5 * (2 * DC._x + (-CC._x + lC._x) * aC + (2 * CC._x - 5 * DC._x + 4 * lC._x - oC._x) * PC + (-CC._x + 3 * DC._x - 3 * lC._x + oC._x) * AC),
+           LC = .5 * (2 * DC._y + (-CC._y + lC._y) * aC + (2 * CC._y - 5 * DC._y + 4 * lC._y - oC._y) * PC + (-CC._y + 3 * DC._y - 3 * lC._y + oC._y) * AC),
+           vC = .5 * (2 * DC._z + (-CC._z + lC._z) * aC + (2 * CC._z - 5 * DC._z + 4 * lC._z - oC._z) * PC + (-CC._z + 3 * DC._z - 3 * lC._z + oC._z) * AC);
+         return new hC(KC, LC, vC)
+       }
+       static Clamp(CC, DC, lC) {
+         const oC = new hC;
+         return hC.ClampToRef(CC, DC, lC, oC), oC
+       }
+       static ClampToRef(CC, DC, lC, oC) {
+         let aC = CC._x;
+ ... (476 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L129` → after: `L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1403) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L129)

```diff
-       static GetBottomPlaneToRef(WW, iW) {
+       static TransformNormalFromFloatsToRef(CC, DC, lC, oC, aC, PC) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L131` → after: `L1405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1405) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L131)

```diff
-         iW.normal.x = OW[3] + OW[1], iW.normal.y = OW[7] + OW[5], iW.normal.z = OW[11] + OW[9], iW.d = OW[15] + OW[13], iW.normalize()
+         return PC.x = CC * AC[0] + DC * AC[4] + lC * AC[8], PC.y = CC * AC[1] + DC * AC[5] + lC * AC[9], PC.z = CC * AC[2] + DC * AC[6] + lC * AC[10], PC.w = oC, PC
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L133-L134` → after: `L1407-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1407-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1407-L1409) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L133-L134)

```diff
-       static GetPlanesToRef(WW, iW) {
-         EW.GetNearPlaneToRef(WW, iW[0]), EW.GetFarPlaneToRef(WW, iW[1]), EW.GetLeftPlaneToRef(WW, iW[2]), EW.GetRightPlaneToRef(WW, iW[3]), EW.GetTopPlaneToRef(WW, iW[4]), EW.GetBottomPlaneToRef(WW, iW[5])
+       static FromVector3(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return new kC(CC._x, CC._y, CC._z, DC)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L136-L139` → after: `L1411-L1412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1411-L1412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1411-L1412) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L136-L139)

```diff
-       static IsPointInFrustum(WW, iW) {
-         for (let OW = 0; OW < 6; OW++)
-           if (iW[OW].dotCoordinate(WW) < 0) return !1;
-         return !0
+       static Dot(CC, DC) {
+         return CC.x * DC.x + CC.y * DC.y + CC.z * DC.z + CC.w * DC.w
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L142-L147` → after: `L1415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1415) · [Before (L142-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L142-L147)

```diff
-   },
-   38939: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => EW
-     });
-     var mW = OW(38241);
+     kC._V8PerformanceHack = new kC(.5, .5, .5, .5), kC._ZeroReadOnly = kC.Zero();
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L149-L150` → after: `L1417-L1418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1417-L1418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1417-L1418) · [Before (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L149-L150)

```diff
-       constructor(WW, iW, OW, EW) {
-         this.normal = new mW.q(WW, iW, OW), this.d = EW
+       get x() {
+         return this._x
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L152-L153` → after: `L1420-L1421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1420-L1421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1420-L1421) · [Before (L152-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L152-L153)

```diff
-       wEW() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
+       set x(CC) {
+         this._x = CC, this._isDirty = !0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L155-L156` → after: `L1423-L1449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1423-L1449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1423-L1449) · [Before (L155-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L155-L156)

```diff
-       clone() {
-         return new EW(this.normal.x, this.normal.y, this.normal.z, this.d)
+       get y() {
+         return this._y
+       }
+       set y(CC) {
+         this._y = CC, this._isDirty = !0
+       }
+       get z() {
+         return this._z
+       }
+       set z(CC) {
+         this._z = CC, this._isDirty = !0
+       }
+       get w() {
+         return this._w
+       }
+       set w(CC) {
+ ... (11 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L159` → after: `L1452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1452) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L159)

```diff
-         return "Plane"
+         return "Quaternion"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L162-L163` → after: `L1455-L1456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1455-L1456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1455-L1456) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L162-L163)

```diff
-         let WW = this.normal.getHashCode();
-         return WW = 397 * WW ^ this.d, WW
+         let CC = bC(this._x);
+         return CC = 397 * CC ^ bC(this._y), CC = 397 * CC ^ bC(this._z), CC = 397 * CC ^ bC(this._w), CC
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L165-L168` → after: `L1458-L1459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1458-L1459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1458-L1459) · [Before (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L165-L168)

```diff
-       normalize() {
-         const WW = Math.sqrt(this.normal.x * this.normal.x + this.normal.y * this.normal.y + this.normal.z * this.normal.z);
-         let iW = 0;
-         return 0 !== WW && (iW = 1 / WW), this.normal.x *= iW, this.normal.y *= iW, this.normal.z *= iW, this.d *= iW, this
+       OaC() {
+         return [this._x, this._y, this._z, this._w]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L170-L182` → after: `L1461-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1461-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1461-L1463) · [Before (L170-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L170-L182)

```diff
-       transform(WW) {
-         const iW = EW._TmpMatrix;
-         WW.invertToRef(iW);
-         const OW = iW.m,
-           mW = this.normal.x,
-           NW = this.normal.y,
-           PW = this.normal.z,
-           LW = this.d,
-           cW = mW * OW[0] + NW * OW[1] + PW * OW[2] + LW * OW[3],
-           wW = mW * OW[4] + NW * OW[5] + PW * OW[6] + LW * OW[7],
-           tW = mW * OW[8] + NW * OW[9] + PW * OW[10] + LW * OW[11],
-           ZW = mW * OW[12] + NW * OW[13] + PW * OW[14] + LW * OW[15];
-         return new EW(cW, wW, tW, ZW)
+       toArray(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return CC[DC] = this._x, CC[DC + 1] = this._y, CC[DC + 2] = this._z, CC[DC + 3] = this._w, this
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L184-L185` → after: `L1465-L1467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1465-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1465-L1467) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L184-L185)

```diff
-       dotCoordinate(WW) {
-         return this.normal.x * WW.x + this.normal.y * WW.y + this.normal.z * WW.z + this.d
+       Nb(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         return QC.FromArrayToRef(CC, DC, this)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L187-L199` → after: `L1469-L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1469-L1470) · [Before (L187-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L187-L199)

```diff
-       copyFromPoints(WW, iW, OW) {
-         const mW = iW.x - WW.x,
-           EW = iW.y - WW.y,
-           NW = iW.z - WW.z,
-           PW = OW.x - WW.x,
-           LW = OW.y - WW.y,
-           cW = OW.z - WW.z,
-           wW = EW * cW - NW * LW,
-           tW = NW * PW - mW * cW,
-           ZW = mW * LW - EW * PW,
-           xW = Math.sqrt(wW * wW + tW * tW + ZW * ZW);
-         let lW;
-         return lW = 0 !== xW ? 1 / xW : 0, this.normal.x = wW * lW, this.normal.y = tW * lW, this.normal.z = ZW * lW, this.d = -(this.normal.x * WW.x + this.normal.y * WW.y + this.normal.z * WW.z), this
+       equals(CC) {
+         return CC && this._x === CC._x && this._y === CC._y && this._z === CC._z && this._w === CC._w
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L201-L202` → after: `L1472-L1474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1472-L1474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1472-L1474) · [Before (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L201-L202)

```diff
-       isFrontFacingTo(WW, iW) {
-         return mW.q.Dot(this.normal, WW) <= iW
+       equalsWithEpsilon(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.c;
+         return CC && (0, KC.WithinEpsilon)(this._x, CC._x, DC) && (0, KC.WithinEpsilon)(this._y, CC._y, DC) && (0, KC.WithinEpsilon)(this._z, CC._z, DC) && (0, KC.WithinEpsilon)(this._w, CC._w, DC)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L204-L205` → after: `L1476-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1476-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1476-L1478) · [Before (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L204-L205)

```diff
-       signedDistanceTo(WW) {
-         return mW.q.Dot(WW, this.normal) + this.d
+       isApprox(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : oC.c;
+         return CC && ((0, KC.WithinEpsilon)(this._x, CC._x, DC) && (0, KC.WithinEpsilon)(this._y, CC._y, DC) && (0, KC.WithinEpsilon)(this._z, CC._z, DC) && (0, KC.WithinEpsilon)(this._w, CC._w, DC) || (0, KC.WithinEpsilon)(this._x, -CC._x, DC) && (0, KC.WithinEpsilon)(this._y, - … [truncated]
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L207-L208` → after: `L1480-L1481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1480-L1481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1480-L1481) · [Before (L207-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L207-L208)

```diff
-       static FromArray(WW) {
-         return new EW(WW[0], WW[1], WW[2], WW[3])
+       clone() {
+         return new QC(this._x, this._y, this._z, this._w)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L210-L212` → after: `L1483-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1483-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1483-L1484) · [Before (L210-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L210-L212)

```diff
-       static FromPoints(WW, iW, OW) {
-         const mW = new EW(0, 0, 0, 0);
-         return mW.copyFromPoints(WW, iW, OW), mW
+       mF(CC) {
+         return this._x = CC._x, this._y = CC._y, this._z = CC._z, this._w = CC._w, this._isDirty = !0, this
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L214-L216` → after: `L1486-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1486-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1486-L1487) · [Before (L214-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L214-L216)

```diff
-       static FromPositionAndNormal(WW, iW) {
-         const OW = new EW(0, 0, 0, 0);
-         return this.FromPositionAndNormalToRef(WW, iW, OW)
+       ZDC(CC, DC, lC, oC) {
+         return this._x = CC, this._y = DC, this._z = lC, this._w = oC, this._isDirty = !0, this
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L218-L219` → after: `L1489-L1490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1489-L1490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1489-L1490) · [Before (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L218-L219)

```diff
-       static FromPositionAndNormalToRef(WW, iW, OW) {
-         return OW.normal.HJ(iW), OW.normal.normalize(), OW.d = -WW.dot(OW.normal), OW
+       set(CC, DC, lC, oC) {
+         return this.ZDC(CC, DC, lC, oC)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L221-L223` → after: `L1492-L1493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1492-L1493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1492-L1493) · [Before (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L221-L223)

```diff
-       static SignedDistanceToPlaneFromPositionAndNormal(WW, iW, OW) {
-         const EW = -(iW.x * WW.x + iW.y * WW.y + iW.z * WW.z);
-         return mW.q.Dot(OW, iW) + EW
+       pCC(CC) {
+         return this.ZDC(CC, CC, CC, CC)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L225-L234` → after: `L1495-L1496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1495-L1496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1495-L1496) · [Before (L225-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L225-L234)

```diff
-     }
-     EW._TmpMatrix = mW.d.Identity()
-   },
-   39271: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => mW
-     });
-     class mW {
-       constructor(WW, iW, OW, mW) {
-         this.x = WW, this.y = iW, this.width = OW, this.height = mW
+       add(CC) {
+         return new QC(this._x + CC._x, this._y + CC._y, this._z + CC._z, this._w + CC._w)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L236-L237` → after: `L1498-L1499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1498-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1498-L1499) · [Before (L236-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L236-L237)

```diff
-       toGlobal(WW, iW) {
-         return new mW(this.x * WW, this.y * iW, this.width * WW, this.height * iW)
+       addInPlace(CC) {
+         return this._x += CC._x, this._y += CC._y, this._z += CC._z, this._w += CC._w, this._isDirty = !0, this
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L239-L240` → after: `L1501-L1502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1501-L1502) · [Before (L239-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L239-L240)

```diff
-       toGlobalToRef(WW, iW, OW) {
-         return OW.x = this.x * WW, OW.y = this.y * iW, OW.width = this.width * WW, OW.height = this.height * iW, this
+       addToRef(CC, DC) {
+         return DC._x = this._x + CC._x, DC._y = this._y + CC._y, DC._z = this._z + CC._z, DC._w = this._w + CC._w, DC._isDirty = !0, DC
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L242-L243` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1504-L1505) · [Before (L242-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L242-L243)

```diff
-       clone() {
-         return new mW(this.x, this.y, this.width, this.height)
+       addInPlaceFromFloats(CC, DC, lC, oC) {
+         return this._x += CC, this._y += DC, this._z += lC, this._w += oC, this._isDirty = !0, this
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L245-L286` → after: `L1507-L1508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1507-L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1507-L1508) · [Before (L245-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L245-L286)

```diff
-     }
-   },
-   39908: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => NW
-     });
-     var mW = OW(39911);
-     const EW = (WW, iW, OW) => WW ? WW.getClassName && "Mesh" === WW.getClassName() ? null : !WW.getClassName || "SubMesh" !== WW.getClassName() && "PhysicsBody" !== WW.getClassName() ? WW.clone ? WW.clone() : Array.isArray(WW) ? WW.slice() : OW && "object" === typeof WW ? {
-       ...WW
-     } : null : WW.clone(iW) : null;
-     class NW {
-       static DeepCopy(WW, iW, OW, NW) {
-         let PW = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const LW = function(WW) {
-           const iW = [];
-           do {
- ... (26 more removed lines; see GitHub link above)
+       subtractToRef(CC, DC) {
+         return DC._x = this._x - CC._x, DC._y = this._y - CC._y, DC._z = this._z - CC._z, DC._w = this._w - CC._w, DC._isDirty = !0, DC
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L288-L355` → after: `L1510-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1510-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1510-L1511) · [Before (L288-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L288-L355)

```diff
-     }
-   },
-   39088: (WW, iW, OW) => {
-     function mW() {
-       return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (WW => {
-         const iW = 16 * Math.random() | 0;
-         return ("x" === WW ? iW : 3 & iW | 8).toString(16)
-       }))
-     }
-     OW.d(iW, {
-       b: () => mW
-     })
-   },
-   39911: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => mW
- ... (52 more removed lines; see GitHub link above)
+       subtractFromFloats(CC, DC, lC, oC) {
+         return this.subtractFromFloatsToRef(CC, DC, lC, oC, new QC)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L357-L393` → after: `L1513-L1514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1513-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1513-L1514) · [Before (L357-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L357-L393)

```diff
-     }
-     mW.NoneLogLevel = 0, mW.MessageLogLevel = 1, mW.WarningLogLevel = 2, mW.ErrorLogLevel = 4, mW.AllLogLevel = 7, mW.MessageLimitReached = "Too many %TYPE%s (%LIMIT%), no more %TYPE%s will be reported for this message.", mW._LogCache = "", mW._LogLimitOutputs = {}, mW._Levels =  … [truncated]
-       color: "white",
-       logFunc: console.log,
-       name: "Log"
-     }, {
-       color: "orange",
-       logFunc: console.warn,
-       name: "Warn"
-     }, {}, {
-       color: "red",
-       logFunc: console.error,
-       name: "Error"
-     }], mW.errorsCount = 0, mW.Log = mW._LogEnabled.bind(mW, mW.MessageLogLevel), mW.Warn = mW._LogEnabled.bind(mW, mW.WarningLogLevel), mW.Error = mW._LogEnabled.bind(mW, mW.ErrorLogLevel)
-   },
-   64392: (WW, iW, OW) => {
- ... (21 more removed lines; see GitHub link above)
+       subtractFromFloatsToRef(CC, DC, lC, oC, aC) {
+         return aC._x = this._x - CC, aC._y = this._y - DC, aC._z = this._z - lC, aC._w = this._w - oC, aC._isDirty = !0, aC
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L395-L396` → after: `L1516-L1517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1516-L1517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1516-L1517) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L395-L396)

```diff
-       _gatherImports(WW, iW) {
-         WW ? (this._webGPUReady = !0, iW.push(Promise.all([OW.e(692).then((() => OW(64634))), OW.e(693).then((() => OW(64641)))]))) : iW.push(Promise.all([OW.e(694).then((() => OW(64650))), OW.e(695).then((() => OW(64659)))]))
+       subtract(CC) {
+         return new QC(this._x - CC._x, this._y - CC._y, this._z - CC._z, this._w - CC._w)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L398-L412` → after: `L1519-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1519-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1519-L1520) · [Before (L398-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L398-L412)

```diff
-       constructor(WW) {
-         const iW = {
-           ...arguments.length > 2 ? arguments[2] : void 0,
-           name: WW,
-           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || cW.d.LastCreatedEngine,
-           useShaderStore: !0,
-           useAsPostProcess: !0,
-           vertexShader: tW.VertexUrl,
-           fragmentShader: tW.FragmentUrl,
-           uniforms: tW.Uniforms
-         };
-         super({
-           ...iW,
-           defines: tW._GetDefines(iW.engine)
-         }), this.texelSize = new wW.m(0, 0)
+       fKC(CC) {
+         return this._x -= CC._x, this._y -= CC._y, this._z -= CC._z, this._w -= CC._w, this._isDirty = !0, this
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L414-L416` → after: `L1522-L1523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1522-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1522-L1523) · [Before (L414-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L414-L416)

```diff
-       bind() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         super.bind(WW), this._drawWrapper.effect.setFloat2("texelSize", this.texelSize.x, this.texelSize.y)
+       scale(CC) {
+         return new QC(this._x * CC, this._y * CC, this._z * CC, this._w * CC)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L418-L422` → after: `L1525-L1526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1525-L1526) · [Before (L418-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L418-L422)

```diff
-     }
-     tW.VertexUrl = "fxaa", tW.FragmentUrl = "fxaa", tW.Uniforms = ["texelSize"];
-     class ZW extends NW.c {
-       getClassName() {
-         return "FxaaPostProcess"
+       scaleToRef(CC, DC) {
+         return DC._x = this._x * CC, DC._y = this._y * CC, DC._z = this._z * CC, DC._w = this._w * CC, DC._isDirty = !0, DC
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L424-L445` → after: `L1528-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1528-L1529) · [Before (L424-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L424-L445)

```diff
-       constructor(WW, iW) {
-         let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
-           EW = arguments.length > 3 ? arguments[3] : void 0,
-           NW = arguments.length > 4 ? arguments[4] : void 0,
-           PW = arguments.length > 5 ? arguments[5] : void 0,
-           LW = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0;
-         const cW = {
-           uniforms: tW.Uniforms,
-           size: "number" === typeof iW ? iW : void 0,
-           camera: OW,
-           samplingMode: EW || mW.h.BILINEAR_SAMPLINGMODE,
-           engine: NW,
-           reusable: PW,
-           textureType: LW,
-           ...iW
-         };
- ... (6 more removed lines; see GitHub link above)
+       scaleInPlace(CC) {
+         return this._x *= CC, this._y *= CC, this._z *= CC, this._w *= CC, this._isDirty = !0, this
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L447-L448` → after: `L1531-L1532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1531-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1531-L1532) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L447-L448)

```diff
-       static _Parse(WW, iW, OW, mW) {
-         return PW.d.Parse((() => new ZW(WW.name, WW.options, iW, WW.renderTargetSamplingMode, OW.VA(), WW.reusable)), WW, OW, mW)
+       scaleAndAddToRef(CC, DC) {
+         return DC._x += this._x * CC, DC._y += this._y * CC, DC._z += this._z * CC, DC._w += this._w * CC, DC._isDirty = !0, DC
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L450-L459` → after: `L1534-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1534-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1534-L1536) · [Before (L450-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L450-L459)

```diff
-     }
-     var xW = OW(39911),
-       lW = OW(41620),
-       AW = OW(54011),
-       bW = OW(53995),
-       jW = OW(41420);
-     const UW = 0;
-     class kW {
-       constructor(WW, iW, OW) {
-         this.name = WW, this._parentTask = iW, this._context = OW, this.disabled = !1
+       multiply(CC) {
+         const DC = new QC(0, 0, 0, 1);
+         return this.multiplyToRef(CC, DC), DC
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L461-L462` → after: `L1538-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1538-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1538-L1543) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L461-L462)

```diff
-       setInitializeFunc(WW) {
-         this._initFunc = WW
+       multiplyToRef(CC, DC) {
+         const lC = this._x * CC._w + this._y * CC._z - this._z * CC._y + this._w * CC._x,
+           oC = -this._x * CC._z + this._y * CC._w + this._z * CC._x + this._w * CC._y,
+           aC = this._x * CC._y - this._y * CC._x + this._z * CC._w + this._w * CC._z,
+           PC = -this._x * CC._x - this._y * CC._y - this._z * CC._z + this._w * CC._w;
+         return DC.ZDC(lC, oC, aC, PC), DC
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L464-L465` → after: `L1545-L1546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1545-L1546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1545-L1546) · [Before (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L464-L465)

```diff
-       setExecuteFunc(WW) {
-         this._executeFunc = WW
+       multiplyInPlace(CC) {
+         return this.multiplyToRef(CC, this)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L467-L468` → after: `L1548-L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1548-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1548-L1549) · [Before (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L467-L468)

```diff
-       _execute() {
-         this.disabled || this._executeFunc(this._context)
+       multiplyByFloats(CC, DC, lC, oC) {
+         return this._x *= CC, this._y *= DC, this._z *= lC, this._w *= oC, this._isDirty = !0, this
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L470-L471` → after: `L1551-L1552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1551-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1551-L1552) · [Before (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L470-L471)

```diff
-       _initialize() {
-         this._initFunc?.(this._context)
+       divide(CC) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L473-L474` → after: `L1554-L1555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1554-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1554-L1555) · [Before (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L473-L474)

```diff
-       _isValid() {
-         return void 0 !== this._executeFunc ? null : "Execute function is not set (call setExecuteFunc to set it)"
+       divideToRef(CC, DC) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L476-L480` → after: `L1557-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1557-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1557-L1558) · [Before (L476-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L476-L480)

```diff
-       _dispose() {}
-     }
-     class sW extends kW {
-       static IsObjectListPass(WW) {
-         return void 0 !== WW.setObjectList
+       divideInPlace(CC) {
+         throw new ReferenceError("Can not divide a quaternion")
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L482-L483` → after: `L1560-L1561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1560-L1561) · [Before (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L482-L483)

```diff
-       get objectList() {
-         return this._objectList
+       minimizeInPlace() {
+         throw new ReferenceError("Can not minimize a quaternion")
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L485-L486` → after: `L1563-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1563-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1563-L1564) · [Before (L485-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L485-L486)

```diff
-       setObjectList(WW) {
-         this._objectList = WW
+       minimizeInPlaceFromFloats() {
+         throw new ReferenceError("Can not minimize a quaternion")
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L488-L489` → after: `L1566-L1567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1566-L1567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1566-L1567) · [Before (L488-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L488-L489)

```diff
-       constructor(WW, iW, OW, mW) {
-         super(WW, iW, OW), this._engine = mW
+       maximizeInPlace() {
+         throw new ReferenceError("Can not maximize a quaternion")
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L491-L493` → after: `L1569-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1569-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1569-L1570) · [Before (L491-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L491-L493)

```diff
-       _isValid() {
-         const WW = super._isValid();
-         return WW || (void 0 !== this._objectList ? null : "Object list is not set (call setObjectList to set it)")
+       maximizeInPlaceFromFloats() {
+         throw new ReferenceError("Can not maximize a quaternion")
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L495-L498` → after: `L1572-L1573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1572-L1573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1572-L1573) · [Before (L495-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L495-L498)

```diff
-     }
-     class MW extends kW {
-       static IsRenderPass(WW) {
-         return void 0 !== WW.setRenderTarget
+       gr() {
+         return this.negateToRef(new QC)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L500-L501` → after: `L1575-L1576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1575-L1576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1575-L1576) · [Before (L500-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L500-L501)

```diff
-       get renderTarget() {
-         return this._renderTarget
+       negateInPlace() {
+         return this._x = -this._x, this._y = -this._y, this._z = -this._z, this._w = -this._w, this._isDirty = !0, this
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L503-L504` → after: `L1578-L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1578-L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1578-L1579) · [Before (L503-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L503-L504)

```diff
-       get renderTargetDepth() {
-         return this._renderTargetDepth
+       negateToRef(CC) {
+         return CC._x = -this._x, CC._y = -this._y, CC._z = -this._z, CC._w = -this._w, CC._isDirty = !0, CC
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L506-L507` → after: `L1581-L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1581-L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1581-L1582) · [Before (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L506-L507)

```diff
-       get frameGraphRenderTarget() {
-         return this._frameGraphRenderTarget
+       ILC(CC, DC, lC, oC) {
+         return this._x === CC && this._y === DC && this._z === lC && this._w === oC
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L509-L510` → after: `L1584-L1585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1584-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1584-L1585) · [Before (L509-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L509-L510)

```diff
-       constructor(WW, iW, OW, mW) {
-         super(WW, iW, OW), this._dependencies = new Set, this.depthReadOnly = !1, this.stencilReadOnly = !1, this._engine = mW
+       floorToRef(CC) {
+         throw new ReferenceError("Can not floor a quaternion")
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L512-L513` → after: `L1587-L1588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1587-L1588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1587-L1588) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L512-L513)

```diff
-       setRenderTarget(WW) {
-         this._renderTarget = WW
+       floor() {
+         throw new ReferenceError("Can not floor a quaternion")
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L515-L516` → after: `L1590-L1591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1590-L1591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1590-L1591) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L515-L516)

```diff
-       setRenderTargetDepth(WW) {
-         this._renderTargetDepth = WW
+       fractToRef(CC) {
+         throw new ReferenceError("Can not fract a quaternion")
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L518-L522` → after: `L1593-L1594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1593-L1594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1593-L1594) · [Before (L518-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L518-L522)

```diff
-       addDependencies(WW) {
-         if (void 0 !== WW)
-           if (Array.isArray(WW))
-             for (const iW of WW) this._dependencies.add(iW);
-           else this._dependencies.add(WW)
+       fract() {
+         throw new ReferenceError("Can not fract a quaternion")
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L524-L531` → after: `L1596-L1597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1596-L1597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1596-L1597) · [Before (L524-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L524-L531)

```diff
-       collectDependencies(WW) {
-         const iW = this._dependencies.keys();
-         for (let OW = iW.next(); !0 !== OW.done; OW = iW.next()) WW.add(OW.value);
-         if (void 0 !== this._renderTarget)
-           if (Array.isArray(this._renderTarget))
-             for (const OW of this._renderTarget) void 0 !== OW && WW.add(OW);
-           else WW.add(this._renderTarget);
-         void 0 !== this._renderTargetDepth && WW.add(this._renderTargetDepth)
+       conjugateToRef(CC) {
+         return CC.ZDC(-this._x, -this._y, -this._z, this._w), CC
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L533-L536` → after: `L1599-L1600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1599-L1600) · [Before (L533-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L533-L536)

```diff
-       setOutputLayerAndFaceIndices(WW) {
-         const iW = this.frameGraphRenderTarget.renderTargetWrapper;
-         if (iW)
-           for (const OW of WW) iW.setLayerAndFaceIndex(OW.targetIndex, OW.layerIndex, OW.faceIndex)
+       conjugateInPlace() {
+         return this._x *= -1, this._y *= -1, this._z *= -1, this._isDirty = !0, this
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L538-L539` → after: `L1602-L1603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1602-L1603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1602-L1603) · [Before (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L538-L539)

```diff
-       _initialize() {
-         this._frameGraphRenderTarget = this._context.createRenderTarget(this.name, this._renderTarget, this._renderTargetDepth, this.depthReadOnly, this.stencilReadOnly), super._initialize()
+       conjugate() {
+         return new QC(-this._x, -this._y, -this._z, this._w)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L541-L542` → after: `L1605-L1608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1605-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1605-L1608) · [Before (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L541-L542)

```diff
-       _execute() {
-         this._context.bindRenderTarget(this._frameGraphRenderTarget), super._execute(), this._context.restoreDefaultFramebuffer()
+       invert() {
+         const CC = this.conjugate(),
+           DC = this.lengthSquared();
+         return 0 == DC || 1 == DC || CC.scaleInPlace(1 / DC), CC
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L544-L546` → after: `L1610-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1610-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1610-L1613) · [Before (L544-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L544-L546)

```diff
-       _isValid() {
-         const WW = super._isValid();
-         return WW || (void 0 !== this._renderTarget || void 0 !== this.renderTargetDepth ? null : "Render target and render target depth cannot both be undefined.")
+       invertInPlace() {
+         this.conjugateInPlace();
+         const CC = this.lengthSquared();
+         return 0 == CC || 1 == CC || this.scaleInPlace(1 / CC), this
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L548-L549` → after: `L1615-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1615-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1615-L1616) · [Before (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L548-L549)

```diff
-       _dispose() {
-         this._frameGraphRenderTarget?.dispose()
+       lengthSquared() {
+         return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L551-L555` → after: `L1618-L1619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1618-L1619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1618-L1619) · [Before (L551-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L551-L555)

```diff
-     }
-     var KW = OW(38276);
-     class SW {
-       get name() {
-         return this._name
+       length() {
+         return Math.sqrt(this.lengthSquared())
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L557-L558` → after: `L1621-L1622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1621-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1621-L1622) · [Before (L557-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L557-L558)

```diff
-       set name(WW) {
-         this._name = WW
+       normalize() {
+         return this.normalizeFromLength(this.length())
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L560-L561` → after: `L1624-L1625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1624-L1625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1624-L1625) · [Before (L560-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L560-L561)

```diff
-       get disabled() {
-         return this._disabled
+       normalizeFromLength(CC) {
+         return 0 === CC || 1 === CC ? this : this.scaleInPlace(1 / CC)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L563-L564` → after: `L1627-L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1627-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1627-L1629) · [Before (L563-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L563-L564)

```diff
-       set disabled(WW) {
-         this._disabled = WW
+       normalizeToNew() {
+         const CC = new QC(0, 0, 0, 1);
+         return this.normalizeToRef(CC), CC
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L566-L567` → after: `L1631-L1633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1631-L1633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1631-L1633) · [Before (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L566-L567)

```diff
-       get passes() {
-         return this._passes
+       normalizeToRef(CC) {
+         const DC = this.length();
+         return 0 === DC || 1 === DC ? CC.ZDC(this._x, this._y, this._z, this._w) : this.scaleToRef(1 / DC, CC)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L569-L570` → after: `L1635-L1637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1635-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1635-L1637) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L569-L570)

```diff
-       get passesDisabled() {
-         return this._passesDisabled
+       toEulerAngles() {
+         const CC = hC.Zero();
+         return this.toEulerAnglesToRef(CC), CC
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L572-L573` → after: `L1639-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1639-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1639-L1669) · [Before (L572-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L572-L573)

```diff
-       getClassName() {
-         return "FrameGraphTask"
+       toEulerAnglesToRef(CC) {
+         const DC = this._z,
+           lC = this._x,
+           oC = this._y,
+           aC = this._w,
+           PC = oC * DC - lC * aC,
+           AC = .4999999;
+         if (PC < -AC) CC._y = 2 * Math.atan2(oC, aC), CC._x = Math.PI / 2, CC._z = 0, CC._isDirty = !0;
+         else if (PC > AC) CC._y = 2 * Math.atan2(oC, aC), CC._x = -Math.PI / 2, CC._z = 0, CC._isDirty = !0;
+         else {
+           const AC = aC * aC,
+             KC = DC * DC,
+             LC = lC * lC,
+             vC = oC * oC;
+           CC._z = Math.atan2(2 * (lC * oC + DC * aC), -KC - LC + vC + AC), CC._x = Math.asin(-2 * PC), CC._y = Math.atan2(2 * (DC * lC + oC * aC), KC - LC - vC + AC), CC._isDirty = !0
+         }
+ ... (15 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L575-L576` → after: `L1671-L1672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1671-L1672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1671-L1672) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L575-L576)

```diff
-       initAsync() {
-         return Promise.resolve()
+       toRotationMatrix(CC) {
+         return rC.FromQuaternionToRef(this, CC), CC
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L578-L579` → after: `L1674-L1675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1674-L1675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1674-L1675) · [Before (L578-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L578-L579)

```diff
-       isReady() {
-         return !0
+       fromRotationMatrix(CC) {
+         return QC.FromRotationMatrixToRef(CC, this), this
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L581-L582` → after: `L1677-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1677-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1677-L1678) · [Before (L581-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L581-L582)

```diff
-       dispose() {
-         this._reset(), this.onTexturesAllocatedObservable.clear(), this.onBeforeTaskExecute.clear(), this.onAfterTaskExecute.clear()
+       dot(CC) {
+         return this._x * CC._x + this._y * CC._y + this._z * CC._z + this._w * CC._w
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L584-L631` → after: `L1680-L1684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1680-L1684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1680-L1684) · [Before (L584-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L584-L631)

```diff
-       constructor(WW, iW) {
-         this._passes = [], this._passesDisabled = [], this._disabled = !1, this.onTexturesAllocatedObservable = new KW.e, this.onBeforeTaskExecute = new KW.e, this.onAfterTaskExecute = new KW.e, this.name = WW, this._frameGraph = iW, this._reset()
-       }
-       _reset() {
-         for (const WW of this._passes) WW._dispose();
-         for (const WW of this._passesDisabled) WW._dispose();
-         this._passes.length = 0, this._passesDisabled.length = 0
-       }
-       _addPass(WW, iW) {
-         iW ? this._passesDisabled.push(WW) : this._passes.push(WW)
-       }
-       _checkTask() {
-         let WW, iW = null,
-           OW = null;
-         for (const LW of this._passes) {
-           const mW = LW._isValid();
- ... (32 more removed lines; see GitHub link above)
+       toAxisAngle() {
+         const CC = hC.Zero();
+         return {
+           axis: CC,
+           angle: this.toAxisAngleToRef(CC)
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L634-L640` → after: `L1687-L1836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1687-L1836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1687-L1836) · [Before (L634-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L634-L640)

```diff
-       _execute() {
-         const WW = this._disabled && this._passesDisabled.length > 0 ? this._passesDisabled : this._passes;
-         this.onBeforeTaskExecute.notifyObservers(this), this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const iW of WW) iW._execute()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
+       toAxisAngleToRef(CC) {
+         let DC;
+         const lC = Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z),
+           oC = this._w;
+         return lC > 0 ? (DC = 2 * Math.atan2(lC, oC), CC.set(this._x / lC, this._y / lC, this._z / lC)) : (DC = 0, CC.set(1, 0, 0)), DC
+       }
+       static FromRotationMatrix(CC) {
+         const DC = new QC;
+         return QC.FromRotationMatrixToRef(CC, DC), DC
+       }
+       static FromRotationMatrixToRef(CC, DC) {
+         const lC = CC.m,
+           oC = lC[0],
+           aC = lC[4],
+           PC = lC[8],
+           AC = lC[1],
+ ... (134 more added lines; see GitHub link above)
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L642-L650` → after: `L1838-L1932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R1838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L1838-L1932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L1838-L1932) · [Before (L642-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L642-L650)

```diff
-         this.onAfterTaskExecute.notifyObservers(this)
-       }
-       _initializePasses() {
-         this._frameGraph.engine._debugPushGroup?.(`${this.getClassName()} (${this.name})`);
-         try {
-           for (const WW of this._passes) WW._initialize();
-           for (const WW of this._passesDisabled) WW._initialize()
-         } finally {
-           this._frameGraph.engine._debugPopGroup?.()
+         return oC._x = PC * CC._x + aC * DC._x, oC._y = PC * CC._y + aC * DC._y, oC._z = PC * CC._z + aC * DC._z, oC._w = PC * CC._w + aC * DC._w, oC._isDirty = !0, oC
+       }
+       static Hermite(CC, DC, lC, oC, aC) {
+         const PC = aC * aC,
+           AC = aC * PC,
+           KC = 2 * AC - 3 * PC + 1,
+           LC = -2 * AC + 3 * PC,
+           vC = AC - 2 * PC + aC,
+           bC = AC - PC,
+           cC = CC._x * KC + lC._x * LC + DC._x * vC + oC._x * bC,
+           hC = CC._y * KC + lC._y * LC + DC._y * vC + oC._y * bC,
+           kC = CC._z * KC + lC._z * LC + DC._z * vC + oC._z * bC,
+           rC = CC._w * KC + lC._w * LC + DC._w * vC + oC._w * bC;
+         return new QC(cC, hC, kC, rC)
+       }
+       static Hermite1stDerivative(CC, DC, lC, oC, aC) {
+ ... (79 more added lines; see GitHub link above)
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L653-L657` → after: `L2198-L2201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2198-L2201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2198-L2201) · [Before (L653-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L653-L657)

```diff
-       _checkSameRenderTarget(WW, iW) {
-         if (null === WW || null === iW) return WW === iW;
-         if (WW.length !== iW.length) return !1;
-         for (let OW = 0; OW < WW.length; OW++)
-           if (WW[OW] !== iW[OW]) return !1;
+       ILC() {
+         const CC = this._m;
+         for (let DC = 0; DC < 16; DC++)
+           if (CC[DC] != (DC < 0 || arguments.length <= DC ? void 0 : arguments[DC])) return !1;
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L660-L663` → after: `L2204-L2205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2204-L2205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2204-L2205) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L660-L663)

```diff
-     }
-     class YW extends SW {
-       get alphaMode() {
-         return this.postProcess.alphaMode
+       floor() {
+         return this.floorToRef(new rC)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L665-L666` → after: `L2207-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2207-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2207-L2211) · [Before (L665-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L665-L666)

```diff
-       set alphaMode(WW) {
-         this.postProcess.alphaMode = WW
+       floorToRef(CC) {
+         const DC = this._m,
+           lC = CC._m;
+         for (let oC = 0; oC < 16; oC++) lC[oC] = Math.floor(DC[oC]);
+         return CC.markAsUpdated(), CC
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L668-L669` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2213-L2214) · [Before (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L668-L669)

```diff
-       get drawWrapper() {
-         return this._postProcessDrawWrapper
+       fract() {
+         return this.fractToRef(new rC)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L671-L672` → after: `L2216-L2220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2216-L2220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2216-L2220) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L671-L672)

```diff
-       constructor(WW, iW, OW) {
-         super(WW, iW), this.sourceSamplingMode = 2, this.depthReadOnly = !1, this.stencilReadOnly = !1, this.disableColorWrite = !1, this.drawBackFace = !1, this.depthTest = !0, this.postProcess = OW, this._postProcessDrawWrapper = this.postProcess.drawWrapper, this.outputTexture … [truncated]
+       fractToRef(CC) {
+         const DC = this._m,
+           lC = CC._m;
+         for (let oC = 0; oC < 16; oC++) lC[oC] = DC[oC] - Math.floor(DC[oC]);
+         return CC.markAsUpdated(), CC
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L674-L675` → after: `L2222-L2224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2222-L2224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2222-L2224) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L674-L675)

```diff
-       isReady() {
-         return this.postProcess.isReady()
+       clone() {
+         const CC = new rC;
+         return CC.mF(this), CC
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L678` → after: `L2227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2227) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L678)

```diff
-         return "FrameGraphPostProcessTask"
+         return "Matrix"
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L680-L688` → after: `L2229-L2252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2229-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2229-L2252) · [Before (L680-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L680-L688)

```diff
-       record() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           iW = arguments.length > 1 ? arguments[1] : void 0,
-           OW = arguments.length > 2 ? arguments[2] : void 0;
-         if (void 0 === this.sourceTexture && void 0 === this.targetTexture) throw new Error(`FrameGraphPostProcessTask "${this.name}": sourceTexture or targetTexture is required`);
-         const mW = void 0 !== this.sourceTexture ? this._frameGraph.textureManager.getTextureCreationOptions(this.sourceTexture) : void 0;
-         if (mW && (mW.options.samples = 1), this._frameGraph.textureManager.resolveDanglingHandle(this.outputTexture, this.targetTexture, this.name, mW), void 0 !== this.depthAttachmentTexture && this._frameGraph.textureManager.resolveDanglingHandle(this.outputDepthAttachmentText … [truncated]
-           const WW = this._frameGraph.textureManager.getTextureAbsoluteDimensions(mW);
-           this._sourceWidth = WW.width, this._sourceHeight = WW.height
+       getHashCode() {
+         let CC = bC(this._m[0]);
+         for (let DC = 1; DC < 16; DC++) CC = 397 * CC ^ bC(this._m[DC]);
+         return CC
+       }
+       decomposeToTransformNode(CC) {
+         return CC.rotationQuaternion = CC.rotationQuaternion || new QC, this.decompose(CC.xc, CC.rotationQuaternion, CC.position)
+       }
+       decompose(CC, DC, lC, oC) {
+         let aC = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
+         if (this._isIdentity) return lC && lC.pCC(0), CC && CC.pCC(1), DC && DC.ZDC(0, 0, 0, 1), !0;
+         const PC = this._m;
+         if (lC && lC.ZDC(PC[12], PC[13], PC[14]), (CC = CC || yC.tQ[0]).x = Math.sqrt(PC[0] * PC[0] + PC[1] * PC[1] + PC[2] * PC[2]), CC.y = Math.sqrt(PC[4] * PC[4] + PC[5] * PC[5] + PC[6] * PC[6]), CC.z = Math.sqrt(PC[8] * PC[8] + PC[9] * PC[9] + PC[10] * PC[10]), oC) {
+           const DC = (aC ? oC.absoluteScaling.x : oC.xc.x) < 0 ? -1 : 1,
+             lC = (aC ? oC.absoluteScaling.y : oC.xc.y) < 0 ? -1 : 1,
+             PC = (aC ? oC.absoluteScaling.z : oC.xc.z) < 0 ? -1 : 1;
+ ... (8 more added lines; see GitHub link above)
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L690-L701` → after: `L2254-L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2254-L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2254-L2264) · [Before (L690-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L690-L701)

```diff
-         const EW = this._frameGraph.textureManager.getTextureDescription(this.outputTexture);
-         this._outputWidth = EW.size.width, this._outputHeight = EW.size.height;
-         const NW = this._frameGraph.addRenderPass(this.name);
-         if (NW.depthReadOnly = this.depthReadOnly, NW.stencilReadOnly = this.stencilReadOnly, NW.addDependencies(this.sourceTexture), NW.setRenderTarget(this.outputTexture), NW.setRenderTargetDepth(this.depthAttachmentTexture), NW.setExecuteFunc((WW => {
-             WW.pushDebugGroup(`Apply post-process (${this.name})`), void 0 !== this.sourceTexture && WW.setTextureSamplingMode(this.sourceTexture, this.sourceSamplingMode), iW?.(WW), this.viewport && WW.setViewport(this.viewport), WW.applyFullScreenEffect(this._postProcessDrawWra … [truncated]
-               void 0 !== this.sourceTexture && WW.bindTextureHandle(this._postProcessDrawWrapper.effect, "textureSampler", this.sourceTexture), OW?.(WW), this.postProcess.bind()
-             }), this.stencilState, this.disableColorWrite, this.drawBackFace, this.depthTest, void 0 !== this.viewport), WW.restoreDefaultFramebuffer(), WW.popDebugGroup()
-           })), !WW) {
-           const WW = this._frameGraph.addRenderPass(this.name + "_disabled", !0);
-           WW.depthReadOnly = this.depthReadOnly, WW.stencilReadOnly = this.stencilReadOnly, WW.addDependencies(this.sourceTexture), WW.setRenderTarget(this.outputTexture), WW.setRenderTargetDepth(this.depthAttachmentTexture), WW.setExecuteFunc((WW => {
-             void 0 !== this.sourceTexture && 0 === this.alphaMode && (this.viewport && WW.setViewport(this.viewport), WW.copyTexture(this.sourceTexture, void 0, void 0 !== this.viewport))
-           }))
+         return !0
+       }
+       getRow(CC) {
+         if (CC < 0 || CC > 3) return null;
+         const DC = 4 * CC;
+         return new kC(this._m[DC + 0], this._m[DC + 1], this._m[DC + 2], this._m[DC + 3])
+       }
+       getRowToRef(CC, DC) {
+         if (CC >= 0 && CC <= 3) {
+           const lC = 4 * CC;
+           DC.x = this._m[lC + 0], DC.y = this._m[lC + 1], DC.z = this._m[lC + 2], DC.w = this._m[lC + 3]
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L705-L706` → after: `L2268-L2269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2268-L2269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2268-L2269) · [Before (L705-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L705-L706)

```diff
-       dispose() {
-         this.postProcess.dispose(), super.dispose()
+       setRow(CC, DC) {
+         return this.setRowFromFloats(CC, DC.x, DC.y, DC.z, DC.w)
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L708-L711` → after: `L2271-L2273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2271-L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2271-L2273) · [Before (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L708-L711)

```diff
-     }
-     class yW extends YW {
-       constructor(WW, iW, OW) {
-         super(WW, iW, OW || new tW(WW, iW.engine))
+       transpose() {
+         const CC = new rC;
+         return rC.TransposeToRef(this, CC), CC
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L713-L714` → after: `L2275-L2276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2275-L2276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2275-L2276) · [Before (L713-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L713-L714)

```diff
-       getClassName() {
-         return "FrameGraphFXAATask"
+       transposeToRef(CC) {
+         return rC.TransposeToRef(this, CC), CC
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L716-L721` → after: `L2278-L2281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2278-L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2278-L2281) · [Before (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L716-L721)

```diff
-       record() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           iW = arguments.length > 1 ? arguments[1] : void 0,
-           OW = arguments.length > 2 ? arguments[2] : void 0;
-         const mW = super.record(WW, iW, OW);
-         return this.postProcess.texelSize.x = 1 / this._sourceWidth, this.postProcess.texelSize.y = 1 / this._sourceHeight, mW
+       setRowFromFloats(CC, DC, lC, oC, aC) {
+         if (CC < 0 || CC > 3) return this;
+         const PC = 4 * CC;
+         return this._m[PC + 0] = DC, this._m[PC + 1] = lC, this._m[PC + 2] = oC, this._m[PC + 3] = aC, this.markAsUpdated(), this
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L723-L727` → after: `L2283-L2285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2283-L2285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2283-L2285) · [Before (L723-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L723-L727)

```diff
-     }
-     var TW = OW(54003);
-     class JW extends YW {
-       constructor(WW, iW, OW) {
-         super(WW, iW, OW || new TW.h(WW, iW.engine))
+       scale(CC) {
+         const DC = new rC;
+         return this.scaleToRef(CC, DC), DC
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L729-L730` → after: `L2287-L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2287-L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2287-L2289) · [Before (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L729-L730)

```diff
-       getClassName() {
-         return "FrameGraphPassTask"
+       scaleToRef(CC, DC) {
+         for (let lC = 0; lC < 16; lC++) DC._m[lC] = this._m[lC] * CC;
+         return DC.markAsUpdated(), DC
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L732-L744` → after: `L2291-L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2291-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2291-L2293) · [Before (L732-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L732-L744)

```diff
-     }
-     var hW = OW(41612),
-       HW = OW(41695),
-       nW = OW(41653),
-       uW = OW(41765),
-       oW = OW(38372);
-     class dW {
-       getRenderCamera(WW) {
-         if (this._renderCamera) return this._renderCamera;
-         {
-           let iW;
-           return iW = this.originalScene.activeCameras && this.originalScene.activeCameras.length > 1 ? this.originalScene.activeCameras[this.originalScene.activeCameras.length - 1] : this.originalScene.activeCamera, WW && iW && iW.isRigCamera ? iW.rigParent : iW
-         }
+       scaleAndAddToRef(CC, DC) {
+         for (let lC = 0; lC < 16; lC++) DC._m[lC] += this._m[lC] * CC;
+         return DC.markAsUpdated(), DC
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L746-L747` → after: `L2295-L2298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2295-L2298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2295-L2298) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L746-L747)

```diff
-       setRenderCamera(WW) {
-         this._renderCamera = WW
+       scaleInPlace(CC) {
+         const DC = this._m;
+         for (let lC = 0; lC < 16; lC++) DC[lC] *= CC;
+         return this.markAsUpdated(), this
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L749-L750` → after: `L2300-L2304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2300-L2304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2300-L2304) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L749-L750)

```diff
-       _getSharedGizmoLight() {
-         return this._sharedGizmoLight || (this._sharedGizmoLight = new uW.c("shared gizmo light", new wW.q(0, 1, 0), this.utilityLayerScene), this._sharedGizmoLight.intensity = 2, this._sharedGizmoLight.groundColor = oW.b.Gray()), this._sharedGizmoLight
+       toNormalMatrix(CC) {
+         const DC = yC.Matrix[0];
+         this.invertToRef(DC), DC.transposeToRef(CC);
+         const lC = CC._m;
+         return rC.FromValuesToRef(lC[0], lC[1], lC[2], 0, lC[4], lC[5], lC[6], 0, lC[8], lC[9], lC[10], 0, 0, 0, 0, 1, CC), CC
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L752-L753` → after: `L2306-L2308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2306-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2306-L2308) · [Before (L752-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L752-L753)

```diff
-       static get DefaultUtilityLayer() {
-         return null == dW._DefaultUtilityLayer ? dW._CreateDefaultUtilityLayerFromScene(cW.d.LastCreatedScene) : dW._DefaultUtilityLayer
+       getRotationMatrix() {
+         const CC = new rC;
+         return this.getRotationMatrixToRef(CC), CC
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L755-L758` → after: `L2310-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2310-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2310-L2317) · [Before (L755-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L755-L758)

```diff
-       static _CreateDefaultUtilityLayerFromScene(WW) {
-         return dW._DefaultUtilityLayer = new dW(WW), dW._DefaultUtilityLayer.originalScene.jD.addOnce((() => {
-           dW._DefaultUtilityLayer = null
-         })), dW._DefaultUtilityLayer
+       getRotationMatrixToRef(CC) {
+         const DC = yC.tQ[0];
+         if (!this.decompose(DC)) return rC.IdentityToRef(CC), CC;
+         const lC = this._m,
+           oC = 1 / DC._x,
+           aC = 1 / DC._y,
+           PC = 1 / DC._z;
+         return rC.FromValuesToRef(lC[0] * oC, lC[1] * oC, lC[2] * oC, 0, lC[4] * aC, lC[5] * aC, lC[6] * aC, 0, lC[8] * PC, lC[9] * PC, lC[10] * PC, 0, 0, 0, 0, 1, CC), CC
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L760-L761` → after: `L2319-L2321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2319-L2321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2319-L2321) · [Before (L760-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L760-L761)

```diff
-       static get DefaultKeepDepthUtilityLayer() {
-         return null == dW._DefaultKeepDepthUtilityLayer ? dW._CreateDefaultKeepUtilityLayerFromScene(cW.d.LastCreatedScene) : dW._DefaultKeepDepthUtilityLayer
+       toggleModelMatrixHandInPlace() {
+         const CC = this._m;
+         return CC[2] *= -1, CC[6] *= -1, CC[8] *= -1, CC[9] *= -1, CC[14] *= -1, this.markAsUpdated(), this
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L763-L766` → after: `L2323-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2323-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2323-L2325) · [Before (L763-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L763-L766)

```diff
-       static _CreateDefaultKeepUtilityLayerFromScene(WW) {
-         return dW._DefaultKeepDepthUtilityLayer = new dW(WW), dW._DefaultKeepDepthUtilityLayer.utilityLayerScene.autoClearDepthAndStencil = !1, dW._DefaultKeepDepthUtilityLayer.originalScene.jD.addOnce((() => {
-           dW._DefaultKeepDepthUtilityLayer = null
-         })), dW._DefaultKeepDepthUtilityLayer
+       toggleProjectionMatrixHandInPlace() {
+         const CC = this._m;
+         return CC[8] *= -1, CC[9] *= -1, CC[10] *= -1, CC[11] *= -1, this.markAsUpdated(), this
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L768-L812` → after: `L2327-L2443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2327-L2443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2327-L2443) · [Before (L768-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L768-L812)

```diff
-       constructor(WW) {
-         let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
-           OW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         this.originalScene = WW, this.handleEvents = iW, this._pointerCaptures = {}, this._lastPointerEvents = {}, this._sharedGizmoLight = null, this._renderCamera = null, this.pickUtilitySceneFirst = !0, this.shouldRender = !0, this.onlyCheckPointerDownEvents = !0, this.process … [truncated]
-           virtual: !0,
-           useFloatingOrigin: WW.floatingOriginMode
-         }), this.utilityLayerScene.useRightHandedSystem = WW.useRightHandedSystem, this.utilityLayerScene._allowPostProcessClearColor = !1, this.utilityLayerScene.postProcessesEnabled = !1, this.utilityLayerScene.detachControl(), iW && (this._originalPointerObserver = WW.onPrePoi … [truncated]
-           if (!this.utilityLayerScene.activeCamera) return;
-           if (!this.pickingEnabled) return;
-           if (!this.processAllEvents && iW.type !== HW.c.POINTERMOVE && iW.type !== HW.c.POINTERUP && iW.type !== HW.c.POINTERDOWN && iW.type !== HW.c.POINTERDOUBLETAP) return;
-           this.utilityLayerScene.pointerX = WW.pointerX, this.utilityLayerScene.pointerY = WW.pointerY;
-           const OW = iW.event;
-           if (WW.isPointerCaptured(OW.pointerId)) return void(this._pointerCaptures[OW.pointerId] = !1);
-           const mW = OW => {
-               let mW;
-               if (iW.nearInteractionPickingInfo) mW = iW.nearInteractionPickingInfo.pickedMesh.bD() == OW ? iW.nearInteractionPickingInfo : new nW.b;
- ... (29 more removed lines; see GitHub link above)
+       _convertProjectionToHalfZRangeInPlace() {
+         return this.multiplyToRef(XC, this), this
+       }
+       static FromArray(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const lC = new rC;
+         return rC.FromArrayToRef(CC, DC, lC), lC
+       }
+       static FromArrayToRef(CC, DC, lC) {
+         for (let oC = 0; oC < 16; oC++) lC._m[oC] = CC[oC + DC];
+         return lC.markAsUpdated(), lC
+       }
+       static FromFloat32ArrayToRefScaled(CC, DC, lC, oC) {
+         return oC._m[0] = CC[0 + DC] * lC, oC._m[1] = CC[1 + DC] * lC, oC._m[2] = CC[2 + DC] * lC, oC._m[3] = CC[3 + DC] * lC, oC._m[4] = CC[4 + DC] * lC, oC._m[5] = CC[5 + DC] * lC, oC._m[6] = CC[6 + DC] * lC, oC._m[7] = CC[7 + DC] * lC, oC._m[8] = CC[8 + DC] * lC, oC._m[9] = CC … [truncated]
+       }
+       static get IdentityReadOnly() {
+ ... (101 more added lines; see GitHub link above)
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L815-L816` → after: `L2671-L2674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2671-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2671-L2674) · [Before (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L815-L816)

```diff
-       dispose() {
-         this.onPointerOutObservable.clear(), this._afterRenderObserver && this.originalScene.onAfterRenderCameraObservable.remove(this._afterRenderObserver), this._sceneDisposeObserver && this.originalScene.jD.remove(this._sceneDisposeObserver), this._originalPointerObserver && t … [truncated]
+       static GetAsMatrix2x2(CC) {
+         const DC = CC.m,
+           lC = [DC[0], DC[1], DC[4], DC[5]];
+         return PC.d.MatrixUse64Bits ? lC : new Float32Array(lC)
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L818-L819` → after: `L2676-L2679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2676-L2679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2676-L2679) · [Before (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L818-L819)

```diff
-       _updateCamera() {
-         this.utilityLayerScene.cameraToUseForPointers = this.getRenderCamera(), this.utilityLayerScene.activeCamera = this.getRenderCamera()
+       static GetAsMatrix3x3(CC) {
+         const DC = CC.m,
+           lC = [DC[0], DC[1], DC[2], DC[4], DC[5], DC[6], DC[8], DC[9], DC[10]];
+         return PC.d.MatrixUse64Bits ? lC : new Float32Array(lC)
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L821-L842` → after: `L2681-L2733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2681-L2733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2681-L2733) · [Before (L821-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L821-L842)

```diff
-     }
-     dW._DefaultUtilityLayer = null, dW._DefaultKeepDepthUtilityLayer = null;
-     const eW = {
-       FindMainCamera: function(WW) {
-         return WW.findMainCamera()
-       },
-       FindMainObjectRenderer: function(WW) {
-         return WW.findMainObjectRenderer()
-       },
-       CreateUtilityLayerRenderer: function(WW) {
-         let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         const OW = WW.rb,
-           mW = new dW(OW, iW, !0);
-         mW.utilityLayerScene.activeCamera = OW.activeCamera;
-         let EW = eW.FindMainCamera(OW.frameGraph);
-         !EW && OW.cameras.length > 0 && (EW = OW.cameras[0]), EW && (mW.setRenderCamera(EW), mW.utilityLayerScene.activeCamera = EW);
- ... (6 more removed lines; see GitHub link above)
+       static Transpose(CC) {
+         const DC = new rC;
+         return rC.TransposeToRef(CC, DC), DC
+       }
+       static TransposeToRef(CC, DC) {
+         const lC = CC.m,
+           oC = lC[0],
+           aC = lC[4],
+           PC = lC[8],
+           AC = lC[12],
+           KC = lC[1],
+           LC = lC[5],
+           vC = lC[9],
+           bC = lC[13],
+           cC = lC[2],
+           hC = lC[6],
+ ... (37 more added lines; see GitHub link above)
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L914-L1024` → after: `L2744-L2761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2744-L2761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2744-L2761) · [Before (L914-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L914-L1024)

```diff
-     function pW(WW, iW, NW, PW) {
-       let LW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png",
-         cW = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 1,
-         wW = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         tW = arguments.length > 7 ? arguments[7] : void 0,
-         lW = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         UW = arguments.length > 9 && void 0 !== arguments[9] && arguments[9],
-         kW = !(arguments.length > 10 && void 0 !== arguments[10]) || arguments[10],
-         sW = arguments.length > 11 ? arguments[11] : void 0,
-         MW = arguments.length > 12 ? arguments[12] : void 0,
-         KW = arguments.length > 13 ? arguments[13] : void 0,
-         SW = arguments.length > 14 && void 0 !== arguments[14] ? arguments[14] : 3e4,
-         YW = arguments.length > 15 ? arguments[15] : void 0;
-       const yW = iW.bD();
-       if (yW.frameGraph) return void CW(yW.frameGraph, iW, NW, LW, cW, wW, tW, sW, KW, !PW).then((WW => {
-         PW && PW(WW)
- ... (95 more removed lines; see GitHub link above)
+     function EC() {
+       RC || (RC = !0, Object.defineProperties(cC.prototype, {
+         dimension: {
+           value: [2]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(hC.prototype, {
+         dimension: {
+           value: [3]
+         },
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(kC.prototype, {
+ ... (2 more added lines; see GitHub link above)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1026-L1040` → after: `L2763-L2768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2763-L2768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2763-L2768) · [Before (L1026-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L1026-L1040)

```diff
-         MW = cW || AW.DumpData,
-         KW = WW.tasks,
-         SW = KW.length,
-         YW = WW.pausedExecution,
-         TW = ZW.getCaps().parallelShaderCompile;
-       xW.setBackBufferTextures(0, 0, {
-         size: sW,
-         options: {
-           createMipMaps: !1,
-           samples: EW,
-           types: [0],
-           formats: [5],
-           useSRGBBuffers: [!1],
-           creationFlags: [0],
-           labels: ["screenshot color"]
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(QC.prototype, {
+         dimension: {
+           value: [4]
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1042-L1052` → after: `L2770-L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2770-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2770-L2775) · [Before (L1042-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L1042-L1052)

```diff
-         sizeIsPercentage: !1
-       }, {
-         size: sW,
-         options: {
-           createMipMaps: !1,
-           samples: EW,
-           types: [0],
-           formats: [ZW.isStencilEnable ? 13 : 14],
-           useSRGBBuffers: [!1],
-           creationFlags: [0],
-           labels: ["screenshot depth"]
+         rank: {
+           value: 1
+         }
+       }), Object.defineProperties(rC.prototype, {
+         dimension: {
+           value: [4, 4]
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1054-L1092` → after: `L2777-L2780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2777-L2780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2777-L2780) · [Before (L1054-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L1054-L1092)

```diff
-         sizeIsPercentage: !1
-       });
-       let hW = UW;
-       if (NW) {
-         const iW = new yW("fxaa", WW);
-         iW.sourceTexture = hW, hW = iW.outputTexture, WW.addTask(iW)
-       }
-       if (jW !== bW || kW !== lW) {
-         const iW = new JW("pass", WW);
-         iW.sourceTexture = hW, iW.targetTexture = WW.textureManager.createRenderTargetTexture("pass_output", {
-           size: {
-             width: jW,
-             height: kW
-           },
-           options: {
-             createMipMaps: !1,
- ... (23 more removed lines; see GitHub link above)
+         rank: {
+           value: 2
+         }
+       }), (0, vC.f)("BABYLON.Vector2", cC), (0, vC.f)("BABYLON.Vector3", hC), (0, vC.f)("BABYLON.Vector4", kC), (0, vC.f)("BABYLON.Matrix", rC))
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1094-L1108` → after: `L2782-L2799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2782-L2799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2782-L2799) · [Before (L1094-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L1094-L1108)

```diff
- 
-     function XW(WW, iW, OW) {
-       let mW = 0,
-         EW = 0,
-         NW = 0,
-         PW = 0;
-       if ("object" === typeof OW) {
-         const LW = OW.precision ? Math.abs(OW.precision) : 1;
-         OW.width && OW.height ? (mW = OW.height * LW, EW = OW.width * LW) : OW.width && !OW.height ? (EW = OW.width * LW, mW = Math.round(EW / WW.getAspectRatio(iW))) : OW.height && !OW.width ? (mW = OW.height * LW, EW = Math.round(mW * WW.getAspectRatio(iW))) : (EW = Math.round( … [truncated]
-       } else isNaN(OW) || (mW = OW, EW = OW, NW = OW, PW = OW);
-       return EW && (EW = Math.floor(EW)), mW && (mW = Math.floor(mW)), NW && (NW = Math.floor(NW)), PW && (PW = Math.floor(PW)), {
-         height: 0 | mW,
-         width: 0 | EW,
-         finalWidth: 0 | NW,
-         finalHeight: 0 | PW
+   },
+   39174: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC
+     });
+     const oC = "undefined" !== typeof WeakRef;
+     class aC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 ? arguments[2] : void 0,
+           oC = arguments.length > 3 ? arguments[3] : void 0;
+         this.initialize(CC, DC, lC, oC)
+       }
+       initialize(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           lC = arguments.length > 2 ? arguments[2] : void 0,
+ ... (2 more added lines; see GitHub link above)
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1111-L1124` → after: `L2802-L2916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R2802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L2802-L2916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/271.js#L2802-L2916) · [Before (L1111-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/271.js#L1111-L1124)

```diff
-     const BW = {
-       CreateScreenshot: gW,
-       CreateScreenshotAsync: DW,
-       CreateScreenshotWithResizeAsync: VW,
-       CreateScreenshotUsingRenderTarget: pW,
-       CreateScreenshotUsingRenderTargetAsync: fW,
-       CreateScreenshotForFrameGraphAsync: CW
-     };
-     let qW = !1;
- 
-     function RW() {
-       if (qW) return;
-       qW = !0;
-       lW.f.CreateScreenshot = gW, lW.f.CreateScreenshotAsync = DW, lW.f.CreateScreenshotUsingRenderTarget = pW, lW.f.CreateScreenshotUsingRenderTargetAsync = fW
+     class PC {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+         this.callback = CC, this.mask = DC, this.scope = lC, this._willBeUnregistered = !1, this.unregisterOnNextCall = !1, this._remove = null
+       }
+       remove() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         this._remove && this._remove(CC)
+       }
+     }
+     class AC {
+       static FromPromise(CC, DC) {
+         const lC = new AC;
+         return CC.then((CC => {
+           lC.notifyObservers(CC)
+         })).catch((CC => {
+ ... (99 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L4)

```diff
-   38937: (WW, iW, OW) => {
+   39268: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L6` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L6-L9) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L6)

```diff
-       e: () => EW
+       e: () => cC,
+       f: () => hC,
+       g: () => rC,
+       j: () => kC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L8` → after: `L11-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L11-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L11-L30) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L8)

```diff
-     var mW = OW(38939);
+     var oC = lC(39150),
+       aC = lC(39147),
+       PC = lC(39177),
+       AC = lC(39182);
+ 
+     function KC(CC) {
+       return Math.pow(CC, aC.i)
+     }
+ 
+     function LC(CC) {
+       return CC <= .04045 ? .0773993808 * CC : Math.pow(.947867299 * (CC + .055), 2.4)
+     }
+ 
+     function vC(CC) {
+       return Math.pow(CC, aC.e)
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L10-L46` → after: `L32-L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L32-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L32-L587) · [Before (L10-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L10-L46)

```diff
-       static GetPlanes(WW) {
-         const iW = [];
-         for (let OW = 0; OW < 6; OW++) iW.push(new mW.c(0, 0, 0, 0));
-         return EW.GetPlanesToRef(WW, iW), iW
-       }
-       static GetNearPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] + OW[2], iW.normal.y = OW[7] + OW[6], iW.normal.z = OW[11] + OW[10], iW.d = OW[15] + OW[14], iW.normalize()
-       }
-       static GetFarPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] - OW[2], iW.normal.y = OW[7] - OW[6], iW.normal.z = OW[11] - OW[10], iW.d = OW[15] - OW[14], iW.normalize()
-       }
-       static GetLeftPlaneToRef(WW, iW) {
-         const OW = WW.m;
-         iW.normal.x = OW[3] + OW[0], iW.normal.y = OW[7] + OW[4], iW.normal.z = OW[11] + OW[8], iW.d = OW[15] + OW[12], iW.normalize()
- ... (21 more removed lines; see GitHub link above)
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+         this.r = CC, this.g = DC, this.b = lC
+       }
+       toString() {
+         return "{R: " + this.r + " G:" + this.g + " B:" + this.b + "}"
+       }
+       getClassName() {
+         return "Color3"
+       }
+       getHashCode() {
+         let CC = 255 * this.r | 0;
+         return CC = 397 * CC ^ 255 * this.g, CC = 397 * CC ^ 255 * this.b, CC
+       }
+ ... (540 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L49` → after: `L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L590) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L49)

```diff
-   38939: (WW, iW, OW) => {
+   39147: (CC, DC, lC) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L51` → after: `L592-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L592-L594) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L51)

```diff
-       c: () => EW
+       c: () => PC,
+       e: () => oC,
+       i: () => aC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L53-L132` → after: `L596-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L596-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L596-L599) · [Before (L53-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L53-L132)

```diff
-     var mW = OW(38241);
-     class EW {
-       constructor(WW, iW, OW, EW) {
-         this.normal = new mW.q(WW, iW, OW), this.d = EW
-       }
-       wEW() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new EW(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let WW = this.normal.getHashCode();
- ... (64 more removed lines; see GitHub link above)
+     const oC = 1 / 2.2,
+       aC = 2.2;
+     Math.sqrt(5);
+     let PC = .001
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L134-L185` → after: `L601-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L601-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L601-L747) · [Before (L134-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L134-L185)

```diff
-   39908: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => NW
-     });
-     var mW = OW(39911);
-     const EW = (WW, iW, OW) => WW ? WW.getClassName && "Mesh" === WW.getClassName() ? null : !WW.getClassName || "SubMesh" !== WW.getClassName() && "PhysicsBody" !== WW.getClassName() ? WW.clone ? WW.clone() : Array.isArray(WW) ? WW.slice() : OW && "object" === typeof WW ? {
-       ...WW
-     } : null : WW.clone(iW) : null;
-     class NW {
-       static DeepCopy(WW, iW, OW, NW) {
-         let PW = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
-         const LW = function(WW) {
-           const iW = [];
-           do {
-             const OW = Object.getOwnPropertyNames(WW);
-             for (const WW of OW) - 1 === iW.indexOf(WW) && iW.push(WW)
- ... (36 more removed lines; see GitHub link above)
+   39177: (CC, DC, lC) => {
+     function oC(CC) {
+       return parseInt(CC.toString().replace(/\W/g, ""))
+     }
+ 
+     function aC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1401298e-51;
+       return Math.abs(CC - DC) <= lC
+     }
+ 
+     function PC(CC, DC, lC) {
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1401298e-51;
+       return CC < DC - oC || CC > lC + oC
+     }
+ 
+     function AC(CC, DC) {
+ ... (131 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L188` → after: `L750-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L750-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L750-L759) · [Before (L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L188)

```diff
-   39911: (WW, iW, OW) => {
+   39150: (CC, DC, lC) => {
+     function oC(CC, DC) {
+       const lC = [];
+       for (let oC = 0; oC < CC; ++oC) lC.push(DC());
+       return lC
+     }
+ 
+     function aC(CC, DC) {
+       return oC(CC, DC)
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L190` → after: `L761-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L761-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L761-L763) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L190)

```diff
-       b: () => mW
+       d: () => oC,
+       h: () => aC,
+       i: () => AC
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L192-L257` → after: `L765-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L765-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/272.js#L765-L801) · [Before (L192-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/272.js#L192-L257)

```diff
-     class mW {
-       static _CheckLimit(WW, iW) {
-         let OW = mW._LogLimitOutputs[WW];
-         return OW ? OW.current++ : (OW = {
-           limit: iW,
-           current: 1
-         }, mW._LogLimitOutputs[WW] = OW), OW.current <= OW.limit
-       }
-       static _GenerateLimitMessage(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         const OW = mW._LogLimitOutputs[WW];
-         if (!OW || !mW.MessageLimitReached) return;
-         const EW = this._Levels[iW];
-         OW.current === OW.limit && mW[EW.name](mW.MessageLimitReached.replace(/%LIMIT%/g, "" + OW.limit).replace(/%TYPE%/g, EW.name ?? ""))
-       }
-       static _AddLogEntry(WW) {
- ... (50 more removed lines; see GitHub link above)
+     const PC = ["push", "splice", "pop", "shift", "unshift"];
+ 
+     function AC(CC, DC) {
+       const lC = PC.map((lC => function(CC, DC, lC) {
+         const oC = CC[DC];
+         if ("function" !== typeof oC) return null;
+         const aC = function() {
+           const oC = CC.length,
+             PC = aC.previous.apply(CC, arguments);
+           return lC(DC, oC), PC
+         };
+         return oC.next = aC, aC.previous = oC, CC[DC] = aC, () => {
+           const lC = aC.previous;
+           if (!lC) return;
+           const oC = aC.next;
+           oC ? (lC.next = oC, oC.previous = lC) : (lC.next = void 0, CC[DC] = lC), aC.next = void 0, aC.previous = void 0
+ ... (21 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/273.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/273.js#L2)

```diff
- export const ids = [272, 273];
+ export const ids = [273];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4-L61` → after: `L4-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L19) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L61)

```diff
-   64398: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       RegisterShaderMaterial: () => mW.b,
-       ShaderMaterial: () => mW.o,
-       ShaderMaterialCreateFromSnippetAsync: () => mW.d,
-       ShaderMaterialParse: () => mW.k,
-       ShaderMaterialParseFromFileAsync: () => mW.h,
-       ShaderMaterialParseFromSnippetAsync: () => mW.i
-     });
-     var mW = OW(41985);
-     (0, mW.b)()
-   },
-   38937: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => EW
-     });
- ... (42 more removed lines; see GitHub link above)
+   39165: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => aC
+     });
+     var oC = lC(39174);
+     class aC {
+       static get LastCreatedEngine() {
+         return 0 === this.Instances.length ? null : this.Instances[this.Instances.length - 1]
+       }
+       static get LastCreatedScene() {
+         return this._LastCreatedScene
+       }
+     }
+     aC.Instances = [], aC.OnEnginesDisposedObservable = new oC.c, aC._LastCreatedScene = null, aC.UseFallbackTexture = !0, aC.FallbackTexture = ""
+   },
+   40806: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L65-L150` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/273.js#L23) · [Before (L65-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/273.js#L65-L150)

```diff
-     var mW = OW(38241);
-     class EW {
-       constructor(WW, iW, OW, EW) {
-         this.normal = new mW.q(WW, iW, OW), this.d = EW
-       }
-       wEW() {
-         return [this.normal.x, this.normal.y, this.normal.z, this.d]
-       }
-       clone() {
-         return new EW(this.normal.x, this.normal.y, this.normal.z, this.d)
-       }
-       getClassName() {
-         return "Plane"
-       }
-       getHashCode() {
-         let WW = this.normal.getHashCode();
- ... (70 more removed lines; see GitHub link above)
+     var oC = lC(40814);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L183` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/273.js#L56) · [Before (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/273.js#L183)

```diff
-             mW.b.Warn(cW.message)
+             oC.c.Warn(LC.message)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L189` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/273.js#L62) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/273.js#L189)

```diff
-   39088: (WW, iW, OW) => {
+   40003: (CC, DC, lC) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L193` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/273.js#L66) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/273.js#L193)

```diff
-         return ("x" === WW ? iW : 3 & iW | 8).toString(16)
+         return ("x" === CC ? DC : 3 & DC | 8).toString(16)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L197` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/273.js#L70) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/273.js#L197)

```diff
-       b: () => mW
+       e: () => oC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L200-L202` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/273.js#L73-L75) · [Before (L200-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/273.js#L200-L202)

```diff
-   39911: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => mW
+   40814: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => oC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L223` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/273.js#L96) · [Before (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/273.js#L223)

```diff
-         const iW = WW => WW < 10 ? "0" + WW : "" + WW,
+         const DC = CC => CC < 10 ? "0" + CC : "" + CC,
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L238` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/273.js#L111) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/273.js#L238)

```diff
-         const cW = `<div style='color:${PW.color}'>${NW}</div><br>`;
+         const LC = `<div style='color:${AC.color}'>${PC}</div><br>`;
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/274.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/274.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L4-L74` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L4) · [Before (L4-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L4-L74)

```diff
-   39689: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => PW
-     });
-     var mW = OW(39696);
-     const EW = [0, 0, 0];
-     class NW {
-       constructor(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EW;
-         this.pool = WW, this.origin = iW, this.count = 0, this.free = []
-       }
-       take() {
-         var WW;
-         const iW = null !== (WW = this.free.pop()) && void 0 !== WW ? WW : this.count++;
-         return iW >= this.pool.aZ && this.pool.grow(Math.max(2 * this.pool.aZ, iW + 1)), this.hide(iW), iW
-       }
- ... (55 more removed lines; see GitHub link above)
+   39213: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L77` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L7) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L77)

```diff
-       h: () => LW,
+       g: () => AC,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L80-L840` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L10) · [Before (L80-L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L80-L840)

```diff
-     const mW = [1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, 1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, -1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, 1, -1, -1, -1, -1, 1, -1, -1, 1, 1, -1, 1, -1, 1, 1, -1, 1, 1, 1, 1, -1, 1, 1, -1, -1, -1, -1, -1, -1, -1, 1],
-       EW = [0, 1, 2, 0, 2, 3],
-       NW = [4, 5];
- 
-     function PW(WW, iW, OW, mW, EW) {
-       for (let PW = 0; PW < 6; PW++) NW.includes(PW) === EW && wW(WW, iW, OW, mW, PW)
-     }
- 
-     function LW(WW, iW, OW, mW) {
-       for (let EW = 0; EW < 6; EW++) wW(WW, iW, OW, mW, EW)
-     }
- 
-     function cW(WW, iW, OW, NW, PW) {
-       for (let LW = 0; LW < 6; LW++)
-         for (const cW of [0, 1]) {
-           const [wW, tW, ZW] = [cW + 2, cW + 1, (cW + 3) % 4], xW = WW.length / 3;
- ... (745 more removed lines; see GitHub link above)
+     const oC = 1024,
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L842-L881` → after: `L12-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L12-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L12-L15) · [Before (L842-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L842-L881)

```diff
-       ji = 32,
-       Ui = 64,
-       ki = 128,
-       si = 256,
-       Mi = 512,
-       Ki = [{
-         item: "Raw Voltite",
-         chance: .55
-       }, {
-         item: "Raw Gold",
-         chance: .43
-       }, {
-         item: "Diamond",
-         chance: .02
-       }],
-       Si = [{
- ... (24 more removed lines; see GitHub link above)
+       PC = 36e4;
+     class AC {
+       constructor(CC) {
+         this.boneCount = CC, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * CC), this.position = new Float64Array(3 * CC), this.scale = new Float64Array(3 * CC).fill(1), this.touched = new Uint8Arra … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L883-L1143` → after: `L17-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L17-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L17-L25) · [Before (L883-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L883-L1143)

```diff
-     }
-     const Ji = "baf2synth",
-       Hi = ["Burner Drill", "Crusher", "Smelter", "Generator", "Press", "Wire Mill", "Alloy Kiln", "Electric Drill", "Assembler", "Tree Cutter", "Volt Engine", "Deep Drill", "Shatter Mill", "Sky Tap", "Crystal Vat", "Recycler", "Crop Harvester", "Condenser", "Centrifuge", "Synthe … [truncated]
-       ni = ["Raw Porkchop", "Raw Beef", "Raw Mutton", "Raw Venison"],
-       ui = ["Cooked Porkchop", "Steak", "Cooked Mutton", "Cooked Venison"],
-       oi = function(WW, iW) {
-         return {
-           input: WW,
-           inputAmount: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-           output: iW,
-           outputAmount: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
-           bonus: arguments.length > 4 ? arguments[4] : void 0
-         }
-       },
-       di = function(WW, iW) {
-         return {
- ... (245 more removed lines; see GitHub link above)
+       clampToLimits() {
+         for (let CC = 0; CC < this.boneCount; CC++)
+           if (0 !== this.touched[CC])
+             for (let DC = 3 * CC; DC < 3 * CC + 3; DC++) {
+               const CC = this.rotation[DC],
+                 lC = this.position[DC],
+                 AC = this.scale[DC];
+               CC >= -36e4 && CC <= PC || (this.rotation[DC] = LC(CC, PC)), lC >= -1024 && lC <= oC || (this.position[DC] = LC(lC, oC)), AC >= -aC && AC <= aC || (this.scale[DC] = LC(AC, aC, 1))
+             }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L1145-L1293` → after: `L27-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L27-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L27-L31) · [Before (L1145-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L1145-L1293)

```diff
-       return mW
-     }
-     const Ri = new Map;
-     const Gi = new Map;
- 
-     function Ii(WW, iW) {
-       if (null === iW || (OW = iW, !yi.includes(OW))) return WW;
-       var OW;
-       let mW = Gi.get(iW);
-       return mW || (mW = {
-         ...WW,
-         recipes: [Ti(iW)]
-       }, Gi.set(iW, mW)), mW
-     }
- 
-     function ai(WW) {
- ... (133 more removed lines; see GitHub link above)
+       reset() {
+         for (let CC = 0; CC < this.boneCount; CC++)
+           if (0 !== this.touched[CC]) {
+             this.touched[CC] = 0;
+             for (let DC = 3 * CC; DC < 3 * CC + 3; DC++) this.rotation[DC] = 0, this.position[DC] = 0, this.scale[DC] = 1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16193-L16219` → after: `L34-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L34-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L34-L54) · [Before (L16193-L16219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16193-L16219)

```diff
-       rowsOf(WW, iW) {
-         if (null === iW) return PU;
-         const OW = `${WW}|${iW}`;
-         let mW = this.rowsByKey.get(OW);
-         if (void 0 === mW) {
-           const EW = function(WW, iW) {
-             var OW;
-             if (!(WW in vi)) return [];
-             const mW = null !== (OW = gi[WW]) && void 0 !== OW ? OW : [],
-               EW = new Map;
-             for (const PW of DN(WW, iW))
-               if ((mW.includes(PW) || gN(PW.output) && eN(PW.output) > rW(WW)) && eN(PW.output) <= iW) {
-                 var NW;
-                 const WW = null !== (NW = EW.get(PW.output)) && void 0 !== NW ? NW : [];
-                 WW.push(PW.input), EW.set(PW.output, WW)
-               } return pN([...EW], (WW => {
- ... (11 more removed lines; see GitHub link above)
+     }
+     class KC {
+       constructor(CC) {
+         this.rotation = void 0, this.position = void 0, this.scaleDelta = void 0, this.boneWeight = void 0, this.touched = void 0, this.overrides = void 0, this.touchedBones = void 0, this.touchedCount = 0, this.rotation = new Float64Array(3 * CC), this.position = new Float64Arra … [truncated]
+       }
+       touch(CC, DC, lC) {
+         0 === this.touched[CC] && (this.touched[CC] = 1, this.touchedBones[this.touchedCount++] = CC), this.boneWeight[CC] += DC, lC && (this.overrides[CC] = 1)
+       }
+       applyTo(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         for (let aC = 0; aC < this.touchedCount; aC++) {
+           const PC = this.touchedBones[aC],
+             AC = this.boneWeight[PC];
+           if (lC || 1 === this.overrides[PC]) {
+             const lC = DC * Math.min(1, AC);
+             for (let DC = 3 * PC; DC < 3 * PC + 3; DC++) CC.rotation[DC] += (this.rotation[DC] / AC - CC.rotation[DC]) * lC, CC.position[DC] += (this.position[DC] / AC - CC.position[DC]) * lC, CC.scale[DC] += (1 + this.scaleDelta[DC] / AC - CC.scale[DC]) * lC
+ ... (5 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16223-L16240` → after: `L57-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L57-L61) · [Before (L16223-L16240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16223-L16240)

```diff
-       resolve(WW, iW) {
-         const {
-           rootId: OW,
-           rootName: mW
-         } = WW.getMetaInfo(iW), EW = (0, jO.p)(mW) ? iW : OW;
-         let NW = this.byRootId.get(EW);
-         const PW = LW();
-         if (void 0 === NW || NW.nuclear !== PW) {
-           var cW;
-           const OW = function(WW) {
-             return Dm(Qj, WW, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : WW)
-           }(mW, WW.blockIdToBlockName(iW));
-           NW = {
-             info: OW,
-             rootName: mW,
-             live: null !== OW && !0 === (null === (cW = this.live) || void 0 === cW ? void 0 : cW.handles(mW)),
- ... (2 more removed lines; see GitHub link above)
+       clear() {
+         for (let CC = 0; CC < this.touchedCount; CC++) {
+           const DC = this.touchedBones[CC];
+           this.touched[DC] = 0, this.overrides[DC] = 0, this.boneWeight[DC] = 0;
+           for (let CC = 3 * DC; CC < 3 * DC + 3; CC++) this.rotation[CC] = 0, this.position[CC] = 0, this.scaleDelta[CC] = 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16242` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L63) · [Before (L16242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16242)

```diff
-         return NW
+         this.touchedCount = 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16341` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L68-L69) · [Before (L16341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16341)

```diff
-       return [Math.floor(WW[0] / iW), Math.floor(WW[1] / iW), Math.floor(WW[2] / iW)]
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       return Number.isNaN(CC) ? lC : Math.min(DC, Math.max(-DC, CC))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16344-L16345` → after: `L82-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L82-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L82-L84) · [Before (L16344-L16345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16344-L16345)

```diff
-     function sU(WW, iW, OW) {
-       return `${WW},${iW},${OW}`
+     function KC(CC) {
+       if ("RP" in CC) return jC.createAnimationScript(CC);
+       return new bC(CC).createAnimationScript()
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16348-L16363` → after: `L87-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L87-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L87-L89) · [Before (L16348-L16363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16348-L16363)

```diff
-     function MU(WW) {
-       const iW = WW.split("|")[0];
-       if (!ZO(iW)) return bU;
-       const OW = vi[iW];
-       if (mO(OW)) return jU;
-       const mW = kj(WW);
-       return EO(OW) ? [
-         [-mW[0], -mW[1], -mW[2]]
-       ] : yE(OW) ? function(WW, iW) {
-         const OW = WW[0] - 2 * iW[0],
-           mW = WW[2] - 2 * iW[2],
-           EW = [];
-         for (let NW = -1; NW <= 1; NW++)
-           for (let iW = -1; iW <= 1; iW++) EW.push([OW + NW, WW[1], mW + iW]);
-         return EW
-       }([0, 0, 0], mW) : bU
+     function LC(CC, DC, lC, aC) {
+       const PC = CC.RP <= 0 ? 1 : DC + lC * Math.max(0, aC) / CC.RP;
+       return CC.EP === oC.h.LoopOnLastFrame ? PC % 1 : CC.EP === oC.h.NoLoop && PC >= 1 ? null : Math.min(1, PC)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16369-L16438` → after: `L92-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L92-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L92-L101) · [Before (L16369-L16438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16369-L16438)

```diff
-       constructor() {
-         this.offsetsIndexById = new Uint8Array(65536), this.indexed = !1, this.offsetsList = [], this.hits = [], this.chunks = new Map, this.cellChunks = new Map, this.lastCheckMs = -1 / 0, this.checks = 0, this.scanFrom = 0, this.shownKey = "", this.meshes = []
-       }
-       index(WW) {
-         this.indexed = !0;
-         for (const iW of Hi)
-           for (const OW of UU(iW)) {
-             const iW = WW.blockNameToBlockId(OW, !0),
-               mW = MU(OW);
-             null !== iW && mW.length > 0 && (this.offsetsList.push(mW), this.offsetsIndexById[iW] = this.offsetsList.length)
-           }
-       }
-       onAfterRender(WW, iW) {
-         this.indexed || this.index(WW);
-         const OW = performance.now();
-         if (OW - this.lastCheckMs < 100) return;
- ... (54 more removed lines; see GitHub link above)
+       createAnimationScript(CC) {
+         const {
+           RP: DC,
+           loop: lC,
+           xP: oC
+         } = CC;
+         return {
+           RP: Math.round(DC),
+           EP: this.createLoopMode(null !== lC && void 0 !== lC && lC),
+           xP: this.createNodeSkeletonAnimationScript(null !== oC && void 0 !== oC ? oC : null)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16546-L16548` → after: `L104-L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L104-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L104-L113) · [Before (L16546-L16548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16546-L16548)

```diff
-       zk(WW, iW) {
-         const OW = Math.min(iW.arcStruck, iW.arcPoints.length);
-         this.draw(WW, [iW.arcFrom, ...iW.arcPoints], iW.arcPoints.slice(0, OW))
+       createLoopMode(CC) {
+         switch (CC) {
+           case !1:
+             return oC.h.NoLoop;
+           case !0:
+             return oC.h.LoopOnLastFrame;
+           case "hold-on-last-frame":
+             return oC.h.HoldOnLastFrame
+         }
+         throw new Error(`Invalid loop mode schema: ${CC}`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16550-L16554` → after: `L115-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L115-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L115-L120) · [Before (L16550-L16554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16550-L16554)

```diff
-       onBlade(WW, iW) {
-         const [OW, mW, EW] = iW.bladeCentre, [NW, PW] = iW.bladeFacing, LW = OW - 1.5 * NW, cW = EW - 1.5 * PW, wW = Math.atan2(PW, NW), tW = [];
-         for (let ZW = 0; ZW <= 8; ZW++) {
-           const WW = wW - nU / 2 + nU * ZW / 8;
-           tW.push([LW + 2.5 * Math.cos(WW), mW, cW + 2.5 * Math.sin(WW)])
+       createNodeSkeletonAnimationScript(CC) {
+         if (null === CC) return null;
+         const DC = {};
+         for (const lC in CC) {
+           const oC = CC[lC];
+           DC[lC] = this.createNodeAnimationScript(oC)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16556` → after: `L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L122) · [Before (L16556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16556)

```diff
-         this.draw(WW, tW, iW.bladeStruck)
+         return DC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16558-L16560` → after: `L124-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L124-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L124-L132) · [Before (L16558-L16560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16558-L16560)

```diff
-       dispose() {
-         var WW;
-         null === (WW = this.particles) || void 0 === WW || WW.stop(), this.particles = null
+       createNodeAnimationScript(CC) {
+         const {
+           timeline: DC
+         } = CC, lC = DC.filter((CC => Number.isFinite(CC.timeFraction)));
+         return lC.sort(((CC, DC) => CC.timeFraction - DC.timeFraction)), {
+           rotation: this.createTimelineFromKeyframes(lC, "rotation", kC),
+           position: this.createTimelineFromKeyframes(lC, "position", rC),
+           scale: this.createTimelineFromKeyframes(lC, "scale", rC, iC)
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16562-L16565` → after: `L134-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L134-L135) · [Before (L16562-L16565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16562-L16565)

```diff
-       draw(WW, iW, OW) {
-         if (!WW.particlesEnabled() || iW.length < 2) return;
-         const mW = performance.now();
-         this.budget = Math.min(JU, this.budget + (mW - this.lastMs) / 1e3 * JU), this.lastMs = mW;
+       createTimelineFromKeyframes(CC, DC, lC) {
+         let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : CC => CC;
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16567-L16592` → after: `L137-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L137-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L137-L141) · [Before (L16567-L16592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16567-L16592)

```diff
-         let NW = 0,
-           PW = iW[0];
-         for (const UW of iW.slice(1)) {
-           const WW = Math.min(48, Math.round(Math.hypot(UW[0] - PW[0], UW[1] - PW[1], UW[2] - PW[2]) * this.style.perBlock));
-           EW.push([PW, UW, WW]), NW += WW, PW = UW
-         }
-         const LW = OW.length;
-         NW += 10 * LW;
-         const cW = NW > this.budget ? this.budget / NW : 1;
-         if (0 === NW || cW * NW < 1) return;
-         const wW = iW[0],
-           [tW, ZW, xW] = wW,
-           lW = this.points;
-         let AW = 0;
-         const bW = (WW, iW, OW, mW) => {
-           const EW = 4 * AW;
- ... (10 more removed lines; see GitHub link above)
+         for (const vC of CC) {
+           const CC = vC[DC];
+           if (CC) {
+             const DC = this.createAnimationFrameWithoutPrecomputes(vC.timeFraction, CC, oC);
+             cC(DC) && aC.push(DC)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/274.js` (Changed code · before: `L16600-L16711` → after: `L144-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d66dedf717a02b372c9a59c735ee5492229716727c7e9a1a382bc36bd13c06d0) · [After (L144-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/274.js#L144-L156) · [Before (L16600-L16711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/274.js#L16600-L16711)

```diff
-         this.budget -= AW, this.particles ??= WW.createParticles(function(WW) {
-           const [iW, OW] = WW.colours;
-           return {
-             texture: "square_particle",
-             aZ: 400,
-             minLifeTime: WW.life[0] / TU,
-             maxLifeTime: WW.life[1] / TU,
-             minSize: WW.size[0],
-             maxSize: WW.size[1],
-             minEmitPower: 1,
-             maxEmitPower: 1,
-             emitRate: 0,
-             colorGradients: [{
-               timeFraction: 0,
-               minColor: [iW[0], iW[1], iW[2], 1],
-               maxColor: [OW[0], OW[1], OW[2], 1]
- ... (96 more removed lines; see GitHub link above)
+         const PC = [];
+         for (let vC = 0; vC < aC.length; vC++) {
+           var AC, KC, LC;
+           const CC = aC[vC],
+             DC = null !== (AC = aC[vC - 1]) && void 0 !== AC ? AC : CC,
+             oC = null !== (KC = aC[vC + 1]) && void 0 !== KC ? KC : CC,
+             bC = null !== (LC = aC[vC + 2]) && void 0 !== LC ? LC : oC;
+           PC.push({
+             ...CC,
+             ...lC(DC.post, DC.timeFraction, CC.post, CC.timeFraction, oC.pre, oC.timeFraction, bC.pre, bC.timeFraction)
+           })
+         }
+         return PC
```
