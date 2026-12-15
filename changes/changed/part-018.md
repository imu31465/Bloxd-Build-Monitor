# Changed — Bundle Modifications Report (Part 018 / 080)

- **Updated at**: `2026-12-16T01:15 JST`
- **Part**: `18 / 80` (**257** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 017](part-017.md) · [Part 019 →](part-019.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (wzxp2c.0107583b → f5x29.8b65fa83 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (29 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 25. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L3024-L3146` → after: `L796-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L796-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/352.js#L796-L802) · [Before (L3024-L3146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/352.js#L3024-L3146)

```diff
- 	// These two don't even work lol
- 	// TODO: Fix them
- 	| "tagSpeedMult"
- 	| "subsequentTagSpeedReductionScalar"
- type GunCategory = (_TypeOf["gunCategories"])[number]
- type WeaponComboInfo = Readonly<{
- 	comboWindowMs: number
- 	comboMultipliers: readonly number[]
- 	backstabAngle?: number // If present, hitting an enemy from behind within this angle (radians) skip to end of combo
- }>
- type AnyMetadataItem = Partial<BlockMetadataItem & NonBlockMetadataItem>
- type CustomItemStat = (_TypeOf["customItemStats"])[number]
- type InvenItem = { name: string; amount: number | null; attributes: ItemAttributes; typeObj: any }
- type RecipesForItem = RecursiveReadonly<
- 	{
- 		requires: { items: ItemName[]; amt: number }[]
- ... (107 more removed lines; see GitHub link above)
+     function BD(DD) {
+       return GD(hD, "dragging" === DD.phase ? {
+         type: "cancel"
+       } : "pending" === DD.phase ? {
+         type: "release"
+       } : rD)
+     }
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L3148-L3150` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L804-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/352.js#L804-L806) · [Before (L3148-L3150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/352.js#L3148-L3150)

```diff
- 	// If a mob drops an item, then we choose a random amount within these bounds.
- 	dropMinAmount?: number
- 	dropMaxAmount?: number
+     function LD(DD, JD, FD) {
+       return Math.hypot(JD - DD.startX, FD - DD.startY) > pD
+     }
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L3152-L4090` → after: `L808-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L808-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/352.js#L808-L818) · [Before (L3152-L4090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/352.js#L3152-L4090)

```diff
- 	// If true, the item will "burst" out of the mob rather than just dropping.
- 	applyBurstImpulseToDrop?: boolean
- }>
- type MobBurstAttackInfo = Readonly<{
- 	burstAttackIntervals: readonly number[]
- }>
- type MobArmour = Partial<Readonly<Record<ArmourPart, MobArmourPiece>>>
- type MobWarpTargetSpecialAttackInfo = Readonly<{
- 	cooldown: number
- 	range: number
- 	sound: string | null
- 	delay: number
- 	minDestinationRadius: number
- 	maxDestinationRadius: number
- 	swingArm: boolean
- 	particleOpts: TempMobParticleOpts | null
- ... (923 more removed lines; see GitHub link above)
+     function SD(DD) {
+       return String(DD)
+     }
+     var fD = FD(12164);
+     const nD = 600,
+       qD = 150;
+ 
+     function ID(DD, JD) {
+       var FD, kD, sD;
+       return "off" === (sD = null === (FD = document.elementFromPoint(DD, JD)) || void 0 === FD || null === (kD = FD.closest(`[${yD}]`)) || void 0 === kD ? void 0 : kD.getAttribute(yD)) || "row" === sD ? sD : null !== sD && void 0 !== sD && /^\d+$/.test(sD) ? Number(sD) : null
+     }
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4348-L4349` → after: `L821-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L821-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/352.js#L821-L829) · [Before (L4348-L4349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/352.js#L4348-L4349)

```diff
-       var op = new Error("Cannot find module '" + pp + "'");
-       throw op.code = "MODULE_NOT_FOUND", op
+       const JD = new AbortController;
+       window.addEventListener("click", (FD => {
+         FD.target instanceof Node && DD.contains(FD.target) && (FD.preventDefault(), FD.stopPropagation()), JD.abort()
+       }), {
+         capture: !0,
+         signal: JD.signal
+       }), setTimeout((() => {
+         JD.abort()
+       }), nD)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L4351-L4360` → after: `L831-L1227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L831-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/352.js#L831-L1227) · [Before (L4351-L4360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/352.js#L4351-L4360)

```diff
-     op.keys = () => [], op.resolve = op, op.id = 54737, pp.exports = op
-   },
-   54688: () => {},
-   54723: () => {},
-   54708: () => {},
-   54746: () => {},
-   54715: () => {},
-   54711: () => {},
-   54699: () => {},
-   54730: () => {}
+ 
+     function CD(DD, JD, FD, kD, sD, UD, xD) {
+       let dD, pD = hD,
+         yD = 0,
+         SD = 0,
+         nD = null,
+         qD = {
+           x: DD.clientX,
+           y: DD.clientY
+         },
+         CD = !1,
+         ZD = !1;
+       const VD = new AbortController,
+         bD = DD.target instanceof Node && DD.target !== JD ? DD.target : null;
+       null === bD || void 0 === bD || bD.addEventListener("touchmove", sD, {
+         passive: !1,
+ ... (381 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/353.js#L4)

```diff
-   54674: (pp, op, gp) => {
+   44719: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/353.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/353.js#L6)

```diff
-       d: () => Zp
+       d: () => dD,
+       e: () => xD,
+       g: () => UD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L8-L6410` → after: `L10-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L10-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/353.js#L10-L26) · [Before (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/353.js#L8-L6410)

```diff
-     const Zp = String.raw`interface Map<K, V> {
-     clear(): void;
-     /**
-      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
-      */
-     delete(key: K): boolean;
-     /**
-      * Executes a provided function once per each key/value pair in the Map, in insertion order.
-      */
-     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
-     /**
-      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
-      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
-      */
-     get(key: K): V | undefined;
-     /**
- ... (6387 more removed lines; see GitHub link above)
+     const kD = 5e3;
+     let sD = null;
+ 
+     function UD(DD) {
+       sD = {
+         key: DD,
+         atMs: performance.now()
+       }
+     }
+ 
+     function xD() {
+       return sD && performance.now() - sD.atMs < kD ? sD.key : null
+     }
+ 
+     function dD() {
+       sD = null
+ ... (1 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L6412-L6414` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/353.js#L28-L33) · [Before (L6412-L6414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/353.js#L6412-L6414)

```diff
-   54672: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Zp
+   45788: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       LegacyAchievementsMenuBody: () => CD,
+       LegacyAchievementsTabLabel: () => SD,
+       LegacyAchievementsTabShown: () => ID,
+       default: () => nD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L6416-L7375` → after: `L35-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L35-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/353.js#L35-L82) · [Before (L6416-L7375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/353.js#L6416-L7375)

```diff
-     const Zp = String.raw`import type {
- 	GameApi,
- 	Console,
- 	EntityId,
- 	Pos,
- 	LifeformId,
- 	PlayerId,
- 	PlayerDbId,
- 	LifeformBodyPart,
- 	PlayerAttemptDamageOtherPlayerOpts,
- 	HittingSoundOverride,
- 	DamageCause,
- 	ItemName,
- 	EnchantmentAttributes,
- 	EnchantmentPerk,
- 	EnchantmentTier,
- ... (944 more removed lines; see GitHub link above)
+     FD(41656);
+     var kD = FD(66),
+       sD = FD(414),
+       UD = FD(1324),
+       xD = FD(1334),
+       dD = FD(1447),
+       uD = FD(1902),
+       pD = FD(44559),
+       zD = FD(44600),
+       jD = FD(45791),
+       tD = FD(44632),
+       eD = FD(44692),
+       yD = FD(44640),
+       hD = FD(44701),
+       rD = FD(41681),
+       GD = FD(44719),
+ ... (32 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L7377-L7378` → after: `L84-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L84-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/353.js#L84-L192) · [Before (L7377-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/353.js#L7377-L7378)

```diff
- export {}
- `
+     function nD() {
+       const DD = (0, zD.c)(),
+         JD = (0, zD.f)(),
+         FD = (0, yD.h)(),
+         [sD] = (0, kD.useState)(GD.e);
+       (0, kD.useEffect)((() => {
+         (0, uD.reportAnalyticsClick)({
+           id: "achievements.open_menu"
+         }), (0, GD.d)()
+       }), []);
+       const UD = (0, rD.i)(JD ? null : hD.i),
+         xD = (0, hD.l)("loaded" === UD.status ? UD.response : null, hD.e);
+       return JD || null !== xD.snapshot ? (0, BD.jsx)(CD, {
+         snapshot: JD ? DD : xD.snapshot,
+         canChange: JD,
+         saveShowcase: JD ? cD : xD.saveShowcase,
+ ... (93 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L17) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/354.js#L4)

```diff
-   54680: (pp, op, gp) => {
+   44722: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       BloxdInformation: () => eD
+     });
+     var kD = FD(1447),
+       sD = FD(66),
+       UD = FD(105),
+       xD = FD(1862),
+       dD = FD(791),
+       uD = FD(1788),
+       pD = FD(1349);
+     const zD = (0, sD.lazy)((() => Promise.all([FD.e(174), FD.e(722)]).then((() => FD(9391))))),
+       jD = (0, sD.lazy)((() => FD.e(177).then((() => FD(9406)))));
+ 
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L6-L116` → after: `L19-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L19-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/354.js#L19-L80) · [Before (L6-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/354.js#L6-L116)

```diff
-       return Zp = Object.assign ? Object.assign.bind() : function(pp) {
-         for (var op = 1; op < arguments.length; op++) {
-           var gp = arguments[op];
-           for (var Zp in gp)({}).hasOwnProperty.call(gp, Zp) && (pp[Zp] = gp[Zp])
-         }
-         return pp
-       }, Zp.apply(null, arguments)
-     }
-     gp.d(op, {
-       e: () => bp,
-       h: () => Dp
-     });
-     var Tp = !1;
-     try {
-       Tp = "undefined" !== typeof localStorage
-     } catch (qp) {}
- ... (95 more removed lines; see GitHub link above)
+       return (0, pD.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, pD.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+         }), (0, pD.jsx)("p", {
+           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
+         }), (0, pD.jsx)("h3", {
+           children: "1. How to Report"
+         }), (0, pD.jsxs)("p", {
+           children: ["Please follow the instructions on", " ", (0, pD.jsx)("a", {
+             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
+             target: "_blank",
+             rel: "noreferrer",
+             children: "this form"
+           }), " ", "to report the exploit."]
+ ... (46 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L119-L147` → after: `L83-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L83-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/354.js#L83-L122) · [Before (L119-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/354.js#L119-L147)

```diff
-     function ap(pp) {
-       throw new Error("Method '" + pp + "' is not implemented.")
-     }
- 
-     function Bp(pp, op) {
-       return function() {
-         for (var gp = arguments.length, Zp = new Array(gp), Tp = 0; Tp < gp; Tp++) Zp[Tp] = arguments[Tp];
-         var zp = op.apply(void 0, Zp),
-           Dp = "string" === typeof zp ? zp.slice(0, 80) + "..." : zp;
-         return Op.apply(void 0, ["> " + pp].concat(Zp)), Op("< " + Dp), zp
-       }
-     }
-     var Ip = function(pp) {
-         return Zp({}, pp.getDefaultCompilerOptions(), {
-           jsx: pp.JsxEmit.React,
-           strict: !0,
- ... (13 more removed lines; see GitHub link above)
+     function eD() {
+       const {
+         t: DD
+       } = (0, kD.I)(), [JD, FD] = (0, sD.useState)("partnersAndCredits"), eD = {
+         partnersAndCredits: {
+           title: UD.featureFlags.usePartnerLinks ? DD("homePage:partnersAndCredits") : DD("homePage:credits"),
+           content: (0, pD.jsxs)(pD.Fragment, {
+             children: [(0, pD.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: UD.featureFlags.usePartnerLinks ? DD("homePage:partnersAndCredits") : DD("homePage:credits")
+             }), UD.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: DD("homePage:bloxdIngameRules"),
+           content: (0, pD.jsxs)(pD.Fragment, {
+ ... (24 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L149-L229` → after: `L124-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L124-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/354.js#L124-L151) · [Before (L149-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/354.js#L149-L229)

```diff
- 
-     function bp(pp) {
-       return {
-         args: [],
-         createDirectory: function() {
-           return ap("createDirectory")
-         },
-         directoryExists: Bp("directoryExists", (function(op) {
-           return Array.from(pp.keys()).some((function(pp) {
-             return pp.startsWith(op)
-           }))
-         })),
-         exit: function() {
-           return ap("exit")
-         },
-         fileExists: Bp("fileExists", (function(op) {
- ... (65 more removed lines; see GitHub link above)
+       return (0, pD.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, pD.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(eD).map((kD => (0, pD.jsx)(xD.X, {
+             active: JD === kD,
+             onClick: () => {
+               FD(kD)
+             },
+             children: DD(eD[kD].title)
+           }, kD))), UD.featureFlags.usePartnerLinks && (0, pD.jsx)(pD.Fragment, {
+             children: (0, pD.jsxs)(xD.X, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+               children: [(0, pD.jsx)(uD.e, {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L125586` → after: `L4-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L25) · [Before (L4-L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L125586)

```diff
-   54693: (pp, op, gp) => {
-     var Zp = "/index.js",
-       Tp = {};
-     (pp => {
-       var op = Object.defineProperty,
-         Tp = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (pp, gp) => {
-           for (var Zp in gp) op(pp, Zp, {
-             get: gp[Zp],
-             enumerable: !0
-           })
-         }),
-         zp = {};
-       Tp(zp, {
-         ANONYMOUS: () => E9,
-         AccessFlags: () => Bz,
-         AssertionLevel: () => Sg,
- ... (125567 more removed lines; see GitHub link above)
+   44728: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       blankPhotoCode: () => uD,
+       reportBlankPhoto: () => pD
+     });
+     var kD = FD(2522),
+       sD = FD(1578),
+       UD = FD(105),
+       xD = FD(938),
+       dD = FD(6632);
+ 
+     function uD(DD, JD, FD, kD, sD) {
+       return `${DD}-${JD}-${null===FD?"noloss":FD>=kD?"loss_photo":`loss_${(0,dD.j)(kD-FD)}`}-${sD}`
+     }
+ 
+     function pD(DD, JD, FD, dD) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/356.js#L4)

```diff
-   54972: (pp, op, gp) => {
+   44781: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/356.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/356.js#L6)

```diff
-       collectImportedWorldCodePluginNames: () => Bp
+       d: () => mD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L8-L11` → after: `L8-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L8-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L28) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L11)

```diff
-     var Zp = gp(4234),
-       Tp = gp(41674),
-       zp = gp(54693),
-       Op = gp.n(zp);
+     var kD = FD(66),
+       sD = FD(6837),
+       UD = FD(1447),
+       xD = FD(2772),
+       dD = FD(2100),
+       uD = FD(1902),
+       pD = FD(5340),
+       zD = FD(1862),
+       jD = FD(1875),
+       tD = FD(2677),
+       eD = FD(42180),
+       yD = FD(42193),
+       hD = FD(42191),
+       rD = FD(42186),
+       GD = FD(3082),
+       BD = FD(42306),
+ ... (5 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L14-L22` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/356.js#L31-L33) · [Before (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/356.js#L14-L22)

```diff
-       return Op().isImportDeclaration(pp) && Op().isStringLiteral(pp.moduleSpecifier) && function(pp) {
-         const op = pp.importClause;
-         if (!op) return !0;
-         if (op.isTypeOnly) return !1;
-         const gp = op.namedBindings;
-         return !(gp && !Op().isNamespaceImport(gp)) || !!op.name || gp.elements.some((pp => !pp.isTypeOnly))
-       }(pp) || Op().isExportDeclaration(pp) && pp.moduleSpecifier && Op().isStringLiteral(pp.moduleSpecifier) && function(pp) {
-         return !pp.isTypeOnly && (!pp.exportClause || !Op().isNamedExports(pp.exportClause) || 0 === pp.exportClause.elements.length || pp.exportClause.elements.some((pp => !pp.isTypeOnly)))
-       }(pp) ? pp.moduleSpecifier.text : Op().isImportEqualsDeclaration(pp) && !pp.isTypeOnly && Op().isExternalModuleReference(pp.moduleReference) && pp.moduleReference.expression && Op().isStringLiteral(pp.moduleReference.expression) ? pp.moduleReference.expression.text : Op().i … [truncated]
+       const JD = new Set;
+       for (const FD of DD) JD.add(FD.toLowerCase());
+       return JD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L25-L57` → after: `L40-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L40-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/356.js#L40-L211) · [Before (L25-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/356.js#L25-L57)

```diff
-     function ap(pp, op, gp) {
-       if (!op.startsWith("./") && !op.startsWith("../")) return;
-       const Tp = ((pp.includes("/") ? pp.slice(0, pp.lastIndexOf("/") + 1) : "") + op).split("/"),
-         zp = [];
-       for (const Zp of Tp)
-         if ("" !== Zp && "." !== Zp)
-           if (".." !== Zp) zp.push(Zp);
-           else {
-             if (0 === zp.length) return;
-             zp.pop()
-           } const Op = zp.join("/");
-       for (const Dp of [Op, `${Op}.ts`, `${Op}.js`])
-         if (Dp in gp && !(0, Zp.k)(Dp)) return Dp
-     }
- 
-     function Bp(pp) {
- ... (17 more removed lines; see GitHub link above)
+     function bD(DD) {
+       var JD, FD;
+       let {
+         state: sD,
+         lobbyName: uD,
+         listed: zD,
+         isListed: jD,
+         nB: tD,
+         uZ: eD,
+         statusOf: yD
+       } = DD;
+       const {
+         t: hD,
+         selectedLanguage: GD
+       } = (0, UD.I)(), BD = (0, dD.j)(), bD = (0, xD.l)("players"), TD = null === bD.localId ? null : null !== (JD = null === (FD = bD.byId[bD.localId]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null, iD = (0, kD.useMemo)((() => (0, rD.k)(BD.friends, uD, sD.her … [truncated]
+         let {
+ ... (156 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L59` → after: `L213-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L213-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/356.js#L213-L243) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/356.js#L59)

```diff
-             Op().forEachChild(Bp, Ip)
+           })]
+         }), xD("colour")]
+       })
+     }
+ 
+     function iD(DD) {
+       let {
+         value: JD,
+         ariaLabel: FD,
+         onSave: sD
+       } = DD;
+       const UD = (0, kD.useRef)(null),
+         xD = (0, kD.useRef)({
+           value: JD,
+           onSave: sD
+         });
+ ... (15 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L61-L63` → after: `L245-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L245-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/356.js#L245-L615) · [Before (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/356.js#L61-L63)

```diff
-         Ip(Bp)
-       }
-       return [...op].sort()
+         return DD.addEventListener("change", JD), () => {
+           DD.removeEventListener("change", JD), pD(DD)
+         }
+       }), []), (0, VD.jsx)("input", {
+         ref: UD,
+         type: "color",
+         className: "LobbyManageColour",
+         defaultValue: JD,
+         "aria-label": FD,
+         onInput: () => {
+           uD.current = !0
+         },
+         onBlur: DD => {
+           pD(DD.currentTarget)
+         }
+       })
+ ... (355 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L66` → after: `L618-L860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L618-L860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/356.js#L618-L860) · [Before (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/356.js#L66)

```diff
-   54737: pp => {
+   44768: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => CD
+     });
+     var kD = FD(66),
+       sD = FD(1447),
+       UD = FD(2772),
+       xD = FD(5340),
+       dD = FD(1862),
+       uD = FD(1788),
+       pD = FD(41959),
+       zD = FD(1902),
+       jD = FD(5189),
+       tD = FD(5348),
+       eD = FD(42200),
+       yD = FD(5051),
+ ... (227 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L68-L69` → after: `L862-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L862-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/356.js#L862-L984) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/356.js#L68-L69)

```diff
-       var op = new Error("Cannot find module '" + pp + "'");
-       throw op.code = "MODULE_NOT_FOUND", op
+       var JD, FD, zD, jD;
+       let {
+         manage: tD,
+         focusRequest: eD,
+         onFocused: yD
+       } = DD;
+       const {
+         t: hD
+       } = (0, sD.I)(), rD = (0, UD.l)("players"), LD = (0, UD.l)("hiddenPlayerNames"), SD = (0, kD.useRef)(null), {
+         state: CD
+       } = tD, ZD = null === rD.localId ? null : null !== (JD = null === (FD = rD.byId[rD.localId]) || void 0 === FD ? void 0 : FD.name) && void 0 !== JD ? JD : null, [VD] = (0, kD.useState)((() => (0, pD.r)(CD, ZD))), bD = (0, pD.n)(VD, CD, ZD), [TD, iD] = (0, kD.useState)(!1), m … [truncated]
+       (0, kD.useEffect)((() => {
+         var DD, JD;
+         if (null === eD) return;
+         const FD = null === (DD = SD.current) || void 0 === DD ? void 0 : DD.querySelector(`[data-lobby-manage-row="${CSS.escape(eD.name)}"]`);
+         null === FD || void 0 === FD || FD.scrollIntoView({
+ ... (107 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L73-L79` → after: `L987-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L987-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/356.js#L987-L1345) · [Before (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/356.js#L73-L79)

```diff
-   54723: () => {},
-   54708: () => {},
-   54746: () => {},
-   54715: () => {},
-   54711: () => {},
-   54699: () => {},
-   54730: () => {}
+   44790: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => nD
+     });
+     var kD = FD(66),
+       sD = FD(1447),
+       UD = FD(2772),
+       xD = FD(1902),
+       dD = FD(5340),
+       uD = FD(42306),
+       pD = FD(9546),
+       zD = FD(1761),
+       jD = FD(1862),
+       tD = FD(5051),
+       eD = FD(2204),
+       yD = FD(1788),
+ ... (343 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/357.js#L4-L6)

```diff
-   54764: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       default: () => Sp
+   45589: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => jD,
+       f: () => kD,
+       g: () => pD,
+       j: () => sD,
+       n: () => xD,
+       r: () => dD,
+       s: () => uD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L8-L23` → after: `L14-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L14-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/357.js#L14-L168) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/357.js#L8-L23)

```diff
-     var Zp = gp(64),
-       Tp = gp(7369),
-       zp = gp(2279),
-       Op = gp(1396),
-       Dp = gp.n(Op),
-       ap = gp(1954),
-       Bp = gp(1521),
-       Ip = gp(7337),
-       lp = gp(7354),
-       bp = gp(7360),
-       jp = gp(1620);
- 
-     function qp(pp) {
-       return pp.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
-     }
-     Ip.d.registerLanguage("javascript", lp.e), Ip.d.registerLanguage("typescript", bp.b);
+     const kD = 1.001,
+       sD = .501,
+       UD = .025,
+       xD = .75,
+       dD = .375,
+       uD = 1 - (1 - xD) / (1 - dD);
+     const pD = .08,
+       zD = 4;
+ 
+     function jD() {
+       const DD = sD,
+         JD = UD,
+         FD = DD - JD / 2,
+         kD = (2 * DD - 2 * JD) / (2 * zD - 1),
+         xD = [];
+       for (const sD of [-FD, FD])
+ ... (139 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L26-L27` → after: `L171-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L171-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/357.js#L171-L209) · [Before (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/357.js#L26-L27)

```diff
-       const gp = qp(pp).replace(/"/g, "&quot;");
-       return `<button type="button" class="DocsCopyButton ${op}" title="${gp}" aria-label="${gp}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
+       return 1e3 * (null !== JD && void 0 !== JD ? JD : 0) / DD.opMs
+     }
+ 
+     function fD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const FD = SD(LD["Coolant Mixer"], jD) * JD;
+       return DD <= 0 ? 0 : Math.ceil(DD / FD - 1e-9)
+     }
+     const nD = "baf2Water",
+       qD = "baf2WaterRequest"
+   },
+   45618: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => ND,
+       c: () => aD
+     });
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L31-L39` → after: `L213-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L213-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/357.js#L213-L340) · [Before (L31-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/357.js#L31-L39)

```diff
-       const gp = [],
-         Zp = pp.toLowerCase(),
-         Tp = op.toLowerCase();
-       let zp = 0;
-       for (; zp < pp.length;) {
-         const Op = Zp.indexOf(Tp, zp);
-         if (-1 === Op) {
-           gp.push(pp.slice(zp));
-           break
+       return DD[0] === JD[0] && DD[1] === JD[1]
+     }
+ 
+     function tD(DD, JD) {
+       return DD[0] * JD[0] + DD[1] * JD[1] === 0
+     }
+     const eD = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var yD = FD(12753);
+ 
+     function hD(DD, JD, FD, kD, sD) {
+       return JD < yD.m || JD >= yD.m + yD.n || Math.floor(DD / yD.s) === Math.floor(kD / yD.s) && Math.floor(FD / yD.s) === Math.floor(sD / yD.s)
+ ... (112 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L41-L45` → after: `L342-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L342-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/357.js#L342-L528) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/357.js#L41-L45)

```diff
-         Op > zp && gp.push(pp.slice(zp, Op)), gp.push((0, jp.jsx)("mark", {
-           className: "DocsHighlight",
-           children: pp.slice(Op, Op + op.length)
-         }, Op)), zp = Op + op.length
-       }
+       }
+       stairsAt(DD, JD, FD, kD) {
+         const sD = DD(JD, FD, kD);
+         return this.handles(sD) ? this.stairsOf(sD) : null
+       }
+       cornerAt(DD, JD, FD, kD, sD) {
+         let {
+           rot: UD,
+           half: xD
+         } = sD;
+         const dD = pD[UD],
+           uD = sD => {
+             let [dD, uD] = sD;
+             const pD = this.stairsAt(DD, JD + dD, FD, kD + uD);
+             return null !== pD && pD.rot === UD && pD.half === xD
+           },
+ ... (171 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L48-L51` → after: `L531-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L531-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/357.js#L531-L562) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/357.js#L48-L51)

```diff
-     var Up = gp(1875),
-       rp = gp(1847),
-       dp = gp(37784),
-       Vp = gp(37793);
+ 
+     function aD(DD) {
+       for (const kD of MD) {
+         var JD, FD;
+         if (kD.handles(DD)) return null !== (JD = null === (FD = kD.placedBy) || void 0 === FD ? void 0 : FD.call(kD, DD)) && void 0 !== JD ? JD : null
+       }
+       return null
+     }
+   },
+   45623: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => cD,
+       c: () => SD,
+       e: () => LD
+     });
+     var kD = FD(12684),
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L53-L70` → after: `L564-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L564-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/357.js#L564-L565) · [Before (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/357.js#L53-L70)

```diff
-         clientOptions: {
-           tabStep: "docsClientOptionsTab",
-           tabText: "codeEditor:tutorialClientOptionsTab",
-           pageStep: "docsClientOptions",
-           pageText: "codeEditor:tutorialClientOptions"
-         },
-         apiReference: {
-           tabStep: "docsApiReferenceTab",
-           tabText: "codeEditor:tutorialApiReferenceTab",
-           pageStep: "docsApiReference",
-           pageText: "codeEditor:tutorialApiReference"
-         },
-         callbacks: {
-           tabStep: "docsCallbacksTab",
-           tabText: "codeEditor:tutorialCallbacksTab",
-           pageStep: "docsCallbacks",
- ... (2 more removed lines; see GitHub link above)
+         water: tD(!0, ["Condenser"], ["Centrifuge", "Synthesizer", xD.b]),
+         cryo: tD(!1, [xD.b], [])
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L72-L217` → after: `L567-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L567-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/357.js#L567-L682) · [Before (L72-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/357.js#L72-L217)

```diff
-       Sp = (0, Zp.memo)((function(pp) {
-         var op, gp, Op, lp, bp, Sp, Rp;
-         let {
-           popOutDocs: Fp,
-           hideDocs: Ap,
-           tutorialEnabled: yp
-         } = pp;
-         const [sp, Jp] = (0, Zp.useState)(Tp.b[0].id), Lp = (0, Zp.useRef)(null), kp = (0, Zp.useRef)(null), [Mp, np] = (0, Zp.useState)(""), [Xp, mp] = (0, Zp.useState)(0), [Wp, cp] = (0, Zp.useState)(null), [Gp, wp] = (0, Zp.useState)(!1), [Pp, Hp] = (0, Zp.useState)(160), Yp = … [truncated]
-         (0, Zp.useEffect)((() => {
-           tp && Mp.length > 0 && (np(""), hp((pp => pp + 1)))
-         }), [tp, Mp]);
-         const ep = Mp.length > 0,
-           fp = (0, Zp.useMemo)((() => function(pp) {
-             if (!pp) return [];
-             const op = pp.toLowerCase(),
-               gp = [];
- ... (130 more removed lines; see GitHub link above)
+       yD = new Set([...eD.water.roots, ...eD.cryo.roots]),
+       hD = {
+         nx: [-1, 0, 0],
+         ny: [0, -1, 0],
+         nz: [0, 0, -1],
+         px: [1, 0, 0],
+         py: [0, 1, 0],
+         pz: [0, 0, 1]
+       },
+       rD = sD.g.map((DD => hD[DD])),
+       GD = rD.map((DD => {
+         let [JD, FD, kD] = DD;
+         return xD.w.findIndex((DD => {
+           let [sD, UD, xD] = DD;
+           return sD === JD && UD === FD && xD === kD
+         }))
+ ... (100 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L219-L423` → after: `L684-L718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L684-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/357.js#L684-L718) · [Before (L219-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/357.js#L219-L423)

```diff
-             const gp = null === (op = vp[pp]) || void 0 === op ? void 0 : op.tabStep;
-             gp && gp === Qp && (0, Vp.e)(gp), pp !== sp ? (wp(!0), Jp(pp), mp(0), kp.current && (kp.current.scrollTop = 0), ep && cp(0)) : wp(!Gp)
-           }), [ep, sp, Gp, Qp]),
-           Oo = (0, Zp.useCallback)((pp => {
-             var op;
-             const gp = Array.from((null === (op = kp.current) || void 0 === op ? void 0 : op.querySelectorAll(".DocsH2, .DocsH3")) || []).find((op => {
-               var gp;
-               return null === (gp = op.textContent) || void 0 === gp ? void 0 : gp.includes(pp)
-             }));
-             gp && gp.scrollIntoView({
-               block: "start",
-               behavior: "smooth"
-             })
-           }), [kp]),
-           Do = (0, Zp.useCallback)((pp => {
-             var op, gp;
- ... (189 more removed lines; see GitHub link above)
+             return !0 === (null === (JD = nD(DD)) || void 0 === JD ? void 0 : JD.full)
+           }(eD) : ID(DD, JD, FD, sD, yD, hD);
+         return (0, kD.i)((0, UD.l)(yD, hD, LD))
+       }
+     }
+   },
+   45371: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD,
+       g: () => UD
+     });
+     const kD = ["Chest", "Loot Chest", "Moonstone Chest"],
+       sD = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+ ... (19 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/358.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/358.js#L4-L6)

```diff
-   54964: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       openSeasonPassRewardsCreditedPopup: () => Op
+   45406: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => GD,
+       d: () => eD,
+       h: () => jD,
+       l: () => dD,
+       n: () => LD,
+       q: () => uD,
+       r: () => tD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L8-L10` → after: `L14-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L14-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/358.js#L14-L47) · [Before (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/358.js#L8-L10)

```diff
-     var Zp = gp(1840),
-       Tp = gp(1844),
-       zp = gp(1620);
+     var kD = FD(12773),
+       sD = FD(12684);
+     const UD = kD.m.map((DD => {
+         const JD = (0, kD.h)(DD.source, DD.reach).map((DD => sD.h[DD].id)),
+           FD = "water" === DD.family;
+         return Object.freeze({
+           name: DD.kind,
+           family: DD.family,
+           reach: DD.reach,
+           stepTicks: FD ? 5 : 10,
+           slopeDistance: FD ? 4 : 2,
+           sourceId: sD.h[DD.source].id,
+           fallingId: sD.h[(0, kD.d)(DD.source)].id,
+           flowingIds: Object.freeze(JD),
+           makesSources: "placedWater" === DD.kind,
+           stillId: sD.h[DD.still].id
+ ... (18 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L13-L36` → after: `L50-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L50-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/358.js#L50-L103) · [Before (L13-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/358.js#L13-L36)

```diff
-       Zp.NotificationProvider.showCustomPopup({
-         body: op => (0, zp.jsx)(Tp.i, {
-           className: "SeasonPassRewardsCreditedPopup",
-           title: "seasonPass:rewardsCreditedTitle",
-           subtitle: "seasonPass:rewardsCreditedText",
-           confirm: {
-             text: "general:ok",
-             onClick: op
-           },
-           children: (0, zp.jsx)("ul", {
-             className: "SeasonPassRewardsCreditedList",
-             children: pp.map((pp => {
-               let {
-                 name: op,
-                 amount: gp
-               } = pp;
- ... (8 more removed lines; see GitHub link above)
+       return UD.find((JD => JD.name === DD))
+     }
+ 
+     function uD(DD) {
+       return null === DD ? void 0 : xD.get(DD)
+     }
+     const pD = new Uint8Array(65536);
+     for (const [fD, nD] of xD) pD[fD] = "source" === nD.state ? 1 : 2;
+     const zD = new Map;
+     for (const fD of UD) zD.set(fD.stillId, fD.family);
+ 
+     function jD(DD) {
+       var JD, FD;
+       return null !== (JD = null === (FD = uD(DD)) || void 0 === FD ? void 0 : FD.kind.family) && void 0 !== JD ? JD : tD(DD)
+     }
+ 
+ ... (38 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/359.js#L4)

```diff
-   54976: (pp, op, gp) => {
+   45703: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L6` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/359.js#L6-L7) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/359.js#L6)

```diff
-       ensureLocalBloxdTypes: () => Up
+       e: () => fD,
+       g: () => LD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L8-L17` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/359.js#L9-L19) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/359.js#L8-L17)

```diff
-     var Zp = gp(7392),
-       Tp = gp(54674),
-       zp = gp(54672),
-       Op = gp(41666),
-       Dp = gp(41674),
-       ap = gp(41682);
-     const Bp = JSON.stringify({
-       name: "@bloxd",
-       types: "index.d.ts"
-     }, null, "\t") + "\n";
+     var kD = FD(43307),
+       sD = FD(43310),
+       UD = FD(43112),
+       xD = FD(43276),
+       dD = FD(43305),
+       uD = FD(43300),
+       pD = FD(43163),
+       zD = FD(43177),
+       jD = FD(43403),
+       tD = FD(43494),
+       eD = FD(43360);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L19-L20` → after: `L21-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L21-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/359.js#L21-L45) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/359.js#L19-L20)

```diff
-     function Ip(pp) {
-       return pp.replace(/^\//, "")
+     function yD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const kD = JD.width,
+         sD = JD.height;
+       if (DD instanceof Float32Array) {
+         let JD = DD.byteLength / DD.BYTES_PER_ELEMENT;
+         const FD = new Uint8Array(JD);
+         for (; --JD >= 0;) {
+           let kD = DD[JD];
+           kD < 0 ? kD = 0 : kD > 1 && (kD = 1), FD[JD] = 255 * kD
+         }
+         DD = FD
+       }
+       const UD = document.createElement("canvas");
+       UD.width = kD, UD.height = sD;
+       const xD = UD.getContext("2d");
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L24-L35` → after: `L49-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/359.js#L49-L54) · [Before (L24-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/359.js#L24-L35)

```diff
-       return Ip((0, Dp.s)(pp.name, "")).replace(/\/$/, "")
-     }
- 
-     function bp(pp) {
-       return pp.typesVfsPath.slice(pp.typesVfsPath.lastIndexOf("/") + 1)
-     }
- 
-     function jp(pp) {
-       return JSON.stringify({
-         name: pp.specifier,
-         types: bp(pp)
-       }, null, "\t") + "\n"
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const kD = DD.getInternalTexture();
+       if (!kD) return null;
+       const sD = DD._readPixelsSync(JD, FD);
+       return sD ? yD(sD, DD.getSize(), kD.invertY) : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L38-L44` → after: `L57-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L57-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/359.js#L57-L62) · [Before (L38-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/359.js#L38-L44)

```diff
-       let op = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
-       const gp = [];
-       for await (const [Zp, Tp] of pp.entries()) {
-         const pp = op ? `${op}/${Zp}` : Zp;
-         "directory" !== Tp.kind ? gp.push(pp) : gp.push(...await qp(Tp, pp))
-       }
-       return gp
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const kD = DD.getInternalTexture();
+       if (!kD) return null;
+       const sD = await DD.readPixels(JD, FD);
+       return sD ? yD(sD, DD.getSize(), kD.invertY) : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L46-L68` → after: `L64-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L64-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/359.js#L64-L536) · [Before (L46-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/359.js#L46-L68)

```diff
-     async function Cp(pp, op, gp) {
-       const Zp = lp(op),
-         Tp = await (0, ap.g)(pp, Zp);
-       if (!Tp) return;
-       const zp = new Set([bp(op), "package.json"]);
-       if (gp)
-         for (const ap of Object.keys(op.files)) zp.add(ap);
-       const Op = await qp(Tp),
-         Dp = new Set;
-       for (const lp of Op) {
-         if (zp.has(lp)) continue;
-         await (0, ap.w)(pp, `${Zp}/${lp}`);
-         const op = lp.split("/");
-         for (let pp = 1; pp < op.length; pp++) Dp.add(op.slice(0, pp).join("/"))
-       }
-       const Bp = [...Dp].sort(((pp, op) => op.split("/").length - pp.split("/").length));
- ... (7 more removed lines; see GitHub link above)
+     var GD = FD(43721),
+       BD = FD(43329);
+     let LD = (() => {
+         var DD;
+         let JD, FD, yD, LD, SD, fD, nD, qD, ID, cD, CD, ZD, VD, bD = dD.e,
+           TD = [],
+           iD = [],
+           mD = [],
+           KD = [],
+           ED = [],
+           YD = [],
+           MD = [],
+           ND = [],
+           aD = [],
+           RD = [],
+           HD = [],
+ ... (457 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L70-L107` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/359.js#L538-L539) · [Before (L70-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/359.js#L70-L107)

```diff
-     function ip(pp) {
-       const op = {
-         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
-       };
-       for (const Zp of Object.values(Op.c)) op[Zp.specifier] = [`.${Zp.typesVfsPath}`];
-       const gp = [];
-       for (const Zp of pp)
-         for (const pp of Object.keys(Zp.files)) gp.push(Ip((0, Dp.s)(Zp.name, pp)));
-       return JSON.stringify({
-         compilerOptions: {
-           allowJs: !0,
-           checkJs: !1,
-           strict: !1,
-           module: "ESNext",
-           moduleResolution: "bundler",
-           target: "ES2015",
- ... (22 more removed lines; see GitHub link above)
+     function fD() {
+       SD || (SD = !0, (0, uD.c)("BABYLON.Texture", LD), BD.b._TextureParser = LD.Parse)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/360.js#L4)

```diff
-   55154: (pp, op, gp) => {
+   45791: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/360.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/360.js#L6)

```diff
-       b: () => Bp
+       d: () => PD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L16` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/360.js#L8-L87) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/360.js#L8-L16)

```diff
-     var Zp = gp(42311),
-       Tp = gp(42337),
-       zp = gp(42304),
-       Op = gp(42319),
-       Dp = gp(42390);
-     class ap {
-       constructor(pp, op, gp, Zp) {
-         this.name = pp, this.worldAxisForNormal = op, this.worldAxisForFileX = gp, this.worldAxisForFileY = Zp
-       }
+     var kD = FD(66),
+       sD = FD(1319),
+       UD = FD.n(sD),
+       xD = FD(41676),
+       dD = FD(1447),
+       uD = FD(1788),
+       pD = FD(6797),
+       zD = FD(44616),
+       jD = FD(424),
+       tD = FD(12636),
+       eD = FD(41669),
+       yD = FD(1349);
+     const hD = (0, kD.memo)((function(DD) {
+       let {
+         badge: JD,
+         rarities: FD,
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L18-L143` → after: `L89-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L89-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/360.js#L89-L214) · [Before (L18-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/360.js#L18-L143)

```diff
-     class Bp {
-       static _NearestPow2Floor(pp) {
-         return pp <= 1 ? 1 : 1 << Math.floor(Math.log2(pp))
-       }
-       static ConvertCubeMapTextureToSphericalPolynomial(pp) {
-         if (!pp.isCube) return null;
-         pp.rK()?.kU().flushFramebuffer();
-         const op = pp.getSize().width,
-           gp = pp._sphericalPolynomialTargetSize,
-           Zp = gp > 0 ? this._NearestPow2Floor(gp) : 0,
-           Tp = !pp.noMipmap && !0 === pp._texture?.generateMipMaps,
-           zp = Zp > 0 && Zp < op && Tp,
-           Op = zp ? Math.max(0, Math.round(Math.log2(op / Zp))) : 0,
-           Dp = zp ? Math.max(1, Math.floor(op / Math.pow(2, Op))) : op,
-           ap = pp.readPixels(0, Op, void 0, !1),
-           Bp = pp.readPixels(1, Op, void 0, !1);
- ... (110 more removed lines; see GitHub link above)
+     var GD = FD(1862),
+       BD = FD(1761),
+       LD = FD(44632),
+       SD = FD(44634),
+       fD = FD(44637),
+       nD = FD(44647),
+       qD = FD(44652),
+       ID = FD(44657),
+       cD = FD(44665),
+       CD = FD(1530);
+ 
+     function ZD(DD) {
+       let {
+         badge: JD,
+         snapshot: FD,
+         context: sD,
+ ... (110 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L159` → after: `L218-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L218-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/360.js#L218-L236) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/360.js#L159)

```diff
-       return pp.charCodeAt(0) + (pp.charCodeAt(1) << 8) + (pp.charCodeAt(2) << 16) + (pp.charCodeAt(3) << 24)
+       let {
+         view: JD
+       } = DD;
+       const {
+         t: FD,
+         selectedLanguage: kD
+       } = (0, dD.I)();
+       return null !== JD.unlockedAt ? (0, yD.jsx)("span", {
+         className: "AchievementCabinetDetailDate",
+         children: JD.undated ? FD("achievements:earned") : FD("achievements:unlockedOn", {
+           date: (0, eD.c)(kD.code, JD.unlockedAt)
+         })
+       }) : JD.hidden ? (0, yD.jsx)("span", {
+         className: "AchievementCabinetDetailSecret",
+         children: FD("achievements:secretProgress")
+       }) : JD.progress && (0, yD.jsx)(ID.c, {
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L161-L305` → after: `L238-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L238-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/360.js#L238-L562) · [Before (L161-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/360.js#L161-L305)

```diff
-     const Ip = Bp("DXT1"),
-       lp = Bp("DXT3"),
-       bp = Bp("DXT5"),
-       jp = Bp("DX10");
-     class qp {
-       static GetDDSInfo(pp) {
-         const op = new Int32Array(pp.buffer, pp.byteOffset, 31),
-           gp = new Int32Array(pp.buffer, pp.byteOffset, 35);
-         let Zp = 1;
-         op[2] & Dp && (Zp = Math.max(1, op[7]));
-         const Tp = op[21],
-           zp = Tp === jp ? gp[32] : 0;
-         let Op = 0;
-         switch (Tp) {
-           case 113:
-             Op = 2;
- ... (129 more removed lines; see GitHub link above)
+ 
+     function bD(DD) {
+       let {
+         view: JD,
+         next: FD,
+         onPick: kD
+       } = DD;
+       const {
+         t: sD,
+         selectedLanguage: xD
+       } = (0, dD.I)(), uD = null === JD.unlockedAt, pD = uD ? (0, eD.S)(sD, xD.code, JD.xp) : JD.undated ? sD("achievements:earned") : (0, eD.c)(xD.code, JD.unlockedAt);
+       return (0, yD.jsxs)("button", {
+         type: "button",
+         className: UD()("AchievementCabinetTier", (0, SD.h)(JD.difficulty), {
+           Locked: uD,
+           Next: FD
+ ... (309 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L307-L356` → after: `L564-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L564-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/360.js#L564-L577) · [Before (L307-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/360.js#L307-L356)

```diff
-         return zp
-       }
-       static UploadDDSLevels(pp, op, gp, Zp, Op, ap) {
-         let Bp = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : -1,
-           Cp = arguments.length > 7 ? arguments[7] : void 0,
-           ip = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8],
-           Up = null;
-         Zp.sphericalPolynomial && (Up = []);
-         const rp = !!pp.getCaps().s3tc;
-         op.generateMipMaps = Op;
-         const dp = new Int32Array(gp.buffer, gp.byteOffset, 31);
-         let Vp, vp, Sp, Rp, Fp, Ap, yp, sp = 0,
-           Jp = 0,
-           Lp = 1;
-         if (542327876 !== dp[0]) return void Tp.c.Error("Invalid magic number in DDS header");
-         if (!Zp.isFourCC && !Zp.isRGB && !Zp.isLuminance) return void Tp.c.Error("Unsupported format, must contain a FourCC, RGB or LUMINANCE code");
- ... (34 more removed lines; see GitHub link above)
+         }), [xD, dD, uD, UD]);
+         const zD = (0, kD.useRef)(null);
+         return (0, kD.useLayoutEffect)((() => {
+           if (null === FD) return;
+           const DD = zD.current;
+           if (zD.current = UD, !1 !== DD || !UD) return;
+           const JD = dD.current,
+             kD = uD.current,
+             sD = pD.current,
+             xD = null === sD || void 0 === sD ? void 0 : sD.querySelector(".AchievementCabinetBadge.Picked");
+           if (JD && kD && sD && xD) {
+             const DD = xD.getBoundingClientRect(),
+               FD = sD.getBoundingClientRect().top - DD.top;
+             FD > 0 && FD < vD(JD, kD) + DD.height && (sD.scrollTop -= FD)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L358-L359` → after: `L579-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L579-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/360.js#L579-L602) · [Before (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/360.js#L358-L359)

```diff
-           default:
-             return void Tp.c.Error(["Unsupported FourCC code:", (np = Vp, String.fromCharCode(255 & np, np >> 8 & 255, np >> 16 & 255, np >> 24 & 255))])
+         }), [dD, uD, pD, UD, FD]), UD
+       }({
+         cabinet: VD,
+         column: ID,
+         showcase: cD,
+         shelves: fD
+       }, YD && JD.showcase.length > 0), aD = (0, kD.useMemo)((() => (0, nD.i)(JD, bD)), [JD, bD]), {
+         after: PD
+       } = (0, pD.f)(fD, "y", `${iD}|${ND}|${aD.length>0}`), {
+         saveShowcase: lD
+       } = FD, OD = (0, qD.f)(), QD = (0, RD.c)(JD.showcase, lD && !OD ? DD => {
+         lD(DD).catch((DD => {
+           console.warn("Couldn't save the achievement showcase", DD)
+         }))
+       } : null, fD), XD = (0, kD.useMemo)((() => TD.map((DD => ({
+         set: DD,
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L361-L413` → after: `L604-L621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L604-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/360.js#L604-L621) · [Before (L361-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/360.js#L361-L413)

```diff
-         var np;
-         const Xp = qp._ExtractLongWordOrder(dp[23]),
-           mp = qp._ExtractLongWordOrder(dp[24]),
-           Wp = qp._ExtractLongWordOrder(dp[25]),
-           cp = qp._ExtractLongWordOrder(dp[26]);
-         Mp && (Jp = pp._getRGBABufferInternalSizedFormat(Zp.textureType)), Ap = 1, dp[2] & Dp && !1 !== Op && (Ap = Math.max(1, dp[7]));
-         const Gp = Cp || 0,
-           wp = pp.getCaps();
-         for (let Tp = Gp; Tp < ap; Tp++) {
-           for (vp = dp[4], Sp = dp[3], yp = 0; yp < Ap; ++yp) {
-             if (-1 === Bp || Bp === yp) {
-               const zp = -1 === Bp ? yp : 0;
-               if (!Zp.isCompressed && Zp.isFourCC) {
-                 op.format = 5, sp = vp * Sp * 4;
-                 let Zp = null;
-                 if (pp._badOS || pp._badDesktopOS || !wp.textureHalfFloat && !wp.textureFloat) 128 === kp ? (Zp = qp._GetFloatAsUIntRGBAArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer, zp), Up && 0 == zp && Up.push(qp._GetFloatRGBAArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, … [truncated]
- ... (37 more removed lines; see GitHub link above)
+       })), [JJ, FJ] = (0, kD.useState)(null !== WD), [kJ, sJ] = (0, kD.useState)((() => ({
+         withRecord: JD.hasRecord,
+         key: null !== WD && void 0 !== WD ? WD : (0, zD.r)(JD, XD[0].badges)
+       })));
+       !kJ.withRecord && JD.hasRecord && sJ({
+         withRecord: !0,
+         key: null !== WD && void 0 !== WD ? WD : (0, zD.r)(JD, XD[0].badges)
+       }), (0, kD.useEffect)((() => {
+         if (null === WD) return;
+         const DD = requestAnimationFrame((() => {
+           var DD;
+           const JD = null === (DD = fD.current) || void 0 === DD ? void 0 : DD.querySelector(".AchievementCabinetBadge.Picked");
+           null === JD || void 0 === JD || JD.scrollIntoView({
+             block: window.matchMedia(HD).matches ? "start" : "nearest"
+           })
+         }));
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L415-L427` → after: `L623-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L623-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/360.js#L623-L785) · [Before (L415-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/360.js#L415-L427)

```diff
-         Up && Up.length > 0 ? Zp.sphericalPolynomial = zp.b.ConvertCubeMapToSphericalPolynomial({
-           size: dp[4],
-           right: Up[0],
-           left: Up[1],
-           up: Up[2],
-           down: Up[3],
-           front: Up[4],
-           back: Up[5],
-           format: 5,
-           type: 1,
-           gammaSpace: !1
-         }) : Zp.sphericalPolynomial = void 0
-       }
+       }), []);
+       const UJ = null !== GD && void 0 !== GD ? GD : kJ.key,
+         xJ = null === UJ ? null : (0, zD.j)(wD, UJ),
+         dJ = (0, kD.useCallback)(((DD, JD) => {
+           BD(DD), DJ(null), FJ(!0), null !== JD && window.matchMedia(HD).matches && requestAnimationFrame((() => {
+             JD.scrollIntoView({
+               block: "start",
+               behavior: "smooth"
+             })
+           }))
+         }), []),
+         uJ = (0, kD.useCallback)((DD => {
+           var JD, FD, kD;
+           const sD = XD.find((JD => JD.set.scope === DD)).badges,
+             UD = null !== (JD = (0, zD.n)(sD)) && void 0 !== JD ? JD : null === (FD = sD[0]) || void 0 === FD ? void 0 : FD.key;
+           UD && (BD(UD), DJ(null)), FJ(!1), null === (kD = LD.current.get(DD)) || void 0 === kD || kD.scrollIntoView({
+ ... (147 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/361.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/361.js#L2)

```diff
- export const ids = [360, 361];
+ export const ids = [361];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/361.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/361.js#L4)

```diff
-   55168: (pp, op, gp) => {
+   45796: (DD, JD, FD) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/361.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/361.js#L6)

```diff
-       _DDSTextureLoader: () => zp
+       LegacyShaderPackCategory: () => bD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L195` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/361.js#L8-L38) · [Before (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/361.js#L8-L195)

```diff
-     var Zp = gp(42304),
-       Tp = gp(55146);
-     class zp {
-       constructor() {
-         this.supportCascades = !0
-       }
-       loadCubeData(pp, op, gp, zp) {
-         const Op = op.kU();
-         let Dp, ap = !1,
-           Bp = 1e3;
-         if (Array.isArray(pp))
-           for (let Zp = 0; Zp < pp.length; Zp++) {
-             const gp = pp[Zp];
-             Dp = Tp.DDSTools.GetDDSInfo(gp), op.width = Dp.width, op.height = Dp.height, ap = (Dp.isRGB || Dp.isLuminance || Dp.mipmapCount > 1) && op.generateMipMaps, Op._unpackFlipY(Dp.isCompressed), Tp.DDSTools.UploadDDSLevels(Op, op, gp, Dp, ap, 6, -1, Zp), Dp.isFourCC || 1 ! … [truncated]
-           } else {
-             const zp = pp;
- ... (172 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(1862),
+       UD = FD(1447),
+       xD = FD(105),
+       dD = FD(9478),
+       uD = FD(987),
+       pD = FD(5576),
+       zD = FD(9517),
+       jD = FD(9502),
+       tD = FD(5597),
+       eD = FD(9509),
+       yD = FD(5601),
+       hD = FD(7630),
+       rD = FD(9546),
+       GD = FD(44740),
+       BD = FD(9471),
+ ... (15 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L198` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/361.js#L41) · [Before (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/361.js#L198)

```diff
-       return pp.charCodeAt(0) + (pp.charCodeAt(1) << 8) + (pp.charCodeAt(2) << 16) + (pp.charCodeAt(3) << 24)
+       return null !== DD && void 0 === DD.preset ? DD : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L200-L228` → after: `L43-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L43-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/361.js#L43-L74) · [Before (L200-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/361.js#L200-L228)

```diff
-     const Ip = Bp("DXT1"),
-       lp = Bp("DXT3"),
-       bp = Bp("DXT5"),
-       jp = Bp("DX10");
-     class qp {
-       static GetDDSInfo(pp) {
-         const op = new Int32Array(pp.buffer, pp.byteOffset, 31),
-           gp = new Int32Array(pp.buffer, pp.byteOffset, 35);
-         let Zp = 1;
-         op[2] & Dp && (Zp = Math.max(1, op[7]));
-         const Tp = op[21],
-           zp = Tp === jp ? gp[32] : 0;
-         let Op = 0;
-         switch (Tp) {
-           case 113:
-             Op = 2;
- ... (13 more removed lines; see GitHub link above)
+ 
+     function bD(DD) {
+       var JD;
+       let {
+         setApplySettingsCallback: FD
+       } = DD;
+       const {
+         t: bD
+       } = (0, UD.I)(), TD = (0, LD.e)(), [iD, mD] = (0, kD.useState)(null), [KD, ED] = (0, kD.useState)(null), [YD, MD] = (0, kD.useState)(null), [ND, aD] = (0, kD.useState)(null), [RD] = (0, kD.useState)(uD.l), [HD, oD] = (0, kD.useState)(!1), [gD, vD] = (0, kD.useState)(!0), [P … [truncated]
+         loading: wD,
+         error: WD,
+         setError: AD,
+         onFiles: DJ
+       } = (0, BD.e)((async DD => {
+         const JD = await (0, dD.loadPageShaderPackCompiler)();
+         if (!JD) return void AD(bD("shaderPack:compilerUnavailable"));
+ ... (16 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L230-L240` → after: `L76-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L76-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/361.js#L76-L100) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/361.js#L230-L240)

```diff
-         return {
-           width: op[4],
-           height: op[3],
-           mipmapCount: Zp,
-           isFourCC: 4 === (4 & op[20]),
-           isRGB: 64 === (64 & op[20]),
-           isLuminance: (op[20] & ap) === ap,
-           isCube: 512 === (512 & op[28]),
-           isCompressed: Tp === Ip || Tp === lp || Tp === bp,
-           dxgiFormat: zp,
-           textureType: Op
+       }(0, kD.useEffect)((() => {
+         let DD = !1;
+         return async function() {
+           const JD = (0, xD.hasUsableWebGpuAdapter)(),
+             [FD, kD] = await Promise.all([(0, tD.i)(), (0, zD.loadOwnShaderPack)()]);
+           if (DD) return;
+           mD(FD), ED(kD), lD(!0), vD(!1);
+           const sD = null !== FD ? (0, dD.loadPageShaderPackCompiler)() : null,
+             UD = await JD;
+           if (DD) return;
+           aD(UD), UD || (0, cD.i)().then((JD => {
+             DD || oD(JD)
+           }));
+           const uD = await sD;
+           if (DD) return;
+           if (MD(uD), null === FD || null === uD) return;
+ ... (9 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L242-L438` → after: `L102-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L102-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/361.js#L102-L151) · [Before (L242-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/361.js#L242-L438)

```diff
-       }
-       static _GetHalfFloatAsFloatRGBAArrayBuffer(pp, op, gp, Zp, Tp, zp) {
-         const Dp = new Float32Array(Zp),
-           ap = new Uint16Array(Tp, gp);
-         let Bp = 0;
-         for (let Ip = 0; Ip < op; Ip++)
-           for (let op = 0; op < pp; op++) {
-             const gp = 4 * (op + Ip * pp);
-             Dp[Bp] = (0, Op.e)(ap[gp]), Dp[Bp + 1] = (0, Op.e)(ap[gp + 1]), Dp[Bp + 2] = (0, Op.e)(ap[gp + 2]), qp.StoreLODInAlphaChannel ? Dp[Bp + 3] = zp : Dp[Bp + 3] = (0, Op.e)(ap[gp + 3]), Bp += 4
-           }
-         return Dp
-       }
-       static _GetHalfFloatRGBAArrayBuffer(pp, op, gp, Zp, Tp, zp) {
-         if (qp.StoreLODInAlphaChannel) {
-           const Dp = new Uint16Array(Zp),
-             ap = new Uint16Array(Tp, gp);
- ... (181 more removed lines; see GitHub link above)
+       }), []);
+       const kJ = null !== QD && void 0 !== QD ? QD : gD ? null : (0, SD.g)(iD),
+         sJ = VD(iD),
+         UJ = null !== sJ && void 0 !== sJ ? sJ : KD,
+         xJ = {
+           checking: PD,
+           webGpuUsable: ND,
+           changePending: (0, pD.b)(),
+           compiler: YD,
+           t: bD
+         };
+       return (0, CD.jsxs)("div", {
+         className: "ShaderPackCategory SettingsMenuRightInner",
+         children: [(0, CD.jsx)("div", {
+           className: "ShaderPackIntro",
+           children: bD("shaderPack:intro")
+ ... (34 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L442-L466` → after: `L154-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L154-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/361.js#L154-L204) · [Before (L442-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/361.js#L442-L466)

```diff
-                 Zp && pp._uploadDataToTextureDirectly(op, Zp, Tp, zp)
-               } else if (Zp.isRGB) op.type = 0, 24 === kp ? (op.format = 4, sp = vp * Sp * 3, Fp = qp._GetRGBArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer, Xp, mp, Wp), pp._uploadDataToTextureDirectly(op, Fp, Tp, zp)) : (op.format = 5, sp = vp * Sp * 4, Fp = qp._GetRGBAAr … [truncated]
-               else if (Zp.isLuminance) {
-                 const Zp = pp._getUnpackAlignement(),
-                   Op = vp;
-                 sp = Math.floor((vp + Zp - 1) / Zp) * Zp * (Sp - 1) + Op, Fp = qp._GetLuminanceArrayBuffer(vp, Sp, gp.byteOffset + Rp, sp, gp.buffer), op.format = 1, op.type = 0, pp._uploadDataToTextureDirectly(op, Fp, Tp, zp)
-               } else sp = Math.max(4, vp) / 4 * Math.max(4, Sp) / 4 * Lp, Fp = new Uint8Array(gp.buffer, gp.byteOffset + Rp, sp), op.type = 0, pp._uploadCompressedDataToTextureDirectly(op, Jp, vp, Sp, Fp, Tp, zp)
-             }
-             Rp += kp ? vp * Sp * (kp / 8) : sp, vp *= .5, Sp *= .5, vp = Math.max(1, vp), Sp = Math.max(1, Sp)
-           }
-           if (void 0 !== Cp) break
-         }
-         Up && Up.length > 0 ? Zp.sphericalPolynomial = zp.b.ConvertCubeMapToSphericalPolynomial({
-           size: dp[4],
-           right: Up[0],
-           left: Up[1],
- ... (9 more removed lines; see GitHub link above)
+               } else AD(bD("shaderPack:saveFailed"))
+             })) : TD(hD.$))
+           },
+           busy: gD || wD,
+           presetsDisabled: PD || !0 !== ND,
+           onlyNone: OD,
+           ownPackName: null !== (JD = null === UJ || void 0 === UJ ? void 0 : UJ.manifest.name) && void 0 !== JD ? JD : null,
+           t: bD
+         }), OD ? (0, CD.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: bD(null !== iD ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
+         }) : !1 === ND && (0, CD.jsx)("div", {
+           className: "SettingsBoxWarning",
+           children: bD(RD ? "shaderPack:needsWebGpuDisabledUntilRestart" : HD ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
+         }), null !== WD && (0, CD.jsxs)("div", {
+           className: "ShaderPackCategoryError",
+ ... (35 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/362.js#L4)

```diff
-   55183: (pp, op, gp) => {
+   45800: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/362.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/362.js#L6)

```diff
-       _ENVTextureLoader: () => po
+       LegacyLobbyManageView: () => VD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L8-L1411` → after: `L8-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L8-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/362.js#L8-L69) · [Before (L8-L1411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/362.js#L8-L1411)

```diff
-     var Zp = gp(42247),
-       Tp = gp(42311),
-       zp = gp(42337),
-       Op = gp(42304),
-       Dp = gp(42136),
-       ap = gp(42350),
-       Bp = (gp(42432), gp(42356)),
-       Ip = gp(42451),
-       lp = gp(42143),
-       bp = gp(42153),
-       jp = gp(42358),
-       qp = gp(42378),
-       Cp = gp(42347),
-       ip = gp(42199),
-       Up = gp(55185);
-     let rp = (() => {
- ... (1388 more removed lines; see GitHub link above)
+     var kD = FD(66),
+       sD = FD(1902),
+       UD = FD(42447),
+       xD = FD(4173),
+       dD = FD(4177),
+       uD = FD(42306),
+       pD = FD(1319),
+       zD = FD.n(pD),
+       jD = FD(1447),
+       tD = FD(1788),
+       eD = FD(1875),
+       yD = FD(5340),
+       hD = FD(4850),
+       rD = FD(44760);
+     var GD = FD(44768),
+       BD = FD(44781),
+ ... (46 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1413-L1420` → after: `L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/362.js#L71) · [Before (L1413-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/362.js#L1413-L1420)

```diff
-       })()
-     })();
-     var Wp = gp(42419);
-     Wp.m, Wp.e;
-     gp(55187);
-     var cp = gp(42417);
-     const Gp = "image/png",
-       wp = [134, 22, 135, 150, 246, 214, 150, 54];
+       }));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L1423-L1430` → after: `L74-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L74-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/362.js#L74-L87) · [Before (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/362.js#L1423-L1430)

```diff
-       const op = new DataView(pp.buffer, pp.byteOffset, pp.byteLength);
-       let gp = 0;
-       for (let Op = 0; Op < wp.length; Op++)
-         if (op.getUint8(gp++) !== wp[Op]) return vp.c.Error("Not a babylon environment map"), null;
-       let Zp, Tp = "";
-       for (; Zp = op.getUint8(gp++);) Tp += String.fromCharCode(Zp);
-       let zp = JSON.parse(Tp);
-       return zp = Hp(zp), zp.binaryDataPosition = gp, zp.specular && (zp.specular.lodGenerationScale = zp.specular.lodGenerationScale || .8), zp
+       let {
+         page: JD
+       } = DD;
+       const {
+         t: FD
+       } = (0, jD.I)(), kD = nD[JD];
+       return (0, fD.jsxs)(fD.Fragment, {
+         children: [(0, fD.jsx)(tD.e, {
+           name: kD.icon
+         }), " ", (0, fD.jsx)("span", {
+           className: "LobbyManagePageTitle",
+           children: FD(kD.title)
+         })]
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L2061-L2071` → after: `L92-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L92-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/362.js#L92-L233) · [Before (L2061-L2071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/362.js#L2061-L2071)

```diff
-       let op, gp = [];
-       return pp = class {
-         static async EncodeImageAsync(pp, op, gp, Zp, Tp, Op) {
-           const Dp = await bp(),
-             ap = Dp.dumpEngine;
-           ap.engine.setSize(op, gp, !0);
-           const Bp = ap.engine.createRawTexture(pp, op, gp, 5, !1, !Tp, 1);
-           return ap.renderer.setViewport(), ap.renderer.applyEffectWrapper(ap.wrapper), ap.wrapper.effect._bindTexture("textureSampler", Bp), ap.renderer.draw(), Bp.dispose(), await new Promise(((pp, op) => {
-             zp.f.ToBlob(Dp.canvas, (gp => {
-               gp ? pp(gp) : op(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
-             }), Zp, Op)
+       const {
+         t: FD
+       } = (0, jD.I)(), {
+         pages: UD,
+         landing: xD
+       } = DD, dD = (0, kD.useRef)(null), uD = (0, kD.useRef)(null), pD = (0, kD.useRef)(null), tD = (0, kD.useRef)(new Map), [eD, GD] = (0, kD.useState)(null), BD = (0, kD.useRef)(eD), LD = (0, kD.useRef)(0), [CD, ZD] = (0, kD.useState)(UD[0]), VD = null !== eD && void 0 !== eD ? … [truncated]
+         const JD = (0, SD.b)((0, SD.d)(DD.manage.state.rules, (DD => DD.value)));
+         return Math.max(1, Math.ceil(JD.length / qD))
+       })), mD = TD.flatMap((DD => "rules" === DD ? Array(iD).fill(DD) : [DD])), KD = (0, rD.e)(1, mD.length), ED = mD.slice(0, KD), YD = new Set(ED), MD = KD < mD.length, ND = MD ? ED.filter((DD => "rules" === DD)).length * qD : 1 / 0, aD = (0, kD.useRef)(DD.focusRequest);
+       aD.current = DD.focusRequest;
+       const RD = DD => {
+           BD.current = DD, GD(DD)
+         },
+         HD = () => {
+           var DD, JD;
+           dD.current.style.scrollPaddingTop = `${null!==(DD=null===(JD=pD.current)||void 0===JD?void 0:JD.offsetHeight)&&void 0!==DD?DD:0}px`
+ ... (126 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L2073-L2120` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/362.js#L235-L236) · [Before (L2073-L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/362.js#L2073-L2120)

```diff
-         }
-       }, (() => {
-         const Tp = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         op = [Ip.h], (0, Zp.j)(pp, null, op, {
-           kind: "method",
-           name: "EncodeImageAsync",
-           static: !0,
-           private: !1,
-           access: {
-             has: pp => "EncodeImageAsync" in pp,
-             get: pp => pp.EncodeImageAsync
-           },
-           metadata: Tp
-         }, null, gp), Tp && Object.defineProperty(pp, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
- ... (32 more removed lines; see GitHub link above)
+         })]
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L2123-L2133` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/362.js#L239-L243) · [Before (L2123-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/362.js#L2123-L2133)

```diff
-     function Up(pp, op, gp, Zp) {
-       let Tp = arguments.length > 5 ? arguments[5] : void 0;
-       void 0 !== Tp || Zp || (Tp = ""), ip(pp, op, gp, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", Tp, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
-         Zp && Zp(pp)
-       }))
-     }
- 
-     function rp() {
-       lp && (lp?.then((pp => {
-         pp.canvas instanceof HTMLCanvasElement && pp.canvas.remove(), pp.dumpEngine && (pp.dumpEngine.engine.dispose(), pp.dumpEngine.renderer.dispose(), pp.dumpEngine.wrapper.dispose())
-       })), lp = null)
+     function ZD(DD) {
+       return void 0 === (null === DD || void 0 === DD ? void 0 : DD.page) ? null : {
+         page: DD.page,
+         seq: DD.seq
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L2143-L2146` → after: `L246-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L246-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/362.js#L246-L275) · [Before (L2143-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/362.js#L2143-L2146)

```diff
-     function vp() {
-       if (Vp) return;
-       Vp = !0;
-       zp.f.DumpData = Up, zp.f.DumpDataAsync = ip, zp.f.DumpFramebuffer = Cp
+     function VD(DD) {
+       let {
+         leaderboard: JD
+       } = DD;
+       const FD = (0, uD.e)(),
+         pD = (0, dD.f)((0, UD.c)()),
+         zD = (0, xD.l)(),
+         [jD, tD] = (0, kD.useState)((() => ZD(zD))),
+         [eD, yD] = (0, kD.useState)(null);
+       return (0, kD.useEffect)((() => {
+         null === zD && (0, sD.reportAnalyticsClick)({
+           id: "lobby_manage.open",
+           value: "menu_tab"
+         })
+       }), []), (0, kD.useEffect)((() => {
+         null !== zD && (tD((DD => (null === DD || void 0 === DD ? void 0 : DD.seq) === zD.seq ? DD : ZD(zD))), void 0 !== zD.focusName && "players" === zD.page ? yD({
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L4)

```diff
-   55163: (pp, op, gp) => {
+   55414: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L6)

```diff
-       _IESTextureLoader: () => Dp
+       default: () => kk
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L8` → after: `L8-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L8-L173) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L8)

```diff
-     var Zp = gp(42337);
+     var kD = FD(55423),
+       sD = FD(55479),
+       UD = FD(55487),
+       xD = FD(66),
+       dD = FD(84),
+       uD = FD(55508),
+       pD = FD(55517),
+       zD = FD(7511),
+       jD = FD(55524),
+       tD = FD(2677),
+       eD = FD(55527),
+       yD = FD(55543),
+       hD = FD.n(yD),
+       rD = FD(55494),
+       GD = FD(55502),
+       BD = FD(1875),
+ ... (150 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L11` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L176) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L11)

```diff
-       return pp.split(" ").filter((pp => "" !== pp)).map((pp => parseFloat(pp)))
+       return DD.field(WD)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L14-L17` → after: `L213-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L213-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L213-L376) · [Before (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L14-L17)

```diff
-     function zp(pp, op, gp) {
-       for (; gp.length !== op;) {
-         const op = Tp(pp.lines[pp.index++]);
-         gp.push(...op)
+     function UJ(DD, JD) {
+       const FD = (0, xD.useRef)(null);
+       (0, xD.useEffect)((() => {
+         var DD;
+         (null === (DD = FD.current) || void 0 === DD ? void 0 : DD.path) !== JD && (FD.current = null)
+       }), [JD]);
+       const kD = DD => {
+         var kD;
+         const sD = FD.current;
+         if (null === DD || void 0 === DD || !DD.dom.isConnected || !sD || sD.path !== JD) return;
+         FD.current = null;
+         const {
+           ej: xD
+         } = sD;
+         if (xD && null !== xD.text && performance.now() - xD.at < sJ) {
+           const JD = function(DD, JD) {
+ ... (148 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L22-L26` → after: `L444-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L444-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L444-L885) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L22-L26)

```diff
-       let Tp = 0,
-         zp = 0,
-         Op = 0,
-         Dp = 0,
-         ap = 0,
+       const kD = FD.get(DD);
+       return void 0 === kD ? JD("codeEditorWhatRan:waitsForUnknown") : JD("codeEditorWhatRan:waitsFor", {
+         when: kD
+       })
+     }
+     const cJ = 1e3,
+       CJ = 3e3,
+       ZJ = ZD.C.define(),
+       VJ = ZD.G.define({
+         create: () => null,
+         update(DD, JD) {
+           for (const FD of JD.effects) FD.is(ZJ) && (DD = FD.value);
+           return DD
+         }
+       });
+ 
+ ... (426 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L28-L44` → after: `L887-L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L887-L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L887-L1414) · [Before (L28-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L28-L44)

```diff
-       for (let Zp = 0; Zp < pp.numberOfHorizontalAngles - 1; Zp++)
-         if (gp < pp.horizontalAngles[Zp + 1] || Zp === pp.numberOfHorizontalAngles - 2) {
-           zp = Zp, Op = pp.horizontalAngles[Zp], Dp = pp.horizontalAngles[Zp + 1];
-           break
-         } for (let Zp = 0; Zp < pp.numberOfVerticalAngles - 1; Zp++)
-         if (op < pp.verticalAngles[Zp + 1] || Zp === pp.numberOfVerticalAngles - 2) {
-           Tp = Zp, ap = pp.verticalAngles[Zp], Bp = pp.verticalAngles[Zp + 1];
-           break
-         } const Ip = Dp - Op,
-         lp = Bp - ap;
-       if (0 === lp) return 0;
-       const bp = 0 === Ip ? 0 : (gp - Op) / Ip,
-         jp = (op - ap) / lp,
-         qp = 0 === Ip ? zp : zp + 1,
-         Cp = (0, Zp.k)(pp.candelaValues[zp][Tp], pp.candelaValues[qp][Tp], bp),
-         ip = (0, Zp.k)(pp.candelaValues[zp][Tp + 1], pp.candelaValues[qp][Tp + 1], bp);
- ... (1 more removed lines; see GitHub link above)
+       for (; UD < DD.length;) {
+         const dD = DD[UD];
+         if ("\n" === dD) sD++, UD++;
+         else if ("/" === dD && "/" === DD[UD + 1]) UD = DD.indexOf("\n", UD), UD = -1 === UD ? DD.length : UD;
+         else if ("/" === dD && "*" === DD[UD + 1]) {
+           const JD = DD.indexOf("*/", UD + 2),
+             FD = -1 === JD ? DD.length : JD + 2;
+           sD += DD.slice(UD, FD).split("\n").length - 1, UD = FD
+         } else if ("'" === dD || '"' === dD || "`" === dD) {
+           const {
+             end: JD
+           } = xF(DD, UD);
+           sD += DD.slice(UD, JD).split("\n").length - 1, UD = JD
+         } else if ("{" === dD) kD.push(UD++);
+         else if ("}" === dD) {
+           const DD = kD.pop();
+ ... (512 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L48` → after: `L1433-L1530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1433-L1530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L1433-L1530) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L48)

```diff
-         this.supportCascades = !1
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((DD => {
+           for (const kD of DD) {
+             var JD, FD;
+             if (kD.isIntersecting) null === (JD = this.observer) || void 0 === JD || JD.unobserve(kD.target), null === (FD = this.callbacks.get(kD.target)) || void 0 === FD || FD()
+           }
+         })), this.whenVisible = (DD, JD) => {
+           this.observer ? (this.callbacks.set(DD, JD), this.observer.observe(DD)) : JD()
+         }
+       }
+       disconnect() {
+         var DD;
+         null === (DD = this.observer) || void 0 === DD || DD.disconnect()
+       }
+     }
+     var MF = FD(1349);
+     const NF = new Set(["(", "{", "[", "<"]),
+ ... (82 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L50-L51` → after: `L1532-L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1532-L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L1532-L1553) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L50-L51)

```diff
-       loadCubeData() {
-         throw ".ies not supported in Cube."
+     }
+ 
+     function WF(DD, JD, FD) {
+       return kD => {
+         var sD;
+         if (!JD) return [];
+         const UD = null === (sD = kD.selection.xt[0]) || void 0 === sD ? void 0 : sD.head;
+         if (void 0 === UD) return [];
+         const xD = DD.languageService.getSignatureHelpItems(FD, UD, {});
+         if (!xD || !xD.items.length) return [];
+         const dD = xD.applicableSpan.start - xD.items[0].prefixDisplayParts.map((DD => DD.text)).join("").length,
+           uD = xD.applicableSpan.start,
+           pD = kD.doc.lineAt(UD),
+           zD = pD.from,
+           jD = Math.min(pD.to, UD);
+         let tD, eD;
+ ... (6 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L53-L54` → after: `L1555-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1555-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L1555-L1565) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L53-L54)

```diff
-       loadData(pp, op, gp) {
-         const Zp = function(pp) {
+     }
+ 
+     function AF(DD, JD) {
+       return (FD, kD, sD) => {
+         const UD = DD.languageService.getQuickInfoAtPosition(JD, kD);
+         if (!UD) return [];
+         const xD = UD.textSpan.start,
+           dD = UD.textSpan.start + UD.textSpan.length;
+         if (kD < xD || kD >= dD) return [];
+         if (UD.kind === hD().ScriptElementKind.memberFunctionElement || UD.kind === hD().ScriptElementKind.variableElement && "declare" === UD.kindModifiers) {
+           const DD = UD.displayParts.findIndex((DD => "space" === DD.kind)); - 1 !== DD && (UD.displayParts = UD.displayParts.slice(DD));
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L56-L57` → after: `L1567-L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1567-L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L1567-L1570) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L56-L57)

```diff
-               lines: new TextDecoder("utf-8").decode(pp).split("\n"),
-               index: 0
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L59-L65` → after: `L1572-L1714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1572-L1714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L1572-L1714) · [Before (L59-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L59-L65)

```diff
-             gp = {
-               version: op.lines[0],
-               candelaValues: [],
-               horizontalAngles: [],
-               verticalAngles: [],
-               numberOfHorizontalAngles: 0,
-               numberOfVerticalAngles: 0
+             FD = UD.displayParts.findIndex((DD => "punctuation" === DD.kind && "(" === DD.text)); - 1 !== FD && (JD.prefixDisplayParts = UD.displayParts.slice(0, FD + 1), UD.displayParts = UD.displayParts.slice(FD + 1));
+           const kD = UD.displayParts.findLastIndex((DD => "punctuation" === DD.kind && ")" === DD.text)); - 1 !== kD && (JD.suffixDisplayParts = UD.displayParts.slice(kD), UD.displayParts = UD.displayParts.slice(0, kD));
+           let sD = 0,
+             uD = [];
+           for (const xD of UD.displayParts)
+             if (NF.has(xD.text) ? sD++ : aF.has(xD.text) && sD--, "lineBreak" !== xD.kind) {
+               if ("space" === xD.kind) {
+                 if (0 === uD.length) continue;
+                 uD.push({
+                   kind: "space",
+                   text: " "
+                 })
+               } else uD.push(xD);
+               0 === sD && "," === xD.text && (JD.parameters.push({
+                 displayParts: uD
+               }), uD = [])
+ ... (127 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L67-L88` → after: `L1716-L1778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1716-L1778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L1716-L1778) · [Before (L67-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L67-L88)

```diff
-           for (op.index = 1; op.lines.length > 0 && !op.lines[op.index].includes("TILT=");) op.index++;
-           op.lines[op.index].includes("INCLUDE"), op.index++;
-           const Zp = Tp(op.lines[op.index++]);
-           gp.numberOfLights = Zp[0], gp.lumensPerLamp = Zp[1], gp.numberOfVerticalAngles = Zp[3], gp.numberOfHorizontalAngles = Zp[4], gp.photometricType = Zp[5], gp.unitsType = Zp[6], gp.width = Zp[7], gp.length = Zp[8], gp.height = Zp[9], op.index++;
-           for (let Tp = 0; Tp < gp.numberOfHorizontalAngles; Tp++) gp.candelaValues[Tp] = [];
-           zp(op, gp.numberOfVerticalAngles, gp.verticalAngles), zp(op, gp.numberOfHorizontalAngles, gp.horizontalAngles);
-           for (let Tp = 0; Tp < gp.numberOfHorizontalAngles; Tp++) zp(op, gp.numberOfVerticalAngles, gp.candelaValues[Tp]);
-           let Dp = -1;
-           for (let Tp = 0; Tp < gp.numberOfHorizontalAngles; Tp++)
-             for (let pp = 0; pp < gp.numberOfVerticalAngles; pp++) Dp = Math.max(Dp, gp.candelaValues[Tp][pp]);
-           if (Dp > 0)
-             for (let Tp = 0; Tp < gp.numberOfHorizontalAngles; Tp++)
-               for (let pp = 0; pp < gp.numberOfVerticalAngles; pp++) gp.candelaValues[Tp][pp] /= Dp;
-           const ap = 180,
-             Bp = 360,
-             Ip = new Float32Array(64800),
- ... (6 more removed lines; see GitHub link above)
+             for (const [JD, FD] of Object.entries(DD)) {
+               const DD = OF(JD);
+               UD.set(DD, FD || "\n"), xD.push(DD)
+             }
+             const sD = OF(null !== kD && void 0 !== kD ? kD : SD.g);
+             UD.has(sD) ? UD.set(sD, FD || "\n") : (UD.set(sD, FD || "\n"), xD.push(sD)), UD.set("/node_modules/@bloxd/index.d.ts", zD.default), xD.push("/node_modules/@bloxd/index.d.ts");
+             for (const JD of Object.values(LD.g)) {
+               UD.set(JD.typesVfsPath, JD.types), xD.push(JD.typesVfsPath);
+               for (const [DD, FD] of Object.entries(JD.files)) {
+                 const kD = `/plugin-preview/${JD.name}/${DD}`;
+                 UD.set(kD, FD || "\n"), xD.push(kD)
+               }
+             }
+           } else UD.set(lF, FD || "\n"), xD.push(lF);
+           UD.set("/globals.d.ts", DD ? pD.c : uD.e), UD.set("/lib.d.ts", jD.e), xD.push("/globals.d.ts", "/lib.d.ts");
+           const dD = eD.b(UD),
+ ... (47 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L90-L93` → after: `L1780-L1815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1780-L1815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L1780-L1815) · [Before (L90-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L90-L93)

```diff
-           return {
-             width: 180,
-             height: 1,
-             data: Ip
+         }), !0
+       })), () => {
+         rJ.current = null, SJ.current = null, sJ(null)
+       })), [sJ, DJ]);
+       const KJ = JD ? DJ ? null : null !== WD && void 0 !== WD ? WD : SD.g : wJ.c,
+         EJ = UJ(rJ, KJ);
+       uJ(rJ, yD), (0, qD.f)("FormatCode", (() => {
+         if (!zJ || !rJ.current || DJ) return;
+         const {
+           Vj: DD,
+           fsMap: FD
+         } = zJ, kD = DD.getSourceFile(mJ).getFullText();
+         let sD = 0;
+         if (JD && wD)
+           for (const [JD, dD] of Object.entries(wD)) JD !== (null !== WD && void 0 !== WD ? WD : SD.g) && (sD += dD.length);
+         const UD = function(DD, JD, FD, kD, sD) {
+ ... (20 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L95-L100` → after: `L1817-L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1817-L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/363.js#L1817-L2088) · [Before (L95-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/363.js#L95-L100)

```diff
-         }(new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength));
-         gp(Zp.width, Zp.height, !!op.useMipMaps, !1, (() => {
-           const pp = op.kU();
-           op.type = 1, op.format = 6, op._gammaSpace = !1, pp._uploadDataToTextureDirectly(op, Zp.data)
-         }))
-       }
+         }), iF(DD, mJ, xD), dD(xD))
+       }));
+       const YJ = (0, xD.useMemo)((() => {
+         if (!zJ) return [];
+         const {
+           Vj: DD,
+           fsMap: FD
+         } = zJ;
+         ! function(DD, JD, FD, kD) {
+           if (DD.getSourceFile(FD)) return;
+           const sD = kD || "\n";
+           JD.set(FD, sD), DD.createFile(FD, sD)
+         }(DD, FD, mJ, (DJ ? cJ.current : IJ.current) || "\n");
+         const xD = JD && QF(DJ ? null !== JJ && void 0 !== JJ ? JJ : "index.ts" : WD),
+           dD = [(0, sD.d)({
+             jsx: !1,
+ ... (256 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 1. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L4-L6)

```diff
-   55174: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       _BasisTextureLoader: () => rp
+   55423: (DD, JD, FD) => {
+     FD.d(JD, {
+       b: () => mJ,
+       d: () => IJ,
+       h: () => BJ,
+       k: () => uD,
+       n: () => KJ,
+       p: () => pD,
+       t: () => tJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L8-L11` → after: `L14-L14267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L14-L14267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L14-L14267) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L8-L11)

```diff
-     var Zp, Tp = gp(42436),
-       zp = gp(42162),
-       Op = gp(44493),
-       Dp = gp(42136);
+     var kD = FD(55429),
+       sD = FD(55436),
+       UD = FD(55459);
+     class xD {
+       constructor(DD, JD, FD, kD) {
+         this.state = DD, this.pos = JD, this.explicit = FD, this.view = kD, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(DD) {
+         let JD = (0, UD.tb)(this.state).resolveInner(this.pos, -1);
+         for (; JD && DD.indexOf(JD.name) < 0;) JD = JD.parent;
+         return JD ? {
+           from: JD.from,
+           to: this.pos,
+           text: this.state.sliceDoc(JD.from, this.pos),
+           type: JD.type
+         } : null
+ ... (14238 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L13-L23` → after: `L14269-L14538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R14269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L14269-L14538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L14269-L14538) · [Before (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L13-L23)

```diff
-     function ap() {
-       const pp = 0,
-         op = 1,
-         gp = 2,
-         Zp = 3,
-         Tp = 6,
-         zp = 8,
-         Op = 9,
-         Dp = 10,
-         ap = 14;
-       let Bp = null;
+     function GD(DD, JD, FD, kD) {
+       switch (DD) {
+         case -2:
+           return FD < JD;
+         case -1:
+           return kD >= JD && FD < JD;
+         case 0:
+           return FD < JD && kD > JD;
+         case 1:
+           return FD <= JD && kD > JD;
+         case 2:
+           return kD > JD;
+         case 4:
+           return !0
+       }
+     }
+ ... (254 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L25-L28` → after: `L14540-L14642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R14540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L14540-L14642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L14540-L14642) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L25-L28)

```diff
-       function Ip(pp, op, gp, Zp, Tp) {
-         const zp = pp.getImageTranscodedSizeInBytes(op, gp, Zp);
-         let Op = new Uint8Array(zp);
-         if (!pp.transcodeImage(Op, op, gp, Zp, 1, 0)) return null;
+     function cD(DD) {
+       if (!DD.length) return null;
+       let JD = 0,
+         FD = DD[0];
+       for (let UD = 1; UD < DD.length; UD++) {
+         let kD = DD[UD];
+         (kD.from > FD.from || kD.to < FD.to) && (FD = kD, JD = UD)
+       }
+       let kD = FD instanceof SD && FD.index < 0 ? null : FD.parent,
+         sD = DD.slice();
+       return kD ? sD[JD] = kD : sD.splice(JD, 1), new CD(sD, FD)
+     }
+     class CD {
+       constructor(DD, JD) {
+         this.heads = DD, this.node = JD
+       }
+ ... (87 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L30-L43` → after: `L14644-L15047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R14644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L14644-L15047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L14644-L15047) · [Before (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L30-L43)

```diff
-           Op = function(pp, op, gp, Zp) {
-             const Tp = new Uint16Array(4),
-               zp = new Uint16Array(gp * Zp),
-               Op = gp / 4,
-               Dp = Zp / 4;
-             for (let ap = 0; ap < Dp; ap++)
-               for (let Zp = 0; Zp < Op; Zp++) {
-                 const Dp = op + 8 * (ap * Op + Zp);
-                 Tp[0] = pp[Dp] | pp[Dp + 1] << 8, Tp[1] = pp[Dp + 2] | pp[Dp + 3] << 8, Tp[2] = (2 * (31 & Tp[0]) + 1 * (31 & Tp[1])) / 3 | (2 * (2016 & Tp[0]) + 1 * (2016 & Tp[1])) / 3 & 2016 | (2 * (63488 & Tp[0]) + 1 * (63488 & Tp[1])) / 3 & 63488, Tp[3] = (2 * (31 & Tp[1]) +  … [truncated]
-                 for (let op = 0; op < 4; op++) {
-                   const Op = pp[Dp + 4 + op];
-                   let Bp = (4 * ap + op) * gp + 4 * Zp;
-                   zp[Bp++] = Tp[3 & Op], zp[Bp++] = Tp[Op >> 2 & 3], zp[Bp++] = Tp[Op >> 4 & 3], zp[Bp] = Tp[Op >> 6 & 3]
-                 }
+           if (DD > 0) {
+             if (this.index < kD.buffer.buffer.length) return !1
+           } else
+             for (let DD = 0; DD < this.index; DD++)
+               if (kD.buffer.buffer[DD + 3] < this.index) return !1;
+           ({
+             index: JD,
+             parent: FD
+           } = kD)
+         } else({
+           index: JD,
+           _parent: FD
+         } = this._tree);
+         for (; FD;
+           ({
+             index: JD,
+ ... (388 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L46` → after: `L15094-L15439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R15094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L15094-L15439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L15094-L15439) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L46)

```diff
-           }(Op, 0, pp.getImageWidth(op, gp) + 3 & -4, pp.getImageHeight(op, gp) + 3 & -4)
+           }(UD, tD.tags);
+         if (eD && (jD && (jD += " "), jD += eD, 1 == tD.mode && (sD += (sD ? " " : "") + eD)), this.startSpan(Math.max(JD, dD), jD), tD.opaque) return;
+         let yD = DD.tree && DD.tree.prop(kD.h.mounted);
+         if (yD && yD.overlay) {
+           let kD = DD.node.enter(yD.overlay[0].from + dD, 1),
+             xD = this.highlighters.filter((DD => !DD.scope || DD.scope(yD.tree.type))),
+             pD = DD.firstChild();
+           for (let zD = 0, tD = dD;; zD++) {
+             let eD = zD < yD.overlay.length ? yD.overlay[zD] : null,
+               hD = eD ? eD.from + dD : uD,
+               rD = Math.max(JD, tD),
+               GD = Math.min(FD, hD);
+             if (rD < GD && pD)
+               for (; DD.from < GD && (this.highlightRange(DD, rD, GD, sD, UD), this.startSpan(Math.min(GD, DD.to), jD), !(DD.to >= hD) && DD.nextSibling()););
+             if (!eD || hD > FD) break;
+             tD = eD.to + dD, tD > JD && (this.highlightRange(kD.cursor(), Math.max(JD, eD.from + dD), Math.min(FD, tD), "", xD), this.startSpan(Math.min(FD, tD), jD))
+ ... (330 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L50-L57` → after: `L15442-L15470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R15442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L15442-L15470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L15442-L15470) · [Before (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L50-L57)

```diff
-       onmessage = lp => {
-         if ("init" === lp.data.action) {
-           if (lp.data.url) try {
-             importScripts(lp.data.url)
-           } catch (bp) {
-             postMessage({
-               action: "error",
-               error: bp
+       return null
+     }
+ 
+     function GD(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : JD.selection.xt,
+         kD = [],
+         sD = -1;
+       DD: for (let {
+           from: UD,
+           to: xD
+         }
+         of FD) {
+         let DD, FD = kD.length,
+           dD = 1e9;
+         for (let uD = UD; uD <= xD;) {
+           let FD = JD.doc.lineAt(uD);
+ ... (13 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L60-L64` → after: `L15473-L15511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R15473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L15473-L15511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L15473-L15511) · [Before (L60-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L60-L64)

```diff
-           Bp || (Bp = BASIS({
-             wasmBinary: lp.data.wasmBinary
-           })), null !== Bp && Bp.then((pp => {
-             BASIS = pp, pp.initializeBasis(), postMessage({
-               action: "init"
+           uD = FD.to + 1
+         }
+         if (dD < 1e9)
+           for (let JD = FD; JD < kD.length; JD++) kD[JD].indent < kD[JD].line.text.length && (kD[JD].indent = dD);
+         kD.length == FD + 1 && (kD[FD].single = !0)
+       }
+       if (2 != DD && kD.some((DD => DD.comment < 0 && (!DD.empty || DD.single)))) {
+         let DD = [];
+         for (let {
+             line: JD,
+             token: sD,
+             indent: UD,
+             empty: xD,
+             single: dD
+           }
+           of kD) !dD && xD || DD.push({
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L66-L98` → after: `L15513-L15671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R15513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L15513-L15671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L15513-L15671) · [Before (L66-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L66-L98)

```diff
-           }))
-         } else if ("transcode" === lp.data.action) {
-           const Bp = lp.data.config,
-             bp = lp.data.imageData,
-             jp = new BASIS.BasisFile(bp),
-             qp = function(pp) {
-               const op = pp.getHasAlpha(),
-                 gp = pp.getNumImages(),
-                 Zp = [];
-               for (let Tp = 0; Tp < gp; Tp++) {
-                 const op = {
-                     levels: []
-                   },
-                   gp = pp.getNumLevels(Tp);
-                 for (let Zp = 0; Zp < gp; Zp++) {
-                   const gp = {
- ... (17 more removed lines; see GitHub link above)
+           } return {
+           changes: DD
+         }
+       }
+       return null
+     }
+     const BD = xD.d.define(),
+       LD = xD.d.define(),
+       SD = xD.o.define(),
+       fD = xD.o.define({
+         combine: DD => (0, xD.P)(DD, {
+           minDepth: 100,
+           newGroupDelay: 500,
+           joinToEvent: (DD, JD) => JD
+         }, {
+           minDepth: Math.max,
+ ... (143 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L100-L117` → after: `L15673-L15677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R15673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L15673-L15677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L15673-L15677) · [Before (L100-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L100-L117)

```diff
-           null === Cp && (ip = !0, Cp = qp.hasAlpha ? Zp : gp);
-           let Up = !0;
-           jp.startTranscoding() || (Up = !1);
-           const rp = [];
-           for (let pp = 0; pp < qp.images.length && Up; pp++) {
-             const op = qp.images[pp];
-             if (void 0 === Bp.loadSingleImage || Bp.loadSingleImage === pp) {
-               let gp = op.levels.length;
-               !1 === Bp.loadMipmapLevels && (gp = 1);
-               for (let Zp = 0; Zp < gp; Zp++) {
-                 const gp = op.levels[Zp],
-                   Tp = Ip(jp, pp, Zp, Cp, ip);
-                 if (!Tp) {
-                   Up = !1;
-                   break
-                 }
- ... (2 more removed lines; see GitHub link above)
+           return DD.iterChangedRanges(((DD, JD) => FD.push(DD, JD))), JD.iterChangedRanges(((DD, JD, sD, UD) => {
+             for (let xD = 0; xD < FD.length;) {
+               let DD = FD[xD++],
+                 JD = FD[xD++];
+               UD >= DD && sD <= JD && (kD = !0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L119-L129` → after: `L15679-L15718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R15679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L15679-L15718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L15679-L15718) · [Before (L119-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L119-L129)

```diff
-           }
-           jp.close(), jp.delete(), ip && (Cp = -1), Up ? postMessage({
-             action: "transcode",
-             success: Up,
-             id: lp.data.id,
-             fileInfo: qp,
-             format: Cp
-           }, rp) : postMessage({
-             action: "transcode",
-             success: Up,
-             id: lp.data.id
+           })), kD
+         }(dD.changes, DD.changes)) || "input.type.compose" == FD) ? bD(UD, UD.length - 1, kD.minDepth, new VD(DD.changes.compose(dD.changes), TD(xD.C.mapEffects(DD.effects, dD.changes), dD.effects), dD.mapped, dD.startSelection, iD)) : bD(UD, UD.length, kD.minDepth, DD), new aD(U … [truncated]
+       }
+       addSelection(DD, JD, FD, kD) {
+         let sD = this.done.length ? this.done[this.done.length - 1].selectionsAfter : iD;
+         return sD.length > 0 && JD - this.prevTime < kD && FD == this.prevUserEvent && FD && /^select($|\.)/.test(FD) && (UD = sD[sD.length - 1], xD = DD, UD.xt.length == xD.xt.length && 0 === UD.xt.filter(((DD, JD) => DD.empty != xD.xt[JD].empty)).length) ? this : new aD(KD(this … [truncated]
+         var UD, xD
+       }
+       addMapping(DD) {
+         return new aD(YD(this.done, DD), YD(this.undone, DD), this.prevTime, this.prevUserEvent)
+       }
+       pop(DD, JD, FD) {
+         let kD = 0 == DD ? this.done : this.undone;
+         if (0 == kD.length) return null;
+         let sD = kD[kD.length - 1],
+           UD = sD.selectionsAfter[0] || (sD.startSelection ? sD.startSelection.map(sD.changes.invertedDesc, 1) : JD.selection);
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L133-L147` → after: `L15723-L15875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R15723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L15723-L15875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L15723-L15875) · [Before (L133-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L133-L147)

```diff
-     }! function(pp) {
-       pp[pp.cTFETC1 = 0] = "cTFETC1", pp[pp.cTFETC2 = 1] = "cTFETC2", pp[pp.cTFBC1 = 2] = "cTFBC1", pp[pp.cTFBC3 = 3] = "cTFBC3", pp[pp.cTFBC4 = 4] = "cTFBC4", pp[pp.cTFBC5 = 5] = "cTFBC5", pp[pp.cTFBC7 = 6] = "cTFBC7", pp[pp.cTFPVRTC1_4_RGB = 8] = "cTFPVRTC1_4_RGB", pp[pp.cTFPVR … [truncated]
-     }(Zp || (Zp = {}));
-     const Bp = {
-       JSModuleURL: `${Tp.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
-       WasmModuleURL: `${Tp.f._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
-     };
-     let Ip = null,
-       lp = null,
-       bp = 0;
-     const jp = async () => (Ip || (Ip = new Promise(((pp, op) => {
-       lp ? pp(lp) : Tp.f.LoadFileAsync(Tp.f.GetBabylonScriptURL(Bp.WasmModuleURL)).then((gp => {
-         if ("function" !== typeof URL) return op("Basis transcoder requires an environment with a URL constructor");
-         const Zp = URL.createObjectURL(new Blob([`(${ap})()`], {
-           type: "application/javascript"
+     }
+     aD.empty = new aD(iD, iD);
+     const RD = [{
+       key: "Mod-z",
+       run: ID,
+       preventDefault: !0
+     }, {
+       key: "Mod-y",
+       mac: "Mod-Shift-z",
+       run: cD,
+       preventDefault: !0
+     }, {
+       linux: "Ctrl-Shift-z",
+       run: cD,
+       preventDefault: !0
+     }, {
+ ... (137 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L149-L168` → after: `L15877-L16134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R15877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L15877-L16134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L15877-L16134) · [Before (L149-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L149-L168)

```diff
-         lp = new Worker(Zp), async function(pp, op, gp) {
-           return await new Promise(((Zp, zp) => {
-             const Op = op => {
-               "init" === op.data.action ? (pp.removeEventListener("message", Op), Zp(pp)) : "error" === op.data.action && zp(op.data.error || "error initializing worker")
-             };
-             pp.addEventListener("message", Op), pp.postMessage({
-               action: "init",
-               url: gp ? Tp.f.GetBabylonScriptURL(gp) : void 0,
-               wasmBinary: op
-             }, [op])
-           }))
-         }(lp, gp, Bp.JSModuleURL).then(pp, op)
-       })).catch(op)
-     }))), await Ip), qp = async (pp, op) => {
-       const gp = pp instanceof ArrayBuffer ? new Uint8Array(pp) : pp;
-       return await new Promise(((pp, Zp) => {
- ... (4 more removed lines; see GitHub link above)
+       return !!kD && (JD(oD(DD, sD)), !0)
+     }
+ 
+     function uJ(DD, JD) {
+       let FD = HD(DD.state.selection, (DD => {
+         let FD = JD(DD);
+         return xD.j.range(DD.anchor, FD.head, FD.goalColumn, FD.bidiLevel || void 0, FD.assoc)
+       }));
+       return !FD.eq(DD.state.selection) && (DD.dispatch(oD(DD.state, FD)), !0)
+     }
+ 
+     function pJ(DD, JD) {
+       return uJ(DD, (FD => DD.moveByChar(FD, JD)))
+     }
+     const zJ = DD => pJ(DD, !lD(DD)),
+       jJ = DD => pJ(DD, lD(DD));
+ ... (242 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L170-L181` → after: `L16136-L16184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R16136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L16136-L16184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L16136-L16184) · [Before (L170-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L170-L181)

```diff
-           lp.addEventListener("message", zp);
-           const Op = new Uint8Array(gp.byteLength);
-           Op.set(new Uint8Array(gp.buffer, gp.byteOffset, gp.byteLength)), lp.postMessage({
-             action: "transcode",
-             id: Tp,
-             imageData: Op,
-             config: op,
-             ignoreSupportedFormats: false
-           }, [Op.buffer])
-         }), (pp => {
-           Zp(pp)
-         }))
+             let FD, kD = (0, uD.tb)(DD).resolveInner(JD),
+               sD = kD.childBefore(JD),
+               UD = kD.childAfter(JD);
+             return sD && UD && sD.to <= JD && UD.from >= JD && (FD = sD.type.prop(pD.h.closedBy)) && FD.indexOf(UD.name) > -1 && DD.doc.lineAt(sD.to).from == DD.doc.lineAt(UD.from).from && !/\S/.test(DD.sliceDoc(sD.to, UD.from)) ? {
+               from: sD.to,
+               to: UD.from
+             } : null
+           }(FD, kD);
+           DD && (kD = sD = (sD <= UD.to ? UD : FD.doc.lineAt(sD)).to);
+           let zD = new uD.f(FD, {
+               simulateBreak: kD,
+               simulateDoubleBreak: !!dD
+             }),
+             jD = (0, uD.R)(zD, kD);
+           for (null == jD && (jD = (0, xD.S)(/^\s*/.exec(FD.doc.lineAt(kD).text)[0], FD.tabSize)); sD < UD.to && /\s/.test(UD.text[sD - UD.from]);) sD++;
+           dD ? ({
+ ... (33 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L183-L196` → after: `L16186-L16768`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R16186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L16186-L16768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L16186-L16768) · [Before (L183-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L183-L196)

```diff
-     }, Cp = (pp, op) => {
-       let gp = op._gl?.TEXTURE_2D;
-       pp.isCube && (gp = op._gl?.TEXTURE_CUBE_MAP), op._bindTextureDirectly(gp, pp, !0)
-     }, ip = (pp, op) => {
-       const gp = pp.kU();
-       for (let Tp = 0; Tp < op.fileInfo.images.length; Tp++) {
-         const ap = op.fileInfo.images[Tp].levels[0];
-         if (pp._invertVScale = pp.invertY, -1 === op.format || op.format === Zp.cTFRGB565)
-           if (pp.type = 10, pp.format = 4, !gp._features.basisNeedsPOT || Math.log2(ap.width) % 1 === 0 && Math.log2(ap.height) % 1 === 0) pp._invertVScale = !pp.invertY, pp.width = ap.width + 3 & -4, pp.height = ap.height + 3 & -4, pp.samplingMode = 2, Cp(pp, gp), gp._uploadData … [truncated]
-           else {
-             const op = new Dp.d(gp, 2);
-             pp._invertVScale = pp.invertY, op.type = 10, op.format = 4, op.width = ap.width + 3 & -4, op.height = ap.height + 3 & -4, Cp(op, gp), gp._uploadDataToTextureDirectly(op, new Uint16Array(ap.transcodedPixels.buffer), Tp, 0, 4, !0), gp._rescaleTexture(op, pp, gp.scenes[0 … [truncated]
-               gp._releaseTexture(op), Cp(pp, gp)
-             }))
+     }
+     const NJ = DD => {
+         let {
+           state: JD,
+           dispatch: FD
+         } = DD;
+         return !JD.readOnly && (FD(JD.update(MJ(JD, ((DD, FD) => {
+           FD.push({
+             from: DD.from,
+             insert: JD.facet(uD.db)
+           })
+         })), {
+           userEvent: "input.indent"
+         })), !0)
+       },
+       aJ = DD => {
+ ... (567 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L209-L222` → after: `L16830-L16963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R16830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L16830-L16963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L16830-L16963) · [Before (L209-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L209-L222)

```diff
-     }, Up = {
-       JSModuleURL: Bp.JSModuleURL,
-       WasmModuleURL: Bp.WasmModuleURL,
-       GetInternalFormatFromBasisFormat: (pp, op) => {
-         let gp;
-         switch (pp) {
-           case Zp.cTFETC1:
-             gp = 36196;
-             break;
-           case Zp.cTFBC1:
-             gp = 33776;
-             break;
-           case Zp.cTFBC4:
-             gp = 33779;
+     }, {
+       dark: !1
+     });
+     class yF {
+       constructor(DD, JD) {
+         this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = JD, this.timeoutMS = JD, this.callbacks.push(DD)
+       }
+       Yj() {
+         if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
+           this.isTimeExhausted = !0;
+           var DD = this.callbacks.slice();
+           this.callbacks.length = 0, DD.forEach((DD => {
+             try {
+               DD()
+             } catch (JD) {
+               console.error("TimeoutLatch callback error:", JD)
+ ... (118 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L224-L225` → after: `L16965-L16966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R16965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L16965-L16966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L16965-L16966) · [Before (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L224-L225)

```diff
-           case Zp.cTFASTC_4x4:
-             gp = 37808;
+           case "dark":
+             pD.push(tF);
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L227-L228` → after: `L16968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R16968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L16968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L16968) · [Before (L227-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L227-L228)

```diff
-           case Zp.cTFETC2:
-             gp = 37496;
+           case "none":
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L230-L231` → after: `L16970-L16971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R16970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L16970-L16971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L16970-L16971) · [Before (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L230-L231)

```diff
-           case Zp.cTFBC7:
-             gp = 36492
+           default:
+             pD.push(sD)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L233-L238` → after: `L16973-L17148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R16973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L16973-L17148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L16973-L17148) · [Before (L233-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L233-L238)

```diff
-         if (void 0 === gp) throw "The chosen Basis transcoder format is not currently supported";
-         return gp
-       },
-       TranscodeAsync: qp,
-       LoadTextureFromTranscodeResult: ip
-     };
+         return !1 === FD && pD.push(dD.h.editable.of(!1)), kD && pD.push(xD.l.readOnly.of(!0)), [...pD]
+       }({
+         theme: tD,
+         editable: SD,
+         readOnly: fD,
+         placeholder: LD,
+         indentWithTab: nD,
+         basicSetup: qD
+       }), ND = [YD, ED, ...MD];
+       return pD && "function" === typeof pD && ND.push(dD.h.updateListener.of(pD)), ND = ND.concat(zD), (0, UD.useLayoutEffect)((() => {
+         if (CD && !TD) {
+           var DD = {
+               doc: JD,
+               selection: FD,
+               extensions: ND
+             },
+ ... (160 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L240-L241` → after: `L17150-L17174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R17150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L17150-L17174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L17150-L17174) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L240-L241)

```diff
-       constructor() {
-         this.supportCascades = !1
+       constructor(DD, JD) {
+         this.rules = [];
+         let {
+           finish: FD
+         } = JD || {};
+ 
+         function kD(DD) {
+           return /^@/.test(DD) ? [DD] : DD.split(/,\s*/)
+         }
+ 
+         function sD(DD, JD, UD, xD) {
+           let dD = [],
+             uD = /^@(\w+)\b/.exec(DD[0]),
+             pD = uD && "keyframes" == uD[1];
+           if (uD && null == JD) return UD.push(DD[0] + ";");
+           for (let FD in JD) {
+ ... (9 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L243-L261` → after: `L17176-L17177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R17176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L17176-L17177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L17176-L17177) · [Before (L243-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L243-L261)

```diff
-       loadCubeData(pp, op, gp, Zp, zp) {
-         if (Array.isArray(pp)) return;
-         const Op = op.kU().getCaps(),
-           Dp = {
-             supportedCompressionFormats: {
-               etc1: !!Op.etc1,
-               s3tc: !!Op.s3tc,
-               pvrtc: !!Op.pvrtc,
-               etc2: !!Op.etc2,
-               astc: !!Op.astc,
-               bc7: !!Op.bptc
-             }
-           };
-         qp(pp, Dp).then((pp => {
-           const gp = pp.fileInfo.images[0].levels.length > 1 && op.generateMipMaps;
-           ip(op, pp), op.kU()._setCubeMapTextureParams(op, gp), op.isReady = !0, op.onLoadedObservable.notifyObservers(op), op.onLoadedObservable.clear(), Zp && Zp()
- ... (3 more removed lines; see GitHub link above)
+       getRules() {
+         return this.rules.join("\n")
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L263-L283` → after: `L17179-L17226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R17179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L17179-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/364.js#L17179-L17226) · [Before (L263-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/364.js#L263-L283)

```diff
-       loadData(pp, op, gp) {
-         const Zp = op.kU().getCaps(),
-           zp = {
-             supportedCompressionFormats: {
-               etc1: !!Zp.etc1,
-               s3tc: !!Zp.s3tc,
-               pvrtc: !!Zp.pvrtc,
-               etc2: !!Zp.etc2,
-               astc: !!Zp.astc,
-               bc7: !!Zp.bptc
-             }
-           };
-         qp(pp, zp).then((pp => {
-           const Zp = pp.fileInfo.images[0].levels[0],
-             Tp = pp.fileInfo.images[0].levels.length > 1 && op.generateMipMaps;
-           gp(Zp.width, Zp.height, Tp, -1 !== pp.format, (() => {
- ... (5 more removed lines; see GitHub link above)
+       static newName() {
+         let DD = UD[kD] || 1;
+         return UD[kD] = DD + 1, "\u037c" + DD.toString(36)
+       }
+       static mount(DD, JD, FD) {
+         let kD = DD[sD],
+           UD = FD && FD.nonce;
+         kD ? UD && kD.setNonce(UD) : kD = new uD(DD, UD), kD.mount(Array.isArray(JD) ? JD : [JD], DD)
+       }
+     }
+     let dD = new Map;
+     class uD {
+       constructor(DD, JD) {
+         let FD = DD.ownerDocument || DD,
+           kD = FD.defaultView;
+         if (!DD.head && DD.adoptedStyleSheets && kD.CSSStyleSheet) {
+ ... (32 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/365.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/365.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L6` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L28) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L6)

```diff
-   55189: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       _HDRTextureLoader: () => Ip
+   55429: (DD, JD, FD) => {
+     FD.d(JD, {
+       d: () => BJ,
+       g: () => iD,
+       ChangeSet: () => mD,
+       i: () => bJ,
+       j: () => HD,
+       l: () => KJ,
+       o: () => vD,
+       r: () => TD,
+       s: () => sJ,
+       w: () => HJ,
+       u: () => oJ,
+       z: () => YJ,
+       C: () => fJ,
+       G: () => WD,
+ ... (9 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L8-L17` → after: `L30-L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L30-L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L30-L1105) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L8-L17)

```diff
-     var Zp = gp(42311);
-     class Tp {
-       static ConvertPanoramaToCubemap(pp, op, gp, Zp) {
-         let Tp, zp = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-           Op = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-         if (!pp) throw "ConvertPanoramaToCubemap: input cannot be null";
-         if (pp.length != op * gp * 3) {
-           if (pp.length != op * gp * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
-           Tp = 4
-         } else Tp = 3;
+     let kD = [],
+       sD = [];
+ 
+     function UD(DD) {
+       if (DD < 768) return !1;
+       for (let JD = 0, FD = kD.length;;) {
+         let UD = JD + FD >> 1;
+         if (DD < kD[UD]) FD = UD;
+         else {
+           if (!(DD >= sD[UD])) return !0;
+           JD = UD + 1
+         }
+         if (JD == FD) return !1
+       }
+     }
+ 
+ ... (1060 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L19-L50` → after: `L1107-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L1107-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L1107-L1210) · [Before (L19-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L19-L50)

```diff
-           front: this.CreateCubemapTexture(Zp, this.FACE_FRONT, pp, op, gp, zp, Op, Tp),
-           back: this.CreateCubemapTexture(Zp, this.FACE_BACK, pp, op, gp, zp, Op, Tp),
-           left: this.CreateCubemapTexture(Zp, this.FACE_LEFT, pp, op, gp, zp, Op, Tp),
-           right: this.CreateCubemapTexture(Zp, this.FACE_RIGHT, pp, op, gp, zp, Op, Tp),
-           up: this.CreateCubemapTexture(Zp, this.FACE_UP, pp, op, gp, zp, Op, Tp),
-           down: this.CreateCubemapTexture(Zp, this.FACE_DOWN, pp, op, gp, zp, Op, Tp),
-           size: Zp,
-           type: 1,
-           format: 4,
-           gammaSpace: !1
-         }
-       }
-       static CreateCubemapTexture(pp, op, gp, Zp, Tp, zp, Op, Dp) {
-         const ap = new ArrayBuffer(pp * pp * 4 * 3),
-           Bp = new Float32Array(ap),
-           Ip = zp ? Math.max(1, Math.round(Zp / 4 / pp)) : 1,
- ... (16 more removed lines; see GitHub link above)
+           create: DD => (DD.values[JD] = this.create(DD), 1),
+           update: (DD, FD) => {
+             let kD = DD.values[JD],
+               sD = this.updateF(kD, FD);
+             return this.compareF(kD, sD) ? 0 : (DD.values[JD] = sD, 1)
+           },
+           reconfigure: (DD, FD) => {
+             let kD, sD = DD.facet(wD),
+               UD = FD.facet(wD);
+             return (kD = sD.find((DD => DD.field == this))) && kD != UD.find((DD => DD.field == this)) ? (DD.values[JD] = kD.create(DD), 1) : null != FD.config.address[this.id] ? (DD.values[JD] = FD.field(this), 0) : (DD.values[JD] = this.create(DD), 1)
+           }
+         }
+       }
+       init(DD) {
+         return [this, wD.of({
+           field: this,
+ ... (88 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L52` → after: `L1212-L1408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L1212-L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L1212-L1408) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L52)

```diff
-             ip += Cp * lp
+             }
+             return UD(DD, JJ), kD.reduce(((DD, JD) => DD.concat(JD)))
+           }(DD, JD, UD)) jD instanceof WD ? kD.push(jD) : (sD[jD.facet.id] || (sD[jD.facet.id] = [])).push(jD);
+         let xD = Object.create(null),
+           dD = [],
+           uD = [];
+         for (let jD of kD) xD[jD.id] = uD.length << 1, uD.push((DD => jD.slot(DD)));
+         let pD = null === FD || void 0 === FD ? void 0 : FD.config.facets;
+         for (let jD in sD) {
+           let DD = sD[jD],
+             JD = DD[0].facet,
+             kD = pD && pD[jD] || [];
+           if (DD.every((DD => 0 == DD.type)))
+             if (xD[JD.id] = dD.length << 1 | 1, PD(kD, DD)) dD.push(FD.facet(JD));
+             else {
+               let kD = JD.combine(DD.map((DD => DD.value)));
+ ... (181 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L56-L68` → after: `L1500-L1513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR1500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L1500-L1513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L1500-L1513) · [Before (L56-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L56-L68)

```diff
-       static CalcProjectionSpherical(pp, op, gp, Zp, Tp, zp) {
-         let Op = Math.atan2(pp.z, pp.x);
-         const Dp = Math.acos(pp.y);
-         for (; Op < -Math.PI;) Op += 2 * Math.PI;
-         for (; Op > Math.PI;) Op -= 2 * Math.PI;
-         let ap = Op / Math.PI;
-         const Bp = Dp / Math.PI;
-         ap = .5 * ap + .5;
-         let Ip = Math.round(ap * gp);
-         Ip < 0 ? Ip = 0 : Ip >= gp && (Ip = gp - 1);
-         let lp = Math.round(Bp * Zp);
-         lp < 0 ? lp = 0 : lp >= Zp && (lp = Zp - 1);
-         const bp = zp ? Zp - lp - 1 : lp;
+       changeByRange(DD) {
+         let JD = this.selection,
+           FD = DD(JD.xt[0]),
+           kD = this.changes(FD.changes),
+           sD = [FD.range],
+           UD = VJ(FD.effects);
+         for (let xD = 1; xD < JD.xt.length; xD++) {
+           let FD = DD(JD.xt[xD]),
+             dD = this.changes(FD.changes),
+             uD = dD.map(kD);
+           for (let DD = 0; DD < xD; DD++) sD[DD] = sD[DD].map(uD);
+           let pD = kD.mapDesc(dD, !0);
+           sD.push(FD.range.map(pD)), kD = kD.compose(uD), UD = fJ.mapEffects(UD, uD).concat(fJ.mapEffects(VJ(FD.effects), pD))
+         }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L70-L72` → after: `L1515-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L1515-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L1515-L1613) · [Before (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L70-L72)

```diff
-           r: op[bp * gp * Tp + Ip * Tp + 0],
-           g: op[bp * gp * Tp + Ip * Tp + 1],
-           b: op[bp * gp * Tp + Ip * Tp + 2]
+           changes: kD,
+           selection: HD.create(sD, JD.mainIndex),
+           effects: UD
+         }
+       }
+       changes() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [];
+         return DD instanceof mD ? DD : mD.of(DD, this.doc.length, this.facet(KJ.lineSeparator))
+       }
+       toText(DD) {
+         return hD.of(DD.split(this.facet(KJ.lineSeparator) || bD))
+       }
+       sliceDoc() {
+         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.doc.length;
+         return this.doc.sliceString(DD, JD, this.lineBreak)
+ ... (83 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L77-L80` → after: `L1624-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR1624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L1624-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L1624-L1657) · [Before (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L77-L80)

```diff
-     function zp(pp, op, gp, Zp, Tp, zp) {
-       Tp > 0 ? (Tp = function(pp, op) {
-         return op > 1023 ? pp * Math.pow(2, 1023) * Math.pow(2, op - 1023) : op < -1074 ? pp * Math.pow(2, -1074) * Math.pow(2, op + 1074) : pp * Math.pow(2, op)
-       }(1, Tp - 136), pp[zp + 0] = op * Tp, pp[zp + 1] = gp * Tp, pp[zp + 2] = Zp * Tp) : (pp[zp + 0] = 0, pp[zp + 1] = 0, pp[zp + 2] = 0)
+     function EJ(DD, JD) {
+       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
+         kD = {};
+       for (let sD of DD)
+         for (let DD of Object.keys(sD)) {
+           let JD = sD[DD],
+             UD = kD[DD];
+           if (void 0 === UD) kD[DD] = JD;
+           else if (UD === JD || void 0 === JD);
+           else {
+             if (!Object.hasOwnProperty.call(FD, DD)) throw new Error("Config merge conflict for field " + DD);
+             kD[DD] = FD[DD](UD, JD)
+           }
+         }
+       for (let sD in JD) void 0 === kD[sD] && (kD[sD] = JD[sD]);
+       return kD
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L84-L86` → after: `L1661-L1670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR1661) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L1661-L1670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L1661-L1670) · [Before (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L84-L86)

```diff
-       let gp, Zp = "";
-       for (let Tp = op; Tp < pp.length - op && (gp = String.fromCharCode(pp[Tp]), "\n" != gp); Tp++) Zp += gp;
-       return Zp
+       return DD == JD || DD.constructor == JD.constructor && DD.eq(JD)
+     }
+     YJ.prototype.startSide = YJ.prototype.endSide = 0, YJ.prototype.point = !1, YJ.prototype.mapMode = TD.TrackDel;
+     class NJ {
+       constructor(DD, JD, FD) {
+         this.from = DD, this.to = JD, this.value = FD
+       }
+       static create(DD, JD, FD) {
+         return new NJ(DD, JD, FD)
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L89-L134` → after: `L1673-L1846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L1673-L1846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L1673-L1846) · [Before (L89-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L89-L134)

```diff
-     function Dp(pp) {
-       let op = Op(pp, 0);
-       if ("#" != op[0] || "?" != op[1]) throw "Bad HDR Format.";
-       let gp = !1,
-         Zp = !1,
-         Tp = 0;
-       do {
-         Tp += op.length + 1, op = Op(pp, Tp), "FORMAT=32-bit_rle_rgbe" == op ? Zp = !0 : 0 == op.length && (gp = !0)
-       } while (!gp);
-       if (!Zp) throw "HDR Bad header format, unsupported FORMAT";
-       Tp += op.length + 1, op = Op(pp, Tp);
-       const zp = /^-Y (.*) \+X (.*)$/g.exec(op);
-       if (!zp || zp.length < 3) throw "HDR Bad header format, no size";
-       const Dp = parseInt(zp[2]),
-         ap = parseInt(zp[1]);
-       if (Dp < 8 || Dp > 32767) throw "HDR Bad header format, unsupported size";
- ... (30 more removed lines; see GitHub link above)
+     function aJ(DD, JD) {
+       return DD.from - JD.from || DD.value.startSide - JD.value.startSide
+     }
+     class RJ {
+       constructor(DD, JD, FD, kD) {
+         this.from = DD, this.to = JD, this.value = FD, this.rFD = kD
+       }
+       get length() {
+         return this.to[this.to.length - 1]
+       }
+       findIndex(DD, JD, FD) {
+         let kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+           sD = FD ? this.to : this.from;
+         for (let UD = kD, xD = sD.length;;) {
+           if (UD == xD) return UD;
+           let kD = UD + xD >> 1,
+ ... (158 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L137` → after: `L1869-L2004`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR1869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L1869-L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L1869-L2004) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L137)

```diff
-       }(pp, op)
+       }
+     }
+     HJ.empty = new HJ([], [], null, -1), HJ.empty.nextLayer = HJ.empty;
+     class oJ {
+       finishChunk(DD) {
+         this.chunks.push(new RJ(this.from, this.to, this.value, this.rFD)), this.chunkPos.push(this.chunkStart), this.chunkStart = -1, this.setMaxPoint = Math.max(this.setMaxPoint, this.rFD), this.rFD = -1, DD && (this.from = [], this.to = [], this.value = [])
+       }
+       constructor() {
+         this.chunks = [], this.chunkPos = [], this.chunkStart = -1, this.last = null, this.lastFrom = -1e9, this.lastTo = -1e9, this.from = [], this.to = [], this.value = [], this.rFD = -1, this.setMaxPoint = -1, this.nextLayer = null
+       }
+       add(DD, JD, FD) {
+         this.addInner(DD, JD, FD) || (this.nextLayer || (this.nextLayer = new oJ)).add(DD, JD, FD)
+       }
+       addInner(DD, JD, FD) {
+         let kD = DD - this.lastTo || FD.startSide - this.last.endSide;
+         if (kD <= 0 && (DD - this.lastFrom || FD.startSide - this.last.startSide) < 0) throw new Error("Ranges must be added sorted by `from` position and `startSide`");
+ ... (120 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L141-L148` → after: `L2008-L2013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR2008) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L2008-L2013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L2008-L2013) · [Before (L141-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L141-L148)

```diff
-       let gp = op.height;
-       const Zp = op.width;
-       let Tp, Op, Dp, ap, Bp, Ip = op.dataPosition;
-       const lp = new ArrayBuffer(op.width * op.height * 4 * 3),
-         bp = new Float32Array(lp);
-       for (; gp > 0;) {
-         for (Bp = 0; Bp < op.width; Bp++) Tp = pp[Ip++], Op = pp[Ip++], Dp = pp[Ip++], ap = pp[Ip++], zp(bp, Tp, Op, Dp, ap, (op.height - gp) * Zp * 3 + 3 * Bp);
-         gp--
+       for (let FD = DD[JD];;) {
+         let kD = 1 + (JD << 1);
+         if (kD >= DD.length) break;
+         let sD = DD[kD];
+         if (kD + 1 < DD.length && sD.compare(DD[kD + 1]) >= 0 && (sD = DD[kD + 1], kD++), FD.compare(sD) < 0) break;
+         DD[kD] = FD, DD[JD] = sD, JD = kD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L154-L170` → after: `L2017-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR2017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L2017-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/365.js#L2017-L2143) · [Before (L154-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/365.js#L154-L170)

```diff
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData() {
-         throw ".hdr not supported in Cube."
-       }
-       loadData(pp, op, gp) {
-         const Zp = new Uint8Array(pp.buffer, pp.byteOffset, pp.byteLength),
-           Tp = Dp(Zp),
-           zp = ap(Zp, Tp),
-           Op = Tp.width * Tp.height,
-           Bp = new Float32Array(4 * Op);
-         for (let Dp = 0; Dp < Op; Dp += 1) Bp[4 * Dp] = zp[3 * Dp], Bp[4 * Dp + 1] = zp[3 * Dp + 1], Bp[4 * Dp + 2] = zp[3 * Dp + 2], Bp[4 * Dp + 3] = 1;
-         gp(Tp.width, Tp.height, op.generateMipMaps, !1, (() => {
-           const pp = op.kU();
-           op.type = 1, op.format = 5, op._gammaSpace = !1, pp._uploadDataToTextureDirectly(op, Bp)
- ... (1 more removed lines; see GitHub link above)
+       constructor(DD, JD, FD) {
+         this.GFD = FD, this.active = [], this.activeTo = [], this.activeRank = [], this.minActive = -1, this.point = null, this.pointFrom = 0, this.pointRank = 0, this.to = -1e9, this.endSide = 0, this.openStart = -1, this.cursor = PJ.from(DD, JD, FD)
+       }
+       goto(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1e9;
+         return this.cursor.goto(DD, JD), this.active.length = this.activeTo.length = this.activeRank.length = 0, this.minActive = -1, this.to = DD, this.endSide = JD, this.openStart = -1, this.next(), this
+       }
+       forward(DD, JD) {
+         for (; this.minActive > -1 && (this.activeTo[this.minActive] - DD || this.active[this.minActive].endSide - JD) < 0;) this.removeActive(this.minActive);
+         this.cursor.forward(DD, JD)
+       }
+       removeActive(DD) {
+         wJ(this.active, DD), wJ(this.activeTo, DD), wJ(this.activeRank, DD), this.minActive = AJ(this.active, this.activeTo)
+       }
+       addActive(DD) {
+         let JD = 0,
+ ... (111 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/366.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/366.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/366.js#L4-L6)

```diff
-   55198: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       _KTXTextureLoader: () => Cp
+   55524: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => kD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L8-L109` → after: `L8-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L8-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/366.js#L8-L1403) · [Before (L8-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/366.js#L8-L109)

```diff
-     var Zp = gp(42162);
-     class Tp {
-       constructor(pp, op) {
-         if (this.data = pp, this.isInvalid = !1, !Tp.IsValid(pp)) return this.isInvalid = !0, void Zp.c.Error("texture missing KTX identifier");
-         const gp = Uint32Array.BYTES_PER_ELEMENT,
-           zp = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * gp),
-           Op = 67305985 === zp.getUint32(0, !0);
-         return this.glType = zp.getUint32(1 * gp, Op), this.glTypeSize = zp.getUint32(2 * gp, Op), this.glFormat = zp.getUint32(3 * gp, Op), this.glInternalFormat = zp.getUint32(4 * gp, Op), this.glBaseInternalFormat = zp.getUint32(5 * gp, Op), this.pixelWidth = zp.getUint32(6 *  … [truncated]
-       }
-       uploadLevels(pp, op) {
-         switch (this.loadType) {
-           case Tp.COMPRESSED_2D:
-             this._upload2DCompressedLevels(pp, op);
-           case Tp.TEX_2D:
-           case Tp.COMPRESSED_3D:
-           case Tp.TEX_3D:
- ... (86 more removed lines; see GitHub link above)
+     const kD = String.raw`interface Map<K, V> {
+     clear(): void;
+     /**
+      * @returns true if an element in the Map existed and has been removed, or false if the element does not exist.
+      */
+     delete(key: K): boolean;
+     /**
+      * Executes a provided function once per each key/value pair in the Map, in insertion order.
+      */
+     forEach(callbackfn: (value: V, key: K, map: Map<K, V>) => void, thisArg?: any): void;
+     /**
+      * Returns a specified element from the Map object. If the value that is associated to the provided key is an object, then you will get a reference to that object and any change made to that object will effectively modify it inside the Map.
+      * @returns Returns the element associated with the specified key. If no element is associated with the specified key, undefined is returned.
+      */
+     get(key: K): V | undefined;
+     /**
+ ... (1380 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L111-L420` → after: `L1405-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1405-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/366.js#L1405-L1413) · [Before (L111-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/366.js#L111-L420)

```diff
-     var Dp, ap, Bp, Ip = gp(42436);
- 
-     function lp(pp, op) {
-       const gp = op?.jsDecoderModule || KTX2DECODER;
-       pp && (pp.wasmBaseUrl && (gp.Transcoder.WasmBaseUrl = pp.wasmBaseUrl), pp.wasmUASTCToASTC && (gp.LiteTranscoder_UASTC_ASTC.WasmModuleURL = pp.wasmUASTCToASTC), pp.wasmUASTCToBC7 && (gp.LiteTranscoder_UASTC_BC7.WasmModuleURL = pp.wasmUASTCToBC7), pp.wasmUASTCToRGBA_UNORM &&  … [truncated]
-     }
- 
-     function bp(pp) {
-       let op;
-       "undefined" === typeof pp && "undefined" !== typeof KTX2DECODER && (pp = KTX2DECODER), onmessage = gp => {
-         if (gp.data) switch (gp.data.action) {
-           case "init": {
-             const Zp = gp.data.urls;
-             Zp && (Zp.jsDecoderModule && "undefined" === typeof pp && (importScripts(Zp.jsDecoderModule), pp = KTX2DECODER), lp(Zp)), gp.data.wasmBinaries && lp(void 0, {
-               ...gp.data.wasmBinaries,
-               jsDecoderModule: pp
- ... (294 more removed lines; see GitHub link above)
+ }
+ 
+ interface ReadonlyArray<T> {
+     /**
+      * Is an object whose properties have the value 'true'
+      * when they will be absent when used in a 'with' statement.
+      */
+     readonly [Symbol.unscopables]: {
+         [K in keyof readonly any[]]?: boolean;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L422-L452` → after: `L1415-L7378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R1415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L1415-L7378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/366.js#L1415-L7378) · [Before (L422-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/366.js#L422-L452)

```diff
-     class Cp {
-       constructor() {
-         this.supportCascades = !1
-       }
-       loadCubeData(pp, op, gp, Zp) {
-         if (Array.isArray(pp)) return;
-         op._invertVScale = !op.invertY;
-         const zp = op.kU(),
-           Op = new Tp(pp, 6),
-           Dp = qp(Op.glInternalFormat);
-         null !== Dp ? (op.format = Dp, op._useSRGBBuffer = zp._getUseSRGBBuffer(!0, !op.generateMipMaps), op._gammaSpace = !0) : op.format = Op.glInternalFormat;
-         const ap = Op.numberOfMipmapLevels > 1 && op.generateMipMaps;
-         zp._unpackFlipY(!0), Op.uploadLevels(op, op.generateMipMaps), op.width = Op.pixelWidth, op.height = Op.pixelHeight, zp._setCubeMapTextureParams(op, ap, Op.numberOfMipmapLevels - 1), op.isReady = !0, op.onLoadedObservable.notifyObservers(op), op.onLoadedObservable.clear(), … [truncated]
-       }
-       loadData(pp, op, gp, zp) {
-         if (Tp.IsValid(pp)) {
- ... (15 more removed lines; see GitHub link above)
+ }
+ 
+ interface Map<K, V> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Set<T> {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface JSON {
+     readonly [Symbol.toStringTag]: string;
+ }
+ 
+ interface Function {
+     /**
+ ... (5948 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/367.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/367.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/367.js#L4-L6)

```diff
-   55200: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       _TGATextureLoader: () => Dp
+   55527: (DD, JD, FD) => {
+     function kD() {
+       return kD = Object.assign ? Object.assign.bind() : function(DD) {
+         for (var JD = 1; JD < arguments.length; JD++) {
+           var FD = arguments[JD];
+           for (var kD in FD)({}).hasOwnProperty.call(FD, kD) && (DD[kD] = FD[kD])
+         }
+         return DD
+       }, kD.apply(null, arguments)
+     }
+     FD.d(JD, {
+       b: () => tD,
+       d: () => dD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L8` → after: `L18-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L18-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/367.js#L18-L117) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/367.js#L8)

```diff
-     var Zp = gp(42162);
+     var sD = !1;
+     try {
+       sD = "undefined" !== typeof localStorage
+     } catch (yD) {}
+     var UD = "undefined" !== typeof process,
+       xD = sD && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || UD && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(DD) {
+         return ""
+       };
+ ... (84 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L11` → after: `L120-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L120-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/367.js#L120-L150) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/367.js#L11)

```diff
-       let op = 0;
+       throw new Error("Method '" + DD + "' is not implemented.")
+     }
+ 
+     function pD(DD, JD) {
+       return function() {
+         for (var FD = arguments.length, kD = new Array(FD), sD = 0; sD < FD; sD++) kD[sD] = arguments[sD];
+         var UD = JD.apply(void 0, kD),
+           dD = "string" === typeof UD ? UD.slice(0, 80) + "..." : UD;
+         return xD.apply(void 0, ["> " + DD].concat(kD)), xD("< " + dD), UD
+       }
+     }
+     var zD = function(DD) {
+         return kD({}, DD.getDefaultCompilerOptions(), {
+           jsx: DD.JsxEmit.React,
+           strict: !0,
+           esModuleInterop: !0,
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L13-L66` → after: `L152-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L152-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/367.js#L152-L218) · [Before (L13-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/367.js#L13-L66)

```diff
-         id_length: pp[op++],
-         colormap_type: pp[op++],
-         image_type: pp[op++],
-         colormap_index: pp[op++] | pp[op++] << 8,
-         colormap_length: pp[op++] | pp[op++] << 8,
-         colormap_size: pp[op++],
-         origin: [pp[op++] | pp[op++] << 8, pp[op++] | pp[op++] << 8],
-         width: pp[op++] | pp[op++] << 8,
-         height: pp[op++] | pp[op++] << 8,
-         pixel_size: pp[op++],
-         flags: pp[17]
-       }
-     }
- 
-     function zp(pp, op) {
-       if (op.length < 19) return void Zp.c.Error("Unable to load TGA file - Not enough data to contain header");
- ... (38 more removed lines; see GitHub link above)
+         args: [],
+         createDirectory: function() {
+           return uD("createDirectory")
+         },
+         directoryExists: pD("directoryExists", (function(JD) {
+           return Array.from(DD.keys()).some((function(DD) {
+             return DD.startsWith(JD)
+           }))
+         })),
+         exit: function() {
+           return uD("exit")
+         },
+         fileExists: pD("fileExists", (function(JD) {
+           return DD.has(JD) || DD.has(jD(JD))
+         })),
+         getCurrentDirectory: function() {
+ ... (51 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L68-L170` → after: `L220-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L220-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/367.js#L220-L228) · [Before (L68-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/367.js#L68-L170)

```diff
-       } else Dp = op.subarray(gp, gp + (Bp ? zp.width * zp.height : bp));
-       switch ((48 & zp.flags) >> 4) {
-         default:
-         case 2:
-           qp = 0, ip = 1, dp = zp.width, Cp = 0, Up = 1, rp = zp.height;
-           break;
-         case 0:
-           qp = 0, ip = 1, dp = zp.width, Cp = zp.height - 1, Up = -1, rp = -1;
-           break;
-         case 3:
-           qp = zp.width - 1, ip = -1, dp = -1, Cp = 0, Up = 1, rp = zp.height;
-           break;
-         case 1:
-           qp = zp.width - 1, ip = -1, dp = -1, Cp = zp.height - 1, Up = -1, rp = -1
-       }
-       const Vp = "_getImageData" + (Ip ? "Grey" : "") + zp.pixel_size + "bits",
- ... (87 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(JD) {
+           var FD = sD.has(JD.fileName);
+           return DD.writeFile(JD.fileName, JD.text), sD.set(JD.fileName, JD), FD
+         },
+         deleteFile: function(JD) {
+           var FD = sD.has(JD.fileName);
+           return sD.delete(JD.fileName), DD.deleteFile(JD.fileName), FD
+         }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/368.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/368.js` (26 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L4-L287` → after: `L4-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L4-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L2307) · [Before (L4-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L4-L287)

```diff
-   55203: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       ReadExrDataAsync: () => jo,
-       _ExrTextureLoader: () => bo
-     });
-     var Zp = gp(42162),
-       Tp = gp(42337),
-       zp = gp(42419);
-     const Op = 4,
-       Dp = 4,
-       ap = 1,
-       Bp = 2,
-       Ip = 8,
-       lp = 65536,
-       bp = lp >> 3,
-       jp = 14,
- ... (268 more removed lines; see GitHub link above)
+   55543: (DD, JD, FD) => {
+     var kD = "/index.js",
+       sD = {};
+     (DD => {
+       var JD = Object.defineProperty,
+         sD = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (DD, FD) => {
+           for (var kD in FD) JD(DD, kD, {
+             get: FD[kD],
+             enumerable: !0
+           })
+         }),
+         UD = {};
+       sD(UD, {
+         ANONYMOUS: () => Q8,
+         AccessFlags: () => pU,
+         AssertionLevel: () => LF,
+ ... (2288 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L289-L290` → after: `L2309-L2310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2309-L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2309-L2310) · [Before (L289-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L289-L290)

```diff
-       }(zp)
-     }
+         return kD
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L292-L294` → after: `L2312-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2312-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2312-L2317) · [Before (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L292-L294)

```diff
-     function Ep(pp) {
-       return 63 & pp
-     }
+       function GD(DD, JD, FD) {
+         const kD = [];
+         Gk.assertEqual(DD.length, JD.length);
+         for (let sD = 0; sD < DD.length; sD++) kD.push(FD(DD[sD], JD[sD], sD));
+         return kD
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L296-L298` → after: `L2319-L2324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2319-L2324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2319-L2324) · [Before (L296-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L296-L298)

```diff
-     function hp(pp) {
-       return pp >> 6
-     }
+       function BD(DD, JD) {
+         if (DD.length <= 1) return DD;
+         const FD = [];
+         for (let kD = 0, sD = DD.length; kD < sD; kD++) 0 !== kD && FD.push(JD), FD.push(DD[kD]);
+         return FD
+       }
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L300-L332` → after: `L2326-L2395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2326-L2395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2326-L2395) · [Before (L300-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L300-L332)

```diff
-     function tp(pp, op, gp, Zp, Tp, zp) {
-       const Op = gp.value,
-         Dp = Fp(op, gp),
-         ap = Fp(op, gp);
-       gp.value += 4;
-       const Bp = Fp(op, gp);
-       if (gp.value += 4, Dp < 0 || Dp >= qp || ap < 0 || ap >= qp) throw new Error("Wrong HUF_ENCSIZE");
-       const Ip = new Array(qp),
-         lp = new Array(Cp);
-       ! function(pp) {
-         for (let op = 0; op < Cp; op++) pp[op] = {}, pp[op].len = 0, pp[op].lit = 0, pp[op].p = null
-       }(lp);
-       if (Qp(pp, gp, Zp - (gp.value - Op), Dp, ap, Ip), Bp > 8 * (Zp - (gp.value - Op))) throw new Error("Wrong hufUncompress");
-       ! function(pp, op, gp, Zp) {
-         for (; op <= gp; op++) {
-           const gp = hp(pp[op]),
- ... (17 more removed lines; see GitHub link above)
+       function LD(DD, JD) {
+         if (void 0 !== DD)
+           for (let FD = 0; FD < DD.length; FD++)
+             if (!JD(DD[FD], FD)) return !1;
+         return !0
+       }
+ 
+       function SD(DD, JD, FD) {
+         if (void 0 !== DD)
+           for (let kD = FD ?? 0; kD < DD.length; kD++) {
+             const FD = DD[kD];
+             if (JD(FD, kD)) return FD
+           }
+       }
+ 
+       function fD(DD, JD, FD) {
+ ... (54 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L336-L363` → after: `L2400-L2434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2400-L2434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2400-L2434) · [Before (L336-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L336-L363)

```diff
-       }(Ip, Dp, ap, lp),
-       function(pp, op, gp, Zp, Tp, zp, Op, Dp, ap) {
-         let Bp = 0,
-           Ip = 0;
-         const lp = Op,
-           bp = Math.trunc(Zp.value + (Tp + 7) / 8);
-         for (; Zp.value < bp;) {
-           let Tp = Hp(Bp, Ip, gp, Zp);
-           for (Bp = Tp.c, Ip = Tp.lc; Ip >= jp;) {
-             const Op = op[Bp >> Ip - jp & ip];
-             if (Op.len) {
-               Ip -= Op.len;
-               const pp = Yp(Op.lit, zp, Bp, Ip, gp, Zp, Dp, ap, lp);
-               pp && (Bp = pp.c, Ip = pp.lc)
-             } else {
-               if (!Op.p) throw new Error("hufDecode issues");
- ... (12 more removed lines; see GitHub link above)
+         return DD
+       }
+ 
+       function VD(DD, JD) {
+         let FD = 0;
+         for (let kD = 0; kD < DD.length; kD++) JD(DD[kD], kD, DD) && (DD[FD] = DD[kD], FD++);
+         DD.length = FD
+       }
+ 
+       function bD(DD) {
+         DD.length = 0
+       }
+ 
+       function TD(DD, JD) {
+         let FD;
+         if (void 0 !== DD) {
+ ... (19 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L367-L374` → after: `L2446-L2464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2446-L2464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2446-L2464) · [Before (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L367-L374)

```diff
-         const qp = 8 - Tp & 7;
-         for (Bp >>= qp, Ip -= qp; Ip > 0;) {
-           const pp = op[Bp << jp - Ip & ip];
-           if (!pp.len) throw new Error("HufDecode issues");
-           {
-             Ip -= pp.len;
-             const op = Yp(pp.lit, zp, Bp, Ip, gp, Zp, Dp, ap, lp);
-             op && (Bp = op.c, Ip = op.lc)
+         return JD
+       }
+ 
+       function ED(DD, JD) {
+         let FD;
+         if (void 0 !== DD)
+           for (let kD = 0; kD < DD.length; kD++) {
+             const sD = JD(DD[kD], kD);
+             sD && (FD = FF(sD) ? zJ(FD, sD) : dJ(FD, sD))
+           }
+         return FD ?? pD
+       }
+ 
+       function YD(DD, JD) {
+         const FD = [];
+         if (void 0 !== DD)
+ ... (3 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L377-L380` → after: `L2474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2474) · [Before (L377-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L377-L380)

```diff
-       }(Ip, lp, pp, gp, Bp, ap, zp, Tp, {
-         value: 0
-       })
-     }
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L382-L384` → after: `L2476-L2485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2476-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2476-L2485) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L382-L384)

```diff
-     function ep(pp) {
-       return 65535 & pp
-     }
+       function ND(DD, JD) {
+         let FD;
+         if (void 0 !== DD)
+           for (let kD = 0; kD < DD.length; kD++) {
+             const sD = DD[kD],
+               UD = JD(sD, kD);
+             (FD || sD !== UD || FF(UD)) && (FD || (FD = DD.slice(0, kD)), FF(UD) ? zJ(FD, UD) : FD.push(UD))
+           }
+         return FD ?? DD
+       }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L386-L389` → after: `L2487-L2495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2487-L2495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2487-L2495) · [Before (L386-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L386-L389)

```diff
-     function fp(pp) {
-       const op = ep(pp);
-       return op > 32767 ? op - 65536 : op
-     }
+       function aD(DD, JD) {
+         const FD = [];
+         for (let kD = 0; kD < DD.length; kD++) {
+           const sD = JD(DD[kD], kD);
+           if (void 0 === sD) return;
+           FD.push(sD)
+         }
+         return FD
+       }
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L391-L397` → after: `L2497-L2504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2497-L2504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2497-L2504) · [Before (L391-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L391-L397)

```diff
-     function Kp(pp, op) {
-       const gp = fp(pp),
-         Zp = fp(op),
-         Tp = gp + (1 & Zp) + (Zp >> 1);
-       return {
-         a: Tp,
-         b: Tp - Zp
+       function RD(DD, JD) {
+         const FD = [];
+         if (void 0 !== DD)
+           for (let kD = 0; kD < DD.length; kD++) {
+             const sD = JD(DD[kD], kD);
+             void 0 !== sD && FD.push(sD)
+           }
+         return FD
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L401-L436` → after: `L2507-L2539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2507-L2539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2507-L2539) · [Before (L401-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L401-L436)

```diff
-     function Np(pp, op) {
-       const gp = ep(pp),
-         Zp = ep(op),
-         Tp = gp - (Zp >> 1) & wp;
-       return {
-         a: Zp + Tp - Gp & wp,
-         b: Tp
-       }
-     }
- 
-     function po(pp, op, gp, Zp, Tp, zp, Op) {
-       const Dp = Op < 16384,
-         ap = gp > Tp ? Tp : gp;
-       let Bp, Ip, lp = 1;
-       for (; lp <= ap;) lp <<= 1;
-       for (lp >>= 1, Bp = lp, lp >>= 1; lp >= 1;) {
- ... (20 more removed lines; see GitHub link above)
+       function* HD(DD, JD) {
+         for (const FD of DD) {
+           const DD = JD(FD);
+           void 0 !== DD && (yield DD)
+         }
+       }
+ 
+       function oD(DD, JD, FD) {
+         if (DD.has(JD)) return DD.get(JD);
+         const kD = FD();
+         return DD.set(JD, kD), kD
+       }
+ 
+       function gD(DD, JD) {
+         return !DD.has(JD) && (DD.add(JD), !0)
+       }
+ ... (17 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L438-L442` → after: `L2541-L2545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2541-L2545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2541-L2545) · [Before (L438-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L438-L442)

```diff
-           }
-           if (gp & lp) {
-             const gp = Tp + ap;
-             let Zp;
-             Zp = Dp ? Kp(pp[Tp + op], pp[gp + op]) : Np(pp[Tp + op], pp[gp + op]), Cp = Zp.a, pp[gp + op] = Zp.b, pp[Tp + op] = Cp
+             if (dD < uD) {
+               const JD = FD(DD.slice(dD, uD), UD, dD, uD);
+               JD && kD.push(JD), dD = uD
+             }
+             UD = xD, uD++
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L445-L452` → after: `L2548-L2564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2548-L2564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2548-L2564) · [Before (L445-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L445-L452)

```diff
-         if (Tp & lp) {
-           let Tp = Ip;
-           const zp = Ip + Zp * (gp - Bp);
-           for (; Tp <= zp; Tp += qp) {
-             const gp = Tp + jp;
-             let Zp;
-             Zp = Dp ? Kp(pp[Tp + op], pp[gp + op]) : Np(pp[Tp + op], pp[gp + op]), Cp = Zp.a, pp[gp + op] = Zp.b, pp[Tp + op] = Cp
-           }
+         return kD
+       }
+ 
+       function lD(DD, JD) {
+         if (void 0 === DD) return;
+         const FD = new Map;
+         return DD.forEach(((DD, kD) => {
+           const [sD, UD] = JD(kD, DD);
+           FD.set(sD, UD)
+         })), FD
+       }
+ 
+       function OD(DD, JD) {
+         if (void 0 !== DD) {
+           if (void 0 === JD) return DD.length > 0;
+           for (let FD = 0; FD < DD.length; FD++)
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L454` → after: `L2566-L2580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2566-L2580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2566-L2580) · [Before (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L454)

```diff
-         Bp = lp, lp >>= 1
+         return !1
+       }
+ 
+       function QD(DD, JD, FD) {
+         let kD;
+         for (let sD = 0; sD < DD.length; sD++) JD(DD[sD]) ? kD = void 0 === kD ? sD : kD : void 0 !== kD && (FD(kD, sD), kD = void 0);
+         void 0 !== kD && FD(kD, DD.length)
+       }
+ 
+       function XD(DD, JD) {
+         return void 0 === JD || 0 === JD.length ? DD : void 0 === DD || 0 === DD.length ? JD : [...DD, ...JD]
+       }
+ 
+       function wD(DD, JD) {
+         return JD
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L459-L461` → after: `L2583-L2600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2583-L2600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2583-L2600) · [Before (L459-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L459-L461)

```diff
-     function oo(pp) {
-       return new DataView(pp.array.buffer, pp.offset.value, pp.size)
-     }
+       function WD(DD) {
+         return DD.map(wD)
+       }
+ 
+       function AD(DD, JD, FD) {
+         const kD = WD(DD);
+         ! function(DD, JD, FD) {
+           JD.sort(((JD, kD) => FD(DD[JD], DD[kD]) || IF(JD, kD)))
+         }(DD, kD, FD);
+         let sD = DD[kD[0]];
+         const UD = [kD[0]];
+         for (let xD = 1; xD < kD.length; xD++) {
+           const FD = kD[xD],
+             dD = DD[FD];
+           JD(sD, dD) || (UD.push(FD), sD = dD)
+         }
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L463-L466` → after: `L2602-L2603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2602-L2603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2602-L2603) · [Before (L463-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L463-L466)

```diff
-     function go(pp) {
-       const op = pp.viewer.buffer.slice(pp.offset.value, pp.offset.value + pp.size),
-         gp = new Uint8Array(function(pp) {
-           let op = pp.byteLength;
+       function DJ(DD, JD, FD) {
+         return 0 === DD.length ? [] : 1 === DD.length ? DD.slice() : FD ? AD(DD, JD, FD) : function(DD, JD) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L468-L518` → after: `L2605-L2621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2605-L2621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2605-L2621) · [Before (L468-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L468-L518)

```diff
-           let Zp = 0;
-           const Tp = new DataView(pp);
-           for (; op > 0;) {
-             const pp = Tp.getInt8(Zp++);
-             if (pp < 0) {
-               const zp = -pp;
-               op -= zp + 1;
-               for (let pp = 0; pp < zp; pp++) gp.push(Tp.getUint8(Zp++))
-             } else {
-               const zp = pp;
-               op -= 2;
-               const Op = Tp.getUint8(Zp++);
-               for (let pp = 0; pp < zp + 1; pp++) gp.push(Op)
-             }
-           }
-           return gp
- ... (35 more removed lines; see GitHub link above)
+           for (let kD = 0; kD < DD.length; kD++) jJ(FD, DD[kD], JD);
+           return FD
+         }(DD, JD)
+       }
+ 
+       function JJ() {
+         return []
+       }
+ 
+       function FJ(DD, JD, FD, kD, sD) {
+         if (0 === DD.length) return DD.push(JD), !0;
+         const UD = ZJ(DD, JD, tF, FD);
+         if (UD < 0) {
+           if (kD && !sD) {
+             const FD = ~UD;
+             if (FD > 0 && kD(JD, DD[FD - 1])) return !1;
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L521-L522` → after: `L2625-L2626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2625-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2625-L2626) · [Before (L521-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L521-L522)

```diff
-       return new DataView(Tp.buffer)
-     }
+         return !!sD && (DD.splice(UD, 0, JD), !0)
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L524-L714` → after: `L2628-L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2628-L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2628-L2640) · [Before (L524-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L524-L714)

```diff
-     function zo(pp) {
-       const op = pp.viewer,
-         gp = {
-           value: pp.offset.value
-         },
-         Zp = new Uint16Array(pp.width * pp.scanlineBlockSize * (pp.channels * pp.type)),
-         Tp = new Uint8Array(bp);
-       let zp = 0;
-       const Op = new Array(pp.channels);
-       for (let Bp = 0; Bp < pp.channels; Bp++) Op[Bp] = {}, Op[Bp].start = zp, Op[Bp].end = Op[Bp].start, Op[Bp].nx = pp.width, Op[Bp].ny = pp.lines, Op[Bp].size = pp.type, zp += Op[Bp].nx * Op[Bp].ny * Op[Bp].size;
-       const Dp = yp(op, gp),
-         ap = yp(op, gp);
-       if (ap >= bp) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
-       if (Dp <= ap)
-         for (let Bp = 0; Bp < ap - Dp + 1; Bp++) Tp[Bp + Dp] = Ap(op, gp);
-       const Ip = new Uint16Array(lp),
- ... (175 more removed lines; see GitHub link above)
+       function kJ(DD, JD, FD) {
+         return function(DD, JD) {
+           if (0 === DD.length) return pD;
+           let FD = DD[0];
+           const kD = [FD];
+           for (let sD = 1; sD < DD.length; sD++) {
+             const UD = DD[sD];
+             switch (JD(UD, FD)) {
+               case !0:
+               case 0:
+                 continue;
+               case -1:
+                 return Gk.fail("Array is unsorted.")
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L719-L723` → after: `L2684-L2686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2684-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2684-L2686) · [Before (L719-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L719-L723)

```diff
-     }
-     ao.DefaultOutputType = Oo.HalfFloat, ao.FFLATEUrl = "https://unpkg.com/fflate@0.8.2";
-     class bo {
-       constructor() {
-         this.supportCascades = !1
+ 
+       function dJ(DD, JD) {
+         return void 0 === JD ? DD : void 0 === DD ? [JD] : (DD.push(JD), DD)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L725-L726` → after: `L2688-L2690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2688-L2690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2688-L2690) · [Before (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L725-L726)

```diff
-       loadCubeData(pp, op, gp, Zp, Tp) {
-         throw ".exr not supported in Cube."
+ 
+       function uJ(DD, JD) {
+         return void 0 === DD ? JD : void 0 === JD ? DD : FF(DD) ? FF(JD) ? XD(DD, JD) : dJ(DD, JD) : FF(JD) ? dJ(JD, DD) : [DD, JD]
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L728-L744` → after: `L2692-L2694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2692-L2694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2692-L2694) · [Before (L728-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L728-L744)

```diff
-       loadData(pp, op, gp) {
-         const Tp = new DataView(pp.buffer),
-           zp = {
-             value: 0
-           },
-           Op = cp(Tp, zp);
-         Bo(Op, Tp, zp, ao.DefaultOutputType).then((pp => {
-           Io(pp, Op, Tp, zp);
-           const Zp = Op.dataWindow.xMax - Op.dataWindow.xMin + 1,
-             Dp = Op.dataWindow.yMax - Op.dataWindow.yMin + 1;
-           gp(Zp, Dp, op.generateMipMaps, !1, (() => {
-             const gp = op.kU();
-             op.format = Op.format, op.type = pp.textureType, op.invertY = !1, op._gammaSpace = !Op.linearSpace, pp.byteArray && gp._uploadDataToTextureDirectly(op, pp.byteArray, 0, 0, void 0, !0)
-           }))
-         })).catch((pp => {
-           Zp.c.Error("Failed to load EXR texture: ", pp)
- ... (1 more removed lines; see GitHub link above)
+ 
+       function pJ(DD, JD) {
+         return JD < 0 ? DD.length + JD : JD
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L746-L765` → after: `L2696-L2818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2696-L2818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2696-L2818) · [Before (L746-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L746-L765)

```diff
-     }
-     async function jo(pp) {
-       const op = new DataView(pp),
-         gp = {
-           value: 0
-         },
-         Tp = cp(op, gp);
-       try {
-         const pp = await Bo(Tp, op, gp, Oo.Float);
-         return Io(pp, Tp, op, gp), pp.byteArray ? {
-           width: Tp.dataWindow.xMax - Tp.dataWindow.xMin + 1,
-           height: Tp.dataWindow.yMax - Tp.dataWindow.yMin + 1,
-           data: new Float32Array(pp.byteArray)
-         } : (Zp.c.Error("Failed to decode EXR data: No byte array available."), {
-           width: 0,
-           height: 0,
- ... (4 more removed lines; see GitHub link above)
+ 
+       function zJ(DD, JD, FD, kD) {
+         if (void 0 === JD || 0 === JD.length) return DD;
+         if (void 0 === DD) return JD.slice(FD, kD);
+         FD = void 0 === FD ? 0 : pJ(JD, FD), kD = void 0 === kD ? JD.length : pJ(JD, kD);
+         for (let sD = FD; sD < kD && sD < JD.length; sD++) void 0 !== JD[sD] && DD.push(JD[sD]);
+         return DD
+       }
+ 
+       function jJ(DD, JD, FD) {
+         return !ID(DD, JD, FD) && (DD.push(JD), !0)
+       }
+ 
+       function tJ(DD, JD, FD) {
+         return void 0 !== DD ? (jJ(DD, JD, FD), DD) : [JD]
+       }
+ ... (107 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L767-L770` → after: `L2820-L125584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R2820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L2820-L125584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L2820-L125584) · [Before (L767-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L767-L770)

```diff
-       return {
-         width: 0,
-         height: 0,
-         data: null
+ 
+       function KJ(DD) {
+         const JD = [];
+         for (const FD in DD) TJ.call(DD, FD) && JD.push(FD);
+         return JD
+       }
+ 
+       function EJ(DD) {
+         const JD = [];
+         do {
+           const FD = Object.getOwnPropertyNames(DD);
+           for (const DD of FD) jJ(JD, DD)
+         } while (DD = Object.getPrototypeOf(DD));
+         return JD
+       }
+ 
+ ... (122749 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L772` → after: `L125586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R125586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L125586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/368.js#L125586) · [Before (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/368.js#L772)

```diff
-     }
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/369.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/369.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/369.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/369.js#L4)

```diff
-   55292: (pp, op, gp) => {
+   55815: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/369.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/369.js#L6)

```diff
-       b: () => Op
+       collectImportedWorldCodePluginNames: () => pD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L8-L14` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/369.js#L8-L63) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/369.js#L8-L14)

```diff
-     var Zp = gp(42170);
-     const Tp = "bakedVertexAnimation",
-       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(4147),
+       sD = FD(42287),
+       UD = FD(55543),
+       xD = FD.n(UD);
+ 
+     function dD(DD) {
+       return xD().isImportDeclaration(DD) && xD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
+         const JD = DD.importClause;
+         if (!JD) return !0;
+         if (JD.isTypeOnly) return !1;
+         const FD = JD.namedBindings;
+         return !(FD && !xD().isNamespaceImport(FD)) || !!JD.name || FD.elements.some((DD => !DD.isTypeOnly))
+       }(DD) || xD().isExportDeclaration(DD) && DD.moduleSpecifier && xD().isStringLiteral(DD.moduleSpecifier) && function(DD) {
+         return !DD.isTypeOnly && (!DD.exportClause || !xD().isNamedExports(DD.exportClause) || 0 === DD.exportClause.elements.length || DD.exportClause.elements.some((DD => !DD.isTypeOnly)))
+       }(DD) ? DD.moduleSpecifier.text : xD().isImportEqualsDeclaration(DD) && !DD.isTypeOnly && xD().isExternalModuleReference(DD.moduleReference) && DD.moduleReference.expression && xD().isStringLiteral(DD.moduleReference.expression) ? DD.moduleReference.expression.text : xD().i … [truncated]
+     }
+ ... (40 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L17-L27` → after: `L66-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L66-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/369.js#L66-L69) · [Before (L17-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/369.js#L17-L27)

```diff
-   55244: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "bakedVertexAnimationDeclaration",
-       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+   55576: DD => {
+     function JD(DD) {
+       var JD = new Error("Cannot find module '" + DD + "'");
+       throw JD.code = "MODULE_NOT_FOUND", JD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L30-L397` → after: `L73-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L73-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/369.js#L73-L79) · [Before (L30-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/369.js#L30-L397)

```diff
-   55242: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "bonesDeclaration",
-       zp = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55288: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op
- ... (352 more removed lines; see GitHub link above)
+   55565: () => {},
+   55556: () => {},
+   55583: () => {},
+   55563: () => {},
+   55560: () => {},
+   55548: () => {},
+   55569: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L20` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L6) · [Before (L4-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L20)

```diff
-   55226: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Op
-     });
-     var Zp = gp(42170);
-     gp(55217), gp(55224);
-     const Tp = "defaultUboDeclaration",
-       zp = "layout(std140,column_major) uniform;uniform Material\n{vec4 diffuseLeftColor;vec4 diffuseRightColor;vec4 opacityParts;vec4 reflectionLeftColor;vec4 reflectionRightColor;vec4 refractionLeftColor;vec4 refractionRightColor;vec4 emissiveLeftColor;vec4 emissiveRightColor;v … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55254: (pp, op, gp) => {
-     gp.d(op, {
- ... (1 more removed lines; see GitHub link above)
+   55599: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       default: () => nD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L22-L28` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/370.js#L8-L21) · [Before (L22-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/370.js#L22-L28)

```diff
-     var Zp = gp(42170);
-     const Tp = "mainUVVaryingDeclaration",
-       zp = "#ifdef MAINUV{X}\nvarying vec2 vMainUV{X};\n#endif\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(66),
+       sD = FD(7461),
+       UD = FD(2204),
+       xD = FD(1319),
+       dD = FD.n(xD),
+       uD = FD(1862),
+       pD = FD(1447),
+       zD = FD(7440),
+       jD = FD(7455),
+       tD = FD(7458),
+       eD = FD(1349);
+ 
+     function yD(DD) {
+       return DD.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L30-L41` → after: `L23-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L23-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/370.js#L23-L27) · [Before (L30-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/370.js#L30-L41)

```diff
-   },
-   55224: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "meshUboDeclaration",
-       zp = "#ifdef WEBGL2\nuniform mat4 world;uniform float visibility;\n#else\nlayout(std140,column_major) uniform;uniform Mesh\n{mat4 world;float visibility;};\n#endif\n#define WORLD_UBO\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     zD.e.registerLanguage("javascript", jD.e), zD.e.registerLanguage("typescript", tD.e);
+ 
+     function hD(DD, JD) {
+       const FD = yD(DD).replace(/"/g, "&quot;");
+       return `<button type="button" class="DocsCopyButton ${JD}" title="${FD}" aria-label="${FD}"><svg class="DocsCopyIcon" viewBox="0 0 16 16" aria-hidden="true"><rect x="5.5" y="5.5" width="8.5" height="8.5"/><path d="M10.5 3.5V1.5H1.5v9h2"/></svg><svg class="DocsCopiedIcon" vi … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L43-L54` → after: `L29-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L29-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/370.js#L29-L46) · [Before (L43-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/370.js#L43-L54)

```diff
-   },
-   55217: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "sceneUboDeclaration",
-       zp = "layout(std140,column_major) uniform;uniform Scene {mat4 viewProjection;\n#ifdef MULTIVIEW\nmat4 viewProjectionR;\n#endif \nmat4 view;mat4 projection;vec4 vEyePosition;mat4 inverseProjection;};\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function rD(DD, JD) {
+       const FD = [],
+         kD = DD.toLowerCase(),
+         sD = JD.toLowerCase();
+       let UD = 0;
+       for (; UD < DD.length;) {
+         const xD = kD.indexOf(sD, UD);
+         if (-1 === xD) {
+           FD.push(DD.slice(UD));
+           break
+         }
+         xD > UD && FD.push(DD.slice(UD, xD)), FD.push((0, eD.jsx)("mark", {
+           className: "DocsHighlight",
+           children: DD.slice(xD, xD + JD.length)
+         }, xD)), UD = xD + JD.length
+ ... (2 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L56-L171` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/370.js#L48-L51) · [Before (L56-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/370.js#L56-L171)

```diff
-   },
-   55324: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       defaultPixelShader: () => co
-     });
-     var Zp = gp(42170);
-     const Tp = "decalFragmentDeclaration",
-       zp = "#ifdef DECAL\nuniform vec4 vDecalInfos;\n#endif\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-         name: Tp,
-         shader: zp
-       },
-       Dp = "defaultFragmentDeclaration",
-       ap = "uniform vec4 vEyePosition;uniform vec4 vDiffuseColor;uniform vec4 vSpecularColor;uniform vec3 vEmissiveColor;uniform vec3 vAmbientColor;uniform float visibility;\n#ifdef DIFFUSE\nuniform vec2 vDiffuseInfos;\n#endif\n#ifdef AMBIENT\nuniform vec2 vAmbientInfos;\n#endif\ … [truncated]
-     Zp.d.IncludesShadersStore[Dp] || (Zp.d.IncludesShadersStore[Dp] = ap);
- ... (100 more removed lines; see GitHub link above)
+     var GD = FD(1788),
+       BD = FD(1761),
+       LD = FD(38212),
+       SD = FD(38221);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L173-L222` → after: `L53-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L53-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/370.js#L53-L70) · [Before (L173-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/370.js#L173-L222)

```diff
-       name: To,
-       shader: zo
-     };
-     var Do = gp(55348),
-       ao = gp(55272),
-       Bo = gp(55356),
-       Io = gp(55361);
-     const bo = "bumpFragment",
-       jo = "vec2 uvOffset=vec2(0.0,0.0);\n#if defined(BUMP) || defined(PARALLAX) || defined(DETAIL)\n#ifdef NORMALXYSCALE\nfloat normalScale=1.0;\n#elif defined(BUMP)\nfloat normalScale=vBumpInfos.y;\n#else\nfloat normalScale=1.0;\n#endif\n#if defined(TANGENT) && defined(NORMAL)\ … [truncated]
-     Zp.d.IncludesShadersStore[bo] || (Zp.d.IncludesShadersStore[bo] = jo);
-     const qo = {
-         name: bo,
-         shader: jo
-       },
-       Co = "decalFragment",
-       io = "#ifdef DECAL\n#ifdef GAMMADECAL\ndecalColor.rgb=toLinearSpace(decalColor.rgb);\n#endif\n#ifdef DECAL_SMOOTHALPHA\ndecalColor.a*=decalColor.a;\n#endif\nsurfaceAlbedo.rgb=mix(surfaceAlbedo.rgb,decalColor.rgb,decalColor.a);\n#endif\n";
- ... (34 more removed lines; see GitHub link above)
+         clientOptions: {
+           tabStep: "docsClientOptionsTab",
+           tabText: "codeEditor:tutorialClientOptionsTab",
+           pageStep: "docsClientOptions",
+           pageText: "codeEditor:tutorialClientOptions"
+         },
+         apiReference: {
+           tabStep: "docsApiReferenceTab",
+           tabText: "codeEditor:tutorialApiReferenceTab",
+           pageStep: "docsApiReference",
+           pageText: "codeEditor:tutorialApiReference"
+         },
+         callbacks: {
+           tabStep: "docsCallbacksTab",
+           tabText: "codeEditor:tutorialCallbacksTab",
+           pageStep: "docsCallbacks",
+ ... (2 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L224-L232` → after: `L72-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L72-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/370.js#L72-L423) · [Before (L224-L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/370.js#L224-L232)

```diff
-       Xo = "defaultPixelShader",
-       mo = "#define CUSTOM_FRAGMENT_EXTENSION\n#include<__decl__defaultFragment>\n#if defined(BUMP) || !defined(NORMAL)\n#extension GL_OES_standard_derivatives : enable\n#endif\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN … [truncated]
-     Zp.d.ShadersStore[Xo] || (Zp.d.ShadersStore[Xo] = mo);
-     const Wo = [Op, Bp, Ip.b, lp.b, bp.e, jp.b, qp.b, Up, rp.e, dp.d, Sp, Ap, Jp, Mp, mp, Gp, Hp, Qp, tp, ep.d, fp.d, po, Zo, Oo, Do.d, ao.b, Bo.d, Io.c, qo, Uo, vo, Fo, so, Jo.c, Lo.b, no];
-     for (const Go of Wo) Zp.d.IncludesShadersStore[Go.name] || (Zp.d.IncludesShadersStore[Go.name] = Go.shader);
-     const co = {
-       name: Xo,
-       shader: mo
-     }
+       nD = (0, kD.memo)((function(DD) {
+         var JD, FD, xD, jD, tD, nD, qD;
+         let {
+           popOutDocs: ID,
+           hideDocs: cD,
+           tutorialEnabled: CD
+         } = DD;
+         const [ZD, VD] = (0, kD.useState)(sD.e[0].id), bD = (0, kD.useRef)(null), TD = (0, kD.useRef)(null), [iD, mD] = (0, kD.useState)(""), [KD, ED] = (0, kD.useState)(0), [YD, MD] = (0, kD.useState)(null), [ND, aD] = (0, kD.useState)(!1), [RD, HD] = (0, kD.useState)(160), oD = … [truncated]
+         (0, kD.useEffect)((() => {
+           OD && iD.length > 0 && (mD(""), lD((DD => DD + 1)))
+         }), [OD, iD]);
+         const QD = iD.length > 0,
+           XD = (0, kD.useMemo)((() => function(DD) {
+             if (!DD) return [];
+             const JD = DD.toLowerCase(),
+               FD = [];
+ ... (336 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/371.js#L4-L6)

```diff
-   55361: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op
+   55808: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       openSeasonPassRewardsCreditedPopup: () => xD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L145` → after: `L8-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L8-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/371.js#L8-L36) · [Before (L8-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/371.js#L8-L145)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragment",
-       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55348: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragmentDeclaration",
-       zp = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
- ... (122 more removed lines; see GitHub link above)
+     var kD = FD(1748),
+       sD = FD(1755),
+       UD = FD(1349);
+ 
+     function xD(DD) {
+       kD.NotificationProvider.showCustomPopup({
+         body: JD => (0, UD.jsx)(sD.g, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: JD
+           },
+           children: (0, UD.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/372.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/372.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659)

#### 1. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/372.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/372.js#L4)

```diff
-   55361: (pp, op, gp) => {
+   55819: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/372.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/372.js#L6)

```diff
-       c: () => Op
+       ensureLocalBloxdTypes: () => GD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L8-L14` → after: `L8-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L20) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/372.js#L8-L14)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragment",
-       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(7511),
+       sD = FD(55524),
+       UD = FD(55517),
+       xD = FD(42277),
+       dD = FD(42287),
+       uD = FD(42301);
+     const pD = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
+ 
+     function zD(DD) {
+       return DD.replace(/^\//, "")
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L16-L27` → after: `L22-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L22-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/372.js#L22-L24) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/372.js#L16-L27)

```diff
-   },
-   55348: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragmentDeclaration",
-       zp = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function jD(DD) {
+       return zD((0, dD.x)(DD.name, "")).replace(/\/$/, "")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L29-L40` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/372.js#L26-L28) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/372.js#L29-L40)

```diff
-   },
-   55371: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "fogFragment",
-       zp = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function tD(DD) {
+       return DD.typesVfsPath.slice(DD.typesVfsPath.lastIndexOf("/") + 1)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L42-L53` → after: `L30-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L30-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/372.js#L30-L35) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/372.js#L42-L53)

```diff
-   },
-   55356: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "fogFragmentDeclaration",
-       zp = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function eD(DD) {
+       return JSON.stringify({
+         name: DD.specifier,
+         types: tD(DD)
+       }, null, "\t") + "\n"
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L55-L66` → after: `L37-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L37-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/372.js#L37-L44) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/372.js#L55-L66)

```diff
-   },
-   55234: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "helperFunctions",
-       zp = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     async function yD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const FD = [];
+       for await (const [kD, sD] of DD.entries()) {
+         const DD = JD ? `${JD}/${kD}` : kD;
+         "directory" !== sD.kind ? FD.push(DD) : FD.push(...await yD(sD, DD))
+       }
+       return FD
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L68-L79` → after: `L46-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L46-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/372.js#L46-L67) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/372.js#L68-L79)

```diff
-   },
-   55272: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "logDepthDeclaration",
-       zp = "#ifdef LOGARITHMICDEPTH\nuniform float logarithmicDepthConstant;varying float vFragmentDepth;\n#endif\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     async function hD(DD, JD, FD) {
+       const kD = jD(JD),
+         sD = await (0, uD.j)(DD, kD);
+       if (!sD) return;
+       const UD = new Set([tD(JD), "package.json"]);
+       if (FD)
+         for (const uD of Object.keys(JD.files)) UD.add(uD);
+       const xD = await yD(sD),
+         dD = new Set;
+       for (const jD of xD) {
+         if (UD.has(jD)) continue;
+         await (0, uD.D)(DD, `${kD}/${jD}`);
+         const JD = jD.split("/");
+         for (let DD = 1; DD < JD.length; DD++) dD.add(JD.slice(0, DD).join("/"))
+       }
+       const pD = [...dD].sort(((DD, JD) => JD.split("/").length - DD.split("/").length));
+ ... (6 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L81-L92` → after: `L69-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L69-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/372.js#L69-L94) · [Before (L81-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/372.js#L81-L92)

```diff
-   },
-   55364: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "logDepthFragment",
-       zp = "#ifdef LOGARITHMICDEPTH\ngl_FragDepthEXT=log2(vFragmentDepth)*logarithmicDepthConstant*0.5;\n#endif\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function rD(DD) {
+       const JD = {
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
+       };
+       for (const kD of Object.values(xD.g)) JD[kD.specifier] = [`.${kD.typesVfsPath}`];
+       const FD = [];
+       for (const kD of DD)
+         for (const DD of Object.keys(kD.files)) FD.push(zD((0, dD.x)(kD.name, DD)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+ ... (10 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L94-L121` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/372.js#L96-L107) · [Before (L94-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/372.js#L94-L121)

```diff
-   },
-   67812: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       skyPixelShader: () => Up
-     });
-     var Zp = gp(42170),
-       Tp = gp(55348),
-       zp = gp(55272),
-       Op = gp(55356),
-       Dp = gp(55234),
-       ap = gp(55361),
-       Bp = gp(55364),
-       Ip = gp(55371);
-     const lp = "imageProcessingCompatibility",
-       bp = "#ifdef IMAGEPROCESSINGPOSTPROCESS\ngl_FragColor.rgb=pow(gl_FragColor.rgb,vec3(2.2));\n#endif\n";
-     Zp.d.IncludesShadersStore[lp] || (Zp.d.IncludesShadersStore[lp] = bp);
- ... (12 more removed lines; see GitHub link above)
+     async function GD(DD) {
+       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const FD = new Set(JD.map((DD => DD.name))),
+         tD = Object.values(xD.g).flatMap((JD => {
+           const kD = zD(JD.typesVfsPath),
+             sD = `${jD(JD)}/package.json`;
+           return [...FD.has(JD.name) ? Object.entries(JD.files).map((FD => {
+             let [kD, sD] = FD;
+             return (0, uD.I)(DD, zD((0, dD.x)(JD.name, kD)), sD)
+           })) : [], (0, uD.I)(DD, kD, JD.types), (0, uD.I)(DD, sD, eD(JD))]
+         }));
+       await Promise.all([(0, uD.I)(DD, "node_modules/@bloxd/index.d.ts", kD.default), (0, uD.I)(DD, "node_modules/@bloxd/globals.d.ts", UD.c), (0, uD.I)(DD, "node_modules/@bloxd/lib.d.ts", sD.e), (0, uD.I)(DD, "node_modules/@bloxd/package.json", pD), (0, uD.I)(DD, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/373.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/373.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35)

#### 1. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/373.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/373.js#L4)

```diff
-   55234: (pp, op, gp) => {
+   56019: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L8-L14` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/373.js#L8-L16) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/373.js#L8-L14)

```diff
-     var Zp = gp(42170);
-     const Tp = "helperFunctions",
-       zp = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(43276),
+       sD = FD(43292),
+       UD = FD(43271),
+       xD = FD(43283),
+       dD = FD(43340);
+     class uD {
+       constructor(DD, JD, FD, kD) {
+         this.name = DD, this.worldAxisForNormal = JD, this.worldAxisForFileX = FD, this.worldAxisForFileY = kD
+       }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L17-L19` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/373.js#L147-L149) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/373.js#L17-L19)

```diff
-   66075: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       rgbdDecodePixelShader: () => ap
+   56012: (DD, JD, FD) => {
+     FD.d(JD, {
+       DDSTools: () => yD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/373.js` (Changed code · before: `L21-L30` → after: `L151-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14555040ab13c86d6233c081c3532eeaae857f7442e099838e7f3d998325da35) · [After (L151-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/373.js#L151-L159) · [Before (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/373.js#L21-L30)

```diff
-     var Zp = gp(42170),
-       Tp = gp(55234);
-     const zp = "rgbdDecodePixelShader",
-       Op = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=vec4(fromRGBD(texture2D(textureSampler,vUV)),1.0);}";
-     Zp.d.ShadersStore[zp] || (Zp.d.ShadersStore[zp] = Op);
-     const Dp = [Tp.d];
-     for (const Bp of Dp) Zp.d.IncludesShadersStore[Bp.name] || (Zp.d.IncludesShadersStore[Bp.name] = Bp.shader);
-     const ap = {
-       name: zp,
-       shader: Op
+     var kD = FD(43292),
+       sD = FD(43127),
+       UD = FD(56019),
+       xD = FD(43370);
+     const dD = 131072,
+       uD = 131072;
+ 
+     function pD(DD) {
+       return DD.charCodeAt(0) + (DD.charCodeAt(1) << 8) + (DD.charCodeAt(2) << 16) + (DD.charCodeAt(3) << 24)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/374.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/374.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936)

#### 1. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/374.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/374.js#L2)

```diff
- export const ids = [374];
+ export const ids = [373, 374];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L4` → after: `L4-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/374.js#L4-L43) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/374.js#L4)

```diff
-   55234: (pp, op, gp) => {
+   56028: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       _DDSTextureLoader: () => UD
+     });
+     var kD = FD(43271),
+       sD = FD(56012);
+     class UD {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(DD, JD, FD, UD) {
+         const xD = JD.vG();
+         let dD, uD = !1,
+           pD = 1e3;
+         if (Array.isArray(DD))
+           for (let kD = 0; kD < DD.length; kD++) {
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L8-L14` → after: `L47-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L47-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/374.js#L47-L55) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/374.js#L8-L14)

```diff
-     var Zp = gp(42170);
-     const Tp = "helperFunctions",
-       zp = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(43276),
+       sD = FD(43292),
+       UD = FD(43271),
+       xD = FD(43283),
+       dD = FD(43340);
+     class uD {
+       constructor(DD, JD, FD, kD) {
+         this.name = DD, this.worldAxisForNormal = JD, this.worldAxisForFileX = FD, this.worldAxisForFileY = kD
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L17-L19` → after: `L186-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L186-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/374.js#L186-L188) · [Before (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/374.js#L17-L19)

```diff
-   66087: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       rgbdEncodePixelShader: () => ap
+   56012: (DD, JD, FD) => {
+     FD.d(JD, {
+       DDSTools: () => yD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/374.js` (Changed code · before: `L21-L30` → after: `L190-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-df600efb56ea079d6e9fb42be640c3af21c23a6fef8a7dbeab602ece78a54936) · [After (L190-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/374.js#L190-L198) · [Before (L21-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/374.js#L21-L30)

```diff
-     var Zp = gp(42170),
-       Tp = gp(55234);
-     const zp = "rgbdEncodePixelShader",
-       Op = "varying vec2 vUV;uniform sampler2D textureSampler;\n#include<helperFunctions>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoid main(void) \n{gl_FragColor=toRGBD(texture2D(textureSampler,vUV).rgb);}";
-     Zp.d.ShadersStore[zp] || (Zp.d.ShadersStore[zp] = Op);
-     const Dp = [Tp.d];
-     for (const Bp of Dp) Zp.d.IncludesShadersStore[Bp.name] || (Zp.d.IncludesShadersStore[Bp.name] = Bp.shader);
-     const ap = {
-       name: zp,
-       shader: Op
+     var kD = FD(43292),
+       sD = FD(43127),
+       UD = FD(56019),
+       xD = FD(43370);
+     const dD = 131072,
+       uD = 131072;
+ 
+     function pD(DD) {
+       return DD.charCodeAt(0) + (DD.charCodeAt(1) << 8) + (DD.charCodeAt(2) << 16) + (DD.charCodeAt(3) << 24)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/375.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/375.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L4-L6)

```diff
-   55292: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
+   56040: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       _ENVTextureLoader: () => AD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L8-L14` → after: `L8-L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L8-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L565) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L8-L14)

```diff
-     var Zp = gp(42170);
-     const Tp = "bakedVertexAnimation",
-       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(43231),
+       sD = FD(43276),
+       UD = FD(43292),
+       xD = FD(43271),
+       dD = FD(43105),
+       uD = FD(43305),
+       pD = (FD(43390), FD(43307)),
+       zD = FD(43410),
+       jD = FD(43112),
+       tD = FD(43122),
+       eD = FD(43310),
+       yD = FD(43329),
+       hD = FD(43300),
+       rD = FD(43182),
+       GD = FD(56049);
+     let BD = (() => {
+ ... (542 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L16-L27` → after: `L567-L896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L567-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L567-L896) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L16-L27)

```diff
-   },
-   55244: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "bakedVertexAnimationDeclaration",
-       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var fD = FD(43127),
+       nD = FD(45703),
+       qD = FD(43444),
+       ID = FD(43429),
+       cD = FD(43453),
+       CD = FD(43287),
+       ZD = FD(43177),
+       VD = FD(43502);
+     class bD {
+       get renderList() {
+         return this._renderList
+       }
+       set renderList(DD) {
+         this._renderList !== DD && (this._unObserveRenderList && (this._unObserveRenderList(), this._unObserveRenderList = null), DD && (this._unObserveRenderList = (0, CD.i)(DD, this._renderListHasChanged)), this._renderList = DD)
+       }
+       get disableImageProcessing() {
+ ... (314 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L29-L40` → after: `L898-L1297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L898-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L898-L1297) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L29-L40)

```diff
-   },
-   55242: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "bonesDeclaration",
-       zp = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     bD.REFRESHRATE_RENDER_ONCE = 0, bD.REFRESHRATE_RENDER_ONEVERYFRAME = 1, bD.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var TD = FD(43163);
+     class iD extends nD.g {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(DD) {
+         this._objectRenderer.renderListPredicate = DD
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(DD) {
+         this._objectRenderer.renderList = DD
+       }
+       get particleSystemList() {
+ ... (384 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L42-L53` → after: `L1299-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1299-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1299-L1317) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L42-L53)

```diff
-   },
-   55288: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "bonesVertex",
-       zp = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     iD.REFRESHRATE_RENDER_ONCE = bD.REFRESHRATE_RENDER_ONCE, iD.REFRESHRATE_RENDER_ONEVERYFRAME = bD.REFRESHRATE_RENDER_ONEVERYFRAME, iD.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = bD.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
+     Object.getOwnPropertyDescriptor(iD.prototype, "noPrePassRenderer") || Object.defineProperty(iD.prototype, "noPrePassRenderer", (0, TD.d)("RenderTargetTexture", "noPrePassRenderer"));
+     var mD = FD(43115);
+     class KD extends GD.c {
+       _gatherImports(DD, JD) {
+         DD ? (this._webGPUReady = !0, JD.push(Promise.all([FD.e(415).then((() => FD(67128)))]))) : JD.push(Promise.all([FD.e(416).then((() => FD(67133)))])), super._gatherImports(DD, JD)
+       }
+       constructor(DD) {
+         let JD = arguments.length > 2 ? arguments[2] : void 0;
+         const FD = {
+           name: DD,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || mD.d.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: KD.FragmentUrl,
+           ...JD
+ ... (3 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L55-L66` → after: `L1319-L1358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1319-L1358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1319-L1358) · [Before (L55-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L55-L66)

```diff
-   },
-   55301: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertex",
-       zp = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     KD.FragmentUrl = "pass";
+     class ED extends GD.c {
+       _gatherImports(DD, JD) {
+         DD ? (this._webGPUReady = !0, JD.push(Promise.all([FD.e(417).then((() => FD(67137)))]))) : JD.push(Promise.all([FD.e(418).then((() => FD(67146)))])), super._gatherImports(DD, JD)
+       }
+       constructor(DD) {
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: DD,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || mD.d.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: ED.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+ ... (24 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L68-L79` → after: `L1360-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1360-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1360-L1430) · [Before (L68-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L68-L79)

```diff
-   },
-   55260: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertexDeclaration",
-       zp = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     ED.FragmentUrl = "passCube";
+     (() => {
+       var DD;
+       let JD, FD = BD,
+         kD = [];
+       DD = class extends FD {
+         get face() {
+           return this._effectWrapper.face
+         }
+         set face(DD) {
+           this._effectWrapper.face = DD
+         }
+         getClassName() {
+           return "PassCubePostProcess"
+         }
+         constructor(DD, JD) {
+ ... (55 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L81-L92` → after: `L1432-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1432-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1432-L1439) · [Before (L81-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L81-L92)

```diff
-   },
-   55304: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "fogVertex",
-       zp = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function HD(DD) {
+       if (DD.version > 2) throw new Error(`Unsupported babylon environment map version "${DD.version}". Latest supported version is "2".`);
+       return 2 === DD.version ? DD : DD = {
+         ...DD,
+         version: 2,
+         imageType: ND
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L94-L105` → after: `L1441-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1441-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1441-L1454) · [Before (L94-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L94-L105)

```diff
-   },
-   55263: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "fogVertexDeclaration",
-       zp = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function oD(DD, JD) {
+       const FD = (JD = HD(JD)).specular;
+       let kD = Math.log2(JD.width);
+       if (kD = Math.round(kD) + 1, FD.mipmaps.length !== 6 * kD) throw new Error(`Unsupported specular mipmaps number "${FD.mipmaps.length}"`);
+       const sD = new Array(kD);
+       for (let UD = 0; UD < kD; UD++) {
+         sD[UD] = new Array(6);
+         for (let kD = 0; kD < 6; kD++) {
+           const xD = FD.mipmaps[6 * UD + kD];
+           sD[UD][kD] = new Uint8Array(DD.buffer, DD.byteOffset + JD.binaryDataPosition + xD.position, xD.length)
+         }
+       }
+       return sD
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L107-L118` → after: `L1456-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1456-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1456-L1665) · [Before (L107-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L107-L118)

```diff
-   },
-   55249: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "instancesDeclaration",
-       zp = "#ifdef INSTANCES\nattribute vec4 world0;attribute vec4 world1;attribute vec4 world2;attribute vec4 world3;\n#ifdef INSTANCESCOLOR\nattribute vec4 instanceColor;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform mat4 world;\n#endif\n#if defined(VELOC … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function gD(DD, JD) {
+       JD = HD(JD);
+       const FD = new Array(6),
+         kD = JD.irradiance?.irradianceTexture;
+       if (kD) {
+         if (6 !== kD.faces.length) throw new Error(`Incorrect irradiance texture faces number "${kD.faces.length}"`);
+         for (let sD = 0; sD < 6; sD++) {
+           const UD = kD.faces[sD];
+           FD[sD] = new Uint8Array(DD.buffer, DD.byteOffset + JD.binaryDataPosition + UD.position, UD.length)
+         }
+       }
+       return FD
+     }
+ 
+     function vD(DD, JD, FD) {
+ ... (194 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L121` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1668) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L121)

```diff
-   55279: (pp, op, gp) => {
+   56049: (DD, JD, FD) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L123` → after: `L1670-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1670-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1670-L1671) · [Before (L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L123)

```diff
-       b: () => Op
+       b: () => pD,
+       c: () => zD
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L125-L128` → after: `L1673-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1673-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1673-L1677) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L125-L128)

```diff
-     var Zp = gp(42170);
-     const Tp = "instancesVertex",
-       zp = "#ifdef INSTANCES\nmat4 finalWorld=mat4(world0,world1,world2,world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nmat4 finalPreviousWorld=mat4(previousWorld0,previousWorld1,\npreviousWorld2,previo … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     var kD = FD(43442),
+       sD = FD(43532),
+       UD = FD(43112),
+       xD = FD(43122),
+       dD = FD(43623);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L130-L131` → after: `L1679-L1853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1679-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1679-L1853) · [Before (L130-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L130-L131)

```diff
-       name: Tp,
-       shader: zp
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class pD {
+       constructor(DD) {
+         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD;
+         this._fullscreenViewport = new sD.c(0, 0, 1, 1);
+         const FD = JD.positions ?? uD.positions,
+           UD = JD.indices ?? uD.indices;
+         this.engine = DD, this._vertexBuffers = {
+           [kD.k.PositionKind]: new kD.k(DD, FD, kD.k.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = DD.createIndexBuffer(UD), this._indexBufferLength = UD.length, this._onContextRestoredObserver = DD.IFD.add((() => {
+           this._indexBuffer = DD.createIndexBuffer(UD);
+           for (const DD in this._vertexBuffers) {
+             this._vertexBuffers[DD]._rebuild()
+           }
+ ... (159 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L134` → after: `L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1857) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L134)

```diff
-   55310: (pp, op, gp) => {
+   56019: (DD, JD, FD) => {
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L138-L144` → after: `L1861-L1869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR1861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L1861-L1869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L1861-L1869) · [Before (L138-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L138-L144)

```diff
-     var Zp = gp(42170);
-     const Tp = "vertexColorMixing",
-       zp = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvColor=vec4(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvColor*=colorUpdated;\n#else\nvColor.rgb*=colorUpdated.rgb;\n#endif\n#endif\n#ifdef INSTANCESCOLOR\nvColor*=instanceColor;\n#endif\n#e … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(43276),
+       sD = FD(43292),
+       UD = FD(43271),
+       xD = FD(43283),
+       dD = FD(43340);
+     class uD {
+       constructor(DD, JD, FD, kD) {
+         this.name = DD, this.worldAxisForNormal = JD, this.worldAxisForFileX = FD, this.worldAxisForFileY = kD
+       }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L147` → after: `L2000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR2000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L2000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L2000) · [Before (L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L147)

```diff
-   55543: (pp, op, gp) => {
+   56054: (DD, JD, FD) => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L149` → after: `L2002-L2008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L2002-L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L2002-L2008) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L149)

```diff
-       colorVertexShader: () => rp
+       Dispose: () => BD,
+       DumpData: () => GD,
+       DumpDataAsync: () => rD,
+       DumpFramebuffer: () => hD,
+       DumpTools: () => LD,
+       EncodeImageAsync: () => yD,
+       RegisterDumpTools: () => fD
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L151-L167` → after: `L2010-L2134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR2010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L2010-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L2010-L2134) · [Before (L151-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L151-L167)

```diff
-     var Zp = gp(42170),
-       Tp = gp(55242),
-       zp = gp(55244),
-       Op = gp(55260),
-       Dp = gp(55263),
-       ap = gp(55249),
-       Bp = gp(55279),
-       Ip = gp(55288),
-       lp = gp(55292),
-       bp = gp(55301),
-       jp = gp(55304),
-       qp = gp(55310);
-     const Cp = "colorVertexShader",
-       ip = "attribute vec3 position;\n#ifdef VERTEXCOLOR\nattribute vec4 color;\n#endif\n#include<bonesDeclaration>\n#include<bakedVertexAnimationDeclaration>\n#include<clipPlaneVertexDeclaration>\n#include<fogVertexDeclaration>\n#ifdef FOG\nuniform mat4 view;\n#endif\n#include<i … [truncated]
-     Zp.d.ShadersStore[Cp] || (Zp.d.ShadersStore[Cp] = ip);
-     const Up = [Tp.b, zp.d, Op.b, Dp.e, ap.e, Bp.b, Ip.c, lp.b, bp.d, jp.b, qp.d];
- ... (1 more removed lines; see GitHub link above)
+     var kD = FD(43307),
+       sD = FD(56049),
+       UD = FD(43397),
+       xD = FD(43292),
+       dD = FD(43115),
+       uD = FD(43127),
+       pD = FD(43360),
+       zD = FD(43310);
+     let jD = null;
+     async function tD() {
+       return jD || (jD = async function() {
+         const DD = dD.d.LastCreatedEngine?.createCanvas(100, 100) ?? new OffscreenCanvas(100, 100);
+         DD instanceof OffscreenCanvas && uD.b.Warn("DumpData: OffscreenCanvas will be used for dumping data. This may result in lossy alpha values.");
+         const {
+           ThinEngine: JD
+         } = await Promise.resolve().then((() => FD(43118)));
+ ... (109 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/375.js` (Changed code · before: `L169-L170` → after: `L2136-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9aR2136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-1d6a3a251a1865ad410f4b7e1abb175d82aa0df4aa73f98f11eb08d29deadd9a) · [After (L2136-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/375.js#L2136-L2146) · [Before (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/375.js#L169-L170)

```diff
-       name: Cp,
-       shader: ip
+       DumpData: GD,
+       DumpDataAsync: rD,
+       DumpFramebuffer: hD,
+       Dispose: BD
+     };
+     let SD = !1;
+ 
+     function fD() {
+       if (SD) return;
+       SD = !0;
+       UD.g.DumpData = GD, UD.g.DumpDataAsync = rD, UD.g.DumpFramebuffer = hD
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/376.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/376.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e)

#### 1. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/376.js#L4-L6)

```diff
-   55301: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
+   56022: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       _IESTextureLoader: () => dD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L8-L14` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L11) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/376.js#L8-L14)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertex",
-       zp = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(43292);
+ 
+     function sD(DD) {
+       return DD.split(" ").filter((DD => "" !== DD)).map((DD => parseFloat(DD)))
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L16-L27` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/376.js#L13-L18) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/376.js#L16-L27)

```diff
-   },
-   55260: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertexDeclaration",
-       zp = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function UD(DD, JD, FD) {
+       for (; FD.length !== JD;) {
+         const JD = sD(DD.lines[DD.index++]);
+         FD.push(...JD)
+       }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L29-L40` → after: `L20-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L20-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/376.js#L20-L44) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/376.js#L29-L40)

```diff
-   },
-   55304: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "fogVertex",
-       zp = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function xD(DD, JD, FD) {
+       let sD = 0,
+         UD = 0,
+         xD = 0,
+         dD = 0,
+         uD = 0,
+         pD = 0;
+       for (let kD = 0; kD < DD.numberOfHorizontalAngles - 1; kD++)
+         if (FD < DD.horizontalAngles[kD + 1] || kD === DD.numberOfHorizontalAngles - 2) {
+           UD = kD, xD = DD.horizontalAngles[kD], dD = DD.horizontalAngles[kD + 1];
+           break
+         } for (let kD = 0; kD < DD.numberOfVerticalAngles - 1; kD++)
+         if (JD < DD.verticalAngles[kD + 1] || kD === DD.numberOfVerticalAngles - 2) {
+           sD = kD, uD = DD.verticalAngles[kD], pD = DD.verticalAngles[kD + 1];
+           break
+ ... (9 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/376.js` (Changed code · before: `L42-L100` → after: `L46-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7eR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-54b414cdd2ba5774f751a32479f259017a3b384ccc78febcc85605cf510b9a7e) · [After (L46-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/376.js#L46-L100) · [Before (L42-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/376.js#L42-L100)

```diff
-   },
-   55263: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "fogVertexDeclaration",
-       zp = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55272: (pp, op, gp) => {
-     gp.d(op, {
- ... (43 more removed lines; see GitHub link above)
+     class dD {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".ies not supported in Cube."
+       }
+       loadData(DD, JD, FD) {
+         const kD = function(DD) {
+           const JD = {
+               lines: new TextDecoder("utf-8").decode(DD).split("\n"),
+               index: 0
+             },
+             FD = {
+               version: JD.lines[0],
+               candelaValues: [],
+ ... (39 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/377.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/377.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/377.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/377.js#L4-L6)

```diff
-   55301: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
+   56036: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       _BasisTextureLoader: () => BD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L8-L11` → after: `L8-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L135) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/377.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertex",
-       zp = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
+     var kD, sD = FD(43397),
+       UD = FD(43127),
+       xD = FD(45703),
+       dD = FD(43105);
+ 
+     function uD() {
+       const DD = 0,
+         JD = 1,
+         FD = 2,
+         kD = 3,
+         sD = 6,
+         UD = 8,
+         xD = 9,
+         dD = 10,
+         uD = 14;
+       let pD = null;
+ ... (112 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/377.js` (Changed code · before: `L13-L100` → after: `L137-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5R137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-3f9ae62823b9f271155a32aff6f5393160e7af3904b3b2f19182a983329713a5) · [After (L137-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/377.js#L137-L284) · [Before (L13-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/377.js#L13-L100)

```diff
-       name: Tp,
-       shader: zp
-     }
-   },
-   55260: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "clipPlaneVertexDeclaration",
-       zp = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
- ... (72 more removed lines; see GitHub link above)
+       JSModuleURL: `${sD.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.js`,
+       WasmModuleURL: `${sD.g._DefaultCdnUrl}/basisTranscoder/1/basis_transcoder.wasm`
+     };
+     let zD = null,
+       jD = null,
+       tD = 0;
+     const eD = async () => (zD || (zD = new Promise(((DD, JD) => {
+       jD ? DD(jD) : sD.g.LoadFileAsync(sD.g.GetBabylonScriptURL(pD.WasmModuleURL)).then((FD => {
+         if ("function" !== typeof URL) return JD("Basis transcoder requires an environment with a URL constructor");
+         const kD = URL.createObjectURL(new Blob([`(${uD})()`], {
+           type: "application/javascript"
+         }));
+         jD = new Worker(kD), async function(DD, JD, FD) {
+           return await new Promise(((kD, UD) => {
+             const xD = JD => {
+               "init" === JD.data.action ? (DD.removeEventListener("message", xD), kD(DD)) : "error" === JD.data.action && UD(JD.data.error || "error initializing worker")
+ ... (132 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/378.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/378.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/378.js#L4-L6)

```diff
-   55361: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op
+   56056: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       _HDRTextureLoader: () => zD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L8-L14` → after: `L8-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L8-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L74) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/378.js#L8-L14)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragment",
-       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(43276);
+     class sD {
+       static ConvertPanoramaToCubemap(DD, JD, FD, kD) {
+         let sD, UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           xD = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!DD) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (DD.length != JD * FD * 3) {
+           if (DD.length != JD * FD * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           sD = 4
+         } else sD = 3;
+         return {
+           front: this.CreateCubemapTexture(kD, this.FACE_FRONT, DD, JD, FD, UD, xD, sD),
+           back: this.CreateCubemapTexture(kD, this.FACE_BACK, DD, JD, FD, UD, xD, sD),
+           left: this.CreateCubemapTexture(kD, this.FACE_LEFT, DD, JD, FD, UD, xD, sD),
+           right: this.CreateCubemapTexture(kD, this.FACE_RIGHT, DD, JD, FD, UD, xD, sD),
+           up: this.CreateCubemapTexture(kD, this.FACE_UP, DD, JD, FD, UD, xD, sD),
+ ... (51 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L16-L27` → after: `L76-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L76-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/378.js#L76-L80) · [Before (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/378.js#L16-L27)

```diff
-   },
-   55348: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragmentDeclaration",
-       zp = "#ifdef CLIPPLANE\nvarying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nvarying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nvarying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nvarying float fClipDistance4;\n#endif\n#ifdef CLIPPLANE5\nvarying float fClip … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function UD(DD, JD, FD, kD, sD, UD) {
+       sD > 0 ? (sD = function(DD, JD) {
+         return JD > 1023 ? DD * Math.pow(2, 1023) * Math.pow(2, JD - 1023) : JD < -1074 ? DD * Math.pow(2, -1074) * Math.pow(2, JD + 1074) : DD * Math.pow(2, JD)
+       }(1, sD - 136), DD[UD + 0] = JD * sD, DD[UD + 1] = FD * sD, DD[UD + 2] = kD * sD) : (DD[UD + 0] = 0, DD[UD + 1] = 0, DD[UD + 2] = 0)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L29-L40` → after: `L82-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L82-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/378.js#L82-L86) · [Before (L29-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/378.js#L29-L40)

```diff
-   },
-   55371: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "fogFragment",
-       zp = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function xD(DD, JD) {
+       let FD, kD = "";
+       for (let sD = JD; sD < DD.length - JD && (FD = String.fromCharCode(DD[sD]), "\n" != FD); sD++) kD += FD;
+       return kD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L42-L53` → after: `L88-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L88-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/378.js#L88-L109) · [Before (L42-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/378.js#L42-L53)

```diff
-   },
-   55356: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "fogFragmentDeclaration",
-       zp = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
-     Zp.d.IncludesShadersStore[Tp] || (Zp.d.IncludesShadersStore[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function dD(DD) {
+       let JD = xD(DD, 0);
+       if ("#" != JD[0] || "?" != JD[1]) throw "Bad HDR Format.";
+       let FD = !1,
+         kD = !1,
+         sD = 0;
+       do {
+         sD += JD.length + 1, JD = xD(DD, sD), "FORMAT=32-bit_rle_rgbe" == JD ? kD = !0 : 0 == JD.length && (FD = !0)
+       } while (!FD);
+       if (!kD) throw "HDR Bad header format, unsupported FORMAT";
+       sD += JD.length + 1, JD = xD(DD, sD);
+       const UD = /^-Y (.*) \+X (.*)$/g.exec(JD);
+       if (!UD || UD.length < 3) throw "HDR Bad header format, no size";
+       const dD = parseInt(UD[2]),
+         uD = parseInt(UD[1]);
+ ... (6 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/378.js` (Changed code · before: `L55-L72` → after: `L111-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8fR111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-2f1b98ed385feec48e025cdd1e557b9e2005528673431a1936c99ef370038a8f) · [After (L111-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/378.js#L111-L171) · [Before (L55-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/378.js#L55-L72)

```diff
-   },
-   55546: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
-       colorPixelShader: () => lp
-     });
-     var Zp = gp(42170),
-       Tp = gp(55348),
-       zp = gp(55356),
-       Op = gp(55361),
-       Dp = gp(55371);
-     const ap = "colorPixelShader",
-       Bp = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\n#define VERTEXCOLOR\nvarying vec4 vColor;\n#else\nuniform vec4 color;\n#endif\n#include<clipPlaneFragmentDeclaration>\n#include<fogFragmentDeclaration>\n#define CUSTOM_FRAGMENT_DEFINITIONS\nvoi … [truncated]
-     Zp.d.ShadersStore[ap] || (Zp.d.ShadersStore[ap] = Bp);
-     const Ip = [Tp.d, zp.d, Op.c, Dp.b];
-     for (const bp of Ip) Zp.d.IncludesShadersStore[bp.name] || (Zp.d.IncludesShadersStore[bp.name] = bp.shader);
-     const lp = {
- ... (2 more removed lines; see GitHub link above)
+ 
+     function uD(DD, JD) {
+       return function(DD, JD) {
+         let FD = JD.height;
+         const kD = JD.width;
+         let sD, xD, dD, uD, zD, jD, tD, eD, yD = JD.dataPosition;
+         const hD = new ArrayBuffer(4 * kD),
+           rD = new Uint8Array(hD),
+           GD = new ArrayBuffer(JD.width * JD.height * 4 * 3),
+           BD = new Float32Array(GD);
+         for (; FD > 0;) {
+           if (sD = DD[yD++], xD = DD[yD++], dD = DD[yD++], uD = DD[yD++], 2 != sD || 2 != xD || 128 & dD || JD.width < 8 || JD.width > 32767) return pD(DD, JD);
+           if ((dD << 8 | uD) != kD) throw "HDR Bad header format, wrong scan line width";
+           for (jD = 0, eD = 0; eD < 4; eD++)
+             for (tD = (eD + 1) * kD; jD < tD;)
+               if (sD = DD[yD++], xD = DD[yD++], sD > 128) {
+ ... (45 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/379.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/379.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21)

#### 1. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L4-L137` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/379.js#L4-L6) · [Before (L4-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/379.js#L4-L137)

```diff
-   55449: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "bakedVertexAnimation",
-       zp = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\nlet VATStartFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.x;let VATEndFrame: f32=vertexInputs.bakedVertexAnimationSettingsInstanced.y;let VATOffsetFrame: f32=vertexInputs.bakedVertexAnimationS … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55414: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
- ... (118 more removed lines; see GitHub link above)
+   56058: (DD, JD, FD) => {
+     FD.r(JD), FD.d(JD, {
+       _KTXTextureLoader: () => hD
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L139-L145` → after: `L8-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L8-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/379.js#L8-L47) · [Before (L139-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/379.js#L139-L145)

```diff
-     var Zp = gp(42170);
-     const Tp = "instancesDeclaration",
-       zp = "#ifdef INSTANCES\nattribute world0 : vec4<f32>;attribute world1 : vec4<f32>;attribute world2 : vec4<f32>;attribute world3 : vec4<f32>;\n#ifdef INSTANCESCOLOR\nattribute instanceColor : vec4<f32>;\n#endif\n#if defined(THIN_INSTANCES) && !defined(WORLD_UBO)\nuniform wor … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     var kD = FD(43127);
+     class sD {
+       constructor(DD, JD) {
+         if (this.data = DD, this.isInvalid = !1, !sD.IsValid(DD)) return this.isInvalid = !0, void kD.b.Error("texture missing KTX identifier");
+         const FD = Uint32Array.BYTES_PER_ELEMENT,
+           UD = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * FD),
+           xD = 67305985 === UD.getUint32(0, !0);
+         return this.glType = UD.getUint32(1 * FD, xD), this.glTypeSize = UD.getUint32(2 * FD, xD), this.glFormat = UD.getUint32(3 * FD, xD), this.glInternalFormat = UD.getUint32(4 * FD, xD), this.glBaseInternalFormat = UD.getUint32(5 * FD, xD), this.pixelWidth = UD.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(DD, JD) {
+         switch (this.loadType) {
+           case sD.COMPRESSED_2D:
+             this._upload2DCompressedLevels(DD, JD);
+           case sD.TEX_2D:
+           case sD.COMPRESSED_3D:
+           case sD.TEX_3D:
+ ... (24 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L147-L158` → after: `L49-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L49-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/379.js#L49-L78) · [Before (L147-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/379.js#L147-L158)

```diff
-   },
-   55438: (pp, op, gp) => {
-     gp.d(op, {
-       c: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "instancesVertex",
-       zp = "#ifdef INSTANCES\nvar finalWorld=mat4x4<f32>(vertexInputs.world0,vertexInputs.world1,vertexInputs.world2,vertexInputs.world3);\n#if defined(PREPASS_VELOCITY) || defined(VELOCITY) || defined(PREPASS_VELOCITY_LINEAR) || defined(VELOCITY_LINEAR)\nvar finalPreviousWorld=m … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     sD.HEADER_LEN = 64, sD.COMPRESSED_2D = 0, sD.COMPRESSED_3D = 1, sD.TEX_2D = 2, sD.TEX_3D = 3;
+     class UD {
+       constructor(DD) {
+         this._pendingActions = new Array, this._workerInfos = DD.map((DD => ({
+           workerPromise: Promise.resolve(DD),
+           idle: !0
+         })))
+       }
+       dispose() {
+         for (const DD of this._workerInfos) DD.workerPromise.then((DD => {
+           DD.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(DD) {
+         this._executeOnIdleWorker(DD) || this._pendingActions.push(DD)
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L160-L184` → after: `L80-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L80-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/379.js#L80-L106) · [Before (L160-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/379.js#L160-L184)

```diff
-   },
-   55436: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "logDepthDeclaration",
-       zp = "#ifdef LOGARITHMICDEPTH\nuniform logarithmicDepthConstant: f32;varying vFragmentDepth: f32;\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55466: (pp, op, gp) => {
-     gp.d(op, {
- ... (9 more removed lines; see GitHub link above)
+     class xD extends UD {
+       constructor(DD, JD) {
+         let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xD.DefaultOptions;
+         super([]), this._maxWorkers = DD, this._createWorkerAsync = JD, this._options = FD
+       }
+       push(DD) {
+         if (!this._executeOnIdleWorker(DD))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const JD = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(JD), this._execute(JD, DD)
+           } else this._pendingActions.push(DD)
+       }
+       _execute(DD, JD) {
+ ... (11 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L186-L197` → after: `L108-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L108-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/379.js#L108-L115) · [Before (L186-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/379.js#L186-L197)

```diff
-   },
-   55419: (pp, op, gp) => {
-     gp.d(op, {
-       e: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "mainUVVaryingDeclaration",
-       zp = "#ifdef MAINUV{X}\nvarying vMainUV{X}: vec2f;\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+     xD.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     };
+     var dD, uD, pD, zD = FD(43397);
+ 
+     function jD(DD, JD) {
+       const FD = JD?.jsDecoderModule || KTX2DECODER;
+       DD && (DD.wasmBaseUrl && (FD.Transcoder.WasmBaseUrl = DD.wasmBaseUrl), DD.wasmUASTCToASTC && (FD.LiteTranscoder_UASTC_ASTC.WasmModuleURL = DD.wasmUASTCToASTC), DD.wasmUASTCToBC7 && (FD.LiteTranscoder_UASTC_BC7.WasmModuleURL = DD.wasmUASTCToBC7), DD.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L199-L210` → after: `L117-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L117-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/379.js#L117-L302) · [Before (L199-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/379.js#L199-L210)

```diff
-   },
-   55389: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "meshUboDeclaration",
-       zp = "struct Mesh {world : mat4x4<f32>,\nvisibility : f32,};var<uniform> mesh : Mesh;\n#define WORLD_UBO\n";
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function tD(DD) {
+       let JD;
+       "undefined" === typeof DD && "undefined" !== typeof KTX2DECODER && (DD = KTX2DECODER), onmessage = FD => {
+         if (FD.data) switch (FD.data.action) {
+           case "init": {
+             const kD = FD.data.urls;
+             kD && (kD.jsDecoderModule && "undefined" === typeof DD && (importScripts(kD.jsDecoderModule), DD = KTX2DECODER), jD(kD)), FD.data.wasmBinaries && jD(void 0, {
+               ...FD.data.wasmBinaries,
+               jsDecoderModule: DD
+             }), JD = new DD.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
+           }
+           case "setDefaultDecoderOptions":
+ ... (170 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L212-L223` → after: `L304-L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L304-L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/379.js#L304-L350) · [Before (L212-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/379.js#L212-L223)

```diff
-   },
-   55386: (pp, op, gp) => {
-     gp.d(op, {
-       d: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "sceneUboDeclaration",
-       zp = "struct Scene {viewProjection : mat4x4<f32>,\n#ifdef MULTIVIEW\nviewProjectionR : mat4x4<f32>,\n#endif \nview : mat4x4<f32>,\nprojection : mat4x4<f32>,\nvEyePosition : vec4<f32>,\ninverseProjection : mat4x4<f32>,};\n#define SCENE_UBO\nvar<uniform> scene : Scene;\n";
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
+ 
+     function yD(DD) {
+       switch (DD) {
+         case 35916:
+           return 33776;
+         case 35918:
+           return 33778;
+         case 35919:
+           return 33779;
+         case 37493:
+           return 37492;
+         case 37497:
+           return 37496;
+         case 37495:
+           return 37494;
+         case 37840:
+ ... (31 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L225-L377` → after: `L352-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L352-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/379.js#L352-L420) · [Before (L225-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/379.js#L225-L377)

```diff
-   },
-   55463: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "vertexColorMixing",
-       zp = "#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && defined(INSTANCES)\nvertexOutputs.vColor=vec4f(1.0);\n#ifdef VERTEXCOLOR\n#ifdef VERTEXALPHA\nvertexOutputs.vColor*=colorUpdated;\n#else\nvertexOutputs.vColor=vec4f(vertexOutputs.vColor.rgb*colorUpdated.rgb,vertex … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55378: (pp, op, gp) => {
-     gp.r(op), gp.d(op, {
- ... (137 more removed lines; see GitHub link above)
+     eD.URLConfig = {
+       jsDecoderModule: "https://cdn.babylonjs.com/babylon.ktx2Decoder.js",
+       wasmUASTCToASTC: null,
+       wasmUASTCToBC7: null,
+       wasmUASTCToRGBA_UNORM: null,
+       wasmUASTCToRGBA_SRGB: null,
+       wasmUASTCToR8_UNORM: null,
+       wasmUASTCToRG8_UNORM: null,
+       jsMSCTranscoder: null,
+       wasmMSCTranscoder: null,
+       wasmZSTDDecoder: null
+     }, eD.DefaultNumWorkers = eD.GetDefaultNumWorkers(), eD.DefaultDecoderOptions = new class {
+       constructor() {
+         this._isDirty = !0, this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = !0, this._ktx2DecoderOptions = {}
+       }
+       get isDirty() {
+ ... (53 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/379.js` (Changed code · before: `L379-L388` → after: `L422-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-00a95abb0c319b668596fb730079b62b238227b3b1f0764e7570dc36f1fe5c21) · [After (L422-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/379.js#L422-L451) · [Before (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/379.js#L379-L388)

```diff
-     var So = gp(55463),
-       Ro = gp(55466);
-     const Fo = "defaultVertexShader",
-       Ao = "#include<defaultUboDeclaration>\n#define CUSTOM_VERTEX_BEGIN\n#ifndef USE_VERTEX_PULLING\nattribute position: vec3f;\n#ifdef NORMAL\nattribute normal: vec3f;\n#endif\n#ifdef TANGENT\nattribute tangent: vec4f;\n#endif\n#ifdef UV1\nattribute uv: vec2f;\n#endif\n#include … [truncated]
-     Zp.d.ShadersStoreWGSL[Fo] || (Zp.d.ShadersStoreWGSL[Fo] = Ao);
-     const yo = [Tp.d, zp.b, Op.e, Bp, Ip.d, lp.b, bp.d, jp.b, ip, Up.e, Vp, Rp, Fp.e, Ap.c, Jp, Mp, mp, Gp, wp.d, Yp, Ep, ep, Np, po.c, oo.d, go.c, zo, ao, bo, Co, io.e, Uo.b, vo, So.b, Ro.c];
-     for (const Jo of yo) Zp.d.IncludesShadersStoreWGSL[Jo.name] || (Zp.d.IncludesShadersStoreWGSL[Jo.name] = Jo.shader);
-     const so = {
-       name: Fo,
-       shader: Ao
+     class hD {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData(DD, JD, FD, kD) {
+         if (Array.isArray(DD)) return;
+         JD._invertVScale = !JD.invertY;
+         const UD = JD.vG(),
+           xD = new sD(DD, 6),
+           dD = yD(xD.glInternalFormat);
+         null !== dD ? (JD.format = dD, JD._useSRGBBuffer = UD._getUseSRGBBuffer(!0, !JD.generateMipMaps), JD._gammaSpace = !0) : JD.format = xD.glInternalFormat;
+         const uD = xD.numberOfMipmapLevels > 1 && JD.generateMipMaps;
+         UD._unpackFlipY(!0), xD.uploadLevels(JD, JD.generateMipMaps), JD.width = xD.pixelWidth, JD.height = xD.pixelHeight, UD._setCubeMapTextureParams(JD, uD, xD.numberOfMipmapLevels - 1), JD.isReady = !0, JD.onLoadedObservable.notifyObservers(JD), JD.onLoadedObservable.clear(), … [truncated]
+       }
+       loadData(DD, JD, FD, UD) {
+         if (sD.IsValid(DD)) {
+ ... (14 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/380.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/380.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L4-L214` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/380.js#L4) · [Before (L4-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/380.js#L4-L214)

```diff
-   55507: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragment",
-       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55503: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
- ... (195 more removed lines; see GitHub link above)
+   56065: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L216-L238` → after: `L6-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L6-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/380.js#L6-L99) · [Before (L216-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/380.js#L216-L238)

```diff
-       defaultPixelShaderWGSL: () => Mo
-     });
-     var Zp = gp(42170),
-       Tp = gp(55386),
-       zp = gp(55389),
-       Op = gp(55398),
-       Dp = gp(55477),
-       ap = gp(55486);
-     const Bp = "oitDeclaration",
-       Ip = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\n#define MAX_DEPTH 99999.0\nvar oitDepthSamplerSampler: sampler;var oitDepthSampler: texture_2d<f32>;var oitFrontColorSamplerSampler: sampler;var oitFrontColorSampler: texture_2d<f32>;\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[Bp] || (Zp.d.IncludesShadersStoreWGSL[Bp] = Ip);
-     const lp = {
-       name: Bp,
-       shader: Ip
-     };
-     var bp = gp(55419),
- ... (7 more removed lines; see GitHub link above)
+       _TGATextureLoader: () => dD
+     });
+     var kD = FD(43127);
+ 
+     function sD(DD) {
+       let JD = 0;
+       return {
+         id_length: DD[JD++],
+         colormap_type: DD[JD++],
+         image_type: DD[JD++],
+         colormap_index: DD[JD++] | DD[JD++] << 8,
+         colormap_length: DD[JD++] | DD[JD++] << 8,
+         colormap_size: DD[JD++],
+         origin: [DD[JD++] | DD[JD++] << 8, DD[JD++] | DD[JD++] << 8],
+         width: DD[JD++] | DD[JD++] << 8,
+         height: DD[JD++] | DD[JD++] << 8,
+ ... (78 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L240-L259` → after: `L101-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L101-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/380.js#L101-L115) · [Before (L240-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/380.js#L240-L259)

```diff
-       Up = "ltcHelperFunctions",
-       rp = "fn LTCUv(N: vec3f,V: vec3f,roughness: f32)->vec2f {var LUTSIZE: f32=64.0;var LUTSCALE: f32=( LUTSIZE-1.0 )/LUTSIZE;var LUTBIAS:f32=0.5/LUTSIZE;var dotNV:f32=saturate( dot( N,V ) );var uv:vec2f=vec2f( roughness,sqrt( 1.0-dotNV ) );uv=uv*LUTSCALE+LUTBIAS;return uv;}\nfn … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Up] || (Zp.d.IncludesShadersStoreWGSL[Up] = rp);
-     const dp = {
-         name: Up,
-         shader: rp
-       },
-       Vp = "clusteredLightingFunctions",
-       vp = "struct ClusteredLight {vLightData: vec4f,\nvLightDiffuse: vec4f,\nvLightSpecular: vec4f,\nvLightDirection: vec4f,\nvLightFalloff: vec4f,}\nfn getClusteredLight(lightDataTexture: texture_2d<f32>,index: u32)->ClusteredLight {return ClusteredLight(\ntextureLoad(lightData … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Vp] || (Zp.d.IncludesShadersStoreWGSL[Vp] = vp);
-     const Sp = {
-         name: Vp,
-         shader: vp
-       },
-       Rp = "clusteredLightingCompute",
-       Fp = "#if defined(CLUSTLIGHT{X}) && defined(CLUSTLIGHT_BATCH) && CLUSTLIGHT_BATCH>0\nfn computeClusteredLighting{X}(\nlightDataTexture: texture_2d<f32>,\nviewDirectionW: vec3f,\nvNormal: vec3f,\nlightData: vec4f,\nsliceRange: vec2u,\nglossiness: f32\n)->lightingInfo {var re … [truncated]
- ... (4 more removed lines; see GitHub link above)
+       _getImageData16bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
+         const pD = FD,
+           zD = DD.width,
+           jD = DD.height;
+         let tD, eD, yD, hD = 0;
+         const rD = new Uint8Array(zD * jD * 4);
+         for (yD = kD; yD !== UD; yD += sD)
+           for (eD = xD; eD !== uD; eD += dD, hD += 2) {
+             tD = pD[hD + 0] + (pD[hD + 1] << 8);
+             const DD = 255 * ((31744 & tD) >> 10) / 31 | 0,
+               JD = 255 * ((992 & tD) >> 5) / 31 | 0,
+               FD = 255 * (31 & tD) / 31 | 0;
+             rD[4 * (eD + zD * yD) + 0] = DD, rD[4 * (eD + zD * yD) + 1] = JD, rD[4 * (eD + zD * yD) + 2] = FD, rD[4 * (eD + zD * yD) + 3] = 32768 & tD ? 0 : 255
+           }
+         return rD
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L261-L266` → after: `L117-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L117-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/380.js#L117-L125) · [Before (L261-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/380.js#L261-L266)

```diff
-       yp = "lightsFragmentFunctions",
-       sp = "struct lightingInfo\n{diffuse: vec3f,\n#ifdef SPECULARTERM\nspecular: vec3f,\n#endif\n#ifdef NDOTL\nndl: f32,\n#endif\n};fn computeLighting(viewDirectionW: vec3f,vNormal: vec3f,lightData: vec4f,diffuseColor: vec3f,specularColor: vec3f,range: f32,glossiness: f32)->ligh … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[yp] || (Zp.d.IncludesShadersStoreWGSL[yp] = sp);
-     const Jp = {
-         name: yp,
-         shader: sp
+       _getImageData24bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
+         const pD = FD,
+           zD = DD.width,
+           jD = DD.height;
+         let tD, eD, yD = 0;
+         const hD = new Uint8Array(zD * jD * 4);
+         for (eD = kD; eD !== UD; eD += sD)
+           for (tD = xD; tD !== uD; tD += dD, yD += 3) hD[4 * (tD + zD * eD) + 3] = 255, hD[4 * (tD + zD * eD) + 2] = pD[yD + 0], hD[4 * (tD + zD * eD) + 1] = pD[yD + 1], hD[4 * (tD + zD * eD) + 0] = pD[yD + 2];
+         return hD
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L268-L273` → after: `L127-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L127-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/380.js#L127-L135) · [Before (L268-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/380.js#L268-L273)

```diff
-       Lp = "shadowsFragmentFunctions",
-       kp = "#ifdef SHADOWS\n#ifndef SHADOWFLOAT\nfn unpack(color: vec4f)->f32\n{const bit_shift: vec4f= vec4f(1.0/(255.0*255.0*255.0),1.0/(255.0*255.0),1.0/255.0,1.0);return dot(color,bit_shift);}\n#endif\nfn computeFallOff(value: f32,clipSpace: vec2f,frustumEdgeFalloff: f32)->f3 … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Lp] || (Zp.d.IncludesShadersStoreWGSL[Lp] = kp);
-     const Mp = {
-         name: Lp,
-         shader: kp
+       _getImageData32bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
+         const pD = FD,
+           zD = DD.width,
+           jD = DD.height;
+         let tD, eD, yD = 0;
+         const hD = new Uint8Array(zD * jD * 4);
+         for (eD = kD; eD !== UD; eD += sD)
+           for (tD = xD; tD !== uD; tD += dD, yD += 4) hD[4 * (tD + zD * eD) + 2] = pD[yD + 0], hD[4 * (tD + zD * eD) + 1] = pD[yD + 1], hD[4 * (tD + zD * eD) + 0] = pD[yD + 2], hD[4 * (tD + zD * eD) + 3] = pD[yD + 3];
+         return hD
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L275-L287` → after: `L137-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L137-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/380.js#L137-L145) · [Before (L275-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/380.js#L275-L287)

```diff
-       np = "samplerFragmentDeclaration",
-       Xp = "#ifdef _DEFINENAME_\n#if _DEFINENAME_DIRECTUV==1\n#define v_VARYINGNAME_UV vMainUV1\n#elif _DEFINENAME_DIRECTUV==2\n#define v_VARYINGNAME_UV vMainUV2\n#elif _DEFINENAME_DIRECTUV==3\n#define v_VARYINGNAME_UV vMainUV3\n#elif _DEFINENAME_DIRECTUV==4\n#define v_VARYINGNAM … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[np] || (Zp.d.IncludesShadersStoreWGSL[np] = Xp);
-     const mp = {
-         name: np,
-         shader: Xp
-       },
-       Wp = "fresnelFunction",
-       cp = "#ifdef FRESNEL\nfn computeFresnelTerm(viewDirection: vec3f,worldNormal: vec3f,bias: f32,power: f32)->f32\n{let fresnelTerm: f32=pow(bias+abs(dot(viewDirection,worldNormal)),power);return clamp(fresnelTerm,0.,1.);}\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[Wp] || (Zp.d.IncludesShadersStoreWGSL[Wp] = cp);
-     const Gp = {
-         name: Wp,
-         shader: cp
+       _getImageDataGrey8bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
+         const pD = FD,
+           zD = DD.width,
+           jD = DD.height;
+         let tD, eD, yD, hD = 0;
+         const rD = new Uint8Array(zD * jD * 4);
+         for (yD = kD; yD !== UD; yD += sD)
+           for (eD = xD; eD !== uD; eD += dD, hD++) tD = pD[hD], rD[4 * (eD + zD * yD) + 0] = tD, rD[4 * (eD + zD * yD) + 1] = tD, rD[4 * (eD + zD * yD) + 2] = tD, rD[4 * (eD + zD * yD) + 3] = 255;
+         return rD
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L289-L356` → after: `L147-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L147-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/380.js#L147-L156) · [Before (L289-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/380.js#L289-L356)

```diff
-       wp = "reflectionFunction",
-       Pp = "fn computeFixedEquirectangularCoords(worldPos: vec4f,worldNormal: vec3f,direction: vec3f)->vec3f\n{var lon: f32=atan2(direction.z,direction.x);var lat: f32=acos(direction.y);var sphereCoords: vec2f= vec2f(lon,lat)*RECIPROCAL_PI2*2.0;var s: f32=sphereCoords.x*0.5+0.5;v … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[wp] || (Zp.d.IncludesShadersStoreWGSL[wp] = Pp);
-     const Hp = {
-       name: wp,
-       shader: Pp
-     };
-     var Yp = gp(55492),
-       xp = gp(55494);
-     const Qp = "textureRepetitionFunctions",
-       Ep = "#if TEXTURE_REPETITION_MODE>0\nfn _texRepHash4(p: vec2f)->vec4f {return fract(sin(vec4f(\n1.0+dot(p,vec2f(37.0,17.0)),\n2.0+dot(p,vec2f(11.0,47.0)),\n3.0+dot(p,vec2f(41.0,29.0)),\n4.0+dot(p,vec2f(23.0,31.0))\n))*103.0);}\n#endif\n#if TEXTURE_REPETITION_MODE==1\nfn _te … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Qp] || (Zp.d.IncludesShadersStoreWGSL[Qp] = Ep);
-     const hp = {
-         name: Qp,
-         shader: Ep
-       },
- ... (52 more removed lines; see GitHub link above)
+       _getImageDataGrey16bits: function(DD, JD, FD, kD, sD, UD, xD, dD, uD) {
+         const pD = FD,
+           zD = DD.width,
+           jD = DD.height;
+         let tD, eD, yD = 0;
+         const hD = new Uint8Array(zD * jD * 4);
+         for (eD = kD; eD !== UD; eD += sD)
+           for (tD = xD; tD !== uD; tD += dD, yD += 2) hD[4 * (tD + zD * eD) + 0] = pD[yD + 0], hD[4 * (tD + zD * eD) + 1] = pD[yD + 0], hD[4 * (tD + zD * eD) + 2] = pD[yD + 0], hD[4 * (tD + zD * eD) + 3] = pD[yD + 1];
+         return hD
+       }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/380.js` (Changed code · before: `L358-L375` → after: `L158-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfdR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-406cc99b434f0a6f3f06f55308716cfba17a6e75bd3d7ab27b35e68be5c9ecfd) · [After (L158-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/380.js#L158-L171) · [Before (L358-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/380.js#L358-L375)

```diff
-     var So = gp(55509),
-       Ro = gp(55512),
-       Fo = gp(55520);
-     const Ao = "oitFragment",
-       yo = "#ifdef ORDER_INDEPENDENT_TRANSPARENCY\nvar fragDepth: f32=fragmentInputs.position.z; \n#ifdef ORDER_INDEPENDENT_TRANSPARENCY_16BITS\nvar halfFloat: u32=pack2x16float( vec2f(fragDepth));var full: vec2f=unpack2x16float(halfFloat);fragDepth=full.x;\n#endif\nvar fragCoord … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Ao] || (Zp.d.IncludesShadersStoreWGSL[Ao] = yo);
-     const so = {
-         name: Ao,
-         shader: yo
-       },
-       Jo = "defaultPixelShader",
-       Lo = "#include<defaultUboDeclaration>\n#include<prePassDeclaration>[SCENE_MRT_COUNT]\n#include<oitDeclaration>\n#define CUSTOM_FRAGMENT_BEGIN\nvarying vPositionW: vec3f;\n#ifdef NORMAL\nvarying vNormalW: vec3f;\n#endif\n#if defined(VERTEXCOLOR) || defined(INSTANCESCOLOR) && … [truncated]
-     Zp.d.ShadersStoreWGSL[Jo] || (Zp.d.ShadersStoreWGSL[Jo] = Lo);
-     const ko = [Tp.d, zp.b, Op.e, Dp.d, ap.c, lp, bp.e, jp.d, ip, dp, Sp, Ap, Jp, Mp, mp, Gp, Hp, Yp.e, xp.c, hp, fp, po, oo.b, go.d, Zo.c, To.b, Do, Io, qo, Uo, vo, So.d, Ro.b, Fo.e, so];
-     for (const no of ko) Zp.d.IncludesShadersStoreWGSL[no.name] || (Zp.d.IncludesShadersStoreWGSL[no.name] = no.shader);
-     const Mo = {
- ... (2 more removed lines; see GitHub link above)
+     class dD {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".env not supported in Cube."
+       }
+       loadData(DD, JD, FD) {
+         const kD = new Uint8Array(DD.buffer, DD.byteOffset, DD.byteLength),
+           xD = sD(kD);
+         FD(xD.width, xD.height, JD.generateMipMaps, !1, (() => {
+           UD(JD, kD)
+         }))
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/381.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/381.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L4-L161` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/381.js#L4) · [Before (L4-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/381.js#L4-L161)

```diff
-   55507: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
-     });
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragment",
-       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
-     const Op = {
-       name: Tp,
-       shader: zp
-     }
-   },
-   55503: (pp, op, gp) => {
-     gp.d(op, {
-       b: () => Op
- ... (142 more removed lines; see GitHub link above)
+   56067: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L163` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/381.js#L6-L7) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/381.js#L163)

```diff
-       particlesPixelShaderWGSL: () => Sp
+       ReadExrDataAsync: () => jJ,
+       _ExrTextureLoader: () => zJ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/381.js` (Changed code · before: `L165-L192` → after: `L9-L771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-14ef9612e9c40e3e27d13b145586a765ddbe5aadd87367d5e01a5a8cc846c1a1) · [After (L9-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/381.js#L9-L771) · [Before (L165-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/381.js#L165-L192)

```diff
-     var Zp = gp(42170),
-       Tp = gp(55477),
-       zp = gp(55486),
-       Op = gp(55503),
-       Dp = gp(55492),
-       ap = gp(55436),
-       Bp = gp(55401),
-       Ip = gp(55494),
-       lp = gp(55505),
-       bp = gp(55507),
-       jp = gp(55509),
-       qp = gp(55512),
-       Cp = gp(55520);
-     const ip = "geometryRenderingFragment",
-       Up = "#ifdef PREPASS\n#if SCENE_MRT_COUNT>0\nlet geometryCoverage=select(0.0,1.0,geometryColor.a>0.4);var fragData: array<vec4f,SCENE_MRT_COUNT>;\n#ifdef PREPASS_COLOR\nfragData[PREPASS_COLOR_INDEX]=geometryColor;\n#endif\n#ifdef PREPASS_POSITION\nfragData[PREPASS_POSITION_ … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[ip] || (Zp.d.IncludesShadersStoreWGSL[ip] = Up);
- ... (12 more removed lines; see GitHub link above)
+     var kD = FD(43127),
+       sD = FD(43292),
+       UD = FD(43370);
+     const xD = 4,
+       dD = 4,
+       uD = 1,
+       pD = 2,
+       zD = 8,
+       jD = 65536,
+       tD = jD >> 3,
+       eD = 14,
+       yD = 65537,
+       hD = 1 << eD,
+       rD = hD - 1,
+       GD = 59,
+       BD = 63,
+ ... (747 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/382.js` (wzxp2c.0107583b → f5x29.8b65fa83)

- **File**: `bundles/preprod.bloxd.io/chunks/js/382.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L4)

```diff
-   55507: (pp, op, gp) => {
+   56161: (DD, JD, FD) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L6` → after: `L6-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L6-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L6-L19) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L6)

```diff
-       b: () => Op
+       c: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "bakedVertexAnimation",
+       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56112: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L8-L11` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L21-L24) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L8-L11)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragment",
-       zp = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fragmentInputs.fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse  … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "bakedVertexAnimationDeclaration",
+       UD = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L17` → after: `L30-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L30-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L30-L43) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L17)

```diff
-   55503: (pp, op, gp) => {
+   56104: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "bonesDeclaration",
+       UD = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56153: (DD, JD, FD) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L21-L24` → after: `L47-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L47-L50) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L21-L24)

```diff
-     var Zp = gp(42170);
-     const Tp = "clipPlaneFragmentDeclaration",
-       zp = "#ifdef CLIPPLANE\nvarying fClipDistance: f32;\n#endif\n#ifdef CLIPPLANE2\nvarying fClipDistance2: f32;\n#endif\n#ifdef CLIPPLANE3\nvarying fClipDistance3: f32;\n#endif\n#ifdef CLIPPLANE4\nvarying fClipDistance4: f32;\n#endif\n#ifdef CLIPPLANE5\nvarying fClipDistance5: … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "bonesVertex",
+       UD = "#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#if NUM_BONE_INFLUENCERS>0\nmat4 influence;\n#ifdef BONETEXTURE\ninfluence=readMatrixFromRawSampler(boneSampler,matricesIndices[0])*matricesWeights[0];\n#if NUM_BONE_INFLUENCERS>1\ninfluence+=readMatrixFromRawSampler(boneSampler … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L30` → after: `L56-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L56-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L56-L69) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L30)

```diff
-   55512: (pp, op, gp) => {
+   56170: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "clipPlaneVertex",
+       UD = "#ifdef CLIPPLANE\nfClipDistance=dot(worldPos,vClipPlane);\n#endif\n#ifdef CLIPPLANE2\nfClipDistance2=dot(worldPos,vClipPlane2);\n#endif\n#ifdef CLIPPLANE3\nfClipDistance3=dot(worldPos,vClipPlane3);\n#endif\n#ifdef CLIPPLANE4\nfClipDistance4=dot(worldPos,vClipPlane4);\ … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56126: (DD, JD, FD) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L34-L37` → after: `L73-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L73-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L73-L90) · [Before (L34-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L34-L37)

```diff
-     var Zp = gp(42170);
-     const Tp = "fogFragment",
-       zp = "#ifdef FOG\nvar fog: f32=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor= vec4f(mix(uniforms.vFogColor,color.rgb,fog),color.a);\n#endif\n";
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "clipPlaneVertexDeclaration",
+       UD = "#ifdef CLIPPLANE\nuniform vec4 vClipPlane;varying float fClipDistance;\n#endif\n#ifdef CLIPPLANE2\nuniform vec4 vClipPlane2;varying float fClipDistance2;\n#endif\n#ifdef CLIPPLANE3\nuniform vec4 vClipPlane3;varying float fClipDistance3;\n#endif\n#ifdef CLIPPLANE4\nuni … [truncated]
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56095: (DD, JD, FD) => {
+     FD.d(JD, {
+       c: () => xD
+     });
+     var kD = FD(43135);
+     FD(56083), FD(56091);
+     const sD = "defaultUboDeclaration",
+ ... (2 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L43` → after: `L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L96) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L43)

```diff
-   55505: (pp, op, gp) => {
+   56175: (DD, JD, FD) => {
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L47-L50` → after: `L100-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L100-L103) · [Before (L47-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L47-L50)

```diff
-     var Zp = gp(42170);
-     const Tp = "fogFragmentDeclaration",
-       zp = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\nconst E=2.71828;uniform vFogInfos: vec4f;uniform vFogColor: vec3f;varying vFogDistance: vec3f;fn CalcFogFactor()->f32\n{var fogCoeff: f32=1.0;var fogStart: … [truncated]
-     Zp.d.IncludesShadersStoreWGSL[Tp] || (Zp.d.IncludesShadersStoreWGSL[Tp] = zp);
+     var kD = FD(43135);
+     const sD = "fogVertex",
+       UD = "#ifdef FOG\nvFogDistance=(view*worldPos).xyz;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L56` → after: `L109-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L109-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L109-L122) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L56)

```diff
-   55401: (pp, op, gp) => {
+   56131: (DD, JD, FD) => {
+     FD.d(JD, {
+       e: () => xD
+     });
+     var kD = FD(43135);
+     const sD = "fogVertexDeclaration",
+       UD = "#ifdef FOG\nvarying vec3 vFogDistance;\n#endif\n";
+     kD.b.IncludesShadersStore[sD] || (kD.b.IncludesShadersStore[sD] = UD);
+     const xD = {
+       name: sD,
+       shader: UD
+     }
+   },
+   56101: (DD, JD, FD) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/382.js` (Changed code · before: `L60` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471bR126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f924e8ff04b2e18bce7517fd6f9411c805b97fb0...build/preprod.bloxd.io/f5x29.8b65fa83#diff-03dc779cf0a8525d3a641d01a1ad601e306184a6b3b1b0f816004e0a4e10471b) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/f5x29.8b65fa83/bundles/preprod.bloxd.io/chunks/js/382.js#L126) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f924e8ff04b2e18bce7517fd6f9411c805b97fb0/bundles/preprod.bloxd.io/chunks/js/382.js#L60)

```diff
-     var Zp = gp(42170);
+     var kD = FD(43135);
```
