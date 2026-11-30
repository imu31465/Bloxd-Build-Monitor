# Changed — Bundle Modifications Report (Part 015 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `15 / 76` (**295** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (61 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L603-L607` → after: `L394-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L394-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L394-L398) · [Before (L603-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L603-L607)

```diff
-       return kE = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function(WW) {
-         return typeof WW
-       } : function(WW) {
-         return WW && "function" == typeof Symbol && WW.constructor === Symbol && WW !== Symbol.prototype ? "symbol" : typeof WW
-       }, kE(WW)
+       for (var DC = CC._data, lC = 1e3 / CC.Yy, oC = DC.nowObject.now() + AC, aC = 0; DC.nowObject.now() >= DC.lastTickStarted + lC && DC.nowObject.now() < oC && ++aC <= PC;) CC.uE(lC), DC.lastTickStarted += lC;
+       var KC = 5 * (lC + 5),
+         LC = DC.nowObject.now();
+       if (LC - DC.lastTickStarted > KC)
+         for (; LC >= DC.lastTickStarted + lC;) DC.lastTickStarted += lC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L609-L639` → after: `L400-L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L400-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L400-L408) · [Before (L609-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L609-L639)

```diff
- 
-     function sE(WW, iW, OW) {
-       return (iW = function(WW) {
-         var iW = function(WW) {
-           if ("object" != kE(WW) || !WW) return WW;
-           var iW = WW[Symbol.toPrimitive];
-           if (void 0 !== iW) {
-             var OW = iW.call(WW, "string");
-             if ("object" != kE(OW)) return OW;
-             throw new TypeError("@@toPrimitive must return a primitive value.")
-           }
-           return String(WW)
-         }(WW);
-         return "symbol" == kE(iW) ? iW : iW + ""
-       }(iW)) in WW ? Object.defineProperty(WW, iW, {
-         value: OW,
- ... (15 more removed lines; see GitHub link above)
+   },
+   41104: (CC, DC, lC) => {
+     function oC(CC, DC, lC, oC, aC) {
+       var PC = {};
+       return Object.keys(oC).forEach((function(CC) {
+         PC[CC] = oC[CC]
+       })), PC.enumerable = !!PC.enumerable, PC.configurable = !!PC.configurable, ("value" in PC || PC.initializer) && (PC.writable = !0), PC = lC.slice().reverse().reduce((function(lC, oC) {
+         return oC(CC, DC, lC) || lC
+       }), PC), aC && void 0 !== PC.initializer && (PC.value = PC.initializer ? PC.initializer.call(aC) : void 0, PC.initializer = void 0), void 0 === PC.initializer && (Object.defineProperty(CC, DC, PC), PC = null), PC
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L641-L651` → after: `L410-L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L410-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L410-L421) · [Before (L641-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L641-L651)

```diff
- 
-     function KE(WW) {
-       for (var iW = 1; arguments.length > iW; iW++) {
-         var OW = null != arguments[iW] ? arguments[iW] : {};
-         iW % 2 ? ME(Object(OW), !0).forEach((function(iW) {
-           sE(WW, iW, OW[iW])
-         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(WW, Object.getOwnPropertyDescriptors(OW)) : ME(Object(OW)).forEach((function(iW) {
-           Object.defineProperty(WW, iW, Object.getOwnPropertyDescriptor(OW, iW))
-         }))
-       }
-       return WW
+     lC.d(DC, {
+       d: () => oC
+     })
+   },
+   41098: (CC, DC, lC) => {
+     function oC(CC, DC, lC, oC) {
+       lC && Object.defineProperty(CC, DC, {
+         enumerable: lC.enumerable,
+         configurable: lC.configurable,
+         writable: lC.writable,
+         value: lC.initializer ? lC.initializer.call(oC) : void 0
+       })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L653-L664` → after: `L423-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L423-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L423-L445) · [Before (L653-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L653-L664)

```diff
-     let SE, YE, yE, TE;
- 
-     function JE(WW) {
-       var iW;
-       const OW = globalThis._posthogChunkIds,
-         mW = globalThis._debugIds;
-       if (!OW && !mW) return;
-       const EW = OW ? Object.keys(OW) : [],
-         NW = mW ? Object.keys(mW) : [];
-       if (TE && hE(OW, EW, YE) && hE(mW, NW, yE)) return TE;
-       YE = OW ? KE({}, OW) : void 0, yE = mW ? KE({}, mW) : void 0, TE = {}, null !== (iW = SE) && void 0 !== iW || (SE = {});
-       const PW = (iW, OW) => {
+     lC.d(DC, {
+       c: () => oC
+     })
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
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L666-L680` → after: `L447-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L447-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L447-L464) · [Before (L666-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L666-L680)

```diff
-           const iW = OW[EW];
-           if (!iW) continue;
-           const NW = null == SE ? void 0 : SE[EW];
-           if (NW) {
-             TE[NW] = iW;
-             continue
-           }
-           const PW = WW(EW);
-           for (let WW = PW.length - 1; WW >= 0; WW--) {
-             var mW;
-             const OW = null === (mW = PW[WW]) || void 0 === mW ? void 0 : mW.filename;
-             if (OW) {
-               TE[OW] = iW, SE[EW] = OW;
-               break
-             }
+           if ("_" === vC[0] && (!PC || -1 === PC.indexOf(vC))) continue;
+           if (vC.endsWith("Observable")) continue;
+           if (lC && -1 !== lC.indexOf(vC)) continue;
+           const KC = CC[vC],
+             bC = typeof KC;
+           if ("function" !== bC) try {
+             if ("object" === bC)
+               if (KC instanceof Uint8Array) DC[vC] = Uint8Array.from(KC);
+               else if (KC instanceof Array) {
+               if (DC[vC] = [], KC.length > 0)
+                 if ("object" == typeof KC[0])
+                   for (let CC = 0; CC < KC.length; CC++) {
+                     const lC = aC(KC[CC], DC, AC); - 1 === DC[vC].indexOf(lC) && DC[vC].push(lC)
+                   } else DC[vC] = KC.slice(0)
+             } else DC[vC] = aC(KC, DC, AC);
+             else DC[vC] = KC
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L683-L684` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L467) · [Before (L683-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L683-L684)

```diff
-       };
-       return mW && PW(NW, mW), OW && PW(EW, OW), TE
+       }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L686-L688` → after: `L469-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L469-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L469-L484) · [Before (L686-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L686-L688)

```diff
- 
-     function hE(WW, iW, OW) {
-       return WW && OW ? iW.length === Object.keys(OW).length && iW.every((iW => WW[iW] === OW[iW])) : WW === OW
+   },
+   40844: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => aC,
+       f: () => PC,
+       j: () => AC,
+       n: () => KC
+     });
+     var oC = lC(39268);
+     class aC {
+       constructor(CC, DC, lC) {
+         this.gradient = CC, this.color1 = DC, this.color2 = lC
+       }
+       getColorToRef(CC) {
+         this.color2 ? oC.f.LerpToRef(this.color1, this.color2, Math.random(), CC) : CC.mF(this.color1)
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L690` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L486) · [Before (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L690)

```diff
-     var HE = class {
+     class PC {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L692-L693` → after: `L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L488) · [Before (L692-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L692-L693)

```diff
-         let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-         this.coercers = WW, this.stackParser = iW, this.modifiers = OW
+         this.gradient = CC, this.color = DC
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L695-L707` → after: `L490-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L490-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L490-L493) · [Before (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L695-L707)

```diff
-       buildFromUnknown(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const OW = iW && iW.mechanism || {
-             handled: !0,
-             type: "generic"
-           },
-           mW = this.buildCoercingContext(OW, iW, 0).apply(WW),
-           EW = this.buildParsingContext(iW),
-           NW = this.parseStacktrace(mW, EW);
-         return {
-           $exception_list: this.convertToExceptionList(NW, OW),
-           $exception_level: "error"
-         }
+     }
+     class AC {
+       constructor(CC, DC, lC) {
+         this.gradient = CC, this.factor1 = DC, this.factor2 = lC
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L709-L714` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L495-L496) · [Before (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L709-L714)

```diff
-       modifyFrames(WW) {
-         var iW = this;
-         return RO((function*() {
-           for (const OW of WW) OW.stacktrace && OW.stacktrace.frames && KO(OW.stacktrace.frames) && (OW.stacktrace.frames = yield iW.applyModifiers(OW.stacktrace.frames));
-           return WW
-         }))()
+       getFactor() {
+         return void 0 === this.factor2 || this.factor2 === this.factor1 ? this.factor1 : this.factor1 + (this.factor2 - this.factor1) * Math.random()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L716-L722` → after: `L498-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L498-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L498-L507) · [Before (L716-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L716-L722)

```diff
-       coerceFallback(WW) {
-         var iW;
-         return {
-           type: "Error",
-           value: "Unknown error",
-           stack: null === (iW = WW.syntheticException) || void 0 === iW ? void 0 : iW.stack,
-           synthetic: !0
+     }
+     class KC {
+       static GetCurrentGradient(CC, DC, lC) {
+         if (DC[0].gradient > CC) return void lC(DC[0], DC[0], 1);
+         for (let aC = 0; aC < DC.length - 1; aC++) {
+           const oC = DC[aC],
+             PC = DC[aC + 1];
+           if (CC >= oC.gradient && CC <= PC.gradient) {
+             return void lC(oC, PC, (CC - oC.gradient) / (PC.gradient - oC.gradient))
+           }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L725-L735` → after: `L512-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L512-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L512-L612) · [Before (L725-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L725-L735)

```diff
-       parseStacktrace(WW, iW) {
-         var OW;
-         let mW, EW;
-         if (null != WW.cause && (mW = this.parseStacktrace(WW.cause, iW)), "" != WW.stack && null != WW.stack) try {
-           EW = this.applyChunkIds(this.stackParser(WW.stack, WW.synthetic ? iW.skipFirstLines : 0), iW.chunkIdMap)
-         } catch (WW) {}
-         return KE(KE({}, WW), {}, {
-           cause: mW,
-           stack: EW,
-           errors: null === (OW = WW.errors) || void 0 === OW ? void 0 : OW.map((WW => this.parseStacktrace(WW, iW)))
-         })
+     }
+   },
+   40814: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => oC
+     });
+     class oC {
+       static _CheckLimit(CC, DC) {
+         let lC = oC._LogLimitOutputs[CC];
+         return lC ? lC.current++ : (lC = {
+           limit: DC,
+           current: 1
+         }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
+       }
+       static _GenerateLimitMessage(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+ ... (85 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L737-L738` → after: `L614-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L614-L615) · [Before (L737-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L737-L738)

```diff
-       applyChunkIds(WW, iW) {
-         return WW.map((WW => (WW.filename && iW && (WW.chunk_id = iW[WW.filename]), WW)))
+       applyToShader(CC) {
+         CC.setVector3("direction1", this.direction1), CC.setVector3("direction2", this.direction2), CC.setVector3("minEmitBox", this.minEmitBox), CC.setVector3("maxEmitBox", this.maxEmitBox)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L740-L743` → after: `L617-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L617-L618) · [Before (L740-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L740-L743)

```diff
-       applyCoercers(WW, iW) {
-         for (const OW of this.coercers)
-           if (OW.match(WW)) return OW.coerce(WW, iW);
-         return this.coerceFallback(iW)
+       buildUniformLayout(CC) {
+         CC.addUniform("direction1", 3), CC.addUniform("direction2", 3), CC.addUniform("minEmitBox", 3), CC.addUniform("maxEmitBox", 3)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L745-L751` → after: `L620-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L620-L621) · [Before (L745-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L745-L751)

```diff
-       applyModifiers(WW) {
-         var iW = this;
-         return RO((function*() {
-           let OW = WW;
-           for (const WW of iW.modifiers) OW = yield WW(OW);
-           return OW
-         }))()
+       getEffectDefines() {
+         return "#define BOXEMITTER"
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L753-L785` → after: `L623-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L623-L624) · [Before (L753-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L753-L785)

```diff
-       convertToExceptionList(WW, iW) {
-         const OW = [],
-           mW = (WW, EW, NW) => {
-             var PW;
-             const LW = OW.length,
-               cW = void 0 === EW ? KE(KE({
-                 type: "string" == typeof iW.type && iW.type.length > 0 ? iW.type : "generic"
-               }, "boolean" == typeof iW.handled ? {
-                 handled: iW.handled
-               } : void 0 === iW.handled ? {
-                 handled: !0
-               } : {}), {}, {
-                 synthetic: "boolean" == typeof iW.synthetic ? iW.synthetic : WW.synthetic,
-                 exception_id: LW
-               }) : {
-                 type: "chained",
- ... (17 more removed lines; see GitHub link above)
+       getClassName() {
+         return "BoxParticleEmitter"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L787-L792` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L626-L628) · [Before (L787-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L787-L792)

```diff
-       buildParsingContext(WW) {
-         var iW;
-         return {
-           chunkIdMap: JE(this.stackParser),
-           skipFirstLines: null !== (iW = WW.skipFirstLines) && void 0 !== iW ? iW : 1
-         }
+       serialize() {
+         const CC = {};
+         return CC.type = this.getClassName(), CC.direction1 = this.direction1.OaC(), CC.direction2 = this.direction2.OaC(), CC.minEmitBox = this.minEmitBox.OaC(), CC.maxEmitBox = this.maxEmitBox.OaC(), CC
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L794-L808` → after: `L630-L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L630-L631) · [Before (L794-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L794-L808)

```diff
-       getAggregateErrors(WW) {
-         try {
-           if (VO(WW)) {
-             let OW = Object.getPrototypeOf(WW);
-             for (let mW = 0; OW && 100 > mW; mW++) {
-               var iW;
-               const mW = null === (iW = Object.getOwnPropertyDescriptor(OW, "constructor")) || void 0 === iW ? void 0 : iW.value;
-               if ("function" == typeof mW && "AggregateError" === mW.name) {
-                 const iW = WW.errors;
-                 return KO(iW) ? iW : void 0
-               }
-               OW = Object.getPrototypeOf(OW)
-             }
-           }
-         } catch (WW) {}
+       parse(CC) {
+         oC.k.FromArrayToRef(CC.direction1, 0, this.direction1), oC.k.FromArrayToRef(CC.direction2, 0, this.direction2), oC.k.FromArrayToRef(CC.minEmitBox, 0, this.minEmitBox), oC.k.FromArrayToRef(CC.maxEmitBox, 0, this.maxEmitBox)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L810-L885` → after: `L633-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L633-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L633-L687) · [Before (L810-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L810-L885)

```diff
-       buildCoercingContext(WW, iW) {
-         var OW = this;
-         let mW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-           EW = 0,
-           NW = 0,
-           PW = !1;
-         const LW = new Set,
-           cW = [],
-           wW = {},
-           tW = function(WW, iW) {
-             let mW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-             const tW = ZW(iW, mW),
-               xW = tW.apply;
-             if (tW.apply = iW => {
-                 cW.push(WW);
-                 try {
- ... (60 more removed lines; see GitHub link above)
+     }
+   },
+   40797: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC,
+       e: () => AC
+     });
+     var oC = lC(39144),
+       aC = lC(39177),
+       PC = lC(40806);
+     class AC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+ ... (39 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L896-L904` → after: `L690-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L690-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L690-L727) · [Before (L896-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L896-L904)

```diff
- 
-     function dE(WW, iW, OW, mW, EW) {
-       const NW = {
-         platform: WW,
-         filename: iW,
-         function: "<anonymous>" === OW ? "?" : OW,
-         in_app: oE(iW)
-       };
-       return TO(mW) || (NW.lineno = mW), TO(EW) || (NW.colno = EW), NW
+     class KC extends AC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1,
+           DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
+           aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : new oC.k(0, 1, 0),
+           PC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : new oC.k(0, 1, 0);
+         super(CC, DC, lC), this.direction1 = aC, this.direction2 = PC
+       }
+       startDirectionFunction(CC, DC, lC, PC) {
+         const AC = (0, aC.RandomRange)(this.direction1.x, this.direction2.x),
+           KC = (0, aC.RandomRange)(this.direction1.y, this.direction2.y),
+           LC = (0, aC.RandomRange)(this.direction1.z, this.direction2.z);
+         PC ? DC.ZDC(AC, KC, LC) : oC.k.TransformNormalFromFloatsToRef(AC, KC, LC, CC, DC)
+       }
+       clone() {
+ ... (22 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L906-L937` → after: `L729-L767`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L729-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L729-L767) · [Before (L906-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L906-L937)

```diff
-     const eE = (WW, iW) => {
-         const OW = -1 !== WW.indexOf("safari-extension"),
-           mW = -1 !== WW.indexOf("safari-web-extension");
-         return OW || mW ? [-1 !== WW.indexOf("@") ? WW.split("@")[0] : "?", OW ? `safari-extension:${iW}` : `safari-web-extension:${iW}`] : [WW, iW]
-       },
-       vE = /^\s*at (\S+?)(?::(\d+))(?::(\d+))\s*$/i,
-       gE = /^\s*at (?:(.+?\)(?: \[.+\])?|.*?) ?\((?:address at )?)?(?:async )?((?:<anonymous>|[-a-z]+:|.*bundle|\/)?.*?)(?::(\d+))?(?::(\d+))?\)?\s*$/i,
-       DE = /\((\S*)(?::(\d+))(?::(\d+))\)/,
-       VE = (WW, iW) => {
-         const OW = vE.exec(WW);
-         if (OW) {
-           const [, WW, mW, EW] = OW;
-           return dE(iW, WW, "?", +mW, +EW)
-         }
-         const mW = gE.exec(WW);
-         if (mW) {
- ... (16 more removed lines; see GitHub link above)
+   },
+   40921: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => cC
+     });
+     const oC = .5 * (Math.sqrt(3) - 1),
+       aC = (3 - Math.sqrt(3)) / 6,
+       PC = 1 / 3,
+       AC = 1 / 6,
+       KC = (Math.sqrt(5) - 1) / 4,
+       LC = (5 - Math.sqrt(5)) / 20,
+       vC = new Float32Array([1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1, 0, 1, 0, 1, -1, 0, 1, 1, 0, -1, -1, 0, -1, 0, 1, 1, 0, -1, 1, 0, 1, -1, 0, -1, -1]),
+       bC = new Float32Array([0, 1, 1, 1, 0, 1, 1, -1, 0, 1, -1, 1, 0, 1, -1, -1, 0, -1, 1, 1, 0, -1, 1, -1, 0, -1, -1, 1, 0, -1, -1, -1, 1, 0, 1, 1, 1, 0, 1, -1, 1, 0, -1, 1, 1, 0, -1, -1, -1, 0, 1, 1, -1, 0, 1, -1, -1, 0, -1, 1, -1, 0, -1, -1, 1, 1, 0, 1, 1, 1, 0, -1, 1, -1, 0,  … [truncated]
+     const cC = class {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Math.random;
+ ... (23 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L939-L963` → after: `L769-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L769-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L769-L776) · [Before (L939-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L939-L963)

```diff
-           let WW = OW[3],
-             mW = OW[1] || "?";
-           return [mW, WW] = eE(mW, WW), dE(iW, WW, mW, OW[4] ? +OW[4] : void 0, OW[5] ? +OW[5] : void 0)
-         }
-       },
-       XE = /\(error: (.*)\)/;
- 
-     function BE(WW, iW) {
-       return WW.filename === iW.filename && WW.function === iW.function && WW.module === iW.module && WW.lineno === iW.lineno && WW.colno === iW.colno
-     }
- 
-     function qE(WW) {
-       for (let iW = 1; 10 >= iW; iW++) {
-         const OW = WW.length - 2 * iW;
-         if (0 > OW) break;
-         let mW = !0;
- ... (9 more removed lines; see GitHub link above)
+         }(CC);
+         this.p = function(CC) {
+           const DC = new Uint8Array(256);
+           for (let lC = 0; lC < 256; lC++) DC[lC] = lC;
+           for (let lC = 0; lC < 255; lC++) {
+             const oC = lC + ~~(CC() * (256 - lC)),
+               aC = DC[lC];
+             DC[lC] = DC[oC], DC[oC] = aC
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L965-L999` → after: `L778-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L778-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L778-L780) · [Before (L965-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L965-L999)

```diff
-         }
-       }
-     }
- 
-     function RE(WW, iW) {
-       const OW = iW.start + iW.length,
-         mW = IE(WW, iW);
-       mW && WW.splice(OW + mW === WW.length ? OW : iW.start, mW)
-     }
- 
-     function GE(WW, iW) {
-       let OW = iW.start;
-       for (; OW > 0 && BE(WW[OW - 1], WW[OW - 1 + iW.length]);) OW--;
-       return iW.start - OW
-     }
- 
- ... (19 more removed lines; see GitHub link above)
+           return DC
+         }(DC), this.perm = new Uint8Array(512), this.permMod12 = new Uint8Array(512);
+         for (let lC = 0; lC < 512; lC++) this.perm[lC] = this.p[255 & lC], this.permMod12[lC] = this.perm[lC] % 12
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1001-L1005` → after: `L782-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L782-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L782-L849) · [Before (L1001-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L1001-L1005)

```diff
-       return !1
-     }
-     var zE = class {
-         match(WW) {
-           return this.isDOMException(WW) || this.isDOMError(WW)
+       noise2D(CC, DC) {
+         const lC = this.permMod12,
+           PC = this.perm;
+         let AC = 0,
+           KC = 0,
+           LC = 0;
+         const bC = (CC + DC) * oC,
+           cC = Math.floor(CC + bC),
+           hC = Math.floor(DC + bC),
+           kC = (cC + hC) * aC,
+           QC = CC - (cC - kC),
+           rC = DC - (hC - kC);
+         let yC, iC;
+         QC > rC ? (yC = 1, iC = 0) : (yC = 0, iC = 1);
+         const XC = QC - yC + aC,
+           RC = rC - iC + aC,
+ ... (52 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1007-L1015` → after: `L851-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L851-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L851-L855) · [Before (L1007-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L1007-L1015)

```diff
-         coerce(WW, iW) {
-           const OW = JO(WW.stack);
-           return {
-             type: this.getType(WW),
-             value: this.getValue(WW),
-             stack: OW ? WW.stack : void 0,
-             cause: WW.cause ? iW.next(WW.cause) : void 0,
-             synthetic: !1
-           }
+         let JC = .6 - SC * SC - BC * BC - sC * sC;
+         if (JC < 0) LC = 0;
+         else {
+           const CC = 3 * oC[eC + EC + aC[qC + xC + aC[tC + nC]]];
+           JC *= JC, LC = JC * JC * (vC[CC] * SC + vC[CC + 1] * BC + vC[CC + 2] * sC)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1017-L1018` → after: `L857-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L857-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L857-L861) · [Before (L1017-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L1017-L1018)

```diff
-         getType(WW) {
-           return this.isDOMError(WW) ? "DOMError" : "DOMException"
+         let OC = .6 - ZC * ZC - UC * UC - TC * TC;
+         if (OC < 0) bC = 0;
+         else {
+           const CC = 3 * oC[eC + wC + aC[qC + uC + aC[tC + jC]]];
+           OC *= OC, bC = OC * OC * (vC[CC] * ZC + vC[CC + 1] * UC + vC[CC + 2] * TC)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1020-L1022` → after: `L863-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L863-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L863-L925) · [Before (L1020-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L1020-L1022)

```diff
-         getValue(WW) {
-           const iW = WW.name || (this.isDOMError(WW) ? "DOMError" : "DOMException");
-           return WW.message ? `${iW}: ${WW.message}` : iW
+         let VC = .6 - dC * dC - MC * MC - IC * IC;
+         if (VC < 0) cC = 0;
+         else {
+           const CC = 3 * oC[eC + 1 + aC[qC + 1 + aC[tC + 1]]];
+           VC *= VC, cC = VC * VC * (vC[CC] * dC + vC[CC + 1] * MC + vC[CC + 2] * IC)
+         }
+         return 32 * (KC + LC + bC + cC)
+       }
+       noise4D(CC, DC, lC, oC) {
+         const aC = this.perm;
+         let PC, AC, vC, cC, hC;
+         const kC = (CC + DC + lC + oC) * KC,
+           QC = Math.floor(CC + kC),
+           rC = Math.floor(DC + kC),
+           yC = Math.floor(lC + kC),
+           iC = Math.floor(oC + kC),
+ ... (47 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1024-L1025` → after: `L927-L931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L927-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L927-L931) · [Before (L1024-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L1024-L1025)

```diff
-         isDOMException(WW) {
-           return DO(WW, "DOMException")
+         let LD = .6 - JC * JC - OC * OC - VC * VC - HC * HC;
+         if (LD < 0) AC = 0;
+         else {
+           const CC = aC[oD + BC + aC[aD + sC + aC[PD + ZC + aC[AD + UC]]]] % 32 * 4;
+           LD *= LD, AC = LD * LD * (bC[CC] * JC + bC[CC + 1] * OC + bC[CC + 2] * VC + bC[CC + 3] * HC)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1027-L1824` → after: `L933-L937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L933-L937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L933-L937) · [Before (L1027-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L1027-L1824)

```diff
-         isDOMError(WW) {
-           return DO(WW, "DOMError")
-         }
-       },
-       FE = class {
-         match(WW) {
-           return VO(WW)
-         }
-         coerce(WW, iW) {
-           var OW;
-           const mW = this.getStack(WW),
-             EW = void 0 === mW ? null === (OW = iW.syntheticException) || void 0 === OW ? void 0 : OW.stack : void 0,
-             NW = !!EW;
-           return {
-             type: this.getType(WW),
-             value: this.getMessage(WW, iW),
- ... (782 more removed lines; see GitHub link above)
+         let vD = .6 - WC * WC - mC * mC - fC * fC - GC * GC;
+         if (vD < 0) vC = 0;
+         else {
+           const CC = aC[oD + TC + aC[aD + dC + aC[PD + MC + aC[AD + IC]]]] % 32 * 4;
+           vD *= vD, vC = vD * vD * (bC[CC] * WC + bC[CC + 1] * mC + bC[CC + 2] * fC + bC[CC + 3] * GC)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1826-L1856` → after: `L939-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L939-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L939-L943) · [Before (L1826-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L1826-L1856)

```diff
-       },
-       yP = YP.info;
- 
-     function TP(WW) {
-       try {
-         return PE(String(WW))
-       } catch (WW) {
-         return NE
-       }
-     }
- 
-     function JP(WW, iW, OW, mW) {
-       const EW = WW.level || "info",
-         {
-           text: NW,
-           number: PW
- ... (15 more removed lines; see GitHub link above)
+         let bD = .6 - gC * gC - zC * zC - YC * YC - NC * NC;
+         if (bD < 0) cC = 0;
+         else {
+           const CC = aC[oD + eC + aC[aD + qC + aC[PD + tC + aC[AD + FC]]]] % 32 * 4;
+           bD *= bD, cC = bD * bD * (bC[CC] * gC + bC[CC + 1] * zC + bC[CC + 2] * YC + bC[CC + 3] * NC)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L1858-L1870` → after: `L945-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L945-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/283.js#L945-L949) · [Before (L1858-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/283.js#L1858-L1870)

```diff
-         for (const OW of WW) {
-           let WW;
-           try {
-             WW = tW[OW]
-           } catch (iW) {
-             WW = NE
-           }
-           Object.defineProperty(wW, OW, {
-             value: WW,
-             enumerable: !0,
-             writable: !0,
-             configurable: !0
-           })
+         let cD = .6 - pC * pC - CD * CD - DD * DD - lD * lD;
+         if (cD < 0) hC = 0;
+         else {
+           const CC = aC[oD + 1 + aC[aD + 1 + aC[PD + 1 + aC[AD + 1]]]] % 32 * 4;
+           cD *= cD, hC = cD * cD * (bC[CC] * pC + bC[CC + 1] * CD + bC[CC + 2] * DD + bC[CC + 3] * lD)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4-L6` → after: `L4-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L235) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L6)

```diff
-   41336: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       playDocsSound: () => cW
+   54449: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => PC
+     });
+     var oC = lC(42669),
+       aC = lC(54458);
+     class PC {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
+         this.maxDepth = lC, this.OKC = [], this._maxBlockCapacity = DC || 64, this._selectionContent = new oC.c(1024), this._creationFunc = CC
+       }
+       update(CC, DC, lC) {
+         aC.b._CreateBlocks(CC, DC, lC, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
+       }
+       taC(CC) {
+         for (let DC = 0; DC < this.blocks.length; DC++) {
+ ... (216 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L12` → after: `L237-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L237-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/284.js#L237-L432) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/284.js#L8-L12)

```diff
-     var mW = OW(5615),
-       EW = OW(37559),
-       NW = OW(1185),
-       PW = OW(37563);
-     const LW = new Map;
+     var oC = lC(39147),
+       aC = lC(39144),
+       PC = lC(39150),
+       AC = lC(42852),
+       KC = lC(42701),
+       LC = lC(39165),
+       vC = lC(42736);
+     const bC = {
+       internalPickerForMesh: void 0
+     };
+     class cC {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Number.MAX_VALUE,
+           aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : oC.c;
+         this.origin = CC, this.direction = DC, this.length = lC, this.epsilon = aC
+       }
+ ... (180 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L15-L32` → after: `L435-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L435-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/284.js#L435-L496) · [Before (L15-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/284.js#L15-L32)

```diff
-       let tW, ZW = 0;
-       if (iW) tW = new mW.Howl({
-         src: [`${NW.clientSideServerUrls.staticUrl}/sounds/music/${WW}.mp3`],
-         html5: !0,
-         volume: OW
-       });
-       else {
-         const iW = (0, EW.u)(WW);
-         ZW = iW.ms / 1e3, tW = LW.get(WW), tW || (tW = new mW.Howl({
-           src: [...iW.src],
-           volume: 1
-         }), LW.set(WW, tW))
-       }
-       const xW = iW ? tW.play() : tW.play(PW.d);
-       tW.volume(OW, xW), cW > 0 && tW.seek(cW, xW);
-       const lW = () => {
- ... (2 more removed lines; see GitHub link above)
+       let PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const AC = cC.Zero();
+       return kC(CC, DC, lC, oC, AC, aC, PC), AC
+     }
+ 
+     function kC(CC, DC, lC, oC, PC, AC) {
+       let KC = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
+         LC = arguments.length > 7 && void 0 !== arguments[7] && arguments[7];
+       const vC = CC.eQ();
+       if (!AC && !(AC = CC.activeCamera) && !(AC = CC.cameraToUseForPointers)) return CC;
+       const bC = AC.viewport,
+         cC = vC.getRenderHeight(),
+         {
+           x: hC,
+           y: kC,
+           width: QC,
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L34-L71` → after: `L498-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L498-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/284.js#L498-L943) · [Before (L34-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/284.js#L34-L71)

```diff
-       let AW = !1;
-       const bW = WW => {
-           AW || (AW = !0, tW.off("play", jW, xW), tW.off("end", UW, xW), tW.off("loaderror", sW), tW.off("playerror", kW, xW), iW && tW.unload(), wW.onEnd(WW))
-         },
-         jW = () => {
-           wW.onPlay(lW())
-         },
-         UW = () => {
-           bW(!1)
-         },
-         kW = (iW, OW) => {
-           console.error(`Could not play docs sound ${WW}`, OW), bW(!0)
-         },
-         sW = (OW, mW) => {
-           iW || LW.get(WW) !== tW || (LW.delete(WW), tW.unload()), kW(OW, mW)
-         };
- ... (22 more removed lines; see GitHub link above)
+       const lC = CC.rawBoundingInfo;
+       return {
+         rawBoundingInfo: lC,
+         intersectionThreshold: lC ? XC(DC, CC) : 0
+       }
+     }
+ 
+     function EC(CC, DC, lC, oC, aC) {
+       const PC = CC(lC, DC.enableDistantPicking);
+       return PC.intersectsSphere(oC.YKC, aC) && PC.intersectsBox(oC.boundingBox, aC) ? PC : null
+     }
+ 
+     function xC(CC, DC, lC, oC, PC, AC) {
+       let LC = null;
+       const vC = !!(CC.activeCameras && CC.activeCameras.length > 1 && CC.cameraToUseForPointers !== CC.activeCamera),
+         cC = CC.cameraToUseForPointers || CC.activeCamera,
+ ... (430 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L6)

```diff
-   41350: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       default: () => IW
+   43431: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => AC,
+       d: () => bC,
+       g: () => vC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L8-L249` → after: `L10-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L10-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L10-L24) · [Before (L8-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L8-L249)

```diff
-     OW(7436);
-     var mW = OW(62),
-       EW = OW(41359),
-       NW = OW(41604),
-       PW = OW(41715),
-       LW = OW(41760),
-       cW = OW(41782),
-       wW = OW(38369),
-       tW = OW(38235),
-       ZW = OW(41916),
-       xW = OW(41966),
-       lW = (OW(41997), OW(1217)),
-       AW = OW(182),
-       bW = OW(1172),
-       jW = OW(25),
-       UW = OW(3809),
- ... (226 more removed lines; see GitHub link above)
+     var oC, aC = lC(39177),
+       PC = lC(39144);
+     ! function(CC) {
+       CC[CC.CW = 0] = "CW", CC[CC.CCW = 1] = "CCW"
+     }(oC || (oC = {}));
+     class AC {
+       static Interpolate(CC, DC, lC, oC, aC) {
+         if (0 === CC) return 0;
+         const PC = 1 - 3 * oC + 3 * DC,
+           AC = 3 * oC - 6 * DC,
+           KC = 3 * DC;
+         let LC = CC;
+         for (let vC = 0; vC < 5; vC++) {
+           const DC = LC * LC;
+           LC -= (PC * (DC * LC) + AC * DC + KC * LC - CC) * (1 / (3 * PC * DC + 2 * AC * LC + KC)), LC = Math.min(1, Math.max(0, LC))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L251-L255` → after: `L26-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L26-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L26-L97) · [Before (L251-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L251-L255)

```diff
-         return ti.current = iW, iW.engine.runRenderLoop((() => {
-           const WW = iW.camera;
-           WW.fov !== iW.targetFieldOfView && (WW.fov += (iW.targetFieldOfView - WW.fov) * (WW.fov > iW.targetFieldOfView ? .3 : .2), Math.abs(iW.targetFieldOfView - WW.fov) < 5e-4 && (WW.fov = iW.targetFieldOfView), iW.needsRender = !0), iW.needsRender && (iW.rb.render(), iW.need … [truncated]
-         })), () => {
-           ti.current = null, iW.engine.dispose()
+         return 3 * Math.pow(1 - LC, 2) * LC * lC + 3 * (1 - LC) * Math.pow(LC, 2) * aC + Math.pow(LC, 3)
+       }
+     }
+     class KC {
+       constructor(CC) {
+         this._radians = CC, this._radians < 0 && (this._radians += 2 * Math.PI)
+       }
+       degrees() {
+         return 180 * this._radians / Math.PI
+       }
+       radians() {
+         return this._radians
+       }
+       static BetweenTwoPoints(CC, DC) {
+         const lC = DC.subtract(CC),
+           oC = Math.atan2(lC.y, lC.x);
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L257-L280` → after: `L99-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L99-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L99-L110) · [Before (L257-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L257-L280)

```diff
-       }), []), (0, mW.useEffect)((() => {
-         const WW = wi.current;
-         if (!WW) return;
-         const iW = () => {
-             ki.current = !1, bi(document.pointerLockElement === WW)
-           },
-           OW = () => {
-             ki.current && (ki.current = !1, Ui(!1))
-           },
-           mW = iW => {
-             const OW = !Ci.current.canLock && document.activeElement === WW && 0 !== (1 & iW.buttons);
-             if (document.pointerLockElement !== WW && !OW) return;
-             const mW = Ci.current.mouseSensitivity * JW;
-             Hi((WW => function(WW, iW, OW) {
-               const mW = 2 * Math.PI;
-               return {
- ... (8 more removed lines; see GitHub link above)
+         return this
+       }
+       addQuadraticCurveTo(CC, DC, lC, oC) {
+         let aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 36;
+         if (this.closed) return this;
+         const PC = (CC, DC, lC, oC) => (1 - CC) * (1 - CC) * DC + 2 * CC * (1 - CC) * lC + CC * CC * oC,
+           AC = this._points[this._points.length - 1];
+         for (let KC = 0; KC <= aC; KC++) {
+           const LC = KC / aC,
+             vC = PC(LC, AC.x, CC, lC),
+             bC = PC(LC, AC.y, DC, oC);
+           this.addLineTo(vC, bC)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L282-L326` → after: `L112-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L112-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L112-L142) · [Before (L282-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L282-L326)

```diff
-       }), []), (0, mW.useEffect)((() => {
-         const WW = ti.current;
-         null !== WW && 0 !== Zi.width && 0 !== Zi.height && (WW.engine.resize(), WW.needsRender = !0)
-       }), [Zi.width, Zi.height]), (0, mW.useEffect)((() => {
-         const WW = ti.current;
-         null !== WW && (WW.targetFieldOfView = vi * (Si ? TW : 1))
-       }), [vi, Si]), (0, mW.useEffect)((() => {
-         const WW = ti.current;
-         null !== WW && function(WW, iW, OW, mW) {
-           const EW = [],
-             NW = [],
-             PW = [],
-             LW = [];
-           for (let cW = 0; cW < iW.count; cW++) {
-             const WW = iW.values[cW],
-               wW = (0, MW.z)(WW, OW, mW);
- ... (29 more removed lines; see GitHub link above)
+         return this
+       }
+       addBezierCurveTo(CC, DC, lC, oC, aC, PC) {
+         let AC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 36;
+         if (this.closed) return this;
+         const KC = (CC, DC, lC, oC, aC) => (1 - CC) * (1 - CC) * (1 - CC) * DC + 3 * CC * (1 - CC) * (1 - CC) * lC + 3 * CC * CC * (1 - CC) * oC + CC * CC * CC * aC,
+           LC = this._points[this._points.length - 1];
+         for (let vC = 0; vC <= AC; vC++) {
+           const bC = vC / AC,
+             cC = KC(bC, LC.x, CC, lC, aC),
+             hC = KC(bC, LC.y, DC, oC, PC);
+           this.addLineTo(cC, hC)
+         }
+         return this
+       }
+       isPointInside(CC) {
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L576-L590` → after: `L150-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L150-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L150-L158) · [Before (L576-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L576-L590)

```diff
-       })), jW = -EW[1], UW = [];
-       for (const wW of bW) UW.push([new tW.fA(lW[0], jW, wW), new tW.fA(lW[lW.length - 1], jW, wW)]);
-       for (const wW of lW) UW.push([new tW.fA(wW, jW, bW[0]), new tW.fA(wW, jW, bW[bW.length - 1])]);
-       const kW = (0, xW.e)("Heatmap3DChunkGrid", {
-         lines: UW
-       }, WW.rb);
-       kW.color = new wW.Color3(.45, .6, .78), kW.Fb = !1, kW.isVisible = ZW, WW.chunkGrid = kW, WW.chunkGridCentre = LW, WW.needsRender = !0
-     }
- 
-     function zW(WW, iW, OW, mW) {
-       WW.kWW("matrix", function(WW, iW) {
-         const OW = new Float32Array(16 * iW);
-         for (let mW = 0; mW < iW; mW++) {
-           const iW = 16 * mW;
-           OW[iW] = 1, OW[iW + 5] = 1, OW[iW + 10] = 1, OW[iW + 12] = WW[3 * mW], OW[iW + 13] = WW[3 * mW + 1], OW[iW + 14] = WW[3 * mW + 2], OW[iW + 15] = 1
+       }
+       close() {
+         return this.closed = !0, this
+       }
+       length() {
+         let CC = this._length;
+         if (this.closed) {
+           const DC = this._points[this._points.length - 1];
+           CC += this._points[0].subtract(DC).length()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L593-L652` → after: `L161-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L161-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L161-L183) · [Before (L593-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L593-L652)

```diff
-       }(iW, mW), 16, !0), WW.kWW("color", OW, 4, !0), WW.isVisible = mW > 0
-     }
- 
-     function FW(WW) {
-       const {
-         camera: iW,
-         translucent: OW
-       } = WW, mW = [iW.position.x, iW.position.y, iW.position.z], EW = WW.translucentSortedFrom;
-       if (null !== EW && Math.hypot(mW[0] - EW[0], mW[1] - EW[1], mW[2] - EW[2]) < dW) return;
-       WW.translucentSortedFrom = mW;
-       const NW = new Float64Array(OW.count),
-         PW = new Uint32Array(OW.count);
-       for (let wW = 0; wW < OW.count; wW++) {
-         const WW = OW.Zj[3 * wW] - mW[0],
-           iW = OW.Zj[3 * wW + 1] - mW[1],
-           EW = OW.Zj[3 * wW + 2] - mW[2];
- ... (44 more removed lines; see GitHub link above)
+       }
+       area() {
+         const CC = this._points.length;
+         let DC = 0;
+         for (let lC = CC - 1, oC = 0; oC < CC; lC = oC++) DC += this._points[lC].x * this._points[oC].y - this._points[oC].x * this._points[lC].y;
+         return .5 * DC
+       }
+       getPoints() {
+         return this._points
+       }
+       getPointAtLengthPosition(CC) {
+         if (CC < 0 || CC > 1) return PC.i.Zero();
+         const DC = CC * this.length();
+         let lC = 0;
+         for (let oC = 0; oC < this._points.length; oC++) {
+           const CC = (oC + 1) % this._points.length,
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L654-L657` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L185-L187) · [Before (L654-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L654-L657)

```diff
-       return {
-         position: Pi([WW.min[0] + EW[0] / 2, WW.min[1] + EW[1] / 2, WW.min[2] + EW[2] / 2], Li(NW, -tW * fW)),
-         heading: mW.heading,
-         pitch: mW.pitch
+           lC = KC
+         }
+         return PC.i.Zero()
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L659-L669` → after: `L189-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L189-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L189-L190) · [Before (L659-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L659-L669)

```diff
-     }
- 
-     function mi(WW, iW, OW) {
-       const mW = Ni(WW),
-         EW = Ni(OW),
-         NW = Pi(WW.position, Li(iW, -1)),
-         PW = [0, 1, 2].reduce(((WW, iW) => Pi(WW, Li(EW[iW], ci(NW, mW[iW])))), [0, 0, 0]);
-       return {
-         position: Pi(iW, PW),
-         heading: OW.heading,
-         pitch: OW.pitch
+       static StartingAt(CC, DC) {
+         return new vC(CC, DC)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L672-L688` → after: `L193-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L193-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L193-L293) · [Before (L672-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L672-L688)

```diff
- 
-     function Ei(WW) {
-       return Li(Pi(WW.min, WW.max), .5)
-     }
- 
-     function Ni(WW) {
-       const iW = Wi(WW),
-         OW = ii(WW.heading);
-       return [iW, OW, wi(iW, OW)]
-     }
- 
-     function Pi(WW, iW) {
-       return [WW[0] + iW[0], WW[1] + iW[1], WW[2] + iW[2]]
-     }
- 
-     function Li(WW, iW) {
- ... (1 more removed lines; see GitHub link above)
+     class bC {
+       static CreateQuadraticBezier(CC, DC, lC, oC) {
+         oC = oC > 2 ? oC : 3;
+         const aC = [],
+           AC = (CC, DC, lC, oC) => (1 - CC) * (1 - CC) * DC + 2 * CC * (1 - CC) * lC + CC * CC * oC;
+         for (let KC = 0; KC <= oC; KC++) aC.push(new PC.k(AC(KC / oC, CC.x, DC.x, lC.x), AC(KC / oC, CC.y, DC.y, lC.y), AC(KC / oC, CC.z, DC.z, lC.z)));
+         return new bC(aC)
+       }
+       static CreateCubicBezier(CC, DC, lC, oC, aC) {
+         aC = aC > 3 ? aC : 4;
+         const AC = [],
+           KC = (CC, DC, lC, oC, aC) => (1 - CC) * (1 - CC) * (1 - CC) * DC + 3 * CC * (1 - CC) * (1 - CC) * lC + 3 * CC * CC * (1 - CC) * oC + CC * CC * CC * aC;
+         for (let LC = 0; LC <= aC; LC++) AC.push(new PC.k(KC(LC / aC, CC.x, DC.x, lC.x, oC.x), KC(LC / aC, CC.y, DC.y, lC.y, oC.y), KC(LC / aC, CC.z, DC.z, lC.z, oC.z)));
+         return new bC(AC)
+       }
+       static CreateHermiteSpline(CC, DC, lC, oC, aC) {
+ ... (85 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L690-L692` → after: `L295-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L295-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L295-L336) · [Before (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L690-L692)

```diff
- 
-     function ci(WW, iW) {
-       return WW[0] * iW[0] + WW[1] * iW[1] + WW[2] * iW[2]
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
+           const DC = [];
+           do {
+             const lC = Object.getOwnPropertyNames(CC);
+ ... (26 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L694-L696` → after: `L338-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L338-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/285.js#L338-L394) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/285.js#L694-L696)

```diff
- 
-     function wi(WW, iW) {
-       return [WW[1] * iW[2] - WW[2] * iW[1], WW[2] * iW[0] - WW[0] * iW[2], WW[0] * iW[1] - WW[1] * iW[0]]
+   },
+   40814: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => oC
+     });
+     class oC {
+       static _CheckLimit(CC, DC) {
+         let lC = oC._LogLimitOutputs[CC];
+         return lC ? lC.current++ : (lC = {
+           limit: DC,
+           current: 1
+         }, oC._LogLimitOutputs[CC] = lC), lC.current <= lC.limit
+       }
+       static _GenerateLimitMessage(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+         const lC = oC._LogLimitOutputs[CC];
+ ... (41 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (73 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4-L614` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L17) · [Before (L4-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L4-L614)

```diff
-   41723: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => jW,
-       h: () => sW
-     });
-     var mW = OW(41516),
-       EW = OW(41519),
-       NW = OW(41628),
-       PW = OW(38276),
-       LW = OW(38241),
-       cW = OW(41732),
-       wW = OW(39911),
-       tW = OW(38299),
-       ZW = OW(41415),
-       xW = OW(39271),
-       lW = OW(38937),
- ... (595 more removed lines; see GitHub link above)
+   40933: (CC, DC, lC) => {
+     var oC = {
+       "./cape_cow_cream.png": 29479,
+       "./cape_cow_normal.png": 29481,
+       "./cape_creator_level1.png": 29487,
+       "./cape_creator_level2.png": 29491,
+       "./cape_creator_level3.png": 29500,
+       "./cape_none.png": 29508,
+       "./cape_pig.png": 29514,
+       "./cape_sheep.png": 29522,
+       "./cape_super.png": 29531,
+       "./cape_super_inverted.png": 29540,
+       "./cape_youtuber.png": 29549
+     };
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L616-L632` → after: `L19-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L19-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L19-L27) · [Before (L616-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L616-L632)

```diff
-     function UW(WW, iW) {
-       const OW = WW.type,
-         mW = jW.GetConstructorFromName(OW, WW.name, iW, WW.interaxial_distance, WW.isStereoscopicSideBySide),
-         EW = bW.d.Parse(mW, WW, iW);
-       if (void 0 !== WW.parentId && (EW._waitingParentId = WW.parentId), void 0 !== WW.parentInstanceIndex && (EW._waitingParentInstanceIndex = WW.parentInstanceIndex), EW.inputs && (EW.inputs.parse(WW), EW._setupInputs()), WW.upVector && (EW.upVector = LW.q.FromArray(WW.upVector … [truncated]
-         const iW = WW.interaxial_distance ? {
-           interaxialDistance: WW.interaxial_distance
-         } : {};
-         EW.setCameraRigMode(WW.cameraRigMode, iW)
-       }
-       if (WW.animations) {
-         for (let iW = 0; iW < WW.animations.length; iW++) {
-           const OW = WW.animations[iW],
-             mW = (0, tW.d)("BABYLON.Animation");
-           mW && EW.animations.push(mW.Parse(OW))
-         }
- ... (1 more removed lines; see GitHub link above)
+     function aC(CC) {
+       var DC = PC(CC);
+       return lC(DC)
+     }
+ 
+     function PC(CC) {
+       if (!lC.o(oC, CC)) {
+         var DC = new Error("Cannot find module '" + CC + "'");
+         throw DC.code = "MODULE_NOT_FOUND", DC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L634` → after: `L29-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L29-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L29-L37) · [Before (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L634)

```diff
-       return WW.autoAnimate && iW.beginAnimation(EW, WW.autoAnimateFrom, WW.autoAnimateTo, WW.autoAnimateLoop, WW.autoAnimateSpeed || 1), void 0 !== WW.isEnabled && EW.WK(WW.isEnabled), EW
+       return oC[CC]
+     }
+     aC.keys = function() {
+       return Object.keys(oC)
+     }, aC.resolve = PC, CC.exports = aC, aC.id = 40933
+   },
+   41257: (CC, DC, lC) => {
+     function oC(CC) {
+       return void 0 === CC ? void 0 : [CC[0], CC[1], CC[2]]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L638-L639` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L40-L60) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L638-L639)

```diff
-     function sW() {
-       kW || (kW = !0, jW.Parse = UW)
+     function aC(CC) {
+       const DC = CC.particles;
+       return {
+         opts: {
+           texture: DC.texture,
+           mc: DC.mc,
+           minLifeTime: DC.minLifeTime,
+           maxLifeTime: DC.maxLifeTime,
+           minSize: DC.minSize,
+           maxSize: DC.maxSize,
+           minEmitPower: DC.minEmitPower,
+           maxEmitPower: DC.maxEmitPower,
+           emitRate: DC.emitRate,
+           gravity: oC(DC.gravity),
+           dir1: oC(DC.dir1),
+           dir2: oC(DC.dir2),
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L642` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L66) · [Before (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L642)

```diff
-   41743: (WW, iW, OW) => {
+   41239: (CC, DC, lC) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L644` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L68-L71) · [Before (L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L644)

```diff
-       e: () => EW
+       d: () => PC,
+       e: () => vC,
+       i: () => LC,
+       l: () => AC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L646-L695` → after: `L73-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L73-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L73-L87) · [Before (L646-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L646-L695)

```diff
-     var mW = OW(38241);
-     class EW {
-       constructor(WW, iW, OW) {
-         this._cameraPosition = iW, this._behavior = OW, this.activeInput = !1, this.speed = 1, this.xG = 1, this.panSpeed = 1, this.rotationXSpeed = 1, this.rotationYSpeed = 1, this._zoomSpeedMultiplier = 1, this._panSpeedMultiplier = 1, this.zoomInertia = .9, this.panInertia = . … [truncated]
-       }
-       computeCurrentFrameDeltas() {
-         const WW = this._scene.VA().getDeltaTime(),
-           iW = this._getEffectiveDeltaMs(WW);
-         if (0 === this._zoomVelocity && 0 === this.zoomAccumulatedPixels && 0 === this._panVelocity.x && 0 === this._panVelocity.y && 0 === this._panVelocity.z && 0 === this.panAccumulatedPixels.x && 0 === this.panAccumulatedPixels.y && 0 === this.panAccumulatedPixels.z && 0 ===  … [truncated]
-         this.panDeltaCurrentFrame.Z5(0), this.rotationDeltaCurrentFrame.Z5(0), this.zoomDeltaCurrentFrame = 0;
-         (this.panAccumulatedPixels.lengthSquared() > 0 || this.rotationAccumulatedPixels.lengthSquared() > 0 || 0 !== this.zoomAccumulatedPixels) && this._behavior?.isInterpolating && this._behavior.stopAllAnimations(), this._panVelocity.yWW(this._calculateCurrentVelocity(this._p … [truncated]
-       }
-       resetRotationVelocity() {
-         this._rotationVelocity.Z5(0), this.rotationAccumulatedPixels.Z5(0)
-       }
-       resetPanVelocity() {
- ... (34 more removed lines; see GitHub link above)
+     var oC = lC(235);
+     const aC = JSON.parse('{"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2" … [truncated]
+       PC = "PetRoot";
+     let AC = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       KC = aC;
+     new Map, new Map;
+ 
+     function LC(CC) {
+       var DC;
+       return null !== (DC = (0, oC.d)(AC, CC)) && void 0 !== DC ? DC : null
+     }
+ 
+     function vC(CC) {
+       var DC;
+       return null !== (DC = (0, oC.d)(KC, CC)) && void 0 !== DC ? DC : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L698` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L90) · [Before (L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L698)

```diff
-   41747: (WW, iW, OW) => {
+   41262: (CC, DC, lC) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L700` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L92-L94) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L700)

```diff
-       d: () => mW
+       d: () => oC,
+       h: () => aC,
+       i: () => PC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L703-L796` → after: `L97-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L97-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L97-L133) · [Before (L703-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L703-L796)

```diff
-       constructor(WW, iW) {
-         this.inputMap = [], this.handlers = WW, this._createDefaultEntries = iW, this.resetInputMap()
-       }
-       resolveInteraction(WW, iW) {
-         for (const OW of this.inputMap)
-           if (OW.source === WW && this._entryMatches(OW, iW)) return OW;
-         return null
-       }
-       resetInputMap() {
-         this.inputMap = this._createDefaultEntries?.() ?? []
-       }
-       getEntry(WW, iW, OW) {
-         const mW = this.inputMap;
-         for (let EW = 0; EW < mW.length; EW++) {
-           const NW = mW[EW];
-           if (NW.source === WW && NW.interaction === iW && this._entryConditionsMatch(NW, OW)) return NW
- ... (78 more removed lines; see GitHub link above)
+       constructor() {
+         this.pose = {
+           pos: [0, 0, 0],
+           yaw: 0,
+           mode: "flying",
+           seated: !1,
+           clip: void 0
+         }, this.Zy = [0, 0, 0], this.lastFeet = [0, 0, 0], this.target = [0, 0, 0], this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0
+       }
+       step(CC) {
+         var DC;
+         const {
+           feet: lC,
+           heading: oC,
+           tuning: AC
+         } = CC, KC = Math.min(Math.max(CC.dt, 0), .1), {
+ ... (21 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L799-L835` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L139-L140) · [Before (L799-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L799-L835)

```diff
-       _entrySpecificity(WW) {
-         let iW = 0;
-         return "button" in WW && void 0 !== WW.button && iW++, "key" in WW && void 0 !== WW.key && iW++, "touchCount" in WW && void 0 !== WW.touchCount && iW++, "modifiers" in WW && WW.modifiers && iW++, iW
-       }
-       _matchModifiers(WW, iW) {
-         return !WW || (void 0 === WW.ctrl || WW.ctrl === (iW?.ctrl ?? !1)) && ((void 0 === WW.shift || WW.shift === (iW?.shift ?? !1)) && (void 0 === WW.alt || WW.alt === (iW?.alt ?? !1)))
-       }
-       _entryModifiersMatch(WW, iW) {
-         if (!iW) return !WW;
-         return void 0 !== iW.ctrl || void 0 !== iW.shift || void 0 !== iW.alt ? (void 0 === iW.ctrl || WW?.ctrl === iW.ctrl) && ((void 0 === iW.shift || WW?.shift === iW.shift) && (void 0 === iW.alt || WW?.alt === iW.alt)) : !WW || void 0 === WW.ctrl && void 0 === WW.shift && voi … [truncated]
-       }
-     }
-   },
-   41719: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => UW,
- ... (21 more removed lines; see GitHub link above)
+       reset() {
+         this.started = !1, this.speed = 0, this.stillS = 0, this.perchLocked = !1, this.sinceTakeOffS = 1 / 0, this.pose.mode = "flying", this.pose.seated = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L837-L853` → after: `L142-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L142-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L142-L143) · [Before (L837-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L837-L853)

```diff
-       _createDefaultInputMap() {
-         return [{
-           source: "pointer",
-           interaction: "rotate"
-         }, {
-           source: "keyboard",
-           interaction: "translate"
-         }, {
-           source: "keyboard",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "rotate"
-         }, {
-           source: "touch",
-           interaction: "translate"
- ... (1 more removed lines; see GitHub link above)
+       yP(CC) {
+         return "perched" === CC ? this.perchLocked ? "perch" : "land" : this.sinceTakeOffS < .4 ? "takeOff" : "fly"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1070-L1071` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L147-L148) · [Before (L1070-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1070-L1071)

```diff
-     function UW() {
-       jW || (jW = !0, wW.d.AddNodeConstructor("TargetCamera", ((WW, iW) => () => new bW(WW, PW.q.Zero(), iW))))
+     function aC(CC, DC) {
+       return CC.bobAmplitude * Math.sin(2 * Math.PI * CC.bobHz * DC)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1081-L1096` → after: `L151-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L151-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L151-L153) · [Before (L1081-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1081-L1096)

```diff
-     function NW() {
-       EW || (EW = !0, mW.b.prototype.getInputElement = function() {
-         return this._renderingCanvas
-       }, mW.b.prototype.getRenderingCanvasClientRect = function() {
-         return this._renderingCanvas ? this._renderingCanvas.getBoundingClientRect() : null
-       }, mW.b.prototype.getInputElementClientRect = function() {
-         return this._renderingCanvas ? this.getInputElement().getBoundingClientRect() : null
-       }, mW.b.prototype.getAspectRatio = function(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const OW = WW.viewport;
-         return this.getRenderWidth(iW) * OW.width / (this.getRenderHeight(iW) * OW.height)
-       }, mW.b.prototype.getScreenAspectRatio = function() {
-         return this.getRenderWidth(!0) / this.getRenderHeight(!0)
-       }, mW.b.prototype._verifyPointerLock = function() {
-         this._onPointerLockChange?.()
-       })
+     function PC(CC, DC, lC, oC, aC) {
+       const [PC, AC, KC] = lC;
+       CC[0] = DC[0] + PC * aC + KC * oC, CC[1] = DC[1] + AC, CC[2] = DC[2] - PC * oC + KC * aC
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1099-L1116` → after: `L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L156) · [Before (L1099-L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1099-L1116)

```diff
-   41556: (WW, iW, OW) => {
-     var mW = OW(41423),
-       EW = OW(41558);
-     let NW = !1;
-     NW || (NW = !0, (0, EW.z)(), mW.b.prototype._loadFileAsync = async function(WW, iW, OW) {
-       return await new Promise(((mW, EW) => {
-         this._loadFile(WW, (WW => {
-           mW(WW)
-         }), void 0, iW, OW, ((WW, iW) => {
-           EW(iW)
-         }))
-       }))
-     })
-   },
-   41553: (WW, iW, OW) => {
-     (0, OW(41477).d)()
- ... (2 more removed lines; see GitHub link above)
+   41241: (CC, DC, lC) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1118` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L158) · [Before (L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1118)

```diff
-       d: () => NW
+       e: () => PC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1120-L1121` → after: `L160-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L160-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L160-L161) · [Before (L1120-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1120-L1121)

```diff
-     var mW = OW(41423);
-     let EW = !1;
+     var oC = lC(39136),
+       aC = lC(39960);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1123-L1144` → after: `L163-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L163-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L163-L168) · [Before (L1123-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1123-L1144)

```diff
-     function NW() {
-       EW || (EW = !0, mW.b.prototype.getRenderPassNames = function() {
-         return this._renderPassNames
-       }, mW.b.prototype.getCurrentRenderPassName = function() {
-         return this._renderPassNames[this.currentRenderPassId]
-       }, mW.b.prototype.createRenderPassId = function(WW) {
-         const iW = ++mW.b._RenderPassIdCounter;
-         return this._renderPassNames[iW] = WW ?? "NONAME", iW
-       }, mW.b.prototype.releaseRenderPassId = function(WW) {
-         this._renderPassNames[WW] = void 0;
-         for (let iW = 0; iW < this.scenes.length; ++iW) {
-           const OW = this.scenes[iW];
-           for (let iW = 0; iW < OW.meshes.length; ++iW) {
-             const mW = OW.meshes[iW];
-             if (mW._releaseRenderPassId(WW), mW.hY)
-               for (let iW = 0; iW < mW.hY.length; ++iW) {
- ... (6 more removed lines; see GitHub link above)
+     function PC(CC, DC) {
+       var lC;
+       CC.blendMode = DC.blendMode, CC.minLifeTime = DC.minLifeTime, CC.maxLifeTime = DC.maxLifeTime, CC.minSize = DC.minSize, CC.maxSize = DC.maxSize, CC.minEmitPower = DC.minEmitPower, CC.maxEmitPower = DC.maxEmitPower;
+       const PC = null !== (lC = DC.gravity) && void 0 !== lC ? lC : [0, 0, 0];
+       CC.gravity = new oC.tQ(PC[0], PC[1], PC[2]);
+       for (const oC of DC.colorGradients) CC.addColorGradient(oC.timeFraction, (0, aC.j)(oC.minColor), oC.maxColor ? (0, aC.j)(oC.maxColor) : void 0)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1147-L1153` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L171) · [Before (L1147-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1147-L1153)

```diff
-   41589: (WW, iW, OW) => {
-     var mW = OW(41595),
-       EW = OW(41423);
-     let NW = !1;
-     NW || (NW = !0, EW.b.GetCompatibleTextureLoader = mW.e)
-   },
-   41481: (WW, iW, OW) => {
+   40869: (CC, DC, lC) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1155` → after: `L173-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L173-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L173-L178) · [Before (L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1155)

```diff
-       d: () => NW
+       e: () => EC,
+       f: () => wC,
+       h: () => nC,
+       l: () => jC,
+       p: () => SC,
+       t: () => RC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1157-L1158` → after: `L180-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L180-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L180-L198) · [Before (L1157-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1157-L1158)

```diff
-     var mW = OW(41384);
-     let EW = !1;
+     var oC = lC(368),
+       aC = lC(40886),
+       PC = lC(4060),
+       AC = lC(4069),
+       KC = lC(40877),
+       LC = lC(40882),
+       vC = lC(22),
+       bC = lC(137),
+       cC = lC(4159),
+       hC = lC(125),
+       kC = lC(152),
+       QC = lC(46),
+       rC = lC(346),
+       yC = lC(5096),
+       iC = lC(143);
+     const XC = {
+ ... (3 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1160-L1173` → after: `L200-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L200-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L200-L203) · [Before (L1160-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1160-L1173)

```diff
-     function NW() {
-       EW || (EW = !0, mW.ThinEngine.prototype.setAlphaMode = function(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-           OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-         if (this._alphaMode[OW] === WW) {
-           if (!iW) {
-             const iW = 0 === WW;
-             this.depthCullingState.depthMask !== iW && (this.depthCullingState.depthMask = iW)
-           }
-           return
-         }
-         const mW = 0 === WW;
-         this._alphaState.setAlphaBlend(!mW, OW), this._alphaState.setAlphaMode(WW, OW), iW || (this.depthCullingState.depthMask = mW), this._alphaMode[OW] = WW
-       })
+     function RC(CC) {
+       var DC;
+       const lC = null !== (DC = bC.currentUrl.getSearchParam(CC)) && void 0 !== DC ? DC : QC.i.getItem(CC);
+       return null === lC || void 0 === lC || "" === lC ? null : "0" !== lC && "false" !== lC && !1 !== lC && 0 !== lC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1175-L1283` → after: `L205-L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L205-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L205-L254) · [Before (L1175-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1175-L1283)

```diff
-   },
-   41491: (WW, iW, OW) => {
-     var mW = OW(41371),
-       EW = OW(39911),
-       NW = OW(41384),
-       PW = OW(41500),
-       LW = OW(41467);
-     class cW extends PW.b {
-       setDepthStencilTexture(WW) {
-         let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (super.setDepthStencilTexture(WW, iW), !WW) return;
-         const OW = this._engine,
-           mW = this._context,
-           EW = WW._hardwareTexture;
-         if (EW && WW._autoMSAAManagement && this._MSAAFramebuffer) {
-           const iW = OW._currentFramebuffer;
- ... (93 more removed lines; see GitHub link above)
+     async function EC(CC, DC) {
+       (0, PC.A)(null);
+       const lC = (0, AC.o)((0, AC.l)(DC.useWebGpu, !0));
+       (0, hC.setWebGpuRequested)("lite" === lC.requested && (0, hC.getWebGpuSupported)());
+       const KC = (0, AC.h)(lC.source);
+       null !== KC && console.info(`Renderer: ${lC.requested} from ${KC}`), null !== lC.fallbackReason && console.warn(`Renderer: ${lC.fallbackReason}`);
+       let bC = lC.fallbackReason;
+       if ("webgl2" !== lC.choice) {
+         const KC = await async function(CC, DC, lC, AC) {
+           const KC = await (0, hC.probeWebGpuAdapter)();
+           if ("usable" !== KC) return (0, hC.setWebGpuFallbackReason)(KC), console.info("No usable WebGPU adapter, rendering with WebGL."), "no usable WebGPU adapter";
+           if (lC && !0 !== QC.i.getItem(oC.nc)) {
+             if (!0 === QC.i.getItem(iC.K)) return (0, hC.setWebGpuFallbackReason)("old_intel_driver"), console.info("The WebGPU adapter is an Intel GPU whose driver is too old for Lite (no shader-f16), rendering with WebGL."), iC.d;
+             if (await (0, rC.o)(), (0, rC.h)()) return (0, hC.setWebGpuFallbackReason)("few_wasm_memories"), console.info("This tab fits too few wasm memories for WebGPU, rendering with WebGL."), rC.e
+           }
+           let bC = "load_failed";
+ ... (34 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1420-L1883` → after: `L258-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L258-L259) · [Before (L1420-L1883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1420-L1883)

```diff
-       function OW(WW) {
-         return function(iW, OW, mW, EW) {
-           let NW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-             PW = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0;
-           const LW = WW ? this._gl.TEXTURE_3D : this._gl.TEXTURE_2D_ARRAY,
-             cW = this._getWebGLTextureType(PW),
-             wW = this._getInternalFormat(mW),
-             tW = this._getRGBABufferInternalSizedFormat(PW, mW);
-           this._bindTextureDirectly(LW, iW, !0), this._unpackFlipY(void 0 === EW || !!EW), this._doNotHandleContextLost || (iW._bufferView = OW, iW.format = mW, iW.invertY = EW, iW._compression = NW), iW.width % 4 !== 0 && this._gl.pixelStorei(this._gl.UNPACK_ALIGNMENT, 1), NW && … [truncated]
-         }
-       }
-       wW || (wW = !0, EW.ThinEngine.prototype.updateRawTexture = function(WW, iW, OW, mW) {
-         let EW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-           NW = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : 0,
-           PW = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
-         if (!WW) return;
- ... (448 more removed lines; see GitHub link above)
+     function xC() {
+       return Promise.all([lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(306), lC.e(316), lC.e(305), lC.e(299), lC.e(300), lC.e(284), lC.e(0)]).then((() => lC(54396)))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1885-L1911` → after: `L261-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L261-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L261-L269) · [Before (L1885-L1911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1885-L1911)

```diff
-     class cW {
-       constructor(WW) {
-         this._samples = new Array(WW), this.reset()
-       }
-       add(WW) {
-         let iW;
-         if (this.isSaturated()) {
-           const WW = this._samples[this._pos];
-           iW = WW - this.average, this.average -= iW / (this._sampleCount - 1), this._m2 -= iW * (WW - this.average)
-         } else this._sampleCount++;
-         iW = WW - this.average, this.average += iW / this._sampleCount, this._m2 += iW * (WW - this.average), this.variance = this._m2 / (this._sampleCount - 1), this._samples[this._pos] = WW, this._pos++, this._pos %= this._samples.length
-       }
-       history(WW) {
-         if (WW >= this._sampleCount || WW >= this._samples.length) return 0;
-         const iW = this._wrapPosition(this._pos - 1);
-         return this._samples[this._wrapPosition(iW - WW)]
- ... (11 more removed lines; see GitHub link above)
+     async function nC() {
+       return (await xC()).createSceneParticleSystem
+     }
+     async function wC() {
+       Promise.all([lC.e(296), lC.e(626)]).then((() => lC(54477))).then((CC => {
+         CC.installImageBitmapTextureLoader()
+       })).catch((() => {}));
+       const [CC, DC] = await Promise.all([xC(), Promise.all([lC.e(296), lC.e(297), lC.e(294), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(306), lC.e(316), lC.e(305), lC.e(299), lC.e(300), lC.e(284), lC.e(0)]).then((() => lC(54493))), Promise.all([lC.e(296), lC.e(2 … [truncated]
+       return (0, KC.c)(DC.SkyMaterial), CC.default
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1920-L1977` → after: `L273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L273) · [Before (L1920-L1977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1920-L1977)

```diff
-       const iW = function(WW) {
-         if (!(0, lW.f)() || !document.body) return null;
-         const iW = document.createElement("span");
-         iW.textContent = "Hg", iW.style.font = WW;
-         const OW = document.createElement("div");
-         OW.style.display = "inline-block", OW.style.width = "1px", OW.style.height = "0px", OW.style.verticalAlign = "bottom";
-         const mW = document.createElement("div");
-         let EW, NW;
-         mW.style.whiteSpace = "nowrap", mW.appendChild(iW), mW.appendChild(OW), document.body.appendChild(mW);
-         try {
-           NW = OW.getBoundingClientRect().top - iW.getBoundingClientRect().top, OW.style.verticalAlign = "baseline", EW = OW.getBoundingClientRect().top - iW.getBoundingClientRect().top
-         } finally {
-           document.body.removeChild(mW)
-         }
-         const PW = {
-           ascent: EW,
- ... (42 more removed lines; see GitHub link above)
+       return "lite" === (0, AC.o)((0, AC.l)(CC, !1)).choice && (0, hC.getWebGpuSupported)() && !QC.i.getItem(iC.v)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1981` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L277-L279) · [Before (L1981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1981)

```diff
-       return Number.isFinite(WW.ascent) && Number.isFinite(WW.height) && Number.isFinite(WW.descent) && WW.height > 0
+       uC(CC) || wC().catch((CC => {
+         console.warn("Failed to prefetch noa's Babylon backend.", CC)
+       }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1985-L2277` → after: `L283-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L283-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L283-L287) · [Before (L1985-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L1985-L2277)

```diff
-       if (WW.requestPointerLock) {
-         const iW = WW.requestPointerLock();
-         iW instanceof Promise ? iW.then((() => {
-           WW.focus()
-         })).catch((() => {})) : WW.focus()
-       }
-     }
-     var UW = OW(41469),
-       kW = OW(41420),
-       sW = OW(41475),
-       MW = OW(41477);
-     class KW extends NW.ThinEngine {
-       static get NpmPackage() {
-         return xW.b.NpmPackage
-       }
-       static get Version() {
- ... (277 more removed lines; see GitHub link above)
+       (0, yC.g)((() => {
+         uC(CC) ? (0, PC.i)().load().catch((CC => {
+           console.warn("Failed to prefetch the Lite renderer.", CC)
+         })) : jC(CC)
+       }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2281` → after: `L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L290) · [Before (L2281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2281)

```diff
-   41500: (WW, iW, OW) => {
+   40882: (CC, DC, lC) => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2283` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L292-L293) · [Before (L2283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2283)

```diff
-       b: () => EW
+       b: () => KC,
+       f: () => AC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2285-L2494` → after: `L295-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L295-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L295-L308) · [Before (L2285-L2494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2285-L2494)

```diff
-     var mW = OW(41467);
-     class EW {
-       get depthStencilTexture() {
-         return this._depthStencilTexture
-       }
-       setDepthStencilTexture(WW) {
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._depthStencilTexture && this._depthStencilTexture.dispose(), this._depthStencilTexture = WW, this._generateDepthBuffer = this._generateStencilBuffer = this._depthStencilTextureWithStencil = !1, W … [truncated]
-       }
-       get depthStencilTextureWithStencil() {
-         return this._depthStencilTextureWithStencil
-       }
-       get isCube() {
-         return this._isCube
-       }
-       get isMulti() {
-         return this._isMulti
- ... (194 more removed lines; see GitHub link above)
+     var oC = lC(22),
+       aC = lC(35755),
+       PC = lC(4159);
+ 
+     function AC(CC) {
+       var DC;
+       return null !== (DC = CC.parentElement) && void 0 !== DC ? DC : CC
+     }
+ 
+     function KC(CC, DC) {
+       if (CC.clientWidth <= 0 || CC.clientHeight <= 0 || aC.e.isHeld()) return null;
+       const lC = (0, PC.m)(),
+         [AC, KC] = DC.size(lC);
+       return (0, PC.q)(AC, KC, lC, oC.e.get("clientEscMenuOptions").pixelScale)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2497` → after: `L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L311) · [Before (L2497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2497)

```diff
-   41936: (WW, iW, OW) => {
+   40988: (CC, DC, lC) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2499` → after: `L313-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L313-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L313-L314) · [Before (L2499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2499)

```diff
-       d: () => mW
+       d: () => oC,
+       g: () => aC
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2501-L2525` → after: `L316-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L316-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L316-L320) · [Before (L2501-L2525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2501-L2525)

```diff
-     class mW {
-       static get ForceFullSceneLoadingForIncremental() {
-         return mW._ForceFullSceneLoadingForIncremental
-       }
-       static set ForceFullSceneLoadingForIncremental(WW) {
-         mW._ForceFullSceneLoadingForIncremental = WW
-       }
-       static get ShowLoadingScreen() {
-         return mW._ShowLoadingScreen
-       }
-       static set ShowLoadingScreen(WW) {
-         mW._ShowLoadingScreen = WW
-       }
-       static get loggingLevel() {
-         return mW._LoggingLevel
-       }
- ... (9 more removed lines; see GitHub link above)
+     const oC = 2.2;
+ 
+     function aC(CC) {
+       let DC = 0;
+       return CC > 5 && (DC = .12 * Math.min(CC - 5, 15), CC > 20 && (DC += .01 * (CC - 20))), 1.4 + DC
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2529` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L323) · [Before (L2529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2529)

```diff
-   41595: (WW, iW, OW) => {
+   40980: (CC, DC, lC) => {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2531` → after: `L325-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L325-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L325-L332) · [Before (L2531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2531)

```diff
-       e: () => PW
+       e: () => AC,
+       g: () => KC,
+       j: () => PC,
+       m: () => kC,
+       p: () => LC,
+       q: () => bC,
+       s: () => vC,
+       w: () => hC
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2533-L2534` → after: `L334-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L334-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L334-L342) · [Before (L2533-L2534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2533-L2534)

```diff
-     var mW = OW(39911);
-     const EW = new Map;
+     var oC = lC(39136),
+       aC = lC(39431);
+     const PC = 0,
+       AC = 1,
+       KC = 18;
+ 
+     function LC(CC) {
+       return !1 !== CC && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
+     }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2537-L2539` → after: `L345-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L345-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L345-L397) · [Before (L2537-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2537-L2539)

```diff
-       (function(WW) {
-         return EW.delete(WW)
-       })(WW) && mW.b.Warn(`Extension with the name '${WW}' already exists`), EW.set(WW, iW)
+       return null !== CC && void 0 !== CC ? CC : DC
+     }
+ 
+     function bC(CC, DC, lC) {
+       return DC && !lC ? Math.max(1, CC / KC) : 1
+     }
+     const cC = new WeakMap;
+ 
+     function hC(CC, DC, lC, aC) {
+       const PC = CC.iZ.YlC(lC),
+         AC = PC.offset;
+       AC[0] = AC[1] = AC[2] = 0;
+       const KC = CC.iZ.YlC(DC);
+       if (aC || !KC || !PC.mesh.isEnabled() || !PC.mesh.isVisible) return 1;
+       const LC = CC.iZ.v_(lC).q_,
+         vC = CC.camera.F_(),
+ ... (37 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2543-L2545` → after: `L401-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L401-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L401-L405) · [Before (L2543-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2543-L2545)

```diff
-       "image/ktx" !== iW && "image/ktx2" !== iW || (WW = ".ktx"), EW.has(WW) || (WW.endsWith(".ies") && NW(".ies", (async () => await OW.e(627).then((() => OW(53955))).then((WW => new WW._IESTextureLoader)))), WW.endsWith(".dds") && NW(".dds", (async () => await OW.e(625).then((( … [truncated]
-       const mW = EW.get(WW);
-       return mW ? Promise.resolve(mW(iW)) : null
+       const {
+         mesh: lC,
+         offset: oC
+       } = CC.iZ.YlC(DC), PC = CC.iZ.v_(DC).q_, AC = PC[0] + oC[0], KC = PC[1] + oC[1], LC = PC[2] + oC[2];
+       (0, aC.n)(lC, AC, KC, LC)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2548` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L408) · [Before (L2548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2548)

```diff
-   41957: (WW, iW, OW) => {
+   40924: (CC, DC, lC) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2550-L2551` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L410) · [Before (L2550-L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2550-L2551)

```diff
-       e: () => PW,
-       f: () => wW
+       d: () => hC
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2553-L2580` → after: `L412-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L412-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L412-L447) · [Before (L2553-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2553-L2580)

```diff
-     var mW = OW(41805),
-       EW = OW(41544),
-       NW = OW(38299);
-     class PW extends mW.d {
-       get MWW() {
-         return this._subMaterials
-       }
-       set MWW(WW) {
-         this._subMaterials = WW, this._hookArray(WW)
-       }
-       getChildren() {
-         return this.MWW
-       }
-       constructor(WW, iW) {
-         super(WW, iW, !0), this._waitingSubMaterialsUniqueIds = [], this.bD().addMultiMaterial(this), this.MWW = [], this._storeEffectOnSubMeshes = !0
-       }
- ... (12 more removed lines; see GitHub link above)
+     var oC = lC(39276),
+       aC = lC(39384),
+       PC = lC(39367),
+       AC = lC(39297),
+       KC = lC(39279);
+ 
+     function LC(CC) {
+       return `\n\t\t\t\t${(0,KC.A)(CC,"mat2","rotate",[{name:"ang",type:"float"}],`\
+       n\ t\ t\ t\ t\ t$ {
+         (0, KC.C)(CC, "float", "s", "sin(ang)")
+       }\
+       n\ t\ t\ t\ t\ t$ {
+         (0, KC.C)(CC, "float", "c", "cos(ang)")
+       }\
+       n\ t\ t\ t\ t\ treturn $ {
+         (0, KC.o)(CC, "mat2", "c", "s", "-s", "c")
+ ... (20 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2582-L6502` → after: `L449-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L449-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L449-L460) · [Before (L2582-L6502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L2582-L6502)

```diff
-       }
-       getSubMaterial(WW) {
-         return WW < 0 || WW >= this.MWW.length ? this.bD().defaultMaterial : this.MWW[WW]
-       }
-       getActiveTextures() {
-         return super.getActiveTextures().concat(...this.MWW.map((WW => WW ? WW.getActiveTextures() : [])))
-       }
-       hasTexture(WW) {
-         if (super.hasTexture(WW)) return !0;
-         for (let iW = 0; iW < this.MWW.length; iW++)
-           if (this.MWW[iW]?.hasTexture(WW)) return !0;
-         return !1
-       }
-       getClassName() {
-         return "MultiMaterial"
-       }
- ... (3905 more removed lines; see GitHub link above)
+       },
+       hC = {
+         name: "Cape",
+         className: "CapeMaterialPlugin",
+         priority: 200,
+         defines: (CC, DC) => ({
+           ...(0, oC.d)("CAPE"),
+           BLOXD_CAPE_BONES: `${CC}`,
+           BLOXD_CAPE_MAX_Y: (0, aC.Bb)(DC)
+         }),
+         getUniforms(CC) {
+           return (0, PC.c)(function(CC) {
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6504-L6506` → after: `L462-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L462-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L462-L464) · [Before (L6504-L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6504-L6506)

```diff
-             for (const OW of this.splitBasedOnMaterialID()) LW.push({
-               vertexData: OW,
-               transform: iW
+             for (let lC = 0; lC < CC; lC++) DC.push({
+               name: `skele${lC}`,
+               type: "highp vec3"
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6568-L6634` → after: `L467-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L467-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L467-L479) · [Before (L6568-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6568-L6634)

```diff
-           } {
-             const WW = new Array(LW);
-             for (let mW = 0; mW < OW.length; mW++) WW[mW] = OW[mW];
-             mW && cW(WW, mW, 0, OW.length);
-             let iW = OW.length;
-             for (const [OW, mW] of PW) {
-               for (let mW = 0; mW < OW.length; mW++) WW[iW + mW] = OW[mW];
-               mW && cW(WW, mW, iW, OW.length), iW += OW.length
-             }
-             return WW
-           }
-         }
-         _validate() {
-           if (!this.positions) throw new ZW.j("Positions are required", ZW.g.MeshInvalidPositionsError);
-           const WW = (WW, iW) => {
-               const OW = (0, NW.g)(WW);
- ... (51 more removed lines; see GitHub link above)
+           }(this.skeleLen), "vertex", CC)
+         },
+         bind(CC) {
+           for (let DC = 0; DC < this.skeleLen; DC++) CC.updateVector3(`skele${DC}`, cC.Nb(this.skele, 3 * DC))
+         },
+         uniformsVersion() {
+           return this.bonesVersion
+         },
+         getCustomCode(CC, DC) {
+           return "vertex" !== CC ? null : {
+             CUSTOM_VERTEX_DEFINITIONS: LC(DC),
+             CUSTOM_VERTEX_UPDATE_POSITION: vC(DC, this.skeleLen),
+             CUSTOM_VERTEX_UPDATE_NORMAL: bC(DC)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6650-L6735` → after: `L482-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L482-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L482-L522) · [Before (L6650-L6735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6650-L6735)

```diff
-         static CreateSphere(WW) {
-           throw (0, PW.o)("sphereBuilder")
-         }
-         static CreateCylinder(WW) {
-           throw (0, PW.o)("cylinderBuilder")
-         }
-         static CreateTorus(WW) {
-           throw (0, PW.o)("torusBuilder")
-         }
-         static CreateLineSystem(WW) {
-           throw (0, PW.o)("linesBuilder")
-         }
-         static CreateDashedLines(WW) {
-           throw (0, PW.o)("linesBuilder")
-         }
-         static CreateGround(WW) {
- ... (70 more removed lines; see GitHub link above)
+       };
+     (0, AC.n)(hC)
+   },
+   40823: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => bC,
+       g: () => cC
+     });
+     var oC = lC(39276),
+       aC = lC(39367),
+       PC = lC(39279),
+       AC = lC(39297);
+     const KC = "bloxdTextLodBias",
+       LC = [{
+         name: KC,
+         type: "float"
+ ... (25 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6739-L6749` → after: `L525-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L525-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L525-L651) · [Before (L6739-L6749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6739-L6749)

```diff
-         static _ComputeSides(iW, OW, mW, NW, PW, LW, cW) {
-           const wW = mW.length,
-             tW = NW.length;
-           let ZW, xW;
-           switch (iW = iW || WW.DEFAULTSIDE) {
-             case WW.FRONTSIDE:
-               break;
-             case WW.BACKSIDE:
-               for (ZW = 0; ZW < wW; ZW += 3) {
-                 const WW = mW[ZW];
-                 mW[ZW] = mW[ZW + 2], mW[ZW + 2] = WW
+       };
+     (0, AC.n)(cC)
+   },
+   40877: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => vC,
+       c: () => KC,
+       g: () => LC
+     });
+     var oC = lC(39425),
+       aC = lC(39313);
+     const PC = new Set;
+     let AC = null;
+ 
+     function KC(CC) {
+       AC = CC
+ ... (111 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6751-L6764` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L653) · [Before (L6751-L6764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6751-L6764)

```diff
-               for (xW = 0; xW < tW; xW++) NW[xW] = -NW[xW];
-               break;
-             case WW.DOUBLESIDE: {
-               const WW = OW.length,
-                 iW = WW / 3;
-               for (let mW = 0; mW < WW; mW++) OW[WW + mW] = OW[mW];
-               for (ZW = 0; ZW < wW; ZW += 3) mW[ZW + wW] = mW[ZW + 2] + iW, mW[ZW + 1 + wW] = mW[ZW + 1] + iW, mW[ZW + 2 + wW] = mW[ZW] + iW;
-               for (xW = 0; xW < tW; xW++) NW[tW + xW] = -NW[xW];
-               const lW = PW.length;
-               let AW;
-               for (AW = 0; AW < lW; AW++) PW[AW + lW] = PW[AW];
-               for (LW = LW || new EW.r(0, 0, 1, 1), cW = cW || new EW.r(0, 0, 1, 1), AW = 0, ZW = 0; ZW < lW / 2; ZW++) PW[AW] = LW.x + (LW.z - LW.x) * PW[AW], PW[AW + 1] = LW.y + (LW.w - LW.y) * PW[AW + 1], PW[AW + lW] = cW.x + (cW.z - cW.x) * PW[AW + lW], PW[AW + lW + 1] = cW.y … [truncated]
-               break
-             }
+             }]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6766-L6801` → after: `L655-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L655-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L655-L659) · [Before (L6766-L6801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6766-L6801)

```diff
-         }
-         static Parse(iW) {
-           const OW = new WW,
-             mW = iW.positions;
-           mW && OW.set(mW, NW.k.PositionKind);
-           const EW = iW.normals;
-           EW && OW.set(EW, NW.k.NormalKind);
-           const PW = iW.tangents;
-           PW && OW.set(PW, NW.k.TangentKind);
-           const cW = iW.uvs;
-           cW && OW.set(cW, NW.k.UVKind);
-           const wW = iW.uvs2;
-           wW && OW.set(wW, NW.k.UV2Kind);
-           const tW = iW.uvs3;
-           tW && OW.set(tW, NW.k.UV3Kind);
-           const ZW = iW.uvs4;
- ... (20 more removed lines; see GitHub link above)
+           const oC = (0, BC.u)(CC.action, sC.e.get("isTouchScreen")),
+             aC = (0, BC.q)(CC.action);
+           null === oC && null === aC && console.warn(`No key binding found for action: ${CC.action}`), CC = {
+             str: null !== oC && void 0 !== oC ? oC : (0, BC.n)(aC),
+             style: CC.style
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6805-L6856` → after: `L662-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L662-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L662-L666) · [Before (L6805-L6856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6805-L6856)

```diff
-         static ImportVertexData(iW, OW) {
-           const mW = WW.Parse(iW);
-           OW.setAllVerticesData(mW, iW.updatable)
-         }
-       }, (() => {
-         const EW = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         iW = [wW.j.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], OW = [wW.j.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], AW = [wW.j.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], bW = [wW.j.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], (0, mW.e)(WW, null, iW, {
-           kind: "method",
- ... (36 more removed lines; see GitHub link above)
+         let KC;
+         return KC = "string" !== typeof CC && "str" in CC ? CC : {
+             str: CC
+           }, null !== (lC = KC.style) && void 0 !== lC && lC.fontSize ? KC.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : KC.style ? KC.style.fontSize = `${DC}px` : KC.style = {
+             fontSize: `${DC}px`
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6858-L6874` → after: `L668-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L668-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L668-L686) · [Before (L6858-L6874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6858-L6874)

```diff
-           metadata: EW
-         }, null, jW), EW && Object.defineProperty(WW, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: EW
-         })
-       })(), WW.FRONTSIDE = ((0, mW.g)(WW, jW), 0), WW.BACKSIDE = 1, WW.DOUBLESIDE = 2, WW.DEFAULTSIDE = 0, WW._UniqueIdGenerator = 0, WW
-     })()
-   },
-   41997: (WW, iW, OW) => {
-     var mW = OW(38241),
-       EW = OW(39911),
-       NW = OW(41818),
-       PW = OW(41919),
-       LW = OW(41660);
- ... (1 more removed lines; see GitHub link above)
+           function(CC) {
+             if ("object" !== typeof CC.str || !("translationKey" in CC.str)) return [CC];
+             const DC = aC.e.get().getCurrentLanguageCode(),
+               lC = (0, oC.s)(CC.str.params, wC.e.shown),
+               PC = (0, oC.w)(DC, CC.str.translationKey, lC);
+             if (PC.every((CC => "string" === typeof CC))) return [CC];
+             return PC.map((DC => "string" === typeof DC ? {
+               str: DC,
+               style: CC.style
+             } : {
+               icon: DC.icon,
+               style: {
+                 fontSize: CC.style.fontSize,
+                 opacity: CC.style.opacity
+               }
+             }))
+ ... (3 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6877-L6878` → after: `L689-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L689-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L689-L693) · [Before (L6877-L6878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6877-L6878)

```diff
-       const iW = WW.bakedVertexAnimationManager?.texture?.getInternalTexture()?._bufferView;
-       return iW instanceof Float32Array || iW instanceof Uint16Array
+       const DC = Object.keys(CC).length;
+       return {
+         width: qC.EFFECT_ICON_SIZE * DC,
+         height: DC > 0 ? qC.EFFECT_ICON_SIZE : 0
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6881-L6888` → after: `L696-L697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L696-L697) · [Before (L6881-L6888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6881-L6888)

```diff
-     function tW(WW, iW, OW, mW) {
-       OW.Z5(Number.POSITIVE_INFINITY), mW.Z5(Number.NEGATIVE_INFINITY);
-       for (let EW = 0; EW < 3 * iW; EW += 3) {
-         const iW = WW[EW],
-           NW = WW[EW + 1],
-           PW = WW[EW + 2];
-         iW < OW.x && (OW.x = iW), NW < OW.y && (OW.y = NW), PW < OW.z && (OW.z = PW), iW > mW.x && (mW.x = iW), NW > mW.y && (mW.y = NW), PW > mW.z && (mW.z = PW)
-       }
+     function HC(CC) {
+       return CC && void 0 !== CC.str
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6891-L6892` → after: `L700-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L700-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L700-L701) · [Before (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6891-L6892)

```diff
-     function ZW(WW, iW, OW) {
-       OW && (WW.x -= WW.x * OW.x + OW.y, WW.y -= WW.y * OW.x + OW.y, WW.z -= WW.z * OW.x + OW.y, iW.x += iW.x * OW.x + OW.y, iW.y += iW.y * OW.x + OW.y, iW.z += iW.z * OW.x + OW.y)
+     function WC(CC) {
+       return CC && "object" === typeof CC && "icon" in CC && !("mainRGB" in CC)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6895-L6900` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L704-L705) · [Before (L6895-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6895-L6900)

```diff
-     function xW(WW, iW, OW, EW, NW) {
-       const PW = mW.l.fA[7],
-         LW = mW.l.fA[8];
-       for (let cW = 0; cW < 2; ++cW)
-         for (let wW = 0; wW < 2; ++wW)
-           for (let tW = 0; tW < 2; ++tW) PW.set(cW ? iW.x : WW.x, wW ? iW.y : WW.y, tW ? iW.z : WW.z), mW.q.TransformCoordinatesToRef(PW, OW, LW), EW.minimizeInPlace(LW), NW.maximizeInPlace(LW)
+     function mC(CC) {
+       return CC && "object" === typeof CC && "mainRGB" in CC
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6903-L6905` → after: `L708-L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L708-L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L708-L711) · [Before (L6903-L6905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6903-L6905)

```diff
-     function lW(WW, iW, OW, EW, NW) {
-       const PW = mW.l.fA[7];
-       for (let LW = 0; LW < 3 * iW; LW += 3) mW.q.TransformCoordinatesFromFloatsToRef(WW[LW], WW[LW + 1], WW[LW + 2], OW, PW), EW.minimizeInPlace(PW), NW.maximizeInPlace(PW)
+     function fC(CC) {
+       var DC, lC;
+       const oC = null !== (DC = HC(CC) ? null === (lC = CC.style) || void 0 === lC ? void 0 : lC.fontSize : void 0) && void 0 !== DC ? DC : `${qC.DEFAULT_FONT_SIZE}px`;
+       return tC.text(Number(oC.replace("px", "")))
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6907-L6972` → after: `L713-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L713-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L713-L744) · [Before (L6907-L6972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6907-L6972)

```diff
-     let AW = !1;
-     AW || (AW = !0, PW.e.prototype.thinInstanceAdd = function(WW) {
-       let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       if (!this.bD().VA().getCaps().instancedArrays) return EW.b.Error("Thin Instances are not supported on this device as Instanced Array extension not supported"), -1;
-       this._thinInstanceUpdateBufferSize("matrix", Array.isArray(WW) ? WW.length : 1);
-       const OW = this._thinInstanceDataStorage.instancesCount;
-       if (Array.isArray(WW))
-         for (let mW = 0; mW < WW.length; ++mW) this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, WW[mW], mW === WW.length - 1 && iW);
-       else this.thinInstanceSetMatrixAt(this._thinInstanceDataStorage.instancesCount++, WW, iW);
-       return OW
-     }, PW.e.prototype.thinInstanceAddSelf = function() {
-       let WW = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-       return this.thinInstanceAdd(mW.d.IdentityReadOnly, WW)
-     }, PW.e.prototype.thinInstanceRegisterAttribute = function(WW, iW) {
-       WW === LW.k.ColorKind && (WW = LW.k.ColorInstanceKind), this.removeVerticesData(WW), this._thinInstanceInitializeUserStorage(), this._userThinInstanceBuffersStorage.strides[WW] = iW, this._userThinInstanceBuffersStorage.sizes[WW] = iW * Math.max(32, this._thinInstanceDataSt … [truncated]
-     }, PW.e.prototype.thinInstanceSetMatrixAt = function(WW, iW) {
- ... (50 more removed lines; see GitHub link above)
+ 
+     function GC(CC) {
+       var DC;
+       const lC = null !== (DC = Object.hasOwn(MC.d, CC) ? MC.d[CC] : null) && void 0 !== DC ? DC : (0, AC.d)(CC, (0, AC.l)(CC));
+       return lC || console.warn(`Unknown rank icon "${CC}" \u2014 not in the bundled Font Awesome subset.`), lC
+     }
+ 
+     function gC(CC) {
+       return mC(CC) ? "" : zC(CC)
+     }
+ 
+     function zC(CC) {
+       if (!HC(CC)) return "";
+       if ("string" === typeof CC.str) return CC.str;
+       if ("translationKey" in CC.str) {
+         const DC = aC.e.get().getCurrentLanguageCode(),
+ ... (16 more added lines; see GitHub link above)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6974-L7027` → after: `L746-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L746-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L746-L756) · [Before (L6974-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L6974-L7027)

```diff
-       return this._thinInstanceDataStorage.worldMatrices
-     }, PW.e.prototype.thinInstanceRefreshBoundingInfo = function() {
-       let WW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-         iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-         OW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         EW = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (!this._thinInstanceDataStorage.matrixData || !this._thinInstanceDataStorage.matrixBuffer) return;
-       const PW = this._thinInstanceDataStorage.boundingVectors;
-       if (WW || !this.rawBoundingInfo) {
-         if (PW.length = 0, EW && function(WW, iW, OW) {
-             const EW = WW._userThinInstanceBuffersStorage,
-               PW = EW?.data[cW],
-               AW = EW?.strides[cW];
-             if (!PW || !AW || AW < 4 || !wW(WW)) return !1;
-             const bW = WW._thinInstanceDataStorage.matrixData;
-             if (!bW) return !1;
- ... (38 more removed lines; see GitHub link above)
+       const oC = lC + qC.VERTICAL_PADDING,
+         aC = [];
+       let PC = 0;
+       PC += CD(void 0, CC[0]);
+       for (let AC = 0; AC < CC.length; AC++) {
+         const lC = CC[AC],
+           oC = {
+             x: PC,
+             width: 0
+           };
+         PC += NC(lC, DC), PC += CD(lC, CC[AC + 1]), oC.width = PC - oC.x, aC.push(oC)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7029-L7036` → after: `L758-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L758-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L758-L761) · [Before (L7029-L7036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7029-L7036)

```diff
-       const AW = this.KV(),
-         bW = this._thinInstanceDataStorage.matrixData;
-       if (0 === PW.length)
-         for (let mW = 0; mW < AW.boundingBox.vectors.length; ++mW) PW.push(AW.boundingBox.vectors[mW].clone());
-       mW.l.fA[0].Z5(Number.POSITIVE_INFINITY), mW.l.fA[1].Z5(Number.NEGATIVE_INFINITY);
-       for (let NW = 0; NW < this._thinInstanceDataStorage.instancesCount; ++NW) {
-         mW.d.FromArrayToRef(bW, 16 * NW, mW.l.Matrix[0]);
-         for (let WW = 0; WW < PW.length; ++WW) mW.q.TransformCoordinatesToRef(PW[WW], mW.l.Matrix[0], mW.l.fA[2]), mW.l.fA[0].minimizeInPlace(mW.l.fA[2]), mW.l.fA[1].maximizeInPlace(mW.l.fA[2])
+       return {
+         width: PC,
+         height: oC,
+         sizeCache: aC
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7038-L7058` → after: `L763-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L763-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L763-L801) · [Before (L7038-L7058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7038-L7058)

```diff
-       AW.reConstruct(mW.l.fA[0], mW.l.fA[1]), this._updateBoundingInfo()
-     }, PW.e.prototype._thinInstanceRecreateBuffer = function(WW) {
-       let iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-       "matrix" === WW ? (this._thinInstanceDataStorage.matrixBuffer?.dispose(), this._thinInstanceDataStorage.matrixBuffer = this._thinInstanceCreateMatrixBuffer("world", this._thinInstanceDataStorage.matrixData, iW)) : "previousMatrix" === WW ? this._scene.needsPreviousWorldMatr … [truncated]
-     }, PW.e.prototype._thinInstanceUpdateBufferSize = function(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-       WW === LW.k.ColorKind && (WW = LW.k.ColorInstanceKind);
-       const OW = "matrix" === WW;
-       if (!OW && (!this._userThinInstanceBuffersStorage || !this._userThinInstanceBuffersStorage.strides[WW])) return;
-       const mW = OW ? 16 : this._userThinInstanceBuffersStorage.strides[WW],
-         EW = OW ? this._thinInstanceDataStorage.matrixBufferSize : this._userThinInstanceBuffersStorage.sizes[WW];
-       let NW = OW ? this._thinInstanceDataStorage.matrixData : this._userThinInstanceBuffersStorage.data[WW];
-       const PW = (this._thinInstanceDataStorage.instancesCount + iW) * mW;
-       let cW = EW;
-       for (; cW < PW;) cW *= 2;
-       if (!NW || EW != cW) {
- ... (5 more removed lines; see GitHub link above)
+     }
+ 
+     function NC(CC, DC) {
+       if (WC(CC)) return vD(CC);
+       if (mC(CC)) return function(CC) {
+         const DC = GC(CC);
+         if (!DC) return FC;
+         const [lC, oC] = DC.icon;
+         return FC * (lC / oC)
+       }(CC.icon) + qC.HORIZONTAL_PADDING;
+       const lC = fC(CC);
+       return function(CC, DC, lC) {
+         return lC.font = DC, lC.measureText(CC).width
+       }(zC(CC), lC, DC)
+     }
+ 
+ ... (23 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7060-L7084` → after: `L803-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L803-L805) · [Before (L7060-L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7060-L7084)

```diff
-     }, PW.e.prototype._thinInstanceInitializeUserStorage = function() {
-       this._userThinInstanceBuffersStorage || (this._userThinInstanceBuffersStorage = {
-         data: {},
-         sizes: {},
-         vertexBuffers: {},
-         strides: {}
-       })
-     }, PW.e.prototype._disposeThinInstanceSpecificData = function() {
-       this._thinInstanceDataStorage?.matrixBuffer && (this._thinInstanceDataStorage.matrixBuffer.dispose(), this._thinInstanceDataStorage.matrixBuffer = null), this._thinInstanceDataStorage?.previousMatrixBuffer && (this._thinInstanceDataStorage.previousMatrixBuffer.dispose(), th … [truncated]
-     })
-   },
-   41948: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => kW,
-       f: () => bW
-     });
- ... (9 more removed lines; see GitHub link above)
+     }
+ 
+     function PD(CC, DC, lC, oC, aC, AC) {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7086-L7477` → after: `L807-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L807-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L807-L857) · [Before (L7086-L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7086-L7477)

```diff
-       let iW, OW, mW, EW, NW, PW, lW, AW, bW, jW = xW.d,
-         UW = [],
-         kW = [],
-         sW = [],
-         MW = [],
-         KW = [],
-         SW = [],
-         YW = [],
-         yW = [],
-         TW = [],
-         JW = [],
-         hW = [],
-         HW = [],
-         nW = [],
-         uW = [],
-         oW = [],
- ... (376 more removed lines; see GitHub link above)
+       let hC = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : oD;
+       if (WC(CC)) {
+         const oC = vD(CC);
+         return function(CC, DC, lC, oC, aC) {
+           var PC;
+           let AC = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : oD;
+           const cC = (0, bC.g)(aC);
+           lC += qC.VERTICAL_PADDING / 2;
+           const hC = AC(),
+             kC = (0, ZC.j)(CC.icon),
+             QC = CC => {
+               if (hC === AC())
+                 if (cC.imageSmoothingEnabled = kC, kC && CC.width > CC.height) {
+                   const aC = oC * CC.height / CC.width;
+                   cC.drawImage(CC, DC, lC + (oC - aC) / 2, oC, aC)
+                 } else cC.drawImage(CC, DC, lC, oC, oC)
+ ... (35 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7479-L7521` → after: `L859-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L859-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L859-L867) · [Before (L7479-L7521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7479-L7521)

```diff
-             }
-           }
-           this.YZ.yWW(1, 1, 1), this.position.yWW(0, 0, 0), this.rotation.yWW(0, 0, 0), this.rotationQuaternion && (this.rotationQuaternion = ZW.g.Identity()), this._worldMatrix = ZW.d.Identity()
-         }
-         _afterComputeWorldMatrix() {}
-         registerAfterWorldMatrixUpdate(WW) {
-           return this.onAfterWorldMatrixUpdateObservable.add(WW), this
-         }
-         unregisterAfterWorldMatrixUpdate(WW) {
-           return this.onAfterWorldMatrixUpdateObservable.removeCallback(WW), this
-         }
-         getPositionInCameraSpace() {
-           let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return WW || (WW = this.bD().activeCamera), ZW.q.TransformCoordinates(this.getAbsolutePosition(), WW.getViewMatrix())
-         }
-         getDistanceToCamera() {
- ... (27 more removed lines; see GitHub link above)
+             }(CC.icon),
+             iC = yC.tint;
+           let RC = yC.url;
+           if ((0, TC.c)(null === (PC = vC.g.itemsClient[CC.icon]) || void 0 === PC ? void 0 : PC.type)) {
+             const DC = CC.icon;
+             if (!vC.g.itemsClient[DC].itemTexture) return void(0, UC.f)(DC, oC).then((CC => {
+               QC(CC), (0, XC.p)(aC)
+             }), (() => {}));
+             RC = (0, dC.i)(DC)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7523-L7672` → after: `L869-L925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L869-L925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L869-L925) · [Before (L7523-L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7523-L7672)

```diff
-           if (this.onAfterWorldMatrixUpdateObservable.clear(), WW) {
-             const WW = this.getChildTransformNodes(!0);
-             for (const iW of WW) iW.parent = null, iW.computeWorldMatrix(!0)
-           }
-           super.dispose(WW, iW)
-         }
-         normalizeToUnitCube() {
-           let WW = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
-             iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             OW = arguments.length > 2 ? arguments[2] : void 0,
-             mW = null,
-             EW = null;
-           iW && (this.rotationQuaternion ? (EW = this.rotationQuaternion.clone(), this.rotationQuaternion.yWW(0, 0, 0, 1)) : this.rotation && (mW = this.rotation.clone(), this.rotation.yWW(0, 0, 0)));
-           const NW = this.getHierarchyBoundingVectors(WW, OW),
-             PW = NW.max.subtract(NW.min),
-             LW = Math.max(PW.x, PW.y, PW.z);
- ... (134 more removed lines; see GitHub link above)
+           if (!RC) return;
+           const EC = new Image;
+           kC && (EC.crossOrigin = "anonymous");
+           if (EC.src = RC, iC) return void(EC.onload = () => {
+             const DC = function(CC, DC) {
+               let [lC, oC, aC] = DC;
+               const PC = document.createElement("canvas");
+               PC.width = CC.naturalWidth, PC.height = CC.naturalHeight;
+               const AC = PC.getContext("2d", {
+                 willReadFrequently: !0
+               });
+               return AC.drawImage(CC, 0, 0), AC.globalCompositeOperation = "multiply", AC.fillStyle = `rgb(${lC}, ${oC}, ${aC})`, AC.fillRect(0, 0, PC.width, PC.height), AC.globalCompositeOperation = "destination-in", AC.drawImage(CC, 0, 0), PC
+             }(EC, iC);
+             eC[CC.icon] = DC, QC(DC), (0, XC.p)(aC)
+           });
+           IC[CC.icon] = EC, EC.onload = () => {
+ ... (41 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7674-L7682` → after: `L927-L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L927-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L927-L940) · [Before (L7674-L7682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7674-L7682)

```diff
-     function jW(WW, iW, OW) {
-       const mW = wW.d.Parse((() => new bW(WW.name, iW)), WW, iW, OW);
-       if (WW.localMatrix ? mW.setPreTransformMatrix(ZW.d.FromArray(WW.localMatrix)) : WW.pivotMatrix && mW.setPivotMatrix(ZW.d.FromArray(WW.pivotMatrix)), mW.WK(WW.isEnabled), mW._waitingParsedUniqueId = WW.uniqueId, void 0 !== WW.parentId && (mW._waitingParentId = WW.parentId),  … [truncated]
-         for (let iW = 0; iW < WW.animations.length; iW++) {
-           const OW = WW.animations[iW],
-             EW = (0, lW.d)("BABYLON.Animation");
-           EW && mW.animations.push(EW.Parse(OW))
-         }
-         xW.d.ParseAnimationRanges(mW, WW, iW)
+     function AD(CC, DC, lC, oC, aC, PC) {
+       CC.save(), CC.translate(lC, oC), CC.scale(aC, aC), CC.fillStyle = PC, CC.fill(DC), CC.restore()
+     }
+ 
+     function KD(CC, DC, lC, oC, aC, PC) {
+       CC.font = aC, CC.fillStyle = PC, CC.fillText(DC, lC, oC)
+     }
+     const LD = ["Gun"];
+ 
+     function vD(CC) {
+       if (HC(CC) || WC(CC)) {
+         var DC, lC;
+         const oC = null !== (DC = null === (lC = CC.style) || void 0 === lC ? void 0 : lC.fontSize) && void 0 !== DC ? DC : `${qC.DEFAULT_FONT_SIZE}px`;
+         return Number(oC.replace("px", "")) || qC.DEFAULT_FONT_SIZE
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7684` → after: `L942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L942) · [Before (L7684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7684)

```diff
-       return WW.autoAnimate && iW.beginAnimation(mW, WW.autoAnimateFrom, WW.autoAnimateTo, WW.autoAnimateLoop, WW.autoAnimateSpeed || 1), mW
+       return qC.DEFAULT_FONT_SIZE
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7694-L7700` → after: `L946-L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L946-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L946-L992) · [Before (L7694-L7700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7694-L7700)

```diff
-       try {
-         const mW = WW.next();
-         mW.done ? iW(mW) : mW.value ? mW.value.then((() => {
-           mW.value = void 0, iW(mW)
-         }), OW) : iW(mW)
-       } catch (mW) {
-         OW(mW)
+       let oC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+         aC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
+         PC = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+       const AC = CC.wc.YV(),
+         KC = (0, XC.i)(CC, `${lC}Tex`, oC, aC, {
+           mipped: cC.f.nearestLinearMipLinear,
+           unmipped: cC.f.nearestLinearMipNearest
+         }),
+         LC = (0, hC.m)(CC.wc, lC, (0, kC.i)({
+           width: 1,
+           height: 1
+         }));
+       LC.metadata = new CC.wc.Yr, LC.metadata[QC.y] = !0, LC.billboardMode = rC.c.BILLBOARDMODE_ALL, LC.renderingGroupId = yC.e;
+       const vC = CC.iZ.add([0, 0, 0], 1, 1, LC, [0, 0, 0]);
+       let bC;
+       CC.iZ.IH(vC, CC.iZ.names.pB, {
+ ... (31 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7704-L7711` → after: `L996-L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR996) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L996-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L996-L1000) · [Before (L7704-L7711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7704-L7711)

```diff
-     function EW() {
-       let WW, iW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 25;
-       return (OW, EW, NW) => {
-         const PW = performance.now();
-         void 0 === WW || PW - WW > iW ? (WW = PW, setTimeout((() => {
-           mW(OW, EW, NW)
-         }), 0)) : mW(OW, EW, NW)
-       }
+     function cD(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         oC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       const aC = (0, yC.p)(DC, lC, oC);
+       return CC.renderingGroupId = aC ? yC.e : yC.j, aC
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7715-L7724` → after: `L1015-L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1015-L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L1015-L1025) · [Before (L7715-L7724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7715-L7724)

```diff
-       const NW = () => {
-         let PW;
-         const LW = WW => {
-           WW.done ? OW(WW.value) : void 0 === PW ? PW = !0 : NW()
-         };
-         do {
-           PW = void 0, EW && EW.aborted ? mW(new Error("Aborted")) : iW(WW, LW, mW), void 0 === PW && (PW = !1)
-         } while (PW)
-       };
-       NW()
+       const AC = function(CC) {
+           return !CC.wc.engine.needPOTTextures
+         }(CC),
+         KC = AC ? PC.mipped : PC.unmipped;
+       return (0, oC.i)(CC.wc.YV(), DC, {
+         width: lC,
+         height: aC,
+         mipmaps: AC,
+         samplingMode: KC,
+         hasAlpha: !0
+       })
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7727-L7731` → after: `L1028-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1028-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L1028-L1029) · [Before (L7727-L7731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7727-L7731)

```diff
-     function PW(WW, iW) {
-       let OW;
-       return NW(WW, mW, (WW => OW = WW), (WW => {
-         throw WW
-       }), iW), OW
+     function KC(CC) {
+       (0, oC.T)(CC, !0, !CC.sampler.noMipmap)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7733-L7736` → after: `L1031-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1031-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L1031-L1040) · [Before (L7733-L7736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7733-L7736)

```diff
-     async function LW(WW, iW, OW) {
-       return await new Promise(((mW, EW) => {
-         NW(WW, iW, mW, EW, OW)
-       }))
+ 
+     function LC(CC) {
+       return {
+         diffuseTexture: CC,
+         useAlphaFromDiffuseTexture: !0,
+         transparencyMode: aC.p.alphaTestAndBlend,
+         alphaCutOff: .05,
+         alphaMode: aC.b.premultiplied,
+         forceDepthWrite: !0
+       }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7740-L7742` → after: `L1044-L1057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1044-L1057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L1044-L1057) · [Before (L7740-L7742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7740-L7742)

```diff
-       return function() {
-         return PW(WW(...arguments), iW)
-       }
+       CC.diffuseTexture.sampler.noMipmap || (0, aC.s)(CC, PC.g, {
+         lodBias: PC.d[DC]
+       })
+     }
+   },
+   40886: (CC, DC, lC) => {
+     function oC(CC, DC) {
+       return "object" === typeof CC && null !== CC ? Object.assign(CC, {
+         startStep: DC
+       }) : CC
+     }
+ 
+     function aC(CC) {
+       return "object" === typeof CC && null !== CC && "startStep" in CC ? CC.startStep : null
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L7745-L7748` → after: `L1060-L1061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1060-L1061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/286.js#L1060-L1061) · [Before (L7745-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/286.js#L7745-L7748)

```diff
-       b: () => EW,
-       d: () => cW,
-       f: () => LW,
-       g: () => PW
+       e: () => aC,
+       h: () => oC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L4)

```diff
-   41660: (WW, iW, OW) => {
+   43386: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L7-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L7) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L7-L9)

```diff
-       c: () => bW,
-       g: () => wW,
-       k: () => cW
+       c: () => AC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L11-L71` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L9-L13) · [Before (L11-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L11-L71)

```diff
-     var mW = OW(41453),
-       EW = OW(39911),
-       NW = OW(41582),
-       PW = OW(41484);
-     class LW {
-       get Ay() {
-         return this._isDisposed
-       }
-       constructor(WW, iW, OW) {
-         let EW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-           NW = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           LW = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-           cW = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-           wW = arguments.length > 7 ? arguments[7] : void 0,
-           tW = arguments.length > 8 ? arguments[8] : void 0;
-         this._isAlreadyOwned = !1, this._isDisposed = !1, (0, PW.b)(), WW && WW.bD ? this._engine = WW.bD().VA() : this._engine = WW, this._updatable = OW, this._instanced = LW, this._divisor = wW || 1, this._label = tW, iW instanceof mW.e ? (this._data = null, this._buffer = iW) … [truncated]
- ... (45 more removed lines; see GitHub link above)
+     var oC = lC(2223);
+     let aC = !1;
+ 
+     function PC() {
+       aC = !0
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L73-L173` → after: `L15-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L15-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L15-L85) · [Before (L73-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L73-L173)

```diff
-     class cW {
-       get Ay() {
-         return this._isDisposed
-       }
-       get instanceDivisor() {
-         return this._instanceDivisor
-       }
-       set instanceDivisor(WW) {
-         const iW = 0 != WW;
-         this._instanceDivisor = WW, iW !== this._instanced && (this._instanced = iW, this._computeHashCode())
-       }
-       get _maxVerticesCount() {
-         const WW = this.getData();
-         return WW ? Array.isArray(WW) ? WW.length / (this.byteStride / 4) - this.byteOffset / 4 : (WW.byteLength - this.byteOffset) / this.byteStride : 0
-       }
-       constructor(WW, iW, OW, mW, EW, PW, ZW, xW, lW, AW) {
- ... (85 more removed lines; see GitHub link above)
+ 
+     function AC() {
+       aC && (aC = !1, (0, oC.d)())
+     }
+   },
+   43234: (CC, DC, lC) => {
+     lC.d(DC, {
+       C: () => zC,
+       D: () => qC,
+       H: () => UC,
+       J: () => eC,
+       M: () => ZC,
+       O: () => WC,
+       P: () => HC,
+       T: () => dC,
+       d: () => mC,
+ ... (55 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L175-L178` → after: `L87-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L87-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L87-L91) · [Before (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L175-L178)

```diff
-       forEach(WW, iW) {
-         (0, NW.f)(this._buffer.getData(), this.byteOffset, this.byteStride, this._size, this.type, WW, this.normalized, ((WW, OW) => {
-           for (let mW = 0; mW < this._size; mW++) iW(WW[mW], OW + mW)
-         }))
+     }
+ 
+     function TC(CC) {
+       return jC.add(CC), () => {
+         jC.delete(CC)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L180` → after: `L93-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L93-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L93-L100) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L180)

```diff
-       _alignBuffer() {}
+     }
+ 
+     function dC() {
+       (0, KC.h)(AC.v.Menu, (0, PC.z)() ? 0 : AC.v.Menu)
+     }
+ 
+     function MC() {
+       RC = !1, EC = 0, dC(), HC()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L184-L204` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L104-L105) · [Before (L184-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L184-L204)

```diff
-       switch (WW) {
-         case cW.UVKind:
-         case cW.UV2Kind:
-         case cW.UV3Kind:
-         case cW.UV4Kind:
-         case cW.UV5Kind:
-         case cW.UV6Kind:
-           return 2;
-         case cW.NormalKind:
-         case cW.PositionKind:
-           return 3;
-         case cW.ColorKind:
-         case cW.ColorInstanceKind:
-         case cW.MatricesIndicesKind:
-         case cW.MatricesIndicesExtraKind:
-         case cW.MatricesWeightsKind:
- ... (5 more removed lines; see GitHub link above)
+       return uC.add(CC), () => {
+         uC.delete(CC)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L209` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L110) · [Before (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L209)

```diff
-       return WW instanceof Int8Array ? cW.BYTE : WW instanceof Uint8Array ? cW.UNSIGNED_BYTE : WW instanceof Int16Array ? cW.SHORT : WW instanceof Uint16Array ? cW.UNSIGNED_SHORT : WW instanceof Int32Array ? cW.INT : WW instanceof Uint32Array ? cW.UNSIGNED_INT : cW.FLOAT
+       hC = !1, CC !== cC && (cC = CC, QC = !1, clearTimeout(bC), kC = !cC && nC, cC ? (XC = !1, RC = !1, EC = 0) : ZC() && !nC && (RC = !0), nC = !1, cC && !ZC() && gC(), YC(), kC && HC())
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L213` → after: `L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L114) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L213)

```diff
-       return (0, NW.k)(WW)
+       CC !== XC && (XC = CC, CC || HC())
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L216-L219` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L117-L118) · [Before (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L216-L219)

```diff
-     function xW(WW, iW, OW, mW, EW, PW, LW, cW) {
-       (0, NW.f)(WW, iW, OW, mW, EW, PW, LW, ((WW, iW) => {
-         for (let OW = 0; OW < mW; OW++) cW(WW[OW], iW + OW)
-       }))
+     function tC() {
+       hC = !1, QC || !0 !== (0, vC.l)() || (QC = !0, clearTimeout(bC), bC = setTimeout(JC, rC))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L222-L223` → after: `L121-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L121-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L121-L146) · [Before (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L222-L223)

```diff
-     function lW(WW, iW, OW, mW, EW, PW, LW, cW) {
-       return (0, NW.j)(WW, iW, OW, mW, EW, PW, LW, cW)
+     function FC() {
+       return (!hC || performance.now() - iC > yC) && (hC = (0, LC.F)().lockPointer(), iC = performance.now()), hC
+     }
+ 
+     function JC() {
+       OC() && VC() && FC()
+     }
+ 
+     function OC() {
+       return ZC() && !cC && !XC && !(0, oC.i)()
+     }
+ 
+     function VC() {
+       return kC && (!navigator.userAgent.includes("Firefox/") || Boolean(document.fullscreenElement)) || (0, vC.d)()
+     }
+ 
+ ... (10 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L229` → after: `L150-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L150-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L150-L169) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L229)

```diff
-       AW || (AW = !0, cW.DeduceStride = wW, cW.GetDataType = tW, cW.GetTypeByteLength = ZW, cW.ForEach = xW, cW.GetFloatData = lW)
+       EC = 0
+     }
+ 
+     function GC() {
+       OC() && !0 === (0, vC.l)() && FC()
+     }
+ 
+     function gC() {
+       nC = !0, (0, LC.F)().unlockPointer()
+     }
+ 
+     function zC() {
+       hC = !1, kC = !1, QC = !1, clearTimeout(bC), XC = !1, RC = !1, EC = 0, nC = !1;
+       const CC = cC;
+       cC = !1, CC && YC()
+     }
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L232` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L172) · [Before (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L232)

```diff
-   41453: (WW, iW, OW) => {
+   43212: (CC, DC, lC) => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L234` → after: `L174-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L174-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L174-L180) · [Before (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L234)

```diff
-       e: () => mW
+       d: () => hC,
+       g: () => KC,
+       h: () => cC,
+       l: () => vC,
+       o: () => AC,
+       s: () => bC,
+       v: () => LC
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L236-L242` → after: `L182-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L182-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L182-L212) · [Before (L236-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L236-L242)

```diff
-     class mW {
-       get underlyingResource() {
-         return null
-       }
-       constructor() {
-         this.references = 0, this.aZ = 0, this.is32Bits = !1, this.uniqueId = mW._Counter++
-       }
+     let oC = null,
+       aC = null,
+       PC = null;
+ 
+     function AC(CC) {
+       oC = CC
+     }
+ 
+     function KC() {
+       return oC
+     }
+ 
+     function LC(CC) {
+       aC = CC
+     }
+ 
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L246` → after: `L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L215) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L246)

```diff
-   41653: (WW, iW, OW) => {
+   43380: (CC, DC, lC) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L248` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L217-L219) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L248)

```diff
-       b: () => NW
+       d: () => AC,
+       f: () => PC,
+       i: () => KC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L250-L308` → after: `L221-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L221-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L221-L253) · [Before (L250-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L250-L308)

```diff
-     var mW = OW(38241),
-       EW = OW(41660);
-     class NW {
-       constructor() {
-         this.hit = !1, this.distance = 0, this.pickedPoint = null, this.pickedMesh = null, this.bu = 0, this.bv = 0, this.faceId = -1, this.subMeshFaceId = -1, this.subMeshId = 0, this.pickedSprite = null, this.thinInstanceIndex = -1, this.ray = null, this.originMesh = null, this … [truncated]
-       }
-       getNormal() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] && arguments[0],
-           iW = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         if (!this.pickedMesh || iW && !this.pickedMesh.isVerticesDataPresent(EW.k.NormalKind)) return null;
-         let OW, NW = this.pickedMesh.IEW();
-         0 === NW?.length && (NW = null);
-         const PW = mW.l.fA[0],
-           LW = mW.l.fA[1],
-           cW = mW.l.fA[2];
-         if (iW) {
- ... (43 more removed lines; see GitHub link above)
+     var oC = lC(43104),
+       aC = lC(38313);
+ 
+     function PC(CC) {
+       if (CC.queries.drawCensus() < oC.sb.BYTES) return null;
+       const DC = CC.memoryData(CC.scratch(), oC.sb.BYTES, 4, "the draw census");
+       return null === DC ? null : {
+         terrainOpaque: oC.sb.terrainOpaque(DC, 0),
+         terrainTransparent: oC.sb.terrainTransparent(DC, 0),
+         terrainPack: oC.sb.terrainPack(DC, 0),
+         earthSky: oC.sb.earthSky(DC, 0),
+         skyMeshes: oC.sb.skyMeshes(DC, 0),
+         regular: oC.sb.regular(DC, 0),
+         thin: oC.sb.thin(DC, 0),
+         line: oC.sb.line(DC, 0),
+         text: oC.sb.text(DC, 0),
+ ... (17 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L311-L312` → after: `L256-L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L256-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L256-L308) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L311-L312)

```diff
-   },
-   41484: (WW, iW, OW) => {
+ 
+     function AC(CC) {
+       const {
+         terrainOpaque: DC,
+         terrainTransparent: lC,
+         earthSky: oC,
+         skyMeshes: aC,
+         regular: PC,
+         thin: AC,
+         line: KC,
+         text: LC,
+         particles: vC
+       } = CC;
+       return DC + lC + oC + aC + PC + AC + KC + LC + vC
+     }
+ 
+ ... (37 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L314` → after: `L310-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L310-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L310-L312) · [Before (L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L314)

```diff
-       b: () => NW
+       b: () => QC,
+       d: () => hC,
+       f: () => kC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L316` → after: `L314-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L314-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L314-L320) · [Before (L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L316)

```diff
-     var mW = OW(41384);
+     var oC = lC(2226),
+       aC = lC(1442),
+       PC = lC(38313),
+       AC = lC(43129),
+       KC = lC(43137),
+       LC = lC(43154);
+     const vC = new aC.b;
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L320-L327` → after: `L329-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L329-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L329-L358) · [Before (L320-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L320-L327)

```diff
-       EW || (EW = !0, mW.ThinEngine.prototype.updateDynamicIndexBuffer = function(WW, iW) {
-         let OW;
-         this._currentBoundBuffer[this._gl.ELEMENT_ARRAY_BUFFER] = null, this.bindIndexBuffer(WW), OW = WW.is32Bits ? iW instanceof Uint32Array ? iW : new Uint32Array(iW) : iW instanceof Uint16Array ? iW : new Uint16Array(iW), this._gl.bufferData(this._gl.ELEMENT_ARRAY_BUFFER, OW, … [truncated]
-       }, mW.ThinEngine.prototype.updateDynamicVertexBuffer = function(WW, iW, OW, mW) {
-         this.bindArrayBuffer(WW), void 0 === OW && (OW = 0);
-         const EW = iW.byteLength || iW.length;
-         void 0 === mW || mW >= EW && 0 === OW ? iW instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, OW, new Float32Array(iW)) : this._gl.bufferSubData(this._gl.ARRAY_BUFFER, OW, iW) : iW instanceof Array ? this._gl.bufferSubData(this._gl.ARRAY_BUFFER, OW, new Floa … [truncated]
-       })
+       bC || (bC = !0, (0, LC.m)(AC.j, (CC => {
+         var DC, lC;
+         const oC = (0, KC.e)(AC.j, CC);
+         if (!(0, KC.b)(oC)) return;
+         const aC = oC;
+         cC(aC.CC) && kC(aC.DC, {
+           icon: aC.oC,
+           level: aC.PC,
+           displayName: null !== (DC = aC.lC) && void 0 !== DC ? DC : null,
+           durationMs: null !== (lC = aC.aC) && void 0 !== lC ? lC : null
+         })
+       })), (0, LC.m)(AC.H, (CC => {
+         const DC = (0, KC.e)(AC.H, CC);
+         if (!(0, KC.b)(DC)) return;
+         const lC = DC;
+         cC(lC.CC) && oC.e.remove(lC.DC)
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L330` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L361) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L330)

```diff
-   41463: (WW, iW, OW) => {
+   43364: (CC, DC, lC) => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L334-L357` → after: `L365-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L365-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L365-L382) · [Before (L334-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L334-L357)

```diff
-     class mW {
-       get underlyingResource() {
-         return this._webGLTexture
-       }
-       constructor() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
-           iW = arguments.length > 1 ? arguments[1] : void 0;
-         if (this._MSAARenderBuffers = null, this._context = iW, !WW && (WW = iW.createTexture(), !WW)) throw new Error("Unable to create webGL texture");
-         this.set(WW)
-       }
-       setUsage() {}
-       set(WW) {
-         this._webGLTexture = WW
-       }
-       reset() {
-         this._webGLTexture = null, this._MSAARenderBuffers = null
- ... (8 more removed lines; see GitHub link above)
+     var oC = lC(5932),
+       aC = lC(5928),
+       PC = lC(43141),
+       AC = lC(43154);
+     const KC = new Set(oC.O),
+       LC = oC.O.map((CC => (new TextEncoder).encode(CC))),
+       vC = new Map;
+ 
+     function bC(CC, DC) {
+       var lC;
+       return null === (lC = vC.get(CC)) || void 0 === lC ? void 0 : lC[DC]
+     }(0, AC.m)(oC.kc.NewOtherEntitySettings, (CC => {
+       CC.payloadKind === aC.hc.Msgpack && LC.some((DC => function(CC, DC) {
+         const lC = DC[0];
+         for (let oC = CC.indexOf(lC); - 1 !== oC && oC + DC.length <= CC.length; oC = CC.indexOf(lC, oC + 1)) {
+           let lC = 1;
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L359-L367` → after: `L384-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L384-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L384-L399) · [Before (L359-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L359-L367)

```diff
-       }
-       getMSAARenderBuffer() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return this._MSAARenderBuffers?.[WW] ?? null
-       }
-       release() {
-         this.releaseMSAARenderBuffers(), this._webGLTexture && this._context.deleteTexture(this._webGLTexture), this.reset()
-       }
-     }
+         return !1
+       }(CC.payload, DC))) && function(CC) {
+         if (null === CC || "object" !== typeof CC || null === CC.settings || "object" !== typeof CC.settings) return;
+         const DC = String(CC.eId),
+           lC = CC.settings;
+         let oC = vC.get(DC);
+         for (const aC in lC) {
+           if (!KC.has(aC)) continue;
+           const CC = lC[aC];
+           null === CC || void 0 === CC ? oC && delete oC[aC] : (oC ??= {}, oC[aC] = CC)
+         }
+         oC && vC.set(DC, oC)
+       }((0, PC.d)(CC.payload))
+     })), (0, AC.i)((() => {
+       vC.clear()
+     }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L369` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L401) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L369)

```diff
-   41423: (WW, iW, OW) => {
+   43348: (CC, DC, lC) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L371` → after: `L403-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L403-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L403-L405) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L371)

```diff
-       b: () => kW
+       b: () => kC,
+       c: () => vC,
+       g: () => cC
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L373-L418` → after: `L407-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L407-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L407-L474) · [Before (L373-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L373-L418)

```diff
-     var mW = OW(38276),
-       EW = OW(41389),
-       NW = OW(38270),
-       PW = OW(39911),
-       LW = OW(38262),
-       cW = OW(41431);
-     class wW {
-       constructor() {
-         let WW = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         this._isDepthTestDirty = !1, this._isDepthMaskDirty = !1, this._isDepthFuncDirty = !1, this._isCullFaceDirty = !1, this._isCullDirty = !1, this._isZOffsetDirty = !1, this._isFrontFaceDirty = !1, WW && this.reset()
-       }
-       get isDirty() {
-         return this._isDepthFuncDirty || this._isDepthTestDirty || this._isDepthMaskDirty || this._isCullFaceDirty || this._isCullDirty || this._isZOffsetDirty || this._isFrontFaceDirty
-       }
-       get zOffset() {
-         return this._zOffset
- ... (30 more removed lines; see GitHub link above)
+     var oC = lC(41112),
+       aC = lC(2220),
+       PC = lC(1442),
+       AC = lC(43129),
+       KC = lC(43137),
+       LC = lC(43154);
+     const vC = new oC.d;
+     let bC = {};
+ 
+     function cC(CC) {
+       return bC[CC]
+     }
+     const hC = new PC.b;
+ 
+     function kC(CC) {
+       return hC.add(CC)
+ ... (52 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L420-L421` → after: `L476-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L476-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L476-L522) · [Before (L420-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L420-L421)

```diff
-       set depthMask(WW) {
-         this._depthMask !== WW && (this._depthMask = WW, this._isDepthMaskDirty = !0)
+     })), (0, LC.i)((() => {
+       vC.clear(), bC = {}, aC.e.clear(), QC({
+         kind: "reset"
+       })
+     })), (0, LC.l)((() => {
+       vC.clear(), QC({
+         kind: "reset"
+       })
+     }))
+   },
+   43373: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => BC,
+       d: () => yC,
+       e: () => TC,
+       h: () => dC
+ ... (31 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L423-L528` → after: `L524-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L524-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L524-L536) · [Before (L423-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L423-L528)

```diff
-       get depthTest() {
-         return this._depthTest
-       }
-       set depthTest(WW) {
-         this._depthTest !== WW && (this._depthTest = WW, this._isDepthTestDirty = !0)
-       }
-       get frontFace() {
-         return this._frontFace
-       }
-       set frontFace(WW) {
-         this._frontFace !== WW && (this._frontFace = WW, this._isFrontFaceDirty = !0)
-       }
-       reset() {
-         this._depthMask = !0, this._depthTest = !0, this._depthFunc = null, this._cullFace = null, this._cull = null, this._zOffset = 0, this._zOffsetUnits = 0, this._frontFace = null, this._isDepthTestDirty = !0, this._isDepthMaskDirty = !0, this._isDepthFuncDirty = !1, this._is … [truncated]
-       }
-       apply(WW) {
- ... (90 more removed lines; see GitHub link above)
+     }
+ 
+     function rC(CC) {
+       let {
+         killer: DC,
+         victim: lC,
+         withItem: oC
+       } = CC;
+       return {
+         killer: EC(DC),
+         victim: EC(lC),
+         withItem: oC,
+         killstreak: 0
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L531-L609` → after: `L539-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R539) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L539-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L539-L541) · [Before (L531-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L531-L609)

```diff
-     class ZW {
-       constructor() {
-         this.reset()
-       }
-       reset() {
-         this.enabled = !1, this.mask = 255, this.funcRef = 1, this.funcMask = 255, this.func = ZW.ALWAYS, this.opStencilFail = ZW.KEEP, this.opDepthFail = ZW.KEEP, this.opStencilDepthPass = ZW.REPLACE, this.backFunc = ZW.ALWAYS, this.backOpStencilFail = ZW.KEEP, this.backOpDepthF … [truncated]
-       }
-       get stencilFunc() {
-         return this.func
-       }
-       set stencilFunc(WW) {
-         this.func = WW
-       }
-       get stencilBackFunc() {
-         return this.backFunc
-       }
- ... (63 more removed lines; see GitHub link above)
+ 
+     function yC(CC) {
+       uC && SC((() => "killed" === CC.kind ? QC(CC.body) : rC(CC.body)))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L611-L616` → after: `L543-L544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L543-L544) · [Before (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L611-L616)

```diff
-     ZW.ALWAYS = 519, ZW.KEEP = 7680, ZW.REPLACE = 7681;
-     var xW = OW(41433),
-       lW = OW(41415),
-       AW = OW(41371),
-       bW = OW(41406),
-       jW = OW(41412);
+     const iC = "#2727f1",
+       XC = "#912c2c";
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L619-L631` → after: `L547-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L547-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L547-L548) · [Before (L619-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L619-L631)

```diff
-       if (iW) {
-         const {
-           requestAnimationFrame: OW
-         } = iW;
-         if ("function" === typeof OW) return OW(WW)
-       }
-       if ((0, bW.j)()) {
-         const {
-           requestAnimationFrame: OW
-         } = iW || window;
-         if ("function" === typeof OW) return OW(WW)
-       } else if ("function" === typeof requestAnimationFrame) return requestAnimationFrame(WW);
-       return setTimeout(WW, 16)
+       var lC;
+       return cC.c.has(CC) ? null === (lC = cC.c.getSettings(CC)) || void 0 === lC ? void 0 : lC[DC] : (0, bC.c)(CC, DC)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L633-L920` → after: `L550-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L550-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L550-L624) · [Before (L633-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L633-L920)

```diff
-     class kW {
-       get frameId() {
-         return this._frameId
-       }
-       get isWebGPU() {
-         return this._isWebGPU
-       }
-       _getShaderProcessor(WW) {
-         return this._shaderProcessor
-       }
-       _resetAlphaMode() {
-         this._alphaMode.fill(-1), this._alphaEquation.fill(-1)
-       }
-       get shaderPlatformName() {
-         return this._shaderPlatformName
-       }
- ... (272 more removed lines; see GitHub link above)
+ 
+     function EC(CC) {
+       var DC, lC, AC, KC, bC;
+       let {
+         eId: hC,
+         name: kC,
+         colour: QC,
+         lifeformType: rC
+       } = CC;
+       if (void 0 === hC || null === hC || "" === hC) {
+         const CC = kC || null;
+         return {
+           id: null,
+           shownName: CC,
+           lifeformType: null === CC && null !== rC && void 0 !== rC ? rC : null,
+           colour: QC || null,
+ ... (59 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L922` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L626) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L922)

```diff
-                 nW("Failed to parse texture data", OW)
+                 console.error("[bloxd-wasm-client] a kept kill couldn't be handed on", lC)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L924-L1044` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L628-L630) · [Before (L924-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L924-L1044)

```diff
-             };
-             ZW instanceof ArrayBuffer ? WW(new Uint8Array(ZW)) : ArrayBuffer.isView(ZW) ? WW(ZW) : cW && cW("Unable to load: only ArrayBuffer or ArrayBufferView is supported", null)
-           } else this._loadFile(WW, (async WW => {
-             try {
-               await iW(new Uint8Array(WW))
-             } catch (OW) {
-               nW("Failed to parse texture data", OW)
-             }
-           }), void 0, mW ? mW.offlineProvider : void 0, !0, ((WW, iW) => {
-             nW("Unable to load " + (WW && WW.responseURL, iW))
-           }))
-         } else {
-           const OW = WW => {
-             KW && !this._doNotHandleContextLost && (YW._buffer = WW), wW(YW, JW, mW, WW, YW.invertY, iW, !1, tW, EW)
-           };
-           !MW || SW ? ZW && ("string" === typeof ZW.decoding || ZW.close) ? OW(ZW) : kW._FileToolsLoadImage(WW || "", OW, nW, mW ? mW.offlineProvider : null, jW, YW.invertY && this._features.needsInvertingBitmap ? {
- ... (105 more removed lines; see GitHub link above)
+             }), 0);
+             return () => {
+               clearTimeout(DC), uC = !1, wC = null
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1049-L1144` → after: `L634-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L634-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L634-L647) · [Before (L1049-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1049-L1144)

```diff
-         return !0
-       }
-       createRawTexture(WW, iW, OW, mW, EW, NW, PW, LW, cW, wW, tW, ZW) {
-         throw (0, lW.o)("engine.rawTexture")
-       }
-       createRawCubeTexture(WW, iW, OW, mW, EW, NW, PW, LW) {
-         throw (0, lW.o)("engine.rawTexture")
-       }
-       createRawTexture3D(WW, iW, OW, mW, EW, NW, PW, LW, cW, wW, tW) {
-         throw (0, lW.o)("engine.rawTexture")
-       }
-       createRawTexture2DArray(WW, iW, OW, mW, EW, NW, PW, LW, cW, wW, tW, ZW) {
-         throw (0, lW.o)("engine.rawTexture")
-       }
-       _sharedInit(WW) {
-         this._renderingCanvas = WW
- ... (80 more removed lines; see GitHub link above)
+       },
+       dC = {
+         localPos() {
+           const CC = (0, vC.h)();
+           if (null === CC) return sC;
+           const DC = CC.api.apiView;
+           for (let lC = 0; lC < 3; lC++) ZC[lC] = KC.v.localPos(DC, 0, lC);
+           return ZC
+         },
+         targetedBlockPos() {
+           const CC = (0, vC.h)();
+           if (null === CC || KC.v.targetBlockId(CC.api.apiView, 0) === KC.Xc) return null;
+           for (let DC = 0; DC < 3; DC++) UC[DC] = KC.v.targetBlock(CC.api.apiView, 0, DC);
+           return UC
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1170` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L651) · [Before (L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1170)

```diff
-   41408: (WW, iW, OW) => {
+   41112: (CC, DC, lC) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1172-L1182` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L653) · [Before (L1172-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1172-L1182)

```diff
-       e: () => xW,
-       h: () => sW,
-       l: () => AW,
-       p: () => lW,
-       q: () => bW,
-       r: () => kW,
-       t: () => ZW,
-       v: () => wW,
-       x: () => tW,
-       y: () => cW,
-       A: () => LW
+       d: () => oC
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1186-L1195` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L657) · [Before (L1186-L1195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1186-L1195)

```diff
-         this._valueCache = {}, this._matrixValueCache = {}, this.vertexCompilationError = null, this.fragmentCompilationError = null, this.programLinkError = null, this.programValidationError = null, this._isDisposed = !1
-       }
-       get isAsync() {
-         return this.isParallelCompiled
-       }
-       get isReady() {
-         return !!this.program && (!this.isParallelCompiled || this.engine._isRenderingStateCompiled(this))
-       }
-       _handlesSpectorRebuildCallback(WW) {
-         WW && this.program && WW(this.program)
+         this.members = new Map
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1197-L1208` → after: `L659-L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L659-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L659-L678) · [Before (L1197-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1197-L1208)

```diff
-       setEngine(WW) {
-         this.engine = WW
-       }
-       _fillEffectInformation(WW, iW, OW, mW, EW, NW, PW, LW) {
-         const cW = this.engine;
-         if (cW.supportsUniformBuffers)
-           for (const tW in iW) WW.bindUniformBlock(tW, iW[tW]);
-         let wW;
-         for (this.engine.getUniforms(this, OW).forEach(((WW, iW) => {
-             mW[OW[iW]] = WW
-           })), this._uniforms = mW, wW = 0; wW < EW.length; wW++) {
-           null == WW.getUniform(EW[wW]) && (EW.splice(wW, 1), wW--)
+       apply(CC) {
+         const DC = {
+           added: [],
+           removed: [],
+           settingChanges: []
+         };
+         for (const oC of CC.Go) {
+           let CC = this.members.get(oC.zo);
+           if (CC || (CC = {
+               name: null,
+               settings: {}
+             }, this.members.set(oC.zo, CC), DC.added.push(oC.zo)), null !== oC.Yo && (CC.name = oC.Yo), null !== oC.po || oC.Ca.length > 0) {
+             const lC = null === oC.po ? {} : JSON.parse(oC.po);
+             Object.assign(CC.settings, lC);
+             for (const DC of oC.Ca) delete CC.settings[DC], lC[DC] = void 0;
+             DC.settingChanges.push({
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1210-L1230` → after: `L680-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L680-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L680-L686) · [Before (L1210-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1210-L1230)

```diff
-         EW.forEach(((WW, iW) => {
-           NW[WW] = iW
-         }));
-         for (const tW of cW.getAttributes(this, PW)) LW.push(tW)
-       }
-       dispose() {
-         this._uniforms = {}, this._isDisposed = !0
-       }
-       _cacheMatrix(WW, iW) {
-         const OW = this._valueCache[WW],
-           mW = iW.updateFlag;
-         if (void 0 !== OW && OW === mW) return !1;
-         const EW = iW.wEW();
-         let NW = this._matrixValueCache[WW];
-         if (void 0 !== OW && null !== OW && void 0 !== NW) {
-           let iW = !0;
- ... (5 more removed lines; see GitHub link above)
+         for (const oC of CC.Da) {
+           const CC = this.members.get(oC);
+           var lC;
+           if (CC) this.members.delete(oC), DC.removed.push({
+             playerId: oC,
+             name: null !== (lC = CC.name) && void 0 !== lC ? lC : void 0
+           })
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1232-L1260` → after: `L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L688) · [Before (L1232-L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1232-L1260)

```diff
-         return void 0 === NW && (NW = this._matrixValueCache[WW] = new Float32Array(16)), NW.set(EW), this._valueCache[WW] = mW, !0
-       }
-       _cacheFloat2(WW, iW, OW) {
-         let mW = this._valueCache[WW];
-         if (!mW || 2 !== mW.length) return mW = [iW, OW], this._valueCache[WW] = mW, !0;
-         let EW = !1;
-         return mW[0] !== iW && (mW[0] = iW, EW = !0), mW[1] !== OW && (mW[1] = OW, EW = !0), EW
-       }
-       _cacheFloat3(WW, iW, OW, mW) {
-         let EW = this._valueCache[WW];
-         if (!EW || 3 !== EW.length) return EW = [iW, OW, mW], this._valueCache[WW] = EW, !0;
-         let NW = !1;
-         return EW[0] !== iW && (EW[0] = iW, NW = !0), EW[1] !== OW && (EW[1] = OW, NW = !0), EW[2] !== mW && (EW[2] = mW, NW = !0), NW
-       }
-       _cacheFloat4(WW, iW, OW, mW, EW) {
-         let NW = this._valueCache[WW];
- ... (13 more removed lines; see GitHub link above)
+         return DC
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1262-L1263` → after: `L690-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L690-L691) · [Before (L1262-L1263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1262-L1263)

```diff
-       setInt4(WW, iW, OW, mW, EW) {
-         this._cacheFloat4(WW, iW, OW, mW, EW) && (this.engine.setInt4(this._uniforms[WW], iW, OW, mW, EW) || (this._valueCache[WW] = null))
+       has(CC) {
+         return this.members.has(CC)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1265-L1266` → after: `L693-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L693-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L693-L694) · [Before (L1265-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1265-L1266)

```diff
-       setIntArray(WW, iW) {
-         this._valueCache[WW] = null, this.engine.setIntArray(this._uniforms[WW], iW)
+       ids() {
+         return [...this.members.keys()]
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1268-L1269` → after: `L696-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L696-L698) · [Before (L1268-L1269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1268-L1269)

```diff
-       setIntArray2(WW, iW) {
-         this._valueCache[WW] = null, this.engine.setIntArray2(this._uniforms[WW], iW)
+       getName(CC) {
+         var DC, lC;
+         return null !== (DC = null === (lC = this.members.get(CC)) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : void 0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1271-L1272` → after: `L700-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L700-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L700-L702) · [Before (L1271-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1271-L1272)

```diff
-       setIntArray3(WW, iW) {
-         this._valueCache[WW] = null, this.engine.setIntArray3(this._uniforms[WW], iW)
+       getSettings(CC) {
+         var DC;
+         return null === (DC = this.members.get(CC)) || void 0 === DC ? void 0 : DC.settings
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1274-L1275` → after: `L704-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L704-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L704-L706) · [Before (L1274-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1274-L1275)

```diff
-       setIntArray4(WW, iW) {
-         this._valueCache[WW] = null, this.engine.setIntArray4(this._uniforms[WW], iW)
+       getSetting(CC, DC) {
+         var lC;
+         return null === (lC = this.members.get(CC)) || void 0 === lC ? void 0 : lC.settings[DC]
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L1277-L1279` → after: `L708-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/287.js#L708-L709) · [Before (L1277-L1279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/287.js#L1277-L1279)

```diff
-       setUInt(WW, iW) {
-         const OW = this._valueCache[WW];
-         void 0 !== OW && OW === iW || this.engine.setUInt(this._uniforms[WW], iW) && (this._valueCache[WW] = iW)
+       clear() {
+         this.members.clear()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/288.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/288.js#L2)

```diff
- export const ids = [288, 671];
+ export const ids = [288];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/288.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/288.js#L4)

```diff
-   41392: (WW, iW, OW) => {
+   41628: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L9-L10` → after: `L128-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L128-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/288.js#L128-L185) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/288.js#L9-L10)

```diff
-       static GetShadersRepository() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? mW.ShadersRepository : mW.ShadersRepositoryWGSL
+       constructor() {
+         this.slices = {
+           hud: {
+             wire: null,
+             endsAt: 0,
+             spawnProtectionEndsAt: 0
+           },
+           lobby: {
+             wire: ["none"],
+             startsAt: 0
+           },
+           roundEnd: {
+             wire: ["none"],
+             lobbyAt: 0
+           },
+           leaderboard: [],
+ ... (42 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L12-L13` → after: `L187-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/288.js#L187-L195) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/288.js#L12-L13)

```diff
-       static GetShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? mW.ShadersStore : mW.ShadersStoreWGSL
+       receiveHud(CC) {
+         var DC;
+         const lC = this.slices.hud,
+           oC = (null === (DC = lC.wire) || void 0 === DC ? void 0 : DC[1]) === CC[1];
+         lC.wire && !oC && (this.set("kill", null), this.set("tier", null), this.set("death", null)), this.set("hud", {
+           wire: CC,
+           endsAt: (0, qC.c)(CC[4], oC ? lC.endsAt : 0),
+           spawnProtectionEndsAt: 0 === CC[13] ? 0 : (0, qC.c)(CC[13], lC.spawnProtectionEndsAt)
+         })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L15-L16` → after: `L197-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L197-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/288.js#L197-L220) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/288.js#L15-L16)

```diff
-       static GetIncludesShadersStore() {
-         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? mW.IncludesShadersStore : mW.IncludesShadersStoreWGSL
+       receiveEvent(CC) {
+         const DC = {
+           seq: ++this.seq,
+           at: performance.now()
+         };
+         switch (CC[0]) {
+           case "kill":
+             this.set("kill", {
+               ...DC,
+               wire: CC
+             });
+             break;
+           case "tier":
+             this.set("tier", {
+               ...DC,
+               wire: CC
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L19` → after: `L1249-L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1249-L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/288.js#L1249-L1933) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/288.js#L19)

```diff
-     mW.ShadersRepository = "src/Shaders/", mW.ShadersStore = {}, mW.IncludesShadersStore = {}, mW.ShadersRepositoryWGSL = "src/ShadersWGSL/", mW.ShadersStoreWGSL = {}, mW.IncludesShadersStoreWGSL = {}
+     var eD = lC(3564);
+ 
+     function qD() {
+       var CC, DC;
+       const lC = null === (CC = (0, eD.h)("currencyAmounts")) || void 0 === CC || null === (DC = CC.gold) || void 0 === DC ? void 0 : DC.amount,
+         [aC, PC] = (0, oC.useState)(0),
+         AC = (0, oC.useRef)(lC);
+       return (0, oC.useEffect)((() => {
+         void 0 !== lC && void 0 !== AC.current && lC > AC.current && PC((CC => CC + 1)), AC.current = lC
+       }), [lC]), void 0 === lC ? null : (0, wC.jsx)(mC.f, {
+         placement: "statBars",
+         children: (0, wC.jsxs)("div", {
+           className: hC()("CubeWarfareWallet SmallTextBold", {
+             Bump: aC > 0
+           }),
+           children: [(0, wC.jsx)(QC.b, {
+ ... (669 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L21-L23` → after: `L1935-L1937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1935-L1937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/288.js#L1935-L1937) · [Before (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/288.js#L21-L23)

```diff
-   64405: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       postprocessVertexShader: () => PW
+   41620: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L25-L31` → after: `L1939-L2206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R1939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L1939-L2206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/288.js#L1939-L2206) · [Before (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/288.js#L25-L31)

```diff
-     var mW = OW(41392);
-     const EW = "postprocessVertexShader",
-       NW = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
-     mW.c.ShadersStore[EW] || (mW.c.ShadersStore[EW] = NW);
-     const PW = {
-       name: EW,
-       shader: NW
+     var oC = lC(81),
+       aC = lC(1431);
+     const PC = (0, oC.memo)((function(CC) {
+       let {
+         controller: DC
+       } = CC;
+       return (0, aC.jsxs)("div", {
+         className: "DamageFeedback",
+         ref: DC.bindElement,
+         children: [(0, aC.jsx)("div", {
+           className: "DamageFeedbackLow",
+           children: (0, aC.jsx)("div", {
+             className: "DamageFeedbackShade"
+           })
+         }), (0, aC.jsx)("div", {
+           className: "DamageFeedbackArcs"
+ ... (252 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   41582: (WW, iW, OW) => {
+   42025: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L6-L12)

```diff
-       c: () => xW,
-       e: () => ZW,
-       f: () => cW,
-       g: () => lW,
-       j: () => wW,
-       k: () => LW,
-       l: () => tW
+       b: () => vC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L14-L77` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L9) · [Before (L14-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L14-L77)

```diff
-     var mW = OW(39911),
-       EW = OW(41586);
- 
-     function NW(WW, iW, OW, mW) {
-       switch (iW) {
-         case 5120: {
-           let iW = WW.getInt8(OW);
-           return mW && (iW = Math.max(iW / 127, -1)), iW
-         }
-         case 5121: {
-           let iW = WW.getUint8(OW);
-           return mW && (iW /= 255), iW
-         }
-         case 5122: {
-           let iW = WW.getInt16(OW, !0);
-           return mW && (iW = Math.max(iW / 32767, -1)), iW
- ... (48 more removed lines; see GitHub link above)
+     var oC = lC(5759);
+     const aC = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L80-L137` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L12-L16) · [Before (L80-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L80-L137)

```diff
-       switch (WW) {
-         case 5120:
-         case 5121:
-           return 1;
-         case 5122:
-         case 5123:
-         case 5131:
-           return 2;
-         case 5124:
-         case 5125:
-         case 5126:
-           return 4;
-         default:
-           throw new Error(`Invalid type '${WW}'`)
-       }
-     }
- ... (42 more removed lines; see GitHub link above)
+       return new Promise(((DC, lC) => {
+         CC.onsuccess = () => {
+           DC(CC.result)
+         }, CC.onerror = () => {
+           lC(CC.error)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L139-L141` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L18) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L139-L141)

```diff
-         return new Float32Array(WW, EW, xW)
-       }
-       return tW ? WW.slice() : WW
+       }))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L144-L178` → after: `L21-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L21-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L21-L29) · [Before (L144-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L144-L178)

```diff
-     function tW(WW, iW, OW, EW, NW, PW, wW) {
-       const tW = LW(OW),
-         ZW = function(WW) {
-           switch (WW) {
-             case 5120:
-               return Int8Array;
-             case 5121:
-               return Uint8Array;
-             case 5122:
-               return Int16Array;
-             case 5123:
-             case 5131:
-               return Uint16Array;
-             case 5124:
-               return Int32Array;
-             case 5125:
- ... (19 more removed lines; see GitHub link above)
+     function AC(CC) {
+       return new Promise(((DC, lC) => {
+         CC.oncomplete = () => {
+           DC()
+         }, CC.onerror = () => {
+           lC(CC.error)
+         }, CC.onabort = () => {
+           var DC;
+           lC(null !== (DC = CC.error) && void 0 !== DC ? DC : new Error("IndexedDB transaction aborted"))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L219-L227` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L34-L35) · [Before (L219-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L219-L227)

```diff
-     function xW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         mW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
-       if (Array.isArray(WW)) {
-         for (let EW = 0; EW < iW; EW++)
-           if (WW[OW + EW] - mW > 65535) return !0;
-         return !1
-       }
-       return 4 === WW.BYTES_PER_ELEMENT
+     function KC(CC) {
+       return IDBKeyRange.bound([CC], [CC, []])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L230-L234` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L38-L39) · [Before (L230-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L230-L234)

```diff
-     function lW(WW) {
-       const iW = WW.buffer;
-       if (iW instanceof ArrayBuffer) return WW;
-       const OW = new ArrayBuffer(WW.byteLength);
-       return new Uint8Array(OW).set(new Uint8Array(iW, WW.byteOffset, WW.byteLength)), OW
+     function LC(CC, DC) {
+       return IDBKeyRange.bound([CC, DC], [CC, DC, []])
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L247-L271` → after: `L43-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L43-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L43-L52) · [Before (L247-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L247-L271)

```diff
-         this.children = []
-       }
-       isValid(WW) {
-         return !0
-       }
-       process(WW, iW, OW) {
-         let mW = "";
-         if (this.line) {
-           let OW = this.line;
-           const EW = iW.processor;
-           if (EW) {
-             EW.lineProcessor && (OW = EW.lineProcessor(OW, iW.isFragment, iW.processingContext));
-             const mW = iW.processor?.attributeKeywordName ?? "attribute",
-               NW = iW.isFragment && iW.processor?.varyingFragmentKeywordName ? iW.processor?.varyingFragmentKeywordName : !iW.isFragment && iW.processor?.varyingVertexKeywordName ? iW.processor?.varyingVertexKeywordName : "varying";
-             if (!iW.isFragment && EW.attributeProcessor && this.line.startsWith(mW)) OW = EW.attributeProcessor(this.line, WW, iW.processingContext);
-             else if (EW.varyingProcessor && (EW.varyingCheck?.(this.line, iW.isFragment) || !EW.varyingCheck && this.line.startsWith(NW))) OW = EW.varyingProcessor(this.line, iW.isFragment, WW, iW.processingContext);
- ... (9 more removed lines; see GitHub link above)
+         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       }
+       get working() {
+         return !this.failed
+       }
+       static get supported() {
+         try {
+           return "undefined" !== typeof indexedDB
+         } catch {
+           return !1
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L276-L279` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L55-L58) · [Before (L276-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L276-L279)

```diff
-     }
-     class EW {
-       constructor() {
-         this._lines = []
+       putRecording(CC) {
+         this.write(["recordings"], (DC => {
+           DC.objectStore("recordings").put(CC)
+         }))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L281-L282` → after: `L60-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L60-L67) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L281-L282)

```diff
-       get currentLine() {
-         return this._lines[this.lineIndex]
+       putVideoSequence(CC, DC, lC) {
+         this.write(["recordings", "videoSequences"], (oC => {
+           oC.objectStore("recordings").put(CC), oC.objectStore("videoSequences").put({
+             recordingId: CC.recordingId,
+             segmentId: DC,
+             sequence: lC
+           })
+         }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L284-L285` → after: `L69-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L69-L74) · [Before (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L284-L285)

```diff
-       get canRead() {
-         return this.lineIndex < this._lines.length - 1
+       appendVideo(CC, DC) {
+         this.write(["videoHeaders", "videoChunks"], (lC => {
+           lC.objectStore("videoHeaders").put(CC);
+           const oC = lC.objectStore("videoChunks");
+           for (const CC of DC) oC.put(CC)
+         }))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L287-L293` → after: `L76-L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L76-L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L76-L83) · [Before (L287-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L287-L293)

```diff
-       set lines(WW) {
-         this._lines.length = 0;
-         for (const iW of WW) {
-           if (!iW || "\r" === iW) continue;
-           if ("#" === iW[0]) {
-             this._lines.push(iW);
-             continue
+       putVideoProgress(CC, DC) {
+         this.write(["videoProgress", "videoChunks"], (lC => {
+           if (lC.objectStore("videoProgress").put(CC), DC > 0) {
+             const {
+               recordingId: oC,
+               segmentId: aC
+             } = CC;
+             lC.objectStore("videoChunks").delete(IDBKeyRange.bound([oC, aC, 0], [oC, aC, DC], !1, !0))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L295-L311` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L85) · [Before (L295-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L295-L311)

```diff
-           const WW = iW.trim();
-           if (!WW) continue;
-           if (WW.startsWith("//")) {
-             this._lines.push(iW);
-             continue
-           }
-           const OW = WW.indexOf(";");
-           if (-1 === OW) this._lines.push(WW);
-           else if (OW === WW.length - 1) WW.length > 1 && this._lines.push(WW);
-           else {
-             const WW = iW.split(";");
-             for (let iW = 0; iW < WW.length; iW++) {
-               let OW = WW[iW];
-               OW && (OW = OW.trim(), OW && this._lines.push(OW + (iW !== WW.length - 1 ? ";" : "")))
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+         }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L313-L320` → after: `L87-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L87-L90) · [Before (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L313-L320)

```diff
-     }
-     class NW extends mW {
-       process(WW, iW, OW) {
-         for (let mW = 0; mW < this.children.length; mW++) {
-           const EW = this.children[mW];
-           if (EW.isValid(WW)) return EW.process(WW, iW, OW)
-         }
-         return ""
+       removeVideoChunks(CC, DC) {
+         this.write(["videoChunks"], (lC => {
+           lC.objectStore("videoChunks").delete(LC(CC, DC))
+         }))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L322-L325` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L92-L95) · [Before (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L322-L325)

```diff
-     }
-     class PW extends mW {
-       isValid(WW) {
-         return this.testExpression.isTrue(WW)
+       removeVideo(CC, DC) {
+         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (lC => {
+           lC.objectStore("videoHeaders").delete([CC, DC]), lC.objectStore("videoChunks").delete(LC(CC, DC)), lC.objectStore("videoSequences").delete([CC, DC]), lC.objectStore("videoProgress").delete([CC, DC])
+         }))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L327-L375` → after: `L97-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR97) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L97-L100) · [Before (L327-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L327-L375)

```diff
-     }
-     class LW {
-       isTrue(WW) {
-         return !0
-       }
-       static postfixToInfix(WW) {
-         const iW = [];
-         for (const OW of WW)
-           if (void 0 === LW._OperatorPriority[OW]) iW.push(OW);
-           else {
-             const WW = iW[iW.length - 1],
-               mW = iW[iW.length - 2];
-             iW.length -= 2, iW.push(`(${mW}${OW}${WW})`)
-           } return iW[iW.length - 1]
-       }
-       static infixToPostfix(WW) {
- ... (33 more removed lines; see GitHub link above)
+       putTelemetry(CC) {
+         this.write(["telemetry"], (DC => {
+           DC.objectStore("telemetry").put(CC)
+         }))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L377-L379` → after: `L102-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L102-L105) · [Before (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L377-L379)

```diff
-       static ClearCache() {
-         const WW = Array.from(LW._InfixToPostfixCache.entries()).sort(((WW, iW) => WW[1].accessTime - iW[1].accessTime));
-         for (let iW = 0; iW < LW.InfixToPostfixCacheCleanupSize; iW++) LW._InfixToPostfixCache.delete(WW[iW][0])
+       removeTelemetry(CC, DC) {
+         this.write(["telemetry"], (lC => {
+           lC.objectStore("telemetry").delete([CC, DC])
+         }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L381-L391` → after: `L107-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L107-L110) · [Before (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L381-L391)

```diff
-     }
-     LW.InfixToPostfixCacheLimitSize = 5e4, LW.InfixToPostfixCacheCleanupSize = 25e3, LW._InfixToPostfixCache = new Map, LW._OperatorPriority = {
-       ")": 0,
-       "(": 1,
-       "||": 2,
-       "&&": 3
-     }, LW._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
-     class cW extends LW {
-       constructor(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         super(), this.define = WW, this.not = iW
+       putDom(CC) {
+         this.write(["dom"], (DC => {
+           DC.objectStore("dom").put(CC)
+         }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L393-L395` → after: `L112-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L112-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L112-L119) · [Before (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L393-L395)

```diff
-       isTrue(WW) {
-         let iW = void 0 !== WW[this.define];
-         return this.not && (iW = !iW), iW
+       queueDom(CC, DC, lC) {
+         this.write(["recordings", "dom", "domTail"], (oC => {
+           oC.objectStore("recordings").put(CC), oC.objectStore("dom").put(DC), oC.objectStore("domTail").delete(LC(DC.recordingId, lC))
+         }), (oC => {
+           console.warn(`Session replay couldn't journal page recording chunk ${DC.sequence}; a closing tab may lose it.`, oC), this.write(["recordings", "domTail"], (oC => {
+             oC.objectStore("recordings").put(CC), oC.objectStore("domTail").delete(LC(DC.recordingId, lC))
+           }))
+         }))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L397-L400` → after: `L121-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L121-L124) · [Before (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L397-L400)

```diff
-     }
-     class wW extends LW {
-       isTrue(WW) {
-         return this.leftOperand.isTrue(WW) || this.rightOperand.isTrue(WW)
+       putDomTail(CC) {
+         this.tailRecordings.add(CC.recordingId), this.write(["domTail"], (DC => {
+           DC.objectStore("domTail").put(CC)
+         }))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L402-L405` → after: `L126-L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L126-L129) · [Before (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L402-L405)

```diff
-     }
-     class tW extends LW {
-       isTrue(WW) {
-         return this.leftOperand.isTrue(WW) && this.rightOperand.isTrue(WW)
+       removeDomTail(CC, DC) {
+         this.write(["domTail"], (lC => {
+           lC.objectStore("domTail").delete(LC(CC, DC))
+         }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L407-L439` → after: `L131-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L131-L134) · [Before (L407-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L407-L439)

```diff
-     }
-     class ZW extends LW {
-       constructor(WW, iW, OW) {
-         super(), this.define = WW, this.operand = iW, this.testValue = OW
-       }
-       toString() {
-         return `${this.define} ${this.operand} ${this.testValue}`
-       }
-       isTrue(WW) {
-         let iW = !1;
-         const OW = parseInt(void 0 != WW[this.define] ? WW[this.define] : this.define),
-           mW = parseInt(void 0 != WW[this.testValue] ? WW[this.testValue] : this.testValue);
-         if (isNaN(OW) || isNaN(mW)) return !1;
-         switch (this.operand) {
-           case ">":
-             iW = OW > mW;
- ... (17 more removed lines; see GitHub link above)
+       removeDom(CC, DC) {
+         this.write(["dom"], (lC => {
+           lC.objectStore("dom").delete([CC, DC])
+         }))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L441-L485` → after: `L136-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L136-L138) · [Before (L441-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L441-L485)

```diff
-     }
-     var xW = OW(41415),
-       lW = OW(41412);
-     const AW = /defined\s*?\((.+?)\)/g,
-       bW = /defined\s*?\[(.+?)\]/g,
-       jW = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
-       UW = /__decl__/,
-       kW = /light\{X\}.(\w*)/g,
-       sW = /\{X\}/g,
-       MW = [],
-       KW = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
- 
-     function SW(WW) {
-       WW.processor && WW.processor.initializeShaders && WW.processor.initializeShaders(WW.processingContext)
-     }
- 
- ... (29 more removed lines; see GitHub link above)
+       async listRecordings() {
+         const CC = await this.open();
+         return await PC(CC.transaction("recordings", "readonly").objectStore("recordings").getAll())
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L487-L536` → after: `L140-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L140-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L140-L158) · [Before (L487-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L487-L536)

```diff
-     }
- 
-     function TW(WW) {
-       const iW = /defined\((.+)\)/.exec(WW);
-       if (iW && iW.length) return new cW(iW[1].trim(), "!" === WW[0]);
-       const OW = ["==", "!=", ">=", "<=", "<", ">"];
-       let mW = "",
-         EW = 0;
-       for (mW of OW)
-         if (EW = WW.indexOf(mW), EW > -1) break;
-       if (-1 === EW) return new cW(WW);
-       const NW = WW.substring(0, EW).trim(),
-         PW = WW.substring(EW + mW.length).trim();
-       return new ZW(NW, mW, PW)
-     }
- 
- ... (34 more removed lines; see GitHub link above)
+       async read(CC) {
+         const DC = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail"], "readonly"),
+           lC = KC(CC.recordingId),
+           oC = CC => PC(DC.objectStore(CC).getAll(lC)),
+           [aC, AC, LC, vC, bC, cC, hC] = await Promise.all([oC("videoHeaders"), oC("videoChunks"), oC("videoSequences"), oC("videoProgress"), oC("telemetry"), oC("dom"), oC("domTail")]);
+         return {
+           recording: CC,
+           telemetry: bC,
+           dom: cC,
+           domTails: hC,
+           video: aC.map((CC => {
+             var DC, lC, oC;
+             return {
+               header: CC,
+               sequence: null !== (DC = null === (lC = LC.find((DC => DC.segmentId === CC.segmentId))) || void 0 === lC ? void 0 : lC.sequence) && void 0 !== DC ? DC : null,
+               progress: null !== (oC = vC.find((DC => DC.segmentId === CC.segmentId))) && void 0 !== oC ? oC : null,
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L539-L575` → after: `L161-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L161-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L161-L190) · [Before (L539-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L539-L575)

```diff
-     }
- 
-     function HW(WW, iW, OW) {
-       for (; WW.canRead;) {
-         WW.lineIndex++;
-         const EW = WW.currentLine;
-         if (EW.indexOf("#") >= 0) {
-           const mW = KW.exec(EW);
-           if (mW && mW.length) {
-             switch (mW[0]) {
-               case "#ifdef": {
-                 const mW = new NW;
-                 iW.children.push(mW);
-                 const PW = JW(EW, 6);
-                 mW.children.push(PW), hW(WW, mW, PW, OW);
-                 break
- ... (21 more removed lines; see GitHub link above)
+       async deleteRecording(CC) {
+         const DC = (await this.open()).transaction([...aC], "readwrite");
+         DC.objectStore("recordings").delete(CC);
+         for (const lC of aC.slice(1)) DC.objectStore(lC).delete(KC(CC));
+         await AC(DC)
+       }
+       async forgetSent(CC, DC) {
+         const lC = (await this.open()).transaction([...aC], "readwrite"),
+           {
+             recordingId: oC
+           } = CC;
+         lC.objectStore("recordings").put(CC);
+         for (const aC of DC.videoSegmentIds) lC.objectStore("videoHeaders").delete([oC, aC]), lC.objectStore("videoChunks").delete(LC(oC, aC)), lC.objectStore("videoSequences").delete([oC, aC]), lC.objectStore("videoProgress").delete([oC, aC]);
+         for (const aC of DC.telemetrySequences) lC.objectStore("telemetry").delete([oC, aC]);
+         for (const aC of DC.domSequences) lC.objectStore("dom").delete([oC, aC]);
+         for (const aC of DC.domTailChunks) lC.objectStore("domTail").delete(LC(oC, aC));
+ ... (14 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L577-L582` → after: `L192-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L192-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L192-L195) · [Before (L577-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L577-L582)

```diff
-         }
-         const PW = new mW;
-         if (PW.line = EW, iW.children.push(PW), "#" === EW[0] && "d" === EW[1]) {
-           const WW = EW.replace(";", "").split(" ");
-           PW.additionalDefineKey = WW[1], 3 === WW.length && (PW.additionalDefineValue = WW[2])
-         }
+         };
+         null === this.db ? this.open().then(oC, (CC => {
+           this.fail(CC)
+         })) : oC(this.db)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L584-L598` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L197-L198) · [Before (L584-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L584-L598)

```diff
-       return !1
-     }
- 
-     function nW(WW, iW, OW, NW) {
-       const PW = new mW,
-         LW = new EW;
-       return LW.lineIndex = -1, LW.lines = WW.split("\n"), HW(LW, PW, NW), PW.process(iW, OW, NW)
-     }
- 
-     function uW(WW, iW) {
-       const OW = WW.defines,
-         mW = {};
-       for (const EW of OW) {
-         const WW = EW.replace("#define", "").replace(";", "").trim().split(" ");
-         mW[WW[0]] = WW.length > 1 ? WW[1] : ""
+       fail(CC) {
+         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", CC), this.dropTails())
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L600-L642` → after: `L200-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L200-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L200-L210) · [Before (L600-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L600-L642)

```diff
-       return 0 === WW.processor?.shaderLanguage && (mW.GL_ES = "true"), mW.__VERSION__ = WW.version, mW[WW.platformName] = "true", (0, lW.k)(mW, iW?.isNDCHalfZRange, iW?.nmW, iW?.useExactSrgbConversions), mW
-     }
- 
-     function oW(WW, iW, OW) {
-       let mW;
-       for (MW.length = 0; null !== (mW = jW.exec(WW));) MW.push(mW);
-       let EW = [WW],
-         NW = !1;
-       for (const LW of MW) {
-         let WW = LW[1];
-         if (-1 !== WW.indexOf("__decl__") && (WW = WW.replace(UW, ""), iW.supportsUniformBuffers && (WW = WW.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), WW += "Declaration"), !iW.includesShadersStore[WW]) {
-           const mW = iW.shadersRepository + "ShadersInclude/" + WW + ".fx";
-           return void dW.loadFile(mW, (mW => {
-             iW.includesShadersStore[WW] = mW, oW(EW.join(""), iW, OW)
-           }))
-         } {
- ... (27 more removed lines; see GitHub link above)
+       dropTails() {
+         if (null === this.db || 0 === this.tailRecordings.size) return;
+         const CC = CC => {
+           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", CC)
+         };
+         try {
+           const DC = this.db.transaction(["domTail"], "readwrite");
+           for (const CC of this.tailRecordings) DC.objectStore("domTail").delete(KC(CC));
+           AC(DC).catch(CC)
+         } catch (DC) {
+           CC(DC)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L645-L651` → after: `L213-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L213-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L213-L247) · [Before (L645-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L645-L651)

```diff
-       MW.length = 0;
-       const PW = EW.join("");
-       NW ? oW(PW.toString(), iW, OW) : OW(PW)
-     }
-     const dW = {
-       loadFile: (WW, iW, OW, mW, EW, NW) => {
-         throw (0, xW.o)("FileTools")
+       open() {
+         return this.opening ??= new Promise(((CC, DC) => {
+           const lC = indexedDB.open(oC.l, 4);
+           lC.onupgradeneeded = CC => {
+             const DC = lC.result;
+             CC.oldVersion < 1 && (DC.createObjectStore("recordings", {
+               keyPath: "recordingId"
+             }), DC.createObjectStore("videoHeaders", {
+               keyPath: ["recordingId", "segmentId"]
+             }), DC.createObjectStore("videoChunks", {
+               keyPath: ["recordingId", "segmentId", "index"]
+             }), DC.createObjectStore("videoSequences", {
+               keyPath: ["recordingId", "segmentId"]
+             }), DC.createObjectStore("telemetry", {
+               keyPath: ["recordingId", "sequence"]
+             })), CC.oldVersion < 2 && DC.createObjectStore("videoProgress", {
+ ... (19 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L655` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L251) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L655)

```diff
-   41412: (WW, iW, OW) => {
+   41991: (CC, DC, lC) => {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L658-L661` → after: `L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L255) · [Before (L658-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L658-L661)

```diff
-       h: () => NW,
-       k: () => LW,
-       l: () => PW,
-       p: () => cW
+       i: () => KC
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L663-L664` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L257-L258) · [Before (L663-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L663-L664)

```diff
-     var mW = OW(41415);
-     const EW = {};
+     var oC = lC(41986);
+     const aC = new TextEncoder;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L667-L673` → after: `L261-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L261-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L261-L263) · [Before (L667-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L667-L673)

```diff
-       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (iW ? iW + "\n" : "") + WW
-     }
- 
-     function PW(WW, iW, OW, NW, PW, LW, cW) {
-       const wW = cW || EW.loadFile;
-       if (!wW) throw (0, mW.o)("FileTools");
-       return wW(WW, iW, OW, NW, PW, LW)
+       return new Blob([aC.encode(`${JSON.stringify(CC)}\n`), DC], {
+         type: "text/plain"
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L675-L680` → after: `L265-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L265-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L265-L306) · [Before (L675-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L675-L680)

```diff
- 
-     function LW(WW, iW, OW, mW) {
-       if (WW) return iW ? WW.IS_NDC_HALF_ZRANGE = "" : delete WW.IS_NDC_HALF_ZRANGE, OW ? WW.USE_REVERSE_DEPTHBUFFER = "" : delete WW.USE_REVERSE_DEPTHBUFFER, void(mW ? WW.USE_EXACT_SRGB_CONVERSIONS = "" : delete WW.USE_EXACT_SRGB_CONVERSIONS);
-       {
-         let WW = "";
-         return iW && (WW += "#define IS_NDC_HALF_ZRANGE"), OW && (WW && (WW += "\n"), WW += "#define USE_REVERSE_DEPTHBUFFER"), mW && (WW && (WW += "\n"), WW += "#define USE_EXACT_SRGB_CONVERSIONS"), WW
+     class AC {
+       constructor(CC, DC) {
+         let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
+         this.token = CC, this.relay = DC, this.nowMs = lC, this.refused = !1, this.skipUntilMs = 0
+       }
+       async send(CC, DC, lC, aC, AC) {
+         if (this.goesDirect(DC, lC)) return null;
+         const KC = PC({
+             token: this.token,
+             contentType: lC,
+             target: CC
+           }, DC),
+           LC = {
+             method: "POST",
+             headers: {
+               "Content-Type": "text/plain"
+ ... (26 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L684-L724` → after: `L310-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L310-L319) · [Before (L684-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L684-L724)

```diff
-     function cW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         mW = arguments.length > 3 ? arguments[3] : void 0;
-       switch (WW) {
-         case 3: {
-           const WW = new Int8Array(iW);
-           return mW && WW.set(new Int8Array(mW)), WW
-         }
-         case 0: {
-           const WW = new Uint8Array(iW);
-           return mW && WW.set(new Uint8Array(mW)), WW
-         }
-         case 4: {
-           const WW = "number" !== typeof iW ? new Int16Array(iW) : new Int16Array(OW ? iW / 2 : iW);
-           return mW && WW.set(new Int16Array(mW)), WW
-         }
- ... (25 more removed lines; see GitHub link above)
+     function KC(CC) {
+       return void 0 === (null === CC || void 0 === CC ? void 0 : CC.relay) ? null : new AC(CC.token, CC.relay)
+     }
+     class LC {
+       constructor() {
+         this.relays = new Map
+       }
+       for (CC) {
+         let DC = this.relays.get(CC.recordingId);
+         return void 0 === DC && (DC = KC(CC.partJoiner), this.relays.set(CC.recordingId, DC)), DC
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L730` → after: `L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L323) · [Before (L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L730)

```diff
-   41415: (WW, iW, OW) => {
+   42013: (CC, DC, lC) => {
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L733-L735` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L327) · [Before (L733-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L733-L735)

```diff
-       h: () => tW,
-       k: () => cW,
-       o: () => EW
+       i: () => LC
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L737` → after: `L329-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L329-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L329-L332) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L737)

```diff
-     const mW = {};
+     var oC = lC(41986),
+       aC = lC(1331),
+       PC = lC(41993);
+     const AC = 1024;
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L740` → after: `L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L335) · [Before (L740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L740)

```diff
-       if (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || !mW[WW]) return mW[WW] = !0, `${WW} needs to be imported before as it contains a side-effect required by your code.`
+       return 6e4 + Math.ceil(CC / 16384 * 1e3)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L746-L773` → after: `L338-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L338-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L338-L346) · [Before (L746-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L746-L773)

```diff
-     function cW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       const mW = function() {
-         if ((OW || PW) && 0 === LW) {
-           const OW = `${WW}.${iW}`;
-           NW[OW] || (NW[OW] = !0, console.warn(`[Babylon.js] ${OW}() requires a side-effect import. See: https://doc.babylonjs.com/setup/treeshaking`))
-         }
-       };
-       return mW.__isSideEffectStub = !0, mW
-     }
- 
-     function wW(WW) {
-       return !!WW && !WW.__isSideEffectStub
-     }
- 
-     function tW(WW, iW) {
- ... (12 more removed lines; see GitHub link above)
+     function LC(CC, DC, lC) {
+       const aC = new FormData;
+       let PC = DC.byteLength + AC;
+       for (const [AC, KC] of Object.entries(CC.fields)) aC.append(AC, KC), PC += (0, oC.j)(AC) + (0, oC.j)(KC);
+       return aC.append("file", new Blob([DC], {
+         type: lC
+       })), {
+         form: aC,
+         byteLength: PC
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L782-L783` → after: `L350-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L350-L351) · [Before (L782-L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L782-L783)

```diff
-     function EW() {
-       return "undefined" !== typeof navigator
+     function vC(CC, DC, lC) {
+       return new PC.d(`Segment ${CC} failed with ${DC}${null===lC?"":` (${lC})`}`, DC, lC)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L786-L787` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L354-L355) · [Before (L786-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L786-L787)

```diff
-     function NW() {
-       return "undefined" !== typeof document
+     function bC(CC) {
+       if (CC < 200 || CC > 299) throw vC("POST", CC, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L790-L794` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L358-L359) · [Before (L790-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L790-L794)

```diff
-     function PW(WW) {
-       let iW = "",
-         OW = WW.firstChild;
-       for (; OW;) 3 === OW.nodeType && (iW += OW.textContent), OW = OW.nextSibling;
-       return iW
+     function cC(CC, DC) {
+       if ((CC < 200 || CC > 299) && (!DC || 412 !== CC)) throw vC("PUT", CC, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L796-L822` → after: `L361-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L361-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L361-L368) · [Before (L796-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L796-L822)

```diff
-     OW.d(iW, {
-       c: () => PW,
-       f: () => NW,
-       i: () => EW,
-       j: () => mW
-     })
-   },
-   41566: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => mW,
-       g: () => EW,
-       j: () => NW
-     });
-     class mW extends Error {}
-     mW._setPrototypeOf = Object.setPrototypeOf || ((WW, iW) => (WW.__proto__ = iW, WW));
-     const EW = {
- ... (11 more removed lines; see GitHub link above)
+     async function hC(CC) {
+       var DC, lC;
+       if (CC.ok) return null;
+       let oC;
+       try {
+         oC = await CC.text()
+       } catch (aC) {
+         return console.warn("Session replay couldn't read storage's error answer", aC), null
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L825-L855` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L372-L376) · [Before (L825-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L825-L855)

```diff
-   },
-   41558: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => uW,
-       f: () => sW,
-       i: () => JW,
-       l: () => HW,
-       o: () => yW,
-       s: () => SW,
-       v: () => YW,
-       z: () => gW,
-       D: () => TW,
-       H: () => MW
-     });
-     var mW = OW(41564),
-       EW = OW(41406),
- ... (15 more removed lines; see GitHub link above)
+     class kC {
+       constructor(CC) {
+         var DC;
+         let lC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         this.segmentUploadUrl = CC, this.deadline = void 0, this.relay = void 0, this.deadline = lC.deadline, this.relay = null !== (DC = lC.relay) && void 0 !== DC ? DC : null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L857-L860` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L378-L379) · [Before (L857-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L857-L860)

```diff
-     }
-     class UW extends LW.j {
-       constructor(WW, iW) {
-         super(WW, LW.g.RequestFileError), this.request = iW, this.name = "RequestFileError", LW.c._setPrototypeOf(this, UW.prototype)
+       requestPutUrl(CC) {
+         return this.presign(CC)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L862-L865` → after: `L381-L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L381-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L381-L382) · [Before (L862-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L862-L865)

```diff
-     }
-     class kW extends LW.j {
-       constructor(WW, iW) {
-         super(WW, LW.g.ReadFileError), this.file = iW, this.name = "ReadFileError", LW.c._setPrototypeOf(this, kW.prototype)
+       requestPostTargets(CC) {
+         return this.presign(CC)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L867-L992` → after: `L384-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L384-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L384-L388) · [Before (L867-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L867-L992)

```diff
-     }
-     const sW = {
-         DefaultRetryStrategy: class {
-           static ExponentialBackoff() {
-             let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 3,
-               iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 500;
-             return (OW, mW, EW) => 0 !== mW.status || EW >= WW || -1 !== OW.indexOf("file:") ? -1 : Math.pow(2, EW) * iW
-           }
-         }.ExponentialBackoff(),
-         BaseUrl: "",
-         CorsBehavior: "anonymous",
-         PreprocessUrl: WW => WW,
-         ScriptBaseUrl: "",
-         ScriptPreprocessUrl: WW => WW,
-         CleanUrl: WW => WW = WW.replace(/#/gm, "%23")
-       },
- ... (110 more removed lines; see GitHub link above)
+       async presign(CC) {
+         const DC = await fetch(this.segmentUploadUrl, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L994-L1071` → after: `L390-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L390-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L390-L402) · [Before (L994-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L994-L1071)

```diff
-           TW = () => {
-             EW && EW.loadImage(NW, bW)
-           };
-         if (!kW && !SW && EW && EW.enableTexturesOffline) EW.open(TW, YW);
-         else {
-           if (-1 !== NW.indexOf("file:")) {
-             const WW = decodeURIComponent(NW.substring(5).toLowerCase());
-             if (PW.FilesToLoad[WW] && "undefined" !== typeof URL) {
-               try {
-                 let iW;
-                 try {
-                   iW = URL.createObjectURL(PW.FilesToLoad[WW])
-                 } catch (JW) {
-                   iW = URL.createObjectURL(PW.FilesToLoad[WW])
-                 }
-                 bW.src = iW, xW = !0
- ... (62 more removed lines; see GitHub link above)
+           body: JSON.stringify(CC),
+           signal: this.signal(6e4)
+         });
+         if (!DC.ok) throw new PC.d(`Segment presign failed with ${DC.status}`, DC.status);
+         return await DC.json()
+       }
+       async put(CC, DC, lC, aC) {
+         const PC = await this.sendThroughRelay({
+           method: "PUT",
+           url: CC,
+           ifNoneMatch: aC
+         }, DC, lC);
+         if (null !== PC) return void cC(PC, aC);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1073-L1127` → after: `L404-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L404-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L404-L409) · [Before (L1073-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1073-L1127)

```diff
-             onCompleteObservable: new NW.e,
-             abort: () => lW = !0
-           },
-           bW = () => {
-             let WW, NW = new mW.c,
-               PW = null;
-             const wW = () => {
-               NW && (OW && NW.removeEventListener("progress", OW), WW && NW.removeEventListener("readystatechange", WW), NW.removeEventListener("loadend", bW))
-             };
-             let bW = () => {
-               wW(), AW.onCompleteObservable.notifyObservers(AW), AW.onCompleteObservable.clear(), OW = void 0, WW = null, bW = null, cW = void 0, tW = void 0, iW = void 0
-             };
-             AW.abort = () => {
-               lW = !0, bW && bW(), NW && NW.readyState !== (XMLHttpRequest.DONE || 4) && NW.abort(), null !== PW && (clearTimeout(PW), PW = null), NW = null
-             };
-             const jW = WW => {
- ... (39 more removed lines; see GitHub link above)
+             method: "PUT",
+             headers: {
+               "Content-Type": lC,
+               ...aC ? {
+                 "If-None-Match": "*"
+               } : {}
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1129-L1140` → after: `L411-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L411-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L411-L423) · [Before (L1129-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1129-L1140)

```diff
-             EW = () => {
-               PW && PW.loadFile(sW.BaseUrl + WW, (WW => {
-                 !lW && iW && iW(WW), AW.onCompleteObservable.notifyObservers(AW)
-               }), OW ? WW => {
-                 !lW && OW && OW(WW)
-               } : void 0, mW, LW)
-             };
-           PW.open(EW, mW)
-         } else bW();
-         return AW
-       },
-       JW = WW => {
+             body: DC,
+             signal: this.signal(KC(DC.byteLength))
+           },
+           LC = DC.byteLength <= oC.d ? await oC.f.fetch(CC, AC, DC.byteLength, lC) : await fetch(CC, AC);
+         cC(LC.status, aC, await hC(LC))
+       }
+       async post(CC, DC, lC) {
+         const aC = await this.sendThroughRelay({
+           method: "POST",
+           url: CC.url,
+           fields: CC.fields
+         }, DC, lC);
+         if (null !== aC) return void bC(aC);
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1142-L1186` → after: `L425-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L425-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L425-L440) · [Before (L1142-L1186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1142-L1186)

```diff
-           match: iW,
-           type: OW
-         } = nW(WW);
-         if (iW) return OW || void 0;
-         const mW = WW.lastIndexOf(".");
-         switch (WW.substring(mW + 1).toLowerCase()) {
-           case "glb":
-             return "model/gltf-binary";
-           case "bin":
-             return "application/octet-stream";
-           case "uH":
-             return "model/gltf+json";
-           case "jpg":
-           case "jpeg":
-             return "image/jpeg";
-           case "png":
- ... (29 more removed lines; see GitHub link above)
+           form: PC,
+           byteLength: AC
+         } = LC(CC, DC, lC), vC = {
+           method: "POST",
+           body: PC,
+           signal: this.signal(KC(AC))
+         }, cC = AC <= oC.d ? await oC.f.fetch(CC.url, vC, AC, lC) : await fetch(CC.url, vC);
+         bC(cC.status, await hC(cC))
+       }
+       async sendThroughRelay(CC, DC, lC) {
+         return null === this.relay ? null : await this.relay.send(CC, DC, lC, this.signal(KC(DC.byteLength)), this.deadline)
+       }
+       signal(CC) {
+         const DC = (0, aC.u)(CC);
+         return void 0 === this.deadline ? DC : (0, aC.m)([this.deadline, DC])
+       }
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1188-L1224` → after: `L442-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L442-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L442-L446) · [Before (L1188-L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1188-L1224)

```diff
-     const oW = WW => (0, cW.f)(WW.split(",")[1]);
-     let dW;
-     const eW = (WW, iW, OW, mW, EW, NW, PW, LW, cW, wW) => {
-       dW = {
-         DecodeBase64UrlToBinary: WW,
-         DecodeBase64UrlToString: iW,
-         DefaultRetryStrategy: OW.DefaultRetryStrategy,
-         BaseUrl: OW.BaseUrl,
-         CorsBehavior: OW.CorsBehavior,
-         PreprocessUrl: OW.PreprocessUrl,
-         IsBase64DataUrl: mW,
-         IsFileURL: EW,
-         LoadFile: NW,
-         LoadImage: PW,
-         ReadFile: LW,
-         RequestFile: cW,
- ... (21 more removed lines; see GitHub link above)
+     class QC {
+       async requestPutUrl(CC) {
+         return {
+           uploadUrl: "",
+           ifNoneMatch: !1
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1226-L1231` → after: `L448-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L448-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L448-L457) · [Before (L1226-L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1226-L1231)

```diff
-       }), Object.defineProperty(dW, "CorsBehavior", {
-         get: function() {
-           return OW.CorsBehavior
-         },
-         set: function(WW) {
-           OW.CorsBehavior = WW
+       }
+       async requestPostTargets(CC) {
+         return {
+           targets: Array.from({
+             length: CC.parts.count
+           }, (() => ({
+             url: "",
+             fields: {}
+           }))),
+           expiresInSecs: 900
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1233-L1238` → after: `L459-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L459-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L459-L465) · [Before (L1233-L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1233-L1238)

```diff
-       })
-     };
-     let vW = !1;
- 
-     function gW() {
-       vW || (vW = !0, eW(uW, oW, sW, HW, hW, yW, SW, YW, TW, MW), tW.e.loadFile = yW, tW.e.loadImage = SW, ZW.j.loadFile = yW)
+       }
+       put() {
+         return Promise.resolve()
+       }
+       post() {
+         return Promise.resolve()
+       }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1241` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L468) · [Before (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1241)

```diff
-   41586: (WW, iW, OW) => {
+   41974: (CC, DC, lC) => {
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1243-L1245` → after: `L470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L470) · [Before (L1243-L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1243-L1245)

```diff
-       d: () => LW,
-       h: () => NW,
-       k: () => PW
+       d: () => AC
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1247` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L472-L473) · [Before (L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1247)

```diff
-     let mW = null;
+     var oC = lC(37970),
+       aC = lC.n(oC);
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1250-L1283` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L476) · [Before (L1250-L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1250-L1283)

```diff
-       if (mW) return mW;
-       const WW = new ArrayBuffer(4),
-         iW = new Float32Array(WW),
-         OW = new Uint32Array(WW),
-         EW = new Uint32Array(512),
-         NW = new Uint32Array(512);
-       for (let mW = 0; mW < 256; ++mW) {
-         const WW = mW - 127;
-         WW < -24 ? (EW[mW] = 0, EW[256 | mW] = 32768, NW[mW] = 24, NW[256 | mW] = 24) : WW < -14 ? (EW[mW] = 1024 >> -WW - 14, EW[256 | mW] = 1024 >> -WW - 14 | 32768, NW[mW] = -WW - 1, NW[256 | mW] = -WW - 1) : WW <= 15 ? (EW[mW] = WW + 15 << 10, EW[256 | mW] = WW + 15 << 10 | 3 … [truncated]
-       }
-       const PW = new Uint32Array(2048),
-         LW = new Uint32Array(64),
-         cW = new Uint32Array(64);
-       for (let mW = 1; mW < 1024; ++mW) {
-         let WW = mW << 13,
-           iW = 0;
- ... (18 more removed lines; see GitHub link above)
+       return aC()('(()=>{var CC={14:(CC,DC,lC)=>{function oC(){return"object"===typeof process&&"object"===typeof process.versions&&"undefined"!==typeof process.versions.node}function aC(CC){return CC instanceof Uint8Array&&(!oC()||!Buffer.isBuffer(CC))}function PC(CC){return CC  … [truncated]
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1285-L1292` → after: `L478-L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L478-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L478-L550) · [Before (L1285-L1292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1285-L1292)

```diff
-     const NW = 65504;
- 
-     function PW(WW) {
-       const iW = EW();
-       iW.floatView[0] = WW;
-       const OW = iW.uint32View[0],
-         mW = OW >> 23 & 511;
-       return iW.baseTable[mW] + ((8388607 & OW) >> iW.shiftTable[mW])
+     class AC {
+       constructor() {
+         let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1e4;
+         this.quietMs = CC, this.worker = null, this.failure = null, this.nextId = 0, this.waiting = new Map, this.watchdog = null, this.rearmed = !1
+       }
+       pack(CC) {
+         return new Promise(((DC, lC) => {
+           var oC;
+           const aC = null !== (oC = this.worker) && void 0 !== oC ? oC : this.start();
+           if (null === aC) return void lC(this.failure);
+           const PC = this.nextId++;
+           this.waiting.set(PC, {
+             resolve: DC,
+             reject: lC
+           });
+           const AC = {
+ ... (57 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1296-L1297` → after: `L560-L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L560-L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L560-L564) · [Before (L1296-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1296-L1297)

```diff
-       const iW = EW();
-       return iW.uint32View[0] = iW.mantissaTable[iW.offsetTable[WW >> 10] + (1023 & WW)] + iW.exponentTable[WW >> 10], iW.floatView[0]
+       const DC = (new TextEncoder).encode(CC);
+       return {
+         bytes: (0, oC.e)(DC),
+         inflatedBytes: DC.byteLength
+       }
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1300` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L567) · [Before (L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1300)

```diff
-   41574: (WW, iW, OW) => {
+   41995: (CC, DC, lC) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1302-L1304` → after: `L569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L569) · [Before (L1302-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1302-L1304)

```diff
-       d: () => NW,
-       f: () => EW,
-       h: () => mW
+       d: () => PC
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1306-L1323` → after: `L571-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L571-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L571-L578) · [Before (L1306-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1306-L1323)

```diff
-     const mW = WW => {
-         const iW = ArrayBuffer.isView(WW) ? new Uint8Array(WW.buffer, WW.byteOffset, WW.byteLength) : new Uint8Array(WW);
-         return "function" === typeof iW.toBase64 ? iW.toBase64() : function(WW) {
-           const iW = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
-           let OW, mW, EW, NW, PW, LW, cW, wW = "",
-             tW = 0;
-           for (; tW < WW.length;) OW = WW[tW++], mW = tW < WW.length ? WW[tW++] : Number.NaN, EW = tW < WW.length ? WW[tW++] : Number.NaN, NW = OW >> 2, PW = (3 & OW) << 4 | mW >> 4, LW = (15 & mW) << 2 | EW >> 6, cW = 63 & EW, isNaN(mW) ? LW = cW = 64 : isNaN(EW) && (cW = 64), w … [truncated]
-           return wW
-         }(iW)
-       },
-       EW = WW => atob(WW),
-       NW = WW => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(WW).buffer : function(WW) {
-         const iW = EW(WW),
-           OW = iW.length,
-           mW = new Uint8Array(new ArrayBuffer(OW));
-         for (let EW = 0; EW < OW; EW++) mW[EW] = iW.charCodeAt(EW);
- ... (2 more removed lines; see GitHub link above)
+     const oC = 20;
+     let aC = Date.now() - performance.now();
+ 
+     function PC() {
+       const CC = performance.now(),
+         DC = Date.now();
+       return Math.abs(DC - (CC + aC)) > oC && (aC = DC - CC), CC + aC
+     }
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1325` → after: `L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L580) · [Before (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1325)

```diff
-   41420: (WW, iW, OW) => {
+   41976: (CC, DC, lC) => {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1327-L1328` → after: `L582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L582) · [Before (L1327-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1327-L1328)

```diff
-       d: () => EW,
-       g: () => PW
+       b: () => PC
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1330-L1339` → after: `L584-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L584-L585) · [Before (L1330-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1330-L1339)

```diff
-     let mW = [];
-     class EW {
-       static SetImmediate(WW) {
-         0 === mW.length && setTimeout((() => {
-           const WW = mW;
-           mW = [];
-           for (const iW of WW) iW()
-         }), 1), mW.push(WW)
-       }
-     }
+     var oC = lC(41980),
+       aC = lC(1321);
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1341-L1345` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L587-L590) · [Before (L1341-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1341-L1345)

```diff
-     function NW(WW, iW, OW) {
-       try {
-         if (WW()) return iW(), !0
-       } catch (mW) {
-         return OW?.(mW), !0
+     function PC() {
+       return {
+         segmentUploadUrl: `${aC.clientSideServerUrls.indexUrl}${oC.i}`,
+         manifestUrl: `${aC.clientSideServerUrls.indexUrl}${oC.f}`
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1360` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L594) · [Before (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1360)

```diff
-   41564: (WW, iW, OW) => {
+   41986: (CC, DC, lC) => {
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1362` → after: `L596-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L596-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L596-L598) · [Before (L1362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1362)

```diff
-       c: () => mW
+       d: () => oC,
+       f: () => PC,
+       j: () => aC
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1364` → after: `L600-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L600-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L600-L605) · [Before (L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1364)

```diff
-     class mW {
+     const oC = 32768;
+ 
+     function aC(CC) {
+       return (new TextEncoder).encode(CC).byteLength
+     }
+     const PC = new class {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1366-L1375` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L607) · [Before (L1366-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1366-L1375)

```diff
-         this._xhr = "undefined" !== typeof _native && _native.XMLHttpRequest ? new _native.XMLHttpRequest : new XMLHttpRequest, this._requestURL = ""
-       }
-       static get IsCustomRequestAvailable() {
-         return Object.keys(mW.CustomRequestHeaders).length > 0 || mW.CustomRequestModifiers.length > 0
-       }
-       static _CleanUrl(WW) {
-         return WW = (WW = WW.replace("file:http:", "http:")).replace("file:https:", "https:")
-       }
-       static _ShouldSkipRequestModifications(WW) {
-         return mW.SkipRequestModificationForBabylonCDN && (WW.includes("preview.babylonjs.com") || WW.includes("cdn.babylonjs.com"))
+         this.inFlightBytes = 0, this.inFlightLabels = new Map
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1377-L1392` → after: `L609-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L609-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L609-L613) · [Before (L1377-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1377-L1392)

```diff
-       static _CollectCustomizations(WW) {
-         const iW = {
-           ...arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {}
-         };
-         if (mW._ShouldSkipRequestModifications(WW)) return {
-           url: WW,
-           headers: iW
-         };
-         for (const EW in mW.CustomRequestHeaders) {
-           const WW = mW.CustomRequestHeaders[EW];
-           WW && (iW[EW] = WW)
-         }
-         const OW = {
-           setRequestHeader: (WW, OW) => {
-             iW[WW] = OW
-           }
+       async fetch(CC, DC, lC, oC) {
+         if (this.inFlightBytes + lC > 49152) return await fetch(CC, DC);
+         this.inFlightBytes += lC, this.countLabel(oC, 1);
+         const aC = () => {
+           this.inFlightBytes -= lC, this.countLabel(oC, -1)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1394-L1415` → after: `L615-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L615-L619) · [Before (L1394-L1415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1394-L1415)

```diff
-         for (const EW of mW.CustomRequestModifiers) {
-           if (mW._ShouldSkipRequestModifications(WW)) break;
-           const iW = EW(OW, WW);
-           "string" === typeof iW && (WW = iW)
-         }
-         return {
-           url: WW,
-           headers: iW
-         }
-       }
-       static async FetchAsync(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
-         const OW = iW.method ?? "GET";
-         if ("undefined" !== typeof fetch) {
-           const {
-             url: EW,
- ... (6 more removed lines; see GitHub link above)
+         let PC;
+         try {
+           PC = await fetch(CC, {
+             ...DC,
+             keepalive: !0
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1418-L1455` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L626) · [Before (L1418-L1455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1418-L1455)

```diff
-         return await new Promise(((EW, NW) => {
-           const PW = new mW;
-           PW.responseType = "arraybuffer", PW.addEventListener("readystatechange", (() => {
-             if (4 === PW.readyState)
-               if (PW.status >= 200 && PW.status < 300) {
-                 const WW = "undefined" !== typeof Headers ? new Headers : void 0,
-                   iW = PW.getResponseHeader("Content-Type");
-                 iW && WW && WW.set("Content-Type", iW), "undefined" !== typeof Response ? EW(new Response(PW.response, {
-                   status: PW.status,
-                   statusText: PW.statusText,
-                   headers: WW
-                 })) : EW({
-                   ok: !0,
-                   status: PW.status,
-                   statusText: PW.statusText,
-                   headers: {
- ... (22 more removed lines; see GitHub link above)
+         return aC(), PC
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1457-L1458` → after: `L628-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L628-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L628-L630) · [Before (L1457-L1458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1457-L1458)

```diff
-       get statusText() {
-         return this._xhr.statusText
+       isInFlight(CC) {
+         var DC;
+         return (null !== (DC = this.inFlightLabels.get(CC)) && void 0 !== DC ? DC : 0) > 0
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1460-L1461` → after: `L632-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L632-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L632-L636) · [Before (L1460-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1460-L1461)

```diff
-       get response() {
-         return this._xhr.response
+       sendBeacon(CC, DC) {
+         const lC = aC(DC);
+         return !(this.inFlightBytes + lC > 57344) && this.beaconSent(navigator.sendBeacon(CC, new Blob([DC], {
+           type: "text/plain"
+         })), lC)
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1463-L1464` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L638-L639) · [Before (L1463-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1463-L1464)

```diff
-       get responseURL() {
-         return this._xhr.responseURL
+       sendUploadBeacon(CC, DC, lC) {
+         return !(this.inFlightBytes + lC > 40960) && this.beaconSent(navigator.sendBeacon(CC, DC), lC)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1466-L1467` → after: `L641-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L641-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L641-L643) · [Before (L1466-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1466-L1467)

```diff
-       get responseText() {
-         return this._xhr.responseText
+       countLabel(CC, DC) {
+         var lC;
+         void 0 !== CC && this.inFlightLabels.set(CC, (null !== (lC = this.inFlightLabels.get(CC)) && void 0 !== lC ? lC : 0) + DC)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1469-L1470` → after: `L645-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L645-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L645-L648) · [Before (L1469-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1469-L1470)

```diff
-       get responseType() {
-         return this._xhr.responseType
+       beaconSent(CC, DC) {
+         return CC && (this.inFlightBytes += DC, setTimeout((() => {
+           this.inFlightBytes -= DC
+         }), 1e4)), CC
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1472-L1491` → after: `L650-L676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L650-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L650-L676) · [Before (L1472-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1472-L1491)

```diff
-       set responseType(WW) {
-         this._xhr.responseType = WW
-       }
-       get timeout() {
-         return this._xhr.timeout
-       }
-       set timeout(WW) {
-         this._xhr.timeout = WW
-       }
-       addEventListener(WW, iW, OW) {
-         this._xhr.addEventListener(WW, iW, OW)
-       }
-       removeEventListener(WW, iW, OW) {
-         this._xhr.removeEventListener(WW, iW, OW)
-       }
-       abort() {
- ... (4 more removed lines; see GitHub link above)
+     }
+   },
+   42003: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => AC
+     });
+     var oC = lC(41986),
+       aC = lC(1331);
+     const PC = 6e4;
+     async function AC(CC, DC) {
+       const lC = JSON.stringify(DC);
+       try {
+         const DC = await oC.f.fetch(CC, {
+           method: "POST",
+           headers: {
+             "Content-Type": "application/json"
+ ... (11 more added lines; see GitHub link above)
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1493-L1499` → after: `L678-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L678-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L678-L721) · [Before (L1493-L1499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1493-L1499)

```diff
-       open(WW, iW, OW) {
-         const {
-           url: EW,
-           headers: NW
-         } = mW._CollectCustomizations(iW, OW);
-         this._requestURL = mW._CleanUrl(EW), this._xhr.open(WW, this._requestURL, !0);
-         for (const mW in NW) this._xhr.setRequestHeader(mW, NW[mW])
+     }
+   },
+   42007: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => KC,
+       f: () => LC
+     });
+     var oC = lC(41986);
+     const aC = 16384,
+       PC = 100,
+       AC = (0, oC.j)(',"domSegments":[]');
+ 
+     function KC(CC, DC) {
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aC;
+       const {
+         domSegments: KC,
+ ... (28 more added lines; see GitHub link above)
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1501-L1502` → after: `L723-L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L723-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L723-L761) · [Before (L1501-L1502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1501-L1502)

```diff
-       setRequestHeader(WW, iW) {
-         this._xhr.setRequestHeader(WW, iW)
+       return cC.push(hC), cC
+     }
+ 
+     function LC(CC) {
+       let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aC;
+       return KC(CC, function(CC) {
+         var DC;
+         return [...CC.creatorGrants.map((CC => ({
+           list: "creatorGrants",
+           value: CC
+         }))), ...CC.manifest.games.map((CC => ({
+           list: "games",
+           value: CC
+         }))), ...CC.manifest.videoSegments.map((CC => ({
+           list: "videoSegments",
+           value: CC
+ ... (23 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1504-L1505` → after: `L763-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L763-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L763-L780) · [Before (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1504-L1505)

```diff
-       getResponseHeader(WW) {
-         return this._xhr.getResponseHeader(WW)
+     }
+   },
+   41980: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => KC,
+       f: () => aC,
+       h: () => PC,
+       i: () => oC,
+       k: () => AC
+     });
+     const oC = "/index/replay/segment-upload-url",
+       aC = "/index/replay/manifest";
+     const PC = 65536;
+ 
+     function AC(CC) {
+       return {
+ ... (2 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L1508` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/289.js#L783) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/289.js#L1508)

```diff
-     mW.CustomRequestHeaders = {}, mW.CustomRequestModifiers = new Array, mW.SkipRequestModificationForBabylonCDN = !0
+     const KC = 432e5
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (101 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L4)

```diff
-   41626: (WW, iW, OW) => {
+   42055: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L6-L26` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L7) · [Before (L6-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L6-L26)

```diff
-       b: () => NW
-     });
-     var mW = OW(39911),
-       EW = OW(38299);
-     class NW {
-       static Instantiate(WW) {
-         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[WW]) return this.RegisteredExternalClasses[WW];
-         const iW = (0, EW.d)(WW);
-         if (iW) return iW;
-         mW.b.Warn(WW + " not found, you may have missed an import.");
-         const OW = WW.split(".");
-         let NW = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
-         for (let mW = 0, EW = OW.length; mW < EW; mW++) NW = NW[OW[mW]];
-         return "function" !== typeof NW ? null : NW
-       }
-     }
- ... (5 more removed lines; see GitHub link above)
+       e: () => iv,
+       f: () => Wk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L28-L32` → after: `L9-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L9-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L9-L134) · [Before (L28-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L28-L32)

```diff
-     var mW = OW(41406);
-     class EW {
-       static get Now() {
-         return (0, mW.j)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
-       }
+     const oC = "0.9.4",
+       aC = {
+         DEBUG: !1,
+         LIB_VERSION: "1.438.7",
+         LIB_NAME: "web",
+         JS_SDK_VERSION: oC
+       };
+     var PC = aC;
+     const AC = "$early_access_features",
+       KC = "$active_feature_flags",
+       LC = "$feature_flag_details",
+       vC = "$feature_flag_errors",
+       bC = "$feature_flag_evaluated_at",
+       cC = "$feature_flag_request_id",
+       hC = "$minimal_flag_called_events",
+       kC = "$enabled_feature_flags",
+ ... (110 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L34-L35` → after: `L136-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L136-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L136-L142) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L34-L35)

```diff
-   },
-   41458: (WW, iW, OW) => {
+     const kl = function(CC) {
+         return CC.trim()
+       },
+       Ql = function(CC) {
+         return CC.replace(/^\$/, "")
+       };
+ 
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L37-L41` → after: `L144-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L144-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L144-L161) · [Before (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L37-L41)

```diff
-       let iW = 1;
-       do {
-         iW *= 2
-       } while (iW < WW);
-       return iW === WW
+       var DC;
+       const lC = [];
+       return null !== (DC = JSON.stringify(CC, (function(CC, DC) {
+         if ("bigint" == typeof DC) return DC.toString();
+         if ("function" != typeof DC && "symbol" != typeof DC) {
+           if (DC instanceof Error) return {
+             name: DC.name,
+             message: DC.message,
+             stack: DC.stack
+           };
+           if (DC && "object" == typeof DC) {
+             for (; lC.length > 0 && lC[lC.length - 1] !== this;) lC.pop();
+             if (lC.includes(DC)) return "[Circular]";
+             lC.push(DC)
+           }
+           return DC
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L44-L45` → after: `L190-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L190-L191) · [Before (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L44-L45)

```diff
-     function EW(WW, iW, OW) {
-       return WW * (1 - OW) + iW * OW
+     function Ml(CC) {
+       return null === CC || "object" != typeof CC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L48-L51` → after: `L194-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L194-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L194-L195) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L48-L51)

```diff
-     function NW(WW) {
-       const iW = PW(WW),
-         OW = LW(WW);
-       return iW - WW > WW - OW ? OW : iW
+     function Il(CC, DC) {
+       return {}.toString.call(CC) === `[object ${DC}]`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L55` → after: `L199-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L199-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L199-L208) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L55)

```diff
-       return WW--, WW |= WW >> 1, WW |= WW >> 2, WW |= WW >> 4, WW |= WW >> 8, WW |= WW >> 16, ++WW
+       switch ({}.toString.call(CC)) {
+         case "[object Error]":
+         case "[object Exception]":
+         case "[object DOMException]":
+         case "[object DOMError]":
+         case "[object WebAssembly.Exception]":
+           return !0;
+         default:
+           return tl(CC, Error)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L59` → after: `L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L212) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L59)

```diff
-       return WW |= WW >> 1, WW |= WW >> 2, WW |= WW >> 4, WW |= WW >> 8, (WW |= WW >> 16) - (WW >> 1)
+       return "u" > typeof Event && tl(CC, Event)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L63-L72` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L216-L219) · [Before (L63-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L63-L72)

```diff
-       let OW;
-       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
-         case 1:
-           OW = LW(WW);
-           break;
-         case 2:
-           OW = NW(WW);
-           break;
-         default:
-           OW = PW(WW)
+       try {
+         return CC instanceof DC
+       } catch (CC) {
+         return !1
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L76-L133` → after: `L222-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L222-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L222-L231) · [Before (L76-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L76-L133)

```diff
-     OW.d(iW, {
-       e: () => LW,
-       h: () => cW,
-       i: () => mW,
-       j: () => EW,
-       n: () => NW
-     })
-   },
-   41620: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => sW,
-       c: () => KW,
-       f: () => UW,
-       h: () => kW
-     });
-     var mW, EW = OW(38276),
- ... (42 more removed lines; see GitHub link above)
+     const Fl = [!0, "true", 1, "1", "yes"],
+       Jl = CC => hl(Fl, CC),
+       Ol = [!1, "false", 0, "0", "no"];
+ 
+     function Vl(CC, DC, lC, oC, aC, PC, AC) {
+       try {
+         var KC = CC[PC](AC),
+           LC = KC.value
+       } catch (CC) {
+         return void lC(CC)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L135-L136` → after: `L233-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L233-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L233-L251) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L135-L136)

```diff
-       static get DefaultRetryStrategy() {
-         return xW.f.DefaultRetryStrategy
+       KC.done ? DC(LC) : Promise.resolve(LC).then(oC, aC)
+     }
+ 
+     function Hl(CC) {
+       return function() {
+         var DC = this,
+           lC = arguments;
+         return new Promise((function(oC, aC) {
+           var PC = CC.apply(DC, lC);
+ 
+           function AC(CC) {
+             Vl(PC, oC, aC, AC, KC, "next", CC)
+           }
+ 
+           function KC(CC) {
+             Vl(PC, oC, aC, AC, KC, "throw", CC)
+ ... (3 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L138-L139` → after: `L253-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L253-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L253-L279) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L138-L139)

```diff
-       static set DefaultRetryStrategy(WW) {
-         xW.f.DefaultRetryStrategy = WW
+     }
+     const Wl = ["amazonbot", "amazonproductbot", "app.hypefactors.com", "applebot", "archive.org_bot", "awariobot", "backlinksextendedbot", "baiduspider", "bingbot", "bingpreview", "chrome-lighthouse", "dataforseobot", "deepscan", "duckduckbot", "facebookexternal", "facebookcatal … [truncated]
+       ml = new Map,
+       fl = function(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+         if (!CC) return !1;
+         const lC = function(CC, DC) {
+             let lC = "";
+             for (let oC = 0; DC.length > oC; oC++) {
+               const CC = DC[oC];
+               lC += CC.length + ":" + CC
+             }
+             return CC.length + ":" + CC + "|" + DC.length + ":" + lC
+           }(CC, DC),
+           oC = ml.get(lC);
+         if (void 0 !== oC) return oC;
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L141-L142` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L281-L283) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L141-L142)

```diff
-       static get CorsBehavior() {
-         return xW.f.CorsBehavior
+       _applyRefill(CC, DC) {
+         const lC = Math.floor((DC - CC.lastAccess) / this._refillInterval);
+         lC > 0 && (CC.tokens = Math.min(CC.tokens + lC * this._refillRate, this._bucketSize), CC.lastAccess = CC.lastAccess + lC * this._refillInterval)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L144-L145` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L285-L293) · [Before (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L144-L145)

```diff
-       static set CorsBehavior(WW) {
-         xW.f.CorsBehavior = WW
+       consumeRateLimit(CC) {
+         var DC;
+         const lC = Date.now(),
+           oC = String(CC);
+         let aC = this._buckets[oC];
+         return aC ? this._applyRefill(aC, lC) : (aC = {
+           tokens: this._bucketSize,
+           lastAccess: lC
+         }, this._buckets[oC] = aC), 0 === aC.tokens || (aC.tokens--, 0 === aC.tokens && (null === (DC = this._onBucketRateLimited) || void 0 === DC || DC.call(this, CC)), 0 === aC.tokens)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L147-L148` → after: `L295-L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L295-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L295-L296) · [Before (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L147-L148)

```diff
-       static get UseFallbackTexture() {
-         return ZW.d.UseFallbackTexture
+       stop() {
+         this._buckets = {}
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L150-L151` → after: `L298-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L298-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L298-L484) · [Before (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L150-L151)

```diff
-       static set UseFallbackTexture(WW) {
-         ZW.d.UseFallbackTexture = WW
+     };
+     const zl = "Mobile",
+       Yl = "Android",
+       Nl = "Tablet",
+       pl = "Android Tablet",
+       Co = "iPad",
+       Do = "Apple Watch",
+       oo = "Safari",
+       ao = "BlackBerry",
+       Po = "Samsung Internet",
+       Ao = "Chrome",
+       Ko = "Chrome iOS",
+       Lo = "Internet Explorer",
+       vo = "Internet Explorer Mobile",
+       bo = "Opera",
+       co = "Microsoft Edge",
+ ... (171 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L153-L154` → after: `L486-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L486-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L486-L495) · [Before (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L153-L154)

```diff
-       static get RegisteredExternalClasses() {
-         return AW.b.RegisteredExternalClasses
+       return DC
+     }
+ 
+     function Aa(CC, DC) {
+       if (!DC) return CC;
+       let lC = [];
+       try {
+         lC = Object.keys(DC)
+       } catch (CC) {
+         lC = []
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L156-L157` → after: `L497-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L497-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L497-L509) · [Before (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L156-L157)

```diff
-       static set RegisteredExternalClasses(WW) {
-         AW.b.RegisteredExternalClasses = WW
+       for (const oC of lC) {
+         let lC;
+         try {
+           lC = DC[oC]
+         } catch (CC) {
+           lC = aa
+         }
+         Object.defineProperty(CC, oC, {
+           value: lC,
+           enumerable: !0,
+           writable: !0,
+           configurable: !0
+         })
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L159-L160` → after: `L511-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L511-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L511-L524) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L159-L160)

```diff
-       static get fallbackTexture() {
-         return ZW.d.FallbackTexture
+       return CC
+     }
+     Date, Date;
+     const Ka = 3e5;
+     var La = class {
+       record(CC) {
+         if ("too-large" === CC.kind) return;
+         if ("retry-later" !== CC.kind) return void this.reset();
+         if (!CC.retryAfterMs) return;
+         const DC = this.isOpen(),
+           lC = Date.now(),
+           oC = Math.min(CC.retryAfterMs, Ka);
+         if (!DC) return this._installedAt = lC, void(this._until = lC + oC);
+         this._until = Math.max(this._until, Math.min(lC + oC, this._installedAt + Ka))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L162-L163` → after: `L526-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L526-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L526-L530) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L162-L163)

```diff
-       static set fallbackTexture(WW) {
-         ZW.d.FallbackTexture = WW
+       remainingMs() {
+         const CC = Date.now();
+         if (this._installedAt - 5e3 > CC) return this.reset(), 0;
+         const DC = Math.min(Ka, Math.max(0, this._until - CC));
+         return 0 === DC && this.reset(), DC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L165-L167` → after: `L532-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L532-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L532-L533) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L165-L167)

```diff
-       static FetchToRef(WW, iW, OW, mW, EW, NW) {
-         const PW = 4 * ((Math.abs(WW) * OW % OW | 0) + (Math.abs(iW) * mW % mW | 0) * OW);
-         NW.r = EW[PW] / 255, NW.g = EW[PW + 1] / 255, NW.b = EW[PW + 2] / 255, NW.a = EW[PW + 3] / 255
+       isOpen() {
+         return this.remainingMs() > 0
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L169-L170` → after: `L535-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L535-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L535-L536) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L169-L170)

```diff
-       static Mix(WW, iW, OW) {
-         return 0
+       reset() {
+         this._until = 0, this._installedAt = 0
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L172-L173` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L538-L539) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L172-L173)

```diff
-       static Instantiate(WW) {
-         return AW.b.Instantiate(WW)
+       constructor() {
+         this._until = 0, this._installedAt = 0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L175-L176` → after: `L541-L570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L541-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L541-L570) · [Before (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L175-L176)

```diff
-       static SetImmediate(WW) {
-         lW.d.SetImmediate(WW)
+     };
+     const va = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
+ 
+     function ba(CC, DC) {
+       return "string" == typeof(lC = CC) && va.test(lC) ? CC : DC();
+       var lC
+     }
+ 
+     function ca(CC, DC) {
+       const lC = new Error(DC);
+       try {
+         Object.defineProperty(lC, "name", {
+           value: CC,
+           writable: !0,
+           enumerable: !0,
+           configurable: !0
+ ... (14 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L178-L179` → after: `L572-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L572-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L572-L637) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L178-L179)

```diff
-       static IsExponentOfTwo(WW) {
-         return !0
+     }
+ 
+     function Qa(CC, DC) {
+       const lC = setTimeout(CC, DC);
+       return null != lC && lC.unref && (null == lC || lC.unref()), lC
+     }
+ 
+     function ra(CC, DC, lC) {
+       return ya.apply(this, arguments)
+     }
+ 
+     function ya() {
+       return (ya = Hl((function*(CC, DC, lC) {
+         let oC;
+         try {
+           return yield Promise.race([CC, new Promise(((CC, aC) => {
+ ... (50 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L181-L182` → after: `L639-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L639-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L639-L649) · [Before (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L181-L182)

```diff
-       static FloatRound(WW) {
-         return Math.fround(WW)
+       return lC
+     }
+ 
+     function Ea(CC) {
+       for (var DC = 1; arguments.length > DC; DC++) {
+         var lC = null != arguments[DC] ? arguments[DC] : {};
+         DC % 2 ? Ra(Object(lC), !0).forEach((function(DC) {
+           Xa(CC, DC, lC[DC])
+         })) : Object.getOwnPropertyDescriptors ? Object.defineProperties(CC, Object.getOwnPropertyDescriptors(lC)) : Ra(Object(lC)).forEach((function(DC) {
+           Object.defineProperty(CC, DC, Object.getOwnPropertyDescriptor(lC, DC))
+         }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L184-L186` → after: `L651-L693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L651-L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L651-L693) · [Before (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L184-L186)

```diff
-       static GetFilename(WW) {
-         const iW = WW.lastIndexOf("/");
-         return iW < 0 ? WW : WW.substring(iW + 1)
+       return CC
+     }
+     let xa, na, wa, ua;
+ 
+     function ja(CC) {
+       var DC;
+       const lC = globalThis._posthogChunkIds,
+         oC = globalThis._debugIds;
+       if (!lC && !oC) return;
+       const aC = lC ? Object.keys(lC) : [],
+         PC = oC ? Object.keys(oC) : [];
+       if (ua && Sa(lC, aC, na) && Sa(oC, PC, wa)) return ua;
+       na = lC ? Ea({}, lC) : void 0, wa = oC ? Ea({}, oC) : void 0, ua = {}, null !== (DC = xa) && void 0 !== DC || (xa = {});
+       const AC = (DC, lC) => {
+         for (const aC of DC) {
+           const DC = lC[aC];
+ ... (27 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L188-L191` → after: `L695-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L695-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L695-L707) · [Before (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L188-L191)

```diff
-       static GetFolderPath(WW) {
-         let iW = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         const OW = WW.lastIndexOf("/");
-         return OW < 0 ? iW ? WW : "" : WW.substring(0, OW + 1)
+       buildFromUnknown(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const lC = DC && DC.mechanism || {
+             handled: !0,
+             type: "generic"
+           },
+           oC = this.buildCoercingContext(lC, DC, 0).apply(CC),
+           aC = this.buildParsingContext(DC),
+           PC = this.parseStacktrace(oC, aC);
+         return {
+           $exception_list: this.convertToExceptionList(PC, lC),
+           $exception_level: "error"
+         }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L193-L194` → after: `L709-L714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L709-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L709-L714) · [Before (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L193-L194)

```diff
-       static ToDegrees(WW) {
-         return 180 * WW / Math.PI
+       modifyFrames(CC) {
+         var DC = this;
+         return Hl((function*() {
+           for (const lC of CC) lC.stacktrace && lC.stacktrace.frames && Rl(lC.stacktrace.frames) && (lC.stacktrace.frames = yield DC.applyModifiers(lC.stacktrace.frames));
+           return CC
+         }))()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L196-L197` → after: `L716-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L716-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/290.js#L716-L723) · [Before (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/290.js#L196-L197)

```diff
-       static ToRadians(WW) {
-         return WW * Math.PI / 180
+       coerceFallback(CC) {
+         var DC;
+         return {
+           type: "Error",
+           value: "Unknown error",
+           stack: null === (DC = CC.syntheticException) || void 0 === DC ? void 0 : DC.stack,
+           synthetic: !0
+         }
```
