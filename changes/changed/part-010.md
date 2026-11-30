# Changed — Bundle Modifications Report (Part 010 / 076)

- **Updated at**: `2026-12-01T00:53 JST`
- **Part**: `10 / 76` (**303** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/223.js` (1yqdn.8419f1e1 → u1vbvt.471173eb · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/223.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c)

#### 6. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L538-L583` → after: `L30-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L30-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/223.js#L30-L32) · [Before (L538-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/223.js#L538-L583)

```diff
-       }
-       return cW(EW, PW, tW)
-     }
- 
-     function ZW(WW) {
-       switch (WW) {
-         case "linear":
-           return mW;
-         case "easeIn":
-           return EW;
-         case "easeOut":
-           return NW;
-         case "easeInOut":
-           return PW;
-         default:
-           return WW
- ... (30 more removed lines; see GitHub link above)
+         async downloadScene(CC, DC) {
+           const lC = await this.loadHost();
+           await lC.downloadScene(CC, DC)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L585-L608` → after: `L34-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L34-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/223.js#L34-L36) · [Before (L585-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/223.js#L585-L608)

```diff
-       }
-       isHeld() {
-         return this.holding && EW() !== this.heldOrientation && (this.holding = !1), this.holding
-       }
-       hold() {
-         this.heldOrientation = EW(), this.holding = !0, clearTimeout(this.releaseTimer), document.removeEventListener("visibilitychange", this.releaseWhenShown), clearTimeout(this.longHoldTimer), this.longHoldTimer = setTimeout((() => {
-           this.holding && (0, mW.ub)(new Error("Game view size held for 60 s"))
-         }), 6e4)
-       }
-       release() {
-         clearTimeout(this.longHoldTimer), this.releaseTimer = setTimeout((() => {
-           if (document.hidden) document.addEventListener("visibilitychange", this.releaseWhenShown);
-           else {
-             this.holding = !1;
-             for (const WW of this.resizers) WW()
-           }
- ... (8 more removed lines; see GitHub link above)
+         async setAmbientLightIntensity(CC) {
+           const DC = await this.loadHost();
+           await DC.setAmbientLightIntensity(CC)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L610-L613` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/223.js#L38-L39) · [Before (L610-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/223.js#L610-L613)

```diff
-       }
-       onRelease(WW) {
-         return this.resizers.add(WW), () => {
-           this.resizers.delete(WW)
+         async capturePhoto(CC, DC, lC) {
+           return (await this.loadHost()).capturePhoto(CC, DC, lC)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L615-L640` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/223.js#L41-L44) · [Before (L615-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/223.js#L615-L640)

```diff
-       }
-     }
-   },
-   37752: (WW, iW, OW) => {
-     const mW = JSON.parse('{"classicGame":{"loseItemsIfLogOutTip":"You will lose your items if you log out when less than 80hp and hit by a player within the last 8 seconds.","protectLandWithProtectorsTip":"Protect your land and chests with protectors - craft them from diamonds", … [truncated]
-     (0, OW(1172).b)(mW)
-   },
-   37975: (WW, iW, OW) => {
-     function mW(WW, iW) {
-       return WW.size === iW.size && [...WW].every((WW => iW.has(WW)))
-     }
-     OW.d(iW, {
-       c: () => mW
-     })
-   },
-   35225: (WW, iW, OW) => {
- ... (10 more removed lines; see GitHub link above)
+         async snapshotNextFrame() {
+           return (await this.loadHost()).snapshotNextFrame()
+         }
+       },
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L642-L685` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/223.js#L46-L48) · [Before (L642-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/223.js#L642-L685)

```diff
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
-           translationKey: "enchantments:healthDescription"
-         },
-         "Health Regen": {
- ... (28 more removed lines; see GitHub link above)
+         tools: PC.b,
+         downloadScene: async () => {
+           throw new Error("This client can't download the scene")
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L687-L688` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/223.js#L50-L51) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/223.js#L687-L688)

```diff
-         "Mining Aura": {
-           translationKey: "enchantments:miningAuraDescription"
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L690-L691` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/223.js#L53-L54) · [Before (L690-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/223.js#L690-L691)

```diff
-         "Digging Aura": {
-           translationKey: "enchantments:diggingAuraDescription"
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L693-L712` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/223.js#L56-L57) · [Before (L693-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/223.js#L693-L712)

```diff
-         "Lumber Aura": {
-           translationKey: "enchantments:lumberAuraDescription"
-         },
-         "Farming Aura": {
-           translationKey: "enchantments:farmingAuraDescription"
-         },
-         "Horizontal Knockback": {
-           translationKey: "enchantments:horizontalKnockbackDescription"
-         },
-         "Vertical Knockback": {
-           translationKey: "enchantments:verticalKnockbackDescription"
-         },
-         "Firecracker Cooldown": {
-           translationKey: "enchantments:firecrackerCooldownDescription"
-         },
-         "Firecracker Boost": {
- ... (4 more removed lines; see GitHub link above)
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/223.js` (Changed code · before: `L715-L830` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0cR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-ff7f68178be34248f1bb258f78b77fa6fe6e111b87daf025cd3911afc4951e0c) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/223.js#L60-L62) · [Before (L715-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/223.js#L715-L830)

```diff
- 
-     function PW(WW) {
-       var iW;
-       return null !== (iW = NW[WW]) && void 0 !== iW ? iW : {
-         translationKey: ""
-       }
-     }
-     const LW = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
-         min: 5,
- ... (100 more removed lines; see GitHub link above)
+     oC.I && LC.setHost(vC), (0, aC.M)((() => {
+       LC.setHost(vC)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/224.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/224.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/224.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/224.js#L2)

```diff
- export const ids = [224];
+ export const ids = [223, 224];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/224.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/224.js#L4)

```diff
-   35231: (WW, iW, OW) => {
+   35696: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => oC
+     });
+     const oC = new Set(["chunkBorders"])
+   },
+   35694: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L6-L29` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/224.js#L12-L14) · [Before (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/224.js#L6-L29)

```diff
-       MAX_BLOCK_ID: () => mW,
-       armourReductionOf: () => CW,
-       clipSizeOf: () => fW,
-       creativeAltNames: () => Pi,
-       creativeCategoryOf: () => FW,
-       creativeItemCategories: () => LW,
-       creativeItemCategoryIcons: () => cW,
-       creativeItemIds: () => zW,
-       descriptionOf: () => DW,
-       displayNameOf: () => gW,
-       dropsNothing: () => qW,
-       enchantmentPerksOf: () => aW,
-       gunTypeOf: () => BW,
-       harvestsNullLevelOf: () => RW,
-       isDevOnlyItem: () => Oi,
-       itemIsDisabled: () => Ei,
- ... (8 more removed lines; see GitHub link above)
+       ALL_DEV_TOOLS: () => AC,
+       coreDevTools: () => vC,
+       devTools: () => LC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L31-L71` → after: `L16-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L16-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/224.js#L16-L23) · [Before (L31-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/224.js#L31-L71)

```diff
-     const mW = 8574,
-       EW = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/c_&Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L9$M8X7 … [truncated]
-       NW = "S-$SW$$R&$SH2$)$'$)$4$)$X*$I6$-$%$%$cD1$WE1$%%%$]5$b7$RI4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Oa0$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$TW3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       PW = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       LW = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       cW = {
-         building: "Stone Bricks",
-         colours: "Magenta Wool",
-         nature: "Grass Block",
-         decoration: "Lantern",
-         utility: "Workbench",
-         tools: "Iron Pickaxe",
-         combat: "Iron Sword",
-         food: "Apple",
-         mobs: "Pig Spawn Orb",
-         materials: "Iron Bar",
- ... (25 more removed lines; see GitHub link above)
+     var oC = lC(728),
+       aC = lC(1450),
+       PC = lC(35696);
+     const AC = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function KC() {
+       const {
+         noaDevTools: CC
+       } = await lC.e(277).then((() => lC(43395)));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L74-L221` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/224.js#L26-L28) · [Before (L74-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/224.js#L74-L221)

```diff
- 
-     function bW(WW) {
-       return WW === tW.f ? null : (0, tW.B)(WW)
-     }
-     const jW = lW("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       UW = lW("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,<#%$+##$#4+#+##$+ … [truncated]
-       kW = new Map,
-       sW = new Map;
-     let MW = -1;
- 
-     function KW(WW, iW, OW) {
-       MW !== (0, wW.f)() && (MW = (0, wW.f)(), kW.clear(), sW.clear());
-       let mW = WW.get(iW);
-       return void 0 === mW && (mW = OW(), void 0 !== mW && WW.set(iW, mW)), mW
-     }
-     const SW = lW("_$bN+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
- ... (132 more removed lines; see GitHub link above)
+     const LC = new class {
+         constructor() {
+           this.loadHost = KC, this.tools = AC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/224.js` (Changed code · before: `L223-L226` → after: `L30-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfdR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d0a6b189a3e97dd72032cd18495428ac60bdac327270d8fbcfab7c4412ba3cfd) · [After (L30-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/224.js#L30-L68) · [Before (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/224.js#L223-L226)

```diff
-         Ni = iW
-       }
-       return Ni
-     }
+         setHost(CC) {
+           this.tools = null === CC ? AC : CC.tools, this.loadHost = null === CC ? KC : async () => CC
+         }
+         supports(CC) {
+           return this.tools.has(CC)
+         }
+         async downloadScene(CC, DC) {
+           const lC = await this.loadHost();
+           await lC.downloadScene(CC, DC)
+         }
+         async setAmbientLightIntensity(CC) {
+           const DC = await this.loadHost();
+           await DC.setAmbientLightIntensity(CC)
+         }
+         async capturePhoto(CC, DC, lC) {
+           return (await this.loadHost()).capturePhoto(CC, DC, lC)
+ ... (23 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/225.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/225.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L4-L182` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L4) · [Before (L4-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L4-L182)

```diff
-   35240: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => EW,
-       c: () => PW,
-       f: () => NW
-     });
-     var mW = OW(62);
-     const EW = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(WW) {
-         var iW;
-         return null !== (iW = this.inFlight.get(WW)) && void 0 !== iW ? iW : 0
-       }
-       setInFlight(WW, iW) {
- ... (163 more removed lines; see GitHub link above)
+   38450: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L184` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L6-L7) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L184)

```diff
-       default: () => QN
+       isMoreOptionsInFooter: () => mC,
+       showOnboardingPopup: () => fC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L186-L254` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L9-L20) · [Before (L186-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L186-L254)

```diff
-     const mW = "ore sell",
-       EW = "lumber ",
-       NW = "farm ",
-       PW = ["market", "demolition", "mining", "woodcutting", "farming"],
-       LW = "tutorial ";
-     var cW = OW(62),
-       wW = OW(27),
-       tW = OW(39775),
-       ZW = OW(39890),
-       xW = OW(3368),
-       lW = OW(3361),
-       AW = OW(40719);
-     const bW = "greenvilleBackpackView";
-     class jW {
-       constructor(WW) {
-         this.iZ = WW, this.view = null, this.arrivalToken = 0, this.showToken = 0
- ... (53 more removed lines; see GitHub link above)
+     var oC = lC(81),
+       aC = lC(1312),
+       PC = lC(1607),
+       AC = lC(2439),
+       KC = lC(1700),
+       LC = lC(845),
+       vC = lC(5311),
+       bC = lC(1811),
+       cC = lC(382),
+       hC = lC(1803),
+       kC = lC(3271),
+       QC = lC(1214),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L256-L361` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L22-L29) · [Before (L256-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L256-L361)

```diff
-       sW = OW(25),
-       MW = OW(37868),
-       KW = OW(2032),
-       SW = OW(1526),
-       YW = OW(2085),
-       yW = OW(1172);
-     const TW = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAPQAAAF1CAYAAADftMc3AAAQAElEQVR4Aex9B6AkV3XlfVXd///J82dGYaRRFpJGKEwQCkgzGkVQAgQG5YDxEmxss7Yx0YE1YAzYJngNthevwQbDgvECZndtDJhkhNLMKIxGWZN+Tp1TVb29p/q/P+/Xr+pYnfv/vv3Sfffde+uduq9eVXcb1MK/7fdfe34Lh+8P3fdA13mgZYDeft/V73By+c … [truncated]
-     var JW = OW(1283);
-     const hW = (0, cW.forwardRef)((function(WW, iW) {
-       let {
-         contents: OW,
-         aZ: mW,
-         full: EW,
-         children: NW
-       } = WW;
-       const PW = [...OW].sort(((WW, iW) => {
- ... (90 more removed lines; see GitHub link above)
+       yC = lC(1237),
+       iC = lC(38452),
+       XC = lC(3468),
+       RC = lC(5021),
+       EC = lC(1228),
+       xC = lC(1581),
+       nC = lC(1431);
+     const wC = "OnboardingMorePanel";
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L365` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L33-L34) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L365)

```diff
-         view: iW
+         open: DC,
+         onToggle: lC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L369-L488` → after: `L38-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L38-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L38-L48) · [Before (L369-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L369-L488)

```diff
-       } = (0, yW.B)(), {
-         isTouchScreen: mW
-       } = (0, sW.p)(["isTouchScreen"]), [EW, NW] = (0, cW.useState)([]), PW = (0, cW.useRef)(null), LW = (0, cW.useRef)(null), wW = (0, cW.useRef)([]), tW = (0, cW.useRef)({
-         arrival: iW.arrival,
-         showToken: iW.showToken
-       }), {
-         arrival: ZW,
-         showToken: xW
-       } = iW;
-       (0, cW.useLayoutEffect)((() => {
-         var WW;
-         if (xW !== tW.current.showToken) NW([]);
-         else if (null !== ZW && ZW.token !== (null === (WW = tW.current.arrival) || void 0 === WW ? void 0 : WW.token) && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
-           const WW = {
-             id: dW++,
-             item: ZW.item,
- ... (104 more removed lines; see GitHub link above)
+       } = (0, aC.E)();
+       return (0, nC.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": DC,
+         "aria-controls": DC ? wC : void 0,
+         onClick: () => {
+           DC || (0, vC.m)("more"), lC()
+         },
+         children: [oC("homePage:onboardingMoreOptions"), (0, nC.jsx)(xC.b, {
+           name: DC ? "caret-up" : "caret-down"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L494-L1438` → after: `L58-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L58-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L58-L62) · [Before (L494-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L494-L1438)

```diff
-       let {
-         shards: iW,
-         shardsPerItem: OW
-       } = WW;
-       return (0, JW.jsx)("div", {
-         className: "GreenvilleBackpackShards",
-         children: Array.from({
-           length: OW
-         }, ((WW, OW) => (0, JW.jsx)("span", {
-           className: kW()("GreenvilleBackpackShard", {
-             Filled: OW < iW
-           })
-         }, OW)))
-       })
-     }
- 
- ... (929 more removed lines; see GitHub link above)
+       return hC.e.default.colourGroups[CC].colours.map(((CC, DC) => {
+         let {
+           rbg: lC,
+           order: oC
+         } = CC;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L1440-L1859` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L64) · [Before (L1440-L1859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L1440-L1859)

```diff
-           ...WW,
-           tracked: null !== (OW = WW.tracked) && void 0 !== OW ? OW : iW,
-           orders: WW.orders.map((WW => WW === mW ? {
-             ...WW,
-             ct: !0
-           } : WW)),
-           sellLines: WW.sellLines.map((WW => {
-             const [iW, OW, EW] = WW, NW = mW.items.find((WW => {
-               let [OW] = WW;
-               return OW === iW
-             }));
-             return void 0 === NW ? WW : [iW, Math.max(0, OW - NW[1]), EW]
-           }))
-         }
-       }(WW, iW.slot) : "track" === iW.action ? {
-         ...WW,
- ... (404 more removed lines; see GitHub link above)
+           rbg: lC,
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L1861-L6127` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L66) · [Before (L1861-L6127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L1861-L6127)

```diff
-           controller: OW
-         })]
-       })
-     }
- 
-     function Qi(WW) {
-       let {
-         view: iW,
-         controller: OW
-       } = WW;
-       const {
-         t: mW
-       } = (0, yW.B)();
-       return (0, JW.jsxs)(JW.Fragment, {
-         children: [(0, JW.jsx)(bi, {
-           className: "GreenvilleLumberTickets",
- ... (4251 more removed lines; see GitHub link above)
+           index: DC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6129-L6192` → after: `L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L68) · [Before (L6129-L6192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6129-L6192)

```diff
-       }
-       getTarget() {
-         const WW = this.view.card;
-         return "step" === (null === WW || void 0 === WW ? void 0 : WW.kind) ? WW.target : null
-       }
-       getShownHome() {
-         if (!this.view.homeMarker) return null;
-         const WW = this.nav.getHomeGate(),
-           iW = this.getTarget();
-         return null === WW || iW && Math.hypot(iW.x - WW[0], iW.z - WW[1]) < 12 ? null : WW
-       }
-       frame(WW, iW) {
-         if (this.markers.setRender(WW), !this.markers.hasMarkers()) return;
-         const OW = this.getTarget();
-         OW && this.markers.update(eN, OW.x, OW.y + 1, OW.z, iW);
-         const mW = iW && this.getShownHome();
- ... (48 more removed lines; see GitHub link above)
+       })).sort(((CC, DC) => CC.order - DC.order))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6194` → after: `L70-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L70-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L70-L71) · [Before (L6194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6194)

```diff
-     const fN = "GreenvilleHousePickerTitle";
+     const BC = SC("eyes"),
+       sC = SC("skin");
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6196` → after: `L73-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L73-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L73-L78) · [Before (L6196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6196)

```diff
-     function CN() {}
+     function ZC(CC, DC) {
+       var lC;
+       if (void 0 === DC || "default" !== (null === (lC = (0, kC.k)(CC, DC)) || void 0 === lC ? void 0 : lC.cosmeticPack)) return null;
+       const oC = (0, kC.i)(DC);
+       return oC && [oC[0], Number(oC[1])]
+     }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6198-L6220` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L80-L81) · [Before (L6198-L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6198-L6220)

```diff
-     function XN(WW) {
-       let {
-         controller: iW
-       } = WW;
-       (0, SW.g)(dN, null);
-       const OW = iW.getView().picker;
-       return (0, JW.jsx)(ti.b, {
-         show: null !== OW,
-         forcePointerUnlock: null !== OW,
-         close: CN,
-         globallyUniqueKey: "greenvilleHousePicker",
-         escDoesExit: !1,
-         closeOnPressBackground: !1,
-         padBackCloses: !1,
-         doGameplayStartStopOnShow: !0,
-         cameraKeeper: !0,
- ... (7 more removed lines; see GitHub link above)
+     function UC(CC, DC, lC) {
+       return `${CC}_${DC}_${lC}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6225-L6226` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L86-L89) · [Before (L6225-L6226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6225-L6226)

```diff
-         picker: iW,
-         controller: OW
+         label: DC,
+         colours: lC,
+         picked: oC,
+         onPick: PC
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6230-L6239` → after: `L93-L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L93-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L93-L98) · [Before (L6230-L6239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6230-L6239)

```diff
-       } = (0, yW.B)();
-       return (0, JW.jsxs)("section", {
-         className: "GreenvilleHousePicker",
-         role: "dialog",
-         "aria-modal": "true",
-         "aria-labelledby": fN,
-         children: [(0, JW.jsx)("h2", {
-           id: fN,
-           className: "GreenvilleHousePickerTitle",
-           children: mW("greenvilleGame:tutPickerTitle")
+       } = (0, aC.E)();
+       return (0, nC.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, nC.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: DC
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6241-L6242` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L100-L103) · [Before (L6241-L6242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6241-L6242)

```diff
-           className: "GreenvilleHousePickerHouses",
-           children: iW.houses.map((WW => {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": DC,
+           children: lC.map(((CC, DC) => {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6244-L6246` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L105-L106) · [Before (L6244-L6246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6244-L6246)

```diff
-               schemName: EW,
-               icon: NW,
-               titleKey: PW
+               rbg: lC,
+               index: aC
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6248-L6249` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L108) · [Before (L6248-L6249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6248-L6249)

```diff
-             const LW = EW === iW.selected;
-             return (0, JW.jsxs)("button", {
+             return (0, nC.jsx)("button", {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6251-L6252` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L110-L111) · [Before (L6251-L6252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6251-L6252)

```diff
-               className: kW()("GreenvilleHousePickerHouse", {
-                 Selected: LW
+               className: rC()("OnboardingSwatch", {
+                 OnboardingSwatchSelected: aC === oC
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6254-L6258` → after: `L113-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L113-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L113-L114) · [Before (L6254-L6258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6254-L6258)

```diff
-               "aria-pressed": LW,
-               disabled: iW.movingIn,
-               "data-pad-default-focus": LW || void 0,
-               onClick: () => {
-                 OW.Kl(EW)
+               style: {
+                 backgroundColor: `rgb(${lC.join(",")})`
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6260-L6267` → after: `L116-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L116-L123) · [Before (L6260-L6267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6260-L6267)

```diff
-               children: [(0, JW.jsx)("img", {
-                 src: `/textures/games/greenville/${NW}`,
-                 alt: "",
-                 draggable: !1
-               }), (0, JW.jsx)("span", {
-                 className: "GreenvilleHousePickerHouseName",
-                 children: mW(`greenvilleGame:${PW}`)
-               })]
+               role: "radio",
+               "aria-checked": aC === oC,
+               "aria-label": AC("homePage:onboardingColour", {
+                 number: DC + 1
+               }),
+               onClick: () => {
+                 PC(aC)
+               }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6289-L6290` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L132-L134) · [Before (L6289-L6290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6289-L6290)

```diff
-         controller: iW,
-         hud: OW
+         moreOptions: DC,
+         onToggleMoreOptions: lC,
+         moreOptionsBelowPresets: PC
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6292-L6293` → after: `L136-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L136-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L136-L186) · [Before (L6292-L6293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6292-L6293)

```diff
-       (0, SW.g)(dN, null);
-       const mW = iW.getView().card;
+       const {
+         t: AC
+       } = (0, aC.E)(), {
+         userContext: KC,
+         isUserContextUpdating: LC
+       } = (0, EC.b)(), [, bC] = (0, oC.useReducer)((CC => CC + 1), 0), hC = (0, oC.useRef)({}), kC = (0, oC.useRef)(null), QC = (0, oC.useRef)({}), xC = (0, RC.c)(), SC = {
+         ...KC.getPlayerCosmetics(),
+         ...kC.current
+       }, dC = (0, oC.useRef)(null);
+       (0, oC.useEffect)((() => {
+         var CC;
+         DC && (null === (CC = dC.current) || void 0 === CC || CC.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [DC]);
+       const MC = (CC, DC) => {
+ ... (35 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6295-L6301` → after: `L188-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L188-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L188-L268) · [Before (L6295-L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6295-L6301)

```diff
-         children: ["step" === (null === mW || void 0 === mW ? void 0 : mW.kind) && (0, JW.jsx)(IN, {
-           card: mW,
-           controller: iW,
-           hud: OW
-         }), "jobs" === (null === mW || void 0 === mW ? void 0 : mW.kind) && (0, JW.jsx)(aN, {
-           card: mW,
-           controller: iW
+         children: [(0, nC.jsx)("div", {
+           className: "OnboardingPresets",
+           children: jC.map(((CC, DC) => {
+             let [lC, {
+               cosmetics: oC
+             }] = CC;
+             const aC = function(CC, DC) {
+               return Object.entries(DC).every((DC => {
+                 let [lC, oC] = DC;
+                 return "skin" === lC || ("eyes" === lC ? (null === (aC = ZC("eyes", CC.eyes)) || void 0 === aC ? void 0 : aC[0]) === (null === (PC = ZC("eyes", oC)) || void 0 === PC ? void 0 : PC[0]) : CC[lC] === oC);
+                 var aC, PC
+               }))
+             }(SC, oC);
+             return (0, nC.jsx)("button", {
+               type: "button",
+               className: rC()("OnboardingPreset", {
+ ... (65 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6308-L6310` → after: `L278-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L278-L281) · [Before (L6308-L6310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6308-L6310)

```diff
-         card: iW,
-         controller: OW,
-         hud: mW
+         disabled: DC,
+         loading: lC,
+         onPress: oC,
+         withIcon: PC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6314-L6361` → after: `L285-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L285-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L285-L293) · [Before (L6314-L6361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6314-L6361)

```diff
-       } = (0, yW.B)(), {
-         isTouchScreen: NW
-       } = (0, sW.p)(["isTouchScreen"]);
-       (0, SW.g)(aO, null);
-       const PW = mW.getPlace(),
-         LW = "hudJob" === (null === PW || void 0 === PW ? void 0 : PW.kind) && "quarry" === PW.place,
-         cW = EW(`greenvilleGame:${iW.lineKey}${iW.byDevice&&NW?"Touch":""}`, {
-           count: (0, pW.g)(iW.count),
-           goal: (0, pW.g)(iW.goal),
-           target: iW.target && EW(iW.target.labelKey)
-         }),
-         wW = iW.goal > 0,
-         tW = "go" === iW.action && (0, JW.jsxs)(Pi.n, {
-           className: "GreenvilleTutorialCardGo",
-           touchPressOn: "pointerup",
-           onClick: OW.go,
- ... (32 more removed lines; see GitHub link above)
+       } = (0, aC.E)();
+       return (0, nC.jsxs)(KC.f, {
+         className: "OnboardingSignInButton",
+         disabled: DC,
+         loading: lC,
+         onClick: oC,
+         children: [PC && (0, nC.jsx)(xC.b, {
+           name: "user"
+         }), AC("appPrompts:signInAction")]
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6372-L6406` → after: `L300-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L300-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L300-L316) · [Before (L6372-L6406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6372-L6406)

```diff
-       } = (0, yW.B)();
-       return (0, JW.jsxs)(zN, {
-         heading: (0, JW.jsx)("span", {
-           className: "GreenvilleTutorialCardLine",
-           children: mW("greenvilleGame:tutJobsTitle")
-         }),
-         children: [(0, JW.jsx)("ul", {
-           className: "GreenvilleTutorialCardJobs",
-           children: iW.places.map((WW => (0, JW.jsxs)("li", {
-             className: "GreenvilleTutorialCardJob",
-             children: [(0, JW.jsx)("span", {
-               className: "GreenvilleTutorialCardJobIcon",
-               "aria-hidden": "true",
-               children: (0, JW.jsx)(KW.b, {
-                 itemName: lm[RN[WW]],
-                 amount: 0
- ... (19 more removed lines; see GitHub link above)
+       } = (0, aC.E)();
+       return (0, nC.jsxs)("div", {
+         className: "OnboardingSignIn",
+         children: [(0, nC.jsx)(xC.b, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, nC.jsxs)("div", {
+           className: "OnboardingSignInText",
+           children: [(0, nC.jsx)("span", {
+             children: DC("appPrompts:signInTitle")
+           }), (0, nC.jsx)("span", {
+             className: "OnboardingSignInOptional",
+             children: DC("appPrompts:optional")
+           })]
+         }), (0, nC.jsx)(qC, {
+           ...CC,
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6418-L6423` → after: `L329-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L329-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L329-L357) · [Before (L6418-L6423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6418-L6423)

```diff
-       } = (0, yW.B)();
-       return (0, JW.jsx)(Pi.h, {
-         className: "GreenvilleTutorialCardSkip",
-         touchPressOn: "pointerup",
-         onClick: () => {
-           OW.skip(iW)
+       } = (0, aC.E)(), {
+         userContext: lC,
+         isUserContextUpdating: PC
+       } = (0, EC.b)(), AC = PC ? null : lC.getPlayerName(), LC = (0, oC.useRef)(null), [bC, cC] = (0, oC.useState)((() => null === AC ? (0, FC.f)() : null)), [hC, kC] = (0, oC.useState)(null), [QC, rC] = (0, oC.useState)(!1), yC = (0, oC.useRef)("pb"), iC = (0, RC.c)(), XC = (0,  … [truncated]
+         LC.current && (LC.current.value = CC), cC(CC)
+       }, sC = (0, oC.useRef)(!1);
+       (0, oC.useEffect)((() => {
+         var CC, DC;
+         !QC && sC.current && (sC.current = !1, null === (CC = LC.current) || void 0 === CC || CC.focus(), null === (DC = LC.current) || void 0 === DC || DC.select())
+       }), [QC]);
+       const ZC = (0, oC.useRef)(null);
+       (0, oC.useEffect)((() => {
+         var CC;
+         null !== hC && (null === (CC = ZC.current) || void 0 === CC || CC.scrollIntoView({
+           block: "nearest"
+         }))
+ ... (13 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6425-L6426` → after: `L359-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L359-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L359-L479) · [Before (L6425-L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6425-L6426)

```diff
-         children: mW("guide" === iW ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
-       })
+         dC = (CC, DC) => {
+           var lC, oC;
+           if (uC.current === CC) return yC.current = null !== (lC = null === (oC = SC.current) || void 0 === oC ? void 0 : oC.outcome) && void 0 !== lC ? lC : "pb", void TC();
+           uC.current = CC, kC(DC)
+         },
+         MC = CC => "refused" === CC.outcome ? CC.message : DC((0, OC.d)(CC.failure)),
+         IC = CC => !(CC.length >= FC.k) && (kC({
+           kind: "error",
+           message: DC("homePage:changeNameMinLengthError", {
+             length: FC.k
+           })
+         }), !0),
+         eC = CC => {
+           var oC, aC, PC;
+           CC.toLowerCase() !== (null === (oC = null !== (aC = null === (PC = SC.current) || void 0 === PC ? void 0 : PC.name) && void 0 !== aC ? aC : AC) || void 0 === oC ? void 0 : oC.toLowerCase()) ? IC(CC) || UC((0, OC.c)(lC, CC), (lC => {
+             "taken" !== lC.outcome ? "refused" !== lC.outcome && "failed" !== lC.outcome ? lC.name !== CC ? (yC.current = "suffixed", SC.current = {
+ ... (105 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6430-L6440` → after: `L483-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L483-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L483-L499) · [Before (L6430-L6440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6430-L6440)

```diff
-       let {
-         heading: iW,
-         compactAction: OW,
-         children: mW
-       } = WW;
-       const EW = (0, qN.e)(),
-         [NW, PW] = (0, cW.useState)(!1),
-         LW = EW && !NW;
-       return (0, JW.jsxs)("div", {
-         className: kW()("GreenvilleTrackerCard GreenvilleTutorialCard", {
-           Compact: LW
+       return CC < 500
+     }
+ 
+     function fC() {
+       const CC = {
+           finished: !1,
+           signIn: !1
+         },
+         DC = {
+           press: null
+         };
+       return PC.NotificationProvider.showCustomPopup({
+         body: lC => (0, nC.jsx)(GC, {
+           onFinish: DC => {
+             CC.finished || ((0, vC.j)(), DC && (0, vC.A)(), CC.finished = !0, CC.signIn = DC, lC())
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6442-L6457` → after: `L501-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L501-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L501-L510) · [Before (L6442-L6457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6442-L6457)

```diff
-         children: [(0, JW.jsxs)("div", {
-           className: "GreenvilleTutorialCardHead",
-           children: [EW && (0, JW.jsxs)("button", {
-             type: "button",
-             className: "GreenvilleTutorialCardToggle",
-             "aria-expanded": NW,
-             ...(0, WN.d)((() => {
-               PW(!NW)
-             }), "pointerup"),
-             children: [iW, (0, JW.jsx)("span", {
-               className: "GreenvilleTutorialCardChevron",
-               "aria-hidden": "true",
-               children: NW ? "\u25b4" : "\u25be"
-             })]
-           }), !EW && iW, LW && OW]
-         }), !LW && mW]
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         dismiss: () => {
+           var CC;
+           null === (CC = DC.press) || void 0 === CC || CC.call(DC)
+         },
+         onClose: () => {
+           CC.finished || (0, vC.g)(), CC.signIn && (0, AC.c)()
+         }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6463` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L516-L517) · [Before (L6463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6463)

```diff
-         controller: iW
+         onFinish: DC,
+         doneRef: lC
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6470-L6490` → after: `L521-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L521-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L521-L602) · [Before (L6470-L6490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6470-L6490)

```diff
-       } = (0, yW.B)(), EW = iW.getTarget(), NW = iW.getShownHome();
-       return null === EW && null === NW ? null : (0, JW.jsxs)("div", {
-         className: "GreenvilleMarketWaypoints",
-         children: [null !== EW && (0, JW.jsx)(Rm, {
-           bind: iW.markers.bindMarker(eN),
-           house: !0,
-           label: mW(EW.labelKey),
-           extra: OW && (0, JW.jsx)(Ni.c, {
-             name: "hand-back-point-up",
-             className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
-           }),
-           children: (0, JW.jsx)(Ni.c, {
-             name: "flag"
-           })
-         }), null !== NW && (0, JW.jsx)(Rm, {
-           bind: iW.markers.bindMarker(vN),
- ... (5 more removed lines; see GitHub link above)
+       } = (0, aC.E)(), [AC, bC] = (0, oC.useState)(!1), cC = (0, oC.useRef)(!1), hC = WC((() => {
+         DC(cC.current)
+       })), kC = CC => {
+         cC.current = CC, bC(CC), hC.submit()
+       };
+       (0, oC.useEffect)((() => {
+         !hC.busy && AC && bC(!1)
+       }), [hC.busy, AC]);
+       const QC = hC.busy ? AC ? "signIn" : "done" : null,
+         rC = CC => ({
+           loading: QC === CC,
+           disabled: !hC.ready || null !== QC && QC !== CC
+         }),
+         yC = hC.ready && !hC.busy ? () => {
+           kC(!1)
+         } : null,
+ ... (66 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6494-L6509` → after: `L606-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L606-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L606-L636) · [Before (L6494-L6509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6494-L6509)

```diff
-     const QN = function(WW, iW, OW, EW) {
-       let NW, {
-         localPlayerId: PW
-       } = EW;
-       const LW = new jW((WW => {
-           wW.l.iZ(bW, WW)
-         })),
-         UW = new Sm((WW => {
-           wW.l.iZ(Km, WW)
-         })),
-         kW = {
-           onGain: () => {
-             NW.playSound(PW, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
-           },
-           onCoinLanded: (WW, iW) => {
-             NW.playSound(PW, "pickUp", .3, 1 + .5 * WW / Math.max(1, iW - 1))
+   },
+   38452: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => AC
+     });
+     var oC = lC(2215),
+       aC = lC(1750);
+     const PC = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(CC, DC) {
+         CC !== this.userContext && this.sendHeld(), this.userContext = CC;
+         for (const [oC, aC] of DC) this.pending.set(oC, aC);
+         if (null !== this.timer) return;
+         const lC = this.lastSentAt + 1100 - Date.now();
+ ... (15 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6580-L6666` → after: `L639-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L639-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L639-L641) · [Before (L6580-L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6580-L6666)

```diff
-       sW.push(SW, YW, yW, oW, dW, vW, HW);
-       let gW = null,
-         DW = null,
-         VW = null;
-       return {
-         onCreate: WW => {
-           NW = WW, hW.start(WW), nW = new am(TW), uW = new pN(new AW.d(Im, "greenvilleGame:marketDistance"), (WW => {
-             wW.l.iZ(dN, WW)
-           }), (iW => {
-             WW.sendCommand(iW)
-           }), KW, UW.celebrate, hW), gW = (0, lW.O)((0, cW.createElement)(cW.Fragment, null, (0, cW.createElement)(eW, {
-             controller: LW
-           }), (0, cW.createElement)(Jm, {
-             controller: UW
-           }), (0, cW.createElement)(Bm, {
-             market: TW,
- ... (71 more removed lines; see GitHub link above)
+         this.pending.clear(), this.lastSentAt = Date.now(), aC.e.updateCosmetics(CC, DC).catch((CC => {
+           console.error("Failed to update cosmetics", CC)
+         }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6670` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L655) · [Before (L6670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6670)

```diff
-   40751: (WW, iW, OW) => {
+   35702: (CC, DC, lC) => {
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6673` → after: `L659-L660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L659-L660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L659-L660) · [Before (L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6673)

```diff
-       e: () => PW
+       e: () => rC,
+       g: () => QC
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6675` → after: `L662-L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L662-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L662-L666) · [Before (L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6675)

```diff
-     var mW = OW(5725);
+     var oC = lC(191),
+       aC = lC(1404),
+       PC = lC(1321),
+       AC = lC(1237),
+       KC = lC(2002);
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6677-L6694` → after: `L668-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L668-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L668-L698) · [Before (L6677-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6677-L6694)

```diff
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       NW = [150, 150, 150],
-       PW = -2147483648;
-     class LW {
-       constructor(WW) {
-         this.averages = WW, this.byId = new Map
-       }
-       get(WW) {
-         var iW, OW, PW, LW, cW;
-         const wW = this.byId.get(WW);
-         if (void 0 !== wW) return wW;
-         const tW = null !== (iW = null === (OW = mW.j[WW]) || void 0 === OW ? void 0 : OW.name) && void 0 !== iW ? iW : "",
-           ZW = tW.split("|")[0],
-           xW = null !== (PW = this.averages[tW]) && void 0 !== PW ? PW : this.averages[ZW],
- ... (2 more removed lines; see GitHub link above)
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
+ 
+     function vC(CC) {
+       return LC[CC]
+     }
+ 
+     function bC(CC) {
+       return (0, KC.d)(CC) ? "outdated" : CC instanceof oC.e ? 429 === CC.httpCode ? "busy" : "server" : "offline"
+     }
+ 
+     function cC(CC, DC, lC) {
+       return (0, AC.postJsonWithMetricsCookiesAndJsonResponse)(`${PC.clientSideServerUrls.indexUrl}${DC}`, lC, {
+ ... (15 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6696-L6699` → after: `L700-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L700-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L700-L733) · [Before (L6696-L6699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6696-L6699)

```diff
-       getDrawnIds() {
-         const WW = new Uint8Array(65536);
-         for (let iW = 1; iW < 65536; iW++) void 0 !== mW.j[iW] && null !== this.get(iW) && (WW[iW] = 1);
-         return WW
+     }
+     async function QC(CC) {
+       const DC = await cC(CC, "/index/name/random", {});
+       return hC(DC) ? DC : "err" in DC ? kC(DC.err) : (CC.setPlayerName(DC.name), {
+         outcome: "changed",
+         name: DC.name
+       })
+     }
+     async function rC(CC, DC) {
+       const lC = await cC(CC, "/index/name/update", {
+         name: DC
+       });
+       return hC(lC) ? lC : "err" in lC ? kC(lC.err) : lC.nameExists ? {
+         outcome: "taken"
+       } : (CC.setPlayerName(DC), {
+         outcome: "changed",
+ ... (18 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/225.js` (Changed code · before: `L6701-L6707` → after: `L735-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926ceeR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1a0d31e31dc4e4d92deb09b7950d2354c77a7e21cbaa714b29b564dd9c926cee) · [After (L735-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/225.js#L735-L736) · [Before (L6701-L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/225.js#L6701-L6707)

```diff
-       drawPixel(WW, iW, OW, mW, EW, NW) {
-         const LW = function(WW, iW, OW) {
-             const mW = WW - iW + (WW - OW);
-             return Math.max(.65, Math.min(1.2, .97 + .055 * mW))
-           }(mW, EW === PW ? mW : EW, NW === PW ? mW : NW),
-           cW = this.get(OW);
-         WW[iW] = cW[0] * LW, WW[iW + 1] = cW[1] * LW, WW[iW + 2] = cW[2] * LW, WW[iW + 3] = 255
+       return {
+         outcome: "taken"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/226.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/226.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843)

#### 1. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L4-L169` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/226.js#L4) · [Before (L4-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/226.js#L4-L169)

```diff
-   37317: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       capturePreviewPicture: () => UW,
-       holdPreviewsLow: () => PW.d,
-       openLiveFigure: () => jW,
-       rasterNametag: () => KW
-     });
-     var mW = OW(1230),
-       EW = OW(3540),
-       NW = OW(35264),
-       PW = OW(37325),
-       LW = OW(37327),
-       cW = OW(37336),
-       wW = OW(37432),
-       tW = OW(4681);
-     const ZW = 480,
- ... (150 more removed lines; see GitHub link above)
+   35750: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L173` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/226.js#L9-L16) · [Before (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/226.js#L173)

```diff
-       f: () => ZW
+       f: () => UD,
+       i: () => MD,
+       k: () => rD,
+       m: () => iD,
+       q: () => XD,
+       t: () => xD,
+       v: () => dD,
+       w: () => ED
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L175-L330` → after: `L18-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L18-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/226.js#L18-L33) · [Before (L175-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/226.js#L175-L330)

```diff
-     var mW = OW(1659);
- 
-     function EW(WW) {
-       var iW;
-       return {
-         ...LW.store,
-         yaw: LW.store.yaw + (null !== (iW = mW.e[WW].previewYaw) && void 0 !== iW ? iW : 0)
-       }
-     }
-     const NW = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       PW = {
- ... (140 more removed lines; see GitHub link above)
+     var oC = lC(299),
+       aC = lC(22),
+       PC = lC(125),
+       AC = lC(1885),
+       KC = lC(5474),
+       LC = lC(4159),
+       vC = lC(4163),
+       bC = lC(46);
+     const {
+       windows: cC,
+       target: hC,
+       stepDown: kC,
+       stepUp: QC,
+       noGain: rC,
+       probe: yC
+     } = vC.c, iC = 1e3 / 60 * 1.08, XC = 1e3 / 55, RC = 1e3 / 45, EC = 1e3 / 30 * .92, xC = 1e3 / 30 * 1.08;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L333-L348` → after: `L36-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L36-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/226.js#L36-L618) · [Before (L333-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/226.js#L333-L348)

```diff
-         this.sharesCharacter = !0, this.mobScene = new EW((() => Promise.all([OW.e(85), OW.e(264), OW.e(263), OW.e(289), OW.e(113), OW.e(290), OW.e(89), OW.e(86), OW.e(287), OW.e(87), OW.e(88), OW.e(297), OW.e(291), OW.e(296), OW.e(294), OW.e(286), OW.e(311), OW.e(260), OW.e(278) … [truncated]
-       }
-       openMob(WW) {
-         return this.mobScene.run((iW => iW.openMobPreview(WW)))
-       }
-       openPet(WW) {
-         return this.mobScene.run((iW => iW.openPetPreview(WW)))
-       }
-       openMobLineup(WW) {
-         return this.mobScene.run((iW => iW.openMobLineupPreview(WW)))
-       }
-       openCharacter(WW, iW) {
-         return this.characterScene.run((OW => OW.openCharacterPreview(WW, iW)))
-       }
-     }
-     mW.f.setDefaultHost((() => new NW))
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
+       }
+       frame(CC, DC) {
+         const lC = CC - this.lastMs;
+         this.lastMs = CC;
+         const oC = function(CC) {
+           if (CC <= 0 || CC > 100) return -1;
+           if (CC <= iC) return 0;
+           if (CC >= XC && CC <= RC) return 1;
+           return CC >= EC && CC <= xC ? 2 : -1
+         }(lC);
+         0 === oC && 2 === this.runBand && DC && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), oC !== this.runBand && (this.runBand = oC, this.runLength = 0), oC < 0 || ++this.runLength < 3 || (0 === … [truncated]
+       }
+       hz() {
+         return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
+       }
+ ... (567 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L350` → after: `L620-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L620-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/226.js#L620-L626) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/226.js#L350)

```diff
-   37343: (WW, iW, OW) => {
+   35752: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => PC
+     });
+     var oC = lC(125),
+       aC = lC(152);
+ 
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/226.js` (Changed code · before: `L352-L464` → after: `L628-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e05bec4dad8fa9998c31fc56f37779837fe6410aa68d22f38ec031c4c9aa0843) · [After (L628-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/226.js#L628-L650) · [Before (L352-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/226.js#L352-L464)

```diff
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(WW, iW).getContext("2d", OW);
-       const mW = document.createElement("canvas");
-       return mW.width = WW, mW.height = iW, mW.getContext("2d", OW)
-     }
- 
-     function EW(WW, iW) {
-       return WW.getContext("2d", iW)
-     }
-     OW.d(iW, {
-       c: () => EW,
-       g: () => mW
-     })
-   },
-   37327: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => NW
- ... (97 more removed lines; see GitHub link above)
+       if ("webgpu" === CC) return lC ? ((0, oC.seedGpuVendor)(lC), {
+         vendor: lC,
+         renderer: ""
+       }) : null;
+       try {
+         const lC = function(CC, DC) {
+           if ("transferControlToOffscreen" in DC) return "webgl" === CC ? DC.getContext("webgl2") : DC.getContext("webgl");
+           return DC.getContext("webgl2")
+         }(CC, DC);
+         "webgl" === CC && lC && (0, aC.D)(lC);
+         const PC = null === lC || void 0 === lC ? void 0 : lC.getExtension("WEBGL_debug_renderer_info");
+         if (lC && PC) {
+           const CC = String(lC.getParameter(PC.UNMASKED_VENDOR_WEBGL)),
+             DC = String(lC.getParameter(PC.UNMASKED_RENDERER_WEBGL));
+           return (0, oC.seedGpuVendor)(CC), (0, aC.H)(CC, DC), {
+             vendor: CC,
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/227.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/227.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L4)

```diff
-   37547: (WW, iW, OW) => {
+   35846: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L6` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L6-L29) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L6)

```diff
-       GiftOpening: () => Ni
+       MAX_BLOCK_ID: () => oC,
+       armourReductionOf: () => OC,
+       clipSizeOf: () => JC,
+       creativeAltNames: () => AD,
+       creativeCategoryOf: () => NC,
+       creativeItemCategories: () => KC,
+       creativeItemCategoryIcons: () => LC,
+       creativeItemIds: () => YC,
+       descriptionOf: () => qC,
+       displayNameOf: () => eC,
+       dropsNothing: () => WC,
+       enchantmentPerksOf: () => gC,
+       gunTypeOf: () => HC,
+       harvestsNullLevelOf: () => mC,
+       isDevOnlyItem: () => lD,
+       itemIsDisabled: () => aD,
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L8-L27` → after: `L31-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L31-L51) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L8-L27)

```diff
-     var mW = OW(62),
-       EW = OW(1089),
-       NW = OW.n(EW),
-       PW = OW(1172),
-       LW = OW(25),
-       cW = OW(1556),
-       wW = OW(35264),
-       tW = OW(5238),
-       ZW = OW(1532),
-       xW = OW(1391),
-       lW = OW(3291),
-       AW = OW(3627),
-       bW = OW(3247),
-       jW = OW(1107),
-       UW = OW(4311),
-       kW = OW(1283);
- ... (4 more removed lines; see GitHub link above)
+     const oC = 8574,
+       aC = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/c_&Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L9$M8X7 … [truncated]
+       PC = "S-$SW$$R&$SH2$)$'$)$4$)$X*$I6$-$%$%$cD1$WE1$%%%$]5$b7$RI4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Oa0$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$TW3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       AC = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       KC = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       LC = {
+         building: "Stone Bricks",
+         colours: "Magenta Wool",
+         nature: "Grass Block",
+         decoration: "Lantern",
+         utility: "Workbench",
+         tools: "Iron Pickaxe",
+         combat: "Iron Sword",
+         food: "Apple",
+         mobs: "Pig Spawn Orb",
+         materials: "Iron Bar",
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L30-L93` → after: `L54-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L54-L58) · [Before (L30-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L30-L93)

```diff
-       let {
-         wrap: iW,
-         className: OW,
-         rootRef: mW,
-         bodyRef: EW,
-         lidRef: PW,
-         seamRef: LW
-       } = WW;
-       const cW = sW[iW];
-       return (0, kW.jsxs)("div", {
-         className: NW()("GiftBox", `GiftBoxWrap_${iW}`, OW),
-         ref: mW,
-         children: [(0, kW.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, kW.jsxs)("div", {
-           className: "GiftBoxBody",
- ... (48 more removed lines; see GitHub link above)
+       let DC = null;
+       return lC => {
+         var oC;
+         return DC ??= (0, bC.z)(CC, 10114), null !== (oC = DC[lC]) && void 0 !== oC ? oC : 0
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L99-L107` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L61-L68) · [Before (L99-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L99-L107)

```diff
-     function yW(WW, iW) {
-       const [OW] = iW.cosmeticPacks;
-       return void 0 !== OW ? (0, YW.g)(OW) : iW.superDays > 0 ? WW("paymentHistory:superRankDays", {
-         count: iW.superDays
-       }) : iW.hyperDays > 0 ? WW("paymentHistory:hyperRankDays", {
-         count: iW.hyperDays
-       }) : WW("paymentHistory:premiumCurrency", {
-         count: iW.premiumCurrency
-       })
+     function kC(CC, DC, lC) {
+       const oC = hC(CC);
+       let aC = null,
+         PC = [];
+       return CC => {
+         const AC = oC(CC);
+         if (0 !== AC) return null === aC && (aC = DC.split(bC.r), PC = new Array(aC.length)), PC[AC - 1] ??= lC(aC[AC - 1])
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L111-L124` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L72) · [Before (L111-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L111-L124)

```diff
-       var iW, OW;
-       const {
-         t: mW
-       } = (0, PW.B)(), EW = SW.g.find((iW => iW.id === WW.message));
-       return {
-         message: void 0 === EW ? null : mW(EW.key, {
-           name: WW.recipientName,
-           level: null !== (iW = WW.senderLevel) && void 0 !== iW ? iW : 1,
-           tier: null !== (OW = WW.tierLabel) && void 0 !== OW ? OW : ""
-         }),
-         level: null === WW.senderLevel || "levelFlex" === (null === EW || void 0 === EW ? void 0 : EW.kind) ? null : mW("giftOpening:gifterLevel", {
-           level: WW.senderLevel
-         })
-       }
+       return CC
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L128-L152` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L76) · [Before (L128-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L128-L152)

```diff
-       let {
-         gift: iW,
-         shown: OW
-       } = WW;
-       const {
-         t: mW
-       } = (0, PW.B)(), {
-         message: EW,
-         level: LW
-       } = TW(iW);
-       return (0, kW.jsxs)("div", {
-         className: NW()("GiftOpeningCard", {
-           GiftOpeningCardShown: OW
-         }),
-         children: [(0, kW.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
- ... (9 more removed lines; see GitHub link above)
+       return CC === bC.h ? null : (0, bC.B)(CC)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L156-L171` → after: `L104-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L104-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L104-L108) · [Before (L156-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L156-L171)

```diff
-       let {
-         gift: iW
-       } = WW;
-       const {
-         message: OW,
-         level: mW
-       } = TW(iW);
-       return (0, kW.jsxs)(kW.Fragment, {
-         children: [null !== OW && (0, kW.jsx)("div", {
-           className: "GiftOpeningIntroMessage SmallTextLight",
-           children: `"${OW}"`
-         }), null !== mW && (0, kW.jsx)("div", {
-           className: "GiftOpeningIntroLevel SmallTextBold",
-           children: mW
-         })]
-       })
+       const DC = yC(CC);
+       return null !== DC ? DC : xC(XC, CC, (() => {
+         const DC = (0, vC.g)(CC);
+         return void 0 === DC ? void 0 : (0, bC.J)(DC)
+       }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L175-L214` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L112-L116) · [Before (L175-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L175-L214)

```diff
-       let {
-         gift: iW,
-         preview: OW,
-         analyticsValue: mW,
-         onReplay: EW,
-         onClose: NW
-       } = WW;
-       const {
-         t: wW
-       } = (0, PW.B)(), {
-         gameState: tW
-       } = (0, LW.p)(["gameState"]), lW = !OW && iW.items.cosmeticPacks.length > 0 && !(0, LW.e)(tW);
-       return (0, kW.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [OW && (0, kW.jsxs)(ZW.f, {
-           className: "GiftOpeningButton",
- ... (24 more removed lines; see GitHub link above)
+       const DC = iC(CC);
+       return null !== DC ? DC : xC(RC, CC, (() => {
+         var DC;
+         return null !== (DC = (0, bC.F)(eC(CC))) && void 0 !== DC ? DC : void 0
+       }))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L234-L235` → after: `L119-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L119-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L119-L120) · [Before (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L234-L235)

```diff
-     function eW(WW, iW) {
-       return "sting" === WW ? uW[iW] : oW[WW]
+     function tC(CC) {
+       return nC(CC)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L238-L566` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L123-L124) · [Before (L238-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L238-L566)

```diff
-     function vW(WW, iW) {
-       let OW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         nW.c.play(eW(WW, iW), dW[WW]).rate(Math.pow(2, 2 * OW / 12))
-       } catch (mW) {
-         console.warn("[gift-opening] a sound failed to play", mW)
-       }
-     }
-     const gW = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class DW {
-       constructor(WW, iW) {
-         this.parts = WW, this.options = iW, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(WW) {
-         this.phase = WW, this.options.onPhase(WW)
-       }
- ... (313 more removed lines; see GitHub link above)
+     function FC(CC) {
+       return wC(CC)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L615-L619` → after: `L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L128) · [Before (L615-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L615-L619)

```diff
-       const iW = pW[WW];
-       return {
-         ...iW,
-         burstAt: iW.chargeMs + iW.hitStopMs
-       }
+       return uC(CC)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L627-L634` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L131-L132) · [Before (L627-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L627-L634)

```diff
-     function XW(WW, iW, OW) {
-       const mW = document.createElement("canvas"),
-         EW = Math.ceil(WW * iW);
-       mW.width = EW, mW.height = EW;
-       const NW = mW.getContext("2d");
-       return NW && OW(NW, EW), {
-         image: mW
-       }
+     function OC(CC) {
+       return jC(CC)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L637-L640` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L135-L136) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L637-L640)

```diff
-     function BW(WW, iW) {
-       return XW(16, iW, ((iW, OW) => {
-         iW.fillStyle = WW, iW.fillRect(.3 * OW, 0, .4 * OW, OW)
-       }))
+     function VC(CC) {
+       return SC(CC)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L643-L646` → after: `L139-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L139-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L139-L140) · [Before (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L643-L646)

```diff
-     function qW(WW, iW, OW) {
-       return XW(14, OW, ((OW, mW) => {
-         OW.fillStyle = iW, OW.fillRect(0, 0, mW, mW), OW.fillStyle = WW, OW.fillRect(0, 0, mW, .35 * mW)
-       }))
+     function HC(CC) {
+       return BC(CC)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L649-L652` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L143-L144) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L649-L652)

```diff
-     function RW(WW, iW) {
-       return XW(18, iW, ((iW, OW) => {
-         iW.fillStyle = WW, iW.beginPath(), iW.moveTo(OW / 2, 0), iW.lineTo(.85 * OW, .55 * OW), iW.lineTo(OW / 2, OW), iW.lineTo(.2 * OW, .45 * OW), iW.closePath(), iW.fill(), iW.fillStyle = "rgba(255,255,255,0.55)", iW.beginPath(), iW.moveTo(OW / 2, 0), iW.lineTo(.6 * OW, .5 * O … [truncated]
-       }))
+     function WC(CC) {
+       return 0 !== ZC(CC)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L655-L665` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L147-L148) · [Before (L655-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L655-L665)

```diff
-     function GW(WW, iW) {
-       return XW(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, iW, ((iW, OW) => {
-         const mW = OW / 2;
-         iW.fillStyle = WW, iW.beginPath();
-         for (let WW = 0; WW < 10; WW++) {
-           const OW = WW % 2 === 0 ? mW : .45 * mW,
-             EW = -Math.PI / 2 + WW * Math.PI / 5;
-           iW.lineTo(mW + Math.cos(EW) * OW, mW + Math.sin(EW) * OW)
-         }
-         iW.closePath(), iW.fill()
-       }))
+     function mC(CC) {
+       return UC(CC)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L668-L672` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L151-L152) · [Before (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L668-L672)

```diff
-     function IW(WW, iW) {
-       return XW(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, iW, ((iW, OW) => {
-         const mW = iW.createRadialGradient(OW / 2, OW / 2, 0, OW / 2, OW / 2, OW / 2);
-         mW.addColorStop(0, "rgba(255,255,255,1)"), mW.addColorStop(.25, WW), mW.addColorStop(1, "rgba(0,0,0,0)"), iW.fillStyle = mW, iW.fillRect(0, 0, OW, OW)
-       }))
+     function fC(CC) {
+       return 0 !== sC(CC)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L747-L748` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L156-L159) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L747-L748)

```diff
-       let [iW, OW] = WW;
-       return iW + Math.random() * (OW - iW)
+       const DC = TC(CC);
+       if (void 0 === DC || DC.startsWith(bC.p)) return null === DC || void 0 === DC ? void 0 : DC.slice(bC.p.length);
+       const lC = (0, vC.g)(CC);
+       return void 0 === lC ? void 0 : `${lC}${bC.r}${DC}`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L752` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L163-L164) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L752)

```diff
-       return WW[Math.floor(Math.random() * WW.length)]
+       var DC;
+       return null !== (DC = dC(CC)) && void 0 !== DC ? DC : cC
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L754-L898` → after: `L166-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L166-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L166-L171) · [Before (L754-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L754-L898)

```diff
-     class QW {
-       constructor(WW, iW) {
-         var OW, mW, EW;
-         this.canvas = WW, this.options = iW, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const iW = Math.min(WW - this.lastAt, 50);
-           this.lastAt = WW, this.spawnLingering(iW), this.step(iW), this.draw();
-           const OW = WW < this.embersUntil || WW < this.rainUntil;
-           this.frame = this.particles.length > 0 || OW ? requestAnimationFrame(this.hZ) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = WW.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, iW.phone ? 1.5 : 2), this.sprites = (OW = iW.wrap, mW = CW[iW.tier], EW = this.scale, {
-           burst: aW[OW](EW),
-           spark: IW(mW, EW),
-           rain: [GW("#ffc83d", EW, 16), BW("#ffc83d", EW), BW("#fff1b8", EW)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (129 more removed lines; see GitHub link above)
+     let zC = null;
+ 
+     function YC() {
+       if (null === zC) {
+         const CC = [],
+           DC = new bC.u(aC);
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L900-L931` → after: `L173-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L173-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L173-L174) · [Before (L900-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L900-L931)

```diff
-         for (const mW of this.particles)
-           if (mW.ageMs += WW, !(mW.ageMs >= mW.lifeMs)) {
-             if ("converge" === mW.motion) {
-               const WW = mW.ageMs / mW.lifeMs,
-                 iW = WW * WW * WW;
-               mW.x = mW.fromX + (mW.toX - mW.fromX) * iW, mW.y = mW.fromY + (mW.toY - mW.fromY) * iW
-             } else {
-               const WW = Math.pow(1 - mW.drag, iW);
-               mW.vx *= WW, mW.WH = mW.WH * WW + mW.gravity * iW, mW.x += mW.vx * iW, mW.y += mW.WH * iW, mW.y > mW.floorY && mW.WH > 0 && (mW.y = mW.floorY, mW.WH *= -.35, mW.vx *= .6, mW.floorY = 1 / 0)
-             }
-             mW.rotation += mW.spin * iW, mW.flutter += mW.flutterSpeed * iW, this.particles[OW++] = mW
-           } this.particles.length = OW
-       }
-       draw() {
-         const WW = this.context;
-         if (WW) {
- ... (16 more removed lines; see GitHub link above)
+         for (; !DC.done;) lC += (0, bC.N)(DC.next()), CC.push(lC);
+         zC = Object.freeze(CC)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L941-L1196` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L180) · [Before (L941-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L941-L1196)

```diff
-       let {
-         request: iW
-       } = WW;
-       const {
-         t: OW
-       } = (0, PW.B)(), {
-         userContext: EW
-       } = (0, jW.e)(), {
-         gift: sW,
-         preview: YW
-       } = iW, {
-         isTouchScreen: yW
-       } = (0, LW.p)(["isTouchScreen"]), TW = function(WW) {
-         var iW;
-         const OW = SW.i.find((iW => iW.id === WW));
-         return null !== (iW = null === OW || void 0 === OW ? void 0 : OW.id) && void 0 !== iW ? iW : "classic"
- ... (240 more removed lines; see GitHub link above)
+       return MC(CC)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1207` → after: `L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L183) · [Before (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L1207)

```diff
-     function EW(WW) {
+     function pC(CC, DC) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1209-L1212` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L185) · [Before (L1209-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L1209-L1212)

```diff
-       return {
-         ...LW.store,
-         yaw: LW.store.yaw + (null !== (iW = mW.e[WW].previewYaw) && void 0 !== iW ? iW : 0)
-       }
+       return 0 !== ((null !== (lC = IC(CC)) && void 0 !== lC ? lC : 0) & DC)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1234-L1376` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L188-L189) · [Before (L1234-L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L1234-L1376)

```diff
-     function cW(WW, iW) {
-       WW instanceof Promise ? WW.then(iW).catch((WW => {
-         console.error("Couldn't open the preview", WW)
-       })) : iW(WW)
-     }
-     class wW {
-       constructor(WW) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, cW(WW, (WW => {
-           this.closed ? WW.close() : (this.opened = WW, null !== this.size && WW.resize(this.size.width, this.size.height), null !== this.view && WW.show(this.view))
-         }))
-       }
-       show(WW) {
-         var iW;
-         this.view = WW, null === (iW = this.opened) || void 0 === iW || iW.show(WW)
-       }
-       resize(WW, iW) {
- ... (127 more removed lines; see GitHub link above)
+     function CD(CC) {
+       return pC(CC, bC.d.OnlyInSearch)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1390` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L193) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L1390)

```diff
-       return WW === (0, EW.h)().Av ? (0, EW.h)().Dv : WW
+       return pC(CC, bC.d.OnlyInCategory)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1394` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L197) · [Before (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L1394)

```diff
-       return !(0, mW.K)(WW) && NW(WW) === (0, EW.h)().Dv
+       return pC(CC, bC.d.DevOnly)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1398-L1399` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L200-L201) · [Before (L1398-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L1398-L1399)

```diff
-     function cW() {
-       return (0, EW.h)().physics[LW][1]
+     function oD(CC) {
+       return !pC(CC, bC.d.HiddenByDefault) && void 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1401-L1551` → after: `L203-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L203-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L203-L207) · [Before (L1401-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L1401-L1551)

```diff
-   },
-   37555: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => yW
-     });
-     var mW = OW(37559),
-       EW = OW(182),
-       NW = OW(5615),
-       PW = OW(37563),
-       LW = OW(37569),
-       cW = OW(37626),
-       wW = OW(37575),
-       tW = OW(352),
-       ZW = OW.n(tW),
-       xW = OW(2365),
-       lW = OW(37618),
- ... (135 more removed lines; see GitHub link above)
+ 
+     function aD(CC, DC, lC, oC) {
+       var aC;
+       const PC = null !== (aC = IC(CC)) && void 0 !== aC ? aC : 0;
+       return 0 !== (PC & bC.d.DisabledInPublicLobbies) && DC || 0 !== (PC & bC.d.DisabledInProduction) && !0 || !lC || !oC && 0 !== (PC & bC.d.DevOnly)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1553-L1635` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L209-L221) · [Before (L1553-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L1553-L1635)

```diff
-     const yW = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new jW.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, AW.l.subscribe("appManagerUpdated|soundVolume", (WW => {
-           const iW = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const OW of iW) OW.setGlobalVolume(WW)
-         }))
-       }
-       play(WW, iW) {
-         var OW;
-         let NW, PW = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (OW = (0, xW.h)()) || void 0 === OW ? void 0 : OW.Dv,
-           LW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : lW.f,
-           cW = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : lW.g,
-           tW = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var AW;
-         (0, xW.h)() ? NW = !!Array.isArray(PW) || (0, wW.b)(PW) !== (null === (AW = (0, xW.h)()) || void 0 === AW ? void 0 : AW.Dv): NW = !1;
-         const bW = (0, mW.n)(WW),
- ... (67 more removed lines; see GitHub link above)
+     let PD = null;
+ 
+     function AD() {
+       if (null === PD) {
+         const CC = AC.split(bC.r),
+           DC = new Map,
+           lC = new bC.u(PC);
+         let oC = 0,
+           aC = 0;
+         for (; !lC.done;) {
+           oC += (0, bC.N)(lC.next());
+           const PC = lC.next();
+           DC.set(oC, Object.freeze(CC.slice(aC, aC + PC))), aC += PC
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/227.js` (Changed code · before: `L1637-L1649` → after: `L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-5c62a8af061aa10ff5a017e5d66c12c1e39e190ca20edcac6b31ec4fff0900b2) · [After (L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/227.js#L223) · [Before (L1637-L1649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/227.js#L1637-L1649)

```diff
-         return EW
-       }
-       makeSound(WW, iW) {
-         (0, sW.e)(iW);
-         const OW = new YW(iW);
-         return OW.setGlobalVolume(bW.d.get("soundVolume")), WW[iW] = OW, OW
-       }
-       freeSoundsAfterGame() {
-         this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const WW of [this.stereoSounds, this.spatialSounds])
-           for (const [iW, OW] of Object.entries(WW)) !UW.e.has((0, mW.n)(iW)) && OW.loaded() && (OW.unloadOnceIdle(), delete WW[iW])
+         PD = DC
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/228.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/228.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L4)

```diff
-   53489: (WW, iW, OW) => {
+   35881: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L6)

```diff
-       c: () => NW
+       b: () => SC,
+       e: () => jC,
+       i: () => EC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L8-L9` → after: `L10-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L10-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L10-L22) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L8-L9)

```diff
-     var mW = OW(62),
-       EW = OW(3809);
+     var oC = lC(1822),
+       aC = lC(673),
+       PC = lC(1340),
+       AC = lC(1312),
+       KC = lC(5229),
+       LC = lC(1581),
+       vC = lC(5236),
+       bC = lC(35871),
+       cC = lC(1214),
+       hC = lC.n(cC),
+       kC = lC(81),
+       QC = lC(3306),
+       rC = lC(1431);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L12-L20` → after: `L25-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L25-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L25-L411) · [Before (L12-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L12-L20)

```diff
-       const NW = (0, mW.useRef)(null),
-         {
-           width: PW,
-           height: LW
-         } = (0, EW.d)(WW);
-       (0, mW.useEffect)((() => {
-         const OW = iW(WW.current);
-         return NW.current = OW, () => {
-           OW.close(), NW.current = null
+       return "times" === DC.unit ? CC("store:benefitTimes", {
+         count: lC
+       }) : lC.toLocaleString()
+     }
+ 
+     function iC() {
+       const {
+         t: CC
+       } = (0, AC.E)(), DC = function() {
+         const [CC, DC] = (0, kC.useState)(QC.h);
+         return (0, kC.useEffect)((() => (0, QC.k)(DC)), []), CC
+       }(), lC = (0, kC.useRef)(null);
+       return (0, kC.useEffect)((() => {
+         DC && function(CC) {
+           var DC;
+           let lC = null !== (DC = null === CC || void 0 === CC ? void 0 : CC.parentElement) && void 0 !== DC ? DC : null;
+ ... (371 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L22-L77` → after: `L413-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L413-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L413-L426) · [Before (L22-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L22-L77)

```diff
-       }), [WW, iW]), (0, mW.useEffect)((() => {
-         PW <= 0 || LW <= 0 || NW.current.resize(PW, LW)
-       }), [PW, LW]), (0, mW.useEffect)((() => {
-         NW.current.show(OW)
-       }), [OW])
-     }
-   },
-   53483: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => xW,
-       d: () => ZW,
-       h: () => cW
-     });
-     var mW = OW(38320),
-       EW = OW(39881);
- 
- ... (40 more removed lines; see GitHub link above)
+       }), [CC, DC, kC, QC, bC]), {
+         offer: rC,
+         purchaseUnderWay: lC,
+         notice: aC,
+         pendingIntentId: yC,
+         mountedRef: hC,
+         checkOut: async function(CC) {
+           const lC = await KC(CC);
+           hC.current && ("unknownPackage" === lC.kind && vC({
+             loadedFor: DC,
+             offer: {
+               kind: "unavailable"
+             }
+           }), XC())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L81-L86` → after: `L430-L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L430-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L430-L541) · [Before (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L81-L86)

```diff
-     const LW = PW([0, 0, 0], [0, 0, 0], .07),
-       cW = (0, EW.e)((0, mW.h)(LW), "mobIdle"),
-       wW = PW([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       tW = PW([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       ZW = (0, EW.e)((0, mW.h)(wW), "gunReady"),
-       xW = (0, EW.e)((0, mW.h)(tW), "gunAimed")
+ 
+     function eC(CC) {
+       let {
+         onOfferedChange: DC,
+         labelKey: lC
+       } = CC;
+       return (0, PC.usePurchasesAllowed)() && (0, PC.subscriptionsSold)() ? (0, yC.jsx)(qC, {
+         onOfferedChange: DC,
+         labelKey: lC
+       }) : null
+     }
+ 
+     function qC(CC) {
+       let {
+         onOfferedChange: DC,
+         labelKey: lC = "payments:subscribeContinue"
+ ... (96 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L88-L104` → after: `L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L543) · [Before (L88-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L88-L104)

```diff
-   39881: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => EW,
-       h: () => NW
-     });
-     const mW = new WeakMap;
- 
-     function EW(WW, iW) {
-       return mW.set(WW, iW), WW
-     }
- 
-     function NW(WW) {
-       var iW;
-       return null !== (iW = mW.get(WW)) && void 0 !== iW ? iW : null
-     }
-   },
- ... (1 more removed lines; see GitHub link above)
+   35871: (CC, DC, lC) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L107-L108` → after: `L546-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L546-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L546-L549) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L107-L108)

```diff
-       e: () => EW,
-       f: () => ZW
+       h: () => UC,
+       l: () => dC,
+       p: () => ZC,
+       s: () => sC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L110` → after: `L551-L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L551-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L551-L755) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L110)

```diff
-     var mW = OW(1659);
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(682),
+       KC = lC(1803),
+       LC = lC(3290),
+       vC = lC(1312),
+       bC = lC(3427),
+       cC = lC(1700),
+       hC = lC(4313),
+       kC = lC(3511),
+       QC = lC(3229),
+       rC = lC(1581),
+       yC = lC(3316),
+       iC = lC(3894),
+       XC = lC(5081),
+ ... (189 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L114-L246` → after: `L759-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L759-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L759-L838) · [Before (L114-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L114-L246)

```diff
-       return {
-         ...LW.store,
-         yaw: LW.store.yaw + (null !== (iW = mW.e[WW].previewYaw) && void 0 !== iW ? iW : 0)
-       }
-     }
-     const NW = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       PW = {
-         ...NW,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
- ... (117 more removed lines; see GitHub link above)
+       let {
+         pack: lC,
+         state: aC,
+         busy: AC,
+         onOpen: bC,
+         onAct: cC,
+         onNeedRecipient: kC,
+         onLogin: yC
+       } = CC;
+       const {
+         t: jC
+       } = (0, vC.E)(), BC = KC.e[lC], UC = hC.p[lC], TC = (0, QC.l)(lC), IC = (0, oC.useRef)(null);
+       (0, xC.j)(lC, IC);
+       const eC = sC(aC),
+         qC = null !== (DC = BC.displayName) && void 0 !== DC ? DC : lC,
+         tC = (0, XC.e)((() => {
+ ... (64 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L249` → after: `L841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L841) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L249)

```diff
-   35264: (WW, iW, OW) => {
+   35848: (CC, DC, lC) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L251-L253` → after: `L843-L844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L843-L844) · [Before (L251-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L251-L253)

```diff
-       d: () => mW.d,
-       e: () => mW.e,
-       f: () => mW.f
+       b: () => PC,
+       d: () => AC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/228.js` (Changed code · before: `L255-L344` → after: `L846-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3R846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-d72232d7ccad024c972f05cc8e0ee4282454015f938b3730d4c7eaf88a5824e3) · [After (L846-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/228.js#L846-L855) · [Before (L255-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/228.js#L255-L344)

```diff
-     var mW = OW(35270);
-     class EW {
-       constructor(WW) {
-         this.load = WW, this.loaded = null, this.loading = null
-       }
-       run(WW) {
-         return null !== this.loaded ? WW(this.loaded) : (this.loading ??= this.load().then((WW => (this.loaded = WW, WW)), (WW => {
-           throw this.loading = null, WW
-         })), this.loading.then(WW))
-       }
-     }
-     class NW {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new EW((() => Promise.all([OW.e(85), OW.e(264), OW.e(263), OW.e(289), OW.e(113), OW.e(290), OW.e(89), OW.e(86), OW.e(287), OW.e(87), OW.e(88), OW.e(297), OW.e(291), OW.e(296), OW.e(294), OW.e(286), OW.e(311), OW.e(260), OW.e(278) … [truncated]
-       }
-       openMob(WW) {
- ... (74 more removed lines; see GitHub link above)
+     var oC = lC(3200),
+       aC = lC(3285);
+ 
+     function PC() {
+       return (0, oC.purchasesAllowed)() && (0, aC.e)(Date.now())
+     }
+ 
+     function AC() {
+       return (0, oC.usePurchasesAllowed)(), PC()
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/229.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/229.js` (53 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L4-L6)

```diff
-   53703: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       MobPreview: () => ZW
+   35860: (CC, DC, lC) => {
+     lC.d(DC, {
+       d: () => aC,
+       f: () => AC,
+       h: () => PC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L8-L14` → after: `L10-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L10-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L10-L45) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L8-L14)

```diff
-     var mW = OW(62),
-       EW = OW(1089),
-       NW = OW.n(EW),
-       PW = OW(53489),
-       LW = OW(35264),
-       cW = OW(53483),
-       wW = OW(1283);
+     var oC = lC(81);
+     const aC = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(CC) {
+         var DC;
+         return null !== (DC = this.inFlight.get(CC)) && void 0 !== DC ? DC : 0
+       }
+       setInFlight(CC, DC) {
+         this.getInFlight(CC) !== DC && (this.inFlight.set(CC, DC), this.notify())
+       }
+       subscribe(CC) {
+         return this.listeners.add(CC), () => {
+           this.listeners.delete(CC)
+         }
+ ... (20 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L16-L17` → after: `L47-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L47-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L47-L61) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L16-L17)

```diff
-     function tW(WW) {
-       return LW.f.openMob(WW)
+     function PC(CC, DC) {
+       const [lC, PC] = (0, oC.useState)((() => aC.getInFlight(CC)));
+       return (0, oC.useLayoutEffect)((() => {
+         const DC = () => {
+           PC(aC.getInFlight(CC))
+         };
+         return DC(), aC.subscribe(DC)
+       }), [CC]), Math.max(0, DC - lC)
+     }
+ 
+     function AC(CC, DC) {
+       let lC = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
+       (0, oC.useLayoutEffect)((() => {
+         if (lC) return aC.addLanding(CC, DC.current)
+       }), [CC, DC, lC])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L38` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L64) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L38)

```diff
-   53489: (WW, iW, OW) => {
+   41663: (CC, DC, lC) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L40` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L66) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L40)

```diff
-       c: () => NW
+       e: () => aC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L42-L60` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L68-L73) · [Before (L42-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L42-L60)

```diff
-     var mW = OW(62),
-       EW = OW(3809);
- 
-     function NW(WW, iW, OW) {
-       const NW = (0, mW.useRef)(null),
-         {
-           width: PW,
-           height: LW
-         } = (0, EW.d)(WW);
-       (0, mW.useEffect)((() => {
-         const OW = iW(WW.current);
-         return NW.current = OW, () => {
-           OW.close(), NW.current = null
-         }
-       }), [WW, iW]), (0, mW.useEffect)((() => {
-         PW <= 0 || LW <= 0 || NW.current.resize(PW, LW)
- ... (3 more removed lines; see GitHub link above)
+     var oC = lC(41672);
+     async function aC() {
+       const {
+         averageColors: CC
+       } = await lC.e(239).then((() => lC(36008)));
+       return new oC.e(CC)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L63` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L76) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L63)

```diff
-   53483: (WW, iW, OW) => {
+   41632: (CC, DC, lC) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L65-L67` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L78) · [Before (L65-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L65-L67)

```diff
-       c: () => xW,
-       d: () => ZW,
-       h: () => cW
+       b: () => LC
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L69-L104` → after: `L80-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L80-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L80-L133) · [Before (L69-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L69-L104)

```diff
-     var mW = OW(38320),
-       EW = OW(39881);
- 
-     function NW(WW, iW) {
-       let [OW, mW, EW] = WW;
-       return [0, .5, 1].map((WW => ({
-         timeFraction: WW,
-         rotation: {
-           YO: "catmull-rom-spline",
-           point: [OW, mW, EW + (.5 === WW ? iW : 0)]
-         }
-       })))
-     }
- 
-     function PW(WW, iW, OW) {
-       return {
- ... (20 more removed lines; see GitHub link above)
+     var oC = lC(38808),
+       aC = lC(1312),
+       PC = lC(1386),
+       AC = lC(40568),
+       KC = lC(40619);
+     class LC {
+       constructor(CC, DC) {
+         var lC;
+         this.classes = CC, this.distanceKey = DC, this.markers = new Map, this.refs = new Map, this.viewport = {
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.render = null, this.uQ = !1, this.aE = () => {
+           this.viewport = {
+             width: window.innerWidth,
+             height: window.innerHeight
+           }
+ ... (38 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L106-L107` → after: `L135-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L135-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L135-L163) · [Before (L106-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L106-L107)

```diff
-           ArmLeftMesh: {
-             timeline: NW(WW, OW)
+           PC = DC.projectWorldPosToViewport(CC.target),
+           LC = null !== PC && void 0 !== PC ? PC : DC.projectWorldPosToScreenPos(CC.target),
+           vC = (0, KC.e)({
+             x: LC.x,
+             y: LC.y,
+             text: PC
+           }, aC, lC);
+         (0, AC.e)(CC.root, Math.round(100 * vC.x) / 100, Math.round(100 * vC.y) / 100)
+       }
+       TD(CC, DC) {
+         if (null === DC) return void(null !== CC.metres && (CC.metres = null, CC.distance.textContent = ""));
+         const lC = Date.now();
+         (null === CC.metres || (0, oC.c)(DC, CC.metres, CC.metresShownAt)) && (CC.metres = Math.round(DC), CC.metresShownAt = lC, CC.distance.textContent = (0, aC.A)(PC.e.get().getCurrentLanguageCode(), this.distanceKey, {
+           distance: String(CC.metres)
+         }))
+       }
+ ... (13 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L109-L112` → after: `L165-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L165-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L165-L178) · [Before (L109-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L109-L112)

```diff
-           ArmRightMesh: {
-             timeline: NW(iW, -OW)
-           }
-         }
+           lC = CC.querySelector(`.${this.classes.labels}`),
+           oC = new ResizeObserver((() => {
+             DC.halfSize = {
+               width: Math.max(CC.offsetWidth, lC.offsetWidth) / 2,
+               height: CC.offsetHeight / 2
+             }, DC.labelsBelow = lC.offsetTop + lC.offsetHeight - CC.offsetHeight, this.place(DC)
+           }));
+         return oC.observe(CC, {
+           box: "border-box"
+         }), oC.observe(lC, {
+           box: "border-box"
+         }), DC.stopObserving = () => {
+           oC.disconnect()
+         }, DC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L122-L126` → after: `L182-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L182-L184) · [Before (L122-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L122-L126)

```diff
-   35270: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => LW,
-       e: () => EW,
-       f: () => ZW
+   41646: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       default: () => NP
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L128` → after: `L186-L580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L186-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L186-L580) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L128)

```diff
-     var mW = OW(1659);
+     const oC = "ore sell",
+       aC = "lumber ",
+       PC = "farm ",
+       AC = ["market", "demolition", "mining", "woodcutting", "farming"],
+       KC = "tutorial ";
+     var LC = lC(81),
+       vC = lC(29),
+       bC = lC(40654),
+       cC = lC(40774),
+       hC = lC(3603),
+       kC = lC(3597),
+       QC = lC(41632);
+     const rC = "greenvilleBackpackView";
+     class yC {
+       constructor(CC) {
+         this.zb = CC, this.view = null, this.arrivalToken = 0, this.showToken = 0
+ ... (379 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L132-L135` → after: `L584-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L584-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L584-L591) · [Before (L132-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L132-L135)

```diff
-       return {
-         ...LW.store,
-         yaw: LW.store.yaw + (null !== (iW = mW.e[WW].previewYaw) && void 0 !== iW ? iW : 0)
-       }
+       let {
+         sounds: lC
+       } = CC;
+       const oC = null === (DC = (0, JC.h)("currencyAmounts")) || void 0 === DC ? void 0 : DC[HC];
+       return !oC || oC.hidden ? null : (0, SC.jsx)(YC, {
+         gold: oC.amount,
+         sounds: lC
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L137-L153` → after: `L593-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L593-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L593-L630) · [Before (L137-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L137-L153)

```diff
-     const NW = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       PW = {
-         ...NW,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       LW = {
-         player: NW,
-         store: PW,
-         showcase: {
-           ...PW,
- ... (1 more removed lines; see GitHub link above)
+ 
+     function YC(CC) {
+       let {
+         gold: DC,
+         sounds: lC
+       } = CC;
+       const oC = (0, OC.c)(),
+         [aC, PC] = (0, LC.useState)([]),
+         AC = (0, LC.useRef)(null),
+         KC = (0, LC.useRef)(null),
+         vC = (0, LC.useRef)(null),
+         bC = (0, LC.useRef)(null),
+         cC = (0, LC.useRef)(DC);
+       (0, LC.useLayoutEffect)((() => {
+         const CC = DC - cC.current;
+         if (cC.current = DC, !(CC <= 0) && (lC.onGain(), !oC && !window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
+ ... (22 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L155` → after: `L632-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L632-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L632-L683) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L155)

```diff
-       };
+       }), [DC]), (0, LC.useEffect)((() => () => {
+         var CC;
+         null === (CC = vC.current) || void 0 === CC || CC.cancel()
+       }), []), (0, LC.useLayoutEffect)((() => () => {
+         VC.d.setInFlight(HC, 0)
+       }), []);
+       const hC = (0, LC.useCallback)(((CC, DC) => {
+           bC.current = DC, lC.onCoinLanded(CC.step, CC.steps), PC((DC => DC.filter((DC => {
+             let {
+               id: lC
+             } = DC;
+             return lC !== CC.id
+           }))))
+         }), [lC]),
+         kC = aC.length,
+         QC = (0, LC.useRef)(kC);
+ ... (36 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L157-L160` → after: `L685-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L685-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L685-L759) · [Before (L157-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L157-L160)

```diff
-     function cW(WW, iW) {
-       WW instanceof Promise ? WW.then(iW).catch((WW => {
-         console.error("Couldn't open the preview", WW)
-       })) : iW(WW)
+     function NC(CC) {
+       let {
+         coin: DC,
+         target: lC,
+         onLanded: oC
+       } = CC;
+       const aC = (0, LC.useRef)(null),
+         [PC] = (0, LC.useState)((() => VC.d.getLanding(HC))),
+         [AC, KC] = (0, LC.useState)(null !== PC);
+       return (0, LC.useEffect)((() => {
+         const CC = (null !== PC && void 0 !== PC ? PC : lC.current).getBoundingClientRect(),
+           {
+             burst: AC
+           } = DC,
+           LC = window.innerWidth / 2,
+           vC = window.innerHeight / 2,
+ ... (59 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L163-L166` → after: `L762-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L762-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L762-L777) · [Before (L163-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L163-L166)

```diff
-       constructor(WW) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, cW(WW, (WW => {
-           this.closed ? WW.close() : (this.opened = WW, null !== this.size && WW.resize(this.size.width, this.size.height), null !== this.view && WW.show(this.view))
-         }))
+       constructor(CC, DC, lC) {
+         this.pacer = CC, this.send = DC, this.onAnswersTimedOut = lC, this.queued = [], this.unanswered = [], this.answerTimer = null, this.flushing = !1, this.flush = () => {
+           if (!this.flushing) {
+             this.flushing = !0;
+             try {
+               for (; this.queued.length > 0 && this.pacer.tryStart();) {
+                 const CC = this.queued.shift();
+                 this.unanswered.push(CC), this.answerTimer ??= setTimeout(this.onAnswerTimeout, 15e3), this.send(CC)
+               }
+             } finally {
+               this.flushing = !1
+             }
+           }
+         }, this.onAnswerTimeout = () => {
+           this.answerTimer = null, this.unanswered = [], this.onAnswersTimedOut()
+         }, CC.subscribe(this.flush)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L168-L170` → after: `L779-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L779-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L779-L780) · [Before (L168-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L168-L170)

```diff
-       show(WW) {
-         var iW;
-         this.view = WW, null === (iW = this.opened) || void 0 === iW || iW.show(WW)
+       getPending() {
+         return [...this.unanswered, ...this.queued]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L172` → after: `L782-L788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L782-L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L782-L788) · [Before (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L172)

```diff
-       resize(WW, iW) {
+       yc() {
+         return 0 === this.unanswered.length && 0 === this.queued.length
+       }
+       getLastSent() {
+         return this.unanswered.at(-1)
+       }
+       getLastPending() {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L174-L177` → after: `L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L790) · [Before (L174-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L174-L177)

```diff
-         this.size = {
-           width: WW,
-           height: iW
-         }, null === (OW = this.opened) || void 0 === OW || OW.resize(WW, iW)
+         return null !== (CC = this.queued.at(-1)) && void 0 !== CC ? CC : this.unanswered.at(-1)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L179` → after: `L792-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L792-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L792-L799) · [Before (L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L179)

```diff
-       close() {
+       push(CC) {
+         this.queued.push(CC), this.flush()
+       }
+       dropWaiting() {
+         const CC = this.queued.length > 0;
+         return this.queued = [], CC
+       }
+       takeAnswer() {
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L181` → after: `L801-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L801-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L801-L808) · [Before (L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L181)

```diff
-         this.closed = !0, null === (WW = this.opened) || void 0 === WW || WW.close(), this.opened = null
+         const DC = null !== (CC = this.unanswered.shift()) && void 0 !== CC ? CC : null;
+         return this.stopAnswerTimer(), this.unanswered.length > 0 && (this.answerTimer = setTimeout(this.onAnswerTimeout, 15e3)), DC
+       }
+       clear() {
+         this.queued = [], this.unanswered = [], this.stopAnswerTimer()
+       }
+       stopAnswerTimer() {
+         null !== this.answerTimer && (clearTimeout(this.answerTimer), this.answerTimer = null)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L185-L188` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L812-L813) · [Before (L185-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L185-L188)

```diff
-       constructor(WW) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(WW).then((WW => WW.ready)), cW(WW, (WW => {
-           this.closed ? WW.close() : (this.opened = WW, null !== this.size && WW.resize(this.size.width, this.size.height))
-         }))
+       constructor(CC, DC, lC, oC) {
+         this.confirmed = CC, this.picks = void 0, this.picks = new pC(DC, lC, oC)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L190-L191` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L815-L816) · [Before (L190-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L190-L191)

```diff
-       get dev() {
-         return this.opened.dev
+       confirm(CC) {
+         this.confirmed = CC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L193-L195` → after: `L818-L819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L818-L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L818-L819) · [Before (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L193-L195)

```diff
-       isReady() {
-         var WW, iW;
-         return null !== (WW = null === (iW = this.opened) || void 0 === iW ? void 0 : iW.isReady()) && void 0 !== WW && WW
+       getLastPending() {
+         return this.picks.getLastPending()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L197` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L821) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L197)

```diff
-       setCosmetic(WW, iW) {
+       getLatest() {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L199` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L823) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L199)

```diff
-         null === (OW = this.opened) || void 0 === OW || OW.setCosmetic(WW, iW)
+         return null !== (CC = this.getLastPending()) && void 0 !== CC ? CC : this.confirmed
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L201-L203` → after: `L825-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L825-L826) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L201-L203)

```diff
-       setNametag(WW) {
-         var iW;
-         null === (iW = this.opened) || void 0 === iW || iW.setNametag(WW)
+       yc() {
+         return this.picks.yc()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L205` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L828) · [Before (L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L205)

```diff
-       playEmote(WW) {
+       pushLatest(CC) {
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L207` → after: `L830-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L830-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L830-L831) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L207)

```diff
-         null === (iW = this.opened) || void 0 === iW || iW.playEmote(WW)
+         const lC = null !== (DC = this.picks.getLastSent()) && void 0 !== DC ? DC : this.confirmed;
+         this.picks.dropWaiting() && CC === lC || this.picks.push(CC)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L209-L211` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L833-L834) · [Before (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L209-L211)

```diff
-       setOrbit(WW) {
-         var iW;
-         null === (iW = this.opened) || void 0 === iW || iW.setOrbit(WW)
+       takeAnswer() {
+         this.picks.takeAnswer()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L213-L215` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L836-L837) · [Before (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L213-L215)

```diff
-       resetCamera() {
-         var WW;
-         null === (WW = this.opened) || void 0 === WW || WW.resetCamera()
+       clear() {
+         this.picks.clear()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L217-L219` → after: `L839-L846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L839-L846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L839-L846) · [Before (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L217-L219)

```diff
-       async untilDrawn(WW) {
-         var iW;
-         await this.ready, await (null === (iW = this.opened) || void 0 === iW ? void 0 : iW.untilDrawn(WW))
+     }
+     class DD {
+       constructor(CC, DC, lC) {
+         this.closed = CC, this.zb = DC, this.menu = lC, this.view = void 0, this.dismiss = () => {
+           this.closePanel() && this.menu.dismiss()
+         }, this.onMenuClosed = () => {
+           this.closePanel()
+         }, this.view = CC
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L221-L226` → after: `L848-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L848-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L848-L849) · [Before (L221-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L221-L226)

```diff
-       resize(WW, iW) {
-         var OW;
-         this.size = {
-           width: WW,
-           height: iW
-         }, null === (OW = this.opened) || void 0 === OW || OW.resize(WW, iW)
+       getView() {
+         return this.view
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L228-L230` → after: `L851-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR851) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L851-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L851-L852) · [Before (L228-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L228-L230)

```diff
-       close() {
-         var WW;
-         this.closed = !0, null === (WW = this.opened) || void 0 === WW || WW.close(), this.opened = null
+       show(CC) {
+         this.set(CC), this.menu.open(this)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L232-L235` → after: `L854-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L854-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L854-L855) · [Before (L232-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L232-L235)

```diff
-     }
-     const ZW = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
+       close() {
+         this.closePanel() && this.menu.close()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L237-L238` → after: `L857-L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L857-L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L857-L858) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L237-L238)

```diff
-       setHost(WW) {
-         this.host = WW
+       set(CC) {
+         this.view = CC, this.zb(CC)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L240-L241` → after: `L860-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L860-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L860-L861) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L240-L241)

```diff
-       setDefaultHost(WW) {
-         this.makeDefault = WW
+       closePanel() {
+         return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L243-L248` → after: `L863-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L863-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L863-L893) · [Before (L243-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L243-L248)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+     }
+     const lD = "greenvilleDepotView",
+       oD = {
+         open: !1,
+         explosives: [],
+         picked: 0,
+         selected: 0,
+         level: 1,
+         line: "demolitionDepotIntro"
+       };
+     class aD extends DD {
+       constructor(CC, DC, lC, oC) {
+         super(oD, CC, DC), this.picks = void 0, this.select = CC => {
+           this.set({
+             ...this.getView(),
+             selected: CC
+ ... (15 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L250-L251` → after: `L895-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L895-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L895-L912) · [Before (L250-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L250-L251)

```diff
-       openMob(WW) {
-         return new wW(this.current().openMob(WW))
+       nc(CC) {
+         if ("openDepot" === CC[0]) {
+           const DC = CC[4];
+           DC && this.picks.takeAnswer();
+           const lC = this.getView();
+           if (DC && !lC.open) return;
+           this.picks.confirm(CC[2]);
+           const oC = this.picks.getLatest(),
+             aC = !lC.open;
+           this.show({
+             open: !0,
+             explosives: CC[1],
+             picked: oC,
+             selected: aC ? oC : lC.selected,
+             level: CC[3],
+             line: aC ? "demolitionDepotIntro" : lC.line
+ ... (2 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L253-L254` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L914-L915) · [Before (L253-L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L253-L254)

```diff
-       openPet(WW) {
-         return new wW(this.current().openPet(WW))
+       dropPresses() {
+         this.picks.clear()
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L256-L257` → after: `L917-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L917-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L917-L1276) · [Before (L256-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L256-L257)

```diff
-       openMobLineup(WW) {
-         return new wW(this.current().openMobLineup(WW))
+     }
+     var PD = lC(1581),
+       AD = lC(1700),
+       KD = lC(35846),
+       LD = lC(4738),
+       vD = lC(2186),
+       bD = lC(5584);
+ 
+     function cD(CC) {
+       var DC;
+       let {
+         item: lC,
+         className: oC
+       } = CC;
+       return (0, SC.jsx)(vD.b, {
+         className: oC,
+ ... (344 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L259-L260` → after: `L1278-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1278-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L1278-L1297) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L259-L260)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       nc(CC) {
+         if ("open" === CC[0]) {
+           var DC;
+           const lC = CC[3];
+           lC && this.picks.takeAnswer();
+           const oC = this.getView();
+           if (lC && !oC.open) return;
+           this.picks.confirm(CC[2]);
+           const aC = CC[1],
+             PC = this.picks.getLatest(),
+             AC = !oC.open;
+           this.show({
+             open: !0,
+             cars: aC,
+             out: PC,
+             awaiting: !this.picks.yc(),
+ ... (4 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L262-L263` → after: `L1299-L1300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1299-L1300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L1299-L1300) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L262-L263)

```diff
-       openCharacter(WW, iW) {
-         return new tW(this.current().openCharacter(WW, iW))
+       dropPresses() {
+         this.picks.clear()
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L266-L273` → after: `L1303-L4634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR1303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L1303-L4634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L1303-L4634) · [Before (L266-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L266-L273)

```diff
-   },
-   35264: (WW, iW, OW) => {
-     OW.d(iW, {
-       d: () => mW.d,
-       e: () => mW.e,
-       f: () => mW.f
-     });
-     var mW = OW(35270);
+ 
+     function SD() {
+       const {
+         t: CC
+       } = (0, uC.E)();
+       return (0, SC.jsx)("span", {
+         className: "GreenvilleBoardBadge",
+         children: CC("greenvilleGame:dealershipGarageOut")
+       })
+     }
+ 
+     function BD(CC) {
+       let {
+         car: DC,
+         out: lC,
+         awaiting: oC,
+ ... (3316 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L276` → after: `L4637-L5479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR4637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L4637-L5479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L4637-L5479) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L276)

```diff
-         this.load = WW, this.loaded = null, this.loading = null
+         this.onTerrainHost = CC, this.terrainHost = null, this.Zc = null, this.worldResize = null, this.worldPx = {
+           width: 0,
+           height: 0
+         }, this.arrowTrack = null, this.arrow = null, this.written = {
+           ...na
+         }, this.goalTrack = null, this.goal = null, this.mountTerrain = CC => {
+           this.terrainHost = CC, this.onTerrainHost()
+         }, this.mountWorld = CC => {
+           var DC;
+           this.Zc = CC, this.written = {
+             ...na
+           }, null === (DC = this.worldResize) || void 0 === DC || DC.disconnect(), this.worldResize = null, CC && (this.worldResize = new ResizeObserver((CC => {
+             let [DC] = CC;
+             this.worldPx = {
+               width: DC.contentRect.width,
+               height: DC.contentRect.height
+ ... (827 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L278-L281` → after: `L5481-L5957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR5481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L5481-L5957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L5481-L5957) · [Before (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L278-L281)

```diff
-       run(WW) {
-         return null !== this.loaded ? WW(this.loaded) : (this.loading ??= this.load().then((WW => (this.loaded = WW, WW)), (WW => {
-           throw this.loading = null, WW
-         })), this.loading.then(WW))
+       dropPresses() {
+         this.purchases.clear()
+       }
+       getStatus(CC, DC) {
+         return null !== CC ? {
+           tone: "bought",
+           key: "greenvilleGame:smugglerBought"
+         } : null === DC ? null : {
+           tone: "refused",
+           key: DC
+         }
+       }
+     }
+     var QP = lC(40771);
+     const rP = {
+       title: "greenvilleGame:smugglerTitle",
+ ... (461 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L285-L286` → after: `L5998-L6666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR5998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L5998-L6666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L5998-L6666) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L285-L286)

```diff
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new EW((() => Promise.all([OW.e(85), OW.e(264), OW.e(263), OW.e(289), OW.e(113), OW.e(290), OW.e(89), OW.e(86), OW.e(287), OW.e(87), OW.e(88), OW.e(297), OW.e(291), OW.e(296), OW.e(294), OW.e(286), OW.e(311), OW.e(260), OW.e(278) … [truncated]
+       constructor(CC, DC, lC, oC, aC, PC) {
+         this.markers = CC, this.zb = DC, this.send = lC, this.pacer = oC, this.celebrate = aC, this.nav = PC, this.view = eP, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = ()  … [truncated]
+           this.press(IP)
+         }, this.goTo = CC => {
+           this.waiting = this.waiting.filter((CC => {
+             let {
+               command: DC
+             } = CC;
+             return !DC.startsWith(`${IP} `)
+           })), this.press(`${IP} ${CC}`)
+         }, this.skip = CC => {
+           this.press(`${KC}skip ${CC}`)
+         }, this.yk = CC => {
+           const DC = this.view.picker;
+           null === DC || DC.movingIn || CC === this.picks.getLatest() || (this.picks.pushLatest(CC), this.set({
+             ...this.view,
+ ... (653 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L288-L289` → after: `L6668-L6684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR6668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L6668-L6684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L6668-L6684) · [Before (L288-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L288-L289)

```diff
-       openMob(WW) {
-         return this.mobScene.run((iW => iW.openMobPreview(WW)))
+     }
+   },
+   41672: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => KC,
+       h: () => AC
+     });
+     var oC = lC(10709);
+     const aC = {
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
+       },
+       PC = [150, 150, 150],
+       AC = -2147483648;
+     class KC {
+       constructor(CC) {
+ ... (1 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L291-L292` → after: `L6686-L6694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR6686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L6686-L6694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L6686-L6694) · [Before (L291-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L291-L292)

```diff
-       openPet(WW) {
-         return this.mobScene.run((iW => iW.openPetPreview(WW)))
+       get(CC) {
+         var DC, lC, AC, KC, LC;
+         const vC = this.byId.get(CC);
+         if (void 0 !== vC) return vC;
+         const bC = null !== (DC = null === (lC = oC.j[CC]) || void 0 === lC ? void 0 : lC.name) && void 0 !== DC ? DC : "",
+           cC = bC.split("|")[0],
+           hC = null !== (AC = this.averages[bC]) && void 0 !== AC ? AC : this.averages[cC],
+           kC = null !== (KC = null !== (LC = null === hC || void 0 === hC ? void 0 : hC[0]) && void 0 !== LC ? LC : aC[cC]) && void 0 !== KC ? KC : 0 === (null === hC || void 0 === hC ? void 0 : hC.length) ? null : PC;
+         return this.byId.set(CC, kC), kC
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L294-L295` → after: `L6696-L6699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR6696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L6696-L6699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L6696-L6699) · [Before (L294-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L294-L295)

```diff
-       openMobLineup(WW) {
-         return this.mobScene.run((iW => iW.openMobLineupPreview(WW)))
+       getDrawnIds() {
+         const CC = new Uint8Array(65536);
+         for (let DC = 1; DC < 65536; DC++) void 0 !== oC.j[DC] && null !== this.get(DC) && (CC[DC] = 1);
+         return CC
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/229.js` (Changed code · before: `L297-L298` → after: `L6701-L6707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1eR6701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-535a03504ac7dbcceb99fe64f7f83dfe29a66a46b0d57f51830d5ac6c021ba1e) · [After (L6701-L6707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/229.js#L6701-L6707) · [Before (L297-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/229.js#L297-L298)

```diff
-       openCharacter(WW, iW) {
-         return this.characterScene.run((OW => OW.openCharacterPreview(WW, iW)))
+       drawPixel(CC, DC, lC, oC, aC, PC) {
+         const KC = function(CC, DC, lC) {
+             const oC = CC - DC + (CC - lC);
+             return Math.max(.65, Math.min(1.2, .97 + .055 * oC))
+           }(oC, aC === AC ? oC : aC, PC === AC ? oC : PC),
+           LC = this.get(lC);
+         CC[DC] = LC[0] * KC, CC[DC + 1] = LC[1] * KC, CC[DC + 2] = LC[2] * KC, CC[DC + 3] = 255
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/230.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/230.js` (42 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341)

#### 1. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L2)

```diff
- export const ids = [230];
+ export const ids = [230, 254];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L4)

```diff
-   37544: (WW, iW, OW) => {
+   38033: (CC, DC, lC) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L6)

```diff
-       default: () => Oi
+       capturePreviewPicture: () => VC,
+       holdPreviewsLow: () => AC.e,
+       openLiveFigure: () => OC,
+       pageRenderBackend: () => MC.E,
+       rasterNametag: () => fC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L8-L12` → after: `L12-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L12-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L12-L38) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L8-L12)

```diff
-     var mW = OW(62);
-     const EW = "newPlayerDeal",
-       NW = 36e5,
-       PW = [4, 12, 20, 20, 30];
-     const LW = 12 * NW;
+     var oC = lC(1370),
+       aC = lC(3766),
+       PC = lC(35897),
+       AC = lC(38036),
+       KC = lC(38044),
+       LC = lC(35877),
+       vC = lC(38047),
+       bC = lC(38131),
+       cC = lC(4980);
+     var hC = lC(4996);
+     var kC = lC(4985);
+     const QC = new(lC(38175).e)(new URL(lC.p + lC.u(40), lC.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var rC = lC(1907),
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L15` → after: `L41-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L41-L46) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L15)

```diff
-       return WW - LW
+       var DC;
+       EC || console.warn(`[loading-character] pictures are taken on the page, as their worker ${CC}`), EC = !0, null === (DC = RC) || void 0 === DC || DC.then((CC => {
+         CC.terminate()
+       }), (() => {})), RC = null;
+       for (const lC of nC.values()) lC("failed");
+       nC.clear()
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L18-L20` → after: `L49-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L49-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L49-L69) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L18-L20)

```diff
-     function wW(WW, iW, OW) {
-       const mW = cW(OW);
-       return iW >= mW && iW < OW && (null === WW.lastShownAt || WW.lastShownAt < mW)
+     function jC() {
+       return RC ??= (async () => {
+         const CC = await async function() {
+           return await QC.ready(), QC.start()
+         }(), DC = new Promise(((DC, lC) => {
+           CC.onmessage = lC => {
+             var oC;
+             let {
+               data: aC
+             } = lC;
+             "started" !== aC.type ? "failed" !== aC.type ? (null === (oC = nC.get(aC.id)) || void 0 === oC || oC(aC.url), nC.delete(aC.id)) : uC(`failed a picture (${aC.message})`) : DC(CC)
+           }, CC.onerror = CC => {
+             CC.preventDefault();
+             const DC = CC.message || "its script did not load or run";
+             uC(`stopped (${DC})`), lC(new Error(DC))
+           }
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L24-L59` → after: `L80-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L80-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L80-L86) · [Before (L24-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L24-L59)

```diff
-       const {
-         arrival: OW,
-         now: mW,
-         endsAt: EW,
-         playedOnDevice: LW
-       } = iW;
-       return !(mW >= EW || !LW) && (!(!wW(WW, mW, EW) && 0 !== WW.shownCount && null !== WW.lastShownAt) || "open" === OW && mW - WW.lastShownAt >= (cW = WW.shownCount, PW[Math.min(Math.max(cW, 1), PW.length) - 1] * NW));
-       var cW
-     }
-     var ZW = OW(327),
-       xW = OW(1556),
-       lW = OW(25),
-       AW = OW(3132),
-       bW = OW(4076),
-       jW = OW(4085),
-       UW = OW(2059),
- ... (20 more removed lines; see GitHub link above)
+       try {
+         performance.measure(CC, {
+           start: DC,
+           end: performance.now()
+         })
+       } catch {}
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L62-L111` → after: `L89-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L89-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L89-L194) · [Before (L62-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L62-L111)

```diff
-       let {
-         shownView: iW,
-         close: OW
-       } = WW;
-       const {
-         t: EW
-       } = (0, oW.B)(), NW = (0, HW.V)(), {
-         purchaseUnderWay: PW,
-         notice: LW,
-         needsLogin: cW,
-         buyPack: wW
-       } = (0, DW.g)("popup", ((WW, iW) => {
-         OW(!1), (0, uW.b)(WW, iW)
-       })), tW = null === NW;
-       (0, mW.useEffect)((() => {
-         tW && OW(!1)
- ... (34 more removed lines; see GitHub link above)
+       const DC = Math.min(CC.width, Math.round(CC.height * cC.g));
+       return {
+         canvas: CC,
+         x: Math.round((CC.width - DC) / 2),
+         width: DC
+       }
+     }
+ 
+     function UC(CC, DC, lC, oC) {
+       return new Promise((aC => {
+         let PC = !1;
+         const KC = oC => {
+           (0, AC.c)((() => {
+             if (!DC() || !CC.isConnected) return void aC();
+             const AC = ZC(CC),
+               LC = TC(AC);
+ ... (90 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L116-L117` → after: `L199-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L199-L200) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L116-L117)

```diff
-         arm: iW,
-         children: OW
+         canvas: DC,
+         width: lC
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L119-L121` → after: `L202-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L202-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L202-L207) · [Before (L119-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L119-L121)

```diff
-       return (0, mW.useEffect)((() => {
-         (0, HW.P)(!0)
-       }), []), (0, HW.W)(iW, "popup"), OW
+       if (0 === lC || 0 === DC.height) return null;
+       const oC = Math.min(1, SC / DC.height);
+       return {
+         width: Math.max(1, Math.round(lC * oC)),
+         height: Math.max(1, Math.round(DC.height * oC))
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L125-L133` → after: `L211-L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L211-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L211-L262) · [Before (L125-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L125-L133)

```diff
-       let iW = null;
-       MW.NotificationProvider.showCustomPopup({
-         body: OW => (0, VW.jsx)(fW, {
-           arm: WW.arm,
-           children: (0, VW.jsx)(pW, {
-             shownView: WW,
-             close: WW => {
-               iW ??= WW, OW()
-             }
+       const DC = TC(CC);
+       if (null === DC) return null;
+       const {
+         canvas: lC,
+         x: oC,
+         width: aC
+       } = CC, PC = document.createElement("canvas");
+       PC.width = DC.width, PC.height = DC.height;
+       const AC = PC.getContext("2d", {
+         willReadFrequently: !0
+       });
+       return AC ? (AC.drawImage(lC, oC, 0, aC, lC.height, 0, 0, PC.width, PC.height), function(CC) {
+         for (let DC = 3; DC < CC.length; DC += 4)
+           if (0 !== CC[DC]) return !0;
+         return !1
+       }(AC.getImageData(0, 0, PC.width, PC.height).data) ? PC.toDataURL("image/webp", .85) : null) : null
+ ... (36 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L135-L141` → after: `L264-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L264-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L264-L386) · [Before (L135-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L135-L141)

```diff
-         }),
-         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
-         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
-         unlockPointerKey: "NewPlayerDealPopup"
-       }).getResult().then((OW => {
-         (0, HW.P)(!1), !1 !== iW && "notificationTornDown" !== OW && (0, HW.L)("new_player_deal.close", (0, gW.b)(WW.arm, "popup"))
-       }))
+         };
+       let xC = null,
+         nC = null;
+       const wC = (CC, DC) => {
+           (0, hC.l)((() => kC ? {
+             dx: 0,
+             dy: 0
+           } : CC()), ((CC, DC) => {
+             kC || EC(CC, DC)
+           }), AC.c, (() => {
+             kC || DC()
+           }))
+         },
+         uC = async () => {
+           const CC = cC.dev.canvas(),
+             DC = await (oC = () => CC.isConnected && function(CC) {
+ ... (107 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L148-L149` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L389) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L148-L149)

```diff
-     function GW(WW) {
-       const iW = Date.now() + RW;
+     function VC(CC, DC) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L151-L152` → after: `L391-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L391-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L391-L396) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L151-L152)

```diff
-         const mW = () => {
-           WW() ? (0, TW.g)() || MW.NotificationProvider.hasPopup() || (0, yW.m)() || (0, HW.z)() || null !== lW.d.get("openEverythingMenuName") ? Date.now() > iW ? OW(!1) : setTimeout(mW, qW) : OW(!0) : OW(!1)
+         const oC = aC => {
+           (0, AC.c)((() => {
+             if (!DC()) return void lC(null);
+             const PC = CC.isConnected ? dC(ZC(CC)) : null;
+             null !== PC || aC <= 1 || !CC.isConnected ? lC(PC) : oC(aC - 1)
+           }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L154` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L398) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L154)

```diff
-         mW()
+         oC(qC)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L157-L159` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L401) · [Before (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L157-L159)

```diff
-     const IW = "newPlayerDealPointerDeferred_";
-     let aW = !1,
-       rW = null;
+     let HC = null;
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L162-L163` → after: `L404-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L404-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L404-L420) · [Before (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L162-L163)

```diff
-       var OW;
-       return (null === (OW = rW) || void 0 === OW ? void 0 : OW.accountId) === iW && rW.shownCount === WW.shownCount
+       let {
+         canvas: lC,
+         x: oC,
+         width: aC
+       } = CC;
+       if (0 === aC || 0 === lC.height) return null;
+       if (HC ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === HC) return null;
+       const PC = HC.canvas;
+       PC.height = Math.min(lC.height, DC), PC.width = Math.max(1, Math.round(aC * PC.height / lC.height));
+       const AC = HC;
+       return AC.imageSmoothingQuality = "high", AC.drawImage(lC, oC, 0, aC, lC.height, 0, 0, PC.width, PC.height), {
+         cols: PC.width,
+         rows: PC.height,
+         pixels: AC.getImageData(0, 0, PC.width, PC.height).data
+ ... (1 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L166-L167` → after: `L423-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L423-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L423-L426) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L166-L167)

```diff
-     function FW(WW, iW, OW) {
-       return !!zW(iW, OW) && (rW = null, (0, HW.E)(OW), CW(WW), !0)
+     function mC(CC) {
+       for (let DC = 3; DC < CC.length; DC += 4)
+         if (0 !== CC[DC]) return !0;
+       return !1
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L169-L191` → after: `L428-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L428-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L428-L450) · [Before (L169-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L169-L191)

```diff
-     async function QW(WW, iW, OW, mW) {
-       if (aW) return !1;
-       let EW;
-       aW = !0;
-       try {
-         EW = await async function(WW) {
-           const {
-             newPlayerDeal: iW,
-             counted: OW
-           } = await (0, sW.postJsonWithMetricsCookiesAndJsonResponse)(`${kW.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
-             shownCount: WW
-           }, {
-             retries: 1
-           });
-           return {
-             newPlayerDeal: iW,
- ... (7 more removed lines; see GitHub link above)
+     async function fC(CC) {
+       var DC;
+       await bC.k.load();
+       const lC = {
+           name: CC.name,
+           info: null,
+           colour: null !== (DC = CC.nameColour) && void 0 !== DC ? DC : "default",
+           ranks: CC.ranks,
+           effects: [],
+           health: null,
+           rL: null,
+           hideNameSeed: null,
+           player: !CC.isYou && void 0 === CC.relation
+         },
+         oC = document.createElement("canvas");
+       oC.getContext("2d", {
+ ... (7 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L198` → after: `L453-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L453-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L453-L460) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L198)

```diff
-     let Wi = null;
+   },
+   35903: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => KC,
+       d: () => aC,
+       h: () => cC
+     });
+     var oC = lC(1811);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L200` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L462) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L200)

```diff
-     function ii(WW, iW, OW, EW, NW) {
+     function aC(CC) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L202-L243` → after: `L464-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L464-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L464-L485) · [Before (L202-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L202-L243)

```diff
-       const {
-         gameState: LW
-       } = (0, lW.p)(["gameState"]), xW = "landingPage" === LW, {
-         pointing: AW
-       } = (0, YW.f)(), bW = (0, mW.useRef)(AW);
-       bW.current = AW;
-       const jW = (0, mW.useRef)(WW);
-       jW.current = WW;
-       const kW = (0, mW.useRef)(iW);
-       kW.current = iW;
-       const sW = (0, mW.useRef)(OW);
-       sW.current = OW;
-       const [MW, yW] = (0, mW.useState)(null), TW = (0, mW.useRef)(0), JW = (0, mW.useRef)(0), hW = (0, mW.useRef)(!1), HW = (0, mW.useCallback)((WW => {
-         "open" === function(WW) {
-           const iW = WW ? (0, SW.getVisitSessionId)() : (0, SW.peekVisitSessionId)(),
-             OW = null !== iW && iW === Wi ? "return" : "open";
- ... (26 more removed lines; see GitHub link above)
+       return {
+         ...KC.store,
+         yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
+       }
+     }
+     const PC = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       AC = {
+         ...PC,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L245-L274` → after: `L487-L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L487-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L487-L575) · [Before (L245-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L245-L274)

```diff
-       }), [xW, nW, HW]);
-       const uW = null !== WW && null !== EW && null === NW;
-       (0, mW.useEffect)((() => {
-         if (null === MW || !uW || JW.current >= MW.seq) return;
-         const WW = () => TW.current === MW.seq && "landingPage" === lW.d.get("gameState"),
-           iW = setTimeout((() => {
-             const iW = jW.current,
-               OW = kW.current;
-             if (null === iW || null === OW || !WW()) return;
-             JW.current = MW.seq;
-             const mW = Date.now(),
-               NW = zW(OW, EW);
-             if (!(NW || tW(OW, {
-                 arrival: MW.kind,
-                 now: mW,
-                 endsAt: iW.endsAt,
- ... (14 more removed lines; see GitHub link above)
+       };
+ 
+     function LC(CC, DC) {
+       CC instanceof Promise ? CC.then(DC).catch((CC => {
+         console.error("Couldn't open the preview", CC)
+       })) : DC(CC)
+     }
+     class vC {
+       constructor(CC) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
+           this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
+         }))
+       }
+       show(CC) {
+         var DC;
+         this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
+ ... (73 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L276` → after: `L577-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L577-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L577-L628) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L276)

```diff
-       }), [MW, uW, EW])
+         return this.host
+       }
+       openMob(CC) {
+         return new vC(this.current().openMob(CC))
+       }
+       openPet(CC) {
+         return new vC(this.current().openPet(CC))
+       }
+       openMobLineup(CC) {
+         return new vC(this.current().openMobLineup(CC))
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(CC, DC) {
+         return new bC(this.current().openCharacter(CC, DC))
+ ... (36 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L279` → after: `L640-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L640-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L640-L668) · [Before (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L279)

```diff
-     function Oi() {
+     function PC(CC, DC, lC) {
+       let [PC, AC] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [CC, DC], KC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : oC, LC = Math.min(Number.isFinite(lC) && lC > 0 ? lC : 1, aC);
+       const vC = Math.max(0, PC, CC) * Math.max(0, AC, DC) * LC * LC;
+       return vC > KC && (LC *= Math.sqrt(KC / vC)), [Math.max(1, Math.floor(Math.max(0, CC) * LC)), Math.max(1, Math.floor(Math.max(0, DC) * LC))]
+     }
+   },
+   35877: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => oC,
+       f: () => cC,
+       j: () => bC
+     });
+     const oC = .01,
+       aC = .08,
+       PC = .01,
+       AC = 5,
+ ... (13 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L281-L365` → after: `L670-L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L670-L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L670-L715) · [Before (L281-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L281-L365)

```diff
-         userContext: WW
-       } = (0, hW.e)(), iW = (0, AW.usePurchasesAllowed)(), [OW, NW] = (0, mW.useState)(nW.n);
-       (0, mW.useEffect)((() => (NW((0, nW.n)()), (0, nW.r)(NW))), []);
-       const PW = (0, HW.e)(WW);
-       ! function(WW, iW, OW) {
-         const [NW, PW] = (0, mW.useState)(0);
-         (0, mW.useEffect)((() => {
-           if (!iW || null === WW) return;
-           if (null !== OW) return void(0, HW.O)(WW, (0, nW.g)());
-           if (null !== (0, HW.l)(WW)) return;
-           let mW, NW = !1;
-           return (0, jW.getBillingClient)().getOfferings(EW).then((iW => {
-             let {
-               offering: OW
-             } = iW;
-             (0, HW.O)(WW, null === OW ? [] : OW.packages.filter(bW.isPricedPackage))
- ... (69 more removed lines; see GitHub link above)
+         canvas: DC
+       } = CC;
+       let lC = null;
+       const oC = CC => {
+           var oC;
+           lC = {
+             pointer: CC.pointerId,
+             x: CC.clientX,
+             y: CC.clientY
+           }, null === (oC = DC.setPointerCapture) || void 0 === oC || oC.call(DC, CC.pointerId)
+         },
+         PC = DC => {
+           var oC;
+           const aC = CC.orbit;
+           if ((null === (oC = lC) || void 0 === oC ? void 0 : oC.pointer) !== DC.pointerId || null === aC) return;
+           const PC = DC.clientX - lC.x,
+ ... (30 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L368` → after: `L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L718) · [Before (L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L368)

```diff
-   35277: (WW, iW, OW) => {
+   38036: (CC, DC, lC) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L371` → after: `L721-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L721-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L721-L727) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L371)

```diff
-       d: () => jW
+       e: () => bC,
+       h: () => kC,
+       l: () => cC,
+       m: () => iC,
+       q: () => QC,
+       s: () => rC,
+       w: () => hC
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L373-L384` → after: `L729-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L729-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L729-L743) · [Before (L373-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L373-L384)

```diff
-     OW(35279);
-     var mW = OW(62),
-       EW = OW(1089),
-       NW = OW.n(EW),
-       PW = OW(1172),
-       LW = OW(1532),
-       cW = OW(3582),
-       wW = OW(1391),
-       tW = OW(3291),
-       ZW = OW(4147),
-       xW = OW(3147),
-       lW = OW(1283);
+     const oC = 30,
+       aC = 4;
+     let PC = 0,
+       AC = !1,
+       KC = !1,
+       LC = Number.NEGATIVE_INFINITY,
+       vC = [];
+ 
+     function bC() {
+       0 === PC && (AC = !1, KC = !1), PC++;
+       let CC = !1;
+       return () => {
+         CC || (CC = !0, PC--)
+       }
+     }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L387-L398` → after: `L746-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L746-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L746-L750) · [Before (L387-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L387-L398)

```diff
-       let {
-         endsAt: iW,
-         className: OW
-       } = WW;
-       return (0, lW.jsxs)("span", {
-         className: NW()("NewPlayerDealClock", OW),
-         children: [(0, lW.jsx)(wW.c, {
-           name: "hourglass"
-         }), (0, lW.jsx)(cW.f, {
-           toTime: iW
-         })]
-       })
+       CC && (KC = !0)
+     }
+ 
+     function hC() {
+       return KC
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L402-L452` → after: `L754-L758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L754-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L754-L758) · [Before (L402-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L402-L452)

```diff
-       let {
-         offered: iW,
-         needsLogin: OW,
-         busy: mW,
-         highlight: EW,
-         onBuy: cW
-       } = WW;
-       const {
-         t: wW
-       } = (0, PW.B)(), {
-         pack: AW
-       } = iW, bW = (0, ZW.e)(iW.package);
-       return (0, lW.jsxs)("div", {
-         className: NW()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: EW
-         }),
- ... (35 more removed lines; see GitHub link above)
+       AC = CC
+     }
+ 
+     function QC() {
+       return PC > 0
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L456-L489` → after: `L762-L779`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L762-L779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L762-L779) · [Before (L456-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L456-L489)

```diff
-       let {
-         view: iW,
-         needsLogin: OW,
-         busy: EW,
-         highlight: LW,
-         onBuy: cW
-       } = WW;
-       const {
-         t: wW
-       } = (0, PW.B)();
-       return (0, lW.jsxs)("div", {
-         className: NW()("NewPlayerDealPacks", iW.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [iW.packs.map(((WW, iW) => (0, lW.jsxs)(mW.Fragment, {
-           children: [iW > 0 && (0, lW.jsx)("div", {
-             className: "NewPlayerDealDivider",
-             "aria-hidden": !0,
- ... (18 more removed lines; see GitHub link above)
+       return !(PC > 0 && (AC || CC - LC < 1e3 / oC - aC)) && (LC = CC, !0)
+     }
+ 
+     function yC(CC) {
+       return vC.push(CC), () => {
+         vC = vC.filter((DC => DC !== CC))
+       }
+     }
+ 
+     function iC() {
+       if (0 === vC.length) return;
+       const CC = vC;
+       vC = [];
+       for (const lC of CC) try {
+         lC()
+       } catch (DC) {
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L492` → after: `L782-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L782-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L782-L785) · [Before (L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L492)

```diff
-   35285: (WW, iW, OW) => {
+   38369: (CC, DC, lC) => {
+     function oC(CC) {
+       return "fetch" === CC || "timeout" === CC || "integrity" === CC ? "download" : "browser"
+     }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L494-L495` → after: `L787-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L787-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L787-L794) · [Before (L494-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L494-L495)

```diff
-       c: () => TW,
-       g: () => hW
+       b: () => aC,
+       d: () => LC,
+       e: () => bC,
+       f: () => KC,
+       j: () => AC,
+       l: () => vC,
+       o: () => oC,
+       r: () => PC
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L497-L517` → after: `L796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L796) · [Before (L497-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L497-L517)

```diff
-     OW(35279);
-     var mW = OW(4139),
-       EW = OW(1556),
-       NW = OW(3132),
-       PW = OW(4126),
-       LW = OW(4105),
-       cW = OW(4132),
-       wW = OW(4085),
-       tW = OW(1172),
-       ZW = OW(1422),
-       xW = OW(1107),
-       lW = OW(1532),
-       AW = OW(1391),
-       bW = OW(3291),
-       jW = OW(3697),
-       UW = OW(3559),
- ... (5 more removed lines; see GitHub link above)
+     const aC = "https://discord.gg/playbloxd";
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L520-L523` → after: `L799-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L799-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L799-L823) · [Before (L520-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L520-L523)

```diff
-       null !== WW && (0, UW.v)(WW) || ((0, EW.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${iW.pack.packageId}`
-       }), null !== WW && (0, UW.D)(WW), TW(iW.pack.gems))
+       return "download" === CC ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === CC || "noContext" === CC || "graphicsLost" === CC ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${CC}Title`,
+         help: `wasmUnsupported:${CC}Help${DC?"App":""}`,
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+ ... (9 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L526-L543` → after: `L826-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L826-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L826-L830) · [Before (L526-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L526-L543)

```diff
-     function yW(WW, iW, OW) {
-       const EW = (0, UW.e)(iW);
-       switch (WW.kind) {
-         case "completed":
-           YW(EW, OW);
-           break;
-         case "pending":
-           NW = WW.intentId, PW = () => {
-             jW.j.refresh(), YW(EW, OW)
-           }, SW || (SW = !0, KW.listen()), KW.follow(NW, PW);
-           break;
-         case "unknownPackage":
-           (0, UW.T)(iW, null);
-           break;
-         case "failed":
-           WW.errorKey === mW.b.newPlayerDealUnavailable && (0, UW.T)(iW, null)
- ... (2 more removed lines; see GitHub link above)
+     function AC(CC, DC) {
+       return {
+         ...PC(CC, DC),
+         help: DC ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${CC}StillHelp`
+       }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L547-L554` → after: `L834-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L834-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L834-L842) · [Before (L547-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L547-L554)

```diff
-       ZW.NotificationProvider.showCustomPopup({
-         body: iW => (0, MW.jsx)(JW, {
-           gems: WW,
-           close: iW
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${CC}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L557-L581` → after: `L845-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L845-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L845-L856) · [Before (L557-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L557-L581)

```diff
-     function JW(WW) {
-       let {
-         gems: iW,
-         close: OW
-       } = WW;
-       const {
-         t: mW
-       } = (0, tW.B)();
-       return (0, MW.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, MW.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, MW.jsx)(AW.c, {
-             name: "circle-check"
-           }), (0, MW.jsx)(bW.c, {
-             amount: iW
- ... (9 more removed lines; see GitHub link above)
+     function LC(CC, DC) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: DC ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: CC.code
+         },
+         discordLink: DC,
+         confirm: "general:reload",
+         cancel: "general:back"
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L584-L592` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L859) · [Before (L584-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L584-L592)

```diff
-     function hW(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : PW.b;
-       const {
-         userContext: OW
-       } = (0, xW.e)(), {
-         purchaseUnderWay: mW,
-         notice: EW,
-         buy: cW
-       } = (0, LW.b)(iW), wW = (0, kW.n)(), tW = OW.mayBuy() || (0, NW.guestsMayBuy)(), ZW = null === wW ? !tW : wW.guest && !OW.isLoggedIn();
+     function vC() {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L594-L611` → after: `L861-L881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L861-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L861-L881) · [Before (L594-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L594-L611)

```diff
-         purchaseUnderWay: mW,
-         notice: EW,
-         needsLogin: ZW,
-         buyPack: function(mW, EW) {
-           (0, UW.L)("new_player_deal.buy", (0, sW.b)(mW.arm, WW, EW.pack.packageId)), null === wW ? cW(function(WW) {
-             return {
-               sku: WW.pack.packageId,
-               tier: WW.tier,
-               amount: WW.pack.gems,
-               bonusPercent: 0,
-               package: WW.package
-             }
-           }(EW), null, {
-             followPending: !1
-           }).then((WW => {
-             yW(WW, OW, EW)
- ... (2 more removed lines; see GitHub link above)
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
+       }
+     }
+ 
+     function bC(CC, DC, lC) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: lC ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+ ... (5 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/230.js` (Changed code · before: `L615` → after: `L885-L966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-6399641beb4e7a5eb4b0556a595dd64b44900e4801d860bb255801d221982341) · [After (L885-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/230.js#L885-L966) · [Before (L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/230.js#L615)

```diff
-   35279: () => {}
+   38175: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => aC
+     });
+     const oC = {
+       wait: function(CC) {
+         return new Promise((DC => {
+           setTimeout(DC, CC)
+         }))
+       },
+       stallMs: 2e4
+     };
+     class aC {
+       constructor(CC) {
+         let DC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oC;
+ ... (66 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/231.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/231.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L4-L7)

```diff
-   35307: (WW, iW, OW) => {
-     OW.d(iW, {
-       c: () => EW,
-       g: () => NW
+   38463: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       GiftOpening: () => PD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L9-L23` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L8-L27) · [Before (L9-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L9-L23)

```diff
-     var mW = OW(4431);
- 
-     function EW() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const WW = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const iW = new BroadcastChannel(mW.m);
-         iW.postMessage({
-           stored: WW
-         }), iW.close()
-       } catch {
-         return null
-       }
-       return WW
-     }
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(1312),
+       KC = lC(22),
+       LC = lC(1727),
+       vC = lC(35897),
+       bC = lC(5584),
+       cC = lC(1700),
+       hC = lC(1581),
+       kC = lC(3511),
+       QC = lC(3894),
+       rC = lC(3468),
+       yC = lC(1228),
+       iC = lC(4576),
+       XC = lC(1431);
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L26-L46` → after: `L30-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L30-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L30-L92) · [Before (L26-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L26-L46)

```diff
-       const iW = "object" === typeof WW && null !== WW ? WW.stored : null;
-       return "string" === typeof iW ? iW : null
-     }
-   },
-   35303: (WW, iW, OW) => {
-     OW.d(iW, {
-       b: () => PW,
-       e: () => EW,
-       h: () => NW
-     });
-     var mW = OW(4431);
-     async function EW(WW, iW, OW) {
-       let EW = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const NW = PW(await WW.getItem(mW.h, iW));
-       if (null === NW || EW()) return null;
-       const LW = await WW.getItem(mW.l, iW);
- ... (5 more removed lines; see GitHub link above)
+       let {
+         wrap: DC,
+         className: lC,
+         rootRef: oC,
+         bodyRef: aC,
+         lidRef: AC,
+         seamRef: KC
+       } = CC;
+       const LC = RC[DC];
+       return (0, XC.jsxs)("div", {
+         className: PC()("GiftBox", `GiftBoxWrap_${DC}`, lC),
+         ref: oC,
+         children: [(0, XC.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, XC.jsxs)("div", {
+           className: "GiftBoxBody",
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L50-L53` → after: `L99-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L99-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L99-L107) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L50-L53)

```diff
-     function NW(WW) {
-       return (0, mW.t)() ? Promise.resolve(null) : EW(WW, !1, (WW => {
-         console.error("Error removing temporary texture pack: ", WW)
-       }), mW.t)
+     function uC(CC, DC) {
+       const [lC] = DC.cosmeticPacks;
+       return void 0 !== lC ? (0, wC.m)(lC) : DC.superDays > 0 ? CC("paymentHistory:superRankDays", {
+         count: DC.superDays
+       }) : DC.hyperDays > 0 ? CC("paymentHistory:hyperRankDays", {
+         count: DC.hyperDays
+       }) : CC("paymentHistory:premiumCurrency", {
+         count: DC.premiumCurrency
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L57-L64` → after: `L111-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L111-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L111-L124) · [Before (L57-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L57-L64)

```diff
-       if ("object" !== typeof WW || null === WW) return null;
-       const iW = WW.metaData;
-       return "object" !== typeof iW || null === iW || "string" !== typeof iW.id ? null : WW
-     }
-   },
-   54820: (WW, iW, OW) => {
-     function mW(WW) {
-       return null === WW.gameSource ? "player" : "customGame"
+       var DC, lC;
+       const {
+         t: oC
+       } = (0, AC.E)(), aC = nC.m.find((DC => DC.id === CC.message));
+       return {
+         message: void 0 === aC ? null : oC(aC.key, {
+           name: CC.recipientName,
+           level: null !== (DC = CC.senderLevel) && void 0 !== DC ? DC : 1,
+           tier: null !== (lC = CC.tierLabel) && void 0 !== lC ? lC : ""
+         }),
+         level: null === CC.senderLevel || "levelFlex" === (null === aC || void 0 === aC ? void 0 : aC.kind) ? null : oC("giftOpening:gifterLevel", {
+           level: CC.senderLevel
+         })
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L75` → after: `L128-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L128-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L128-L152) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L75)

```diff
-       return "" === WW || "string" === typeof WW && EW.test(WW)
+       let {
+         gift: DC,
+         shown: lC
+       } = CC;
+       const {
+         t: oC
+       } = (0, AC.E)(), {
+         message: aC,
+         level: KC
+       } = jC(DC);
+       return (0, XC.jsxs)("div", {
+         className: PC()("GiftOpeningCard", {
+           GiftOpeningCardShown: lC
+         }),
+         children: [(0, XC.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+ ... (9 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L79-L89` → after: `L156-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L156-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L156-L172) · [Before (L79-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L79-L89)

```diff
-       return "object" === typeof WW && null !== WW && ("earth" === WW.type || Object.entries(WW).every((WW => {
-         let [iW, OW] = WW;
-         return "type" === iW || NW(OW)
-       })))
-     }
-     const LW = /(?:src|image|image-set|cross-fade)\(/i,
-       cW = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
-       wW = /url\(/gi,
-       tW = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
-       ZW = new Set([...tW.map((WW => new URL(WW).origin)), "https://fonts.gstatic.com"]),
-       xW = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
+       let {
+         gift: DC
+       } = CC;
+       const {
+         message: lC,
+         level: oC
+       } = jC(DC);
+       return (0, XC.jsxs)(XC.Fragment, {
+         children: [null !== lC && (0, XC.jsx)("div", {
+           className: "GiftOpeningIntroMessage SmallTextLight",
+           children: `"${lC}"`
+         }), null !== oC && (0, XC.jsx)("div", {
+           className: "GiftOpeningIntroLevel SmallTextBold",
+           children: oC
+         })]
+       })
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L92-L110` → after: `L175-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L175-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L175-L214) · [Before (L92-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L92-L110)

```diff
-       var iW, OW;
-       if (WW.includes("\\") || LW.test(WW)) return !0;
-       const mW = [...WW.matchAll(cW)];
-       return mW.length !== (null !== (iW = null === (OW = WW.match(wW)) || void 0 === OW ? void 0 : OW.length) && void 0 !== iW ? iW : 0) || !mW.every((WW => {
-         var iW, OW, mW;
-         let {
-           groups: EW
-         } = WW;
-         return function(WW) {
-           try {
-             return tW.every((iW => {
-               const OW = new URL(WW, iW);
-               return "data:" === OW.protocol || ZW.has(OW.origin) || xW.has(OW.href)
-             }))
-           } catch {
-             return !1
- ... (3 more removed lines; see GitHub link above)
+       let {
+         gift: DC,
+         preview: lC,
+         analyticsValue: oC,
+         onReplay: aC,
+         onClose: PC
+       } = CC;
+       const {
+         t: vC
+       } = (0, AC.E)(), {
+         gameState: bC
+       } = (0, KC.n)(["gameState"]), kC = !lC && DC.items.cosmeticPacks.length > 0 && !(0, KC.f)(bC);
+       return (0, XC.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [lC && (0, XC.jsxs)(cC.f, {
+           className: "GiftOpeningButton",
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L113-L117` → after: `L234-L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L234-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L234-L235) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L113-L117)

```diff
-     function AW(WW) {
-       var iW, OW, mW, EW, LW, cW, wW;
-       const tW = [...Object.values(null !== (iW = WW.textureOverrides) && void 0 !== iW ? iW : {}), ...Object.values(null !== (OW = WW.modelOverrides) && void 0 !== OW ? OW : {})],
-         ZW = [...Object.values(null !== (mW = null === (EW = WW.customCss) || void 0 === EW ? void 0 : EW.fontFaces) && void 0 !== mW ? mW : {}), ...Object.values(null !== (LW = null === (cW = WW.customCss) || void 0 === cW ? void 0 : cW.classStyles) && void 0 !== LW ? LW : {})]. … [truncated]
-       return !tW.every(NW) || !Object.values(null !== (wW = WW.skyBoxes) && void 0 !== wW ? wW : {}).every(PW) || ZW.some((WW => "string" === typeof WW && lW(WW)))
+     function MC(CC, DC) {
+       return "sting" === CC ? UC[DC] : TC[CC]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L121-L132` → after: `L239-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L239-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L239-L401) · [Before (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L121-L132)

```diff
-       if (null === WW || "player" === iW || !AW(WW)) return WW;
-       const OW = {
-         ...WW
-       };
-       return WW.textureOverrides && (OW.textureOverrides = UW(WW.textureOverrides, NW, "texture")), WW.modelOverrides && (OW.modelOverrides = UW(WW.modelOverrides, NW, "model")), WW.skyBoxes && (OW.skyBoxes = UW(WW.skyBoxes, PW, "sky")), WW.customCss && (OW.customCss = function(W … [truncated]
-         const iW = WW => UW(WW, (WW => "string" === typeof WW && !lW(WW)), "CSS"),
-           {
-             fontFaces: OW,
-             classStyles: mW
-           } = jW(WW) ? WW : {},
-           EW = {};
-         for (const [NW, PW] of Object.entries(jW(mW) ? mW : {})) EW[NW] = iW(PW);
+       let lC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         ZC.e.play(MC(CC, DC), dC[CC]).rate(Math.pow(2, 2 * lC / 12))
+       } catch (oC) {
+         console.warn("[gift-opening] a sound failed to play", oC)
+       }
+     }
+     const eC = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class qC {
+       constructor(CC, DC) {
+         this.parts = CC, this.options = DC, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(CC) {
+         this.phase = CC, this.options.onPhase(CC)
+       }
+       at(CC, DC) {
+ ... (147 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L134-L135` → after: `L403-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L403-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L403-L504) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L134-L135)

```diff
-           fontFaces: (Array.isArray(OW) ? OW : []).map(iW),
-           classStyles: EW
+           x: CC.left + CC.width / 2,
+           y: CC.top + .45 * CC.height,
+           floorY: CC.bottom
+         }
+       }
+       burst(CC) {
+         const {
+           timeline: DC,
+           tier: lC,
+           fx: oC
+         } = this.options;
+         if (this.popped) return;
+         this.popped = !0, this.markOpened();
+         const aC = DC => Math.max(0, DC - CC),
+           PC = {
+             duration: 620,
+ ... (86 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L137` → after: `L506-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L506-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L506-L566) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L137)

```diff
-       }(WW.customCss)), OW
+         IC("pop", lC), IC("sparkle", lC, 2);
+         const {
+           x: AC,
+           y: KC,
+           floorY: LC
+         } = this.boxCentre();
+         null === oC || void 0 === oC || oC.burst(AC, KC, DC.burstParticles, LC), this.at(aC(DC.revealAt), (() => {
+           this.reveal()
+         })), this.at(aC(DC.cardAt), (() => {
+           this.setPhase("card")
+         })), this.at(aC(DC.buttonsAt), (() => {
+           this.setPhase("done")
+         }))
+       }
+       reveal() {
+         const {
+ ... (45 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L141` → after: `L615-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L615-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L615-L640) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L141)

```diff
-       return "object" === typeof WW && null !== WW && !Array.isArray(WW)
+       const DC = FC[CC];
+       return {
+         ...DC,
+         burstAt: DC.chargeMs + DC.hitStopMs
+       }
+     }
+     const OC = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function VC(CC, DC, lC) {
+       const oC = document.createElement("canvas"),
+         aC = Math.ceil(CC * DC);
+       oC.width = aC, oC.height = aC;
+ ... (10 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L145-L160` → after: `L644-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L644-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L644-L672) · [Before (L145-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L145-L160)

```diff
-       const mW = Object.entries(jW(WW) ? WW : {}),
-         EW = mW.filter((WW => {
-           let [, OW] = WW;
-           return !iW(OW)
-         }));
-       if (EW.length > 0) {
-         const WW = EW.map((WW => {
-           let [iW] = WW;
-           return iW
-         }));
-         console.warn(`Ignoring a custom game texture pack's ${OW} files that name another site: ${WW.join(", ")}`)
-       }
-       return Object.fromEntries(mW.filter((WW => {
-         let [, OW] = WW;
-         return iW(OW)
-       })))
+       return VC(14, lC, ((lC, oC) => {
+         lC.fillStyle = DC, lC.fillRect(0, 0, oC, oC), lC.fillStyle = CC, lC.fillRect(0, 0, oC, .35 * oC)
+       }))
+     }
+ 
+     function mC(CC, DC) {
+       return VC(18, DC, ((DC, lC) => {
+         DC.fillStyle = CC, DC.beginPath(), DC.moveTo(lC / 2, 0), DC.lineTo(.85 * lC, .55 * lC), DC.lineTo(lC / 2, lC), DC.lineTo(.2 * lC, .45 * lC), DC.closePath(), DC.fill(), DC.fillStyle = "rgba(255,255,255,0.55)", DC.beginPath(), DC.moveTo(lC / 2, 0), DC.lineTo(.6 * lC, .5 * l … [truncated]
+       }))
+     }
+ 
+     function fC(CC, DC) {
+       return VC(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, DC, ((DC, lC) => {
+         const oC = lC / 2;
+         DC.fillStyle = CC, DC.beginPath();
+         for (let CC = 0; CC < 10; CC++) {
+ ... (13 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L180-L181` → after: `L675-L685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L675-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L675-L685) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L180-L181)

```diff
-       pack: null,
-       gameSource: null
+       classic: CC => [HC("#e63946", CC), HC("#ffffff", CC), HC("#ffd166", CC), HC("#2a9d8f", CC), fC("#ffd166", CC, 14)],
+       blocks: CC => [WC("#6abe30", "#8a5a33", CC), WC("#8a5a33", "#6d4426", CC), WC("#9da3a6", "#7b8083", CC), WC("#7ff3f0", "#3fb7c0", CC)],
+       gems: CC => [mC("#b673ff", CC), mC("#ff7ad9", CC), mC("#6fe0ff", CC), mC("#ffffff", CC)],
+       stars: CC => [fC("#fff6b0", CC), fC("#ffffff", CC, 14), fC("#9fd0ff", CC, 12), GC("#9fd0ff", CC, 16)],
+       legend: CC => [HC("#ffc83d", CC), HC("#ff5d8f", CC), HC("#5ab8ff", CC), HC("#7cf29a", CC), fC("#ffc83d", CC), fC("#fff4c2", CC, 14)],
+       sweater: CC => [GC("#ffffff", CC, 18), GC("#dff3ff", CC, 12), fC("#ffffff", CC, 12)],
+       festive: CC => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((DC => function(CC, DC) {
+         return VC(26, DC, ((DC, lC) => {
+           DC.font = `${Math.round(.8*lC)}px sans-serif`, DC.textAlign = "center", DC.textBaseline = "middle", DC.fillText(CC, lC / 2, lC / 2 + .05 * lC)
+         }))
+       }(DC, CC)))
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L184-L185` → after: `L755-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L755-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L755-L766) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L184-L185)

```diff
-       constructor(WW) {
-         this.host = WW, this.ready = void 0, this.state = lW, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       constructor(CC, DC) {
+         var lC, oC, aC;
+         this.canvas = CC, this.options = DC, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const DC = Math.min(CC - this.lastAt, 50);
+           this.lastAt = CC, this.spawnLingering(DC), this.step(DC), this.draw();
+           const lC = CC < this.embersUntil || CC < this.rainUntil;
+           this.frame = this.particles.length > 0 || lC ? requestAnimationFrame(this.jc) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = CC.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, DC.phone ? 1.5 : 2), this.sprites = (lC = DC.wrap, oC = OC[DC.tier], aC = this.scale, {
+           burst: gC[lC](aC),
+           spark: GC(oC, aC),
+           rain: [fC("#ffc83d", aC, 16), HC("#ffc83d", aC), HC("#fff1b8", aC)]
+         }), this.resize()
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L187-L190` → after: `L768-L773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L768-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L768-L773) · [Before (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L187-L190)

```diff
-       readyWithin(WW) {
-         return Promise.race([this.ready, new Promise((iW => {
-           setTimeout(iW, WW)
-         }))])
+       resize() {
+         const {
+           clientWidth: CC,
+           clientHeight: DC
+         } = this.canvas;
+         this.canvas.width = Math.round(CC * this.scale), this.canvas.height = Math.round(DC * this.scale)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L192-L193` → after: `L775-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R775) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L775-L776) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L192-L193)

```diff
-       current() {
-         return this.state
+       count(CC) {
+         return Math.round(this.options.phone ? CC / 2 : CC)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L195-L198` → after: `L778-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L778-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L778-L813) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L195-L198)

```diff
-       playerState() {
-         return {
-           pack: this.playerPack,
-           gameSource: null
+       add(CC) {
+         this.particles.push({
+           motion: "fall",
+           qJ: 0,
+           vy: 0,
+           gravity: 0,
+           drag: 0,
+           rotation: Math.random() * Math.PI * 2,
+           spin: 0,
+           flutterSpeed: 0,
+           fromX: CC.x,
+           fromY: CC.y,
+           toX: CC.x,
+           toY: CC.y,
+           floorY: 1 / 0,
+           additive: !1,
+ ... (20 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L201-L203` → after: `L816-L850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L816-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L816-L850) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L201-L203)

```diff
-       onPlayerPackChange(WW) {
-         return this.ownListeners.add(WW), () => {
-           this.ownListeners.delete(WW)
+       burst(CC, DC, lC, oC) {
+         const aC = zC[this.options.wrap];
+         for (let PC = 0; PC < this.count(lC); PC++) {
+           const lC = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             PC = YC(aC.speed);
+           this.add({
+             sprite: NC(this.sprites.burst),
+             x: CC + 30 * (Math.random() - .5),
+             y: DC,
+             qJ: Math.cos(lC) * PC,
+             vy: Math.sin(lC) * PC,
+             gravity: aC.gravity,
+             drag: aC.drag,
+             spin: 14 * (Math.random() - .5),
+             flutterSpeed: aC.flutter ? YC([8, 16]) : 0,
+             size: YC([.7, 1.15]),
+ ... (19 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L206-L207` → after: `L853-L855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L853-L855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L853-L855) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L206-L207)

```diff
-       isUsingCustomGameTexturePack(WW) {
-         return (0, ZW.f)(this.state, WW)
+       linger(CC, DC, lC) {
+         const oC = performance.now();
+         this.embersX = CC, this.embersUntil = oC + DC, this.rainUntil = lC ? oC + Math.min(DC, 1800) : 0, this.wake()
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L209-L210` → after: `L857-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L857-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L857-L885) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L209-L210)

```diff
-       setGamePackConfirm(WW) {
-         this.confirmGamePack = WW
+       spawnLingering(CC) {
+         const {
+           clientWidth: DC,
+           clientHeight: lC
+         } = this.canvas, oC = performance.now(), aC = (oC < this.embersUntil ? this.count(14) : 0) + (oC < this.rainUntil ? this.count(50) : 0);
+         for (this.spawnCarry += aC * CC / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, oC < this.rainUntil && Math.random() < .75 ? this.add({
+           sprite: NC(this.sprites.rain),
+           x: Math.random() * DC,
+           y: -20,
+           qJ: 60 * (Math.random() - .5),
+           vy: YC([160, 320]),
+           gravity: 500,
+           drag: .2,
+           spin: 8 * (Math.random() - .5),
+           flutterSpeed: YC([6, 12]),
+           size: YC([.6, 1]),
+ ... (13 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L212-L217` → after: `L887-L889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L887-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L887-L889) · [Before (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L212-L217)

```diff
-       subscribe(WW) {
-         return this.listeners.set(WW, null), this.ready.then((() => {
-           this.deliver(WW)
-         })), () => {
-           this.listeners.delete(WW)
-         }
+       clear() {
+         var CC;
+         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (CC = this.context) || void 0 === CC || CC.clearRect(0, 0, this.canvas.width, this.canvas.height)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L219-L244` → after: `L891-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R891) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L891-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L891-L908) · [Before (L219-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L219-L244)

```diff
-       async setPlayerPack(WW) {
-         const iW = jW(WW) ? null : WW;
-         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(iW), this.change({
-           pack: iW,
-           gameSource: null
-         }, !1);
-         const OW = await this.storePlayerPack(iW);
-         return OW && this.announce(), OW
-       }
-       async packForGame(WW, iW, OW) {
-         await this.readyWithin(Math.max(0, (null !== OW && void 0 !== OW ? OW : performance.now() + tW.c) - performance.now()));
-         const EW = ++this.picks,
-           NW = (0, mW.i)(WW) ? (0, mW.n)(WW) : null;
-         if (null === NW) return void this.usePlayerPack();
-         let PW;
-         const LW = function(WW) {
- ... (10 more removed lines; see GitHub link above)
+       stop() {
+         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
+       }
+       wake() {
+         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.jc), this.canvas.style.visibility = "visible")
+       }
+       step(CC) {
+         const DC = CC / 1e3;
+         let lC = 0;
+         for (const oC of this.particles)
+           if (oC.ageMs += CC, !(oC.ageMs >= oC.lifeMs)) {
+             if ("converge" === oC.motion) {
+               const CC = oC.ageMs / oC.lifeMs,
+                 DC = CC * CC * CC;
+               oC.x = oC.fromX + (oC.toX - oC.fromX) * DC, oC.y = oC.fromY + (oC.toY - oC.fromY) * DC
+             } else {
+ ... (2 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L247-L257` → after: `L985-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L985-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L985-L1012) · [Before (L247-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L247-L257)

```diff
-         }(2e4);
-         try {
-           const WW = await Promise.race([iW.packKey(NW), LW.passed]);
-           if (null !== WW && this.onGamePack && this.state.gameSource === WW) return;
-           if (null !== WW && WW === this.skippedKey) return void(this.JA || this.picks !== EW || this.usePlayerPack());
-           PW = null === WW ? null : await Promise.race([bW(NW, WW, iW), LW.passed])
-         } catch (ZW) {
-           const WW = !this.JA && this.picks === EW && this.holdsOtherGamePack(NW);
-           return this.host.warn(`the texture pack of ${NW} didn't load: ${WW?"the player's own shows":"the pack in play stays"}`, ZW), void(WW && this.usePlayerPack())
-         } finally {
-           LW.clear()
+         }(RC.items, {
+           ...aC.getPlayerCosmetics()
+         }))),
+         [eC, FC] = (0, oC.useState)("arrive"),
+         [VC, HC] = (0, oC.useState)(0),
+         [WC, mC] = (0, oC.useState)(!1),
+         [fC, GC] = (0, oC.useState)(!1),
+         [gC, zC] = (0, oC.useState)(!1),
+         YC = (0, oC.useRef)(null),
+         NC = (0, oC.useRef)(null),
+         PD = {
+           box: (0, oC.useRef)(null),
+           body: (0, oC.useRef)(null),
+           lid: (0, oC.useRef)(null),
+           seam: (0, oC.useRef)(null),
+           character: (0, oC.useRef)(null),
+ ... (12 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L259-L279` → after: `L1014-L1063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1014-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1014-L1063) · [Before (L259-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L259-L279)

```diff
-         if (this.JA || this.picks !== EW) return;
-         null !== PW && (0, wW.j)(PW.pack) && (this.host.warn(`the texture pack of ${NW} names files on other sites: the player's own shows`, null), PW = null);
-         const cW = null === PW || await this.confirmed(PW.pack, NW) ? null : PW.key;
-         this.JA || this.picks !== EW || (null !== cW && (this.skippedKey = cW, PW = null), null === PW ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
-           pack: PW.pack,
-           gameSource: PW.key
-         }, !0)))
-       }
-       endGamePack() {
-         this.picks++, this.usePlayerPack()
-       }
-       holdsOtherGamePack(WW) {
-         return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(WW)
-       }
-       async confirmed(WW, iW) {
-         const OW = this.confirmGamePack;
- ... (5 more removed lines; see GitHub link above)
+       }), []), (0, oC.useEffect)((() => {
+         const CC = window.matchMedia("(prefers-reduced-motion: reduce)").matches,
+           lC = PD.canvas.current,
+           oC = lC && !CC ? new pC(lC, {
+             wrap: jC,
+             tier: UC,
+             phone: uC
+           }) : null,
+           aC = () => {
+             null === oC || void 0 === oC || oC.resize()
+           };
+         window.addEventListener("resize", aC),
+           function(CC) {
+             for (const DC of ["wobble", "pop", "sparkle", "sting"]) ZC.e.preload(MC(DC, CC))
+           }(UC), FC("arrive");
+         const PC = new qC({
+ ... (34 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L282-L291` → after: `L1213-L1230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1213-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1213-L1230) · [Before (L282-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L282-L291)

```diff
-       async readPlayerPack() {
-         let WW = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (null !== WW && this.ownAnnouncements.delete(WW)) return;
-         await this.ready;
-         const iW = this.ownChanges;
-         let OW;
-         try {
-           OW = await this.host.store.getItem(PW.d, !0)
-         } catch (EW) {
-           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", EW)
+     }
+     const PC = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       AC = {
+         ...PC,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       KC = {
+         player: PC,
+         store: AC,
+         showcase: {
+ ... (2 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L293-L298` → after: `L1232-L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1232-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1232-L1243) · [Before (L293-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L293-L298)

```diff
-         if (this.JA || this.ownChanges !== iW) return;
-         const mW = UW(OW);
-         (0, xW.c)(mW, this.playerPack) || (this.ownChanges++, this.setOwn(mW), this.onGamePack || this.change({
-           pack: mW,
-           gameSource: null
-         }, !1))
+       };
+ 
+     function LC(CC, DC) {
+       CC instanceof Promise ? CC.then(DC).catch((CC => {
+         console.error("Couldn't open the preview", CC)
+       })) : DC(CC)
+     }
+     class vC {
+       constructor(CC) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
+           this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
+         }))
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L300-L301` → after: `L1245-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1245-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1245-L1247) · [Before (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L300-L301)

```diff
-       joinedWithout() {
-         this.picks++
+       show(CC) {
+         var DC;
+         this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L303-L304` → after: `L1249-L1254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1249-L1254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1249-L1254) · [Before (L303-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L303-L304)

```diff
-       dispose() {
-         this.JA = !0, this.listeners.clear()
+       resize(CC, DC) {
+         var lC;
+         this.size = {
+           width: CC,
+           height: DC
+         }, null === (lC = this.opened) || void 0 === lC || lC.resize(CC, DC)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L306-L323` → after: `L1256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1256) · [Before (L306-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L306-L323)

```diff
-       async readStored() {
-         const {
-           store: WW,
-           warn: iW
-         } = this.host;
-         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, cW.e)(WW, !0, (WW => {
-           iW("the custom game's texture pack wasn't removed from storage", WW)
-         })).then((WW => {
-           this.takeOneShot(WW)
-         }), (WW => {
-           iW("the custom game's texture pack didn't read: the player's own shows", WW)
-         })), WW.getItem(PW.d, !0).then((WW => {
-           this.takeStoredOwn(WW)
-         }), (WW => {
-           iW("the stored texture pack didn't read: the default pack shows", WW), this.takeStoredOwn(null)
-         }))]), this.update()
- ... (2 more removed lines; see GitHub link above)
+       close() {
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L325-L327` → after: `L1258-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1258-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1258-L1264) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L325-L327)

```diff
-         null === WW || this.JA || this.changes > 0 || this.picks > 0 || ((0, wW.j)(WW.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
-           pack: WW.pack,
-           gameSource: null !== (iW = WW.source) && void 0 !== iW ? iW : ""
+         this.closed = !0, null === (CC = this.opened) || void 0 === CC || CC.close(), this.opened = null
+       }
+     }
+     class bC {
+       constructor(CC) {
+         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(CC).then((CC => CC.ready)), LC(CC, (CC => {
+           this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(...this.size))
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L330-L366` → after: `L1267-L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1267-L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1267-L1268) · [Before (L330-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L330-L366)

```diff
-       takeStoredOwn(WW) {
-         if (this.playerPicked || this.JA) return;
-         if (this.ownChanges++, this.setOwn(UW(WW)), this.onGamePack) return;
-         const iW = {
-           pack: this.playerPack,
-           gameSource: null
-         };
-         0 === this.changes ? this.state = iW : this.change(iW, !1)
-       }
-       async update() {
-         const WW = this.playerPack,
-           iW = null === WW || void 0 === WW ? void 0 : WW.metaData.id;
-         if (!WW || !iW || !this.host.fetchLatest || iW === EW.d || iW === EW.n.CUSTOM) return;
-         const OW = EW.p[iW];
-         if (void 0 === OW || WW.metaData.version >= OW) return;
-         let mW;
- ... (21 more removed lines; see GitHub link above)
+       get dev() {
+         return this.opened.dev
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L368-L379` → after: `L1270-L1272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1270-L1272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1270-L1272) · [Before (L368-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L368-L379)

```diff
-       usePlayerPack() {
-         this.onGamePack && this.change({
-           pack: this.playerPack,
-           gameSource: null
-         }, !1)
-       }
-       async storePlayerPack(WW) {
-         try {
-           return null === WW ? (await this.host.store.removeItem(PW.d), !0) : await this.host.store.setItem(PW.d, WW)
-         } catch (iW) {
-           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", iW), !1
-         }
+       isReady() {
+         var CC, DC;
+         return null !== (CC = null === (DC = this.opened) || void 0 === DC ? void 0 : DC.isReady()) && void 0 !== CC && CC
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L381-L385` → after: `L1274-L1276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1274-L1276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1274-L1276) · [Before (L381-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L381-L385)

```diff
-       change(WW, iW) {
-         if (!this.JA) {
-           this.changes++, this.onGamePack = iW, this.state = WW;
-           for (const WW of [...this.listeners.keys()]) this.deliver(WW)
-         }
+       setCosmetic(CC, DC) {
+         var lC;
+         null === (lC = this.opened) || void 0 === lC || lC.setCosmetic(CC, DC)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L387-L394` → after: `L1278-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1278-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1278-L1320) · [Before (L387-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L387-L394)

```diff
-       deliver(WW) {
-         if (!this.JA && this.listeners.has(WW) && this.listeners.get(WW) !== this.state) {
-           this.listeners.set(WW, this.state);
-           try {
-             WW(this.state)
-           } catch (iW) {
-             this.host.warn("a texture pack listener threw", iW)
-           }
+       setNametag(CC) {
+         var DC;
+         null === (DC = this.opened) || void 0 === DC || DC.setNametag(CC)
+       }
+       playEmote(CC) {
+         var DC;
+         null === (DC = this.opened) || void 0 === DC || DC.playEmote(CC)
+       }
+       setOrbit(CC) {
+         var DC;
+         null === (DC = this.opened) || void 0 === DC || DC.setOrbit(CC)
+       }
+       resetCamera() {
+         var CC;
+         null === (CC = this.opened) || void 0 === CC || CC.resetCamera()
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L398-L410` → after: `L1340-L1355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1340-L1355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1340-L1355) · [Before (L398-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L398-L410)

```diff
-     async function bW(WW, iW, OW) {
-       const mW = (0, cW.b)(await OW.fetchPack(iW));
-       if (null !== mW) return {
-         pack: mW,
-         key: iW
-       };
-       const EW = await OW.packKey(WW);
-       if (null === EW) return null;
-       const NW = (0, cW.b)(await OW.fetchPack(EW));
-       if (null === NW) throw new Error(`no texture pack at ${EW}`);
-       return {
-         pack: NW,
-         key: EW
+   },
+   35897: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => oC.c,
+       g: () => oC.d,
+       i: () => oC.h
+     });
+     var oC = lC(35903);
+     class aC {
+       constructor(CC) {
+         this.load = CC, this.loaded = null, this.loading = null
+       }
+       run(CC) {
+         return null !== this.loaded ? CC(this.loaded) : (this.loading ??= this.load().then((CC => (this.loaded = CC, CC)), (CC => {
+           throw this.loading = null, CC
+         })), this.loading.then(CC))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L413-L415` → after: `L1358-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1358-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1358-L1373) · [Before (L413-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L413-L415)

```diff
- 
-     function jW(WW) {
-       return null === WW || WW.metaData.id === EW.d
+     class PC {
+       constructor() {
+         this.sharesCharacter = !0, this.mobScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(268), lC.e(285) … [truncated]
+       }
+       openMob(CC) {
+         return this.mobScene.run((DC => DC.openMobPreview(CC)))
+       }
+       openPet(CC) {
+         return this.mobScene.run((DC => DC.openPetPreview(CC)))
+       }
+       openMobLineup(CC) {
+         return this.mobScene.run((DC => DC.openMobLineupPreview(CC)))
+       }
+       openCharacter(CC, DC) {
+         return this.characterScene.run((lC => lC.openCharacterPreview(CC, DC)))
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L419-L420` → after: `L1388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1388) · [Before (L419-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L419-L420)

```diff
-       const iW = (0, cW.b)(WW);
-       return jW(iW) ? null : iW
+       return CC === (0, aC.e)().HV ? (0, aC.e)().GV : CC
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L422-L428` → after: `L1390-L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1390-L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1390-L1393) · [Before (L422-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L422-L428)

```diff
-     async function kW(WW) {
-       let iW = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : NW.e;
-       if (null === WW.pack) return null;
-       const {
-         packAssets: mW
-       } = await Promise.all([OW.e(233), OW.e(53)]).then((() => OW(64622)));
-       return mW(WW, iW)
+ 
+     function AC(CC, DC) {
+       const lC = PC(DC);
+       return String(lC) === String(CC.GV) ? CC.GV : lC
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/231.js` (Changed code · before: `L432-L437` → after: `L1397-L1654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-3fe0f475eeb53eb74a72dee8a067e1e54742dd4995ccb658cb7caca318a58cb5) · [After (L1397-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/231.js#L1397-L1654) · [Before (L432-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/231.js#L432-L437)

```diff
-       const iW = (0, PW.v)();
-       return null === iW ? () => {} : (iW.onmessage = iW => {
-         WW.readPlayerPack((0, LW.g)(iW.data))
-       }, () => {
-         iW.close()
-       })
+       return !(0, oC.O)(CC) && PC(CC) === (0, aC.e)().GV
+     }
+     const LC = "gravity";
+ 
+     function vC() {
+       return (0, aC.e)().physics[LC][1]
+     }
+   },
+   38471: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => jC
+     });
+     var oC = lC(38480),
+       aC = lC(226),
+       PC = lC(5990),
+       AC = lC(38488),
+ ... (242 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/232.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/232.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff)

#### 1. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L4-L36` → after: `L4-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L4-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/232.js#L4-L76) · [Before (L4-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/232.js#L4-L36)

```diff
-   35316: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       packDisplayName: () => bW,
-       packModelMessage: () => jW,
-       packModelSummary: () => kW,
-       refusedPackModels: () => UW
-     });
-     var mW = OW(35324),
-       EW = OW(35330);
-     const NW = "DRACO",
-       PW = 0,
-       LW = 1,
-       cW = 0,
-       wW = 1,
-       tW = 32768;
- 
- ... (17 more removed lines; see GitHub link above)
+   54183: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => PC
+     });
+     var oC = lC(81),
+       aC = lC(4038);
+ 
+     function PC(CC, DC, lC) {
+       const PC = (0, oC.useRef)(null),
+         {
+           width: AC,
+           height: KC
+         } = (0, aC.e)(CC);
+       (0, oC.useEffect)((() => {
+         const lC = DC(CC.current);
+         return PC.current = lC, () => {
+ ... (57 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L38-L121` → after: `L78-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L78-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/232.js#L78-L97) · [Before (L38-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/232.js#L38-L121)

```diff
-           throw new RangeError("varint too long")
-         };
-       try {
-         for (let WW = 0; WW < NW.length; WW++)
-           if (mW() !== NW.charCodeAt(WW)) return null;
-         const iW = mW(),
-           xW = mW(),
-           lW = mW(),
-           AW = mW(),
-           bW = mW() | mW() << 8;
-         if (2 !== iW) return null;
-         0 !== (bW & tW) && function(WW, iW, OW) {
-           const mW = () => {
-               iW(OW())
-             },
-             EW = () => {
- ... (68 more removed lines; see GitHub link above)
+         }
+       }
+     }
+     const KC = AC([0, 0, 0], [0, 0, 0], .07),
+       LC = (0, aC.b)((0, oC.g)(KC), "mobIdle"),
+       vC = AC([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
+       bC = AC([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
+       cC = (0, aC.b)((0, oC.g)(vC), "gunReady"),
+       hC = (0, aC.b)((0, oC.g)(bC), "gunAimed")
+   },
+   40763: (CC, DC, lC) => {
+     lC.d(DC, {
+       b: () => aC,
+       e: () => PC
+     });
+     const oC = new WeakMap;
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L125-L132` → after: `L101-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L101-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/232.js#L101-L297) · [Before (L125-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/232.js#L125-L132)

```diff
-       return null !== (iW = WW.name) && void 0 !== iW ? iW : WW.fromFolderName || WW.id
-     }
- 
-     function jW(WW, iW, OW) {
-       return `Texture pack "${WW}": model "${iW}" was not loaded because it ${OW}. The default model is used instead.`
-     }
- 
-     function UW(WW, iW, OW) {
+       return null !== (DC = oC.get(CC)) && void 0 !== DC ? DC : null
+     }
+   },
+   35903: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => KC,
+       d: () => aC,
+       h: () => cC
+     });
+     var oC = lC(1811);
+ 
+     function aC(CC) {
+       var DC;
+       return {
+         ...KC.store,
+         yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
+ ... (181 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L134-L146` → after: `L299-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L299-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/232.js#L299-L313) · [Before (L134-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/232.js#L134-L146)

```diff
-         strictDraco: NW = !1
-       } = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
-       const PW = {};
-       for (const [LW, cW] of Object.entries(iW)) {
-         let iW;
-         if (cW.startsWith("data:")) try {
-           const WW = new Uint8Array((0, EW.r)(cW));
-           if (iW = (0, mW.d)(WW), null === iW) {
-             const {
-               json: OW,
-               bin: mW
-             } = (0, EW.y)(WW);
-             iW = xW(OW, mW, NW)
+         players: DC,
+         className: lC
+       } = CC;
+       const aC = (0, oC.useRef)(null),
+         AC = (0, oC.useMemo)((() => DC.map((CC => {
+           let {
+             cosmetics: DC,
+             size: lC,
+             heldGun: oC
+           } = CC;
+           return {
+             cosmetics: DC,
+             size: lC,
+             qB: oC.name,
+             animation: oC.aimed ? KC.c : KC.g
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/232.js` (Changed code · before: `L148-L162` → after: `L315-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deffR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-e1b265feee1eb19651982593b30246e7f79848318574001083e8372d8587deff) · [After (L315-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/232.js#L315-L341) · [Before (L148-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/232.js#L148-L162)

```diff
-         } catch {
-           iW = "is not a binary glTF 2.0 file"
-         } else iW = "loads data from outside the file";
-         iW && (PW[LW] = iW, OW && console.warn(jW(WW, LW, iW)))
-       }
-       return PW
-     }
- 
-     function kW(WW, iW) {
-       const OW = Object.keys(iW);
-       if (0 === OW.length) return null;
-       if (1 === OW.length) return jW(WW, OW[0], iW[OW[0]]);
-       const mW = OW.map((WW => `"${WW}" ${iW[WW]}`)).join("; ");
-       return `Texture pack "${WW}": ${OW.length} models were not loaded (${mW}). The default models are used instead.`
-     }
+         }))), [DC]),
+         cC = function(CC) {
+           const [DC, lC] = (0, oC.useState)([]);
+           return (0, oC.useEffect)((() => {
+             lC(CC.map((() => !1)));
+             const DC = CC.map(((CC, DC) => {
+               let {
+                 showAfterMs: oC
+               } = CC;
+               return window.setTimeout((() => {
+                 lC((CC => CC.map(((CC, lC) => CC || lC === DC))))
+               }), oC)
+             }));
+             return () => {
+               for (const CC of DC) window.clearTimeout(CC)
+             }
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/233.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/233.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925)

#### 1. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L4` → after: `L4-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/233.js#L4-L38) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/233.js#L4)

```diff
-   35324: (WW, iW, OW) => {
+   54385: (CC, DC, lC) => {
+     lC.r(DC), lC.d(DC, {
+       MobPreview: () => cC
+     });
+     var oC = lC(81),
+       aC = lC(1214),
+       PC = lC.n(aC),
+       AC = lC(54183),
+       KC = lC(35897),
+       LC = lC(54180),
+       vC = lC(1431);
+ 
+     function bC(CC) {
+       return KC.i.openMob(CC)
+     }
+     const cC = (0, oC.memo)((function(CC) {
+ ... (19 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L7-L10` → after: `L126-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L126-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/233.js#L126-L136) · [Before (L7-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/233.js#L7-L10)

```diff
-       h: () => uW,
-       l: () => nW
-     });
-     var mW = OW(35330);
+       h: () => cC
+     });
+     var oC = lC(1811);
+ 
+     function aC(CC) {
+       var DC;
+       return {
+         ...KC.store,
+         yaw: KC.store.yaw + (null !== (DC = oC.d[CC].previewYaw) && void 0 !== DC ? DC : 0)
+       }
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L12-L21` → after: `L138-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L138-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/233.js#L138-L141) · [Before (L12-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/233.js#L12-L21)

```diff
-         fileBytes: 4194304,
-         vertices: 65535,
-         indices: 196608,
-         accessorElements: 196608,
-         primitives: 64,
-         nodes: 128,
-         meshes: 64,
-         materials: 8,
-         images: 8,
-         imageSide: 1024
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L24-L39` → after: `L144-L146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/233.js#L144-L146) · [Before (L24-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/233.js#L24-L39)

```diff
-         items: 1024,
-         perFile: 1024,
-         surfaces: 256,
-         few: 64,
-         bounds: 16,
-         attributeMembers: 32
-       },
-       PW = 1048576,
-       LW = "is not a binary glTF 2.0 file",
-       cW = "loads data from outside the file",
-       wW = new Set(["KHR_draco_mesh_compression", "KHR_materials_unlit", "KHR_texture_transform", "KHR_materials_specular", "KHR_materials_ior", "KHR_materials_anisotropy"]),
-       tW = {
-         POSITION: "VEC3",
-         NORMAL: "VEC3",
-         TEXCOORD_0: "VEC2",
-         COLOR_0: "VEC4"
+         ...PC,
+         radius: 33,
+         target: [0, 3.9, 0]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L42-L75` → after: `L149-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L149-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/233.js#L149-L155) · [Before (L42-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/233.js#L42-L75)

```diff
-         type: "VEC2",
-         componentTypes: [5126, 5121, 5123]
-       },
-       xW = {
-         TANGENT: {
-           type: "VEC4",
-           componentTypes: [5126]
-         },
-         TEXCOORD_1: ZW,
-         TEXCOORD_2: ZW,
-         TEXCOORD_3: ZW,
-         TEXCOORD_4: ZW,
-         TEXCOORD_5: ZW
-       },
-       lW = new Set(mW.i.map((WW => {
-         let [iW] = WW;
- ... (18 more removed lines; see GitHub link above)
+         player: PC,
+         store: AC,
+         showcase: {
+           ...AC,
+           target: [0, 1.9, 0]
+         }
+       };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L78-L394` → after: `L158-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L158-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/233.js#L158-L260) · [Before (L78-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/233.js#L78-L394)

```diff
-       return Number.isInteger(WW) && WW >= 0 && WW < (null !== iW && void 0 !== iW ? iW : 0)
-     }
- 
-     function sW(WW) {
-       return Number.isInteger(WW) && WW >= 0
-     }
- 
-     function MW(WW, iW) {
-       return void 0 !== WW && (!Array.isArray(WW) || WW.length > iW)
-     }
- 
-     function KW(WW, iW) {
-       return "object" === typeof WW && null !== WW && Object.keys(WW).length > iW
-     }
- 
-     function SW(WW) {
- ... (301 more removed lines; see GitHub link above)
+       CC instanceof Promise ? CC.then(DC).catch((CC => {
+         console.error("Couldn't open the preview", CC)
+       })) : DC(CC)
+     }
+     class vC {
+       constructor(CC) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, LC(CC, (CC => {
+           this.closed ? CC.close() : (this.opened = CC, null !== this.size && CC.resize(this.size.width, this.size.height), null !== this.view && CC.show(this.view))
+         }))
+       }
+       show(CC) {
+         var DC;
+         this.view = CC, null === (DC = this.opened) || void 0 === DC || DC.show(CC)
+       }
+       resize(CC, DC) {
+         var lC;
+ ... (87 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L398` → after: `L264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/233.js#L264) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/233.js#L398)

```diff
-   35330: (WW, iW, OW) => {
+   35897: (CC, DC, lC) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L400-L413` → after: `L266-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L266-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/233.js#L266-L271) · [Before (L400-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/233.js#L400-L413)

```diff
-       c: () => AW,
-       e: () => lW,
-       i: () => jW,
-       l: () => PW,
-       n: () => NW,
-       o: () => bW,
-       r: () => ZW,
-       t: () => xW,
-       v: () => LW,
-       y: () => tW
-     });
-     const mW = 1179937895,
-       EW = 1313821514;
-     class NW extends Error {
+       e: () => oC.c,
+       g: () => oC.d,
+       i: () => oC.h
+     });
+     var oC = lC(35903);
+     class aC {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/233.js` (Changed code · before: `L415-L531` → after: `L273-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-b2a9cb4c4b382cf3c10a5baaac7dc8bef2a677a3ae9530b82644e44446d49925) · [After (L273-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/233.js#L273-L298) · [Before (L415-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/233.js#L415-L531)

```diff
-         super(`GLB refused: it ${WW}`), this.reason = WW, this.name = "GlbRefused"
-       }
-     }
-     class PW extends Error {
-       constructor(WW) {
-         super(WW), this.name = "GlbError"
-       }
-     }
- 
-     function LW(WW) {
-       return Reflect.get(WW, "scene")
-     }
-     const cW = 5130562,
-       wW = "is not a binary glTF 2.0 file";
- 
-     function tW(WW) {
- ... (101 more removed lines; see GitHub link above)
+         this.load = CC, this.loaded = null, this.loading = null
+       }
+       run(CC) {
+         return null !== this.loaded ? CC(this.loaded) : (this.loading ??= this.load().then((CC => (this.loaded = CC, CC)), (CC => {
+           throw this.loading = null, CC
+         })), this.loading.then(CC))
+       }
+     }
+     class PC {
+       constructor() {
+         this.sharesCharacter = !0, this.mobScene = new aC((() => Promise.all([lC.e(86), lC.e(272), lC.e(271), lC.e(296), lC.e(114), lC.e(297), lC.e(90), lC.e(87), lC.e(294), lC.e(88), lC.e(89), lC.e(304), lC.e(298), lC.e(303), lC.e(301), lC.e(293), lC.e(316), lC.e(268), lC.e(285) … [truncated]
+       }
+       openMob(CC) {
+         return this.mobScene.run((DC => DC.openMobPreview(CC)))
+       }
+       openPet(CC) {
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/234.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/234.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89)

#### 1. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/234.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/234.js#L4)

```diff
-   35332: (WW, iW, OW) => {
+   38461: (CC, DC, lC) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L6-L15` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/234.js#L6) · [Before (L6-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/234.js#L6-L15)

```diff
-       animatedBlockTextures: () => cW,
-       armourAtlasUrl: () => PW,
-       averageColors: () => wW,
-       blockAtlasUrls: () => NW,
-       blockAtlasWidth: () => mW,
-       buildHash: () => ZW,
-       builtTextureIndexFingerprint: () => tW,
-       imagesPerAtlas: () => EW,
-       outputHash: () => xW,
-       rotatedBlockTextures: () => LW
+       default: () => lD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/234.js` (Changed code · before: `L17-L10910` → after: `L8-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-a00f46f3cc2f2e6cab9baa7299b481b935b95ccfa96a8e98ed426f602c0eaa89) · [After (L8-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/234.js#L8-L615) · [Before (L17-L10910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/234.js#L17-L10910)

```diff
-     const mW = 8,
-       EW = [256, 256, 256, 256, 256, 256, 114],
-       NW = [OW(35334), OW(35338), OW(35340), OW(35347), OW(35355), OW(35363), OW(35369)],
-       PW = OW(35373),
-       LW = {
-         "alloy_kiln_top[rot[1": OW(35382),
-         "alloy_kiln_top[rot[2": OW(35389),
-         "alloy_kiln_top[rot[3": OW(35398),
-         "alloy_kiln_top[rot[4": OW(35406),
-         "auto_bench_top[rot[1": OW(35413),
-         "auto_bench_top[rot[2": OW(35417),
-         "auto_bench_top[rot[3": OW(35424),
-         "auto_bench_top[rot[4": OW(35426),
-         "belt_tunnel_exit_top[rot[1": OW(35432),
-         "belt_tunnel_exit_top[rot[2": OW(35439),
-         "belt_tunnel_exit_top[rot[3": OW(35446),
- ... (10878 more removed lines; see GitHub link above)
+     var oC = lC(81);
+     const aC = "newPlayerDeal",
+       PC = 36e5,
+       AC = [4, 12, 20, 20, 30];
+     const KC = 12 * PC;
+ 
+     function LC(CC) {
+       return CC - KC
+     }
+ 
+     function vC(CC, DC, lC) {
+       const oC = LC(lC);
+       return DC >= oC && DC < lC && (null === CC.lastShownAt || CC.lastShownAt < oC)
+     }
+ 
+     function bC(CC, DC) {
+ ... (592 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/235.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/235.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248)

#### 1. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L4-L6)

```diff
-   37238: (WW, iW, OW) => {
-     OW.r(iW), OW.d(iW, {
-       WasmTextureWorker: () => kW
+   35948: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => KC,
+       d: () => PC,
+       f: () => aC
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L8-L11` → after: `L10-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L10-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L10-L14) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L8-L11)

```diff
-     var mW = OW(632),
-       EW = OW(4379),
-       NW = OW(37245),
-       PW = OW.n(NW);
+     let oC = "/";
+ 
+     function aC(CC) {
+       oC = CC
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L14` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L17) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L14)

```diff
-       return PW()('(()=>{var WW={d:(iW,OW)=>{for(var mW in OW)WW.o(OW,mW)&&!WW.o(iW,mW)&&Object.defineProperty(iW,mW,{enumerable:!0,get:OW[mW]})},o:(WW,iW)=>Object.prototype.hasOwnProperty.call(WW,iW),r:WW=>{"undefined"!==typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(W … [truncated]
+       return oC
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L16-L20` → after: `L19-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L19-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L19-L54) · [Before (L16-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L16-L20)

```diff
-     var cW = OW(37250),
-       wW = OW(4409),
-       tW = OW(4426),
-       ZW = OW(4422),
-       xW = OW(4388);
+     let AC = !1;
+     async function KC(CC, DC) {
+       if (!AC) {
+         AC = !0;
+         try {
+           const [{
+             reloadBloxd: oC
+           }, {
+             NotificationProvider: aC
+           }] = await Promise.all([Promise.resolve().then((() => lC(2004))), Promise.resolve().then((() => lC(1607)))]);
+           if (!CC || !0 === await aC.showPromptPopup({
+               title: "Unsaved changes",
+               subtitle: "Exit and lose your unsaved changes?",
+               confirmText: "Exit",
+               destructive: !0,
+               cancelText: "Cancel",
+ ... (20 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L22-L23` → after: `L56-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L56-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L56-L65) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L22-L23)

```diff
-     function lW(WW) {
-       return "" === WW ? [] : WW.split("\0")
+     function PC(CC, DC) {
+       return oC = CC, aC = null, KC(DC), () => {
+         oC === CC && (oC = null, aC = null)
+       }
+     }
+ 
+     function AC() {
+       return null === aC ? null : {
+         ...aC
+       }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L27-L28` → after: `L69-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L69-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L69-L81) · [Before (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L27-L28)

```diff
-       if ("" !== WW)
-         for (const iW of WW.split("\n")) console.error(iW)
+       var DC;
+       null !== (DC = oC) && void 0 !== DC && DC(CC) && (aC = {
+         ...CC
+       })
+     }
+ 
+     function LC() {
+       return "undefined" === typeof location ? null : function(CC) {
+         const DC = new URLSearchParams(CC).get("renderDistanceMax");
+         if (null === DC || !/^\d{1,2}$/.test(DC)) return null;
+         const lC = Number(DC);
+         return lC >= 1 && lC <= 64 ? lC : null
+       }(location.search)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L32-L278` → after: `L85-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L85-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L85-L87) · [Before (L32-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L32-L278)

```diff
-       return async function(WW, iW) {
-         const OW = Object.keys(WW),
-           mW = [],
-           EW = new Map,
-           NW = new Uint32Array(OW.length);
-         for (const [PW, LW] of OW.entries()) {
-           const {
-             url: iW
-           } = WW[LW];
-           EW.has(iW) || (EW.set(iW, mW.length), mW.push(iW)), NW[PW] = EW.get(iW)
-         }
-         return {
-           sources: await iW(mW),
-           names: OW.join("\0"),
-           sourceOfName: NW
-         }
- ... (231 more removed lines; see GitHub link above)
+       return null === DC ? CC : {
+         horizontal: Math.min(CC.horizontal, DC),
+         vertical: CC.vertical
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L283` → after: `L92-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L92-L95) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L283)

```diff
-       return iW > 0 ? `${WW}, its module's memory ${Math.round(iW/2**20)} MiB` : WW
+       return null === DC ? CC : vC(null !== CC && void 0 !== CC ? CC : {
+         horizontal: 1 / 0,
+         vertical: 1 / 0
+       }, DC)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L286` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L98) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L286)

```diff
-   37260: (WW, iW, OW) => {
+   43282: (CC, DC, lC) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L289-L291` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L101) · [Before (L289-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L289-L291)

```diff
-       d: () => EW,
-       h: () => NW,
-       j: () => PW
+       c: () => PC
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L293-L294` → after: `L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L103) · [Before (L293-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L293-L294)

```diff
-     const mW = 1024,
-       EW = 1024 * mW;
+     let oC = null;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L296-L297` → after: `L105-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L105-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L105-L109) · [Before (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L296-L297)

```diff
-     function NW(WW) {
-       return 2 ** Math.floor(Math.log2(Math.max(1, WW / EW)))
+     function aC(CC, DC) {
+       oC = {
+         conn: CC,
+         reason: DC
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L301` → after: `L113-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L113-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L113-L115) · [Before (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L301)

```diff
-       return (WW / EW).toFixed(1)
+       var DC;
+       const lC = (null === (DC = oC) || void 0 === DC ? void 0 : DC.conn) === CC ? oC.reason : null;
+       return oC = null, lC
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L304-L325` → after: `L118-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L118-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/235.js#L118-L162) · [Before (L304-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/235.js#L304-L325)

```diff
-   37245: WW => {
-     WW.exports = function(WW, iW, OW, mW) {
-       var EW = self || window;
-       try {
-         try {
-           var NW;
-           try {
-             NW = new EW.Blob([WW])
-           } catch (wW) {
-             (NW = new(EW.BlobBuilder || EW.WebKitBlobBuilder || EW.MozBlobBuilder || EW.MSBlobBuilder)).append(WW), NW = NW.getBlob()
-           }
-           var PW = EW.URL || EW.webkitURL,
-             LW = PW.createObjectURL(NW),
-             cW = new EW[iW](LW, OW);
-           return PW.revokeObjectURL(LW), cW
-         } catch (wW) {
- ... (6 more removed lines; see GitHub link above)
+   38135: (CC, DC, lC) => {
+     lC.d(DC, {
+       e: () => bC,
+       i: () => LC,
+       j: () => KC,
+       n: () => vC
+     });
+     var oC = lC(2223);
+     let aC = null,
+       PC = 0;
+     const AC = new Set;
+ 
+     function KC() {
+       return aC
+     }
+ 
+ ... (29 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/236.js` (1yqdn.8419f1e1 → u1vbvt.471173eb)

- **File**: `bundles/preprod.bloxd.io/chunks/js/236.js` (51 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L5` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L4-L10) · [Before (L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L5)

```diff
-   41001: (WW, iW, OW) => {
+   35984: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => aC,
+       d: () => PC
+     });
+     var oC = lC(4711);
+ 
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L7` → after: `L12-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L12-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L12-L22) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L7)

```diff
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const CC = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const DC = new BroadcastChannel(oC.n);
+         DC.postMessage({
+           stored: CC
+         }), DC.close()
+       } catch {
+         return null
+       }
+       return CC
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L11` → after: `L26-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L26-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L26-L47) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L11)

```diff
-       return WW instanceof Uint8Array && (!mW() || !Buffer.isBuffer(WW))
+       const DC = "object" === typeof CC && null !== CC ? CC.stored : null;
+       return "string" === typeof DC ? DC : null
+     }
+   },
+   35977: (CC, DC, lC) => {
+     lC.d(DC, {
+       c: () => AC,
+       f: () => aC,
+       g: () => PC
+     });
+     var oC = lC(4711);
+     async function aC(CC, DC, lC) {
+       let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const PC = AC(await CC.getItem(oC.g, DC));
+       if (null === PC || aC()) return null;
+       const KC = await CC.getItem(oC.j, DC);
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L15` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L51-L53) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L15)

```diff
-       return WW instanceof ArrayBuffer
+       return (0, oC.u)() ? Promise.resolve(null) : aC(CC, !1, (CC => {
+         console.error("Error removing temporary texture pack: ", CC)
+       }), oC.u)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L19-L37` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L57-L59) · [Before (L19-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L19-L37)

```diff
-       return !!mW() && Buffer.isBuffer(WW)
-     }
-     var LW = OW(41009).c,
-       cW = OW(41012).d,
-       wW = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     iW.d = function(WW) {
-       if (!EW(WW) && !NW(WW) && !PW(WW)) throw new TypeError(wW);
-       var iW = !1,
-         OW = !1;
-       EW(WW) ? iW = !0 : NW(WW) && (OW = !0, WW = new Uint8Array(WW));
-       var mW, LW, tW, ZW = new cW(WW),
-         xW = ZW.maxCompressedLength();
-       if (iW ? (mW = new Uint8Array(xW), tW = ZW.compressToBuffer(mW)) : OW ? (mW = new ArrayBuffer(xW), LW = new Uint8Array(mW), tW = ZW.compressToBuffer(LW)) : (mW = Buffer.alloc(xW), tW = ZW.compressToBuffer(mW)), !mW.slice) {
-         var lW = new Uint8Array(Array.prototype.slice.call(mW, 0, tW));
-         if (iW) return lW;
-         if (OW) return lW.buffer;
- ... (3 more removed lines; see GitHub link above)
+       if ("object" !== typeof CC || null === CC) return null;
+       const DC = CC.metaData;
+       return "object" !== typeof DC || null === DC || "string" !== typeof DC.id ? null : CC
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L40-L48` → after: `L62-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L62-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L62-L64) · [Before (L40-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L40-L48)

```diff
-   41012: (WW, iW) => {
-     var OW = new Array(15);
- 
-     function mW(WW, iW) {
-       return 506832829 * WW >>> iW
-     }
- 
-     function EW(WW, iW) {
-       return WW[iW] + (WW[iW + 1] << 8) + (WW[iW + 2] << 16) + (WW[iW + 3] << 24)
+   55457: (CC, DC, lC) => {
+     function oC(CC) {
+       return null === CC.gameSource ? "player" : "customGame"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L51-L52` → after: `L74-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L74-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L74-L75) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L51-L52)

```diff
-     function NW(WW, iW, OW) {
-       return WW[iW] === WW[OW] && WW[iW + 1] === WW[OW + 1] && WW[iW + 2] === WW[OW + 2] && WW[iW + 3] === WW[OW + 3]
+     function PC(CC) {
+       return "" === CC || "string" === typeof CC && aC.test(CC)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L55-L61` → after: `L78-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L78-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L78-L89) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L55-L61)

```diff
-     function PW(WW, iW, OW, mW, EW) {
-       return OW <= 60 ? (mW[EW] = OW - 1 << 2, EW += 1) : OW < 256 ? (mW[EW] = 240, mW[EW + 1] = OW - 1, EW += 2) : (mW[EW] = 244, mW[EW + 1] = OW - 1 & 255, mW[EW + 2] = OW - 1 >>> 8, EW += 3),
-         function(WW, iW, OW, mW, EW) {
-           var NW;
-           for (NW = 0; NW < EW; NW++) OW[mW + NW] = WW[iW + NW]
-         }(WW, iW, mW, EW, OW), EW + OW
-     }
+     function AC(CC) {
+       return "object" === typeof CC && null !== CC && ("earth" === CC.type || Object.entries(CC).every((CC => {
+         let [DC, lC] = CC;
+         return "type" === DC || PC(lC)
+       })))
+     }
+     const KC = /(?:src|image|image-set|cross-fade)\(/i,
+       LC = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
+       vC = /url\(/gi,
+       bC = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
+       cC = new Set([...bC.map((CC => new URL(CC).origin)), "https://fonts.gstatic.com"]),
+       hC = new Set(["https://i.imgur.com/MEcjBFQ.png"]);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L63-L64` → after: `L91-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L91-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L91-L110) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L63-L64)

```diff
-     function LW(WW, iW, OW, mW) {
-       return mW < 12 && OW < 2048 ? (WW[iW] = 1 + (mW - 4 << 2) + (OW >>> 8 << 5), WW[iW + 1] = 255 & OW, iW + 2) : (WW[iW] = 2 + (mW - 1 << 2), WW[iW + 1] = 255 & OW, WW[iW + 2] = OW >>> 8, iW + 3)
+     function kC(CC) {
+       var DC, lC;
+       if (CC.includes("\\") || KC.test(CC)) return !0;
+       const oC = [...CC.matchAll(LC)];
+       return oC.length !== (null !== (DC = null === (lC = CC.match(vC)) || void 0 === lC ? void 0 : lC.length) && void 0 !== DC ? DC : 0) || !oC.every((CC => {
+         var DC, lC, oC;
+         let {
+           groups: aC
+         } = CC;
+         return function(CC) {
+           try {
+             return bC.every((DC => {
+               const lC = new URL(CC, DC);
+               return "data:" === lC.protocol || cC.has(lC.origin) || hC.has(lC.href)
+             }))
+           } catch {
+ ... (4 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L67-L69` → after: `L113-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L113-L117) · [Before (L67-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L67-L69)

```diff
-     function cW(WW, iW, OW, mW) {
-       for (; mW >= 68;) iW = LW(WW, iW, OW, 64), mW -= 64;
-       return mW > 64 && (iW = LW(WW, iW, OW, 60), mW -= 60), LW(WW, iW, OW, mW)
+     function QC(CC) {
+       var DC, lC, oC, aC, KC, LC, vC;
+       const bC = [...Object.values(null !== (DC = CC.textureOverrides) && void 0 !== DC ? DC : {}), ...Object.values(null !== (lC = CC.modelOverrides) && void 0 !== lC ? lC : {})],
+         cC = [...Object.values(null !== (oC = null === (aC = CC.customCss) || void 0 === aC ? void 0 : aC.fontFaces) && void 0 !== oC ? oC : {}), ...Object.values(null !== (KC = null === (LC = CC.customCss) || void 0 === LC ? void 0 : LC.classStyles) && void 0 !== KC ? KC : {})]. … [truncated]
+       return !bC.every(PC) || !Object.values(null !== (vC = CC.skyBoxes) && void 0 !== vC ? vC : {}).every(AC) || cC.some((CC => "string" === typeof CC && kC(CC)))
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L72-L103` → after: `L120-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L120-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L120-L135) · [Before (L72-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L72-L103)

```diff
-     function wW(WW, iW, LW, wW, tW) {
-       for (var ZW = 1; 1 << ZW <= LW && ZW <= 14;) ZW += 1;
-       var xW = 32 - (ZW -= 1);
-       "undefined" === typeof OW[ZW] && (OW[ZW] = new Uint16Array(1 << ZW));
-       var lW, AW = OW[ZW];
-       for (lW = 0; lW < AW.length; lW++) AW[lW] = 0;
-       var bW, jW, UW, kW, sW, MW, KW, SW, YW, yW, TW = iW + LW,
-         JW = iW,
-         hW = iW,
-         HW = !0;
-       if (LW >= 15)
-         for (bW = TW - 15, UW = mW(EW(WW, iW += 1), xW); HW;) {
-           MW = 32, kW = iW;
-           do {
-             if (jW = UW, KW = MW >>> 5, MW += 1, kW = (iW = kW) + KW, iW > bW) {
-               HW = !1;
- ... (16 more removed lines; see GitHub link above)
+     function rC(CC, DC) {
+       if (null === CC || "player" === DC || !QC(CC)) return CC;
+       const lC = {
+         ...CC
+       };
+       return CC.textureOverrides && (lC.textureOverrides = iC(CC.textureOverrides, PC, "texture")), CC.modelOverrides && (lC.modelOverrides = iC(CC.modelOverrides, PC, "model")), CC.skyBoxes && (lC.skyBoxes = iC(CC.skyBoxes, AC, "sky")), CC.customCss && (lC.customCss = function(C … [truncated]
+         const DC = CC => iC(CC, (CC => "string" === typeof CC && !kC(CC)), "CSS"),
+           {
+             fontFaces: lC,
+             classStyles: oC
+           } = yC(CC) ? CC : {},
+           aC = {};
+         for (const [PC, AC] of Object.entries(yC(oC) ? oC : {})) aC[PC] = DC(AC);
+         return {
+           fontFaces: (Array.isArray(lC) ? lC : []).map(DC),
+           classStyles: aC
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L105` → after: `L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L137) · [Before (L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L105)

```diff
-       return hW < TW && (tW = PW(WW, hW, TW - hW, wW, tW)), tW
+       }(CC.customCss)), lC
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L109-L133` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L141) · [Before (L109-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L109-L133)

```diff
-       this.array = WW
-     }
-     tW.prototype.maxCompressedLength = function() {
-       var WW = this.array.length;
-       return 32 + WW + Math.floor(WW / 6)
-     }, tW.prototype.compressToBuffer = function(WW) {
-       var iW, OW = this.array,
-         mW = OW.length,
-         EW = 0,
-         NW = 0;
-       for (NW = function(WW, iW, OW) {
-           do {
-             iW[OW] = 127 & WW, (WW >>>= 7) > 0 && (iW[OW] += 128), OW += 1
-           } while (WW > 0);
-           return OW
-         }(mW, WW, NW); EW < mW;) NW = wW(OW, EW, iW = Math.min(mW - EW, 65536), WW, NW), EW += iW;
- ... (9 more removed lines; see GitHub link above)
+       return "object" === typeof CC && null !== CC && !Array.isArray(CC)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L136-L198` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L144-L155) · [Before (L136-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L136-L198)

```diff
-     function EW(WW, iW, OW, mW) {
-       var EW;
-       for (EW = 0; EW < mW; EW++) WW[iW + EW] = WW[iW - OW + EW]
-     }
- 
-     function NW(WW) {
-       this.array = WW, this.pos = 0
-     }
-     NW.prototype.readUncompressedLength = function() {
-       for (var WW, iW, OW = 0, mW = 0; mW < 32 && this.pos < this.array.length;) {
-         if (WW = this.array[this.pos], this.pos += 1, (iW = 127 & WW) << mW >>> mW !== iW) return -1;
-         if (OW |= iW << mW, WW < 128) return OW;
-         mW += 7
-       }
-       return -1
-     }, NW.prototype.uncompressToBuffer = function(WW) {
- ... (47 more removed lines; see GitHub link above)
+     function iC(CC, DC, lC) {
+       const oC = Object.entries(yC(CC) ? CC : {}),
+         aC = oC.filter((CC => {
+           let [, lC] = CC;
+           return !DC(lC)
+         }));
+       if (aC.length > 0) {
+         const CC = aC.map((CC => {
+           let [DC] = CC;
+           return DC
+         }));
+         console.warn(`Ignoring a custom game texture pack's ${lC} files that name another site: ${CC.join(", ")}`)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L202` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L163) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L202)

```diff
-   41149: (WW, iW, OW) => {
+   55462: (CC, DC, lC) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L207-L306` → after: `L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L167) · [Before (L207-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L207-L306)

```diff
-       k: () => lW,
-       n: () => PW,
-       q: () => AW
-     });
-     var mW = OW(41154);
-     const EW = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       NW = [-1, 1, 2, 3, 4, 5, 6, 8],
-       PW = WW => {
-         if (!WW || WW.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const iW = new mW.c(WW),
-           OW = LW(iW),
-           {
-             frequencyIndex: EW,
-             sampleRate: PW
-           } = cW(iW),
-           wW = iW.readBits(4);
- ... (84 more removed lines; see GitHub link above)
+       m: () => XC
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L310-L313` → after: `L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L185) · [Before (L310-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L310-L313)

```diff
-         this.bytes = WW, this.pos = 0
-       }
-       seekToByte(WW) {
-         this.pos = 8 * WW
+         this.host = CC, this.ready = void 0, this.state = kC, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L315-L320` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L187-L190) · [Before (L315-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L315-L320)

```diff
-       readBit() {
-         const WW = Math.floor(this.pos / 8),
-           iW = this.bytes[WW] ?? 0,
-           OW = 7 - (7 & this.pos),
-           mW = (iW & 1 << OW) >> OW;
-         return this.pos++, mW
+       readyWithin(CC) {
+         return Promise.race([this.ready, new Promise((DC => {
+           setTimeout(DC, CC)
+         }))])
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L322-L326` → after: `L192-L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L192-L193) · [Before (L322-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L322-L326)

```diff
-       readBits(WW) {
-         if (1 === WW) return this.readBit();
-         let iW = 0;
-         for (let OW = 0; OW < WW; OW++) iW <<= 1, iW |= this.readBit();
-         return iW
+       current() {
+         return this.state
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L328-L334` → after: `L195-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L195-L198) · [Before (L328-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L328-L334)

```diff
-       writeBits(WW, iW) {
-         const OW = this.pos + WW;
-         for (let mW = this.pos; mW < OW; mW++) {
-           const WW = Math.floor(mW / 8);
-           let EW = this.bytes[WW];
-           const NW = 7 - (7 & mW);
-           EW &= ~(1 << NW), EW |= (iW & 1 << OW - mW - 1) >> OW - mW - 1 << NW, this.bytes[WW] = EW
+       playerState() {
+         return {
+           pack: this.playerPack,
+           gameSource: null
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L338-L342` → after: `L201-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L201-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L201-L204) · [Before (L338-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L338-L342)

```diff
-       copyBits(WW, iW) {
-         let OW = 0;
-         for (; OW < WW - 7; OW += 8) this.writeBits(8, iW.readBits(8));
-         const mW = WW - OW;
-         mW > 0 && this.writeBits(mW, iW.readBits(mW))
+       onPlayerPackChange(CC) {
+         return this.ownListeners.add(CC), () => {
+           this.ownListeners.delete(CC)
+         }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L344-L348` → after: `L206-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L206-L207) · [Before (L344-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L344-L348)

```diff
-       readAlignedByte() {
-         if (this.pos % 8 !== 0) throw new Error("Bitstream is not byte-aligned.");
-         const WW = this.pos / 8,
-           iW = this.bytes[WW] ?? 0;
-         return this.pos += 8, iW
+       isUsingCustomGameTexturePack(CC) {
+         return (0, cC.c)(this.state, CC)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L350-L351` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L209-L210) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L350-L351)

```diff
-       skipBits(WW) {
-         this.pos += WW
+       setGamePackConfirm(CC) {
+         this.confirmGamePack = CC
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L353-L354` → after: `L212-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L212-L217) · [Before (L353-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L353-L354)

```diff
-       getBitsLeft() {
-         return 8 * this.bytes.length - this.pos
+       subscribe(CC) {
+         return this.listeners.set(CC, null), this.ready.then((() => {
+           this.deliver(CC)
+         })), () => {
+           this.listeners.delete(CC)
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L356-L358` → after: `L219-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L219-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L219-L226) · [Before (L356-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L356-L358)

```diff
-       clone() {
-         const WW = new mW(this.bytes);
-         return WW.pos = this.pos, WW
+       async setPlayerPack(CC) {
+         const DC = yC(CC) ? null : CC;
+         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(DC), this.change({
+           pack: DC,
+           gameSource: null
+         }, !1);
+         const lC = await this.storePlayerPack(DC);
+         return lC && this.announce(), lC
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L360-L427` → after: `L228-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L228-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L228-L239) · [Before (L360-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L360-L427)

```diff
-     }
-   },
-   41160: (WW, iW, OW) => {
-     OW.d(iW, {
-       e: () => QW,
-       g: () => cW,
-       i: () => Wi,
-       k: () => rW,
-       m: () => wW,
-       o: () => BW,
-       q: () => Ai,
-       s: () => UW,
-       v: () => kW,
-       y: () => zW,
-       A: () => KW,
-       E: () => DW,
- ... (52 more removed lines; see GitHub link above)
+       async packForGame(CC, DC, lC) {
+         let aC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
+         await this.readyWithin(Math.max(0, (null !== lC && void 0 !== lC ? lC : performance.now() + bC.b) - performance.now()));
+         const PC = ++this.picks,
+           AC = () => this.uQ || this.picks !== PC || !aC(),
+           KC = () => {
+             this.uQ || this.picks !== PC || aC() || this.usePlayerPack()
+           },
+           LC = (0, oC.l)(CC) ? (0, oC.n)(CC) : null;
+         if (null === LC) return void this.usePlayerPack();
+         let cC;
+         const hC = function(CC) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L429-L467` → after: `L241-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L241-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L241-L250) · [Before (L429-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L429-L467)

```diff
-           1 === iW ? WW = mW.getUint8(OW) : 2 === iW ? WW = mW.getUint16(OW, !1) : 3 === iW ? WW = (0, EW.ub)(mW, OW, !1) : ((0, EW.K)(4 === iW), WW = mW.getUint32(OW, !1)), OW += iW, yield {
-             offset: OW,
-             length: WW
-           }, OW += WW
-         }
-       },
-       AW = WW => 31 & WW,
-       bW = WW => {
-         const iW = [],
-           OW = WW.length;
-         for (let mW = 0; mW < OW; mW++) mW + 2 < OW && 0 === WW[mW] && 0 === WW[mW + 1] && 3 === WW[mW + 2] ? (iW.push(0, 0), mW += 2) : iW.push(WW[mW]);
-         return new Uint8Array(iW)
-       },
-       jW = new Uint8Array([0, 0, 0, 1]),
-       UW = WW => {
-         const iW = WW.reduce(((WW, iW) => WW + jW.byteLength + iW.byteLength), 0),
- ... (23 more removed lines; see GitHub link above)
+           const lC = new Promise(((lC, oC) => {
+             DC = setTimeout((() => {
+               oC(new Error(`no answer in ${CC} ms`))
+             }), CC)
+           }));
+           return lC.catch((() => {})), {
+             passed: lC,
+             clear: () => {
+               clearTimeout(DC)
+             }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L469-L473` → after: `L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L252) · [Before (L469-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L469-L473)

```diff
-           NW += iW, mW.set(PW, NW), NW += PW.byteLength
-         }
-         return mW
-       },
-       sW = WW => {
+         }(2e4);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L475-L501` → after: `L254-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e2da694b9a8e926ddbf58dad5db33282f2ee0e08...build/preprod.bloxd.io/u1vbvt.471173eb#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L254-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u1vbvt.471173eb/bundles/preprod.bloxd.io/chunks/js/236.js#L254-L257) · [Before (L475-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e2da694b9a8e926ddbf58dad5db33282f2ee0e08/bundles/preprod.bloxd.io/chunks/js/236.js#L475-L501)

```diff
-           const iW = [],
-             OW = [],
-             mW = [];
-           for (const EW of xW(WW)) {
-             const NW = WW.subarray(EW.offset, EW.offset + EW.length),
-               PW = AW(NW[0]);
-             PW === cW.SPS ? iW.push(NW) : PW === cW.PPS ? OW.push(NW) : PW === cW.SPS_EXT && mW.push(NW)
-           }
-           if (0 === iW.length) return null;
-           if (0 === OW.length) return null;
-           const NW = iW[0],
-             PW = YW(NW);
-           (0, EW.K)(null !== PW);
-           const LW = 100 === PW.profileIdc || 110 === PW.profileIdc || 122 === PW.profileIdc || 144 === PW.profileIdc;
-           return {
-             configurationVersion: 1,
- ... (11 more removed lines; see GitHub link above)
+           const CC = await Promise.race([DC.packKey(LC), hC.passed]);
+           if (null !== CC && this.onGamePack && this.state.gameSource === CC) return void KC();
+           if (null !== CC && CC === this.skippedKey) return void(this.uQ || this.picks !== PC || this.usePlayerPack());
+           cC = null === CC ? null : await Promise.race([rC(LC, CC, DC), hC.passed])
```
