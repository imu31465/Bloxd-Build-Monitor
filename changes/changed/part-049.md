# Changed — Bundle Modifications Report (Part 049 / 134)

- **Updated at**: `2026-12-02T20:23 JST`
- **Part**: `49 / 134` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 048](part-048.md) · [Part 050 →](part-050.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 28. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L330-L399` → after: `L247-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L247-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L247-L300) · [Before (L330-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L330-L399)

```diff
-     function WF() {}
-     const tF = Object.freeze([0, 0, 0]),
-       KF = {
-         states: {
-           health: vF({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: vF({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (54 more removed lines; see GitHub link above)
+     function UV(VV, XV, PV) {
+       var tV, ZV;
+       const UV = null !== (tV = TV(VV.info)) && void 0 !== tV ? tV : {},
+         CV = "string" === typeof VV.name ? VV.name : "",
+         lV = UV.subtitle;
+       if (Array.isArray(UV.content) && 0 === UV.content.length && !(Array.isArray(lV) && lV.length > 0)) return null;
+       const EV = "number" === typeof VV.hideNameSeed ? VV.hideNameSeed : null,
+         OV = "" === CV || !0 === VV.mesh ? CV : (0, pV.c)(CV, !PV.canSeeRealPlayerNames, EV);
+       if (!OV && !UV.content) return null;
+       const FV = "string" === typeof VV.colour ? VV.colour : "default",
+         KV = Object.hasOwn(fV.y, FV) ? fV.y[FV] : void 0,
+         rV = UV.content ? (0, gV.h)(UV.content, gV.b.DEFAULT_FONT_SIZE, PV, KV) : [{
+           kind: "text",
+           text: OV,
+           size: gV.b.DEFAULT_FONT_SIZE,
+           colour: KV
+ ... (38 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L401-L460` → after: `L302-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L302-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L302-L386) · [Before (L401-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L401-L460)

```diff
-         events: {
-           hotbarSlotRequested: {
-             watch: () => () => {}
-           },
-           hotbarScrolled: {
-             watch: () => () => {}
-           },
-           hotbarDropRequested: {
-             watch: () => () => {}
-           },
-           inventoryDropRequested: {
-             watch: () => () => {}
-           },
-           numberKeyPressed: {
-             watch: () => () => {}
-           },
- ... (44 more removed lines; see GitHub link above)
+         JV = BV && sV(BV, "nametag") ? YV(BV) : 0,
+         NV = nV(null === DV || void 0 === DV ? void 0 : DV.height, jV),
+         RV = BV && sV(BV, "healthbar") ? YV(BV) : 0,
+         MV = "never" === (null !== (ZV = null === DV || void 0 === DV ? void 0 : DV.display) && void 0 !== ZV ? ZV : "onDamage") ? 0 : NV + RV,
+         AV = Math.max(GV.height, JV),
+         yV = Math.max(gV.b.VERTICAL_PADDING, MV, JV);
+       let xV = Math.max(hV.width, qV.width, GV.width);
+       if (BV) {
+         const VV = YV(BV) + gV.b.HORIZONTAL_PADDING / 2;
+         xV = Math.max(xV, Math.max(hV.width, qV.width) + gV.b.HORIZONTAL_PADDING + 2 * VV)
+       }
+       const HV = hV.height + qV.height + AV + yV,
+         mV = hV.width + gV.b.HORIZONTAL_PADDING,
+         VX = qV.width + gV.b.HORIZONTAL_PADDING,
+         XX = Math.max(mV, VX),
+         PX = (xV - XX) / 2,
+ ... (69 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L563` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L392) · [Before (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L563)

```diff
-   43355: (FF, jF, pF) => {
+   38804: (VV, XV, PV) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L565` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L394) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L565)

```diff
-       c: () => XF,
+       b: () => SV,
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L567-L569` → after: `L396-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L396-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L396-L401) · [Before (L567-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L567-L569)

```diff
-       g: () => QF,
-       i: () => OF,
-       j: () => hF
+       h: () => TV,
+       l: () => lV,
+       n: () => CV,
+       r: () => UV,
+       v: () => cV,
+       x: () => kV
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L571-L584` → after: `L403-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L403-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L403-L416) · [Before (L571-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L571-L584)

```diff
-     var HF = pF(41651),
-       oF = pF(1348),
-       vF = pF(2247),
-       WF = pF(2255),
-       tF = pF(4842),
-       KF = pF(39110),
-       zF = pF(1518),
-       CF = pF(38593),
-       qF = pF(6085),
-       gF = pF(3518),
-       iF = pF(43360),
-       lF = pF(43368),
-       sF = pF(43413);
-     let ZF = null;
+     var tV = PV(663),
+       pV = PV(396),
+       fV = PV(2452),
+       IV = PV(38806);
+     const SV = {
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         LINE_SPACING: 8,
+         EFFECT_ICON_SIZE: 70
+       },
+       gV = 41;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L587-L596` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L419) · [Before (L587-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L587-L596)

```diff
-       const jF = new Map,
-         pF = pF => {
-           if ("string" !== typeof pF) return;
-           let HF = jF.get(pF);
-           return void 0 === HF && (HF = FF(pF), void 0 !== HF && jF.set(pF, HF)), HF
-         };
-       return new Proxy({}, {
-         get: (FF, jF) => pF(jF),
-         has: (FF, jF) => void 0 !== pF(jF)
-       })
+       return `bolder ${VV}px 'Jetbrains Mono'`
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L600-L601` → after: `L423-L428`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L423-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L423-L428) · [Before (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L600-L601)

```diff
-       const jF = (0, tF.e)(FF);
-       return void 0 !== jF && (0, tF.g)(jF) === FF
+       return "object" === typeof VV && null !== VV
+     }
+ 
+     function cV(VV, XV) {
+       const PV = "number" === typeof VV ? VV : "string" === typeof VV ? Number(VV.replace("px", "")) : NaN;
+       return Number.isFinite(PV) && PV > 0 ? PV : XV
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L605-L622` → after: `L432-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L432-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L432-L433) · [Before (L605-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L605-L622)

```diff
-       var jF;
-       const pF = null === (jF = (0, CF.i)()) || void 0 === jF ? void 0 : jF.tables;
-       if (void 0 === pF || !JF(FF)) return;
-       const HF = {
-           displayName: pF.getDisplayName(FF)
-         },
-         oF = pF.getItemStat(FF, "description");
-       void 0 !== oF && null !== oF && (HF.description = oF);
-       const {
-         rootName: vF
-       } = pF.getMetaInfo(FF);
-       vF !== FF && (HF.rootName = vF);
-       const WF = pF.getItemStat(FF, "armourReduction");
-       return void 0 !== WF && null !== WF && (HF.armourReduction = WF), HF
-     }(0, CF.q)((FF => {
-       ZF = FF
- ... (2 more removed lines; see GitHub link above)
+       return ZV(VV) ? VV : void 0
+     }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L624-L625` → after: `L435-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L435-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L435-L437) · [Before (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L624-L625)

```diff
-     function hF() {
-       return Boolean(vF.c.get("useInventory") && vF.c.get("useFullInventory"))
+     function kV(VV) {
+       const XV = "number" === typeof VV ? tV.z[VV] : VV;
+       return "string" === typeof XV && Object.hasOwn(tV.l, XV) ? tV.l[XV] : void 0
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L627-L694` → after: `L439-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L439-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L439-L492) · [Before (L627-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L627-L694)

```diff
-     let bF = null;
-     const OF = {
-         inventory: function() {
-           const FF = sF.d.states.inventory;
-           let jF = null;
-           const pF = FF => {
-             var pF;
-             return null === FF.chest ? FF : ((null === (pF = jF) || void 0 === pF ? void 0 : pF.from) === FF && jF.chestVersion === (0, lF.d)() || (jF = {
-               from: FF,
-               chestVersion: (0, lF.d)(),
-               view: {
-                 ...FF,
-                 chest: (0, lF.o)(FF.chest)
-               }
-             }), jF.view)
-           };
- ... (52 more removed lines; see GitHub link above)
+ 
+     function LV(VV, XV) {
+       return "string" === typeof VV ? VV : ZV(VV) ? "string" === typeof VV.translationKey ? XV.translate(VV.translationKey, VV.params).map((VV => "string" === typeof VV ? VV : VV.icon)).join("") : "string" === typeof VV.entityName ? XV.shownPlayerName(VV.entityName) : "" : void 0 … [truncated]
+     }
+ 
+     function TV(VV, XV, PV, tV) {
+       if (!Array.isArray(VV)) return [];
+       const fV = [];
+       for (const jV of VV) {
+         var IV, gV;
+         if (ZV(jV) && "chatTag" in jV) {
+           fV.push({
+             kind: "rank",
+             rank: jV
+           });
+           continue
+ ... (38 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L741-L757` → after: `L495-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L495-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L495-L500) · [Before (L741-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L741-L757)

```diff
-       },
-       QF = {
-         enchantingOffer: sF.d.queries.enchantingOffer
-       }
-   },
-   38551: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => HF,
-       f: () => CF,
-       g: () => WF,
-       h: () => oF,
-       i: () => tF,
-       m: () => zF
-     });
-     class HF extends Error {
-       constructor() {
- ... (1 more removed lines; see GitHub link above)
+         fV.push({
+           kind: "text",
+           text: LV(VV, PV),
+           size: TV,
+           colour: wV
+         })
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L762` → after: `L506-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L506-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L506-L512) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L762)

```diff
-       return FF instanceof RangeError && /call stack/i.test(FF.message) || FF instanceof Error && "InternalError" === FF.name && /recursion/i.test(FF.message)
+       return void 0 !== VV && "rank" !== VV.kind
+     }
+ 
+     function nV(VV, XV) {
+       const PV = wV(VV),
+         tV = wV(XV);
+       return void 0 === VV && !tV || !PV && void 0 === XV ? 0 : PV !== tV ? .5 * SV.HORIZONTAL_PADDING : 0
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L767-L768` → after: `L516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L516) · [Before (L767-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L767-L768)

```diff
-       var jF;
-       return FF instanceof WebAssembly.RuntimeError || FF instanceof HF || oF(FF) && vF.test(null !== (jF = FF.stack) && void 0 !== jF ? jF : "")
+       return "rank" === VV.kind ? SV.DEFAULT_FONT_SIZE : VV.size
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L771-L773` → after: `L519-L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L519-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L519-L604) · [Before (L771-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L771-L773)

```diff
-     function tF(FF, jF) {
-       if (WF(FF)) throw FF;
-       console.error(jF, FF)
+     function sV(VV, XV, PV) {
+       return "icon" === VV.kind ? VV.size : "rank" === VV.kind ? VV.rank.icon === tV.q ? fV.d + SV.HORIZONTAL_PADDING : function(VV, XV) {
+         const PV = XV.rankIcon(VV.rank.icon);
+         return PV ? gV * (PV.width / PV.height) : gV
+       }(VV, PV) + SV.HORIZONTAL_PADDING : (PV.glyphsShown(VV.text), XV.font = jV(VV.size), XV.measureText(VV.text).width)
+     }
+ 
+     function YV(VV, XV, PV) {
+       if (0 === VV.length) return {
+         width: 0,
+         height: 0,
+         sizes: []
+       };
+       let tV = 0;
+       for (const IV of VV) tV = Math.max(tV, eV(IV));
+       const pV = [];
+ ... (70 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L776-L777` → after: `L607-L614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L607-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L607-L614) · [Before (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L776-L777)

```diff
-     function KF(FF, jF, pF, oF, vF) {
-       if (jF % oF !== 0 || jF + pF > FF.byteLength) throw new HF(`${vF}: ${pF} bytes at ${jF}, ${oF}-aligned, outside ${FF.byteLength} bytes of memory`)
+     function lV(VV, XV) {
+       for (const {
+           image: PV,
+           x: tV,
+           y: pV,
+           size: fV
+         }
+         of VV) XV.imageSmoothingEnabled = !1, XV.drawImage(PV, tV, pV, fV, fV)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L780-L781` → after: `L617-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L617-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L617-L621) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L780-L781)

```diff
-     function zF(FF, jF, pF, HF, oF) {
-       return 0 === pF ? null : (KF(jF, pF, HF * FF.BYTES_PER_ELEMENT, FF.BYTES_PER_ELEMENT, oF), new FF(jF, pF, HF))
+     function EV(VV, XV, PV, tV, pV, fV, IV) {
+       const gV = SV.TEXT_SHADOW_WIDTH;
+       for (const SV of [-1, 1])
+         for (const fV of [-1, 1]) OV(VV, XV, PV + gV * SV, tV + gV * fV, pV, IV);
+       OV(VV, XV, PV, tV, pV, fV)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L784-L785` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L624-L625) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L784-L785)

```diff
-     function CF(FF, jF, pF, HF, oF) {
-       return 0 === jF ? null : (KF(FF, jF, pF, HF, oF), new DataView(FF, jF, pF))
+     function OV(VV, XV, PV, tV, pV, fV) {
+       VV.save(), VV.translate(PV, tV), VV.scale(pV, pV), VV.fillStyle = fV, VV.fill(XV), VV.restore()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L788` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L628) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L788)

```diff
-   38593: (FF, jF, pF) => {
+   38888: (VV, XV, PV) => {
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L797-L798` → after: `L636-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L636-L638) · [Before (L797-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L797-L798)

```diff
-       q: () => qF,
-       u: () => lF
+       s: () => ZX,
+       v: () => xV,
+       w: () => MV
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L800-L805` → after: `L640-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L640-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L640-L661) · [Before (L800-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L800-L805)

```diff
-     class HF extends Error {
-       constructor(FF) {
-         super(`the join's code did not load: ${FF instanceof Error?FF.message:String(FF)}`, {
-           cause: FF
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === FF || void 0 === FF ? void 0 : FF.request
-       }
+     var tV = PV(5781),
+       pV = PV(5803),
+       fV = PV(36454),
+       IV = PV(5095),
+       SV = PV(5088),
+       gV = PV(1616),
+       jV = PV(38789),
+       ZV = PV(112),
+       cV = PV(1422),
+       bV = PV(38824),
+       kV = PV(38892),
+       LV = PV(411),
+       TV = PV(38898);
+     const wV = "Jetbrains Mono",
+       nV = "U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+0304,U+0308,U+0329,U+2000-206F,U+20AC,U+2122,U+2190-2193,U+2212,U+2215,U+2248,U+26A1,U+2713,U+FEFF,U+FFFD",
+       eV = "U+0100-0130,U+0132-0151,U+0154-017F,U+018F-0190,U+0192,U+019B,U+01A0-01A1,U+01AF-01B0,U+01CD-01CE,U+01D0,U+01D2,U+01D4,U+01D6,U+01D8,U+01DA,U+01DC,U+01E6-01E7,U+01EA-01EB,U+01F4-01F5,U+01FC-01FF,U+0218-021B,U+0232-0233,U+0237,U+0259,U+02B9-02BA,U+02C7,U+02C9,U+02D8-02 … [truncated]
+ ... (6 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L807-L811` → after: `L663-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L663-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L663-L667) · [Before (L807-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L807-L811)

```diff
-     let oF = null,
-       vF = null,
-       WF = null;
-     const tF = [];
-     let KF = null;
+     const YV = {
+         latin: sV(nV),
+         rest: sV(eV)
+       },
+       UV = new RegExp(`[${YV.rest.map((VV=>{let[XV,PV]=VV;return`\\u{${XV.toString(16)}}-\\u{${PV.toString(16)}}`})).join("")}]`, "u");
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L813-L817` → after: `L669-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L669-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L669-L671) · [Before (L813-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L813-L817)

```diff
-     function zF(FF, jF) {
-       try {
-         FF(jF)
-       } catch (pF) {
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", pF)
+     function CV(VV) {
+       return XV => {
+         console.warn(`[bloxd-wasm-client] the text font's ${VV} file did not load`, XV)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L826` → after: `L722-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L722-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L722-L724) · [Before (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L826)

```diff
-       tF.push(FF), null !== KF && zF(FF, KF)
+       return AV.add(VV), () => {
+         AV.delete(VV)
+       }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L830-L836` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L784) · [Before (L830-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L830-L836)

```diff
-       return oF ??= Promise.all([pF.e(89), pF.e(119), pF.e(92), pF.e(177), pF.e(95), pF.e(236), pF.e(267), pF.e(118), pF.e(256), pF.e(136), pF.e(98), pF.e(319), pF.e(97), pF.e(235), pF.e(53), pF.e(190), pF.e(222), pF.e(224), pF.e(292), pF.e(137), pF.e(110), pF.e(73)]).then((() => … [truncated]
-         jF.loadAudio(FF), KF = jF;
-         for (const FF of tF) zF(FF, jF);
-         return jF
-       })).catch((FF => {
-         throw oF = null, FF
-       })), oF
+       Object.assign(GV, VV), GV.loadsFontRest && HV.loadRest(), xV(!1)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L838-L844` → after: `L786-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L786-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L786-L798) · [Before (L838-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L838-L844)

```diff
-     async function iF(FF, jF) {
-       try {
-         const pF = await gF(FF);
-         await pF.loadClientGame(jF)
-       } catch (pF) {
-         throw new HF(pF)
-       }
+ 
+     function VX(VV) {
+       if (VV === JV) return;
+       const XV = JV;
+       JV = VV,
+         function(VV) {
+           if (FV) return !0;
+           const XV = VV.flatMap((VV => null === VV ? [] : [(0, LV.Dc)(VV)]));
+           for (const PV of OV)
+             for (const VV of XV)
+               if (PV.includes(VV)) return !0;
+           return !1
+         }([XV, VV]) && xV()
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L847-L851` → after: `L801-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L801-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L801-L803) · [Before (L847-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L847-L851)

```diff
-     function lF(FF, jF) {
-       vF = {
-         running: FF,
-         shell: jF
-       }
+     function XX(VV) {
+       if ("none" === RV || null === VV) return;
+       VV(hV, "all" === RV ? 0 : qV, new Uint8Array(0)) && (RV = "none")
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L855-L866` → after: `L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L850) · [Before (L855-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L855-L866)

```diff
-       return WF
-     }
-     async function ZF(FF) {
-       const jF = vF;
-       if ((null === jF || void 0 === jF ? void 0 : jF.running) !== FF) throw new Error("the core's session has ended");
-       const pF = await gF(jF.shell.audio).catch((FF => {
-         throw new HF(FF)
-       }));
-       if (null !== WF) return WF;
-       if (vF !== jF || FF.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (WF = pF.startGameHost(FF, jF.shell), null === WF) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return WF
+       (0, KV.d)().catch((() => {}))
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L869-L870` → after: `L853-L916`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L853-L916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/259.js#L853-L916) · [Before (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/259.js#L869-L870)

```diff
-     function yF() {
-       null !== WF && (null !== KF ? KF.endGameHost(WF) : WF.closeGame()), WF = null, vF = null
+     function gX(VV) {
+       return fX.has(VV) ? pX(`icon:${VV}`, (async () => {
+         var XV, PV;
+         return null !== (XV = null === (PV = (0, kV.i)()) || void 0 === PV ? void 0 : PV.textureUrl(VV)) && void 0 !== XV ? XV : (await (0, KV.c)()).ingameIconUrl(VV)
+       })) : null
+     }
+     let jX = "unasked";
+     const ZX = {
+       get canSeeRealPlayerNames() {
+         return ZV.featureFlags.canSeeRealPlayerNames
+       },
+       get canSeePlayerWrittenText() {
+         return ZV.featureFlags.canSeePlayerWrittenText
+       },
+       get localPlayerDbId() {
+         return JV
+ ... (48 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (63 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L4)

```diff
-   55003: (FF, jF, pF) => {
+   42764: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L7-L9` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L7) · [Before (L7-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L7-L9)

```diff
-       f: () => tF,
-       h: () => WF,
-       k: () => zF
+       f: () => pV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L11-L33` → after: `L9-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L9-L14) · [Before (L11-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L11-L33)

```diff
-     var HF = pF(39503),
-       oF = pF(41126),
-       vF = pF(41121);
- 
-     function WF(FF, jF, pF, HF) {
-       const oF = vF.w;
-       jF.fill(0), FF.gravity.toArray(jF, oF.gravity), FF.colorDead.toArray(jF, oF.colorDead), pF[oF.ramp] = FF.useRampGradients ? 1 : 0;
-       const WF = FF.getColorGradients(),
-         tF = gF(FF, WF, "colour", HF);
-       pF[oF.colorCount] = tF;
-       for (let vF = 0; vF < tF; vF++) {
-         var KF;
-         const FF = WF[iF(WF, vF)];
-         jF[oF.colorPositions + vF] = FF.gradient, FF.color1.toArray(jF, oF.color1 + 4 * vF), (null !== (KF = FF.color2) && void 0 !== KF ? KF : FF.color1).toArray(jF, oF.color2 + 4 * vF)
-       }
-       const zF = FF.getVelocityGradients(),
- ... (7 more removed lines; see GitHub link above)
+     const tV = "The world isn't loaded, so no blocks can be seen.",
+       pV = "The world isn't loaded, so nothing in it can be seen."
+   },
+   42053: (VV, XV, PV) => {
+     function tV(VV) {
+       return !(!VV.lobbyLeaderboardInfo && !VV.lobbyManage)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L35-L39` → after: `L16-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L16-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L16-L30) · [Before (L35-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L35-L39)

```diff
- 
-     function tF() {
-       return {
-         key: [],
-         texels: new Uint8Array(4 * vF.j)
+     PV.d(XV, {
+       d: () => tV
+     })
+   },
+   39674: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => pV,
+       f: () => tV
+     });
+     const tV = 3,
+       pV = {
+         recording: !1,
+         clipping: !1,
+         hasClipBuffer: !1,
+         seconds: 0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L41-L42` → after: `L32-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L32-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L32-L38) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L41-L42)

```diff
-     }
-     const KF = [];
+   },
+   39680: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => fV,
+       g: () => pV
+     });
+     let tV = () => null;
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L44-L49` → after: `L40-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L40-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L40-L41) · [Before (L44-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L44-L49)

```diff
-     function zF(FF, jF) {
-       return CF(FF, KF), !yF(KF, jF.key) && (jF.key.length = 0, jF.key.push(...KF), jF.key.length > 0 && function(FF, jF) {
-         for (let pF = 0; pF < vF.j; pF++) oF.n.GetCurrentGradient(pF / vF.j, FF, ((FF, jF, pF) => {
-           HF.Color3.LerpToRef(FF.color, jF.color, pF, qF)
-         })), jF[4 * pF] = 255 * qF.r, jF[4 * pF + 1] = 255 * qF.g, jF[4 * pF + 2] = 255 * qF.b, jF[4 * pF + 3] = 255
-       }(FF.getRampGradients(), jF.texels), !0)
+     function pV(VV) {
+       tV = VV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L53-L58` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L45) · [Before (L53-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L53-L58)

```diff
-       jF.length = 0;
-       const pF = FF.useRampGradients ? FF.getRampGradients() : null;
-       if (null !== pF && void 0 !== pF && pF.length) {
-         jF.push(pF.length);
-         for (const FF of pF) jF.push(FF.gradient, FF.color.r, FF.color.g, FF.color.b)
-       }
+       return tV(VV, XV)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L60` → after: `L47-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L47-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L47-L61) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L60)

```diff
-     const qF = new HF.Color3;
+   },
+   43915: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => TV,
+       e: () => sV,
+       g: () => eV,
+       h: () => wV
+     });
+     var tV = PV(32),
+       pV = PV(43918),
+       fV = PV(39051),
+       IV = PV(43923),
+       SV = PV(43906),
+       gV = PV(43928),
+       jV = PV(43942);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L62-L63` → after: `L63-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L63-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L63-L66) · [Before (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L62-L63)

```diff
-     function gF(FF, jF, pF, HF) {
-       return jF ? jF.length > vF.b ? (HF(`particleStops:${pF}`, `GPU particles use the first 2 and last ${vF.b-2} of more than ${vF.b} ${pF} gradient stops (${FF.name})`), vF.b) : jF.length : 0
+     function ZV(VV) {
+       var XV, PV;
+       const tV = (0, fV.g)();
+       return tV ? null === (XV = (0, pV.e)(tV.api, VV[0], VV[1], VV[2])) || void 0 === XV || null === (PV = XV.persisted) || void 0 === PV ? void 0 : PV.shared : void 0
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L66-L67` → after: `L69-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L69-L70) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L66-L67)

```diff
-     function iF(FF, jF) {
-       return jF < 2 || FF.length <= vF.b ? jF : FF.length - vF.b + jF
+     function cV(VV) {
+       return `${VV[0]},${VV[1]},${VV[2]}`
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L69-L70` → after: `L72-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L72-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L72-L74) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L69-L70)

```diff
-     const lF = new Float32Array(vF.q),
-       sF = new Uint32Array(lF.buffer);
+     const bV = new Map;
+     let kV = null,
+       LV = 0;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L72-L73` → after: `L76-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L76-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L76-L77) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L72-L73)

```diff
-     function ZF(FF, jF, pF) {
-       return WF(FF, lF, sF, pF), jF && yF(sF, jF) ? null : sF.slice()
+     function TV() {
+       return LV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L76-L80` → after: `L80-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L80-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L80-L98) · [Before (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L76-L80)

```diff
-     function yF(FF, jF) {
-       if (FF.length !== jF.length) return !1;
-       for (let pF = 0; pF < FF.length; pF++)
-         if (FF[pF] !== jF[pF]) return !1;
-       return !0
+     function wV(VV) {
+       const XV = null !== kV && kV.key === cV(VV.pos) ? kV.type : null;
+       if (null === XV) return VV;
+       let PV = null;
+       if ("Iron" === XV) {
+         const {
+           cachedPasskey: XV,
+           ...tV
+         } = nV(VV.pos);
+         PV = {
+           fS: null !== XV && void 0 !== XV ? XV : [0, 0, 0, 0],
+           ...tV
+         }
+       }
+       return {
+         ...VV,
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L83` → after: `L101-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L101-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L101-L217) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L83)

```diff
-     function JF(FF, jF, pF) {
+     function nV(VV) {
+       const XV = ZV(VV),
+         PV = null === XV || void 0 === XV ? void 0 : XV.ownerDbId,
+         tV = function(VV) {
+           var XV;
+           let PV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZV(VV);
+           const tV = cV(VV),
+             pV = bV.get(tV);
+           return pV ? pV.lastOpened < (null !== (XV = null === PV || void 0 === PV ? void 0 : PV.passkeyLastUpdated) && void 0 !== XV ? XV : 0) ? (bV.delete(tV), null) : [...pV.fS] : null
+         }(VV, XV);
+       return void 0 === PV ? {
+         cachedPasskey: tV
+       } : {
+         ownerDbId: PV,
+         cachedPasskey: tV
+       }
+ ... (101 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L85` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L219-L220) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L85)

```diff
-       FF[jF] = pF.gradient, FF[jF + 1] = pF.factor1, FF[jF + 2] = null !== (HF = pF.factor2) && void 0 !== HF ? HF : pF.factor1
+       const XV = null === (VV = (0, fV.g)()) || void 0 === VV ? void 0 : VV.api.localId;
+       return void 0 === XV || XV === tV.Xc ? null : String(XV)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L87-L96` → after: `L222-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L222-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L222-L229) · [Before (L87-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L87-L96)

```diff
-   },
-   43762: (FF, jF, pF) => {
-     function HF(FF, jF, pF) {
-       const HF = jF * jF * 4,
-         oF = FF[0].layers,
-         vF = oF * (FF.length - 1) + FF[FF.length - 1].layers,
-         WF = new Uint8Array(vF * HF);
-       FF.forEach(((jF, pF) => {
-         const vF = pF + 1 < FF.length ? Math.min(jF.layers, oF) : jF.layers;
-         WF.set(new Uint8Array(jF.pixels.buffer, jF.pixels.byteOffset, vF * HF), pF * oF * HF)
+ 
+     function SV(VV) {
+       const XV = (0, fV.g)();
+       if (null !== XV) return VV(XV);
+       let PV = null;
+       const tV = (0, pV.w)((() => {
+         const XV = (0, fV.g)();
+         null !== XV && null === PV && (tV(), PV = VV(XV))
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L98-L109` → after: `L231-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L231-L233) · [Before (L98-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L98-L109)

```diff
-       const tF = Math.max(1, Math.min(vF, pF || vF));
-       if (tF === vF) return [{
-         pixels: WF,
-         layers: vF
-       }];
-       const KF = [];
-       for (let zF = 0; zF < vF; zF += tF) {
-         const FF = Math.min(vF, zF + tF);
-         KF.push({
-           pixels: WF.slice(zF * HF, FF * HF),
-           layers: FF - zF
-         })
+       return () => {
+         var VV;
+         tV(), null === (VV = PV) || void 0 === VV || VV()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L120-L141` → after: `L238-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L238-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L238-L250) · [Before (L120-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L120-L141)

```diff
-       var HF, vF;
-       const WF = null !== (HF = oF.get(FF)) && void 0 !== HF ? HF : new Map;
-       oF.set(FF, WF);
-       const tF = null !== (vF = WF.get(jF[0])) && void 0 !== vF ? vF : [];
-       WF.set(jF[0], tF);
-       const KF = tF.find((FF => FF.urls.length === jF.length && FF.urls.every(((FF, pF) => FF === jF[pF]))));
-       if (KF) return KF.built;
-       const zF = {
-         urls: [...jF],
-         built: pF()
-       };
-       return tF.push(zF), zF.built.catch((() => {
-         tF.splice(tF.indexOf(zF), 1)
-       })), zF.built
-     }
-   },
- ... (6 more removed lines; see GitHub link above)
+       return {
+         current: () => {
+           const PV = (0, fV.g)();
+           return null === PV ? XV : VV(PV)()
+         },
+         watch: XV => SV((tV => {
+           const pV = VV(tV);
+           let fV = pV();
+           return XV(fV), PV((() => {
+             const VV = pV();
+             VV !== fV && (fV = VV, XV(VV))
+           }))
+         }))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L148` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L254) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L148)

```diff
-   55043: (FF, jF, pF) => {
+   43944: (VV, XV, PV) => {
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L150-L152` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L256) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L150-L152)

```diff
-       createLiteRendererAsync: () => uC,
-       liteBabylonBackend: () => nF,
-       setPipelineFailureHook: () => tj
+       b: () => jV
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L154-L199` → after: `L258-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L258-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L258-L260) · [Before (L154-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L154-L199)

```diff
-     var HF = pF(39503),
-       oF = pF(39816),
-       vF = pF(40224),
-       WF = pF(39559),
-       tF = pF(40235);
-     class KF extends tF.d {
-       constructor() {
-         for (var FF = arguments.length, jF = new Array(FF), pF = 0; pF < FF; pF++) jF[pF] = arguments[pF];
-         super(...jF), this.color = new HF.Color3(1, 1, 1), this.alpha = 1, this.material = {
-           name: "colorShader",
-           uniqueId: jF[0].TE().getUniqueId(),
-           shaderPath: "color",
-           fillMode: 4,
-           sideOrientation: null,
-           alphaMode: 2,
-           forceDepthWrite: !1,
- ... (30 more removed lines; see GitHub link above)
+     var tV = PV(39051),
+       pV = PV(43953),
+       fV = PV(43955);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L201-L253` → after: `L262-L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L262-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L262-L264) · [Before (L201-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L201-L253)

```diff
-     function JF(FF, jF) {
-       FF.updateColor4("color", jF.color, jF.alpha)
-     }
-     var RF = pF(40165),
-       DF = pF(39642);
-     var hF = pF(39570),
-       bF = pF(39526),
-       OF = pF(40152),
-       YF = pF(40159),
-       XF = pF(39551),
-       QF = pF(39553),
-       mF = pF(39566);
-     const IF = bF.c.GLSL;
-     class MF {
-       constructor(FF, jF) {
-         this.name = FF, this.CZ = jF, this.uniqueId = void 0, this.checkReadyOnlyOnce = !1, this._blockDirtyMechanism = !1, this.disposers = [], this.aE = {
- ... (37 more removed lines; see GitHub link above)
+     function IV() {
+       var VV, XV;
+       return null !== (VV = null === (XV = (0, tV.g)()) || void 0 === XV ? void 0 : XV.itemBridgeSources) && void 0 !== VV ? VV : fV.c
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L258` → after: `L268-L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L268-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L268-L274) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L258)

```diff
-       return TF.has(FF)
+       return {
+         current: () => IV().states[VV].current(),
+         watch: XV => (0, pV.g)((PV => {
+           const tV = PV.itemBridgeSources.states[VV];
+           return XV(tV.current()), tV.watch(XV)
+         }))
+       }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L262` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L278-L280) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L262)

```diff
-       TF.add(FF)
+       return {
+         watch: XV => (0, pV.g)((PV => PV.itemBridgeSources.events[VV].watch(XV)))
+       }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L265-L281` → after: `L283-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L283-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L283-L287) · [Before (L265-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L265-L281)

```diff
-       create: (FF, jF) => ((0, hF.s)(FF, new MF(FF.name, jF)), QF.b.defines()),
-       write: () => {},
-       addFeature: (FF, jF) => {
-         const pF = FF.mirror;
-         jF.feature === YF.k && jF.state.dirLightCount > 0 && (FF.disableLighting = !0, (0, XF.Y)(FF)), "BLOXD_LIGHTING" in jF.defines && (0, DF.e)(pF), jF.feature === OF.j && ((0, RF.n)(jF.state, IF), function(FF, jF) {
-           const pF = FF.TE().Gl();
-           setTimeout((() => {
-             pF.atlasArrays(jF.sources).then((pF => {
-               (0, RF.e)(FF, jF, pF.map((FF => ({
-                 atlas: FF,
-                 layers: FF.layers
-               }))), pF[0].layerWidth, IF)
-             })).catch((FF => {
-               console.error("Failed to build the atlas's texture arrays", FF)
-             }))
-           }))
- ... (1 more removed lines; see GitHub link above)
+       states: {
+         inventory: SV("inventory"),
+         hotbar: SV("hotbar"),
+         crafting: SV("crafting"),
+         heldItemAim: SV("heldItemAim")
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L283-L289` → after: `L289-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L289-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L289-L297) · [Before (L283-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L283-L289)

```diff
-       texture: (FF, jF, pF) => {
-         let {
-           data: HF,
-           sets: oF
-         } = pF;
-         var vF;
-         (xF(FF), HF) && (FF.uvSet = null !== (vF = null === oF || void 0 === oF ? void 0 : oF.coordinatesIndex) && void 0 !== vF ? vF : 0, (0, hF.fb)(FF.matrix, null !== oF && void 0 !== oF ? oF : {}))
+       events: {
+         hotbarSlotRequested: gV("hotbarSlotRequested"),
+         hotbarScrolled: gV("hotbarScrolled"),
+         numberKeyPressed: gV("numberKeyPressed"),
+         inventoryDropRequested: gV("inventoryDropRequested"),
+         chestToggled: gV("chestToggled"),
+         chestRefreshed: gV("chestRefreshed"),
+         inventorySynced: gV("inventorySynced"),
+         enchantingTableOpened: gV("enchantingTableOpened")
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L291-L372` → after: `L299-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L299-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L299-L309) · [Before (L291-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L291-L372)

```diff
-       cube: xF,
-       canvas: (FF, jF, pF) => {
-         let {
-           width: HF,
-           height: oF,
-           mipmaps: vF,
-           samplingMode: WF = mF.i.trilinear,
-           hasAlpha: tF = !1,
-           wrap: KF = mF.d.clamp
-         } = pF;
-         const zF = function(FF) {
-             return FF.getContext("2d", {
-               willReadFrequently: !0
-             }), FF
-           }(FF.Gl().createCanvas(HF, oF)),
-           CF = new mF.j("2d", {
- ... (66 more removed lines; see GitHub link above)
+       commands: {
+         selectHotbarSlot: VV => IV().commands.selectHotbarSlot(VV),
+         removeInventoryItem: VV => IV().commands.removeInventoryItem(VV),
+         swapInventorySlots: VV => IV().commands.swapInventorySlots(VV),
+         moveInventoryItem: VV => IV().commands.moveInventoryItem(VV),
+         quickMoveInventoryItem: VV => IV().commands.quickMoveInventoryItem(VV),
+         closeChest: VV => IV().commands.closeChest(VV),
+         focusCrafting: VV => IV().commands.focusCrafting(VV),
+         craftRecipe: VV => IV().commands.craftRecipe(VV),
+         salvageItem: VV => IV().commands.salvageItem(VV),
+         enchantItem: VV => IV().commands.enchantItem(VV)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L374-L409` → after: `L311-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L311-L312) · [Before (L374-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L374-L409)

```diff
-       QKF: () => {},
-       setBabylonFog: () => {},
-       xKF: dF,
-       EKF: () => {},
-       linesFromArrays: (FF, jF, pF) => (0, vF.j)(FF, jF, pF, KF),
-       qZ: () => {},
-       VKF: dF
-     };
-     var BF = pF(55116),
-       AF = pF(55125),
-       UF = pF(55141);
-     class eF {
-       constructor(FF) {
-         this.deviceLost = void 0, this.lost = !1, this.refusedFrames = 0, this.refused = void 0;
-         const jF = new Promise((FF => {
-           this.refused = FF
- ... (20 more removed lines; see GitHub link above)
+       queries: {
+         enchantingOffer: VV => IV().queries.enchantingOffer(VV)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L412-L413` → after: `L315-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L315-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L315-L321) · [Before (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L412-L413)

```diff
-     var GF = pF(43762),
-       SF = pF(41137);
+   },
+   43955: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => gV
+     });
+     var tV = PV(42764),
+       pV = PV(39674);
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L416-L430` → after: `L324-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L324-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L324-L327) · [Before (L416-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L416-L430)

```diff
-       return Math.max(4, 4 * Math.ceil(FF / 4))
-     }
- 
-     function cF(FF, jF, pF, HF) {
-       const oF = FF.createBuffer({
-         label: HF,
-         size: wF(jF.byteLength),
-         usage: pF,
-         mappedAtCreation: !0
-       });
-       return new Uint8Array(oF.getMappedRange(), 0, jF.byteLength).set(new Uint8Array(jF.buffer, jF.byteOffset, jF.byteLength)), oF.unmap(), oF
-     }
- 
-     function uF(FF, jF) {
-       return Math.floor(Math.log2(Math.max(FF, jF))) + 1
+       return {
+         current: () => VV,
+         watch: () => () => {}
+       }
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L433-L439` → after: `L330-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L330-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L330-L403) · [Before (L433-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L433-L439)

```diff
-     function rF(FF, jF, pF, HF, oF, vF) {
-       const WF = FF.createTexture({
-           label: vF,
-           size: {
-             width: pF,
-             height: HF,
-             depthOrArrayLayers: oF
+     function IV() {}
+     const SV = Object.freeze([0, 0, 0]),
+       gV = {
+         states: {
+           health: fV({
+             health: null,
+             maxHealth: null,
+             shield: null,
+             maxShield: null
+           }),
+           inventory: fV({
+             player: [],
+             chestOrCreative: [],
+             chest: null,
+             creative: !1,
+             selectedSlot: 0,
+ ... (58 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L441-L486` → after: `L405-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L405-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L405-L460) · [Before (L441-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L441-L486)

```diff
-           format: "rgba8unorm",
-           mipLevelCount: uF(pF, HF),
-           usage: GPUTextureUsage.TEXTURE_BINDING | GPUTextureUsage.COPY_DST
-         }),
-         tF = (jF, pF, HF, vF) => {
-           FF.queue.writeTexture({
-             texture: WF,
-             mipLevel: pF
-           }, jF, {
-             bytesPerRow: 4 * HF,
-             rowsPerImage: vF
-           }, {
-             width: HF,
-             height: vF,
-             depthOrArrayLayers: oF
-           })
- ... (30 more removed lines; see GitHub link above)
+           hotbarScrolled: {
+             watch: () => () => {}
+           },
+           hotbarDropRequested: {
+             watch: () => () => {}
+           },
+           inventoryDropRequested: {
+             watch: () => () => {}
+           },
+           numberKeyPressed: {
+             watch: () => () => {}
+           },
+           chestToggled: {
+             watch: () => () => {}
+           },
+           chestRefreshed: {
+ ... (40 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L488-L522` → after: `L462-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L462-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L462-L560) · [Before (L488-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L488-L522)

```diff
-         }(jF, pF, HF, oF)) tF(zF.data, KF++, zF.width, zF.height);
-       return WF
-     }
-     const kF = {
-       premultiplyAlpha: "none",
-       colorSpaceConversion: "none"
-     };
- 
-     function PF(FF) {
-       if (FF.startsWith("data:")) {
-         const jF = FF.search(/[;,]/);
-         return `data:${jF>5?FF.slice(5,jF):""} URL of ${FF.length} characters`
-       }
-       return FF.length > 80 ? `${FF.slice(0,80)}...` : FF
-     }
-     async function NF(FF) {
- ... (19 more removed lines; see GitHub link above)
+         },
+         commands: {
+           selectHotbarSlot: IV,
+           removeInventoryItem: () => !1,
+           swapInventorySlots: () => !1,
+           moveInventoryItem: () => !1,
+           quickMoveInventoryItem: () => null,
+           closeChest: IV,
+           setInventoryOpen: IV,
+           changeIronChestPasskey: IV,
+           dragReplayCamera: IV,
+           applyTemporaryThirdPerson: IV,
+           holdEmoteWheel: IV,
+           recordFlyingMiddleText: IV,
+           focusCrafting: IV,
+           craftRecipe: () => ({
+ ... (83 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L524-L589` → after: `L562-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L562-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L562-L584) · [Before (L524-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L524-L589)

```diff
-     }
- 
-     function jj(FF, jF) {
-       return (0, GF.d)(FF, jF.urls, (async () => {
-         const pF = await Promise.all(jF.urls.map((async (FF, pF) => {
-             var HF, oF, vF, WF, tF;
-             return null !== (WF = null !== (oF = null === (vF = jF.pixels) || void 0 === vF ? void 0 : vF[pF]) && void 0 !== oF ? oF : null, tF = jF.layerWidth, HF = null !== WF && void 0 !== WF && WF.byteLength && tF && WF.byteLength % (tF * tF * 4) === 0 ? {
-               pixels: WF,
-               layerWidth: tF,
-               layers: WF.byteLength / (tF * tF * 4)
-             } : null) && void 0 !== HF ? HF : await async function(FF) {
-               const {
-                 pixels: jF,
-                 width: pF
-               } = await Fj(FF);
-               return {
- ... (50 more removed lines; see GitHub link above)
+   },
+   43899: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => OV,
+       g: () => EV,
+       i: () => FV,
+       m: () => lV,
+       n: () => UV
+     });
+     var tV = PV(42199),
+       pV = PV(1379),
+       fV = PV(2323),
+       IV = PV(2334),
+       SV = PV(5095),
+       gV = PV(39680),
+       jV = PV(1559),
+ ... (7 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L592-L594` → after: `L587-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L587-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L587-L596) · [Before (L592-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L592-L594)

```diff
-       for (const jF of (0, SF.j)(FF))
-         if (!Hj.has((0, SF.f)(jF))) return !1;
-       return !0
+       const XV = new Map,
+         PV = PV => {
+           if ("string" !== typeof PV) return;
+           let tV = XV.get(PV);
+           return void 0 === tV && (tV = VV(PV), void 0 !== tV && XV.set(PV, tV)), tV
+         };
+       return new Proxy({}, {
+         get: (VV, XV) => PV(XV),
+         has: (VV, XV) => void 0 !== PV(XV)
+       })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L598-L605` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L600-L601) · [Before (L598-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L598-L605)

```diff
-       const jF = Hj.get(FF);
-       if (!jF) return null;
-       const [pF, HF, oF] = jF;
-       return {
-         srcFactor: pj.get(pF),
-         dstFactor: pj.get(HF),
-         operation: oF
-       }
+       const XV = (0, SV.d)(VV);
+       return void 0 !== XV && (0, SV.e)(XV) === VV
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L611-L616` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L621-L622) · [Before (L611-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L611-L616)

```diff
-     }
-     const Kj = new WeakSet;
- 
-     function zj(FF) {
-       return Kj.has(FF)
-     }
+     }));
+     const YV = (0, IV.g)("DisplayName", "Description");
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L618-L637` → after: `L624-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L624-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L624-L625) · [Before (L618-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L618-L637)

```diff
-     function Cj(FF, jF, pF, HF) {
-       let oF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
-       var vF;
-       zj(FF) || (null === (vF = Wj) || void 0 === vF || vF(jF, pF, HF, oF))
-     }
-     class qj {
-       constructor(FF) {
-         this.resources = FF, this.matrixKey = {
-           Nq: 0
-         }, this.attributesKey = {
-           Nq: 0
-         }, this.inputs = Object.create(null);
-         for (let jF = 0; jF < 4; jF++) this.inputs[`world${jF}`] = new lj(this.matrixKey, 16 * jF, 64, 4)
-       }
-       release() {
-         this.resources.liveUploads.delete(this), this.resources.bufferDeleted(this.matrixKey), this.resources.bufferDeleted(this.attributesKey)
- ... (4 more removed lines; see GitHub link above)
+     function UV() {
+       return Boolean(fV.c.get("useInventory") && fV.c.get("useFullInventory"))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L639-L652` → after: `L627-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L627-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L627-L647) · [Before (L639-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L639-L652)

```diff
-     class gj extends qj {
-       constructor(FF, jF, pF) {
-         super(FF), this.mesh = jF, this.rowStride = void 0, this.matrices = null, this.attributes = null;
-         const HF = this.inputs;
-         let oF = 0;
-         for (const {
-             size: WF
-           }
-           of pF) oF += WF;
-         for (const {
-             name: WF,
-             offset: tF,
-             size: KF,
-             type: zF
+     let CV = null;
+     const lV = {
+         inventory: function() {
+           const VV = TV.b.states.inventory;
+           let XV = null;
+           const PV = VV => {
+             var PV;
+             return null === VV.chest ? VV : ((null === (PV = XV) || void 0 === PV ? void 0 : PV.from) === VV && XV.chestVersion === (0, LV.c)() || (XV = {
+               from: VV,
+               chestVersion: (0, LV.c)(),
+               view: {
+                 ...VV,
+                 chest: (0, LV.h)(VV.chest)
+               }
+             }), XV.view)
+           };
+ ... (5 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L654-L774` → after: `L649-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L649-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L649-L663) · [Before (L654-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L654-L774)

```diff
-           of pF) HF[WF] = new lj(this.attributesKey, 4 * tF, 4 * oF, KF, !0, zF);
-         this.rowStride = oF, FF.WjF.set(jF, this);
-         const vF = jF.isVerticesDataPresent;
-         jF.isVerticesDataPresent = (FF, pF) => FF in HF || vF.call(jF, FF, pF)
-       }
-       attach(FF, jF) {
-         this.matrices = FF, this.attributes = jF, this.bind(FF, jF), this.mirror(FF, FF.length, FF.length / 16)
-       }
-       rebind() {
-         this.bind(this.matrices, this.attributes)
-       }
-       njF(FF) {
-         this.matrices && this.resources.vertexBufferUpdated(this.matrixKey, this.matrices, 0, FF ? 64 * FF : void 0)
-       }
-       BjF() {
-         this.attributes && this.resources.vertexBufferUpdated(this.attributesKey, this.attributes)
- ... (105 more removed lines; see GitHub link above)
+         }(),
+         crafting: TV.b.states.crafting,
+         stationItems: {
+           current() {
+             var VV;
+             return (null === (VV = CV) || void 0 === VV ? void 0 : VV.namesVersion) !== (0, SV.i)() && (CV = {
+               namesVersion: (0, SV.i)(),
+               items: {
+                 enchantable: nV((VV => {
+                   const XV = (0, SV.d)(VV);
+                   return void 0 !== XV && null !== wV && wV.enchantmentPerksOf(XV).length > 0 || void 0
+                 })),
+                 salvageable: nV((VV => !(!eV(VV) || null === (0, gV.e)(VV)) || void 0))
+               }
+             }), CV.items
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L776-L782` → after: `L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L665) · [Before (L776-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L776-L782)

```diff
-           writeMask: tF
-         }]
-       } : {
-         ...FF,
-         constants: {
-           ...FF.constants,
-           [sj]: 1
+           watch: () => () => {}
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L784-L815` → after: `L667-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L667-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L667-L680) · [Before (L784-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L784-L815)

```diff
-         targets: [{
-           format: WF,
-           writeMask: tF
-         }]
-       }
-     }
- 
-     function Rj(FF, jF) {
-       FF._renderables.push(jF)
-     }
- 
-     function Dj(FF) {
-       return FF._device
-     }
- 
-     function hj(FF) {
- ... (16 more removed lines; see GitHub link above)
+         itemInfo: function() {
+           let VV = null;
+           const XV = () => {
+             var XV;
+             return (null === (XV = VV) || void 0 === XV ? void 0 : XV.namesVersion) !== (0, SV.i)() && (VV = {
+               namesVersion: (0, SV.i)(),
+               infos: nV(sV)
+             }), VV.infos
+           };
+           return {
+             current: XV,
+             watch: PV => (0, IV.p)((tV => {
+               tV.some(YV) && (VV = null, PV(XV()))
+             }))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L817-L821` → after: `L682-L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L682-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L682-L690) · [Before (L817-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L817-L821)

```diff
-         }, {
-           binding: 1,
-           visibility: GPUShaderStage.FRAGMENT,
-           buffer: {
-             type: "uniform"
+         }(),
+         creativeVisibility: (0, IV.l)((function() {
+           const VV = {};
+           for (const pV of null !== (XV = null === (PV = wV) || void 0 === PV ? void 0 : PV.creativeItemIds()) && void 0 !== XV ? XV : []) {
+             var XV, PV, IV, gV;
+             const jV = (0, SV.e)(pV);
+             if (void 0 === jV) continue;
+             const ZV = null !== (IV = fV.c.get((0, tV.e)(jV, "showInCreativeInven"))) && void 0 !== IV ? IV : null === (gV = wV) || void 0 === gV ? void 0 : gV.showInCreativeInvenOf(pV);
+             "boolean" === typeof ZV && (VV[jV] = ZV)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L823-L872` → after: `L692-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L692-L694) · [Before (L823-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L823-L872)

```diff
-         }]
-       })
-     }
-     const Yj = "greater-equal",
-       Xj = 2e5,
-       Qj = 1e5,
-       mj = new WeakMap;
- 
-     function Ij(FF, jF) {
-       let pF = mj.get(FF);
-       if (!pF) {
-         pF = {
-           module: FF.createShaderModule({
-             label: "placeholder",
-             code: "@vertex fn v() -> @builtin(position) vec4f { return vec4f(0.0, 0.0, 0.0, 1.0); }\n@fragment fn f() -> @location(0) vec4f { return vec4f(0.0); }"
-           }),
- ... (34 more removed lines; see GitHub link above)
+           return {
+             publicLobby: (0, pV.G)((0, jV.d)().lobbyName),
+             shownInGame: VV
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L874` → after: `L696-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L696-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L696-L743) · [Before (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L874)

```diff
-         }), pF.pipelines.set(HF, oF)
+         }), ["connectedGameChanged"], (0, IV.g)("ShowInCreativeInven")),
+         fullInventory: (0, IV.l)(UV, [], (0, IV.j)("useInventory", "useFullInventory"))
+       },
+       EV = {
+         inventoryDropRequested: TV.b.events.inventoryDropRequested,
+         chestToggled: TV.b.events.chestToggled,
+         chestRefreshed: TV.b.events.chestRefreshed,
+         inventorySynced: TV.b.events.inventorySynced,
+         enchantingTableOpened: TV.b.events.enchantingTableOpened
+       },
+       OV = {
+         removeInventoryItem: TV.b.commands.removeInventoryItem,
+         swapInventorySlots: TV.b.commands.swapInventorySlots,
+         moveInventoryItem: TV.b.commands.moveInventoryItem,
+         quickMoveInventoryItem: TV.b.commands.quickMoveInventoryItem,
+         closeChest: TV.b.commands.closeChest,
+ ... (32 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L876-L915` → after: `L745-L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L745-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L745-L757) · [Before (L876-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L876-L915)

```diff
-       return oF
-     }
- 
-     function Mj(FF, jF, pF) {
-       const HF = jF.eye,
-         oF = jF.viewMatrix;
-       FF[0] = HF[0] + oF[2] * pF, FF[1] = HF[1] + oF[6] * pF, FF[2] = HF[2] + oF[10] * pF
-     }
-     var Tj = pF(40270),
-       Lj = pF(54996),
-       xj = pF(39530),
-       fj = pF(38628),
-       aj = pF(41166);
-     const Vj = Math.PI,
-       Ej = Vj / 1.95,
-       dj = [5e-4 / 94, 125e-7, 5e-4 / 18],
- ... (24 more removed lines; see GitHub link above)
+   },
+   39019: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => tV,
+       f: () => ZV,
+       g: () => IV,
+       i: () => pV,
+       m: () => SV,
+       p: () => jV
+     });
+     class tV extends Error {
+       constructor() {
+         super(...arguments), this.name = "CoreCorruption"
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L951-L988` → after: `L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L762) · [Before (L951-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L951-L988)

```diff
-       return Sj.replace(new RegExp(`\\b(${wj.join("|")})\\b`, "g"), (jF => cj(jF, FF)))
-     }
- 
-     function rj(FF, jF, pF) {
-       return {
-         position: jF,
-         exposure: `${FF}.exposure`,
-         turbidity: `${FF}.turbidity`,
-         rayleigh: `${FF}.rayleigh`,
-         zenithOffset: `${FF}.zenithOffset`,
-         tint: pF
-       }
-     }
-     const kj = [128, 64],
-       Pj = {
-         texture: "earthSkyLut",
- ... (22 more removed lines; see GitHub link above)
+       return VV instanceof RangeError && /call stack/i.test(VV.message) || VV instanceof Error && "InternalError" === VV.name && /recursion/i.test(VV.message)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L991-L992` → after: `L766-L768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L766-L768) · [Before (L991-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L991-L992)

```diff
-     function Fp(FF, jF) {
-       return `fn ${FF}(fromEye: vec3f) -> f32 {\n\tvar fogCoeff: f32 = 1.0;\n\tlet fogStart = ${jF}.y;\n\tlet fogEnd = ${jF}.z;\n\tlet fogDensity = ${jF}.w;\n\tlet dist = length(fromEye);\n\tif (3.0 == ${jF}.x) {\n\t\tfogCoeff = (fogEnd - dist) / (fogEnd - fogStart);\n\t} else if … [truncated]
+     function IV(VV) {
+       var XV;
+       return VV instanceof WebAssembly.RuntimeError || VV instanceof tV || pV(VV) && fV.test(null !== (XV = VV.stack) && void 0 !== XV ? XV : "")
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1024-L1054` → after: `L772-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L772-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L772-L773) · [Before (L1024-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1024-L1054)

```diff
-       const pF = new Map;
-       let HF = 0;
-       const oF = [],
-         vF = [],
-         WF = [];
-       for (const zF of jF) {
-         var tF, KF;
-         const jF = null !== (tF = zF.type.trim().split(/\s+/).pop()) && void 0 !== tF ? tF : zF.type,
-           CF = pp.get(jF);
-         if (!CF) throw new Error(`Lite: no uniform layout for ${zF.name}: ${zF.type}`);
-         const qF = null !== (KF = zF.arraySize) && void 0 !== KF ? KF : 0,
-           gF = qF ? 4 : CF.align;
-         HF = Math.ceil(HF / gF) * gF;
-         const iF = qF ? 4 * Math.ceil(CF.floats / 4) : CF.floats;
-         if (pF.set(zF.name, {
-             offset: HF,
- ... (15 more removed lines; see GitHub link above)
+       if (IV(VV)) throw VV;
+       console.error(XV, VV)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1152-L1167` → after: `L776-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L776-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L776-L777) · [Before (L1152-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1152-L1167)

```diff
-     function sp(FF, jF) {
-       const pF = `${fj.i}.lit != 0u`,
-         HF = {
-           ...jF,
-           luminance: `${FF}.exposure`,
-           turbidity: `${FF}.turbidity`,
-           rayleigh: `${FF}.rayleigh`,
-           yCameraOffset: `${FF}.zenithOffset.y`,
-           fogColour: `${FF}.fogColour`,
-           sunOpacity: `${FF}.sunOpacity`,
-           moonOpacity: `${FF}.moonOpacity`,
-           starOpacity: `${FF}.starOpacity`,
-           skyLightColour: `select(vec3f(1.0), ${FF}.skyLightColour, ${pF})`,
-           ambientLightColour: `select(vec3f(1.0), ${FF}.ambientLightColour, ${pF})`
-         };
-       return `BloxdSkyIn(${lp.map((FF=>HF[FF])).join(", ")})`
+     function gV(VV, XV, PV, pV, fV) {
+       if (XV % pV !== 0 || XV + PV > VV.byteLength) throw new tV(`${fV}: ${PV} bytes at ${XV}, ${pV}-aligned, outside ${VV.byteLength} bytes of memory`)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1170-L1184` → after: `L780-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L780-L781) · [Before (L1170-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1170-L1184)

```diff
-     function Zp(FF, jF, pF) {
-       const HF = function(FF, jF) {
-           return {
-             position: `${FF}.position`,
-             exposure: `${FF}.luminance`,
-             turbidity: `${FF}.turbidity`,
-             rayleigh: `${FF}.rayleigh`,
-             zenithOffset: `vec3f(${jF}.zenithOffset.x, ${FF}.yCameraOffset, ${jF}.zenithOffset.z)`,
-             tint: `${FF}.tint`
-           }
-         }("bloxdSpIn", FF),
-         oF = rj(FF, HF.position, HF.tint),
-         vF = Object.keys(HF).filter((FF => HF[FF] !== oF[FF])).map((FF => `all(vec3f(${HF[FF]}) == vec3f(${oF[FF]}))`)),
-         WF = Nj(FF, oF, "let bloxdSpPlain", !0 === pF ? "" : jF, pF);
-       return `fn ${jp.g}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\tif (${vF.join(" && ")}) {\n${WF.replace(/^\t/gm,"\t\t")}\t\treturn BloxdSky(bloxdSpPlain);\n\t}\n${Nj(FF,HF,"let bloxdSpColour",jF)}\treturn BloxdSky(bloxdSpColour);\n}\n`
+     function jV(VV, XV, PV, tV, pV) {
+       return 0 === PV ? null : (gV(XV, PV, tV * VV.BYTES_PER_ELEMENT, VV.BYTES_PER_ELEMENT, pV), new VV(XV, PV, tV))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1188-L1189` → after: `L784-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L784-L785) · [Before (L1188-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1188-L1189)

```diff
-     function Jp(FF, jF) {
-       return FF ? `\n\t${yp} = ${jF};\n` : ""
+     function ZV(VV, XV, PV, tV, pV) {
+       return 0 === XV ? null : (gV(VV, XV, PV, tV, pV), new DataView(VV, XV, PV))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1191-L1200` → after: `L787-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L787-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L787-L805) · [Before (L1191-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1191-L1200)

```diff
-     const Rp = `\t\tlet bloxdSpBox = bloxdSpD * (0.5 / max(max(abs(bloxdSpD.x), abs(bloxdSpD.y)), abs(bloxdSpD.z)));\n\t\tvar bloxdSpUvw = (${gp}.cubeMatrix * vec4f(bloxdSpBox, 1.0)).xyz;\n\t\tif (${gp}.cubeOppositeZ != 0.0) {\n\t\t\tbloxdSpUvw.z = -bloxdSpUvw.z;\n\t\t}\n\t\tvar  … [truncated]
- 
-     function Dp(FF, jF) {
-       if (!FF) return "";
-       const pF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? "fn bloxdSetCloudCover(bloxdSpCover: f32) {\n}\n" : "";
-       if (!jF) return `fn ${jp.g}(bloxdSpIn: BloxdSkyIn) -> BloxdSky {\n\treturn BloxdSky(vec3f(0.0));\n}\nfn ${jp.e}(bloxdSpDirection: vec3f) -> vec3f {\n\treturn vec3f(0.0);\n}\n${pF}`;
-       const HF = fj.e,
-         oF = fj.t,
-         vF = gp;
-       return `${tp.wgsl}@group(${HF}) @binding(${oF.lookup}) var ${Kp.texture}: texture_2d<f32>;\n@group(${HF}) @binding(${oF.lookupSampler}) var ${Kp.sampler}: sampler;\n@group(${HF}) @binding(${oF.uniform}) var<uniform> ${vF}: ${vp};\n@group(${HF}) @binding(${oF.cube}) var blox … [truncated]
+   },
+   39051: (VV, XV, PV) => {
+     PV.d(XV, {
+       d: () => tV,
+       f: () => nV,
+       g: () => TV,
+       h: () => wV,
+       k: () => bV,
+       l: () => kV,
+       o: () => ZV,
+       s: () => cV,
+       v: () => LV
+     });
+     class tV extends Error {
+       constructor(VV) {
+         super(`the join's code did not load: ${VV instanceof Error?VV.message:String(VV)}`, {
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1202` → after: `L807-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L807-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L807-L811) · [Before (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1202)

```diff
-     const hp = /^\s*#(ifdef|ifndef|if|elif|else|endif|define|undef)\b(.*)$/;
+     let pV = null,
+       fV = null,
+       IV = null;
+     const SV = [];
+     let gV = null;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1205-L1248` → after: `L814-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L814-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L814-L817) · [Before (L1205-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1205-L1248)

```diff
-       const pF = new Map(jF),
-         HF = [],
-         oF = [],
-         vF = () => 0 === oF.length || oF[oF.length - 1].active;
-       let WF = null;
-       const tF = () => {
-         const FF = [...pF].filter((FF => {
-             let [, jF] = FF;
-             return !0 !== jF
-           })),
-           jF = FF.map((FF => {
-             let [jF] = FF;
-             return jF
-           })).join("|");
-         WF = FF.length ? new RegExp(`\\b(${jF})\\b`, "g") : null
-       };
- ... (28 more removed lines; see GitHub link above)
+       try {
+         VV(XV)
+       } catch (PV) {
+         console.error("[bloxd-wasm-client] the game chunk's listener failed", PV)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1261-L1328` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L821) · [Before (L1261-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1261-L1328)

```diff
-     function Yp(FF, jF) {
-       var pF;
-       const HF = null !== (pF = FF.match(/defined|\d+(\.\d+)?|\w+|&&|\|\||==|!=|>=|<=|[()!<>]/g)) && void 0 !== pF ? pF : [];
-       let oF = 0;
-       const vF = () => HF[oF],
-         WF = () => HF[oF++],
-         tF = FF => {
-           const pF = /^\d/.test(FF) ? FF : jF.get(FF);
-           return "string" === typeof pF ? parseInt(pF) : Number.NaN
-         },
-         KF = () => {
-           const FF = WF();
-           if ("!" === FF) return !KF();
-           if ("(" === FF) {
-             const FF = CF();
-             return WF(), FF
- ... (52 more removed lines; see GitHub link above)
+     function ZV() {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1374-L1529` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L826) · [Before (L1374-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1374-L1529)

```diff
-       return Math.ceil(FF * FF / 32)
-     }
-     const pH = 8192,
-       HH = 1 << 18,
-       oH = 65536,
-       vH = 294912,
-       WH = 128,
-       tH = 4096,
-       KH = 16,
-       zH = 16385,
-       CH = 81921,
-       qH = 147457,
-       gH = 4194304;
-     const iH = [0, 0, 0],
-       lH = [0, 0, 0];
- 
- ... (140 more removed lines; see GitHub link above)
+       SV.push(VV), null !== gV && jV(VV, gV)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1533-L1538` → after: `L830-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L830-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L830-L836) · [Before (L1533-L1538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1533-L1538)

```diff
-       return Math.min(127, Math.max(0, Math.floor((.5 * FF + .5) * WH)))
-     }
- 
-     function JH(FF, jF, pF, HF, oF) {
-       for (let vF = 0; vF < 4; vF++)
-         for (let WF = 0; WF < 4; WF++) oF[4 * vF + WF] = FF[jF + 4 * vF] * pF[HF + WF] + FF[jF + 4 * vF + 1] * pF[HF + 4 + WF] + FF[jF + 4 * vF + 2] * pF[HF + 8 + WF] + FF[jF + 4 * vF + 3] * pF[HF + 12 + WF]
+       return pV ??= Promise.all([PV.e(89), PV.e(119), PV.e(92), PV.e(174), PV.e(95), PV.e(236), PV.e(268), PV.e(118), PV.e(256), PV.e(136), PV.e(259), PV.e(98), PV.e(322), PV.e(235), PV.e(97), PV.e(53), PV.e(186), PV.e(222), PV.e(224), PV.e(295), PV.e(137), PV.e(110), PV.e(73)]). … [truncated]
+         XV.loadAudio(VV), gV = XV;
+         for (const VV of SV) jV(VV, XV);
+         return XV
+       })).catch((VV => {
+         throw pV = null, VV
+       })), pV
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1540-L1578` → after: `L838-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L838-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L838-L843) · [Before (L1540-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1540-L1578)

```diff
- 
-     function RH(FF, jF, pF, HF, oF) {
-       const vF = FF[0] - jF,
-         WF = FF[1] - pF,
-         tF = FF[2] - HF,
-         KF = FF[3] - jF,
-         zF = FF[4] - pF,
-         CF = FF[5] - HF,
-         qF = FF[6] - jF,
-         gF = FF[7] - pF,
-         iF = FF[8] - HF;
-       if (Math.min(vF, KF, qF) > oF || Math.max(vF, KF, qF) < -oF) return !1;
-       if (Math.min(WF, zF, gF) > oF || Math.max(WF, zF, gF) < -oF) return !1;
-       if (Math.min(tF, CF, iF) > oF || Math.max(tF, CF, iF) < -oF) return !1;
-       const lF = KF - vF,
-         sF = zF - WF,
- ... (23 more removed lines; see GitHub link above)
+     async function kV(VV, XV) {
+       try {
+         const PV = await bV(VV);
+         await PV.loadClientGame(XV)
+       } catch (PV) {
+         throw new tV(PV)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1615-L1622` → after: `L848-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L848-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L848-L851) · [Before (L1615-L1622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1615-L1622)

```diff
-       let pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "trace";
-       const HF = `var<private> bloxdSpShadowPosition: vec3f;\nfn bloxdSpShadowLight() -> vec4f {\n\t// Towards the sun or moon, as the CPU works it out (sunShadowLight)\n\tlet bloxdSpLight = -${jF.shadowDirection};\n\treturn vec4f(bloxdSpLight, smoothstep(0.0, 0.1, bloxdSpLight.y … [truncated]
-         oF = "trace" === pF || "lit" === pF,
-         vF = "maskEdge" === pF ? "bloxdSpMaskEdge()" : "textureLoad(bloxdSpShadowMask, bloxdSpShadowPixel, 0).r",
-         WF = oF ? `\tlet bloxdSpOrigin = bloxdSpShadowPosition + bloxdSpShadowNormal * 0.25;\n\tlet bloxdSpMarch = bloxdSpShadowMarch(bloxdSpOrigin, bloxdSpLight.xyz, ${jF.renderOffset}, 64, true);\n\tvar bloxdSpLit = bloxdSpMarch.w;\n\tif (bloxdSpLit < 0.0) {\n\t\t// Out of step … [truncated]
-         tF = FF.sunShadow ? `var<private> bloxdSpShadowNormal: vec3f;\nvar<private> bloxdSpShadowEmissive: bool;\nvar<private> bloxdSpShadowFirstPerson: bool;\n${oF?function(){const[FF,jF,pF]=hH.t;return`fn bloxdSpRayFresh(o: vec3f, d: vec3f, offset: vec3i) -> bool {\n\tif (bloxd … [truncated]
-         KF = FF.airShadow ? `fn bloxdAirShadow(bloxdSpT: f32) -> f32 {\n\tlet bloxdSpLight = bloxdSpShadowLight();\n\tlet bloxdSpAt = mix(${jF.eyePosition}, bloxdSpShadowPosition, clamp(bloxdSpT, 0.0, 1.0));\n\treturn bloxdSpLight.w * bloxdSpVolumeAt(bloxdSpAt, ${jF.renderOffset} … [truncated]
-       return `${HF}${tF}${KF}`
+       fV = {
+         running: VV,
+         shell: XV
+       }
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1626-L1627` → after: `L854-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L854-L855) · [Before (L1626-L1627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1626-L1627)

```diff
-     function TH(FF) {
-       return `u32(clamp(round(bloxdSpMipLevel), 0.0, f32(textureNumLevels(${FF.texture}) - 1u)))`
+     function TV() {
+       return IV
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1629-L1637` → after: `L857-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L857-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L857-L866) · [Before (L1629-L1637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1629-L1637)

```diff
-     const LH = [0, 1, 2, 3, 4, 5, 6, 7, 8].map((FF => {
-         const jF = (FF, jF) => 0 === FF ? `-bloxdSpStep.${jF}` : 1 === FF ? "0.0" : `bloxdSpStep.${jF}`;
-         return `vec2f(${jF(FF%3,"x")}, ${jF(Math.floor(FF/3),"y")})`
-       })),
-       xH = "fn bloxdTexelNeighbourhood(bloxdSpTextureId: u32, bloxdSpUv: vec2f, bloxdSpMipLevel: f32) -> array<vec4f, 9> {\n\tlet bloxdSpStep = 1.0 / vec2f(bloxdTextureSize(bloxdSpMipLevel));\n";
-     const fH = `fn bloxdSpFlags(bloxdSpWord: u32) -> BloxdFlags {\n\tvar bloxdSpOut: BloxdFlags;\n${Tj.i.map((FF=>{let[jF,pF]=FF;return`\tbloxdSpOut.${jF} = (bloxdSpWord & ${pF}u) != 0u;\n`})).join("")}\treturn bloxdSpOut;\n}\n`;
- 
-     function aH(FF) {
-       return `bloxdSpFlags(${FF})`
+     async function wV(VV) {
+       const XV = fV;
+       if ((null === XV || void 0 === XV ? void 0 : XV.running) !== VV) throw new Error("the core's session has ended");
+       const PV = await bV(XV.shell.audio).catch((VV => {
+         throw new tV(VV)
+       }));
+       if (null !== IV) return IV;
+       if (fV !== XV || VV.isStopped) throw new Error("the core stopped while the game code loaded");
+       if (IV = PV.startGameHost(VV, XV.shell), null === IV) throw new Error("the core's shared tables didn't read, so the game can't start");
+       return IV
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L1641-L1644` → after: `L869-L870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L869-L870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/260.js#L869-L870) · [Before (L1641-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/260.js#L1641-L1644)

```diff
-     function EH(FF, jF, pF, HF, oF) {
-       const vF = FF.indexOf(jF);
-       if (vF < 0 || FF.indexOf(jF, vF + 1) >= 0) throw new Error(`Lite's ${oF} program changed at the shader pack ${HF} hook: ${vF<0?"no":"more than one"} anchor (lite/${oF}ShaderPack.ts)`);
-       return FF.slice(0, vF) + pF + FF.slice(vF + jF.length)
+     function nV() {
+       null !== IV && (null !== gV ? gV.endGameHost(IV) : IV.closeGame()), IV = null, fV = null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4-L7` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L4) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L4-L7)

```diff
-   38655: (FF, jF, pF) => {
-     function HF(FF) {
-       return "fetch" === FF || "timeout" === FF || "integrity" === FF ? "download" : "browser"
-     }
+   55393: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L9-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L6) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L9-L10)

```diff
-       b: () => oF,
-       c: () => KF,
+       d: () => wV,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L14-L44` → after: `L9-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L9-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L9-L24) · [Before (L14-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L14-L44)

```diff
-       l: () => zF,
-       n: () => HF,
-       q: () => vF
-     });
-     const oF = "https://discord.gg/playbloxd";
- 
-     function vF(FF, jF) {
-       return "download" === FF ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === FF || "noContext" === FF || "graphicsLost" === FF ? {
- ... (15 more removed lines; see GitHub link above)
+       m: () => jV
+     });
+     var tV = PV(40082),
+       pV = PV(41701),
+       fV = PV(41695);
+ 
+     function IV(VV, XV, PV, tV) {
+       const pV = fV.t;
+       XV.fill(0), VV.gravity.toArray(XV, pV.gravity), VV.colorDead.toArray(XV, pV.colorDead), PV[pV.ramp] = VV.useRampGradients ? 1 : 0;
+       const IV = VV.getColorGradients(),
+         SV = bV(VV, IV, "colour", tV);
+       PV[pV.colorCount] = SV;
+       for (let fV = 0; fV < SV; fV++) {
+         var gV;
+         const VV = IV[kV(IV, fV)];
+         XV[pV.colorPositions + fV] = VV.gradient, VV.color1.toArray(XV, pV.color1 + 4 * fV), (null !== (gV = VV.color2) && void 0 !== gV ? gV : VV.color1).toArray(XV, pV.color2 + 4 * fV)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L48` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L36) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L48)

```diff
-     function WF(FF, jF) {
+     function SV() {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L50-L51` → after: `L38-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L38-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L38-L252) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L50-L51)

```diff
-         ...vF(FF, jF),
-         help: jF ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${FF}StillHelp`
+         key: [],
+         texels: new Uint8Array(4 * fV.i)
+       }
+     }
+     const gV = [];
+ 
+     function jV(VV, XV) {
+       return ZV(VV, gV), !nV(gV, XV.key) && (XV.key.length = 0, XV.key.push(...gV), XV.key.length > 0 && function(VV, XV) {
+         for (let PV = 0; PV < fV.i; PV++) pV.l.GetCurrentGradient(PV / fV.i, VV, ((VV, XV, PV) => {
+           tV.Color3.LerpToRef(VV.color, XV.color, PV, cV)
+         })), XV[4 * PV] = 255 * cV.r, XV[4 * PV + 1] = 255 * cV.g, XV[4 * PV + 2] = 255 * cV.b, XV[4 * PV + 3] = 255
+       }(VV.getRampGradients(), XV.texels), !0)
+     }
+ 
+     function ZV(VV, XV) {
+       XV.length = 0;
+ ... (199 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L56-L63` → after: `L258-L522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L258-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L258-L522) · [Before (L56-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L56-L63)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${FF}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
+       return dV.has(VV)
+     }
+ 
+     function iV(VV) {
+       dV.add(VV)
+     }
+     const zV = {
+       create: (VV, XV) => ((0, UV.o)(VV, new WV(VV.name, XV)), FV.d.defines()),
+       write: () => {},
+       addFeature: (VV, XV) => {
+         const PV = VV.mirror;
+         XV.feature === EV.h && XV.state.dirLightCount > 0 && (VV.disableLighting = !0, (0, OV.db)(VV)), "BLOXD_LIGHTING" in XV.defines && (0, YV.m)(PV), XV.feature === lV.e && ((0, sV.i)(XV.state, rV), function(VV, XV) {
+           const PV = VV.xJ().QL();
+           setTimeout((() => {
+             PV.atlasArrays(XV.sources).then((PV => {
+               (0, sV.b)(VV, XV, PV.map((VV => ({
+ ... (249 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L69-L73` → after: `L602-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L602-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L602-L782) · [Before (L69-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L69-L73)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: jF ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: FF.code
+         srcFactor: PX.get(PV),
+         dstFactor: PX.get(tV),
+         operation: pV
+       }
+     }
+     let IX = null;
+ 
+     function SX(VV) {
+       IX = VV
+     }
+     const gX = new WeakSet;
+ 
+     function jX(VV) {
+       return gX.has(VV)
+     }
+ 
+ ... (165 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L75-L77` → after: `L784-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L784-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L784-L787) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L75-L77)

```diff
-         discordLink: jF,
-         confirm: "general:reload",
-         cancel: "general:back"
+         targets: [{
+           format: IV,
+           writeMask: SV
+         }]
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L81` → after: `L791-L954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L791-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L791-L954) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L81)

```diff
-     function zF() {
+     function sX(VV, XV) {
+       VV._renderables.push(XV)
+     }
+ 
+     function YX(VV) {
+       return VV._device
+     }
+ 
+     function UX(VV) {
+       var XV, PV;
+       return null !== (XV = null === (PV = VV._frameGraph) || void 0 === PV ? void 0 : PV._tasks) && void 0 !== XV ? XV : []
+     }
+ 
+     function CX(VV) {
+       return VV._currentEncoder
+     }
+ ... (148 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L83-L89` → after: `L956-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR956) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L956-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L956-L961) · [Before (L83-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L83-L89)

```diff
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
+         position: XV,
+         exposure: `${VV}.exposure`,
+         turbidity: `${VV}.turbidity`,
+         rayleigh: `${VV}.rayleigh`,
+         zenithOffset: `${VV}.zenithOffset`,
+         tint: PV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L95-L99` → after: `L1050-L1315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1050-L1315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L1050-L1315) · [Before (L95-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L95-L99)

```diff
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: pF ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: FF.reason
+         slots: PV,
+         floats: Math.max(4, 4 * Math.ceil(tV / 4)),
+         wgsl: `${fV.join("\n")}\nstruct ${VV} {\n${pV.join("\n")}\n}\n`,
+         stridedArrays: IV
+       }
+     }
+     const pP = [{
+         name: "fogColour",
+         type: "vec3"
+       }, {
+         name: "sunOpacity",
+         type: "float"
+       }, {
+         name: "skyLightColour",
+         type: "vec3"
+       }, {
+ ... (250 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L101-L103` → after: `L1317-L1409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L1317-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/261.js#L1317-L1409) · [Before (L101-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/261.js#L101-L103)

```diff
-         discordLink: null === FF.name,
-         confirm: jF ? "general:reconnect" : FF.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+         ZV = () => {
+           let VV = jV();
+           for (;
+             "||" === fV();) {
+             IV();
+             const XV = jV();
+             VV = VV || XV
+           }
+           return VV
+         },
+         cV = ZV();
+       if (pV !== tV.length) throw new Error(`Cannot evaluate #if ${VV}`);
+       return cV
+     }
+     var OP = PV(40211),
+       FP = PV(40325),
+ ... (77 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/262.js#L4-L6)

```diff
-   38668: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       CreateCustomLobby: () => MF
+   39119: (VV, XV, PV) => {
+     function tV(VV) {
+       return "fetch" === VV || "timeout" === VV || "integrity" === VV ? "download" : "browser"
+     }
+     PV.d(XV, {
+       b: () => pV,
+       f: () => gV,
+       i: () => ZV,
+       j: () => SV,
+       k: () => IV,
+       n: () => jV,
+       q: () => tV,
+       s: () => fV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L8-L34` → after: `L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/262.js#L18) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/262.js#L8-L34)

```diff
-     pF(38670);
-     var HF = pF(5785),
-       oF = pF(51),
-       vF = pF(1920),
-       WF = pF(1233),
-       tF = pF.n(WF),
-       KF = pF(4638),
-       zF = pF(1252),
-       CF = pF(1324),
-       qF = pF(5744),
-       gF = pF(1665),
-       iF = pF(38672),
-       lF = pF(1314),
-       sF = pF(1537),
-       ZF = pF(1730),
-       yF = pF(20),
- ... (11 more removed lines; see GitHub link above)
+     const pV = "https://discord.gg/playbloxd";
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L36-L81` → after: `L20-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L20-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/262.js#L20-L46) · [Before (L36-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/262.js#L36-L81)

```diff
-     function MF(FF) {
-       var jF, pF, WF, MF;
-       let {
-         gameNameWithVariation: TF,
-         close: LF,
-         initialDefaultGamemode: xF
-       } = FF;
-       const {
-         t: fF
-       } = (0, lF.C)(), aF = (0, ZF.useNavigatePreserveSearch)(), [VF, EF] = (0, oF.useState)("Enter"), [dF, nF] = (0, oF.useState)(""), BF = oF.useRef(null), AF = null === (jF = hF.c[TF]) || void 0 === jF ? void 0 : jF.showWorldsInsteadOfCustomLobbies, UF = AF ? 1 : null === (pF  … [truncated]
-       xF || (xF = "classic_creative" === TF || "classic_creativeFlat" === TF ? "creative" : "classic" === TF ? "peaceful" : "survival");
-       const SF = {
-         baseOptions: {
-           gameNameWithVariation: AF ? "classic" : TF,
-           name: "",
-           visibility: "unlisted"
- ... (30 more removed lines; see GitHub link above)
+     function fV(VV, XV) {
+       return "download" === VV ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === VV || "noContext" === VV || "graphicsLost" === VV ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${VV}Title`,
+         help: `wasmUnsupported:${VV}Help${XV?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+ ... (11 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L83-L90` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/262.js#L48-L51) · [Before (L83-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/262.js#L83-L90)

```diff
-       function kF(FF, jF) {
-         cF({
-           ...wF,
-           baseOptions: {
-             ...wF.baseOptions,
-             [FF]: jF
-           }
-         })
+     function IV(VV, XV) {
+       return {
+         ...fV(VV, XV),
+         help: XV ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${VV}StillHelp`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L557-L595` → after: `L56-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L56-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/262.js#L56-L64) · [Before (L557-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/262.js#L557-L595)

```diff
-       let {
-         ownedSchematics: jF,
-         currentWorldSchematicId: pF,
-         onClose: oF
-       } = FF;
-       const {
-         t: WF
-       } = (0, vF.C)(), [tF, qF] = (0, HF.useState)(null);
-       return (0, zF.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === tF && (0, zF.jsxs)(zF.Fragment, {
-           children: [(0, zF.jsx)("h1", {
-             className: "SchematicPopupTitle",
-             children: WF("worldBuilder:schematicList")
-           }), (0, zF.jsx)("h2", {
-             className: "SchematicPopupSubtitle",
- ... (23 more removed lines; see GitHub link above)
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${VV}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L598-L663` → after: `L67-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L67-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/262.js#L67-L78) · [Before (L598-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/262.js#L598-L663)

```diff
-     function gF(FF) {
-       let {
-         ownedSchematics: jF,
-         currentWorldSchematicId: pF,
-         onClose: HF
-       } = FF;
-       oF.NotificationProvider.showCustomPopup({
-         body: FF => (0, zF.jsx)(qF, {
-           ownedSchematics: jF,
-           currentWorldSchematicId: pF,
-           onClose: FF
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: HF,
-         unlockPointerKey: "schematicListPopup"
-       })
- ... (50 more removed lines; see GitHub link above)
+     function gV(VV, XV) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: XV ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: VV.code
+         },
+         discordLink: XV,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L666-L702` → after: `L81-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L81-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/262.js#L81-L90) · [Before (L666-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/262.js#L666-L702)

```diff
-     function CF(FF) {
-       let {
-         mapTypes: jF,
-         value: pF,
-         onChange: HF,
-         showAll: zF,
-         disabled: CF = !1,
-         children: qF
-       } = FF;
-       const {
-         t: gF
-       } = (0, tF.C)();
-       return (0, KF.jsxs)("div", {
-         className: oF()("BloxdForm MapTypeForm", {
-           BasicOptions: !zF
-         }),
- ... (21 more removed lines; see GitHub link above)
+     function jV() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L704-L705` → after: `L92-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L92-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/262.js#L92-L106) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/262.js#L704-L705)

```diff
-   },
-   38670: () => {}
+ 
+     function ZV(VV, XV, PV) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: PV ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: VV.reason
+         },
+         discordLink: null === VV.name,
+         confirm: XV ? "general:reconnect" : VV.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
+       }
+     }
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (19 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L4-L478) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L4)

```diff
-   38672: (FF, jF, pF) => {
+   39133: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       CreateCustomLobby: () => WV
+     });
+     PV(39139);
+     var tV = PV(5944),
+       pV = PV(70),
+       fV = PV(1982),
+       IV = PV(1250),
+       SV = PV.n(IV),
+       gV = PV(4935),
+       jV = PV(1272),
+       ZV = PV(1351),
+       cV = PV(5901),
+       bV = PV(1736),
+       kV = PV(39146),
+ ... (459 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L7` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L480) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L6-L7)

```diff
-       d: () => CF,
-       f: () => gF
+       e: () => gV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L9-L15` → after: `L482-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L482-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L482-L517) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L9-L15)

```diff
-     var HF = pF(51),
-       oF = pF(1571),
-       vF = pF(1314),
-       WF = pF(1545),
-       tF = pF(5115),
-       KF = pF(6197),
-       zF = pF(1429);
+     var tV = PV(1250),
+       pV = PV.n(tV),
+       fV = PV(70),
+       IV = PV(5895),
+       SV = PV(1452);
+ 
+     function gV(VV) {
+       let {
+         locked: XV,
+         children: PV
+       } = VV;
+       const tV = (0, fV.useRef)(null),
+         gV = (0, IV.d)(tV, "y");
+       return (0, SV.jsx)("div", {
+         ref: tV,
+         className: pV()("CreateCustomLobbyBody", {
+ ... (20 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L27` → after: `L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R529) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L529) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L27)

```diff
-       } = (0, vF.C)();
+       } = (0, fV.F)();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L30` → after: `L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L532) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L30)

```diff
-         children: [jF && (0, zF.jsx)(WF.b, {}), !jF && 0 === pF.length && (0, zF.jsx)("div", {
+         children: [XV && (0, jV.jsx)(IV.d, {}), !XV && 0 === PV.length && (0, jV.jsx)("div", {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L33` → after: `L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L535) · [Before (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L33)

```diff
-         }), !jF && pF.map((FF => (0, zF.jsx)(tF.f, {
+         }), !XV && PV.map((VV => (0, jV.jsx)(SV.e, {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L62` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L564) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L62)

```diff
-       } = (0, vF.C)(), [tF, qF] = (0, HF.useState)(null);
+       } = (0, fV.F)(), [SV, cV] = (0, tV.useState)(null);
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L83` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L585) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L83)

```diff
-         }), null !== tF && (0, zF.jsx)(KF.f, {
+         }), null !== SV && (0, jV.jsx)(gV.g, {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L114-L116` → after: `L616-L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L616-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L616-L619) · [Before (L114-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L114-L116)

```diff
-   54899: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       runClientGameMessage: () => MF
+   39154: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => jV,
+       f: () => ZV
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L118-L123` → after: `L621-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L621-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L621-L622) · [Before (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L118-L123)

```diff
-     var HF = pF(2571),
-       oF = pF(2614),
-       vF = pF(1518),
-       WF = pF(38672),
-       tF = pF(6240),
-       KF = pF(1233),
+     PV(70);
+     var tV = PV(1250),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L125-L131` → after: `L624-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L624-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L624-L627) · [Before (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L125-L131)

```diff
-       CF = pF(51),
-       qF = pF(1571),
-       gF = pF(1665),
-       iF = pF(362),
-       lF = pF(1314),
-       sF = pF(1550),
-       ZF = pF(1429);
+       fV = PV(5944),
+       IV = PV(396),
+       SV = PV(1338),
+       gV = PV(1452);
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L135` → after: `L631-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L631-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L631-L634) · [Before (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L135)

```diff
-         onFilePicked: jF
+         value: XV,
+         onChange: PV,
+         showAll: tV,
+         disabled: jV = !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L139-L148` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L638) · [Before (L139-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L139-L148)

```diff
-       } = (0, lF.C)(), [HF, oF] = (0, CF.useState)(null), {
-         getRootProps: vF,
-         getInputProps: WF,
-         isDragActive: KF
-       } = (0, tF.d)({
-         onDrop: FF => {
-           FF.length > 0 && oF(FF[0])
-         },
-         useFsAccessApi: !1
-       }), qF = HF && HF.size > 1024 * iF.od;
+       } = (0, SV.F)();
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L150-L192` → after: `L640-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L640-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L640-L661) · [Before (L150-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L150-L192)

```diff
-         className: "SchematicUploadContainer",
-         children: [(0, ZF.jsxs)("div", {
-           ...vF({
-             className: zF()("SchematicUpload", {
-               ActiveDrag: KF
-             })
-           }),
-           children: [(0, ZF.jsx)("input", {
-             ...WF({
-               accept: ".bloxdschem"
-             })
-           }), !KF && HF ? (0, ZF.jsxs)(ZF.Fragment, {
-             children: [(0, ZF.jsx)("div", {
-               className: zF()("SchematicUploadIcon", "Active", {
-                 TooBig: qF
-               }),
- ... (27 more removed lines; see GitHub link above)
+         className: pV()("BloxdForm GamemodeForm", {
+           BasicOptions: !tV
+         }),
+         children: [(0, gV.jsx)("div", {
+           className: "SectionTitle",
+           children: ZV("classic:defaultGamemode")
+         }), (0, gV.jsx)("div", {
+           className: "SectionBody",
+           children: fV.H.map((VV => tV || (0, fV.y)(VV) ? (0, gV.jsx)("button", {
+             type: "button",
+             className: pV()("WorldGamemode", {
+               Selected: XV === VV
+             }),
+             disabled: jV,
+             onClick: () => {
+               PV(VV)
+ ... (6 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L199-L202` → after: `L668-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L668-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L668-L673) · [Before (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L199-L202)

```diff
-         ownedSchematics: jF,
-         onClose: pF,
-         onChosenPreset: HF,
-         onChosenFile: oF
+         mapTypes: XV,
+         value: PV,
+         onChange: tV,
+         showAll: jV,
+         disabled: ZV = !1,
+         children: cV
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L206-L213` → after: `L677-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L677-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L677-L684) · [Before (L206-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L206-L213)

```diff
-       } = (0, lF.C)();
-       return (0, ZF.jsxs)(ZF.Fragment, {
-         children: [(0, ZF.jsx)("h1", {
-           className: "SchematicPopupTitle",
-           children: vF("worldBuilder:loadSchematic")
-         }), (0, ZF.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: vF("worldBuilder:chooseOneOfYourSchematics")
+       } = (0, SV.F)();
+       return (0, gV.jsxs)("div", {
+         className: pV()("BloxdForm MapTypeForm", {
+           BasicOptions: !jV
+         }),
+         children: [(0, gV.jsx)("div", {
+           className: "SectionTitle",
+           children: bV("customLobby:mapType")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L215-L219` → after: `L686-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L686-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L686-L694) · [Before (L215-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L215-L219)

```diff
-           className: "SchematicPopupSchematicListContainer",
-           children: (0, ZF.jsx)(WF.d, {
-             schematics: jF,
-             onSchematicPicked: FF => {
-               HF(FF.schematicId), pF()
+           className: "SectionBody",
+           children: XV.map((VV => jV || (0, fV.B)(VV) ? (0, gV.jsx)("button", {
+             type: "button",
+             className: pV()("MapType", {
+               Selected: PV === VV
+             }),
+             disabled: ZV,
+             onClick: () => {
+               tV(VV)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L221-L237` → after: `L696-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L696-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L696-L701) · [Before (L221-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L221-L237)

```diff
-             loading: !1,
-             disableAutoExport: !0
-           })
-         }), (0, ZF.jsx)("h2", {
-           className: "SchematicPopupSubtitle",
-           children: vF("worldBuilder:uploadNewSchematic")
-         }), (0, ZF.jsx)(yF, {
-           onFilePicked: async FF => {
-             try {
-               await oF(FF)
-             } catch (jF) {
-               console.warn("Schematic upload failed", jF)
-             } finally {
-               pF()
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+             style: {
+               "--background-image": `url(${IV.k[VV]})`
+             },
+             children: IV.j[VV]
+           }, VV) : null))
+         }), cV]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L240-L545` → after: `L704-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/263.js#L704-L705) · [Before (L240-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/263.js#L240-L545)

```diff
-     var RF = pF(6197),
-       DF = pF(1920),
-       hF = pF(5463),
-       bF = pF(1348);
- 
-     function OF(FF) {
-       var jF;
-       let {
-         ownedSchematics: pF,
-         onClose: HF,
-         onChosenEdit: oF,
-         onChosenNew: vF,
-         onChosenDownload: tF
-       } = FF;
-       const {
-         t: KF
- ... (290 more removed lines; see GitHub link above)
+   },
+   39139: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L2)

```diff
- export const ids = [63, 264];
+ export const ids = [264];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4-L8686` → after: `L4-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L15) · [Before (L4-L8686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L4-L8686)

```diff
-   40937: (FF, jF, pF) => {
-     var HF = {
-       "./combat_1.png": 40943,
-       "./dungeon_crumbling_crypt.png": 40948,
-       "./dungeon_frozen_hollow.png": 40954,
-       "./dungeon_wildwood_grove.png": 40963,
-       "./dungeons.png": 40967,
-       "./farming_1.png": 40971,
-       "./fishing_1.png": 40978,
-       "./hub.png": 40981,
-       "./island.png": 40989,
-       "./mining_1.png": 40998,
-       "./mining_1_bridge.png": 41006,
-       "./mining_1_gallery.png": 41015,
-       "./mining_1_hollow.png": 41017,
-       "./mining_1_village.png": 41022
- ... (8667 more removed lines; see GitHub link above)
+   39146: (VV, XV, PV) => {
+     PV.d(XV, {
+       b: () => ZV,
+       c: () => bV
+     });
+     var tV = PV(70),
+       pV = PV(1634),
+       fV = PV(1338),
+       IV = PV(1593),
+       SV = PV(5320),
+       gV = PV(6362),
+       jV = PV(1452);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8694` → after: `L19-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L19-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L19-L23) · [Before (L8694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L8694)

```diff
-         controller: jF
+         loading: XV,
+         schematics: PV,
+         onSchematicPicked: tV,
+         selectedSchematicIdList: pV = [],
+         disableAutoExport: gV
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8698-L8700` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L27) · [Before (L8698-L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L8698-L8700)

```diff
-       } = (0, go.C)(), HF = (0, io.j)(Rp, jF.getSnapshot());
-       if (!HF) return null;
-       const oF = "arrival" === HF.phase;
+       } = (0, fV.F)();
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8702-L8822` → after: `L29-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L29-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L29-L41) · [Before (L8702-L8822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L8702-L8822)

```diff
-         className: oo()("SkyblockPortalTransit", {
-           Departure: !oF,
-           Arrival: oF
-         }),
-         style: {
-           "--portal-rgb": dW(HF.colour),
-           "--portal-duration": `${HF.durationMs}ms`
-         },
-         role: "status",
-         "aria-live": "polite",
-         children: [(0, so.jsx)("div", {
-           className: "SkyblockPortalTransitVeil",
-           "aria-hidden": "true"
-         }), (0, so.jsx)("div", {
-           className: "SkyblockPortalTransitRim",
-           "aria-hidden": "true",
- ... (105 more removed lines; see GitHub link above)
+         className: "SchematicList",
+         children: [XV && (0, jV.jsx)(IV.d, {}), !XV && 0 === PV.length && (0, jV.jsx)("div", {
+           className: "NoSchematicsText",
+           children: ZV("worldBuilder:noSavedSchematic")
+         }), !XV && PV.map((VV => (0, jV.jsx)(SV.e, {
+           source: {
+             type: "schematic",
+             schematic: VV
+           },
+           gameWidth: "25%",
+           useLongRatio: !0,
+           onClick: () => {
+             tV(VV)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8824-L8891` → after: `L43-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L43-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L43-L50) · [Before (L8824-L8891)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L8824-L8891)

```diff
-           children: (0, so.jsx)(zo.c, {
-             itemName: "Gold Coin",
-             amount: 0
-           })
-         }, vF))
-       }
-       return (0, so.jsx)("div", {
-         className: "SkyblockDailyRewardCoins",
-         children: oF
-       })
-     }
- 
-     function wW(FF) {
-       let {
-         day: jF
-       } = FF;
- ... (52 more removed lines; see GitHub link above)
+           isSelected: pV.includes(VV.schematicId),
+           hideCcu: !0,
+           hideFavourites: !0,
+           showPublishedChip: !0,
+           hideUnpublishedChip: !0,
+           disabled: VV.isAutoExported && gV,
+           disabledReason: "worldBuilder:autoExportDisabled"
+         }, VV.schematicId)))]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8897` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L56-L58) · [Before (L8897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L8897)

```diff
-         view: jF
+         ownedSchematics: XV,
+         currentWorldSchematicId: PV,
+         onClose: pV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8901-L8931` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L62) · [Before (L8901-L8931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L8901-L8931)

```diff
-       } = (0, go.C)(), HF = (0, OF.useRef)(null), oF = (0, OF.useRef)(null), [vF, WF] = (0, OF.useState)(null);
-       (0, OF.useLayoutEffect)((() => {
-         var FF;
-         const jF = null === (FF = HF.current) || void 0 === FF ? void 0 : FF.getBoundingClientRect();
-         if (jF) {
-           var pF, vF;
-           const FF = Array.from(null !== (pF = null === (vF = oF.current) || void 0 === vF ? void 0 : vF.children) && void 0 !== pF ? pF : [], (FF => AW(FF.getBoundingClientRect())));
-           WF({
-             origin: AW(jF),
-             target: BW(),
-             itemOrigins: FF,
-             itemTarget: UW()
-           })
-         }
-       }), []);
-       const tF = QF(jF.day),
- ... (15 more removed lines; see GitHub link above)
+       } = (0, fV.F)(), [SV, cV] = (0, tV.useState)(null);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8933-L8982` → after: `L64-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L64-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L64-L81) · [Before (L8933-L8982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L8933-L8982)

```diff
-         className: oo()("SkyblockDailyReward", {
-           Jackpot: jF.day === XF
-         }),
-         style: {
-           "--daily-duration": `${jF.durationMs}ms`
-         },
-         role: "status",
-         "aria-live": "polite",
-         children: [(0, so.jsx)("div", {
-           className: "SkyblockDailyRewardGlow",
-           "aria-hidden": "true"
-         }), (0, so.jsxs)("div", {
-           className: "SkyblockDailyRewardCard",
-           children: [(0, so.jsxs)("div", {
-             className: "SkyblockDailyRewardHeading",
-             children: [(0, so.jsx)("span", {
- ... (34 more removed lines; see GitHub link above)
+         className: "SchematicListWindow",
+         children: [null === SV && (0, jV.jsxs)(jV.Fragment, {
+           children: [(0, jV.jsx)("h1", {
+             className: "SchematicPopupTitle",
+             children: IV("worldBuilder:schematicList")
+           }), (0, jV.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: IV("worldBuilder:clickSchematicForOptions")
+           }), (0, jV.jsx)("div", {
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, jV.jsx)(ZV, {
+               loading: !1,
+               schematics: XV,
+               onSchematicPicked: VV => {
+                 cV(VV)
+               },
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8984-L8991` → after: `L83-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L83-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L83-L91) · [Before (L8984-L8991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L8984-L8991)

```diff
-         }), null !== vF && (0, so.jsx)(SW, {
-           origin: vF.origin,
-           target: vF.target,
-           count: jF.flyingCoins
-         }), null !== vF && vF.itemOrigins.length === jF.items.length && (0, so.jsx)(eW, {
-           items: jF.items,
-           origins: vF.itemOrigins,
-           target: vF.itemTarget
+         }), null !== SV && (0, jV.jsx)(gV.g, {
+           schematic: SV,
+           inSourceWorld: SV.schematicId === PV,
+           onSchematicUpdate: VV => {
+             cV(VV)
+           },
+           onClose: () => {
+             cV(null), pV()
+           }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9052-L9053` → after: `L98-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L98-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L98-L100) · [Before (L9052-L9053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9052-L9053)

```diff
-         letter: oF,
-         index: vF
+         ownedSchematics: XV,
+         currentWorldSchematicId: PV,
+         onClose: tV
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9055-L9086` → after: `L102-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L102-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L102-L110) · [Before (L9055-L9086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9055-L9086)

```diff
-       const {
-         t: WF
-       } = (0, go.C)(), tF = null !== (jF = null === (pF = oF.items[0]) || void 0 === pF ? void 0 : pF.itemName) && void 0 !== jF ? jF : kW;
-       return (0, so.jsxs)("li", {
-         className: "SkyblockMailboxLetter",
-         style: NW(vF),
-         children: [(0, so.jsx)("div", {
-           className: "SkyblockMailboxStamp",
-           "aria-hidden": "true",
-           children: (0, so.jsx)(zo.c, {
-             itemName: tF,
-             amount: 0
-           })
-         }), (0, so.jsx)("div", {
-           className: "SkyblockMailboxReason",
-           children: WF(oF.reasonKey, null !== (HF = oF.reasonParams) && void 0 !== HF ? HF : void 0)
- ... (16 more removed lines; see GitHub link above)
+       pV.NotificationProvider.showCustomPopup({
+         body: VV => (0, jV.jsx)(cV, {
+           ownedSchematics: XV,
+           currentWorldSchematicId: PV,
+           onClose: VV
+         }),
+         middleScreenPopupClassName: "SchematicPopup",
+         onClose: tV,
+         unlockPointerKey: "schematicListPopup"
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9092` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L135) · [Before (L9092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9092)

```diff
-         view: jF
+         onFilePicked: XV
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9096-L9126` → after: `L139-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L139-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L139-L154) · [Before (L9096-L9126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9096-L9126)

```diff
-       } = (0, go.C)();
-       return (0, so.jsx)("div", {
-         className: "SkyblockMailbox",
-         style: {
-           "--mail-duration": `${jF.durationMs}ms`,
-           "--flag-up": "300ms",
-           "--door-open": "500ms",
-           "--more-land": `${PW(jF.letters.length)+300}ms`
-         },
-         role: "status",
-         "aria-live": "polite",
-         children: (0, so.jsxs)("div", {
-           className: "SkyblockMailboxCard",
-           children: [(0, so.jsxs)("div", {
-             className: "SkyblockMailboxHeading",
-             children: [(0, so.jsx)(Ft, {
- ... (15 more removed lines; see GitHub link above)
+       } = (0, LV.F)(), [tV, pV] = (0, ZV.useState)(null), {
+         getRootProps: fV,
+         getInputProps: IV,
+         isDragActive: gV
+       } = (0, SV.b)({
+         onDrop: VV => {
+           VV.length > 0 && pV(VV[0])
+         },
+         useFsAccessApi: !1
+       }), cV = tV && tV.size > 1024 * kV.qd;
+       return (0, wV.jsxs)("div", {
+         className: "SchematicUploadContainer",
+         children: [(0, wV.jsxs)("div", {
+           ...fV({
+             className: jV()("SchematicUpload", {
+               ActiveDrag: gV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9224-L9233` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L157-L161) · [Before (L9224-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9224-L9233)

```diff
-           style: {
-             "--glowtide-colour": oF.colour
-           },
-           "aria-label": pF("skyblockGame:glowtideChipLabel"),
-           children: [(0, so.jsx)("div", {
-             className: "SkyblockGlowtideChipOrb"
-           }), oF.inRange ? (0, so.jsx)("span", {
-             className: "SkyblockGlowtideChipCall SmallTextBold",
-             children: pF("skyblockGame:glowtideChipInRange")
-           }, `call:${oF.inRangeToken}`) : (0, so.jsxs)(so.Fragment, {
+           children: [(0, wV.jsx)("input", {
+             ...IV({
+               accept: ".bloxdschem"
+             })
+           }), !gV && tV ? (0, wV.jsxs)(wV.Fragment, {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9235-L9240` → after: `L163-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L163-L167) · [Before (L9235-L9240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9235-L9240)

```diff
-               ref: jF.mountArrow,
-               className: "SkyblockGlowtideChipArrow"
-             }), (0, so.jsx)("span", {
-               className: "SkyblockGlowtideChipDistance SmallTextBold",
-               children: pF("skyblockGame:waypointDistance", {
-                 distance: DF(oF.distance, HF.code)
+               className: jV()("SchematicUploadIcon", "Active", {
+                 TooBig: cV
+               }),
+               children: (0, wV.jsx)(TV.e, {
+                 name: "file-lines"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9242-L9457` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L169-L170) · [Before (L9242-L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9242-L9457)

```diff
-             })]
-           })]
-         })
-       })
-     }
- 
-     function Wt(FF) {
-       let {
-         controller: jF
-       } = FF;
-       const {
-         t: pF
-       } = (0, go.C)(), HF = (0, io.j)(YH, jF.getSnapshot());
-       return null === HF ? null : (0, so.jsx)(Wo.h, {
-         placement: "statBars",
-         children: (0, so.jsxs)("div", {
- ... (200 more removed lines; see GitHub link above)
+             }), (0, wV.jsx)("div", {
+               className: "SchematicUploadInstructions Active",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9459-L9461` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L172-L173) · [Before (L9459-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9459-L9461)

```diff
-             }, FF.island)))
-           }), (0, so.jsxs)("div", {
-             className: "SkyblockTideChartsBody",
+             })]
+           }) : (0, wV.jsxs)(wV.Fragment, {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9463-L9469` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L175-L177) · [Before (L9463-L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9463-L9469)

```diff
-               className: "SkyblockTideChartsMap",
-               role: "img",
-               "aria-label": vF.gridLabel,
-               children: (0, so.jsx)(Kt, {
-                 chart: vF,
-                 showHere: !0,
-                 className: "Large"
+               className: "SchematicUploadIcon",
+               children: (0, wV.jsx)(TV.e, {
+                 name: "up-from-bracket"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9471-L9509` → after: `L179-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L179-L181) · [Before (L9471-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9471-L9509)

```diff
-             }), (0, so.jsxs)("div", {
-               className: "SkyblockTideChartsInfo",
-               children: [(0, so.jsx)("h3", {
-                 children: vF.islandName
-               }), (0, so.jsx)("p", {
-                 className: "SkyblockTideChartsLit",
-                 children: vF.litText
-               }), null === vF.pictureName ? (0, so.jsx)("p", {
-                 className: "SkyblockTideChartsPicture",
-                 children: HF("skyblockGame:tideChartsPictureHidden")
-               }) : (0, so.jsx)("p", {
-                 className: "SkyblockTideChartsPicture Revealed",
-                 children: HF("skyblockGame:tideChartsPictureRevealed", {
-                   picture: vF.pictureName
-                 })
-               }, vF.pictureName), (0, so.jsxs)("ul", {
- ... (23 more removed lines; see GitHub link above)
+             }), (0, wV.jsx)("div", {
+               className: "SchematicUploadInstructions",
+               children: PV("worldBuilder:dragAFileHere")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9512-L9513` → after: `L184-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L184-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L184-L194) · [Before (L9512-L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9512-L9513)

```diff
-         })
-       }) : null
+         }), (0, wV.jsx)(bV.k, {
+           disabled: cV || !tV,
+           className: "SchematicUploadButton",
+           onClick: () => {
+             !cV && tV && XV(tV)
+           },
+           children: cV ? PV("worldBuilder:fileTooBig", {
+             maxSizeKb: kV.qd
+           }) : PV("worldBuilder:upload")
+         })]
+       })
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9519` → after: `L199-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L199-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L199-L202) · [Before (L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9519)

```diff
-         controller: pF
+         ownedSchematics: XV,
+         onClose: PV,
+         onChosenPreset: tV,
+         onChosenFile: pV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9522-L9530` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L205-L206) · [Before (L9522-L9530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9522-L9530)

```diff
-         selectedLanguage: HF
-       } = (0, go.C)(), oF = HF.code;
-       (0, OF.useEffect)((() => {
-         pF.setTranslator(((FF, jF) => (0, go.v)(oF, FF, jF)), oF, ((FF, jF) => (0, go.t)(oF, FF, jF)))
-       }), [pF, oF]);
-       const vF = (0, io.j)(zF, pF.map.getSnapshot()),
-         {
-           openInGameMenuName: WF
-         } = (0, vo.p)(["openInGameMenuName"]);
+         t: fV
+       } = (0, LV.F)();
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9532-L9546` → after: `L208-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L208-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L208-L222) · [Before (L9532-L9546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9532-L9546)

```diff
-         children: [(0, so.jsx)(EW, {
-           controller: pF.quests,
-           display: pF.navigation.display
-         }), vF.enabled && !WF && (0, so.jsx)(ao, {
-           controller: pF.navigation
-         }), (0, so.jsx)(Zo, {
-           controller: pF,
-           minimap: vF.enabled && (null === (jF = vF.presentation) || void 0 === jF ? void 0 : jF.minimap) && (0, so.jsx)(fo, {
-             view: vF.presentation.minimap,
-             navigation: pF.navigation,
-             controller: pF.map
-           }),
-           children: (0, so.jsx)(So, {
-             controller: pF.quests,
-             surface: "hud"
+         children: [(0, wV.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: fV("worldBuilder:loadSchematic")
+         }), (0, wV.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: fV("worldBuilder:chooseOneOfYourSchematics")
+         }), (0, wV.jsx)("div", {
+           className: "SchematicPopupSchematicListContainer",
+           children: (0, wV.jsx)(IV.b, {
+             schematics: XV,
+             onSchematicPicked: VV => {
+               tV(VV.schematicId), PV()
+             },
+             loading: !1,
+             disableAutoExport: !0
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9549-L9574` → after: `L228-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L228-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L228-L236) · [Before (L9549-L9574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9549-L9574)

```diff
-           controller: pF.navigation
-         }), (0, so.jsx)(nW, {
-           controller: pF.portalTransit
-         }), (0, so.jsx)(rW, {
-           controller: pF.dailyReward
-         }), (0, so.jsx)(Ht, {
-           controller: pF.mailbox
-         }), (0, so.jsx)(ot, {
-           controller: pF.magmaward
-         }), (0, so.jsx)(vt, {
-           controller: pF.glowtide
-         }), (0, so.jsx)(uv, {
-           controller: pF.passage
-         }), (0, so.jsx)(zt, {
-           controller: pF.tideCharts
-         }), (0, so.jsx)(Wt, {
- ... (10 more removed lines; see GitHub link above)
+           onFilePicked: async VV => {
+             try {
+               await pV(VV)
+             } catch (XV) {
+               console.warn("Schematic upload failed", XV)
+             } finally {
+               PV()
+             }
+           }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9581` → after: `L248-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L248-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L248-L252) · [Before (L9581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9581)

```diff
-         controller: jF
+         ownedSchematics: PV,
+         onClose: tV,
+         onChosenEdit: pV,
+         onChosenNew: fV,
+         onChosenDownload: SV
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9584-L9619` → after: `L258-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L258-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L258-L303) · [Before (L9584-L9619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9584-L9619)

```diff
-         children: [(0, so.jsx)(xo, {
-           controller: jF.map,
-           navigation: jF.navigation
-         }), (0, so.jsx)(Vo, {
-           controller: jF.skills,
-           surface: "menu"
-         }), (0, so.jsx)(So, {
-           controller: jF.quests,
-           surface: "menu"
-         }), (0, so.jsx)(Xv, {
-           controller: jF.dungeons
-         }), (0, so.jsx)(Iv, {
-           controller: jF.collections
-         }), (0, so.jsx)(Lv, {
-           controller: jF.questGraph
-         }), (0, so.jsx)(Ev, {
- ... (20 more removed lines; see GitHub link above)
+         children: [(0, wV.jsx)("h1", {
+           className: "SchematicPopupTitle",
+           children: gV("worldBuilder:saveSchematic")
+         }), "choose" === jV && (0, wV.jsxs)(wV.Fragment, {
+           children: [(0, wV.jsx)("h2", {
+             className: "SchematicPopupSubtitle",
+             children: gV("worldBuilder:overwriteOneOfYourSchematics")
+           }), (0, wV.jsx)("div", {
+             className: "SchematicPopupSchematicListContainer",
+             children: (0, wV.jsx)(IV.b, {
+               schematics: PV,
+               onSchematicPicked: VV => {
+                 TV(VV.schematicId), eV("existing"), cV("save")
+               },
+               loading: !1,
+               disableAutoExport: !1
+ ... (30 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9626-L9956` → after: `L308-L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L308-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L308-L318) · [Before (L9626-L9956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9626-L9956)

```diff
-     function st(FF, jF) {
-       const pF = [{
-         sound: "rpgKnifeSlice1",
-         beat: Vp,
-         lead: 260,
-         volume: .5,
-         rate: 1
-       }, {
-         sound: "sweep6",
-         beat: Vp,
-         lead: 140,
-         volume: .35,
-         rate: .85
-       }, {
-         sound: "rpgMetalPot1",
-         beat: Vp,
- ... (315 more removed lines; see GitHub link above)
+     function EV(VV) {
+       let {
+         type: XV,
+         prepopName: PV,
+         ownedSchematics: tV,
+         onSubmit: pV,
+         onBack: fV
+       } = VV;
+       const {
+         t: IV
+       } = (0, LV.F)(), [SV, gV] = (0, ZV.useState)(""), [cV, kV] = (0, ZV.useState)(""), [TV, nV] = (0, ZV.useState)(null), [eV, sV] = (0, ZV.useState)(!0), lV = VV => {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L9958-L10142` → after: `L320-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L320-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L320-L331) · [Before (L9958-L10142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L9958-L10142)

```diff
-         const jF = this.unlocked ? this.portal.unlockedBlock : null !== (FF = this.portal.lockedBlock) && void 0 !== FF ? FF : "Light Gray Portal",
-           {
-             min: pF,
-             max: HF
-           } = this.portal;
-         for (let oF = pF[0]; oF <= HF[0]; oF++)
-           for (let FF = pF[1]; FF <= HF[1]; FF++)
-             for (let vF = pF[2]; vF <= HF[2]; vF++) this.presentation.hasChunk(oF, FF, vF) && this.presentation.QJ(oF, FF, vF) !== jF && this.presentation.PZ(oF, FF, vF, jF)
-       }
-     }
-     var Vt = pF(40914);
-     pF(40897);
-     const Et = {
-         farming_1: {
-           raises: FF => "NPC" === FF.type && "chef" === FF.variation,
-           rise: .4
- ... (169 more removed lines; see GitHub link above)
+         VV = null !== (pV = VV) && void 0 !== pV ? pV : SV;
+         const fV = (0, CV.sb)(VV, "new" === XV || "existing" === XV && VV !== PV);
+         return fV ? (nV(IV(fV.translationKey, fV.params)), !1) : "new" === XV && tV.find((XV => XV.name === VV)) ? (nV(IV("worldBuilder:schematicAlreadyExists")), !1) : (nV(null), !0)
+       };
+       return (0, wV.jsxs)("div", {
+         className: "SaveSchematicWindow",
+         children: [(0, wV.jsx)("h2", {
+           className: "SchematicPopupSubtitle",
+           children: IV("general:name")
+         }), (0, wV.jsx)(YV.c, {
+           className: jV()("SaveSchematicName", {
+             Error: TV
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10144-L10164` → after: `L333-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L333-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L333-L341) · [Before (L10144-L10164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L10144-L10164)

```diff
-           cF = new Zt({
-             getLineOwner: FF => TF.checkValid(FF) ? TF.getLineOwner(FF) : null,
-             isLocalPlayer: FF => TF.isLocalPlayer(FF),
-             getHookPosition: FF => {
-               const [jF, , pF] = TF.LJ(FF);
-               return [jF, pF]
-             },
-             isHushWaiting: () => {
-               var FF;
-               return "waiting" === (null === (FF = WF.hushWait.getSnapshot()) || void 0 === FF ? void 0 : FF.phase)
-             },
-             onCastLanded: (FF, jF) => {
-               WF.tideCharts.castLanded(FF, jF)
-             },
-             onLocalHookSettled: () => {
-               AF.onLocalHookSettled()
- ... (5 more removed lines; see GitHub link above)
+           forcedText: PV,
+           onValueChange: VV => {
+             gV(VV), lV(VV)
+           },
+           placeholderText: IV("worldBuilder:schematicNamePlaceholder"),
+           maxLength: CV.jb
+         }), (0, wV.jsx)("h2", {
+           className: jV()("SaveSchematicError", {
+             Hidden: !TV
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10166-L10173` → after: `L343-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L343-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L343-L346) · [Before (L10166-L10173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L10166-L10173)

```diff
-           uF = new mt({
-             now: () => performance.now(),
-             playerPosition: () => TF.checkValid(vF) ? TF.LJ(vF) : null,
-             play: (FF, jF, pF, HF, oF, WF) => TF.playSound(vF, FF, jF, 1, {
-               Qv: pF,
-               maxHearDist: HF,
-               refDistance: oF
-             }, WF)
+           children: TV
+         }), (0, wV.jsx)("h2", {
+           className: jV()("SchematicPopupSubtitle", {
+             Hidden: "file" === XV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10175-L10195` → after: `L348-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L348-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L348-L446) · [Before (L10175-L10195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L10175-L10195)

```diff
-           rF = new Map;
-         let kF;
-         return {
-           onCreate: FF => {
-             if (TF = FF, xF = new Mt.SkyblockEntityFacing(FF, EF ? BF : null), WF.portalTransit.resumeArrival(null !== pF && void 0 !== pF ? pF : null), (null !== pF && void 0 !== pF ? pF : HF) === HF) {
-               let FF = -1 / 0;
-               kF = SF.l.subscribe("toggleMenu", (jF => {
-                 const pF = performance.now();
-                 "inventory|Workbench" !== jF || "cross_to_hub" !== WF.quests.getTrackedQuestId() || pF - FF < 1e4 || (FF = pF, TF.sendCommand("skyblockWorkbenchOpened"))
-               }))
-             }
-             for (const [HF, oF] of Object.entries(null !== (jF = fF[null !== pF && void 0 !== pF ? pF : ""]) && void 0 !== jF ? jF : {})) {
-               var jF;
-               rF.set(HF, new ft({
-                 hasChunk: (jF, pF, HF) => FF.isBlockInLoadedChunk(jF, pF, HF),
-                 QJ: (jF, pF, HF) => FF.blockIdToBlockName(FF.getBlockId(jF, pF, HF)),
- ... (5 more removed lines; see GitHub link above)
+           children: IV("general:description")
+         }), (0, wV.jsx)(YV.c, {
+           className: jV()("SaveSchematicDescription", {
+             Hidden: "file" === XV
+           }),
+           onValueChange: kV,
+           placeholderText: IV("worldBuilder:schematicDescriptionPlaceholder"),
+           maxLength: CV.hb,
+           useTextarea: !0
+         }), (0, wV.jsxs)("div", {
+           className: jV()("SaveSchematicCheckboxContainer", {
+             WarningBorder: "existing" === XV
+           }),
+           children: [(0, wV.jsx)(UV.c, {
+             checked: eV,
+             onChange: VV => {
+ ... (83 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10197-L10233` → after: `L448-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L448-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L448-L453) · [Before (L10197-L10233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L10197-L10233)

```diff
-               }, oF))
-             }
-             MF = (0, It.g)((FF => (0, Yj.f)(FF) ? (0, Yj.d)(FF) : null)), WF.resolveItemName = (jF, pF) => {
-               const HF = FF.getItemStat(vF, jF, "displayName");
-               return HF && "object" === typeof HF && "translationKey" in HF ? pF(HF.translationKey, (0, go.r)(HF.params, bt.e.shown)) : "string" === typeof HF ? pF(HF) : jF
-             }, WF.quests.notifications.onShown = FF => {
-               "quest" === FF ? TF.playSound(vF, "magicAccent1", 1, 1) : "skillLevel" === FF ? TF.playSound(vF, "magicAccent1", 1, .6) : "landmark" === FF ? TF.playSound(vF, "trumpetFlare", 1, .6) : "npcNote" === FF ? TF.playSound(vF, "magicAccent2", .8, 1.1) : "started" === FF ?  … [truncated]
-             }, WF.forge.onPartSelected = () => {
-               TF.playSound(vF, "rpgMetalClick", .6, .9 + .2 * Math.random())
-             }, WF.forge.onOpened = () => {
-               ! function(FF) {
-                 FF.preloadSounds(st(4, !0).map((FF => FF.sound)))
-               }(FF)
-             }, WF.forge.onForgeStarted = (jF, pF, HF) => function(FF, jF, pF, HF, oF) {
-               const vF = [],
-                 WF = [],
- ... (21 more removed lines; see GitHub link above)
+               } = XV;
+               const pV = tV.Vc.from(PV);
+               (0, FV.downloadBlob)(new Blob([pV], {
+                 type: "application/octet-stream"
+               }), `${VV}.bloxdschem`)
+             }))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10236-L10259` → after: `L456-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L456-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L456-L464) · [Before (L10236-L10259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L10236-L10259)

```diff
-             var FF, jF, pF, HF, oF, vF, zF, qF, lF, sF, ZF, yF, JF, bF, OF;
-             kF && SF.l.unsubscribe(kF), null === (FF = MF) || void 0 === FF || FF(), uF.dispose(), null === (jF = xF) || void 0 === jF || jF.dispose(), cF.dispose(), WF.dispose(), null === (pF = tF) || void 0 === pF || pF(), null === (HF = KF) || void 0 === HF || HF(), null === ( … [truncated]
-           },
-           onPlayerChangeBlock: (FF, jF, HF, oF, tF, KF) => {
-             if (FF === vF && "Air" === KF) {
-               const FF = TF.getClientOption(vF, "creative");
-               WF.skills.predictBlock([jF, HF, oF], tF, FF);
-               const KF = function(FF, jF) {
-                   if ("hub" === jF || "farming_1" === jF || "mining_1" === jF) return !dF.has(FF) || "hub" !== jF && "mining_1" !== jF ? Object.hasOwn(VF, FF) ? VF[FF] : void 0 : aF
-                 }(tF, pF),
-                 zF = ("hub" === pF || "mining_1" === pF) && (qF.Ad.some((FF => FF === tF)) || Object.hasOwn(nF, tF) || "mining_1" === pF && "Block of Coal" === tF);
-               FF || void 0 === KF && !zF || TF.PZ(jF, HF, oF, null !== KF && void 0 !== KF ? KF : aF)
-             }
-           },
-           onPlayerAttackEntity: (FF, jF) => {
-             if (FF !== vF || "Player" !== TF.getEntityType(jF)) return;
- ... (8 more removed lines; see GitHub link above)
+             gV("cancel", {})
+           },
+           onChosenEdit: (VV, XV, PV, tV) => {
+             gV("save-to-profile", {
+               schematicId: VV,
+               name: XV,
+               description: PV,
+               includeLobbyCode: tV
+             })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10261-L10437` → after: `L466-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L466-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L466-L504) · [Before (L10261-L10437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L10261-L10437)

```diff
-           onReceivedMessageFromServer: (FF, jF) => {
-             if ("skyblockGatedPortal" === FF) {
-               var pF;
-               const [FF, HF] = jF;
-               return void(null === (pF = rF.get(FF)) || void 0 === pF || pF.Qq(HF))
-             }
-             if ("skyblockDailyReward" === FF) return void WF.dailyReward.Qq(jF);
-             if ("skyblockMailbox" === FF) return void WF.mailbox.Qq(jF);
-             if ("skyblockPortalTransit" === FF) return void WF.portalTransit.Qq(jF);
-             if ("skyblockLava" === FF) return void uF.Qq(jF);
-             if ("skyblockForge" === FF) return void WF.forge.Qq(jF);
-             if ("skyblockMagmaward" === FF) return void WF.magmaward.Qq(jF);
-             if ("skyblockGlowtide" === FF) return void WF.glowtide.Qq(jF);
-             if ("skyblockGlowMeter" === FF) return void WF.glowMeter.Qq(jF);
-             if ("skyblockHushWait" === FF) return void WF.hushWait.Qq(jF);
-             if ("skyblockPassage" === FF) {
- ... (161 more removed lines; see GitHub link above)
+           onChosenNew: (VV, XV, PV) => {
+             gV("save-to-profile", {
+               schematicId: null,
+               name: VV,
+               description: XV,
+               includeLobbyCode: PV
+             })
+           }
+         });
+         else if ("Plugin|WorldBuilder|LoadSchematic" === VV) ! function(VV) {
+           let {
+             ownedSchematics: XV,
+             onChosenFile: PV,
+             onChosenPreset: tV,
+             onClose: pV
+           } = VV;
+ ... (23 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10439-L10443` → after: `L506-L507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L506-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L506-L507) · [Before (L10439-L10443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L10439-L10443)

```diff
-               content: (0, OF.createElement)(gt, {
-                 controller: WF
-               }),
-               onClose: WF.close
-             }))
+               retries: 1
+             }, rV.HttpPayloadType.json)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10445-L10448` → after: `L509-L515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L509-L515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L509-L515) · [Before (L10445-L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L10445-L10448)

```diff
-           Mq: () => {
-             var FF;
-             for (const jF of rF.values()) jF.Mq();
-             uF.Mq(), null === (FF = xF) || void 0 === FF || FF.Mq(), WF.skills.Mq(), WF.quests.Mq(), WF.dailyReward.Mq(), WF.mailbox.Mq(), WF.map.Mq()
+           onChosenPreset: VV => {
+             gV("load-from-profile", {
+               schematicId: VV
+             })
+           },
+           onClose: () => {
+             gV("cancel", {})
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L10450-L10489` → after: `L517-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L517-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/264.js#L517-L542) · [Before (L10450-L10489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/264.js#L10450-L10489)

```diff
-         }
-       }
-   },
-   40879: (FF, jF, pF) => {
-     pF.d(jF, {
-       b: () => vF,
-       c: () => oF
-     });
-     var HF = pF(362);
-     const oF = (0, HF.Hb)([0, 0, -1]),
-       vF = [{
-         name: "S",
-         bearing: (0, HF.Hb)([0, 0, 1])
-       }, {
-         name: "E",
-         bearing: (0, HF.Hb)([-1, 0, 0])
- ... (24 more removed lines; see GitHub link above)
+         });
+         else if ("Plugin|WorldBuilder|ListSchematics" === VV)(0, IV.c)({
+           ownedSchematics: Array.isArray(XV) ? XV : XV.schematics,
+           currentWorldSchematicId: Array.isArray(XV) ? null : XV.currentWorldSchematicId,
+           onClose: () => {
+             gV("cancel", {})
+           }
+         });
+         else if ("Plugin|WorldBuilder|ExportWorld" === VV) {
+           var jV;
+           const VV = null !== (jV = XV.schematic) && void 0 !== jV ? jV : XV;
+           (0, sV.h)({
+             schematic: VV,
+             inSourceWorld: VV.schematicId === XV.currentWorldSchematicId,
+             presetGameCategory: (0, KV.n)(),
+             onClose: () => {
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L2)

```diff
- export const ids = [265];
+ export const ids = [63, 265];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4` → after: `L4-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L135) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L4)

```diff
-   38684: (FF, jF, pF) => {
+   41529: (VV, XV, PV) => {
+     var tV = {
+       "./combat_1.png": 41534,
+       "./dungeon_crumbling_crypt.png": 41536,
+       "./dungeon_frozen_hollow.png": 41544,
+       "./dungeon_wildwood_grove.png": 41548,
+       "./dungeons.png": 41556,
+       "./farming_1.png": 41560,
+       "./fishing_1.png": 41567,
+       "./hub.png": 41576,
+       "./island.png": 41583,
+       "./mining_1.png": 41587,
+       "./mining_1_bridge.png": 41594,
+       "./mining_1_gallery.png": 41599,
+       "./mining_1_hollow.png": 41603,
+       "./mining_1_village.png": 41609
+ ... (116 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L8-L29` → after: `L139-L8965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L139-L8965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L139-L8965) · [Before (L8-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L8-L29)

```diff
-     var HF = pF(1233),
-       oF = pF.n(HF),
-       vF = pF(1742),
-       WF = pF(1230),
-       tF = pF(930),
-       KF = pF(1314),
-       zF = pF(1665),
-       CF = pF(1730),
-       qF = pF(5189),
-       gF = pF(1550),
-       iF = pF(5115),
-       lF = pF(3802),
-       sF = pF(1429);
-     const ZF = 2;
- 
-     function yF(FF) {
- ... (6 more removed lines; see GitHub link above)
+     var tV = PV(41418);
+     const pV = "island";
+     var fV = PV(41471);
+ 
+     function IV(VV, XV, PV) {
+       const tV = "local" === XV,
+         IV = VV.background,
+         gV = XV => IV ? (0, fV.e)(XV[0] - VV.mapOrigin[0], XV[2] - VV.mapOrigin[2], IV.bounds) : [50, 50],
+         jV = (VV.insideDungeon ? [] : VV.landmarks).map((VV => {
+           var XV, tV;
+           return {
+             id: VV.id,
+             name: PV(VV.visited && VV.nameKey ? null !== (XV = VV.mapLabelKey) && void 0 !== XV ? XV : VV.nameKey : "skyblockGame:mapUnknown"),
+             icon: VV.visited && null !== (tV = VV.icon) && void 0 !== tV ? tV : "unknown",
+             visited: VV.visited,
+             current: !1,
+ ... (8811 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L35-L37` → after: `L8971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R8971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L8971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L8971) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L35-L37)

```diff
-         game: jF,
-         disabled: pF,
-         showPlaceholder: HF
+         letterCount: XV
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L39-L48` → after: `L8973-L8996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R8973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L8973-L8996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L8973-L8996) · [Before (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L39-L48)

```diff
-       return null !== jF ? (0, sF.jsx)(iF.f, {
-         source: yF(jF),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         disabled: pF,
-         entrySource: "customGamePlace"
-       }) : HF ? (0, sF.jsx)(iF.c, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+       return (0, bp.jsxs)("div", {
+         className: "SkyblockMailboxArt",
+         "aria-hidden": "true",
+         children: [(0, bp.jsx)("img", {
+           className: "SkyblockMailboxFrame",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAPUlEQVR4nGNgGBTgPxbMgKHoU7Y/Cr7hqI9VMVji8yqV//8veYHxPC0l7ApBEugYp/UgXBNljteN6BrIBwC4hzWhsgbVSgAAAABJRU5ErkJggg==",
+           alt: ""
+         }), (0, bp.jsx)("img", {
+           className: "SkyblockMailboxFrame SkyblockMailboxFrameFlag",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAATElEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEU/H/T9n+YIUgGoRvOOpjVQyWACkE0SA8T0sJu0KQBDrGaT0I10SZ43UjugbyAQAsw0ABFINz6QAAAABJRU5ErkJggg==",
+           alt: ""
+         }), (0, bp.jsx)("img", {
+           className: "SkyblockMailboxFrame SkyblockMailboxFrameOpen",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAW0lEQVR4nGNgIBP8h2L8iv5f8gJjQor/f16lAlOEjBlQFH3K9gcrBNEgHGyt9P//rwMYiv/fcNQHKwTRIPzh8SEwxlA4T0sJBYNMBJmM1XoQrokyx+tGdA3kAwD3jUzPjfodhAAAAABJRU5ErkJggg==",
+           alt: ""
+         }), Array.from({
+ ... (8 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L52` → after: `L9000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9000) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L52)

```diff
-       var jF;
+       var XV, PV, tV;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L54-L60` → after: `L9002-L9003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9002-L9003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9002-L9003) · [Before (L54-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L54-L60)

```diff
-         category: pF,
-         title: HF,
-         tintColour: oF,
-         layout: vF,
-         gameCount: WF,
-         games: tF,
-         landscape: KF = !1
+         letter: pV,
+         index: fV
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L63-L79` → after: `L9006-L9016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9006-L9016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9006-L9016) · [Before (L63-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L63-L79)

```diff
-         followsLeader: zF
-       } = (0, lF.f)(), qF = null !== (jF = null === tF || void 0 === tF ? void 0 : tF.slice(0, WF)) && void 0 !== jF ? jF : [], iF = {
-         "--custom-game-place-tint": oF
-       }, yF = vF.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)", RF = vF.bigTiles ? 1 : ZF;
-       return (0, sF.jsxs)("div", {
-         className: "CustomGamePlacePanel AnimFadeIn",
-         style: iF,
-         children: [(0, sF.jsx)("h2", {
-           className: "CustomGamePlacePanelHeading",
-           children: (0, sF.jsxs)(CF.LinkPreserveSearch, {
-             to: `/custom-games/${encodeURIComponent(pF)}`,
-             className: "CustomGamePlacePanelTitle SmallTextBold",
-             children: [(0, sF.jsx)("span", {
-               children: HF
-             }), (0, sF.jsx)(gF.e, {
-               name: "arrow-up"
- ... (1 more removed lines; see GitHub link above)
+         t: IV
+       } = (0, Zp.F)(), SV = null !== (XV = null === (PV = pV.items[0]) || void 0 === PV ? void 0 : PV.itemName) && void 0 !== XV ? XV : AI;
+       return (0, bp.jsxs)("li", {
+         className: "SkyblockMailboxLetter",
+         style: xI(fV),
+         children: [(0, bp.jsx)("div", {
+           className: "SkyblockMailboxStamp",
+           "aria-hidden": "true",
+           children: (0, bp.jsx)(Sp.e, {
+             itemName: SV,
+             amount: 0
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L82-L96` → after: `L9019-L9035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9019-L9035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9019-L9035) · [Before (L82-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L82-L96)

```diff
-           className: "CustomGamePlacePanelGames",
-           style: {
-             gridTemplateColumns: `repeat(${KF?vF.columnCount:RF}, ${KF?yF:"minmax(0, 1fr)"})`,
-             rowGap: KF && vF.bigTiles ? "calc(var(--custom-game-place-inner-gap) * 5 / 3)" : void 0
-           },
-           children: Array.from({
-             length: WF
-           }, ((FF, jF) => {
-             var pF;
-             return (0, sF.jsx)(JF, {
-               game: null !== (pF = qF[jF]) && void 0 !== pF ? pF : null,
-               disabled: zF,
-               showPlaceholder: !tF
-             }, jF)
-           }))
+           className: "SkyblockMailboxReason",
+           children: IV(pV.reasonKey, null !== (tV = pV.reasonParams) && void 0 !== tV ? tV : void 0)
+         }), (0, bp.jsxs)("div", {
+           className: "SkyblockMailboxContents",
+           children: [pV.coins > 0 && (0, bp.jsxs)("span", {
+             className: "SkyblockMailboxGift SkyblockMailboxCoins",
+             children: [(0, bp.jsx)(Sp.e, {
+               itemName: AI,
+               amount: 0
+             }), "+", (0, jp.c)(pV.coins)]
+           }), pV.items.map(((VV, XV) => (0, bp.jsxs)("span", {
+             className: "SkyblockMailboxGift",
+             children: [(0, bp.jsx)(Sp.e, {
+               itemName: VV.itemName,
+               amount: 0
+             }), VV.label, " \xd7", VV.amount]
+ ... (1 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L100-L104` → after: `L9039-L9058`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9039) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9039-L9058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9039-L9058) · [Before (L100-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L100-L104)

```diff
-     const DF = {
-       parkourPlace: FF => (0, sF.jsxs)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape AnimFadeIn",
-         children: [(0, sF.jsxs)("div", {
-           className: "CustomGamePlaceUpper",
+ 
+     function VS(VV) {
+       let {
+         view: XV
+       } = VV;
+       const {
+         t: PV
+       } = (0, Zp.F)();
+       return (0, bp.jsx)("div", {
+         className: "SkyblockMailbox",
+         style: {
+           "--mail-duration": `${XV.durationMs}ms`,
+           "--flag-up": "300ms",
+           "--door-open": "500ms",
+           "--more-land": `${yI(XV.letters.length)+300}ms`
+         },
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L106-L118` → after: `L9060-L9110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9060-L9110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9060-L9110) · [Before (L106-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L106-L118)

```diff
-             className: "CustomGamePlaceMain",
-             children: [(0, sF.jsxs)("div", {
-               className: "CustomGamePlaceRow",
-               children: [FF(0), FF(2)]
-             }), FF(1)]
-           }), FF(4)]
-         }), (0, sF.jsxs)("div", {
-           className: "CustomGamePlaceRow",
-           children: [FF(3), FF(5)]
-         })]
-       }),
-       holidayPlace: FF => (0, sF.jsx)("div", {
-         className: "CustomGamePlaceMosaic CustomGamePlaceMosaicLandscape HolidayPlaceMosaic AnimFadeIn",
+             className: "SkyblockMailboxHeading",
+             children: [(0, bp.jsx)(HI, {
+               letterCount: XV.letters.length
+             }), (0, bp.jsx)("span", {
+               className: "SkyblockMailboxTitle",
+               children: PV("skyblockGame:mailboxTitle")
+             })]
+           }), (0, bp.jsx)("ol", {
+             className: "SkyblockMailboxLetters",
+             children: XV.letters.map(((VV, XV) => (0, bp.jsx)(mI, {
+               letter: VV,
+               index: XV
+             }, XV)))
+           }), XV.more > 0 && (0, bp.jsx)("div", {
+             className: "SkyblockMailboxMore",
+             children: PV("skyblockGame:mailboxMore", {
+ ... (35 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L120-L121` → after: `L9112-L9155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9112-L9155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9112-L9155) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L120-L121)

```diff
-           className: "CustomGamePlaceRow",
-           children: [FF(0), FF(1)]
+           className: tp()("SkyblockMagmawardHud", `SkyblockMagmawardHud-${tV.fuelState}`, {
+             "SkyblockMagmawardHud-partial": !tV.fullSet,
+             "SkyblockMagmawardHud-armed": tV.fullSet && "empty" !== tV.fuelState
+           }),
+           children: [null !== tV.flare && (0, bp.jsx)("div", {
+             className: `SkyblockMagmawardFlare SkyblockMagmawardFlare-${tV.flare}`
+           }, `flare:${tV.flareToken}`), (0, bp.jsx)("div", {
+             className: tp()("SkyblockMagmawardPieces", {
+               SkyblockMagmawardPiecesComplete: tV.setLit
+             }),
+             children: tV.pieces.map(((VV, XV) => (0, bp.jsx)("div", {
+               className: tp()("SkyblockMagmawardPiece", {
+                 SkyblockMagmawardPieceWorn: VV.worn,
+                 SkyblockMagmawardPieceJustWorn: VV.justWorn
+               }),
+               children: (0, bp.jsx)(Sp.e, {
+ ... (28 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L124` → after: `L9158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9158) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L124)

```diff
-     };
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L128-L129` → after: `L9162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9162) · [Before (L128-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L128-L129)

```diff
-         place: jF,
-         categories: pF
+         controller: XV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L131-L137` → after: `L9164-L9195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9164-L9195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9164-L9195) · [Before (L131-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L131-L137)

```diff
-       return DF[jF]((FF => {
-         const jF = pF[FF];
-         return (0, sF.jsx)(RF, {
-           ...jF,
-           landscape: !0
-         }, jF.id)
-       }))
+       const {
+         t: PV,
+         selectedLanguage: tV
+       } = (0, Zp.F)(), pV = (0, cp.j)(Yt, XV.getSnapshot());
+       return null === pV ? null : (0, bp.jsx)(fp.g, {
+         placement: "statBars",
+         children: (0, bp.jsxs)("div", {
+           className: tp()("SkyblockGlowtideChip", {
+             SkyblockGlowtideChipInRange: pV.inRange
+           }),
+           style: {
+             "--glowtide-colour": pV.colour
+           },
+           "aria-label": PV("skyblockGame:glowtideChipLabel"),
+           children: [(0, bp.jsx)("div", {
+             className: "SkyblockGlowtideChipOrb"
+ ... (16 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L139-L141` → after: `L9197-L9582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9197-L9582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9197-L9582) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L139-L141)

```diff
-     const bF = {
-       parkourPlace: [{
-         columnCount: 2
+ 
+     function pS(VV) {
+       let {
+         controller: XV
+       } = VV;
+       const {
+         t: PV
+       } = (0, Zp.F)(), tV = (0, cp.j)(Ct, XV.getSnapshot());
+       return null === tV ? null : (0, bp.jsx)(fp.g, {
+         placement: "statBars",
+         children: (0, bp.jsxs)("div", {
+           className: tp()("SkyblockGlowMeter", {
+             SkyblockGlowMeterFull: tV.full
+           }),
+           "aria-label": PV("skyblockGame:glowMeterLabel", {
+             fill: String(tV.fill),
+ ... (370 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L143` → after: `L9584-L9588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9584-L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9584-L9588) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L143)

```diff
-         columnCount: 6
+         sound: "sweep6",
+         beat: vP,
+         lead: 140,
+         volume: .35,
+         rate: .85
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L145` → after: `L9590-L9594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9590-L9594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9590-L9594) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L145)

```diff
-         columnCount: 4
+         sound: "rpgMetalPot1",
+         beat: vP,
+         lead: 100,
+         volume: 1,
+         rate: .78 + .04 * Math.random()
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L147` → after: `L9596-L9600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9596-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9596-L9600) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L147)

```diff
-         columnCount: 3
+         sound: "hit1",
+         beat: vP,
+         lead: 0,
+         volume: .8,
+         rate: .7
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L149` → after: `L9602-L9606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9602-L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9602-L9606) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L149)

```diff
-         columnCount: 1
+         sound: "lowDrum1",
+         beat: vP,
+         lead: 60,
+         volume: .6,
+         rate: 1
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L151-L155` → after: `L9608-L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9608-L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9608-L9612) · [Before (L151-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L151-L155)

```diff
-         columnCount: 4
-       }],
-       holidayPlace: [{
-         columnCount: 1,
-         bigTiles: !0
+         sound: "zapAccent1",
+         beat: 360,
+         lead: 60,
+         volume: .3,
+         rate: 1.3
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L157-L176` → after: `L9614-L9669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9614-L9669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9614-L9669) · [Before (L157-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L157-L176)

```diff
-         columnCount: 5
-       }]
-     };
-     var OF = pF(1239);
- 
-     function YF() {
-       var FF;
-       const {
-         t: jF
-       } = (0, KF.C)(), pF = (0, vF.v)(), HF = (0, OF.g)(), gF = (0, qF.e)({
-         refresh: !0
-       }), iF = pF.customGamePlace;
-       if (!(0, WF.j)(iF)) return (0, sF.jsx)(CF.NavigatePreserveSearch, {
-         to: "/"
-       });
-       const lF = tF.c[iF],
- ... (4 more removed lines; see GitHub link above)
+         sound: "firecracker",
+         sk: !0,
+         beat: 420,
+         lead: 160,
+         volume: .25,
+         rate: 1.4,
+         cutAfter: 500
+       }, {
+         sound: "fireBurn",
+         beat: bS + 150,
+         lead: 400,
+         volume: .6,
+         rate: 1.2
+       }, {
+         sound: "bigDrumSwish",
+         sk: !0,
+ ... (40 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L179-L185` → after: `L9770-L9802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9770-L9802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9770-L9802) · [Before (L179-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L179-L185)

```diff
-             id: FF.id,
-             category: FF.category,
-             title: jF(FF.displayTranslationKey),
-             tintColour: FF.tintColour,
-             layout: JF[pF],
-             gameCount: FF.maxGames,
-             games: null !== (HF = null === yF || void 0 === yF ? void 0 : yF[FF.id]) && void 0 !== HF ? HF : null
+             texture: "glint",
+             pos1: [PV - .3, tV, pV - .3],
+             pos2: [PV + .3, tV + .2, pV + .3],
+             dir1: [-.6, IV, -.6],
+             dir2: [.6, 1.4 * IV, .6],
+             minLifeTime: .5,
+             maxLifeTime: .9,
+             minEmitPower: 1,
+             maxEmitPower: 1.6,
+             minSize: .12,
+             maxSize: .3,
+             manualEmitCount: fV,
+             gravity: [0, -4, 0],
+             velocityGradients: [{
+               timeFraction: 0,
+               factor: 1,
+ ... (17 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L187-L195` → after: `L9804-L10093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R9804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L9804-L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L9804-L10093) · [Before (L187-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L187-L195)

```diff
-         }));
-       return (0, sF.jsxs)("div", {
-         className: oF()("CustomGamePlaceContainer", "AnimFadeIn", {
-           HolidayPlace: "holidayPlace" === iF
-         }),
-         children: [(0, sF.jsx)("div", {
-           className: "BackgroundImage",
-           style: {
-             backgroundImage: `url(/textures/games/${iF}/${lF.largePicture}.png)`
+         }(VV.tier, XV)))
+       }
+     }
+     var sS = PV(1406),
+       YS = PV(2305),
+       US = PV(42),
+       CS = PV(41641),
+       lS = PV(219);
+     const ES = lS.e.Ln * lS.e.playerEyeToHeightRatio;
+     class OS {
+       constructor(VV) {
+         this.host = VV, this.lava = [], this.loop = null, this.nextUpdateAt = 0
+       }
+       Oc(VV) {
+         this.lava = VV, this.nextUpdateAt = 0
+       }
+ ... (274 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L197-L215` → after: `L10095-L10448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R10095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L10095-L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/265.js#L10095-L10448) · [Before (L197-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/265.js#L197-L215)

```diff
-         }), (0, sF.jsx)("h1", {
-           className: "VisuallyHidden",
-           children: jF(lF.title)
-         }), (0, sF.jsx)("div", {
-           className: "CustomGamePlaceHeaderContainer",
-           children: (0, sF.jsx)(zF.c, {
-             onClick: () => (0, CF.navigatePreserveSearch)("/"),
-             children: jF("homePage:backToGames")
-           })
-         }), !HF && (0, sF.jsx)(hF, {
-           place: iF,
-           categories: DF
-         }), HF && (0, sF.jsx)("div", {
-           className: oF()("CustomGamePlaceMosaic", "CustomGamePlaceMosaicPortrait"),
-           children: DF.map((FF => (0, sF.jsx)(RF, {
-             ...FF
- ... (3 more removed lines; see GitHub link above)
+         });
+         let SV, gV, jV, cV, kV, LV, sV, YV, UV, CV, OV, KV, WV, dV, aV = null;
+         const zV = zS[null !== PV && void 0 !== PV ? PV : ""],
+           BV = (VV, XV) => {
+             null !== zV && void 0 !== zV && zV.raises(XV) && dV.setNametagOffset(VV, zV.rise)
+           },
+           hV = new eS({
+             getLocalHookPosition: () => {
+               const VV = qV.getLocalHook();
+               return null !== VV && dV.checkValid(VV) ? dV.jU(VV) : null
+             },
+             playParticles: VV => {
+               dV.playParticleEffect(VV)
+             },
+             vibrate: VV => {
+               MV.g.play("fishBite", VV)
+ ... (338 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L6)

```diff
-   38706: (FF, jF, pF) => {
-     pF.d(jF, {
-       showInterestPopup: () => KF
+   39166: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       default: () => EV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L8-L13` → after: `L8-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L8-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/266.js#L8-L160) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/266.js#L8-L13)

```diff
-     pF(5799);
-     var HF = pF(51),
-       oF = pF(1571),
-       vF = pF(5808),
-       WF = pF(5385),
-       tF = pF(1429);
+     var tV = PV(1250),
+       pV = PV.n(tV),
+       fV = PV(1807),
+       IV = PV(1248),
+       SV = PV(961),
+       gV = PV(1338),
+       jV = PV(1736),
+       ZV = PV(1799),
+       cV = PV(5399),
+       bV = PV(1596),
+       kV = PV(5320),
+       LV = PV(3981),
+       TV = PV(1452);
+     const wV = 2;
+ 
+     function nV(VV) {
+ ... (137 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L16-L24` → after: `L163-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L163-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/266.js#L163-L190) · [Before (L16-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/266.js#L16-L24)

```diff
-       const FF = {
-         saved: !1
-       };
-       return oF.NotificationProvider.showCustomPopup({
-         body: jF => (0, tF.jsx)(zF, {
-           onSave: pF => {
-             FF.saved = !0, (0, WF.m)(pF), jF()
-           },
-           onSkip: jF
+       var VV;
+       const {
+         t: XV
+       } = (0, gV.F)(), PV = (0, fV.x)(), tV = (0, lV.k)(), bV = (0, cV.c)({
+         refresh: !0
+       }), kV = PV.customGamePlace;
+       if (!(0, IV.o)(kV)) return (0, TV.jsx)(ZV.NavigatePreserveSearch, {
+         to: "/"
+       });
+       const LV = SV.d[kV],
+         wV = IV.b[kV],
+         nV = null !== (VV = null === bV || void 0 === bV ? void 0 : bV[kV]) && void 0 !== VV ? VV : null,
+         eV = CV[kV],
+         YV = wV.map(((VV, PV) => {
+           var tV;
+           return {
+ ... (12 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L26-L45` → after: `L192-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L192-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/266.js#L192-L214) · [Before (L26-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/266.js#L26-L45)

```diff
-         middleScreenPopupClassName: "InterestPopup",
-         disableExitButton: !0,
-         ignoreBackgroundPress: !0,
-         onClose: () => {
-           FF.saved || (0, WF.p)("popup")
-         }
-       })
-     }
- 
-     function zF(FF) {
-       let {
-         onSave: jF,
-         onSkip: pF
-       } = FF;
-       return (0, HF.useEffect)((() => {
-         (0, WF.k)()
- ... (4 more removed lines; see GitHub link above)
+         children: [(0, TV.jsx)("div", {
+           className: "BackgroundImage",
+           style: {
+             backgroundImage: `url(/textures/games/${kV}/${LV.largePicture}.png)`
+           }
+         }), (0, TV.jsx)("h1", {
+           className: "VisuallyHidden",
+           children: XV(LV.title)
+         }), (0, TV.jsx)("div", {
+           className: "CustomGamePlaceHeaderContainer",
+           children: (0, TV.jsx)(jV.c, {
+             onClick: () => (0, ZV.navigatePreserveSearch)("/"),
+             children: XV("homePage:backToGames")
+           })
+         }), !tV && (0, TV.jsx)(UV, {
+           place: kV,
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   38723: (FF, jF, pF) => {
+   39194: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6-L14` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/267.js#L6) · [Before (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/267.js#L6-L14)

```diff
-       c: () => Kj,
-       f: () => Rj,
-       h: () => ij,
-       i: () => Cj,
-       l: () => lj,
-       m: () => gj,
-       n: () => Dj,
-       q: () => qj,
-       s: () => Zj
+       showInterestPopup: () => gV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L16-L193` → after: `L8-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L8-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/267.js#L8-L32) · [Before (L16-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/267.js#L16-L193)

```diff
-     const HF = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
-       oF = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
-       vF = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
-       WF = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
-       tF = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
-       KF = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
-       zF = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
-       CF = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
-       qF = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
-       gF = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
-       iF = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
-       lF = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
-       sF = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
-       ZF = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
-       yF = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
-       JF = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
- ... (162 more removed lines; see GitHub link above)
+     PV(5963);
+     var tV = PV(70),
+       pV = PV(1634),
+       fV = PV(5966),
+       IV = PV(5557),
+       SV = PV(1452);
+ 
+     function gV() {
+       const VV = {
+         saved: !1
+       };
+       return pV.NotificationProvider.showCustomPopup({
+         body: XV => (0, SV.jsx)(jV, {
+           onSave: PV => {
+             VV.saved = !0, (0, IV.j)(PV), XV()
+           },
+ ... (9 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L197-L218` → after: `L36-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L36-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/267.js#L36-L46) · [Before (L197-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/267.js#L197-L218)

```diff
-       return yj.get(FF)
-     }
-   },
-   38729: (FF, jF, pF) => {
-     pF.d(jF, {
-       e: () => HF,
-       f: () => vF
-     });
-     const HF = "__default",
-       oF = ["end", "stop", "playerror"];
- 
-     function vF(FF, jF) {
-       const pF = () => {
-         if (function(FF) {
-             return "loaded" === FF.state() && !FF.playing() && !FF._playLock
-           }(FF)) {
- ... (6 more removed lines; see GitHub link above)
+       let {
+         onSave: XV,
+         onSkip: PV
+       } = VV;
+       return (0, tV.useEffect)((() => {
+         (0, IV.i)()
+       }), []), (0, SV.jsx)(fV.c, {
+         onSave: XV,
+         onSkip: PV,
+         padDefaultFocus: !0
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (18 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L4)

```diff
-   41510: (FF, jF, pF) => {
+   39215: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L6-L7` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L6-L14) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L6-L7)

```diff
-       c: () => tF,
-       e: () => vF
+       d: () => gX,
+       g: () => sX,
+       k: () => kX,
+       o: () => ZX,
+       p: () => LX,
+       t: () => bX,
+       x: () => YX,
+       y: () => cX,
+       C: () => wX
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L9-L230` → after: `L16-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L16-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L16-L138) · [Before (L9-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L9-L230)

```diff
-     var HF = pF(2939);
-     let oF = null;
- 
-     function vF(FF) {
-       return null !== oF && FF === oF
-     }
- 
-     function WF() {
-       this.O4 = !1, this.stopPropagation = !1, this.A4 = !1, this.disabled = !1
-     }
-     class tF {
-       constructor(FF, jF) {
-         this.version = "0.7.0";
-         var pF = Object.assign({}, new WF, jF || {});
-         this.element = FF || document, this.O4 = !!pF.O4, this.stopPropagation = !!pF.stopPropagation, this.A4 = !!pF.A4, this.disabled = !!pF.disabled, this.filterEvents = (FF, jF) => !0, this.ignoreEvent = FF => !1, this.down = new HF.EventEmitter, this.up = new HF.EventEmitter … [truncated]
-           dx: 0,
- ... (206 more removed lines; see GitHub link above)
+     const tV = JSON.parse('{"sounds":{"lavaFlow":{"src":["/sounds/generatedSounds/ambient/lavaFlow.ba535035cf.ogg","/sounds/generatedSounds/ambient/lavaFlow.40571c16d7.m4a"],"ms":34000}}}'),
+       pV = JSON.parse('{"sounds":{"carCrash":{"src":["/sounds/generatedSounds/cars/carCrash.e9cf35a412.ogg","/sounds/generatedSounds/cars/carCrash.378aeb32a4.m4a"],"ms":539.7732426303855},"carDoorClose":{"src":["/sounds/generatedSounds/cars/carDoorClose.792cfcf48d.ogg","/sounds/g … [truncated]
+       fV = JSON.parse('{"sounds":{"crowdAmbience":{"src":["/sounds/generatedSounds/crowd/crowdAmbience.c8437e74dd.ogg","/sounds/generatedSounds/crowd/crowdAmbience.ea6c2e684d.m4a"],"ms":54935.51020408163},"crowdCheer":{"src":["/sounds/generatedSounds/crowd/crowdCheer.d4ed8b2c1c.o … [truncated]
+       IV = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       SV = JSON.parse('{"sounds":{"cloth1":{"src":["/sounds/generatedSounds/dig/cloth1.05a08dc4fb.ogg","/sounds/generatedSounds/dig/cloth1.f8fe54888d.m4a"],"ms":1671.8367346938776},"cloth2":{"src":["/sounds/generatedSounds/dig/cloth2.7829e18f4b.ogg","/sounds/generatedSounds/dig/c … [truncated]
+       gV = JSON.parse('{"sounds":{"extinguisherSpray":{"src":["/sounds/generatedSounds/fire/extinguisherSpray.a0ff717082.ogg","/sounds/generatedSounds/fire/extinguisherSpray.0d3a5c7316.m4a"],"ms":2598.7301587301586},"fireAlarmBell":{"src":["/sounds/generatedSounds/fire/fireAlarmB … [truncated]
+       jV = JSON.parse('{"sounds":{"caughtFish":{"src":["/sounds/generatedSounds/fishing/caughtFish.6e9d3bcd83.ogg","/sounds/generatedSounds/fishing/caughtFish.720027e64c.m4a"],"ms":1976.7573696145125},"reel":{"src":["/sounds/generatedSounds/fishing/reel.0d8a9b6ef7.ogg","/sounds/g … [truncated]
+       ZV = JSON.parse('{"sounds":{"game_start_countdown_01":{"src":["/sounds/generatedSounds/gameStart/game_start_countdown_01.cf3394eef0.ogg","/sounds/generatedSounds/gameStart/game_start_countdown_01.3008ea2146.m4a"],"ms":1000.7709750566893},"game_start_countdown_02":{"src":["/ … [truncated]
+       cV = JSON.parse('{"sounds":{"bullet_shell_bounce_general_07":{"src":["/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.1dee1c5e3e.ogg","/sounds/generatedSounds/gunMisc/bullet_shell_bounce_general_07.36191552b5.m4a"],"ms":823.0612244897959},"bullet_shell_bounce … [truncated]
+       bV = JSON.parse('{"sounds":{"pistol_cock_01":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_01.6bb1557b84.ogg","/sounds/generatedSounds/gunPistol/pistol_cock_01.213b7dc7b8.m4a"],"ms":510},"pistol_cock_02":{"src":["/sounds/generatedSounds/gunPistol/pistol_cock_02.61a … [truncated]
+       kV = JSON.parse('{"sounds":{"rifle_cock_01":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_01.7f2d42f56d.ogg","/sounds/generatedSounds/gunRifle/rifle_cock_01.7facd07e84.m4a"],"ms":705.3061224489796},"rifle_cock_02":{"src":["/sounds/generatedSounds/gunRifle/rifle_cock_ … [truncated]
+       LV = JSON.parse('{"sounds":{"semiAuto_cock_01":{"src":["/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.1bf3b423df.ogg","/sounds/generatedSounds/gunSemiAutomatic/semiAuto_cock_01.c1262696d3.m4a"],"ms":500},"semiAuto_cock_02":{"src":["/sounds/generatedSounds/gunSem … [truncated]
+       TV = JSON.parse('{"sounds":{"shotgun_cock_01":{"src":["/sounds/generatedSounds/gunShotgun/shotgun_cock_01.c54ea385b9.ogg","/sounds/generatedSounds/gunShotgun/shotgun_cock_01.ee18a51143.m4a"],"ms":914.2857142857142},"shotgun_cock_02":{"src":["/sounds/generatedSounds/gunShotg … [truncated]
+       wV = JSON.parse('{"sounds":{"submachine_cock_01":{"src":["/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.32e98c51f0.ogg","/sounds/generatedSounds/gunSubmachineGun/submachine_cock_01.afcbd0a497.m4a"],"ms":500},"submachine_cock_02":{"src":["/sounds/generatedSound … [truncated]
+       nV = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       eV = JSON.parse('{"sounds":{"bearRoar1":{"src":["/sounds/generatedSounds/mobBear/bearRoar1.63c50e53db.ogg","/sounds/generatedSounds/mobBear/bearRoar1.035fff53ae.m4a"],"ms":1011.1791383219954},"bearRoar2":{"src":["/sounds/generatedSounds/mobBear/bearRoar2.78b4410ea2.ogg","/s … [truncated]
+ ... (107 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L232-L261` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L140) · [Before (L232-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L232-L261)

```diff
-         }(FF, jF, pF, HF)
-       }))), "button" in HF || (pF.O4 && !HF.defaultPrevented && HF.preventDefault(), pF.stopPropagation && HF.stopPropagation()))
-     }
- 
-     function mF(FF, jF) {
-       return FF ? !jF : jF
-     }
-   },
-   39033: (FF, jF, pF) => {
-     pF.d(jF, {
-       c: () => sF,
-       g: () => ZF
-     });
-     var HF = pF(51),
-       oF = pF(1659),
-       vF = pF(2259),
- ... (14 more removed lines; see GitHub link above)
+         })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L263-L267` → after: `L142-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L142-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L142-L145) · [Before (L263-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L263-L267)

```diff
-     }
- 
-     function iF(FF) {
-       return qF.find((jF => null !== jF.source && jF.source === FF))
-     }
+     const gX = new Map([...fX].map((VV => {
+       const XV = Object.keys(IX).filter((XV => XV.startsWith(VV) && /^[A-Z]/.test(XV.slice(VV.length))));
+       return [VV, XV]
+     })));
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L270` → after: `L148-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L148-L150) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L270)

```diff
-       clearTimeout(FF.timeout), FF.source = null, FF.direction = null, FF.writtenAngle = null, FF.qS && (FF.qS.style.rotate = "")
+       const XV = SX.get(VV);
+       if (void 0 === XV) throw new Error(`Invalid sound name ${VV} (not in any sound group)`);
+       return XV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L323-L327` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L154) · [Before (L323-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L323-L327)

```diff
-       for (const jF of qF) {
-         if (null === jF.source || (0, tF.P)(jF.direction)) continue;
-         const pF = jF.direction - FF;
-         pF !== jF.writtenAngle && (jF.writtenAngle = pF, jF.qS.style.rotate = `${pF}rad`)
-       }
+       return jX(VV).group
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L365-L379` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L158) · [Before (L365-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L365-L379)

```diff
-       const jF = "combat" === FF.kind || "explosion" === FF.kind,
-         pF = null !== yF && null !== FF.writtenAngle && function(FF, jF, pF, HF) {
-           const oF = jF.width / 3.8,
-             vF = (HF ? .7 : .35) * oF + 1,
-             WF = (HF ? .175 : .1) * oF + 1,
-             tF = jF.width / 2 - WF,
-             KF = Math.sin(FF),
-             zF = Math.cos(FF),
-             CF = jF.left + jF.width / 2 + KF * tF,
-             qF = jF.top + jF.height / 2 - zF * tF,
-             gF = Math.abs(zF) * vF + Math.abs(KF) * WF,
-             iF = Math.abs(KF) * vF + Math.abs(zF) * WF;
-           return pF.some((FF => CF + gF > FF.left - RF && CF - gF < FF.right + RF && qF + iF > FF.top - RF && qF - iF < FF.bottom + RF))
-         }(FF.writtenAngle, yF, JF, jF);
-       pF !== FF.away && FF.qS && (FF.away = pF, FF.qS.classList.toggle("SoundCueAway", pF))
+       return jX(VV).file
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L384-L385` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L162) · [Before (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L384-L385)

```diff
-       var jF;
-       clearTimeout(FF.timeout), null === (jF = FF.fade) || void 0 === jF || jF.cancel(), FF.fade = null, FF.kind = null, FF.writtenAngle = null, FF.away = !1, FF.qS && (FF.qS.className = "SoundCue SoundCueIdle", FF.qS.style.rotate = "")
+       return SX.has(VV)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L389-L416` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L166) · [Before (L389-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L389-L416)

```diff
-       var pF, HF, oF;
-       const vF = performance.now();
-       if (Math.abs((0, WF.y)(hF, jF)) < gF || vF - (null !== (pF = iF.get(FF)) && void 0 !== pF ? pF : -1 / 0) < 250) return;
-       iF.set(FF, vF), null === (HF = ZF) || void 0 === HF || HF();
-       const tF = function(FF, jF) {
-           const pF = sF.find((pF => pF.kind === FF && Math.abs((0, WF.y)(pF.direction, jF)) < lF));
-           if (pF) return pF;
-           return sF.find((FF => null === FF.kind)) || sF.reduce(((FF, jF) => jF.shownAt < FF.shownAt ? jF : FF))
-         }(FF, jF),
-         KF = tF.qS;
-       KF && (clearTimeout(tF.timeout), null === (oF = tF.fade) || void 0 === oF || oF.cancel(), tF.kind = FF, tF.direction = jF, tF.shownAt = vF, KF.className = `SoundCue SoundCue-${FF}`, tF.away = !1, YF(tF, hF), DF(tF), tF.fade = KF.animate([{
-         opacity: 1
-       }, {
-         opacity: 1,
-         offset: .5
-       }, {
- ... (12 more removed lines; see GitHub link above)
+       return LX(VV).includes(XV)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L420-L491` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L170-L171) · [Before (L420-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L420-L491)

```diff
-       hF = FF;
-       for (const jF of sF) null !== jF.kind && YF(jF, FF)
-     }
-     const QF = (0, HF.memo)((function() {
-         const FF = (0, HF.useRef)(null);
-         return (0, HF.useEffect)((() => {
-           const jF = FF.current,
-             pF = () => {
-               const {
-                 anywhere: FF,
-                 boxes: pF
-               } = (0, KF.c)();
-               jF.classList.toggle("SoundDirectionsHidden", FF), yF = jF.getBoundingClientRect(), JF = pF;
-               for (const jF of sF) DF(jF)
-             };
-           let HF = 0;
- ... (56 more removed lines; see GitHub link above)
+       if (!(VV in IX)) throw new Error(`Invalid sound group ${VV}`);
+       return Object.keys(IX[VV].sounds)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L495-L526` → after: `L176-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L176-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L176-L177) · [Before (L495-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L495-L526)

```diff
-       let jF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-         pF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       (0, HF.useEffect)((() => FF ? function() {
-         const FF = {
-           element: arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null
-         };
-         return oF.add(FF), WF(), () => {
-           oF.delete(FF) && WF()
-         }
-       }(jF) : void 0), [FF, jF]), (0, HF.useEffect)((() => {
-         FF && WF()
-       }), [FF, pF])
-     }
- 
-     function KF() {
-       const FF = [];
- ... (16 more removed lines; see GitHub link above)
+       let XV = TX.get(VV);
+       return void 0 === XV && (XV = [...SX.keys()].filter((XV => XV.startsWith(VV))), TX.set(VV, XV)), XV
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L530-L531` → after: `L183-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L183-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L183-L191) · [Before (L530-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L530-L531)

```diff
-       return vF.add(FF), () => {
-         vF.delete(FF)
+       const XV = wX(VV),
+         PV = XV[Math.floor(Math.random() * XV.length)];
+       if (XV.length > 1) {
+         const XV = function(VV, XV) {
+           const PV = `${XV}\n${VV}`;
+           let tV = eX.get(PV);
+           return void 0 === tV && (tV = wX(VV).filter((VV => SX.get(VV).group === XV)), eX.set(PV, tV)), tV
+         }(VV, SX.get(PV).group);
+         XV.length > 1 ? nX.set(PV, XV) : nX.delete(PV)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L547-L809` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L197) · [Before (L547-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L547-L809)

```diff
-       return HF !== FF && (HF = FF, !0)
-     }
-   },
-   43431: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       startPadGameplay: () => hF
-     });
-     pF(43315);
-     var HF = pF(43319),
-       oF = pF(2614),
-       vF = pF(20),
-       WF = pF(41467),
-       tF = pF(2500),
-       KF = pF(41500),
-       zF = pF(23),
-       CF = pF(2511),
- ... (247 more removed lines; see GitHub link above)
+       return nX.get(VV)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L812` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L200) · [Before (L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L812)

```diff
-   39141: (FF, jF, pF) => {
+   39218: (VV, XV, PV) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L814-L817` → after: `L202-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L202-L203) · [Before (L814-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L814-L817)

```diff
-       d: () => lF,
-       f: () => iF,
-       i: () => qF,
-       m: () => gF
+       e: () => tV,
+       g: () => fV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L819-L878` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L205-L206) · [Before (L819-L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L819-L878)

```diff
-     const HF = "Plugin|SeasonPass|RewardsCredited",
-       oF = 40;
-     const vF = "Plugin|RankBenefits|Popup",
-       WF = ["homes", "protectors", "plots", "smpListings", "smpBuyOrders", "mapVotes"],
-       tF = 32;
- 
-     function KF(FF) {
-       if ("object" !== typeof FF || null === FF) return null;
-       const {
-         benefit: jF,
-         titleKey: pF,
-         textKey: HF,
-         params: oF,
-         lapsed: vF,
-         textKeyNoPurchase: KF,
-         details: zF,
- ... (44 more removed lines; see GitHub link above)
+     const tV = "__default",
+       pV = ["end", "stop", "playerror"];
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L881-L952` → after: `L209-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L209-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/268.js#L209-L218) · [Before (L881-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/268.js#L881-L952)

```diff
-       if ("refetchCode" !== FF)
-         if ("Plugin|MobAiPlugin|ShowPetUi" !== FF)
-           if (FF !== HF)
-             if (FF !== vF) Promise.all([pF.e(126), pF.e(127), pF.e(123), pF.e(124), pF.e(263)]).then((() => pF(54899))).then((pF => {
-               let {
-                 runClientGameMessage: HF
-               } = pF;
-               HF(FF, jF)
-             })).catch((jF => {
-               console.error(`Game message ${FF} failed`, jF)
-             }));
-             else {
-               const HF = KF(jF);
-               if (null === HF) return;
-               Promise.all([pF.e(147), pF.e(636)]).then((() => pF(54890))).then((FF => {
-                 let {
- ... (56 more removed lines; see GitHub link above)
+       const PV = () => {
+         if (function(VV) {
+             return "loaded" === VV.state() && !VV.playing() && !VV._playLock
+           }(VV)) {
+           for (const XV of pV) VV.off(XV, PV);
+           VV.unload(), null === XV || void 0 === XV || XV()
+         }
+       };
+       for (const tV of pV) VV.on(tV, PV);
+       PV()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L6)

```diff
-   43687: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       LobbyManageView: () => Rj
+   39331: (VV, XV, PV) => {
+     PV.d(XV, {
+       settleGuestBackupConflict: () => kV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L8-L399` → after: `L8-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L8-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L22) · [Before (L8-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L399)

```diff
-     var HF = pF(51),
-       oF = pF(1692),
-       vF = pF(39342),
-       WF = pF(3572),
-       tF = pF(3577),
-       KF = pF(3549),
-       zF = pF(38943);
- 
-     function CF() {
-       const [FF, jF] = (0, HF.useState)(new Map);
-       return {
-         get: jF => FF.get(jF),
-         hold: (0, HF.useCallback)(((FF, pF, HF) => {
-           jF((jF => new Map(jF).set(FF, pF))), HF.then((() => {
-             jF((jF => {
-               const pF = new Map(jF);
- ... (376 more removed lines; see GitHub link above)
+     var tV = PV(1326),
+       pV = PV(2234),
+       fV = PV(1475),
+       IV = PV(2178),
+       SV = PV(24),
+       gV = PV(2575),
+       jV = PV(1351),
+       ZV = PV(871),
+       cV = PV(1272),
+       bV = PV(2594);
+     async function kV() {
+       try {
+         await IV.b;
+         const XV = await cV.userContextManager.getCurrentUserContext(),
+           PV = ZV.c.heldConflict();
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L401-L577` → after: `L24-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L24-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L24-L34) · [Before (L401-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L401-L577)

```diff
-         const pF = null === (FF = gF.current) || void 0 === FF ? void 0 : FF.querySelector(`[data-lobby-manage-row="${CSS.escape(tF.name)}"]`);
-         null === pF || void 0 === pF || pF.scrollIntoView({
-           block: "center"
-         }), null === pF || void 0 === pF || null === (jF = pF.querySelector(".ProfilePreview")) || void 0 === jF || jF.focus({
-           preventScroll: !0
-         }), KF(tF.seq)
-       }), [null === tF || void 0 === tF ? void 0 : tF.seq]);
-       const mF = FF => (jF, pF) => (0, LF.jsx)(dF, {
-         name: jF,
-         place: (0, hF.e)(sF, jF),
-         openedIn: FF,
-         isYou: jF === yF,
-         manage: WF,
-         hiddenNames: qF,
-         zIndex: pF
-       }, jF);
- ... (161 more removed lines; see GitHub link above)
+         if (!LV(XV, PV)) return void TV("Zg", PV);
+         let tV;
+         try {
+           tV = await (0, cV.postJsonWithMetricsCookiesAndJsonResponse)(`${jV.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+             token: PV.backup.token,
+             unread: PV.unread
+           }, {
+             retries: 2
+           }, XV.getMetricsCookies())
+         } catch (VV) {
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", VV), void TV("Zg", PV)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L579-L938` → after: `L36-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L36-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L36-L37) · [Before (L579-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L579-L938)

```diff
-       }(bF, hF, XF), MF = (FF, jF) => {
-         var pF, HF;
-         const vF = FF.toLowerCase(),
-           WF = DF.get(vF),
-           zF = oF.here.find((FF => FF.name.toLowerCase() === vF)),
-           iF = oF.refused.find((FF => FF.name.toLowerCase() === vF)),
-           lF = null !== (pF = null === CF || void 0 === CF ? void 0 : CF(FF)) && void 0 !== pF ? pF : null;
-         let sF = null;
-         lF ? sF = (0, LF.jsx)(xF, {
-           status: lF
-         }) : iF ? sF = IF(qF, gF.code, "lobbyManage:triedToJoinAgo", iF.at, Date.now()) : WF && zF ? sF = qF("lobbyManage:friendHere") : WF ? sF = "online" === WF.place ? qF("lobbyManage:friendOnline") : qF("lobbyManage:friend") : zF && (sF = qF("lobbyManage:hereStatus"));
-         let ZF = null !== (HF = null === WF || void 0 === WF ? void 0 : WF.friend) && void 0 !== HF ? HF : (0, YF.i)(FF, null);
-         return !WF && null !== zF && void 0 !== zF && zF.id && (ZF = (0, OF.i)(zF.id, zF.name).playerSocialPreview), (0, LF.jsx)(cF.e, {
-           playerSocialPreview: ZF,
-           isFriend: void 0 !== WF,
-           hideFriendBadge: !0,
- ... (344 more removed lines; see GitHub link above)
+         await async function(VV, XV) {
+           if ("reason" in XV) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L940-L1229` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L39) · [Before (L940-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L940-L1229)

```diff
-             return null !== (jF = tF.get(FF.toLowerCase())) && void 0 !== jF ? jF : (0, SF.k)(KF, FF)
-           },
-           mJ: (FF, jF) => {
-             (0, oF.reportAnalyticsClick)(jF ? {
-               id: "lobby_manage.whitelist_add",
-               value: "Mq"
-             } : {
-               id: "lobby_manage.whitelist_remove"
-             });
-             const HF = FF.toLowerCase();
-             tF.hold(HF, jF, pF.send(jF ? {
-               type: "whitelistAdd",
-               names: [FF]
-             } : {
-               type: "whitelistRemove",
-               name: FF
- ... (274 more removed lines; see GitHub link above)
+             return "hasProgress" === XV.reason && (null === (PV = ZV.c.heldConflict()) || void 0 === PV ? void 0 : PV.pageAccountId) !== VV.pageAccountId ? void TV("Zg", VV) : (await ZV.c.settle(), void TV("hasProgress" === XV.reason ? "Pc" : XV.reason, VV))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1231-L1250` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L41-L43) · [Before (L1231-L1250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L1231-L1250)

```diff
-         }, `rule:${FF.key}`, void 0 === HF ? vF("lobbyManage:setJustNow") : void 0)
-       }), [jF, vF]), hF = FF => {
-         const pF = `rule:${FF.key}`;
-         return (0, LF.jsx)(tj, {
-           rule: FF,
-           value: zF(FF),
-           status: jF.statusOf(pF),
-           pending: jF.isPending(pF),
-           hiddenNames: WF,
-           mI: JF,
-           onAction: DF
-         }, FF.key)
-       };
-       return (0, LF.jsx)("div", {
-         className: "LobbyManagePage LobbyManageRules",
-         children: qF.map((FF => {
- ... (4 more removed lines; see GitHub link above)
+           if (!LV(await cV.userContextManager.getCurrentUserContext(), VV)) return void TV("Zg", VV);
+           const {
+             backup: tV
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1252-L1742` → after: `L45-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L45-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L45-L56) · [Before (L1252-L1742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L1252-L1742)

```diff
-           const WF = oF.filter((FF => {
-             let {
-               rule: jF
-             } = FF;
-             return sF(jF)
-           }));
-           return 0 === WF.length ? null : (0, LF.jsxs)(HF.Fragment, {
-             children: [(0, LF.jsx)(ZF.b, {
-               label: vF(pF)
-             }), WF.map((FF => {
-               let {
-                 rule: jF,
-                 children: pF
-               } = FF;
-               return 0 === pF.length ? hF(jF) : (0, LF.jsxs)("div", {
-                 className: "SettingBoxGroup",
- ... (475 more removed lines; see GitHub link above)
+           TV("yielded", VV);
+           const {
+             gameAccountReleased: pV
+           } = XV, fV = await (0, bV.h)(tV, {
+             leftKeepsGameAccount: !pV,
+             gameAccountReleased: pV
+           });
+           if (fV !== tV.accountId) return void console.error(`The app's guest backup gave the device ${tV.accountId}, but it signed in as ${fV}`);
+           (0, gV.d)(await cV.userContextManager.getCurrentUserContext(), "welcomeBack")
+         }(PV, tV)
+       } catch (VV) {
+         console.error("Failed to settle the app's guest backup's conflict:", VV)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1963-L1964` → after: `L62-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L62-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L62-L63) · [Before (L1963-L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L1963-L1964)

```diff
-         worldCode: jF,
-         message: pF
+         whamm: PV,
+         type: fV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L1966-L2019` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L65) · [Before (L1966-L2019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L1966-L2019)

```diff
-       const {
-         t: lF
-       } = (0, oF.C)(), {
-         isTouchScreen: sF
-       } = (0, tF.p)(["isTouchScreen"]), ZF = WF.featureFlags.canUseInviteLinks, yF = (0, CF.k)(ZF && null === pF), [JF, RF] = (0, zF.h)(), DF = (0, HF.useRef)(null);
-       if (null !== pF) return (0, iF.jsxs)("div", {
-         className: "WorldSocialLinkRow WorldSocialLinkRowMessage",
-         children: [(0, iF.jsx)(gF.e, {
-           name: "lock"
-         }), (0, iF.jsx)("span", {
-           children: pF
-         })]
-       });
-       const hF = ZF ? yF : jF,
-         bF = sF && ZF && (0, zF.b)();
-       return (0, iF.jsxs)("div", {
- ... (38 more removed lines; see GitHub link above)
+       return PV === XV.pageAccountId && null !== fV && (fV === tV.d.ANONYMOUS || (0, pV.c)(fV)) && !(0, SV.e)(SV.b.get("gameState"))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L2099-L2104` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L70-L72) · [Before (L2099-L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L2099-L2104)

```diff
-         row: jF,
-         Mq: pF,
-         canInvite: HF,
-         invited: vF,
-         onInvite: WF,
-         zIndex: tF
+         unread: PV,
+         pageAccountId: tV,
+         backup: pV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L2106-L2122` → after: `L74-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L74-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/269.js#L74-L78) · [Before (L2106-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/269.js#L2106-L2122)

```diff
-       const {
-         t: zF
-       } = (0, oF.C)(), qF = "online" === jF.place ? KF.f : KF.g;
-       return (0, CF.jsx)(gF, {
-         player: jF.friend,
-         isFriend: !0,
-         status: "here" === jF.place ? zF("worldSocial:inThisWorld") : void 0,
-         showLocation: !0,
-         Mq: pF,
-         zIndex: tF,
-         actions: HF && (0, CF.jsx)(qF, {
-           className: "WorldSocialInvite SmallTextLight",
-           disabled: vF,
-           onClick: WF,
-           ariaLabel: `${zF("worldSocial:invite")} ${jF.friend.name}`,
-           children: zF(vF ? "worldSocial:invited" : "worldSocial:invite")
- ... (1 more removed lines; see GitHub link above)
+       (0, fV.logClientLineFromEveryPage)("guest_backup_conflict", {
+         outcome: VV,
+         unread: PV ? "1" : "0",
+         page: tV,
+         backup: pV.accountId
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4-L1824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4-L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L4-L1824) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L4)

```diff
-   39263: (FF, jF, pF) => {
+   44174: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       LobbyManageView: () => sX
+     });
+     var tV = PV(70),
+       pV = PV(1763),
+       fV = PV(39895),
+       IV = PV(3743),
+       SV = PV(3748),
+       gV = PV(3727),
+       jV = PV(39471);
+ 
+     function ZV() {
+       const [VV, XV] = (0, tV.useState)(new Map);
+       return {
+         get: XV => VV.get(XV),
+ ... (1805 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L9-L20` → after: `L1828-L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1828-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1828-L1829) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L9-L20)

```diff
-     var HF = pF(3273),
-       oF = pF(1659),
-       vF = pF(51),
-       WF = pF(7759),
-       tF = pF(3123),
-       KF = pF(1433),
-       zF = pF(2223),
-       CF = pF(2200),
-       qF = pF(1665),
-       gF = pF(1314),
-       iF = pF(39268),
-       lF = pF(1233),
+     var tV = PV(70),
+       pV = PV(1250),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L22-L26` → after: `L1831-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1831-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1831-L1840) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L22-L26)

```diff
-       ZF = pF(1508),
-       yF = pF(1550),
-       JF = pF(1416),
-       RF = pF(1429);
-     const DF = "SleepingOverlay";
+       IV = PV(1338),
+       SV = PV(1596),
+       gV = PV(1452);
+     const jV = {
+         unlisted: "link",
+         public: "globe",
+         whitelist: "user-check",
+         private: "lock"
+       },
+       ZV = ["unlisted", "public", "whitelist", "private"];
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L28` → after: `L1842-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1842-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1842-L1846) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L28)

```diff
-     function hF() {
+     function cV(VV) {
+       let {
+         visibility: XV,
+         onPick: PV
+       } = VV;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L31-L134` → after: `L1849-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1849-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1849-L1888) · [Before (L31-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L31-L134)

```diff
-       } = (0, gF.C)(), [jF, pF] = (0, vF.useState)(!1), [lF, hF] = (0, vF.useState)(null), [OF, YF] = (0, vF.useState)(1), [XF, QF] = (0, vF.useState)(!1), [mF, IF] = (0, vF.useState)(!1), MF = (0, vF.useRef)(0), TF = (0, vF.useRef)(!1), LF = (0, vF.useRef)(!1), xF = (0, vF.useRe … [truncated]
- 
-       function aF() {
-         const FF = null !== lF && void 0 !== lF ? lF : "Rested Speed";
-         zF.gameBridge.send("wakeUp", mF ? FF : null), fF.current = null, pF(!1), hF(null), YF(1), QF(!1), IF(!1)
-       }
- 
-       function VF() {
-         return !XF && (aF(), !0)
-       }
-       return (0, oF.h)("PlayerPhysicsTypeUpdate", (FF => {
-         FF !== fF.current && (fF.current = FF, FF === WF.o.SLEEPING ? (LF.current || (MF.current = zF.gameBridge.lookup("cameraZoom", null), LF.current = !0), TF.current = !0, zF.gameBridge.send("setCameraZoom", 3), pF(!0), YF(function() {
-           for (const FF of zF.gameBridge.lookup("blocksStandingOn", null)) {
-             if (iF.c.leafBeds.includes(FF)) return console.log(`Found leaf bed: ${FF}`), 1;
-             if (iF.c.woolBeds.includes(FF)) return console.log(`Found woold bed: ${FF}`), 2;
-             if (iF.c.strongBeds.includes(FF)) return console.log(`Found strong bed ${FF}`), 3
- ... (88 more removed lines; see GitHub link above)
+       } = (0, IV.F)(), cV = (0, tV.useRef)([]);
+       return (0, gV.jsx)("div", {
+         className: "WorldSocialTiles",
+         role: "group",
+         "aria-label": pV("worldSocial:whoCanJoin"),
+         children: ZV.map(((VV, tV) => {
+           const IV = VV === XV;
+           return (0, gV.jsxs)("button", {
+             ref: VV => {
+               cV.current[tV] = VV
+             },
+             type: "button",
+             className: fV()("WorldSocialTile", {
+               WorldSocialTileSelected: IV
+             }),
+             "aria-pressed": IV,
+ ... (24 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L137-L138` → after: `L1891-L1892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1891-L1892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1891-L1892) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L137-L138)

```diff
-           })
-         })
+           }, VV)
+         }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L141` → after: `L1895-L1905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1895-L1905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1895-L1905) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L141)

```diff
-     const bF = (0, vF.memo)((function(FF) {
+   },
+   39660: (VV, XV, PV) => {
+     PV.d(XV, {
+       e: () => SV
+     });
+     var tV = PV(1338),
+       pV = PV(4093),
+       fV = PV(5604),
+       IV = PV(1452);
+ 
+     function SV(VV) {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L144-L146` → after: `L1909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1909) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L144-L146)

```diff
-         restedEffect: pF,
-         iW: HF,
-         setChosenRestedEffect: oF
+         ...SV
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L148-L155` → after: `L1911-L1917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1911-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1911-L1917) · [Before (L148-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L148-L155)

```diff
-       return pF === HF ? (0, RF.jsx)(qF.l, {
-         onClick: FF => {
-           FF.stopPropagation()
-         },
-         children: jF
-       }) : (0, RF.jsx)(qF.g, {
-         onClick: FF => {
-           oF(pF), FF.stopPropagation()
+       const {
+         t: gV
+       } = (0, tV.F)();
+       return (0, IV.jsx)("div", {
+         className: "WhitelistTickRow",
+         onClick: () => {
+           XV.onChange(!XV.on)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L157` → after: `L1919-L1941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1919) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1919-L1941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1919-L1941) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L157)

```diff
-         children: jF
+         children: (0, IV.jsx)(pV.h, {
+           ...SV,
+           opensProfileCard: !1,
+           children: (0, IV.jsxs)("div", {
+             className: "WhitelistTickRowActions",
+             onClick: VV => {
+               VV.stopPropagation()
+             },
+             children: [PV, (0, IV.jsx)("label", {
+               className: "WhitelistTickRowTick",
+               children: (0, IV.jsx)(fV.c, {
+                 checked: XV.on,
+                 disabled: !1,
+                 ariaLabel: gV("worldSocial:letJoin", {
+                   playerName: SV.playerSocialPreview.name
+                 }),
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L159` → after: `L1943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1943) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L159)

```diff
-     }))
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L161` → after: `L1945`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1945) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L161)

```diff
-   43335: (FF, jF, pF) => {
+   39640: (VV, XV, PV) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L165-L286` → after: `L1949-L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1949-L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1949-L1993) · [Before (L165-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L165-L286)

```diff
-     var HF = pF(20),
-       oF = pF(23),
-       vF = pF(5291),
-       WF = pF(344),
-       tF = pF(1866),
-       KF = pF(9737),
-       zF = pF(5315),
-       CF = pF(10234),
-       qF = pF(9767),
-       gF = pF(9748),
-       iF = pF(9773),
-       lF = pF(1603),
-       sF = pF(1928),
-       ZF = pF(9780),
-       yF = pF(10194),
-       JF = pF(10349),
- ... (106 more removed lines; see GitHub link above)
+     var tV = PV(70),
+       pV = PV(1338),
+       fV = PV(2219),
+       IV = PV(112),
+       SV = PV(24),
+       gV = PV(1763),
+       jV = PV(4132),
+       ZV = PV(36313),
+       cV = PV(1736),
+       bV = PV(1596),
+       kV = PV(1452);
+ 
+     function LV(VV) {
+       let {
+         worldCode: XV,
+         message: PV
+ ... (29 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L288-L470` → after: `L1995-L2011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L1995-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L1995-L2011) · [Before (L288-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L288-L470)

```diff
-         }
-       };
-     var TF = pF(9722);
-     var LF = pF(43330),
-       xF = pF(10289),
-       fF = pF(3581),
-       aF = pF(9759),
-       VF = pF(10383);
-     var EF = pF(43325),
-       dF = pF(10387),
-       nF = pF(43339),
-       BF = pF(10367),
-       AF = pF(10291),
-       UF = pF(10297),
-       eF = pF(10299);
-     class GF {
- ... (167 more removed lines; see GitHub link above)
+         }), (0, kV.jsxs)(cV.d, {
+           className: "WorldSocialCopy",
+           disabled: null === UV,
+           onClick: () => {
+             null !== UV && (0, jV.f)(UV, {
+               useShareSheet: CV,
+               onOutcome: VV => {
+                 if ((0, gV.reportAnalyticsClick)({
+                     id: "world_social.copy_link",
+                     value: "copied" !== VV || wV ? VV : "code"
+                   }), "copied" === VV) sV();
+                 else if ("failed" === VV) {
+                   var XV;
+                   null === (XV = YV.current) || void 0 === XV || XV.focus(), fV.i.showMessage({
+                     translationKey: "partyBar:copyFailed"
+                   })
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L472-L473` → after: `L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2013) · [Before (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L472-L473)

```diff
-               null !== OF && (!jF.isHeld(oF) || FF.selectedSlotEmpty() ? mF() : HF - OF >= YF && (mF(), pF.dropItem(!0)))
-             })(jF, HF, pF), jj.update(HF, jF, pF, cF()), Rj(jF, pF)
+             })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L475-L514` → after: `L2015-L2020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2015-L2020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2015-L2020) · [Before (L475-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L475-L514)

```diff
-           hj = qF.d.register({
-             name: "gameplay",
-             isActive: () => {
-               const jF = vj && "keyboardMouse" === HF.e.get("activeInputDevice") && !(0, iF.E)(),
-                 pF = (0, iF.i)() ? [LF.c] : [];
-               return ((0, iF.i)() || jF) && (0, ZF.e)(pF) && FF.hasPlayer()
-             },
-             onFrame: FF => {
-               const jF = performance.now(),
-                 pF = (0, gF.h)(),
-                 HF = (0, EF.z)(FF, (0, EF.n)(pF, (0, KF.j)("pause"), (0, dF.b)().isSupported())),
-                 oF = (0, EF.j)(HF, pF.swapSticks);
-               return (0, iF.i)() ? (tj = !1, (0, ZF.e)() ? (Kj = !1, PF.update(oF.look, pF, HF.isHeld((0, KF.j)("use"))), yj(HF, oF.move, jF), void Dj(HF, jF)) : (Kj || (Kj = !0, CF.lostToPadScreen(), sj()), void Jj(HF, jF))) : (tj || (lj(), tj = !0), void yj(HF, oF.move, jF))
-             },
-             onDeactivate: FF => {
-               (0, iF.i)() && CF.lostToPadScreen(), sj(FF)
- ... (24 more removed lines; see GitHub link above)
+           children: [(0, kV.jsx)(bV.e, {
+             name: eV ? "check" : CV ? "up-from-bracket" : "copy"
+           }), " ", LV(eV ? "general:copied" : CV ? "worldSocial:share" : "general:copy")]
+         })]
+       })
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L516` → after: `L2022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2022) · [Before (L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L516)

```diff
-   43330: (FF, jF, pF) => {
+   39654: (VV, XV, PV) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L520` → after: `L2026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2026) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2026) · [Before (L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L520)

```diff
-       j: () => iF
+       i: () => cV
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L522-L545` → after: `L2028-L2046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2028-L2046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2028-L2046) · [Before (L522-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L522-L545)

```diff
-     var HF = pF(1433),
-       oF = pF(5291),
-       vF = pF(10334),
-       WF = pF(39263),
-       tF = pF(1987),
-       KF = pF(1310),
-       zF = pF(9780),
-       CF = pF(10239),
-       qF = pF(10354);
-     const gF = {
-         emoteWheel: vF.g,
-         quickChatWheel: CF.c,
-         actionWheel: qF.r
-       },
-       iF = Object.keys(gF),
-       lF = "dead",
- ... (8 more removed lines; see GitHub link above)
+     var tV = PV(663),
+       pV = PV(1338),
+       fV = PV(1953),
+       IV = PV(4093),
+       SV = PV(4042),
+       gV = PV(1736),
+       jV = PV(39660),
+       ZV = PV(1452);
+ 
+     function cV(VV, XV) {
+       var PV;
+       return {
+         isError: !1,
+         name: VV,
+         ranks: [...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : []],
+         cosmetics: null !== XV && void 0 !== XV ? XV : {},
+ ... (3 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L549` → after: `L2126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2126) · [Before (L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L549)

```diff
-   43325: (FF, jF, pF) => {
+   39626: (VV, XV, PV) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L552-L558` → after: `L2130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2130) · [Before (L552-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L552-L558)

```diff
-       i: () => KF,
-       j: () => tF,
-       n: () => CF,
-       q: () => WF,
-       r: () => vF,
-       v: () => zF,
-       z: () => qF
+       g: () => jV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L560-L575` → after: `L2132-L2144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2132-L2144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2132-L2144) · [Before (L560-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L560-L575)

```diff
-     var HF = pF(9725);
-     class oF {
-       constructor() {
-         this.fullTiltSinceMs = null
-       }
-       update(FF, jF, pF) {
-         const oF = (0, HF.i)(FF, jF.lookDeadzone);
-         if (Math.hypot(oF.x, oF.y) < .9 || Math.abs(oF.x) < Math.abs(oF.y)) return this.fullTiltSinceMs = null, 1;
-         null === this.fullTiltSinceMs && (this.fullTiltSinceMs = pF);
-         const vF = (WF = jF.lookSensitivityX, Math.min(1, 100 / WF));
-         var WF;
-         return 1 + (1.6 - 1) * Math.max(0, Math.min(1, (pF - this.fullTiltSinceMs - 250 * vF) / (200 * vF)))
-       }
-       reset() {
-         this.fullTiltSinceMs = null
-       }
+     var tV = PV(70),
+       pV = PV(5901),
+       fV = PV(2219);
+ 
+     function IV(VV) {
+       const XV = {
+         lobbyName: VV,
+         answer: null,
+         response: pV.d.getSocialSettings(VV)
+       };
+       return XV.response.then((VV => {
+         XV.answer = VV
+       })), XV
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L577-L644` → after: `L2146-L2200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2146-L2200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2146-L2200) · [Before (L577-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L577-L644)

```diff
-     const vF = (FF, jF, pF, oF, vF) => {
-         let WF = 1;
-         return "boost" === pF.lookCurve ? WF = FF.update(jF, pF, vF) : FF.reset(),
-           function(FF, jF) {
-             let {
-               yawBoost: pF = 1,
-               aiming: oF = !1
-             } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-             const vF = (0, HF.h)((0, HF.i)(FF, jF.lookDeadzone), jF.lookCurve),
-               WF = 220 * Math.PI / 180,
-               tF = oF ? jF.aimLookSensitivity / 100 : 1,
-               KF = jF.lookSensitivityX / 100 * tF,
-               zF = jF.lookSensitivityY / 100 * tF;
-             return {
-               yawRadPerSec: vF.x * WF * KF * pF * (jF.invertLookX ? -1 : 1),
-               pitchRadPerSec: vF.y * WF * .7 * zF * (jF.invertLookY ? -1 : 1)
- ... (52 more removed lines; see GitHub link above)
+     const SV = new Map;
+ 
+     function gV(VV) {
+       SV.set(VV.lobbyName, VV)
+     }
+ 
+     function jV(VV) {
+       const [XV] = (0, tV.useState)((() => function(VV) {
+         var XV;
+         const PV = null !== (XV = SV.get(VV)) && void 0 !== XV ? XV : null;
+         return null !== PV && void 0 !== PV && PV.answer && "error" in PV.answer ? null : PV
+       }(VV))), [PV, IV] = (0, tV.useState)((() => null !== XV && void 0 !== XV && XV.answer && "settings" in XV.answer ? XV.answer.settings : null)), [gV, jV] = (0, tV.useState)(!0), [ZV, cV] = (0, tV.useState)(null !== PV), bV = (0, tV.useRef)(PV);
+       bV.current = PV;
+       const kV = (0, tV.useRef)(0),
+         LV = (0, tV.useRef)(0),
+         TV = (0, tV.useRef)(!1),
+ ... (39 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L646-L648` → after: `L2202-L2211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2202-L2211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2202-L2211) · [Before (L646-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L646-L648)

```diff
-         return {
-           running: tF,
-           latchedAtMs: tF ? -1 / 0 : WF
+           else
+             for (const VV of gV.notFound) fV.i.showMessage({
+               translationKey: "worldSocial:notFound",
+               params: {
+                 playerName: VV
+               }
+             });
+           if (LV.current > 0) return jV;
+           const ZV = TV.current;
+           return TV.current = !1, !ZV && "settings" in gV ? YV(gV.settings) : (ZV || YV(SV), nV()), jV
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L650-L658` → after: `L2213-L2214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2213-L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2213-L2214) · [Before (L650-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L650-L658)

```diff
-       },
-       CF = (FF, jF, pF) => pF && FF.gyroAiming && "button" === FF.gyroActivation && FF.gyroButton !== jF ? FF.gyroButton : null,
-       qF = (FF, jF) => jF ? {
-         ...FF,
-         isHeld: pF => pF !== jF && FF.isHeld(pF),
-         wasPressed: pF => pF !== jF && FF.wasPressed(pF),
-         wasReleased: pF => pF !== jF && FF.wasReleased(pF),
-         value: pF => pF === jF ? 0 : FF.value(pF)
-       } : FF
+       }
+     }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L660` → after: `L2216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2216) · [Before (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L660)

```diff
-   43339: (FF, jF, pF) => {
+   39666: (VV, XV, PV) => {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L662-L663` → after: `L2218-L2219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2218-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2218-L2219) · [Before (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L662-L663)

```diff
-       d: () => oF,
-       f: () => HF
+       c: () => IV,
+       e: () => fV
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L665-L673` → after: `L2221-L2277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2221-L2277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2221-L2277) · [Before (L665-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L665-L673)

```diff
-     const HF = FF => {
-       let {
-         mode: jF,
-         sneakHeld: pF,
-         sneakPressed: HF,
-         sneakTogglePressed: oF,
-         descending: vF,
-         canCrouch: WF,
-         toggled: tF
+     var tV = PV(185);
+     const pV = new Map;
+ 
+     function fV(VV, XV) {
+       var PV;
+       const tV = null !== (PV = pV.get(VV)) && void 0 !== PV ? PV : new Map;
+       tV.set(XV, Date.now()), pV.set(VV, tV)
+     }
+ 
+     function IV(VV) {
+       const XV = pV.get(VV);
+       if (!XV) return [];
+       const PV = Date.now();
+       for (const [pV, fV] of XV) PV - fV >= tV.s && XV.delete(pV);
+       return [...XV.keys()]
+     }
+ ... (41 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L675-L702` → after: `L2279-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2279-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2279-L2287) · [Before (L675-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L675-L702)

```diff
-       return WF ? vF ? {
-         crouchHeld: pF,
-         toggled: !1
-       } : "hold" === jF ? {
-         crouchHeld: pF,
-         toggled: oF ? !tF : tF
-       } : {
-         crouchHeld: !1,
-         toggled: HF || oF ? !tF : tF
-       } : {
-         crouchHeld: !1,
-         toggled: !1
-       }
-     };
-     class oF {
-       constructor() {
- ... (12 more removed lines; see GitHub link above)
+       return "public" === XV || "unlisted" === XV || "whitelist" === XV && VV.canManage
+     }
+ 
+     function gV(VV, XV, PV) {
+       if (PV) {
+         const PV = XV.filter((XV => !tV(VV.whitelist, XV)));
+         return {
+           ...VV,
+           whitelist: [...VV.whitelist, ...PV]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L707-L710` → after: `L2311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2311) · [Before (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L707-L710)

```diff
-   43315: (FF, jF, pF) => {
-     pF(10387)
-   },
-   43319: (FF, jF, pF) => {
+   39895: (VV, XV, PV) => {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L712` → after: `L2313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2313) · [Before (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L712)

```diff
-       d: () => RF
+       b: () => fV
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L714-L801` → after: `L2315-L2332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2315-L2332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/270.js#L2315-L2332) · [Before (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/270.js#L714-L801)

```diff
-     var HF = pF(23),
-       oF = pF(10334),
-       vF = pF(10346),
-       WF = pF(9737),
-       tF = pF(9767),
-       KF = pF(9748),
-       zF = pF(43325),
-       CF = pF(43330),
-       qF = pF(9780),
-       gF = pF(9725),
-       iF = pF(10239),
-       lF = pF(10354);
-     const sF = [{
-         isOpen: oF.k,
-         openButton: () => (0, WF.j)("emoteWheel"),
-         aim: FF => {
- ... (72 more removed lines; see GitHub link above)
+     var tV = PV(70),
+       pV = PV(3727);
+ 
+     function fV() {
+       const VV = (0, pV.k)("lobbyLeaderboardInfo");
+       return (0, tV.useMemo)((() => function(VV) {
+         if (null === VV) return null;
+         const XV = Object.entries(VV),
+           PV = XV.filter((VV => {
+             let [, XV] = VV;
+             return void 0 !== XV
+           }));
+         if (PV.length === XV.length) return VV;
+         const tV = Object.fromEntries(PV),
+           pV = Object.keys(VV).filter((VV => !Object.hasOwn(tV, VV)));
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${pV.join(", ")}`), tV
+ ... (2 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/271.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/271.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136)

#### 1. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L4)

```diff
-   40787: (FF, jF, pF) => {
+   39822: (VV, XV, PV) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L6)

```diff
-       b: () => lF
+       d: () => UV,
+       f: () => YV
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L8-L607` → after: `L9-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L9-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L9-L31) · [Before (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L8-L607)

```diff
-     var HF = pF(182),
-       oF = pF(39960);
-     const vF = 1.2,
-       WF = {
-         poseRig: "golem",
-         physicsBodyDimensions: {
-           width: .5,
-           height: 2.5
-         },
-         hitBoxDimensions: {
-           width: 2.2,
-           height: 2.8
-         },
-         eyeHeight: 2.3,
-         rideHeight: 2.3,
-         QW: .5,
- ... (584 more removed lines; see GitHub link above)
+     var tV = PV(3448),
+       pV = PV(1728),
+       fV = PV(70),
+       IV = PV(7922),
+       SV = PV(3335),
+       gV = PV(1458),
+       jV = PV(2298),
+       ZV = PV(2271),
+       cV = PV(1736),
+       bV = PV(1338),
+       kV = PV(39828),
+       LV = PV(1250),
+       TV = PV.n(LV),
+       wV = PV(1551),
+       nV = PV(1596),
+       eV = PV(1439),
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L609-L610` → after: `L33-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L33-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L33-L139) · [Before (L609-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L609-L610)

```diff
-     function lF(FF) {
-       return iF[FF]
+       function uV() {
+         const VV = null !== LV && void 0 !== LV ? LV : "Rested Speed";
+         jV.gameBridge.send("wakeUp", KV ? VV : null), zV.current = null, PV(!1), UV(null), EV(1), FV(!1), rV(!1)
+       }
+ 
+       function vV() {
+         return !OV && (uV(), !0)
+       }
+       return (0, pV.f)("PlayerPhysicsTypeUpdate", (VV => {
+         VV !== zV.current && (zV.current = VV, VV === IV.o.SLEEPING ? (aV.current || (WV.current = jV.gameBridge.lookup("cameraZoom", null), aV.current = !0), dV.current = !0, jV.gameBridge.send("setCameraZoom", 3), PV(!0), EV(function() {
+           for (const VV of jV.gameBridge.lookup("blocksStandingOn", null)) {
+             if (kV.e.leafBeds.includes(VV)) return console.log(`Found leaf bed: ${VV}`), 1;
+             if (kV.e.woolBeds.includes(VV)) return console.log(`Found woold bed: ${VV}`), 2;
+             if (kV.e.strongBeds.includes(VV)) return console.log(`Found strong bed ${VV}`), 3
+           }
+           return 1
+ ... (91 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L613` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L161) · [Before (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L613)

```diff
-   39390: (FF, jF, pF) => {
+   43878: (VV, XV, PV) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L618-L623` → after: `L222-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L222-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L222-L223) · [Before (L618-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L618-L623)

```diff
-       "skyblock:forged:astral-astral-astral": {
-         name: "Heart of the Cosmos",
-         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
-         damageMultiplier: 1.8,
-         cooldownMultiplier: .8,
-         ability: "starfall"
+         kind: "specialAction",
+         action: "SpecialAction2"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L625-L716` → after: `L225-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L225-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L225-L329) · [Before (L625-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L625-L716)

```diff
-       "skyblock:forged:astral-moonstone-sanguine": {
-         name: "Eclipse Edge",
-         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
-         damageMultiplier: 1.7,
-         cooldownMultiplier: .81,
-         ability: "eclipseField"
-       },
-       "skyblock:forged:astral-diamond-moonstone": {
-         name: "Starcutter",
-         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
-         damageMultiplier: 1.65,
-         cooldownMultiplier: .83,
-         ability: "starfall"
-       },
-       "skyblock:forged:astral-sanguine-magmasteel": {
-         name: "Triune Flame",
- ... (76 more removed lines; see GitHub link above)
+       WV = VV => {
+         let XV = null;
+         const PV = new OV.e,
+           tV = () => {
+             XV && (((VV, XV, PV) => {
+               switch (PV.kind) {
+                 case "reload":
+                   return void XV.specialActionUp("SpecialAction1");
+                 case "specialAction":
+                   return void XV.specialActionUp(PV.action);
+                 case "customButton":
+                   return void UV.gameBridge.send("pressCustomButton", {
+                     id: PV.id,
+                     down: !1
+                   });
+                 case "touchButton":
+ ... (89 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L719-L724` → after: `L342-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L342-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L342-L534) · [Before (L719-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L719-L724)

```diff
-       "skyblock:forged:diamond-moonstone-gold": {
-         name: "Jeweller's Pride",
-         lore: "Too pretty to fight with. Fight with it anyway.",
-         damageMultiplier: 1.24,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge"
+       HV = VV => {
+         const XV = {
+           x: 0,
+           y: 0,
+           magnitude: 0,
+           headingOffset: 0,
+           jumpHeld: !1,
+           jumpPressed: !1,
+           running: !1,
+           sprintHeld: !1
+         };
+         let PV = xV;
+         const ZV = new QV.b,
+           UV = pV.j.subscribe("appManagerUpdated|activeInputDevice", (XV => {
+             VV.deviceChanged(XV)
+           }));
+ ... (177 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L726-L733` → after: `L536-L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L536-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L536-L545) · [Before (L726-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L726-L733)

```diff
-       "skyblock:forged:gold-gold-gold": {
-         name: "King's Ransom",
-         lore: "Worth more than the treasure it guards.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .91,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2.5
+       kV = Object.keys(bV),
+       LV = "dead",
+       TV = VV => (0, tV.o)().includes(VV),
+       wV = VV => {
+         const XV = [(0, jV.i)(LV, (() => VV.hasPlayer() && VV.isPlayerDead())), (0, jV.i)("sleeping", (() => TV(IV.f))), (0, jV.i)("turnstile", (() => TV(gV.j))), (0, jV.i)("videoAd", SV.e), (0, jV.i)("replay", (() => (0, pV.e)() || VV.isReplayMode())), (0, jV.i)("freeCamera", (( … [truncated]
+           let [XV, PV] = VV;
+           return (0, jV.i)(XV, PV)
+         }))];
+         return () => {
+           for (const VV of XV) VV()
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L736-L744` → after: `L599-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L599-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L599-L603) · [Before (L736-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L736-L744)

```diff
-       "skyblock:forged:gold-moonstone-gold": {
-         name: "Midas Moon",
-         lore: "Mobs it fells seem to rattle with coins.",
-         damageMultiplier: 1.18,
-         cooldownMultiplier: .92,
-         ability: "gildedEdge",
-         traits: {
-           coins: 2,
-           bossBane: .6
+       IV = (VV, XV) => {
+         const PV = Math.max(0, Math.min(250, XV)) / 1e3;
+         return {
+           iG: VV.yawRadPerSec * PV,
+           vG: VV.pitchRadPerSec * PV
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L747-L752` → after: `L606-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L606-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L606-L611) · [Before (L747-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L747-L752)

```diff
-       "skyblock:forged:iron-iron-iron": {
-         name: "Old Faithful",
-         lore: "It has never let anyone down. It never will.",
-         damageMultiplier: 1.15,
-         cooldownMultiplier: .94,
-         ability: "warcry"
+       SV = (VV, XV) => XV ? {
+         move: VV.rightStick,
+         look: VV.leftStick
+       } : {
+         move: VV.leftStick,
+         look: VV.rightStick
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L754-L759` → after: `L613-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L613-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L613-L622) · [Before (L754-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L754-L759)

```diff
-       "skyblock:forged:iron-wood-wood": {
-         name: "Militia Blade",
-         lore: "Handed out at the outpost gate when the rift first opened.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "warcry"
+       gV = (VV, XV) => {
+         const PV = (0, tV.m)(VV, XV),
+           pV = Math.min(1, Math.hypot(PV.x, PV.y));
+         return {
+           magnitude: pV,
+           speed: Math.min(1, pV / .8),
+           headingOffset: 0 === pV ? 0 : Math.atan2(PV.x, -PV.y),
+           x: PV.x,
+           y: PV.y
+         }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L761-L766` → after: `L624-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L624-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L624-L649) · [Before (L761-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L761-L766)

```diff
-       "skyblock:forged:stone-stone-stone": {
-         name: "Quarryman's Cleaver",
-         lore: "Chipped from one block of stone, handle and all.",
-         damageMultiplier: 1.09,
-         cooldownMultiplier: .97,
-         ability: "quake"
+       jV = (VV, XV) => {
+         let {
+           sprintPressed: PV,
+           magnitude: tV,
+           autoSprint: pV,
+           nowMs: fV
+         } = XV;
+         const IV = PV ? fV : VV.latchedAtMs,
+           SV = (VV => {
+             let {
+               running: XV,
+               magnitude: PV,
+               sprintPressed: tV,
+               autoSprint: pV
+             } = VV;
+             return !(PV < .5) && (!!tV || !!(pV && PV >= .9) || XV)
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L768-L775` → after: `L651-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L651-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L651-L658) · [Before (L768-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L768-L775)

```diff
-       "skyblock:forged:wood-wood-wood": {
-         name: "Lorenzo's Lesson",
-         lore: "Courage matters more than the blade. This one is mostly courage.",
-         damageMultiplier: 1.06,
-         cooldownMultiplier: .97,
-         ability: "warcry"
-       }
-     }
+       ZV = (VV, XV, PV) => PV && VV.gyroAiming && "button" === VV.gyroActivation && VV.gyroButton !== XV ? VV.gyroButton : null,
+       cV = (VV, XV) => XV ? {
+         ...VV,
+         isHeld: PV => PV !== XV && VV.isHeld(PV),
+         wasPressed: PV => PV !== XV && VV.wasPressed(PV),
+         wasReleased: PV => PV !== XV && VV.wasReleased(PV),
+         value: PV => PV === XV ? 0 : VV.value(PV)
+       } : VV
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L777` → after: `L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L660) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L777)

```diff
-   39968: (FF, jF, pF) => {
+   43887: (VV, XV, PV) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L779` → after: `L662-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L662-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L662-L663) · [Before (L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L779)

```diff
-       c: () => WF
+       b: () => pV,
+       e: () => tV
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L781-L877` → after: `L665-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L665-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L665-L686) · [Before (L781-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L781-L877)

```diff
-     var HF = pF(375),
-       oF = pF.n(HF),
-       vF = pF(2197);
-     let WF;
-     var tF, KF, zF, CF, qF, gF, iF, lF, sF;
-     const ZF = [2, 0, 1, 8, 136, 18, 107, 7, 110, "f", "d", 255, "length", 3, "b", 72, "undefined", void 0, 114, "c", "a", 63, 6, "fromCodePoint", 12, "push", 37, 152, 82, 81, 91, "e", 8191, 88, 13, 14, 113, 80, 121, 5, 4, 40, 16, 512, 235, 94, 33, 176, 219, 15, "h", 173, 9, 180, … [truncated]
- 
-     function yF(...FF) {
-       return FF[ZF[12]] = ZF[2], typeof tF[FF[ZF[1]]] === ZF[16] ? tF[FF[ZF[1]]] = function(...FF) {
-         for (IF(FF[ZF[12]] = ZF[2], FF[ZF[5]] = 'Js50]/!7$)+cQX,vw1l3Z[{6H"R(S:KU=fzTFxPp^.?dy2<u@EmCeMhi~>ka}D|t;8BLgV9q`_r#oY%A4jIOGWbnN&*', FF[ZF[0]] = "" + (FF[ZF[1]] || ""), FF[-ZF[4]] = FF[ZF[0]].length, FF[ZF[10]] = [], FF[ZF[8]] = ZF[1], FF[ZF[9]] = ZF[1], FF[ZF[7]] = -ZF … [truncated]
-           if (FF[-ZF[6]] = FF[ZF[5]].indexOf(FF[ZF[0]][FF[ZF[3]]]), FF[-ZF[6]] !== -ZF[2])
-             if (FF[ZF[7]] < ZF[1]) FF[ZF[7]] = FF[-ZF[6]];
-             else {
-               IF(FF[ZF[7]] += FF[-ZF[6]] * ZF[30], FF[ZF[8]] |= FF[ZF[7]] << FF[ZF[9]], FF[ZF[9]] += (FF[ZF[7]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
-               do {
-                 IF(FF[ZF[10]].push(FF[ZF[8]] & ZF[11]), FF[ZF[8]] >>= ZF[3], FF[ZF[9]] -= ZF[3])
- ... (81 more removed lines; see GitHub link above)
+     const tV = VV => {
+       let {
+         mode: XV,
+         sneakHeld: PV,
+         sneakPressed: tV,
+         sneakTogglePressed: pV,
+         descending: fV,
+         canCrouch: IV,
+         toggled: SV
+       } = VV;
+       return IV ? fV ? {
+         crouchHeld: PV,
+         toggled: !1
+       } : "hold" === XV ? {
+         crouchHeld: PV,
+         toggled: pV ? !SV : SV
+ ... (6 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L879-L953` → after: `L688-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L688-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L688-L691) · [Before (L879-L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L879-L953)

```diff
-       FF[ZF[12]] = ZF[3];
-       const pF = FF[ZF[1]][yF(ZF[8])][jF(111) + jF(112) + jF(ZF[36])](FF[ZF[2]]);
-       FF[-ZF[78]] = FF[ZF[1]][jF(ZF[18])][jF(ZF[87]) + jF(ZF[54]) + jF(ZF[88]) + jF(ZF[89])](pF);
-       const HF = FF[-ZF[78]] === ZF[82] ? FF[ZF[1]][jF(ZF[18])][jF(ZF[83]) + jF(ZF[84]) + jF(ZF[38]) + jF(ZF[85])](FF[ZF[2]], jF(ZF[79]) + jF(ZF[80]) + jF(ZF[81]) + ZF[31]) : FF[-ZF[78]][jF(ZF[79]) + jF(ZF[80]) + jF(ZF[81]) + ZF[31]],
-         WF = FF[-ZF[78]] === ZF[82] ? FF[ZF[1]][jF(ZF[18])][jF(ZF[83]) + jF(ZF[84]) + jF(ZF[38]) + jF(ZF[85])](FF[ZF[2]], jF(ZF[86]) + jF(ZF[58]) + jF(ZF[60])) : FF[-ZF[78]][jF(ZF[86]) + jF(ZF[58]) + jF(ZF[60])];
-       IF(oF()[jF(129)](DF, ZF[1], ZF[1], FF[ZF[39]]), oF().hZ(DF, DF, oF()[jF(ZF[74])], FF[ZF[13]].heading), oF()[jF(131)](QF, FF[ZF[40]].aZ), QF[ZF[2]] = ZF[1]);
-       const zF = FF[ZF[0]][jF(132) + jF(133)]();
-       if (IF(FF[-ZF[78]] = FF[ZF[1]][jF(ZF[18])][jF(ZF[87]) + jF(ZF[54]) + jF(ZF[88]) + jF(ZF[89])](pF), FF[ZF[52]] = FF[-ZF[78]] === ZF[82] ? FF[ZF[1]][jF(ZF[18])][jF(ZF[83]) + jF(ZF[84]) + jF(ZF[38]) + jF(ZF[85])](FF[ZF[2]], jF(ZF[90]) + jF(ZF[91])) : FF[-ZF[78]][jF(ZF[90]) + j … [truncated]
-         function lF(...FF) {
-           for (IF(FF[ZF[12]] = ZF[2], FF[ZF[2]] = 'MC}XHDKcZaBmWJsYEnRNkfiGAbtOIdSQVrhTqFPlx~og]|1p_:5Lj{Ue=7<`926w!v)@%,/*30z>4y^;$#.?u([&"8+', FF[ZF[67]] = "" + (FF[ZF[1]] || ""), FF[ZF[19]] = FF[ZF[67]].length, FF[ZF[40]] = [], FF[ZF[39]] = ZF[1], FF[ZF[22]] = ZF[1], FF[ZF[7]] … [truncated]
-             if (FF[ZF[73]] = FF[ZF[2]].indexOf(FF[ZF[67]][FF[ZF[50]]]), FF[ZF[73]] !== -ZF[2])
-               if (FF[ZF[7]] < ZF[1]) FF[ZF[7]] = FF[ZF[73]];
-               else {
-                 IF(FF[ZF[7]] += FF[ZF[73]] * ZF[30], FF[ZF[39]] |= FF[ZF[7]] << FF[ZF[22]], FF[ZF[22]] += (FF[ZF[7]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
-                 do {
-                   IF(FF[ZF[40]].push(FF[ZF[39]] & ZF[11]), FF[ZF[39]] >>= ZF[3], FF[ZF[22]] -= ZF[3])
- ... (59 more removed lines; see GitHub link above)
+     };
+     class pV {
+       constructor() {
+         this.regainPending = !1, this.regainedAtMs = -1 / 0, this.graceEndsMs = -1 / 0, this.ignoringHeld = !1
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L955-L996` → after: `L693-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L693-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L693-L702) · [Before (L955-L996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L955-L996)

```diff
-       const CF = YF;
-       IF(oF()[jF(154)](CF, DF, QF), CF[ZF[2]] = ZF[1], FF[ZF[19]] = oF()[jF(155)](CF)), zF || (FF[ZF[19]] *= FF[ZF[52]]);
-       const qF = FF[ZF[22]][jF(156) + jF(157) + jF(158)],
-         gF = qF ? Math[jF(159)](qF, FF[ZF[19]]) : FF[ZF[19]];
-       oF()[jF(160) + jF(161)](CF, CF);
-       const iF = FF[ZF[7]] !== ZF[82] && void 0 !== FF[ZF[7]] ? FF[ZF[7]] : FF[ZF[22]][jF(162) + jF(163) + jF(164) + jF(165)];
-       if (gF > ZF[1]) {
-         function xF(...FF) {
-           for (IF(FF[ZF[12]] = ZF[2], FF[ZF[2]] = '7msDCLhfGQiIpZlH*^FuN/U"X+~,T.v%>t3wB};6Ad(8]$5r[b?znV#ojRk@SM<&e0J!WYqOE=c92xg`1:{4yP|aK_)', FF[-ZF[99]] = "" + (FF[ZF[1]] || ""), FF[ZF[100]] = FF[-ZF[99]].length, FF[ZF[40]] = [], FF[ZF[31]] = ZF[1], FF[ZF[9]] = ZF[1], FF[ZF[6 … [truncated]
-             if (FF[ZF[73]] = FF[ZF[2]].indexOf(FF[-ZF[99]][FF[ZF[50]]]), FF[ZF[73]] !== -ZF[2])
-               if (FF[ZF[69]] < ZF[1]) FF[ZF[69]] = FF[ZF[73]];
-               else {
-                 IF(FF[ZF[69]] += FF[ZF[73]] * ZF[30], FF[ZF[31]] |= FF[ZF[69]] << FF[ZF[9]], FF[ZF[9]] += (FF[ZF[69]] & ZF[32]) > ZF[33] ? ZF[34] : ZF[35]);
-                 do {
-                   IF(FF[ZF[40]].push(FF[ZF[31]] & ZF[11]), FF[ZF[31]] >>= ZF[3], FF[ZF[9]] -= ZF[3])
-                 } while (FF[ZF[9]] > ZF[7]);
- ... (26 more removed lines; see GitHub link above)
+       lostToPadScreen() {
+         this.regainPending = !0
+       }
+       filter(VV, XV) {
+         this.regainPending && (this.regainPending = !1, this.regainedAtMs = XV, this.graceEndsMs = XV + 500);
+         const PV = XV < this.graceEndsMs;
+         return PV && (VV.sneakPressed || VV.sneakTogglePressed) && (this.graceEndsMs = Math.min(this.regainedAtMs + 1e3, Math.max(this.graceEndsMs, XV + 300))), VV.sneakHeld ? PV && VV.sneakPressed && (this.ignoringHeld = !0) : this.ignoringHeld = !1, {
+           sneakHeld: VV.sneakHeld && !this.ignoringHeld,
+           sneakPressed: VV.sneakPressed && !this.ignoringHeld,
+           sneakTogglePressed: VV.sneakTogglePressed && !PV
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1004` → after: `L707-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L707-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L707-L710) · [Before (L1004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L1004)

```diff
-   39960: (FF, jF, pF) => {
+   43859: (VV, XV, PV) => {
+     PV(10599)
+   },
+   43865: (VV, XV, PV) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1006-L1007` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L712) · [Before (L1006-L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L1006-L1007)

```diff
-       c: () => KF,
-       e: () => tF
+       c: () => sV
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/271.js` (Changed code · before: `L1009-L1064` → after: `L714-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136R714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-870144d22a4255f964a79f57d993a30f78bad540256778596318707b0b967136) · [After (L714-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/271.js#L714-L801) · [Before (L1009-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/271.js#L1009-L1064)

```diff
-     var HF = pF(39968),
-       oF = pF(2197);
-     const vF = 2,
-       WF = 1,
-       tF = {
-         QW: 1,
-         fluidDrag: -1,
-         fluidDragHorizontal: -1,
-         fluidDragVertical: -1,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.8,
-         canRun: !0,
-         jumpMultiplier: 1,
-         upwardImpulseOnUse: 0,
-         canAutoStep: !0,
- ... (40 more removed lines; see GitHub link above)
+     var tV = PV(32),
+       pV = PV(10536),
+       fV = PV(10552),
+       IV = PV(9911),
+       SV = PV(9945),
+       gV = PV(9924),
+       jV = PV(43868),
+       ZV = PV(43875),
+       cV = PV(9957),
+       bV = PV(9899),
+       kV = PV(10436),
+       LV = PV(10568);
+     const TV = [{
+         isOpen: pV.j,
+         openButton: () => (0, IV.k)("emoteWheel"),
+         aim: VV => {
+ ... (72 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/272.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/272.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L4-L10` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/272.js#L4-L6) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/272.js#L4-L10)

```diff
-   42602: (FF, jF, pF) => {
-     pF.r(jF), pF.d(jF, {
-       getBlockFaces: () => gF,
-       getIngameIconUrl: () => sF,
-       getItemIconUrl: () => lF,
-       getItemTextureUrl: () => iF,
-       getParticleTextureUrl: () => ZF
+   41402: (VV, XV, PV) => {
+     PV.d(XV, {
+       c: () => LV
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L12-L61` → after: `L8-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L8-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/272.js#L8-L607) · [Before (L12-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/272.js#L12-L61)

```diff
-     var HF = pF(5619),
-       oF = pF(39362),
-       vF = pF(10792),
-       WF = pF(4687);
-     const tF = new Set,
-       KF = new Set;
-     let zF = null;
- 
-     function CF(FF) {
-       tF.has(FF) || (tF.add(FF), KF.add(FF), zF ??= setTimeout((() => {
-         console.warn(`Docs gallery: no default texture for ${KF.size} names`, [...KF]), KF.clear(), zF = null
-       }), 1e3))
-     }
- 
-     function qF(FF, jF) {
-       try {
- ... (34 more removed lines; see GitHub link above)
+     var tV = PV(219),
+       pV = PV(40541);
+     const fV = 1.2,
+       IV = {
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
+         pg: .5,
+ ... (584 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L64-L72` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/272.js#L610) · [Before (L64-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/272.js#L64-L72)

```diff
-       return qF(FF, WF.h.ICON)
-     }
- 
-     function ZF(FF) {
-       try {
-         return pF(4869)(`./${FF}.png`)
-       } catch {
-         return CF(FF), null
-       }
+       return kV[VV]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L75` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/272.js#L613) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/272.js#L75)

```diff
-   39390: (FF, jF, pF) => {
+   39948: (VV, XV, PV) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/272.js` (Changed code · before: `L77` → after: `L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccbR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-efb1002d2447cdbc91fdbe99322ae5f81660ebf3af78fd419eeff76fdd96dccb) · [After (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/272.js#L615) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/272.js#L77)

```diff
-       d: () => HF
+       e: () => tV
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/273.js` (pvr3rl.a3e107be → e4gpbt.0c8acc4d)

- **File**: `bundles/preprod.bloxd.io/chunks/js/273.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L4` → after: `L4-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L4-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/273.js#L4-L75) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/273.js#L4)

```diff
-   39416: (FF, jF, pF) => {
+   43132: (VV, XV, PV) => {
+     PV.r(XV), PV.d(XV, {
+       getBlockFaces: () => bV,
+       getIngameIconUrl: () => TV,
+       getItemIconUrl: () => LV,
+       getItemTextureUrl: () => kV,
+       getParticleTextureUrl: () => wV
+     });
+     var tV = PV(5768),
+       pV = PV(39921),
+       fV = PV(11057),
+       IV = PV(4993);
+     const SV = new Set,
+       gV = new Set;
+     let jV = null;
+ 
+ ... (56 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/273.js` (Changed code · before: `L6-L8` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/8bd443d30228f6fe0edecc005a6d76262e55a8e2...build/preprod.bloxd.io/e4gpbt.0c8acc4d#diff-5bd5e300098ebc0290aa88d67d85edc4c84849190fe2e142ad179883a48d5ef4) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/e4gpbt.0c8acc4d/bundles/preprod.bloxd.io/chunks/js/273.js#L77) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/8bd443d30228f6fe0edecc005a6d76262e55a8e2/bundles/preprod.bloxd.io/chunks/js/273.js#L6-L8)

```diff
-       b: () => vF,
-       e: () => HF,
-       g: () => oF
+       e: () => tV
```
