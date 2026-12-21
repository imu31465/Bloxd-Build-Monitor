# Changed — Bundle Modifications Report (Part 019 / 077)

- **Updated at**: `2026-12-22T00:54 JST`
- **Part**: `19 / 77` (**268** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 018](part-018.md) · [Part 020 →](part-020.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/352.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/352.js` (103 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1)

#### 100. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1094-L1095` → after: `L2120-L2122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R2120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L2120-L2122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L2120-L2122) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1094-L1095)

```diff
-     function AP(ee) {
-       return ee.wx(pP)
+     function tm(EE, mE, XE) {
+       for (let uE = EE.length - 1; uE >= mE; uE--) EE[uE + 1] = EE[uE];
+       EE[mE] = XE
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1098-L1104` → after: `L2125-L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R2125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L2125-L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L2125-L2129) · [Before (L1098-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1098-L1104)

```diff
-     function nP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           name: ee.str(),
-           VN: Ae(ee)
-         }
-       }(ee)
+     function EX(EE, mE) {
+       let XE = -1,
+         uE = 1e9;
+       for (let OE = 0; OE < mE.length; OE++)(mE[OE] - uE || EE[OE].endSide - EE[XE].endSide) < 0 && (XE = OE, uE = mE[OE]);
+       return XE
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1107-L1113` → after: `L2132-L2136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R2132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L2132-L2136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L2132-L2136) · [Before (L1107-L1113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1107-L1113)

```diff
-     function UP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           terrain: nP(ee),
-           FN: vP(ee)
-         }
-       }(ee)
+     function mX(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EE.length,
+         uE = 0;
+       for (let OE = 0; OE < XE && OE < EE.length;) 9 == EE.charCodeAt(OE) ? (uE += mE - uE % mE, OE++) : (uE++, OE = jE(EE, OE));
+       return uE
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/352.js` (Changed code · before: `L1116-L1122` → after: `L2139-L2145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1R2139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-c9c3e72fcc082f624a66ec69a1d82545114639148be750706c79491e998679c1) · [After (L2139-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/352.js#L2139-L2145) · [Before (L1116-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/352.js#L1116-L1122)

```diff
-     function wP(ee) {
-       return 0 === ee.index(2) ? null : function(ee) {
-         return {
-           layers: AP(ee),
-           HN: UP(ee)
-         }
-       }(ee)
+     function XX(EE, mE, XE, uE) {
+       for (let OE = 0, pE = 0;;) {
+         if (pE >= mE) return OE;
+         if (OE == EE.length) break;
+         pE += 9 == EE.charCodeAt(OE) ? XE - pE % XE : 1, OE = jE(EE, OE)
+       }
+       return !0 === uE ? -1 : EE.length
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/353.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/353.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575)

#### 1. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/353.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/353.js#L4)

```diff
-   44e3: (ee, Pe, Ne) => {
+   54067: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/353.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/353.js#L6-L7)

```diff
-       b: () => Ye,
-       e: () => ye
+       c: () => uE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L9-L20` → after: `L8-L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/353.js#L8-L6410) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/353.js#L9-L20)

```diff
-     var Me = Ne(3070),
-       qe = Ne(767);
- 
-     function ye(ee, Pe) {
-       return null !== ee.gameSource && (0, Me.n)(Pe, ee.gameSource)
-     }
- 
-     function Ye(ee, Pe) {
-       if (null === ee.gameSource || "" === ee.gameSource || null === Pe) return !0;
-       const Ne = (0, qe.h)(Pe) ? (0, qe.w)(Pe) : null;
-       return null !== Ne && ye(ee, Ne)
-     }
+     const uE = String.raw`interface Map<K, V> {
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
+ ... (6387 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L22` → after: `L6412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R6412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/353.js#L6412) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/353.js#L22)

```diff
-   43951: (ee, Pe, Ne) => {
+   54063: (EE, mE, XE) => {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L26-L455` → after: `L6416-L6697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R6416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L6416-L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/353.js#L6416-L6697) · [Before (L26-L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/353.js#L26-L455)

```diff
-     var Me = Ne(746),
-       qe = Ne(43960),
-       ye = Ne(41562);
-     async function Ye(ee) {
-       const Pe = await (0, qe.g)({
-         Helmet: Ne(43962),
-         Chestplate: Ne(43965),
-         Gauntlets: Ne(43970),
-         Leggings: Ne(43974),
-         Boots: Ne(43978)
-       } [Me.b[ee]]);
-       try {
-         return (0, ye.t)(Pe)
-       } finally {
-         Pe.close()
-       }
- ... (414 more removed lines; see GitHub link above)
+     const uE = String.raw`import type {
+ 	GameApi,
+ 	Console,
+ 	EntityId,
+ 	Pos,
+ 	LifeformId,
+ 	PlayerId,
+ 	PlayerDbId,
+ 	LifeformBodyPart,
+ 	PlayerAttemptDamageOtherPlayerOpts,
+ 	HittingSoundOverride,
+ 	DamageCause,
+ 	ItemName,
+ 	EnchantmentAttributes,
+ 	EnchantmentPerk,
+ 	EnchantmentTier,
+ ... (266 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/353.js` (Changed code · before: `L457-L615` → after: `L6699-L7448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575R6699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-37b4a1da42a704f61b28d17267468a3bae22b347a811a62345a1bf2abcbd8575) · [After (L6699-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/353.js#L6699-L7448) · [Before (L457-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/353.js#L457-L615)

```diff
-     function Ye(ee, Pe) {
-       return {
-         ...ee,
-         armourAtlasUrl: () => {
-           var Ne, Me;
-           return null !== (Ne = null === (Me = Pe()) || void 0 === Me ? void 0 : Me.armourAtlasUrl()) && void 0 !== Ne ? Ne : ee.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: Ne => le(Pe(), (ee => ee.LIFEFORM_ATLAS_PATHS[Ne]), (() => ee.lifeformAtlasUrl(Ne))),
-         groupAtlasUrl: Ne => le(Pe(), (ee => ee.GROUP_ATLAS_PATHS[Ne]), (() => ee.groupAtlasUrl(Ne))),
-         particleItemUrl: Me => se(Pe(), (async () => {
-           const ee = await Ne.e(54).then((() => Ne(56090))).catch((() => null));
-           return (null === ee || void 0 === ee ? void 0 : ee.particleItemSprite(Me)) || null
-         }), (() => ee.particleItemUrl(Me))),
-         blockImageUrl: Ne => se(Pe(), (async () => {
-           var ee, Pe;
-           return null !== (ee = null === (Pe = await te()) || void 0 === Pe ? void 0 : Pe.blockImageName(Ne)) && void 0 !== ee ? ee : null
- ... (143 more removed lines; see GitHub link above)
+ declare global {
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	const lobbyOwnerId: string | null
+ 	const console: Console
+ 	/** Game API */
+ 	const api: GameApi
+ 
+ 	/**
+ 	 * Called every tick, 20 times per second
+ ... (734 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/354.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/354.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L4` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/354.js#L4-L13) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/354.js#L4)

```diff
-   43888: (ee, Pe, Ne) => {
+   54076: (EE, mE, XE) => {
+     function uE() {
+       return uE = Object.assign ? Object.assign.bind() : function(EE) {
+         for (var mE = 1; mE < arguments.length; mE++) {
+           var XE = arguments[mE];
+           for (var uE in XE)({}).hasOwnProperty.call(XE, uE) && (EE[uE] = XE[uE])
+         }
+         return EE
+       }, uE.apply(null, arguments)
+     }
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L6-L11` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/354.js#L15-L16) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/354.js#L6-L11)

```diff
-       b: () => Se,
-       d: () => Re,
-       g: () => de,
-       j: () => Fe,
-       k: () => Ve,
-       n: () => Ze
+       c: () => cE,
+       g: () => UE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L13-L30` → after: `L18-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L18-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/354.js#L18-L218) · [Before (L13-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/354.js#L13-L30)

```diff
-     var Me = Ne(900),
-       qe = Ne(23),
-       ye = Ne(29),
-       Ye = Ne(5919),
-       te = Ne(1668),
-       le = Ne(38817),
-       se = Ne(979),
-       Qe = Ne(99),
-       xe = Ne(898);
- 
-     function Re() {
-       var ee;
-       const Pe = (0, Ye.K)(),
-         Ne = function(ee, Pe) {
-           return {
-             sampleCount: ee.antiAliasing ? 4 : 1,
- ... (2 more removed lines; see GitHub link above)
+     var OE = !1;
+     try {
+       OE = "undefined" !== typeof localStorage
+     } catch (ME) {}
+     var pE = "undefined" !== typeof process,
+       lE = OE && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || pE && {
+         NODE_ENV: "production",
+         PUBLIC_URL: "",
+         WDS_SOCKET_HOST: void 0,
+         WDS_SOCKET_PATH: void 0,
+         WDS_SOCKET_PORT: void 0,
+         FAST_REFRESH: !0,
+         REACT_APP_DEV_URLS: "false"
+       }.DEBUG ? console.log : function(EE) {
+         return ""
+       };
+ ... (185 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/354.js` (Changed code · before: `L32-L291` → after: `L220-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7dR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-7e77cc027eab08062c6c432427f485d388ff6aa1b77074cf6a6a4071c6609e7d) · [After (L220-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/354.js#L220-L229) · [Before (L32-L291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/354.js#L32-L291)

```diff
-         }(qe.d.get("clientEscMenuOptions"), Pe);
-       return Ne.sampleCount > 1 && (0, le.c)() && (Ne.sampleCount = 1), Ne.n = null !== (ee = (0, le.o)()) && void 0 !== ee ? ee : Ne.n, Me.h.includes((0, Qe.getSoftwareRenderer)()) && (Ne.sampleCount = 1, Ne.n = Math.max(Ne.n, (0, Ye.B)(xe.r.pixelScale, Pe))), Ne
-     }
-     let Le = null,
-       me = null;
-     const he = new Set;
-     let ue = null;
- 
-     function He() {
-       for (const ee of he) ee()
-     }
- 
-     function Xe() {
-       if (null === Le) {
-         const ee = document.createElement("div");
-         ee.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", ee.setAttribute("aria-hidden", "true"), document.body.append(ee), me = ee, Le = new Ye.e(ee, He)
- ... (244 more removed lines; see GitHub link above)
+         }),
+         updateFile: function(mE) {
+           var XE = OE.has(mE.fileName);
+           return EE.writeFile(mE.fileName, mE.text), OE.set(mE.fileName, mE), XE
+         },
+         deleteFile: function(mE) {
+           var XE = OE.has(mE.fileName);
+           return OE.delete(mE.fileName), EE.deleteFile(mE.fileName), XE
+         }
+       }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/355.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/355.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee)

#### 1. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L4-L49` → after: `L4-L111620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L4-L111620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L111620) · [Before (L4-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/355.js#L4-L49)

```diff
-   43930: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => qe,
-       h: () => ye
-     });
-     let Me = Number.NEGATIVE_INFINITY;
- 
-     function qe() {
-       Me = performance.now()
-     }
- 
-     function ye(ee, Pe) {
-       return Pe - Me <= ee
-     }
-   },
-   43897: (ee, Pe, Ne) => {
- ... (30 more removed lines; see GitHub link above)
+   54087: (EE, mE, XE) => {
+     var uE = "/index.js",
+       OE = {};
+     (EE => {
+       var mE = Object.defineProperty,
+         OE = (Object.getOwnPropertyDescriptor, Object.getOwnPropertyNames, Object.prototype.hasOwnProperty, (EE, XE) => {
+           for (var uE in XE) mE(EE, uE, {
+             get: XE[uE],
+             enumerable: !0
+           })
+         }),
+         pE = {};
+       OE(pE, {
+         ANONYMOUS: () => r3,
+         AccessFlags: () => Dp,
+         AssertionLevel: () => TX,
+ ... (111601 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/355.js` (Changed code · before: `L51-L113` → after: `L111622-L125585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182eeR111622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-9358aa504bdbdb4bc114c7558d531e5f09c4fb99598c5431394a68cdd40182ee) · [After (L111622-L125585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/355.js#L111622-L125585) · [Before (L51-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/355.js#L51-L113)

```diff
-       } finally {
-         Ye = !1
-       }
-     }
- 
-     function se(ee, Pe) {
-       if (Ye) return !1;
-       switch (ee) {
-         case Me.M.MouseDown:
-         case Me.M.MouseUp:
-         case Me.M.TouchStart:
-         case Me.M.TouchEnd:
-         case Me.M.TouchCancel:
-         case Me.M.TouchButton:
-           return !0;
-         case Me.M.KeyDown:
- ... (47 more removed lines; see GitHub link above)
+       }
+ 
+       function qAE(EE, mE, XE, uE) {
+         us(EE) || DAE(EE.pos, mE, XE, uE)
+       }
+ 
+       function CAE(EE, mE, XE) {
+         return cAE(Lq(EE, mE), XE)
+       }
+ 
+       function IAE(EE, mE, XE, uE) {
+         let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         return cAE(Lq(!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5] ? EE.getFullStart() : EE.getStart(uE), mE.getEnd()), "code", U_(XE, uE), OE)
+       }
+ 
+       function cAE(EE, mE) {
+ ... (13948 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/356.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/356.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L4)

```diff
-   44052: (ee, Pe, Ne) => {
+   54382: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L6-L8)

```diff
-       e: () => Re,
-       f: () => le,
-       g: () => Qe
+       collectImportedWorldCodePluginNames: () => qE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L10-L72` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L8-L11) · [Before (L10-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L10-L72)

```diff
-     var Me = Ne(2645),
-       qe = Ne(1665),
-       ye = Ne(43694),
-       Ye = Ne(43698),
-       te = Ne(43713);
-     const le = new class {
-       constructor() {
-         this.members = new Map
-       }
-       apply(ee) {
-         const Pe = {
-           added: [],
-           removed: [],
-           settingChanges: []
-         };
-         for (const Me of ee.ge) {
- ... (47 more removed lines; see GitHub link above)
+     var uE = XE(4243),
+       OE = XE(42124),
+       pE = XE(54087),
+       lE = XE.n(pE);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L75` → after: `L14-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L14-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L14-L22) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L75)

```diff
-       return se[ee]
+       return lE().isImportDeclaration(EE) && lE().isStringLiteral(EE.moduleSpecifier) && function(EE) {
+         const mE = EE.importClause;
+         if (!mE) return !0;
+         if (mE.isTypeOnly) return !1;
+         const XE = mE.namedBindings;
+         return !(XE && !lE().isNamespaceImport(XE)) || !!mE.name || XE.elements.some((EE => !EE.isTypeOnly))
+       }(EE) || lE().isExportDeclaration(EE) && EE.moduleSpecifier && lE().isStringLiteral(EE.moduleSpecifier) && function(EE) {
+         return !EE.isTypeOnly && (!EE.exportClause || !lE().isNamedExports(EE.exportClause) || 0 === EE.exportClause.elements.length || EE.exportClause.elements.some((EE => !EE.isTypeOnly)))
+       }(EE) ? EE.moduleSpecifier.text : lE().isImportEqualsDeclaration(EE) && !EE.isTypeOnly && lE().isExternalModuleReference(EE.moduleReference) && EE.moduleReference.expression && lE().isStringLiteral(EE.moduleReference.expression) ? EE.moduleReference.expression.text : lE().i … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L79-L80` → after: `L25-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L25-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L25-L37) · [Before (L79-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L79-L80)

```diff
-     function Re(ee) {
-       return xe.add(ee)
+     function DE(EE, mE, XE) {
+       if (!mE.startsWith("./") && !mE.startsWith("../")) return;
+       const OE = ((EE.includes("/") ? EE.slice(0, EE.lastIndexOf("/") + 1) : "") + mE).split("/"),
+         pE = [];
+       for (const uE of OE)
+         if ("" !== uE && "." !== uE)
+           if (".." !== uE) pE.push(uE);
+           else {
+             if (0 === pE.length) return;
+             pE.pop()
+           } const lE = pE.join("/");
+       for (const UE of [lE, `${lE}.ts`, `${lE}.js`])
+         if (UE in XE && !(0, uE.o)(UE)) return UE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L84-L99` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L41-L44) · [Before (L84-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L84-L99)

```diff
-       xe.callEach(ee, "a roster listener")
-     }(0, te.o)(ye.bb, (ee => {
-       const Pe = (0, Ye.g)(ye.bb, ee);
-       if (void 0 === Pe) return;
-       const Ne = Pe.ge.some((ee => {
-           let {
-             Ge: Pe,
-             Be: Ne
-           } = ee;
-           return null !== Ne && le.has(Pe) && le.getName(Pe) !== Ne
-         })),
-         {
-           added: qe,
-           removed: te,
-           settingChanges: se
-         } = le.apply(Pe),
+       const mE = new Set,
+         XE = (0, OE.c)(EE);
+       if (!XE) return [];
+       const uE = [XE],
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L101-L132` → after: `L46-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L46-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L46-L61) · [Before (L101-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L101-L132)

```diff
-       for (const Me of se)
-         for (const ee in Me.settings) Qe.add(ee);
-       const xe = Ne || qe.length > 0 || te.length > 0;
-       (xe || Qe.has("hideNameSeed")) && function() {
-         const ee = new Map;
-         for (const Pe of le.ids()) {
-           const Ne = le.getName(Pe),
-             Me = le.getSetting(Pe, "hideNameSeed");
-           void 0 !== Ne && void 0 !== Me && null !== Me && ee.set(Ne, Me)
-         }
-         Me.d.replaceAll(ee)
-       }(), Le({
-         kind: "roster",
-         members: xe,
-         settings: Qe
-       })
- ... (16 more removed lines; see GitHub link above)
+       for (; uE.length > 0;) {
+         const XE = uE.pop();
+         if (!XE || pE.has(XE)) continue;
+         pE.add(XE);
+         const qE = lE().createSourceFile(XE, EE[XE], lE().ScriptTarget.Latest, !1),
+           CE = qE => {
+             const IE = UE(qE),
+               cE = IE ? (0, OE.r)(IE) : null;
+             if (cE) mE.add(cE);
+             else if (IE) {
+               const mE = DE(XE, IE, EE);
+               mE && !pE.has(mE) && uE.push(mE)
+             }
+             lE().forEachChild(qE, CE)
+           };
+         CE(qE)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L134-L144` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L63-L64) · [Before (L134-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L134-L144)

```diff
-     })), (0, te.h)((() => {
-       le.clear(), se = {}, Me.d.clear(), Le({
-         kind: "reset",
-         resume: !1
-       })
-     })), (0, te.k)((() => {
-       le.clear(), Le({
-         kind: "reset",
-         resume: !0
-       })
-     }))
+       return [...mE].sort()
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L146-L157` → after: `L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L66) · [Before (L146-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L146-L157)

```diff
-   56054: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       packetTapSource: () => Re
-     });
-     var Me = Ne(2676),
-       qe = Ne(43666),
-       ye = Ne(7832),
-       Ye = Ne(44052),
-       te = Ne(41496),
-       le = Ne(23),
-       se = (Ne(1818), Ne(41968), Ne(7847));
- 
+   54129: EE => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L159-L191` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L68-L69) · [Before (L159-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L159-L191)

```diff
-       const Pe = ee.host(),
-         Ne = [],
-         Me = [NaN, NaN, NaN];
-       let ye = Number.MAX_SAFE_INTEGER,
-         Ye = !1;
-       if (null !== Pe && void 0 !== Pe && Pe.isCoreRunning)
-         if (Pe.api.readPosition(Pe.api.localId, Me)) {
-           Ye = Pe.chunks.isLoaded(Me[0], Me[1], Me[2]);
-           const ee = Pe.api.apiView;
-           ye = Math.max(Math.abs(qe.u.localVel(ee, 0, 0)), Math.abs(qe.u.localVel(ee, 0, 1)), Math.abs(qe.u.localVel(ee, 0, 2))), Ye || Ne.push("the player's chunk isn't stored")
-         } else Ne.push("the local player hasn't spawned");
-       else Ne.push("no game session");
-       const te = ee.header();
-       let Qe = !0;
-       if (ee.rendererBound()) {
-         var xe, Re;
- ... (17 more removed lines; see GitHub link above)
+       var mE = new Error("Cannot find module '" + EE + "'");
+       throw mE.code = "MODULE_NOT_FOUND", mE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/356.js` (Changed code · before: `L193-L276` → after: `L71-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-385a18ab31836ded987ac648af62fa83f124b8e1b0ba8228582cb59cfb8f8eb7) · [After (L71-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/356.js#L71-L79) · [Before (L193-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/356.js#L193-L276)

```diff
-     const xe = [
-       [0, 0, 0],
-       [1, 0, 0],
-       [-1, 0, 0],
-       [0, 1, 0],
-       [0, -1, 0],
-       [0, 0, 1],
-       [0, 0, -1]
-     ];
- 
-     function Re(ee) {
-       const Pe = () => {
-           const ee = (0, te.i)();
-           return null !== ee && void 0 !== ee && ee.isCoreRunning ? ee : null
-         },
-         Ne = [0, 0, 0];
- ... (68 more removed lines; see GitHub link above)
+     mE.keys = () => [], mE.resolve = mE, mE.id = 54129, EE.exports = mE
+   },
+   54118: () => {},
+   54103: () => {},
+   54136: () => {},
+   54114: () => {},
+   54107: () => {},
+   54094: () => {},
+   54123: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/357.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/357.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca)

#### 1. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/357.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/357.js#L4)

```diff
-   44098: (ee, Pe, Ne) => {
+   54160: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/357.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/357.js#L6-L9)

```diff
-       iconPackKib: () => Re,
-       loadIconPack: () => le,
-       packedBlockTexture: () => Qe,
-       packedItemSprite: () => xe
+       default: () => hE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L11-L15` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/357.js#L8-L19) · [Before (L11-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/357.js#L11-L15)

```diff
-     let Me = null,
-       qe = null,
-       ye = null;
-     const Ye = new Map,
-       te = new Set;
+     var uE = XE(86),
+       OE = XE(7771),
+       pE = XE(2306),
+       lE = XE(1392),
+       UE = XE.n(lE),
+       DE = XE(1991),
+       qE = XE(1530),
+       CE = XE(7741),
+       IE = XE(7804),
+       cE = XE(7755),
+       LE = XE(7763),
+       ME = XE(1412);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L17-L43` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/357.js#L21-L22) · [Before (L17-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/357.js#L17-L43)

```diff
-     function le() {
-       const ee = "static/media/iconpack.d2e34e1b24e7103e.bin";
-       return ye ??= (async () => {
-         const Pe = await fetch(`${Ne.p}${ee}`, {
-           priority: "low"
-         });
-         if (!Pe.ok) throw new Error(`HTTP ${Pe.status}`);
-         const ye = await Pe.blob(),
-           Ye = new DataView(await ye.slice(0, 4).arrayBuffer()).getUint32(0, !0),
-           te = JSON.parse(await ye.slice(4, 4 + Ye).text());
-         let le = 4 + Ye;
-         const se = ee => {
-             const Pe = new Map;
-             for (const [Ne, Me] of ee) Pe.set(Ne, {
-               start: le,
-               end: le + Me
- ... (11 more removed lines; see GitHub link above)
+     function eE(EE) {
+       return EE.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L46-L55` → after: `L25-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L25-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/357.js#L25-L53) · [Before (L46-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/357.js#L46-L55)

```diff
-     function se(ee, Pe, Ne) {
-       if (null === Ne) return null;
-       const ye = `${ee}/${Pe}`;
-       if (null === Me || null === qe) return te.add(ye), Ne;
-       const le = Ye.get(ye);
-       if (void 0 !== le) return le;
-       const se = qe[ee].get(Pe);
-       if (void 0 === se || te.has(ye)) return Ne;
-       const Qe = URL.createObjectURL(Me.slice(se.start, se.end, "image/png"));
-       return Ye.set(ye, Qe), Qe
+     function AE(EE) {
+       const mE = [];
+       for (const pE of EE.split("\n")) {
+         const EE = pE.match(/^([ \t]*)([*-]|\d+\.)[ \t]+(.+)$/);
+         EE && mE.push({
+           indent: EE[1].replace(/\t/g, "  ").length,
+           marker: EE[2],
+           content: EE[3]
+         })
+       }
+       let XE = "";
+       const uE = [],
+         OE = "-" !== mE[0].marker ? "ol" : "ul";
+       for (const {
+           indent: pE,
+           content: lE
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L59` → after: `L57-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L57-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/357.js#L57-L72) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/357.js#L59)

```diff
-       return se("blocks", ee, Pe)
+       const XE = [],
+         uE = EE.toLowerCase(),
+         OE = mE.toLowerCase();
+       let pE = 0;
+       for (; pE < EE.length;) {
+         const lE = uE.indexOf(OE, pE);
+         if (-1 === lE) {
+           XE.push(EE.slice(pE));
+           break
+         }
+         lE > pE && XE.push(EE.slice(pE, lE)), XE.push((0, ME.jsx)("mark", {
+           className: "DocsHighlight",
+           children: EE.slice(lE, lE + mE.length)
+         }, lE)), pE = lE + mE.length
+       }
+       return XE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/357.js` (Changed code · before: `L61-L68` → after: `L74-L426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219ecaR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-e2f7ae1bb39c85453aca90e83900a594c5e3cd1a7dd2c6838a3c873305219eca) · [After (L74-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/357.js#L74-L426) · [Before (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/357.js#L61-L68)

```diff
- 
-     function xe(ee, Pe) {
-       return se("items", ee, Pe)
-     }
- 
-     function Re() {
-       return null === Me ? 0 : Math.round(Me.size / 1024)
-     }
+     var JE = XE(1897),
+       TE = XE(1865),
+       yE = XE(38560),
+       bE = XE(38564);
+     const HE = {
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
+ ... (337 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/358.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/358.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872)

#### 1. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/358.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/358.js#L4)

```diff
-   44201: (ee, Pe, Ne) => {
+   54367: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/358.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/358.js#L6)

```diff
-       default: () => Me
+       handleLobbyPromoMessage: () => CE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/358.js` (Changed code · before: `L8-L63` → after: `L8-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-fbe78b251fa28f7d3857d2d0ccf47f10ab8932b3f01a8e36a621dc5e9a2f2872) · [After (L8-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/358.js#L8-L41) · [Before (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/358.js#L8-L63)

```diff
-     const Me = {
-       welcome: Ne.p + "static/media/welcome.be414805a7c783d387a7.svg",
-       games_10: Ne.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
-       games_25: Ne.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
-       games_100: Ne.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
-       games_1000: Ne.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
-       play_hour: Ne.p + "static/media/play_hour.e5c21282e59766955a85.svg",
-       play_3_hours: Ne.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
-       play_10_hours: Ne.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
-       first_win: Ne.p + "static/media/first_win.61235402b633372c130b.svg",
-       wins_25: Ne.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
-       wins_250: Ne.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
-       try_again: Ne.p + "static/media/try_again.cc21320de2af593b8f51.svg",
-       losses_100: Ne.p + "static/media/losses_100.f8513593a160579d325e.svg",
-       losses_1000: Ne.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
-       blocks_placed_100: Ne.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
- ... (40 more removed lines; see GitHub link above)
+     var uE = XE(1021),
+       OE = XE(42093),
+       pE = XE(2630),
+       lE = XE(1778);
+     const UE = 6e5;
+ 
+     function DE(EE) {
+       null !== (0, OE.k)(EE) && (0, lE.v)(uE.y, {
+         maxAgeMs: UE
+       }).catch((() => null)).then((EE => {
+         null !== EE && pE.gameBridge.send("setLobbyPromoShown", EE)
+       }))
+     }
+     let qE = !1;
+ 
+     function CE(EE, mE) {
+ ... (18 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/359.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/359.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122)

#### 1. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/359.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/359.js#L4)

```diff
-   44515: (ee, Pe, Ne) => {
+   54369: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L6-L9` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/359.js#L6) · [Before (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/359.js#L6-L9)

```diff
-       AchievementsMenuBody: () => ze,
-       AchievementsTabLabel: () => Ve,
-       AchievementsTabShown: () => je,
-       default: () => Se
+       openSeasonPassRewardsCreditedPopup: () => lE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L11-L28` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/359.js#L8-L10) · [Before (L11-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/359.js#L11-L28)

```diff
-     Ne(41603);
-     var Me = Ne(64),
-       qe = Ne(449),
-       ye = Ne(1381),
-       Ye = Ne(1535),
-       te = Ne(1993),
-       le = Ne(44136),
-       se = Ne(44133),
-       Qe = Ne(44519),
-       xe = Ne(44527),
-       Re = Ne(44554),
-       Le = Ne(44531),
-       me = Ne(44556),
-       he = Ne(41622),
-       ue = Ne(44570),
-       He = Ne(38675),
- ... (2 more removed lines; see GitHub link above)
+     var uE = XE(1850),
+       OE = XE(1859),
+       pE = XE(1412);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/359.js` (Changed code · before: `L31-L52` → after: `L13-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-542b27d74bbb980cdcacae2bd66a0aa3ee32f57682d342cfd467d2780e781122) · [After (L13-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/359.js#L13-L35) · [Before (L31-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/359.js#L31-L52)

```diff
-       var Pe, Ne;
-       let {
-         nameClassName: Me
-       } = ee;
-       const {
-         t: qe,
-         selectedLanguage: ye
-       } = (0, Ye.D)(), {
-         claimable: te
-       } = (0, se.c)(), le = (0, se.g)(), Qe = (0, he.h)(le ? null : me.f), xe = (0, me.h)("loaded" === Qe.status ? Qe.response : null, null), Re = le ? te.length : null !== (Pe = null === (Ne = xe.snapshot) || void 0 === Ne ? void 0 : Ne.claimable.length) && void 0 !== Pe ? Pe :  … [truncated]
-       return (0, Xe.jsxs)(Xe.Fragment, {
-         children: [(0, Xe.jsx)("span", {
-           className: Me,
-           children: qe("achievements:tab")
-         }), Re > 0 && (0, Xe.jsx)("span", {
-           className: "AchievementsTabCount",
- ... (6 more removed lines; see GitHub link above)
+       uE.NotificationProvider.showCustomPopup({
+         body: mE => (0, pE.jsx)(OE.k, {
+           className: "SeasonPassRewardsCreditedPopup",
+           title: "seasonPass:rewardsCreditedTitle",
+           subtitle: "seasonPass:rewardsCreditedText",
+           confirm: {
+             text: "general:ok",
+             onClick: mE
+           },
+           children: (0, pE.jsx)("ul", {
+             className: "SeasonPassRewardsCreditedList",
+             children: EE.map((EE => {
+               let {
+                 name: mE,
+                 amount: XE
+               } = EE;
+ ... (7 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/360.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/360.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L4)

```diff
-   44519: (ee, Pe, Ne) => {
+   54387: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L6)

```diff
-       b: () => pP
+       ensureLocalBloxdTypes: () => PE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L8-L732` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L8-L17) · [Before (L8-L732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L8-L732)

```diff
-     var Me = Ne(64),
-       qe = Ne(80),
-       ye = Ne(1373),
-       Ye = Ne.n(ye),
-       te = Ne(4456),
-       le = Ne(41616),
-       se = Ne(1535),
-       Qe = Ne(4525),
-       xe = Ne(38682),
-       Re = Ne(7086),
-       Le = Ne(44522),
-       me = Ne(44186),
-       he = Ne(1974),
-       ue = Ne(1847),
-       He = Ne(1874),
-       Xe = Ne(44527),
- ... (709 more removed lines; see GitHub link above)
+     var uE = XE(7807),
+       OE = XE(54067),
+       pE = XE(54063),
+       lE = XE(42113),
+       UE = XE(42124),
+       DE = XE(42130);
+     const qE = JSON.stringify({
+       name: "@bloxd",
+       types: "index.d.ts"
+     }, null, "\t") + "\n";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L735-L743` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L20) · [Before (L735-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L735-L743)

```diff
-       return uP(mP, "dragging" === ee.phase ? {
-         type: "cancel"
-       } : "pending" === ee.phase ? {
-         type: "release"
-       } : hP)
-     }
- 
-     function XP(ee, Pe, Ne) {
-       return Math.hypot(Pe - ee.startX, Ne - ee.startY) > lP
+       return EE.replace(/^\//, "")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L747-L755` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L24) · [Before (L747-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L747-L755)

```diff
-       return String(ee)
-     }
-     var VP = Ne(12887);
-     const FP = 600,
-       SP = 150;
- 
-     function ZP(ee, Pe) {
-       var Ne, Me, qe;
-       return "off" === (qe = null === (Ne = document.elementFromPoint(ee, Pe)) || void 0 === Ne || null === (Me = Ne.closest(`[${LP}]`)) || void 0 === Me ? void 0 : Me.getAttribute(LP)) || "row" === qe ? qe : null !== qe && void 0 !== qe && /^\d+$/.test(qe) ? Number(qe) : null
+       return CE((0, UE.t)(EE.name, "")).replace(/\/$/, "")
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L759-L1171` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L28) · [Before (L759-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L759-L1171)

```diff
-       const Pe = new AbortController;
-       window.addEventListener("click", (Ne => {
-         Ne.target instanceof Node && ee.contains(Ne.target) && (Ne.preventDefault(), Ne.stopPropagation()), Pe.abort()
-       }), {
-         capture: !0,
-         signal: Pe.signal
-       }), setTimeout((() => {
-         Pe.abort()
-       }), FP)
-     }
- 
-     function KP(ee, Pe, Ne, Me, qe, ye, Ye) {
-       let te, le = mP,
-         se = 0,
-         Qe = 0,
-         xe = null,
- ... (397 more removed lines; see GitHub link above)
+       return EE.typesVfsPath.slice(EE.typesVfsPath.lastIndexOf("/") + 1)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L1175-L1438` → after: `L32-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L32-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L32-L35) · [Before (L1175-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L1175-L1438)

```diff
-       let {
-         snapshot: Pe,
-         context: Ne,
-         openOnKey: ye = null,
-         tabsInMenuBar: he
-       } = ee;
-       const {
-         t: ue
-       } = (0, se.D)(), [He, Xe] = (0, Me.useState)(null), de = (0, Me.useRef)(null), Ve = (0, Me.useRef)(null), Fe = (0, Me.useRef)(null), Se = (0, Me.useRef)(null), Ze = (0, Me.useRef)(null), je = (0, Me.useRef)(null), Ke = (0, Ue.r)(Pe.shown.sets), ze = (0, Me.useMemo)((() => ( … [truncated]
-         const [Ne, qe] = (0, Me.useState)(null), ye = Pe && !1 !== Ne, {
-           cabinet: Ye,
-           column: te,
-           showcase: le,
-           shelves: se
-         } = ee;
-         (0, Me.useLayoutEffect)((() => {
- ... (248 more removed lines; see GitHub link above)
+       return JSON.stringify({
+         name: EE.specifier,
+         types: cE(EE)
+       }, null, "\t") + "\n"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L1729-L1749` → after: `L38-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L38-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L38-L42) · [Before (L1729-L1749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L1729-L1749)

```diff
-       const Pe = await ye.userContextManager.getCurrentUserContext(),
-         Ne = [];
-       try {
-         for (let ye = 0; ye < ee.length; ye += Me) {
-           const te = {
-               achKeys: ee.slice(ye, ye + Me)
-             },
-             le = await qe.c.makeSocialApiRequest("/social/claim-achievements", Pe, te, {
-               retries: 0
-             });
-           if (Ne.push(...le.achClaimed), le.achPass) {
-             const {
-               achPassSeasonId: ee,
-               achPassXp: Ne,
-               achPassGainedXp: Me
-             } = le.achPass;
- ... (5 more removed lines; see GitHub link above)
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "";
+       const XE = [];
+       for await (const [uE, OE] of EE.entries()) {
+         const EE = mE ? `${mE}/${uE}` : uE;
+         "directory" !== OE.kind ? XE.push(EE) : XE.push(...await ME(OE, EE))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L1753-L1793` → after: `L46-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L46-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L46-L59) · [Before (L1753-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L1753-L1793)

```diff
-   },
-   44540: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => xe,
-       f: () => Qe
-     });
-     var Me = Ne(64),
-       qe = Ne(2006),
-       ye = Ne(1464),
-       Ye = Ne(41622);
-     let te = 0;
-     const le = new Set;
- 
-     function se(ee) {
-       te = ee;
-       for (const Pe of le) Pe()
- ... (25 more removed lines; see GitHub link above)
+     async function eE(EE, mE, XE) {
+       const uE = IE(mE),
+         OE = await (0, DE.h)(EE, uE);
+       if (!OE) return;
+       const pE = new Set([cE(mE), "package.json"]);
+       if (XE)
+         for (const DE of Object.keys(mE.files)) pE.add(DE);
+       const lE = await ME(OE),
+         UE = new Set;
+       for (const IE of lE) {
+         if (pE.has(IE)) continue;
+         await (0, DE.B)(EE, `${uE}/${IE}`);
+         const mE = IE.split("/");
+         for (let EE = 1; EE < mE.length; EE++) UE.add(mE.slice(0, EE).join("/"))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L1795-L1808` → after: `L61-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L61-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L61-L66) · [Before (L1795-L1808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L1795-L1808)

```diff
-     }
-   },
-   44549: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       b: () => Ye,
-       f: () => ye
-     });
-     var Me = Ne(4450);
- 
-     function qe(ee, Pe) {
-       let Ne = 0;
-       for (const ye in ee.unlocks) {
-         var qe;
-         (null === (qe = (0, Me.j)(ye)) || void 0 === qe ? void 0 : qe.scope) === Pe && Ne++
+       const qE = [...UE].sort(((EE, mE) => mE.split("/").length - EE.split("/").length));
+       for (const IE of qE) try {
+         await (0, DE.B)(EE, `${uE}/${IE}`)
+       } catch (CE) {
+         if (CE instanceof DOMException && "InvalidModificationError" === CE.name) continue;
+         throw CE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L1914` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L72) · [Before (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L1914)

```diff
-         achKey: Pe
+         "@bloxd": ["./node_modules/@bloxd/index.d.ts"]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L1916` → after: `L74-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L74-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L74-L94) · [Before (L1916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L1916)

```diff
-       return qe.c.makeSocialApiRequest("/social/get-achievement-friends", ee, Ne).then((ee => ee.achFriends))
+       for (const uE of Object.values(lE.h)) mE[uE.specifier] = [`.${uE.typesVfsPath}`];
+       const XE = [];
+       for (const uE of EE)
+         for (const EE of Object.keys(uE.files)) XE.push(CE((0, UE.t)(uE.name, EE)));
+       return JSON.stringify({
+         compilerOptions: {
+           allowJs: !0,
+           checkJs: !1,
+           strict: !1,
+           module: "ESNext",
+           moduleResolution: "bundler",
+           target: "ES2015",
+           noEmit: !0,
+           noLib: !0,
+           skipLibCheck: !0,
+           baseUrl: ".",
+ ... (5 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/360.js` (Changed code · before: `L1918-L2145` → after: `L96-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdbR96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-408e42eb7cbc865914f6c33a4fe86c1b7a1ced105cb6a0ea602de7716b94ccdb) · [After (L96-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/360.js#L96-L107) · [Before (L1918-L2145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/360.js#L1918-L2145)

```diff
-   },
-   44556: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Qe,
-       f: () => xe,
-       h: () => Re
-     });
-     var Me = Ne(64),
-       qe = Ne(38434),
-       ye = Ne(44114),
-       Ye = Ne(44563),
-       te = Ne(44540),
-       le = Ne(44193),
-       se = Ne(44565);
-     const Qe = {
-         saveShowcase: te.e,
- ... (212 more removed lines; see GitHub link above)
+     async function PE(EE) {
+       let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
+       const XE = new Set(mE.map((EE => EE.name))),
+         cE = Object.values(lE.h).flatMap((mE => {
+           const uE = CE(mE.typesVfsPath),
+             OE = `${IE(mE)}/package.json`;
+           return [...XE.has(mE.name) ? Object.entries(mE.files).map((XE => {
+             let [uE, OE] = XE;
+             return (0, DE.G)(EE, CE((0, UE.t)(mE.name, uE)), OE)
+           })) : [], (0, DE.G)(EE, uE, mE.types), (0, DE.G)(EE, OE, LE(mE))]
+         }));
+       await Promise.all([(0, DE.G)(EE, "node_modules/@bloxd/index.d.ts", uE.default), (0, DE.G)(EE, "node_modules/@bloxd/globals.d.ts", pE.c), (0, DE.G)(EE, "node_modules/@bloxd/lib.d.ts", OE.c), (0, DE.G)(EE, "node_modules/@bloxd/package.json", qE), (0, DE.G)(EE, "tsconfig.json" … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/361.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/361.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/361.js#L4-L6)

```diff
-   44577: (ee, Pe, Ne) => {
-     Ne.r(Pe), Ne.d(Pe, {
-       BloxdInformation: () => Le
+   54424: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => qE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L8-L16` → after: `L8-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L8-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/361.js#L8-L156) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/361.js#L8-L16)

```diff
-     var Me = Ne(1535),
-       qe = Ne(64),
-       ye = Ne(99),
-       Ye = Ne(1974),
-       te = Ne(846),
-       le = Ne(1874),
-       se = Ne(1411);
-     const Qe = (0, qe.lazy)((() => Promise.all([Ne.e(189), Ne.e(728)]).then((() => Ne(10139))))),
-       xe = (0, qe.lazy)((() => Ne.e(192).then((() => Ne(10157)))));
+     var uE = XE(43025),
+       OE = XE(43048),
+       pE = XE(43020),
+       lE = XE(43034),
+       UE = XE(43110);
+     class DE {
+       constructor(EE, mE, XE, uE) {
+         this.name = EE, this.worldAxisForNormal = mE, this.worldAxisForFileX = XE, this.worldAxisForFileY = uE
+       }
+     }
+     class qE {
+       static _NearestPow2Floor(EE) {
+         return EE <= 1 ? 1 : 1 << Math.floor(Math.log2(EE))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(EE) {
+         if (!EE.isCube) return null;
+ ... (133 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L18-L80` → after: `L158-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L158-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/361.js#L158-L159) · [Before (L18-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/361.js#L18-L80)

```diff
-     function Re() {
-       return (0, se.jsxs)("div", {
-         className: "LegalText",
-         children: [(0, se.jsx)("div", {
-           className: "BloxdInformationHeader FullyFancyText",
-           children: "Security Exploit Bounty Program"
-         }), (0, se.jsx)("p", {
-           children: "We have a program for reporting security exploits. Find an important security flaw in Bloxd? Report it through the process below. Please include steps to reproduce the exploit, including any relevant code if the exploit requires it. You will receive the rewar … [truncated]
-         }), (0, se.jsx)("h3", {
-           children: "1. How to Report"
-         }), (0, se.jsxs)("p", {
-           children: ["Please follow the instructions on", " ", (0, se.jsx)("a", {
-             href: "https://forms.gle/wUL8WiH3LbGiJBzF7",
-             target: "_blank",
-             rel: "noreferrer",
-             children: "this form"
- ... (47 more removed lines; see GitHub link above)
+     function qE(EE) {
+       return EE.charCodeAt(0) + (EE.charCodeAt(1) << 8) + (EE.charCodeAt(2) << 16) + (EE.charCodeAt(3) << 24)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/361.js` (Changed code · before: `L82-L151` → after: `L161-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cc35dec4e29ff29a044de12fd5e207e2ea963388420f500da7433b23cc7971e6) · [After (L161-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/361.js#L161-L427) · [Before (L82-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/361.js#L82-L151)

```diff
- 
-     function Le() {
-       const {
-         t: ee
-       } = (0, Me.D)(), [Pe, Ne] = (0, qe.useState)("partnersAndCredits"), Le = {
-         partnersAndCredits: {
-           title: ye.featureFlags.usePartnerLinks ? ee("homePage:partnersAndCredits") : ee("homePage:credits"),
-           content: (0, se.jsxs)(se.Fragment, {
-             children: [(0, se.jsx)("div", {
-               className: "BloxdInformationHeader FullyFancyText",
-               children: ye.featureFlags.usePartnerLinks ? ee("homePage:partnersAndCredits") : ee("homePage:credits")
-             }), ye.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
-           })
-         },
-         bloxdIngameRules: {
-           title: ee("homePage:bloxdIngameRules"),
- ... (54 more removed lines; see GitHub link above)
+     const CE = qE("DXT1"),
+       IE = qE("DXT3"),
+       cE = qE("DXT5"),
+       LE = qE("DX10");
+     class ME {
+       static GetDDSInfo(EE) {
+         const mE = new Int32Array(EE.buffer, EE.byteOffset, 31),
+           XE = new Int32Array(EE.buffer, EE.byteOffset, 35);
+         let uE = 1;
+         mE[2] & UE && (uE = Math.max(1, mE[7]));
+         const OE = mE[21],
+           pE = OE === LE ? XE[32] : 0;
+         let lE = 0;
+         switch (OE) {
+           case 113:
+             lE = 2;
+ ... (251 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/362.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/362.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2)

#### 1. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/362.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/362.js#L2)

```diff
- export const ids = [362];
+ export const ids = [361, 362];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/362.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/362.js#L4)

```diff
-   44582: (ee, Pe, Ne) => {
+   54439: (EE, mE, XE) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/362.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/362.js#L6-L7)

```diff
-       blankPhotoCode: () => le,
-       reportBlankPhoto: () => se
+       _DDSTextureLoader: () => pE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L9-L13` → after: `L8-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L8-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/362.js#L8-L195) · [Before (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/362.js#L9-L13)

```diff
-     var Me = Ne(2429),
-       qe = Ne(1668),
-       ye = Ne(99),
-       Ye = Ne(973),
-       te = Ne(6899);
+     var uE = XE(43020),
+       OE = XE(54415);
+     class pE {
+       constructor() {
+         this.supportCascades = !0
+       }
+       loadCubeData(EE, mE, XE, pE) {
+         const lE = mE.LJ();
+         let UE, DE = !1,
+           qE = 1e3;
+         if (Array.isArray(EE))
+           for (let uE = 0; uE < EE.length; uE++) {
+             const XE = EE[uE];
+             UE = OE.DDSTools.GetDDSInfo(XE), mE.width = UE.width, mE.height = UE.height, DE = (UE.isRGB || UE.isLuminance || UE.mipmapCount > 1) && mE.generateMipMaps, lE._unpackFlipY(UE.isCompressed), OE.DDSTools.UploadDDSLevels(lE, mE, XE, UE, DE, 6, -1, uE), UE.isFourCC || 1 ! … [truncated]
+           } else {
+             const pE = EE;
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L15-L16` → after: `L197-L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L197-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/362.js#L197-L198) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/362.js#L15-L16)

```diff
-     function le(ee, Pe, Ne, Me, qe) {
-       return `${ee}-${Pe}-${null===Ne?"noloss":Ne>=Me?"loss_photo":`loss_${(0,te.i)(Me-Ne)}`}-${qe}`
+     function qE(EE) {
+       return EE.charCodeAt(0) + (EE.charCodeAt(1) << 8) + (EE.charCodeAt(2) << 16) + (EE.charCodeAt(3) << 24)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/362.js` (Changed code · before: `L18-L24` → after: `L200-L466`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-64afa9e6c2dd379578dfbb8db1c58983f43d2cf4e4f96c1bc7ce205226f7cfb2) · [After (L200-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/362.js#L200-L466) · [Before (L18-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/362.js#L18-L24)

```diff
- 
-     function se(ee, Pe, Ne, te) {
-       var se, Qe;
-       const xe = (0, ye.getOperatingSystem)(),
-         Re = "ios" === xe ? `ios_${(0,Ye.c)()}` : xe,
-         Le = le(null !== (se = null === (Qe = (0, qe.eb)().gameRender()) || void 0 === Qe ? void 0 : Qe.renderer) && void 0 !== se ? se : "unknown", Re, te, Ne, Pe);
-       (0, Me.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${ee} times on ${(0,ye.getBrowserName)()}, then ${Pe}`), Le)
+     const CE = qE("DXT1"),
+       IE = qE("DXT3"),
+       cE = qE("DXT5"),
+       LE = qE("DX10");
+     class ME {
+       static GetDDSInfo(EE) {
+         const mE = new Int32Array(EE.buffer, EE.byteOffset, 31),
+           XE = new Int32Array(EE.buffer, EE.byteOffset, 35);
+         let uE = 1;
+         mE[2] & UE && (uE = Math.max(1, mE[7]));
+         const OE = mE[21],
+           pE = OE === LE ? XE[32] : 0;
+         let lE = 0;
+         switch (OE) {
+           case 113:
+             lE = 2;
+ ... (251 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/363.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/363.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede)

#### 1. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4-L7)

```diff
-   45104: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => Re,
-       f: () => te
+   54454: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       _ENVTextureLoader: () => tE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L9-L3223` → after: `L8-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L8-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L8-L71) · [Before (L9-L3223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L9-L3223)

```diff
-     var Me = Ne(9764),
-       qe = Ne(9736),
-       ye = Ne(459),
-       Ye = Ne(6263);
-     const te = {
-       "Maple Door": {
-         positions: [{
-           block: "Maple Door",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Maple Door Top",
-           x: 0,
-           y: 1,
-           z: 0
- ... (3199 more removed lines; see GitHub link above)
+     var uE = XE(42989),
+       OE = XE(43025),
+       pE = XE(43048),
+       lE = XE(43020),
+       UE = XE(42868),
+       DE = XE(43068),
+       qE = (XE(43160), XE(43073)),
+       CE = XE(43187),
+       IE = XE(42877),
+       cE = XE(42896),
+       LE = XE(43078),
+       ME = XE(43094),
+       eE = XE(43063),
+       AE = XE(42947),
+       PE = XE(54463);
+     let oE = (() => {
+ ... (48 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3226-L3259` → after: `L607-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L607-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L607-L759) · [Before (L3226-L3259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3226-L3259)

```diff
-       }(),
-       ... function() {
-         const ee = {
-             1: ee => ({
-               x: 0,
-               z: ee
-             }),
-             2: ee => ({
-               x: ee,
-               z: 0
-             }),
-             3: ee => ({
-               x: 0,
-               z: -ee
-             }),
-             4: ee => ({
- ... (18 more removed lines; see GitHub link above)
+       }
+       get renderPassIds() {
+         return this._renderPassIds
+       }
+       get currentRefreshId() {
+         return this._currentRefreshId
+       }
+       getActiveMeshes() {
+         return this._activeMeshes
+       }
+       setMaterialForRendering(EE, mE) {
+         let XE;
+         XE = Array.isArray(EE) ? EE : [EE];
+         for (let uE = 0; uE < XE.length; ++uE)
+           for (let EE = 0; EE < this.options.numPasses; ++EE) {
+             let OE = XE[uE];
+ ... (137 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3261` → after: `L761-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L761-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L761-L775) · [Before (L3261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3261)

```diff
-             }))
+             } else if (!mE.isReady(!0)) {
+               XE = !1;
+               continue
+             }
+             let uE = mE._edgesRenderer,
+               OE = mE.hasThinInstances;
+             if (mE.iXE) {
+               const EE = mE.sXE;
+               EE.edgesShareWithInstances && EE._edgesRenderer?.isEnabled && (uE = EE._edgesRenderer, OE = !0)
+             } else mE.RXE && mE.edgesShareWithInstances && (OE = !0);
+             !this.customRenderFunction && this.renderOpaqueMeshes && uE?.isEnabled && (uE.isReady(OE) || (XE = !1))
+           }
+           if (this.renderParticles && EE.particlesEnabled) {
+             const mE = this.particleSystemList || EE.eW;
+             for (const EE of mE) EE.isReady() || (XE = !1)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3264-L3289` → after: `L784-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L784-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L784-L806) · [Before (L3264-L3289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3264-L3289)

```diff
-         return Pe
-       }(),
-       ... function() {
-         const ee = {};
-         for (let Pe = 1; Pe <= Me.m; Pe++) {
-           const Ne = (0, Me.ec)(Pe),
-             qe = Me.o[Pe - 1],
-             ye = [{
-               block: Ne,
-               x: 0,
-               y: 0,
-               z: 0
-             }];
-           for (const ee of Me.h)
-             for (let Pe = 1; Pe <= qe; Pe++) {
-               if ("southwest" === ee && 1 === Pe) continue;
- ... (10 more removed lines; see GitHub link above)
+         return this._engine.currentRenderPassId = mE, XE
+       }
+       _prepareRenderingManager() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const XE = this._scene;
+         let uE, OE, pE = null;
+         const lE = this.renderList ? this.renderList : XE.frameGraph ? XE.meshes : XE.getActiveMeshes().data,
+           UE = this.renderList || XE.frameGraph ? lE.length : XE.getActiveMeshes().length;
+         if (this.getCustomRenderList && (pE = this.getCustomRenderList(EE, lE, UE)), pE) uE = pE.length, OE = this.forceLayerMaskCheck;
+         else {
+           if (this._defaultRenderListPrepared && !mE && !this._engine.isWebGPU) return lE;
+           this._defaultRenderListPrepared = !0, pE = lE, uE = UE, OE = !this.renderList || this.forceLayerMaskCheck
+         }
+         const DE = XE.activeCamera,
+           qE = this.cameraForLOD ?? DE,
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3295-L3411` → after: `L811-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L811-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L811-L838) · [Before (L3295-L3411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3295-L3411)

```diff
-         return ee
-       }(),
-       "Solar Panel": {
-         positions: [{
-           block: "Solar Panel",
-           x: 0,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel SE",
-           x: 1,
-           y: 0,
-           z: 0
-         }, {
-           block: "_Solar Panel NW",
-           x: 0,
- ... (101 more removed lines; see GitHub link above)
+         if (this._renderingManager.reset(), this._activeMeshes.reset(), this._activeBoundingBoxes.reset(), CE && CE.reset(), this.renderMeshes) {
+           const EE = XE.getRenderId(),
+             mE = XE.getFrameId();
+           for (let lE = 0; lE < uE; lE++) {
+             const uE = pE[lE];
+             if (uE && !uE.isBlocked) {
+               if (this.customIsReadyFunction) {
+                 if (!this.customIsReadyFunction(uE, this.refreshRate, !1)) {
+                   this.resetRefreshCounter();
+                   continue
+                 }
+               } else if (!uE.isReady(0 === this.refreshRate)) {
+                 this.resetRefreshCounter();
+                 continue
+               }
+               let pE, lE;
+ ... (12 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3435-L3593` → after: `L862-L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L862-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L862-L885) · [Before (L3435-L3593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3435-L3593)

```diff
-     };
- 
-     function le(ee) {
-       return {
-         [`${ee} Banner`]: {
-           positions: [{
-             block: `${ee} Banner`,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${ee} Banner Flag|meta|rot1|bot`,
-             x: 0,
-             y: 1,
-             z: 0
-           }]
- ... (143 more removed lines; see GitHub link above)
+       get renderingManager() {
+         return this._renderingManager
+       }
+       setRenderingOrder(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+           uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         this._renderingManager.setRenderingOrder(EE, mE, XE, uE)
+       }
+       setRenderingAutoClearDepthStencil(EE, mE) {
+         let XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           uE = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._renderingManager.setRenderingAutoClearDepthStencil(EE, mE, XE, uE), this._renderingManager._useSceneAutoClearSetup = !1
+       }
+       clone() {
+         const EE = new iE(this.name, this._scene, this.options);
+ ... (8 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3597-L3691` → after: `L898-L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L898-L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L898-L1070) · [Before (L3597-L3691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3597-L3691)

```diff
- 
-     function se(ee) {
-       const Pe = (0, ye.Xb)(ee);
-       return {
-         [Pe]: {
-           positions: [{
-             block: Pe,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_${Pe} Top Left`,
-             x: 0,
-             y: 1,
-             z: 0
-           }, {
- ... (79 more removed lines; see GitHub link above)
+     iE.REFRESHRATE_RENDER_ONCE = 0, iE.REFRESHRATE_RENDER_ONEVERYFRAME = 1, iE.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = 2;
+     var sE = XE(42929);
+     class RE extends bE.e {
+       get renderListPredicate() {
+         return this._objectRenderer.renderListPredicate
+       }
+       set renderListPredicate(EE) {
+         this._objectRenderer.renderListPredicate = EE
+       }
+       get renderList() {
+         return this._objectRenderer.renderList
+       }
+       set renderList(EE) {
+         this._objectRenderer.renderList = EE
+       }
+       get particleSystemList() {
+ ... (157 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3694-L3770` → after: `L1109-L1138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1109-L1138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1109-L1138) · [Before (L3694-L3770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3694-L3770)

```diff
-     }
- 
-     function Qe(ee) {
-       const Pe = `_${ee} Back`,
-         Ne = `_${ee} Dish`;
-       return {
-         [ee]: {
-           positions: [{
-             block: ee,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: Pe,
-             x: 0,
-             y: 0,
- ... (61 more removed lines; see GitHub link above)
+       createDepthStencilTexture() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
+           OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 14,
+           pE = arguments.length > 5 ? arguments[5] : void 0;
+         this._renderTarget?.createDepthStencilTexture(EE, mE, XE, uE, OE, pE)
+       }
+       _processSizeParameter(EE) {
+         if (EE.ratio) {
+           this._sizeRatio = EE.ratio;
+           const mE = this._getEngine();
+           this._size = {
+             width: this._bestReflectionRenderTargetDimension(mE.getRenderWidth(), this._sizeRatio),
+             height: this._bestReflectionRenderTargetDimension(mE.getRenderHeight(), this._sizeRatio)
+ ... (14 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3773-L3794` → after: `L1142-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1142-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1142-L1147) · [Before (L3773-L3794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3773-L3794)

```diff
-     }
- 
-     function xe(ee) {
-       const Pe = `Small ${ee} Pod`;
-       return {
-         [Pe]: {
-           positions: [{
-             block: Pe,
-             x: 0,
-             y: 0,
-             z: 0
-           }, {
-             block: `_Small ${ee} Pod Mid`,
-             x: 0,
-             y: 1,
-             z: 0
- ... (6 more removed lines; see GitHub link above)
+       clearPostProcesses() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         if (this._postProcesses) {
+           if (EE)
+             for (const EE of this._postProcesses) EE.dispose();
+           this._postProcesses = []
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3798-L3818` → after: `L1299-L1316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1299-L1316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1299-L1316) · [Before (L3798-L3818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3798-L3818)

```diff
-     for (const Le in te) {
-       for (const ee of te[Le].positions)
-         if (ee.id = qe.e[ee.block].id, Le === ee.block && (0 !== ee.x || 0 !== ee.y || 0 !== ee.z)) throw new Error(`Multiblock "${Le}" has main block "${ee.block}" at non-origin position (${ee.x}, ${ee.y}, ${ee.z}) - if you need to do something like this, you'll need to rethink  … [truncated]
-       te[qe.e[Le].id] = te[Le]
-     }
-     const Re = {};
-     for (const Le in te)
-       for (const {
-           block: ee,
-           x: Pe,
-           y: Ne,
-           z: Me
-         }
-         of te[Le].positions) {
-         const ye = {
-           mainMultiblock: Le,
- ... (5 more removed lines; see GitHub link above)
+     RE.REFRESHRATE_RENDER_ONCE = iE.REFRESHRATE_RENDER_ONCE, RE.REFRESHRATE_RENDER_ONEVERYFRAME = iE.REFRESHRATE_RENDER_ONEVERYFRAME, RE.REFRESHRATE_RENDER_ONEVERYTWOFRAMES = iE.REFRESHRATE_RENDER_ONEVERYTWOFRAMES;
+     Object.getOwnPropertyDescriptor(RE.prototype, "noPrePassRenderer") || Object.defineProperty(RE.prototype, "noPrePassRenderer", (0, sE.f)("RenderTargetTexture", "noPrePassRenderer"));
+     var BE = XE(42884);
+     class fE extends PE.d {
+       _gatherImports(EE, mE) {
+         EE ? (this._webGPUReady = !0, mE.push(Promise.all([XE.e(394).then((() => XE(65431)))]))) : mE.push(Promise.all([XE.e(395).then((() => XE(65435)))])), super._gatherImports(EE, mE)
+       }
+       constructor(EE) {
+         let mE = arguments.length > 2 ? arguments[2] : void 0;
+         const XE = {
+           name: EE,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || BE.b.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: fE.FragmentUrl,
+           ...mE
+ ... (2 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3841` → after: `L1319-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1319-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1319-L1323) · [Before (L3841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3841)

```diff
-     class le {
+     fE.FragmentUrl = "pass";
+     class KE extends PE.d {
+       _gatherImports(EE, mE) {
+         EE ? (this._webGPUReady = !0, mE.push(Promise.all([XE.e(396).then((() => XE(65439)))]))) : mE.push(Promise.all([XE.e(397).then((() => XE(65442)))])), super._gatherImports(EE, mE)
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3843-L3864` → after: `L1325-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1325-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1325-L1357) · [Before (L3843-L3864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3843-L3864)

```diff
-         this.model = ee, this.reshapeOffsets = [...Ye, [0, -1, 0]]
-       }
-       handles(ee) {
-         const Pe = Me.e[ee];
-         return (null === Pe || void 0 === Pe ? void 0 : Pe.model) === this.model && void 0 !== Pe.attachedTop
-       }
-       affects(ee) {
-         return this.handles(ee) || te(ee) || (0, ye.t)(Me.e[ee])
-       }
-       shape(ee, Pe, Ne, Ye, le) {
-         let se = this.handles(ee(Pe, Ne + 1, Ye)) ? qe.g : 0;
-         return qe.p.forEach(((le, Qe) => {
-           let {
-             dx: xe,
-             dz: Re
-           } = le;
- ... (6 more removed lines; see GitHub link above)
+         super({
+           ...arguments.length > 2 ? arguments[2] : void 0,
+           name: EE,
+           engine: (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null) || BE.b.LastCreatedEngine,
+           useShaderStore: !0,
+           useAsPostProcess: !0,
+           fragmentShader: KE.FragmentUrl,
+           defines: "#define POSITIVEX"
+         }), this._face = 0
+       }
+       get face() {
+         return this._face
+       }
+       set face(EE) {
+         if (!(EE < 0 || EE > 5)) switch (this._face = EE, this._face) {
+           case 0:
+ ... (17 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3867-L3869` → after: `L1360-L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1360-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1360-L1361) · [Before (L3867-L3869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3867-L3869)

```diff
-   },
-   45217: (ee, Pe, Ne) => {
-     function Me(ee, Pe) {
+     KE.FragmentUrl = "passCube";
+     (() => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3871-L3881` → after: `L1363-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1363-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1363-L1367) · [Before (L3871-L3881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3871-L3881)

```diff
-       Pe || (Pe = {});
-       const Me = null !== (Ne = Pe.customAttributes) && void 0 !== Ne ? Ne : {};
-       var qe, ye, Ye;
-       "Gun" === (null === ee || void 0 === ee ? void 0 : ee.type) && (Me.shotsLeft = null !== (qe = null !== (ye = Me.shotsLeft) && void 0 !== ye ? ye : null === (Ye = Me.gunStats) || void 0 === Ye ? void 0 : Ye.clipSize) && void 0 !== qe ? qe : ee.clipSize);
-       if (Me.enchantmentTier && (Me.enchantmentTier = Me.enchantmentTier.toString()), Me.enchantments)
-         for (const xe in Me.enchantments) {
-           const ee = Me.enchantments[xe];
-           if ("number" !== typeof ee) {
-             const Pe = parseInt(ee);
-             isNaN(Pe) || Pe < 0 ? Me.enchantments[xe] = void 0 : Me.enchantments[xe] = Pe > 1e9 ? 1e9 : Pe
-           }
+       let mE, XE = oE,
+         uE = [];
+       EE = class extends XE {
+         get face() {
+           return this._effectWrapper.face
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3883-L3895` → after: `L1369-L1370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1369-L1370) · [Before (L3883-L3895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3883-L3895)

```diff
-       if (Me.enchantmentData)
-         for (const xe in Me.enchantmentData) {
-           const ee = Me.enchantmentData[xe];
-           if (!ee) continue;
-           if ("object" !== typeof ee) {
-             Me.enchantmentData[xe] = void 0;
-             continue
-           }
-           const Pe = ee.icon,
-             Ne = ee.description;
-           var te, le, se, Qe;
-           if ("string" !== typeof Pe) Me.enchantmentData[xe].icon = null !== (te = null === Pe || void 0 === Pe || null === (le = Pe.toString) || void 0 === le ? void 0 : le.call(Pe)) && void 0 !== te ? te : void 0;
-           if ("string" !== typeof Ne) Me.enchantmentData[xe].description = null !== (se = null === Ne || void 0 === Ne || null === (Qe = Ne.toString) || void 0 === Qe ? void 0 : Qe.call(Ne)) && void 0 !== se ? se : void 0
+         set face(EE) {
+           this._effectWrapper.face = EE
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3897-L3913` → after: `L1372-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1372-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1372-L1420) · [Before (L3897-L3913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3897-L3913)

```diff
-       return Pe.customAttributes = Me, Pe
-     }
-     Ne.d(Pe, {
-       c: () => Me
-     })
-   },
-   45242: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => Se,
-       e: () => le,
-       i: () => Ze
-     });
-     var Me = Ne(9736),
-       qe = Ne(9776),
-       ye = Ne(45249);
-     const Ye = (0, Me.h)("Noticeboard"),
- ... (1 more removed lines; see GitHub link above)
+         getClassName() {
+           return "PassCubePostProcess"
+         }
+         constructor(EE, mE) {
+           let XE = arguments.length > 4 ? arguments[4] : void 0;
+           const OE = {
+             size: "number" === typeof mE ? mE : void 0,
+             camera: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+             samplingMode: arguments.length > 3 ? arguments[3] : void 0,
+             engine: XE,
+             reusable: arguments.length > 5 ? arguments[5] : void 0,
+             textureType: arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : 0,
+             blockCompilation: arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
+             ...mE
+           };
+           super(EE, fE.FragmentUrl, {
+ ... (33 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3916` → after: `L1423-L1430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1423-L1430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1423-L1430) · [Before (L3916)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3916)

```diff
-       return Ye <= ee && ee <= te
+       const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
+       let XE = 0;
+       for (let lE = 0; lE < NE.length; lE++)
+         if (mE.getUint8(XE++) !== NE[lE]) return yE.d.Error("Not a babylon environment map"), null;
+       let uE, OE = "";
+       for (; uE = mE.getUint8(XE++);) OE += String.fromCharCode(uE);
+       let pE = JSON.parse(OE);
+       return pE = wE(pE), pE.binaryDataPosition = XE, pE.specular && (pE.specular.lodGenerationScale = pE.specular.lodGenerationScale || .8), pE
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3925-L3926` → after: `L1434-L1439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1434-L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1434-L1439) · [Before (L3925-L3926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3925-L3926)

```diff
-       var Pe, Ne;
-       return "string" === typeof(null === ee || void 0 === ee || null === (Pe = ee.persisted) || void 0 === Pe || null === (Ne = Pe.shared) || void 0 === Ne ? void 0 : Ne.text)
+       if (EE.version > 2) throw new Error(`Unsupported babylon environment map version "${EE.version}". Latest supported version is "2".`);
+       return 2 === EE.version ? EE : EE = {
+         ...EE,
+         version: 2,
+         imageType: xE
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3930-L3932` → after: `L1443-L1454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1443-L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1443-L1454) · [Before (L3930-L3932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3930-L3932)

```diff
-       let [Ne, , Me] = Pe;
-       const [ye, , Ye] = qe.u[ee][Le];
-       return Ne * ye + Me * Ye
+       const XE = (mE = wE(mE)).specular;
+       let uE = Math.log2(mE.width);
+       if (uE = Math.round(uE) + 1, XE.mipmaps.length !== 6 * uE) throw new Error(`Unsupported specular mipmaps number "${XE.mipmaps.length}"`);
+       const OE = new Array(uE);
+       for (let pE = 0; pE < uE; pE++) {
+         OE[pE] = new Array(6);
+         for (let uE = 0; uE < 6; uE++) {
+           const lE = XE.mipmaps[6 * pE + uE];
+           OE[pE][uE] = new Uint8Array(EE.buffer, EE.byteOffset + mE.binaryDataPosition + lE.position, lE.length)
+         }
+       }
+       return OE
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3935-L3936` → after: `L1457-L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1457-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1457-L1468) · [Before (L3935-L3936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3935-L3936)

```diff
-     function Xe(ee, Pe, Ne) {
-       return Ne[1] - Pe[1] || He(ee, Pe) - He(ee, Ne)
+     function vE(EE, mE) {
+       mE = wE(mE);
+       const XE = new Array(6),
+         uE = mE.irradiance?.irradianceTexture;
+       if (uE) {
+         if (6 !== uE.faces.length) throw new Error(`Incorrect irradiance texture faces number "${uE.faces.length}"`);
+         for (let OE = 0; OE < 6; OE++) {
+           const pE = uE.faces[OE];
+           XE[OE] = new Uint8Array(EE.buffer, EE.byteOffset + mE.binaryDataPosition + pE.position, pE.length)
+         }
+       }
+       return XE
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3939-L3944` → after: `L1471-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1471-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1471-L1484) · [Before (L3939-L3944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3939-L3944)

```diff
-     function de(ee, Pe, Ne, ye, te) {
-       var le;
-       let Qe = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee(Pe[0], Pe[1], Pe[2]);
-       if (!(se[Qe - Ye] & 1 << Ne)) return null;
-       const [xe, Re, Le] = qe.u[te][Ne], me = [Pe[0] + xe, Pe[1] + Re, Pe[2] + Le], he = ee(me[0], me[1], me[2]), ue = null === (le = Me.e[he]) || void 0 === le ? void 0 : le.meta;
-       return (null === ue || void 0 === ue ? void 0 : ue.rootId) === ye && ue.rot === te && se[he - Ye] & 1 << (1 ^ Ne) ? me : null
+     function nE(EE, mE, XE) {
+       const uE = (XE = wE(XE)).specular;
+       if (!uE) return Promise.resolve([]);
+       EE._lodGenerationScale = uE.lodGenerationScale;
+       const pE = [],
+         lE = GE(mE, XE);
+       pE.push(YE(EE, lE, XE.imageType));
+       const UE = XE.irradiance?.irradianceTexture;
+       if (UE) {
+         const uE = vE(mE, XE);
+         let lE = null;
+         XE.irradiance?.irradianceTexture?.dominantDirection && (lE = OE.s.FromArray(XE.irradiance.irradianceTexture.dominantDirection)), pE.push(kE(EE, uE, UE.size, XE.imageType, lE))
+       }
+       return Promise.all(pE)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3946-L3959` → after: `L1486-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1486-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1486-L1504) · [Before (L3946-L3959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3946-L3959)

```diff
- 
-     function Ve(ee, Pe, Ne, ye) {
-       const Ye = ee(Pe, Ne, ye);
-       if (!le(Ye)) return null;
-       const {
-         rootId: te,
-         rot: se
-       } = Me.e[Ye].meta, xe = (Pe, Ne) => {
-         let Me = Pe,
-           qe = 1;
-         for (let ye = de(ee, Me, Ne, te, se); ye && qe < Qe; ye = de(ee, Me, Ne, te, se)) Me = ye, qe++;
-         return {
-           end: Me,
-           cells: qe
+     async function VE(EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE) {
+       return await new Promise(((IE, cE) => {
+         if (XE) {
+           const XE = mE.createTexture(null, !0, !0, null, 1, null, (EE => {
+             cE(EE)
+           }), EE);
+           uE?.onEffectCreatedObservable.addOnce((UE => {
+             UE.executeWhenCompiled((() => {
+               uE.externalTextureSamplerBinding = !0, uE.onApply = uE => {
+                 uE._bindTexture("textureSampler", XE), uE.setFloat2("scale", 1, mE._features.needsInvertingBitmap && EE instanceof ImageBitmap ? -1 : 1)
+               }, mE.scenes.length && (mE.scenes[0].postProcessManager.directRender([uE], qE, !0, pE, lE), mE.restoreDefaultFramebuffer(), XE.dispose(), URL.revokeObjectURL(OE), IE())
+             }))
+           }))
+         } else {
+           if (mE._uploadImageToTexture(CE, EE, pE, lE), UE) {
+             const XE = DE[lE];
+ ... (3 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3961-L3972` → after: `L1506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1506) · [Before (L3961-L3972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3961-L3972)

```diff
-       }, ue = xe(xe([Pe, Ne, ye], Re).end, me).end, He = xe(ue, Le).cells, [Xe, , Ve] = qe.u[se][Le];
-       let Fe = 1;
-       ee: for (; Fe < Qe; Fe++)
-         for (let Pe = 0; Pe < He; Pe++)
-           if (!de(ee, [ue[0] + Xe * Pe, ue[1] - Fe + 1, ue[2] + Ve * Pe], he, te, se)) break ee;
-       return {
-         anchor: ue,
-         rootId: te,
-         rot: se,
-         width: He,
-         height: Fe
-       }
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3974-L3989` → after: `L1508-L1511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1508-L1511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1508-L1511) · [Before (L3974-L3989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3974-L3989)

```diff
- 
-     function Fe(ee, Pe) {
-       for (const Ne of function(ee) {
-           let {
-             anchor: Pe,
-             rot: Ne,
-             width: Me,
-             height: ye
-           } = ee;
-           const [Ye, , te] = qe.u[Ne][Le], le = [];
-           for (let qe = 0; qe < ye; qe++)
-             for (let ee = 0; ee < Me; ee++) le.push([Pe[0] + Ye * ee, Pe[1] - qe, Pe[2] + te * ee]);
-           return le
-         }(ee))
-         if (ue(Pe(Ne[0], Ne[1], Ne[2]))) return Ne;
-       return null
+     async function YE(EE, mE) {
+       let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : xE;
+       const uE = EE.LJ();
+       EE.format = 5, EE.type = 0, EE.generateMipMaps = !0, EE._cachedAnisotropicFilteringLevel = null, uE.updateTextureSamplingMode(3, EE), await rE(EE, mE, !0, XE), EE.isReady = !0
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L3991-L4001` → after: `L1513-L1529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1513-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1513-L1529) · [Before (L3991-L4001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L3991-L4001)

```diff
- 
-     function Se(ee, Pe, Ne, qe, ye) {
-       const Ye = ee(Ne, qe, ye);
-       if (!le(Ye)) return null;
-       const {
-         rootId: te,
-         rot: se
-       } = Me.e[Ye].meta, Qe = [
-         [Ne, qe, ye]
-       ], Re = new Set([Qe[0].join()]);
-       let Le = Qe[0],
+     async function kE(EE, mE, XE) {
+       let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xE,
+         OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null;
+       const pE = EE.LJ(),
+         lE = new UE.c(pE, 5),
+         qE = new DE.e(pE, lE);
+       EE._irradianceTexture = qE, qE._dominantDirection = OE, lE.isCube = !0, lE.format = 5, lE.type = 0, lE.generateMipMaps = !0, lE._cachedAnisotropicFilteringLevel = null, lE.generateMipMaps = !0, lE.width = XE, lE.height = XE, pE.updateTextureSamplingMode(3, lE), await rE(lE, … [truncated]
+     }
+     async function rE(EE, mE, OE) {
+       let lE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : xE;
+       if (!(0, uE.h)(EE.width)) throw new Error("Texture size must be a power of two");
+       const qE = (0, pE.d)(EE.width) + 1,
+         CE = EE.LJ();
+       let IE = !1,
+         cE = !1,
+         LE = null,
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4003-L4007` → after: `L1531-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1531-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1531-L1592) · [Before (L4003-L4007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4003-L4007)

```diff
-       for (let Me = 0; Me < Qe.length; Me++) {
-         const Ne = Qe[Me];
-         if (Xe(se, Ne, Le) < 0 && (Le = Ne), ue(Pe(Ne[0], Ne[1], Ne[2]))) {
-           const Pe = Ve(ee, Ne[0], Ne[1], Ne[2]);
-           (!me || Xe(se, Pe.anchor, me.anchor) < 0) && (me = Pe)
+       const AE = CE.getCaps();
+       AE.textureLOD ? CE._features.supportRenderAndCopyToLodForFloatTextures ? AE.textureHalfFloatRender && AE.textureHalfFloatLinearFiltering ? (IE = !0, EE.type = 2) : AE.textureFloatRender && AE.textureFloatLinearFiltering && (IE = !0, EE.type = 1) : IE = !1 : (IE = !1, cE = O … [truncated]
+       let PE = 0;
+       if (IE) CE.isWebGPU ? (PE = 1, await XE.e(379).then((() => XE(65351)))) : await XE.e(373).then((() => XE(65358))), LE = new oE("rgbdDecode", "rgbdDecode", null, null, 1, null, 3, CE, !1, void 0, EE.type, void 0, null, !1, void 0, PE), EE._isRGBD = !1, EE.invertY = !1, ME =  … [truncated]
+         generateDepthBuffer: !1,
+         generateMipMaps: !0,
+         generateStencilBuffer: !1,
+         samplingMode: 3,
+         type: EE.type,
+         format: 5
+       });
+       else if (EE._isRGBD = !0, EE.invertY = !0, cE) {
+         const mE = 3;
+         eE = {};
+         const XE = EE._lodGenerationScale,
+           uE = EE._lodGenerationOffset;
+ ... (46 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4009-L4011` → after: `L1594-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1594-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1594-L1606) · [Before (L4009-L4011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4009-L4011)

```diff
-         for (let Pe = 0; Pe < 4 && Qe.length < xe; Pe++) {
-           const Me = de(ee, Ne, Pe, te, se);
-           Me && !Re.has(Me.join()) && (Re.add(Me.join()), Qe.push(Me))
+       if (await Promise.all(JE), mE.length < qE) {
+         let XE;
+         const uE = Math.pow(2, qE - 1 - mE.length),
+           OE = uE * uE * 4;
+         switch (EE.type) {
+           case 0:
+             XE = new Uint8Array(OE);
+             break;
+           case 2:
+             XE = new Uint16Array(OE);
+             break;
+           case 1:
+             XE = new Float32Array(OE)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4014-L4018` → after: `L1611-L1613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1611-L1613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1611-L1613) · [Before (L4014-L4018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4014-L4018)

```diff
-       return me ??= Ve(ee, Le[0], Le[1], Le[2]), {
-         cells: Qe,
-         topLeft: Le,
-         rect: me,
-         textCell: Fe(me, Pe)
+       if (ME) {
+         const mE = EE._irradianceTexture;
+         EE._irradianceTexture = null, CE._releaseTexture(EE), ME._swapAndDie(EE), EE._irradianceTexture = mE
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4022-L4034` → after: `L1618-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1618-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1618-L1628) · [Before (L4022-L4034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4022-L4034)

```diff
-     function Ze(ee, Pe, Ne, Ye, te) {
-       if (null !== Ne && le(Ne)) {
-         const {
-           rootName: ee,
-           rot: Pe
-         } = Me.e[Ne].meta;
-         if (qe.u[Pe].some((ee => {
-             let [Pe, Ne, Me] = ee;
-             return Pe === Ye[0] && Ne === Ye[1] && Me === Ye[2]
-           }))) return {
-           root: ee,
-           rot: Pe
-         }
+     function ZE(EE, mE) {
+       const XE = (mE = wE(mE)).irradiance;
+       if (!XE) return;
+       const uE = new lE.h;
+       OE.s.FromArrayToRef(XE.x, 0, uE.x), OE.s.FromArrayToRef(XE.y, 0, uE.y), OE.s.FromArrayToRef(XE.z, 0, uE.z), OE.s.FromArrayToRef(XE.xx, 0, uE.xx), OE.s.FromArrayToRef(XE.yy, 0, uE.yy), OE.s.FromArrayToRef(XE.zz, 0, uE.zz), OE.s.FromArrayToRef(XE.yz, 0, uE.yz), OE.s.FromArray … [truncated]
+     }
+     var dE = XE(54424);
+     let aE = !1;
+     class tE {
+       constructor() {
+         this.supportCascades = !1
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4036-L4039` → after: `L1630-L1664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1630-L1664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1630-L1664) · [Before (L4036-L4039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4036-L4039)

```diff
-       const [se, Qe] = qe.n[te], xe = ee(Pe[0] - se, Pe[1], Pe[2] - Qe);
-       return {
-         root: (0, ye.f)(xe) ? qe.B : qe.y,
-         rot: te
+       loadCubeData(EE, mE, XE, uE, OE) {
+         if (Array.isArray(EE)) return;
+         const pE = FE(EE);
+         if (pE) {
+           mE.width = pE.width, mE.height = pE.width;
+           try {
+             aE || (aE = !0, DE.e.prototype._sphericalPolynomialTargetSize = 0, DE.e.prototype.forceSphericalPolynomialsRecompute = function() {
+               this._texture && (this._texture._sphericalPolynomial = null, this._texture._sphericalPolynomialPromise = null, this._texture._sphericalPolynomialComputed = !1)
+             }, Object.defineProperty(DE.e.prototype, "sphericalPolynomial", {
+               get: function() {
+                 if (this._texture) {
+                   if (this._texture._sphericalPolynomial || this._texture._sphericalPolynomialComputed) return this._texture._sphericalPolynomial;
+                   if (this._texture.isReady) return this._texture._sphericalPolynomialPromise || (this._texture._sphericalPolynomialPromise = dE.b.ConvertCubeMapTextureToSphericalPolynomial(this), null === this._texture._sphericalPolynomialPromise ? this._texture._sphericalPolyno … [truncated]
+                     this._texture._sphericalPolynomial = EE, this._texture._sphericalPolynomialComputed = !0
+                   }))), null
+                 }
+ ... (19 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4043-L4087` → after: `L1668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1668) · [Before (L4043-L4087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4043-L4087)

```diff
-   45237: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => Me
-     });
-     const Me = {
-       Nx: 1,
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
- ... (29 more removed lines; see GitHub link above)
+   54463: (EE, mE, XE) => {
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4089-L4093` → after: `L1670-L1671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1670-L1671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1670-L1671) · [Before (L4089-L4093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4089-L4093)

```diff
-       c: () => re,
-       f: () => oe,
-       g: () => Ee,
-       k: () => Oe,
-       n: () => Te
+       b: () => qE,
+       d: () => CE
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4095-L4098` → after: `L1673-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1673-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1673-L1677) · [Before (L4095-L4098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4095-L4098)

```diff
-     var Me = Ne(9560),
-       qe = Ne(9736),
-       ye = Ne(45237),
-       Ye = Ne(459);
+     var uE = XE(43213),
+       OE = XE(43288),
+       pE = XE(42877),
+       lE = XE(42896),
+       UE = XE(43333);
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4100-L4148` → after: `L1679-L1693`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1679-L1693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1679-L1693) · [Before (L4100-L4148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4100-L4148)

```diff
-         Nx: .25,
-         fluidDrag: 2,
-         fluidDragHorizontal: 0,
-         fluidDragVertical: 2,
-         gravityMultiplier: 2,
-         width: .5,
-         height: 1.2,
-         canRun: !1,
-         jumpMultiplier: 0,
-         canAutoStep: !1,
-         canAutoStepByBlock: Object.fromEntries(Ye.kc.map((ee => [ee, !0]))),
-         pose: "sitting",
-         effect: {
-           name: "Boating",
-           icon: "Boating"
-         },
- ... (33 more removed lines; see GitHub link above)
+       positions: [1, 1, -1, 1, -1, -1, 1, -1],
+       indices: [0, 1, 2, 0, 2, 3]
+     };
+     class qE {
+       constructor(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : DE;
+         this._fullscreenViewport = new OE.b(0, 0, 1, 1);
+         const XE = mE.positions ?? DE.positions,
+           pE = mE.indices ?? DE.indices;
+         this.engine = EE, this._vertexBuffers = {
+           [uE.i.PositionKind]: new uE.i(EE, XE, uE.i.PositionKind, !1, !1, 2)
+         }, this._indexBuffer = EE.createIndexBuffer(pE), this._indexBufferLength = pE.length, this._onContextRestoredObserver = EE.fXE.add((() => {
+           this._indexBuffer = EE.createIndexBuffer(pE);
+           for (const EE in this._vertexBuffers) {
+             this._vertexBuffers[EE]._rebuild()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4150-L4225` → after: `L1695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1695) · [Before (L4150-L4225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4150-L4225)

```diff
-         }
-       },
-       se = {
-         turnRate: 3,
-         corneringSpeedDamping: .25,
-         gripStrength: 10,
-         gripInFluid: !1
-       },
-       Qe = {
-         Nx: 2.5,
-         fluidDrag: 1,
-         fluidDragHorizontal: 1,
-         fluidDragVertical: 0,
-         gravityMultiplier: 3,
-         width: .25,
-         height: 1.1,
- ... (60 more removed lines; see GitHub link above)
+         }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4227-L4287` → after: `L1697-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1697) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1697-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1697-L1699) · [Before (L4227-L4287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4227-L4287)

```diff
-     }
-     const me = {
-       [Me.f.KART]: {},
-       [Me.f.OFF_ROADER]: Re,
-       [Me.f.CAR]: {
-         Nx: 2.75,
-         gravityMultiplier: 3.5,
-         jumpMultiplier: 2.625,
-         speedMultiplier: 11,
-         fluidSpeedMultiplier: .0367,
-         riderOffset: [0, 0, -.25],
-         effect: {
-           name: "Driving",
-           icon: "Light Blue Car"
-         },
-         horizontalBounciness: .45,
- ... (45 more removed lines; see GitHub link above)
+       setViewport() {
+         let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this._fullscreenViewport;
+         this.engine.setViewport(EE)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4289-L4300` → after: `L1701-L1702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1701-L1702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1701-L1702) · [Before (L4289-L4300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4289-L4300)

```diff
-     };
- 
-     function he(ee) {
-       return {
-         model: "cameraDirection",
-         maxSpeed: ee,
-         minSpeed: .5,
-         pitchAcceleration: .0125,
-         friction: 0,
-         impulseDecayTicks: 100,
-         biasMagnitude: 1.5,
-         excessVelocityBleedPerTick: .5
+       bindBuffers(EE) {
+         this.engine.bindBuffers(this._vertexBuffers, this._indexBuffer, EE)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4302-L4376` → after: `L1704-L1707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1704) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1704-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1704-L1707) · [Before (L4302-L4376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4302-L4376)

```diff
-     }
-     const ue = {
-         gravityMultiplier: 0,
-         width: .5,
-         height: 1.4,
-         canRun: !0,
-         canAutoStep: !0,
-         pose: "gliding",
-         effect: {
-           name: "Gliding",
-           icon: "Gliding"
-         },
-         airborneMode: {
-           activeMovementType: Me.j.GLIDING,
-           durationMs: null,
-           exitsVehicleOnEnd: !1
- ... (59 more removed lines; see GitHub link above)
+       applyEffectWrapper(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         this.engine.setState(!0), this.engine.depthCullingState.depthTest = mE, this.engine.stencilState.stencilTest = XE, this.engine.enableEffect(EE.drawWrapper), this.bindBuffers(EE.effect), EE.onApplyObservable.notifyObservers({})
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4378-L4390` → after: `L1709-L1710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1709-L1710) · [Before (L4378-L4390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4378-L4390)

```diff
-     }
-     const Fe = {
-       [Me.p.ROTATION_1]: {
-         fixedHeading: 0
-       },
-       [Me.p.ROTATION_2]: {
-         fixedHeading: Math.PI / 2
-       },
-       [Me.p.ROTATION_3]: {
-         fixedHeading: Math.PI
-       },
-       [Me.p.ROTATION_4]: {
-         fixedHeading: -Math.PI / 2
+       saveStates() {
+         this._savedStateDepthTest = this.engine.depthCullingState.depthTest, this._savedStateStencilTest = this.engine.stencilState.stencilTest
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4392-L4395` → after: `L1712-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1712-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1712-L1732) · [Before (L4392-L4395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4392-L4395)

```diff
-     };
-     var Se = function(ee) {
-       return ee[ee.Unset = 0] = "Unset", ee[ee.Off = 1] = "Off", ee[ee.On = 2] = "On", ee
-     }(Se || {});
+       restoreStates() {
+         this.engine.depthCullingState.depthTest = this._savedStateDepthTest, this.engine.stencilState.stencilTest = this._savedStateStencilTest
+       }
+       draw() {
+         this.engine.drawElementsType(0, 0, this._indexBufferLength)
+       }
+       _isRenderTargetTexture(EE) {
+         return void 0 !== EE.renderTarget
+       }
+       render(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         if (!EE.effect.isReady()) return;
+         this.saveStates(), this.setViewport();
+         const XE = null === mE ? null : this._isRenderTargetTexture(mE) ? mE.renderTarget : mE;
+         XE && this.engine.bindFramebuffer(XE), this.applyEffectWrapper(EE), this.draw(), XE && this.engine.unBindFramebuffer(XE), this.restoreStates()
+       }
+ ... (5 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4397-L4445` → after: `L1734-L1735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1734-L1735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1734-L1735) · [Before (L4397-L4445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4397-L4445)

```diff
-       constructor(ee, Pe) {
-         this.baseSettings = void 0, this.tierSettings = void 0, this.minSettings = void 0, this.maxSettings = void 0, this.baseBlockLookups = void 0, this.tierBlockLookups = void 0, this.baseSettings = {
-           ...ye.e,
-           ...ee
-         };
-         const Ne = {};
-         for (const ye in Pe) {
-           const ee = Number(ye);
-           Ne[ee] = {
-             ...this.baseSettings,
-             ...Pe[ee]
-           }
-         }
-         this.tierSettings = {
-           ...Ne
-         };
- ... (33 more removed lines; see GitHub link above)
+       static RegisterShaderCodeProcessing(EE, mE) {
+         mE ? CE._CustomShaderCodeProcessing[EE ?? ""] = mE : delete CE._CustomShaderCodeProcessing[EE ?? ""]
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4447-L4448` → after: `L1737-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1737-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1737-L1738) · [Before (L4447-L4448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4447-L4448)

```diff
-       getAllSettingsForTier(ee) {
-         return null === ee ? this.baseSettings : this.tierSettings[ee]
+       static _GetShaderCodeProcessing(EE) {
+         return CE._CustomShaderCodeProcessing[EE] ?? CE._CustomShaderCodeProcessing[""]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4450-L4451` → after: `L1740-L1741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1740-L1741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1740-L1741) · [Before (L4450-L4451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4450-L4451)

```diff
-       getBlockLookupsForTier(ee) {
-         return null === ee ? this.baseBlockLookups : this.tierBlockLookups[ee]
+       get name() {
+         return this.options.name
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4453-L4454` → after: `L1743-L1744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1743) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1743-L1744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1743-L1744) · [Before (L4453-L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4453-L4454)

```diff
-       getMinSetting(ee) {
-         return this.minSettings[ee]
+       set name(EE) {
+         this.options.name = EE
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4456-L4457` → after: `L1746-L1747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1746-L1747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1746-L1747) · [Before (L4456-L4457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4456-L4457)

```diff
-       getMaxSetting(ee) {
-         return this.maxSettings[ee]
+       isReady() {
+         return this._drawWrapper.effect?.isReady() ?? !1
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4459-L4470` → after: `L1749-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1749-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1749-L1819) · [Before (L4459-L4470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4459-L4470)

```diff
-       buildTierLookups(ee, Pe) {
-         const Ne = ee(this.baseSettings),
-           Me = Pe(Ne),
-           qe = {};
-         for (const ye in this.tierSettings) {
-           const Ye = Number(ye),
-             te = ee(this.tierSettings[Ye]);
-           qe[Ye] = te === Ne ? Me : Pe(te)
-         }
-         return {
-           base: Me,
-           tiers: qe
+       get drawWrapper() {
+         return this._drawWrapper
+       }
+       get effect() {
+         return this._drawWrapper.effect
+       }
+       set effect(EE) {
+         this._drawWrapper.effect = EE
+       }
+       constructor(EE) {
+         this.alphaMode = 0, this.onEffectCreatedObservable = new pE.c(void 0, !0), this.onApplyObservable = new pE.c, this._shadersLoaded = !1, this._webGPUReady = !1, this._importPromises = [], this.options = {
+           ...EE,
+           name: EE.name || "effectWrapper",
+           engine: EE.engine,
+           uniforms: EE.uniforms || EE.uniformNames || [],
+           uniformNames: void 0,
+ ... (55 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4474-L4589` → after: `L1855-L1868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1855-L1868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1855-L1868) · [Before (L4474-L4589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4474-L4589)

```diff
- 
-     function je(ee) {
-       return (0, Ye.sc)(ee) ? null : (0, Ye.Z)(qe.j, (Pe => {
-         var Ne;
-         return null !== (Ne = ee[(0, qe.d)(Pe)]) && void 0 !== Ne ? Ne : 1
-       }), Float64Array)
-     }
- 
-     function Ke(ee) {
-       return (0, Ye.sc)(ee) ? null : (0, Ye.Z)(qe.j, (Pe => {
-         const Ne = ee[(0, qe.d)(Pe)];
-         return void 0 === Ne ? Se.Unset : Ne ? Se.On : Se.Off
-       }), Uint8Array)
-     }
-     const ze = {
-       [Me.n.DEFAULT]: new Ze(ye.e, {}),
- ... (100 more removed lines; see GitHub link above)
+     CE.ForceGLSL = !1, CE._CustomShaderCodeProcessing = {}
+   },
+   54424: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => qE
+     });
+     var uE = XE(43025),
+       OE = XE(43048),
+       pE = XE(43020),
+       lE = XE(43034),
+       UE = XE(43110);
+     class DE {
+       constructor(EE, mE, XE, uE) {
+         this.name = EE, this.worldAxisForNormal = mE, this.worldAxisForFileX = XE, this.worldAxisForFileY = uE
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4592-L4790` → after: `L1871-L1936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1871-L1936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1871-L1936) · [Before (L4592-L4790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4592-L4790)

```diff
-     const ne = (Ue = Me.n.CAR, we = Me.f.OFF_ROADER, ze[Ue].getAllSettingsForTier(we));
-     var Ue, we;
-     const Ee = {
-         Boat: {
-           meshItemName: "INTERNAL_MESH_Boat",
-           physicsState: {
-             type: Me.n.BOAT,
-             tier: Me.e.WOOD
-           },
-           validBlockIds: [We, ke],
-           meshSize: 1.2,
-           placeSound: "splash1"
-         },
-         "Obsidian Boat": {
-           meshItemName: "INTERNAL_MESH_Obsidian Boat",
-           physicsState: {
- ... (183 more removed lines; see GitHub link above)
+     class qE {
+       static _NearestPow2Floor(EE) {
+         return EE <= 1 ? 1 : 1 << Math.floor(Math.log2(EE))
+       }
+       static ConvertCubeMapTextureToSphericalPolynomial(EE) {
+         if (!EE.isCube) return null;
+         EE.hXE()?.LJ().flushFramebuffer();
+         const mE = EE.getSize().width,
+           XE = EE._sphericalPolynomialTargetSize,
+           uE = XE > 0 ? this._NearestPow2Floor(XE) : 0,
+           OE = !EE.noMipmap && !0 === EE._texture?.generateMipMaps,
+           pE = uE > 0 && uE < mE && OE,
+           lE = pE ? Math.max(0, Math.round(Math.log2(mE / uE))) : 0,
+           UE = pE ? Math.max(1, Math.floor(mE / Math.pow(2, lE))) : mE,
+           DE = EE.readPixels(0, lE, void 0, !1),
+           qE = EE.readPixels(1, lE, void 0, !1);
+ ... (50 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4817-L4914` → after: `L1940-L1956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1940-L1956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1940-L1956) · [Before (L4817-L4914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4817-L4914)

```diff
-       },
-       Ge = {
-         "Yellow Balloon": {
-           ...ge,
-           physicsState: {
-             type: Me.n.BALLOON,
-             tier: Me.c.YELLOW
-           }
-         },
-         "White Balloon": {
-           ...ge,
-           physicsState: {
-             type: Me.n.BALLOON,
-             tier: Me.c.WHITE
-           }
-         },
- ... (82 more removed lines; see GitHub link above)
+         if (EE instanceof Float32Array) return lE;
+         const qE = new(0, EE.constructor)(pE);
+         for (let CE = 0; CE < pE; CE++) qE[CE] = lE[CE] + .5 | 0;
+         return qE
+       }
+       static ConvertCubeMapToSphericalPolynomial(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
+         const XE = mE > 0 ? this._NearestPow2Floor(mE) : 0;
+         if (XE > 0 && EE.size > XE) {
+           const mE = 5 === EE.format ? 4 : 3,
+             uE = ["right", "left", "up", "down", "front", "back"],
+             OE = {};
+           for (const pE of uE) OE[pE] = this._DownsampleFace(EE[pE], EE.size, XE, mE);
+           EE = {
+             ...EE,
+             ...OE,
+ ... (1 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4916-L4921` → after: `L1958-L1991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1958-L1991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1958-L1991) · [Before (L4916-L4921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4916-L4921)

```diff
-         },
-         "Blue Balloon": {
-           ...ge,
-           physicsState: {
-             type: Me.n.BALLOON,
-             tier: Me.c.BLUE
+         }
+         const uE = new pE.d;
+         let DE = 0;
+         const qE = 2 / EE.size,
+           CE = qE,
+           IE = .5 * qE,
+           cE = IE - 1;
+         for (let pE = 0; pE < 6; pE++) {
+           const mE = this._FileFaces[pE],
+             XE = EE[mE.name];
+           let LE = cE;
+           const ME = 5 === EE.format ? 4 : 3;
+           for (let pE = 0; pE < EE.size; pE++) {
+             let eE = cE;
+             for (let CE = 0; CE < EE.size; CE++) {
+               const cE = mE.worldAxisForFileX.scale(eE).add(mE.worldAxisForFileY.scale(LE)).add(mE.worldAxisForNormal);
+ ... (18 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4923-L4928` → after: `L1993-L2054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L1993-L2054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L1993-L2054) · [Before (L4923-L4928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4923-L4928)

```diff
-         },
-         "Black Balloon": {
-           ...ge,
-           physicsState: {
-             type: Me.n.BALLOON,
-             tier: Me.c.BLACK
+         }
+         const LE = 6 * (4 * Math.PI) / 6 / DE;
+         return uE.scaleInPlace(LE), uE.convertIncidentRadianceToIrradiance(), uE.convertIrradianceToLambertianRadiance(), pE.h.FromHarmonics(uE)
+       }
+     }
+     qE._FileFaces = [new DE("right", new uE.s(1, 0, 0), new uE.s(0, 0, -1), new uE.s(0, -1, 0)), new DE("left", new uE.s(-1, 0, 0), new uE.s(0, 0, 1), new uE.s(0, -1, 0)), new DE("up", new uE.s(0, 1, 0), new uE.s(1, 0, 0), new uE.s(0, 0, 1)), new DE("down", new uE.s(0, -1, 0), ne … [truncated]
+   },
+   54467: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       Dispose: () => oE,
+       DumpData: () => PE,
+       DumpDataAsync: () => AE,
+       DumpFramebuffer: () => eE,
+       DumpTools: () => JE,
+       EncodeImageAsync: () => ME,
+       RegisterDumpTools: () => yE
+ ... (46 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4931-L4935` → after: `L2057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L2057) · [Before (L4931-L4935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4931-L4935)

```diff
-       };
- 
-     function re(ee) {
-       var Pe;
-       return null === ee || void 0 === ee ? null : null !== (Pe = Ge[ee]) && void 0 !== Pe ? Pe : null
+       }()), await IE
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4937-L4941` → after: `L2059-L2072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2059-L2072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L2059-L2072) · [Before (L4937-L4941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4937-L4941)

```diff
-     const Be = {
-         meshAttachment: {
-           size: 3,
-           offset: [0, .72, .3],
-           rotation: [-Math.PI / 2, Math.PI, Math.PI]
+     let LE = (() => {
+       var EE;
+       let mE, XE = [];
+       return EE = class {
+         static async EncodeImageAsync(EE, mE, XE, uE, OE, lE) {
+           const UE = await cE(),
+             DE = UE.dumpEngine;
+           DE.engine.setSize(mE, XE, !0);
+           const qE = DE.engine.createRawTexture(EE, mE, XE, 5, !1, !OE, 1);
+           return DE.renderer.setViewport(), DE.renderer.applyEffectWrapper(DE.wrapper), DE.wrapper.effect._bindTexture("textureSampler", qE), DE.renderer.draw(), qE.dispose(), await new Promise(((EE, mE) => {
+             pE.g.ToBlob(UE.canvas, (XE => {
+               XE ? EE(XE) : mE(new Error("EncodeImageAsync: Failed to convert canvas to blob."))
+             }), uE, lE)
+           }))
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4943-L4971` → after: `L2074-L2113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2074-L2113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L2074-L2113) · [Before (L4943-L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4943-L4971)

```diff
-       },
-       Ce = {
-         "Wood Hang Glider": {
-           ...Be,
-           physicsState: {
-             type: Me.n.GLIDER,
-             tier: Me.i.WOOD
-           }
-         },
-         "Iron Hang Glider": {
-           ...Be,
-           physicsState: {
-             type: Me.n.GLIDER,
-             tier: Me.i.IRON
-           }
-         },
- ... (13 more removed lines; see GitHub link above)
+       }, (() => {
+         const OE = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
+         mE = [CE.g], (0, uE.j)(EE, null, mE, {
+           kind: "method",
+           name: "EncodeImageAsync",
+           static: !0,
+           private: !1,
+           access: {
+             has: EE => "EncodeImageAsync" in EE,
+             get: EE => EE.EncodeImageAsync
+           },
+           metadata: OE
+         }, null, XE), OE && Object.defineProperty(EE, Symbol.metadata, {
+           enumerable: !0,
+           configurable: !0,
+           writable: !0,
+ ... (24 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4973-L4975` → after: `L2115-L2121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2115-L2121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L2115-L2121) · [Before (L4973-L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4973-L4975)

```diff
-       };
-     const fe = new Set(Object.values(Ge).map((ee => ee.physicsState.type))),
-       Ie = new Set(Object.values(Ce).map((ee => ee.physicsState.type)));
+         XE = EE
+       }
+       const cE = await LE.EncodeImageAsync(XE, EE, mE, uE, UE, IE);
+       void 0 !== OE && pE.g.DownloadBlob(cE, OE), cE.type !== uE && DE.d.Warn(`DumpData: The requested mimeType '${uE}' is not supported. The result has mimeType '${cE.type}' instead.`);
+       const ME = await cE.arrayBuffer();
+       return CE ? ME : `data:${uE};base64,${(0,qE.h)(ME)}`
+     }
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4977-L4980` → after: `L2123-L2127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2123-L2127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L2123-L2127) · [Before (L4977-L4980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4977-L4980)

```diff
-     function ie(ee) {
-       return ee === Me.n.DEFAULT || function(ee) {
-         return fe.has(ee) || Ie.has(ee)
-       }(ee)
+     function PE(EE, mE, XE, uE) {
+       let OE = arguments.length > 5 ? arguments[5] : void 0;
+       void 0 !== OE || uE || (OE = ""), AE(EE, mE, XE, arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "image/png", OE, arguments.length > 6 && void 0 !== arguments[6] && arguments[6], arguments.length > 7 && void 0 !== arguments[7] && arguments[7], arguments.len … [truncated]
+         uE && uE(EE)
+       }))
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4983-L4984` → after: `L2130-L2133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2130-L2133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L2130-L2133) · [Before (L4983-L4984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4983-L4984)

```diff
-     function Oe(ee) {
-       return !ie(ee) && ee !== Me.n.SLEEPING
+     function oE() {
+       IE && (IE?.then((EE => {
+         EE.canvas instanceof HTMLCanvasElement && EE.canvas.remove(), EE.dumpEngine && (EE.dumpEngine.engine.dispose(), EE.dumpEngine.renderer.dispose(), EE.dumpEngine.wrapper.dispose())
+       })), IE = null)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4986-L4996` → after: `L2135-L2141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2135-L2141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L2135-L2141) · [Before (L4986-L4996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4986-L4996)

```diff
-   },
-   45251: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => ye,
-       h: () => Ye,
-       k: () => qe,
-       o: () => te
-     });
-     var Me = Ne(465);
-     const qe = ["Snowball", "Snowball Launcher", "Pebble", "Reinforced Pebble", "Ball", "Reinforced Ball", "Mango", "Moonstone Orb", ...Ne(749).s.map((ee => `${ee} Spawn Orb`)), "Fireball", "RPG", "Obby RPG", "Super RPG", "Grenade Launcher", "Iceball", "Bouncy Bomb", "Coconut", " … [truncated]
-       ye = ["Obby RPG"];
+     const JE = {
+       DumpData: PE,
+       DumpDataAsync: AE,
+       DumpFramebuffer: eE,
+       Dispose: oE
+     };
+     let TE = !1;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/363.js` (Changed code · before: `L4998-L5006` → after: `L2143-L2146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171edeR2143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-2dcd5789f7a305d814415d7998ae8b247582e5aabdb10978b848ecd23e171ede) · [After (L2143-L2146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/363.js#L2143-L2146) · [Before (L4998-L5006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/363.js#L4998-L5006)

```diff
-     function Ye(ee) {
-       const Pe = ee.indexOf("|");
-       return -1 === Pe ? {
-         item: ee,
-         clientPredictedThrower: null
-       } : {
-         item: ee.slice(0, Pe),
-         clientPredictedThrower: ee.slice(Pe + 1)
-       }
+     function yE() {
+       if (TE) return;
+       TE = !0;
+       pE.g.DumpData = PE, pE.g.DumpDataAsync = AE, pE.g.DumpFramebuffer = eE
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/364.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/364.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582)

#### 1. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/364.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/364.js#L4-L12)

```diff
-   45348: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => xe,
-       e: () => Me,
-       i: () => se,
-       l: () => qe,
-       p: () => Ye,
-       r: () => te,
-       u: () => le
+   54433: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       _IESTextureLoader: () => UE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L14-L60` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/364.js#L8) · [Before (L14-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/364.js#L14-L60)

```diff
-     const Me = 1.001,
-       qe = .501,
-       ye = .025,
-       Ye = .75,
-       te = .375,
-       le = 1 - (1 - Ye) / (1 - te);
-     const se = .08,
-       Qe = 4;
- 
-     function xe() {
-       const ee = qe,
-         Pe = ye,
-         Ne = ee - Pe / 2,
-         Me = (2 * ee - 2 * Pe) / (2 * Qe - 1),
-         Ye = [];
-       for (const qe of [-Ne, Ne])
- ... (31 more removed lines; see GitHub link above)
+     var uE = XE(43048);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L63` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/364.js#L11) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/364.js#L63)

```diff
-       return Math.floor(ee).toLocaleString("en-US")
+       return EE.split(" ").filter((EE => "" !== EE)).map((EE => parseFloat(EE)))
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L73-L104` → after: `L14-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L14-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/364.js#L14-L17) · [Before (L73-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/364.js#L73-L104)

```diff
-     function Re(ee) {
-       const Pe = ee.split("|")[0];
-       return (0, Me.o)(Pe) ? Pe === Me.e ? "cryo" : "water" : null
-     }
-     const Le = [
-         [1, 0, 0],
-         [-1, 0, 0],
-         [0, 1, 0],
-         [0, -1, 0],
-         [0, 0, 1],
-         [0, 0, -1]
-       ],
-       me = 63;
- 
-     function he(ee) {
-       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
- ... (16 more removed lines; see GitHub link above)
+     function pE(EE, mE, XE) {
+       for (; XE.length !== mE;) {
+         const mE = OE(EE.lines[EE.index++]);
+         XE.push(...mE)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L113-L646` → after: `L22-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L22-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/364.js#L22-L44) · [Before (L113-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/364.js#L113-L646)

```diff
-       return 0 !== (ee.faces & 1 << Ne) && 0 !== (Pe.faces & 1 << (1 ^ Ne)) && (ue(ee.kind) || ue(Pe.kind))
-     }
-     const Xe = (ee, Pe, Ne, Me) => ({
-         input: ee,
-         inputAmount: Me,
-         output: Pe,
-         outputAmount: Ne
-       }),
-       de = {
-         Condenser: {
-           kind: "Condenser",
-           opMs: 2e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [],
-           recipes: [],
- ... (518 more removed lines; see GitHub link above)
+       let OE = 0,
+         pE = 0,
+         lE = 0,
+         UE = 0,
+         DE = 0,
+         qE = 0;
+       for (let uE = 0; uE < EE.numberOfHorizontalAngles - 1; uE++)
+         if (XE < EE.horizontalAngles[uE + 1] || uE === EE.numberOfHorizontalAngles - 2) {
+           pE = uE, lE = EE.horizontalAngles[uE], UE = EE.horizontalAngles[uE + 1];
+           break
+         } for (let uE = 0; uE < EE.numberOfVerticalAngles - 1; uE++)
+         if (mE < EE.verticalAngles[uE + 1] || uE === EE.numberOfVerticalAngles - 2) {
+           OE = uE, DE = EE.verticalAngles[uE], qE = EE.verticalAngles[uE + 1];
+           break
+         } const CE = UE - lE,
+         IE = qE - DE;
+ ... (7 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L650` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/364.js#L48) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/364.js#L650)

```diff
-         this.reshapeOffsets = ue
+         this.supportCascades = !1
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L652-L653` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/364.js#L50-L51) · [Before (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/364.js#L652-L653)

```diff
-       handles(ee) {
-         return null !== Ve(ee)
+       loadCubeData() {
+         throw ".ies not supported in Cube."
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/364.js` (Changed code · before: `L655-L657` → after: `L53-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-cab243eef03507d073e83ff9c7ab69d14629259af11251a85ab5ef0fe6d81582) · [After (L53-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/364.js#L53-L99) · [Before (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/364.js#L655-L657)

```diff
-       affects(ee) {
-         var Pe, Ne;
-         return me.has(null !== (Pe = null === (Ne = Me.e[ee]) || void 0 === Ne ? void 0 : Ne.meta.rootName) && void 0 !== Pe ? Pe : "")
+       loadData(EE, mE, XE) {
+         const uE = function(EE) {
+           const mE = {
+               lines: new TextDecoder("utf-8").decode(EE).split("\n"),
+               index: 0
+             },
+             XE = {
+               version: mE.lines[0],
+               candelaValues: [],
+               horizontalAngles: [],
+               verticalAngles: [],
+               numberOfHorizontalAngles: 0,
+               numberOfVerticalAngles: 0
+             };
+           for (mE.index = 1; mE.lines.length > 0 && !mE.lines[mE.index].includes("TILT=");) mE.index++;
+           mE.lines[mE.index].includes("INCLUDE"), mE.index++;
+ ... (31 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/365.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/365.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/365.js#L4-L12)

```diff
-   45225: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       c: () => He,
-       d: () => Le,
-       h: () => xe,
-       j: () => te,
-       m: () => de,
-       n: () => le,
-       p: () => Re
+   54445: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       _BasisTextureLoader: () => oE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L14-L82` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/365.js#L8-L11) · [Before (L14-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/365.js#L14-L82)

```diff
-     var Me = Ne(9840),
-       qe = Ne(9736);
-     const ye = Me.r.map((ee => {
-         const Pe = (0, Me.l)(ee.source, ee.reach).map((ee => qe.e[ee].id)),
-           Ne = "water" === ee.family;
-         return Object.freeze({
-           name: ee.kind,
-           family: ee.family,
-           reach: ee.reach,
-           stepTicks: Ne ? 5 : 10,
-           slopeDistance: Ne ? 4 : 2,
-           sourceId: qe.e[ee.source].id,
-           fallingId: qe.e[(0, Me.h)(ee.source)].id,
-           flowingIds: Object.freeze(Pe),
-           makesSources: "placedWater" === ee.kind,
-           stillId: qe.e[ee.still].id
- ... (53 more removed lines; see GitHub link above)
+     var uE, OE = XE(43166),
+       pE = XE(42898),
+       lE = XE(54449),
+       UE = XE(42868);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L85-L98` → after: `L14-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L14-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/365.js#L14-L23) · [Before (L85-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/365.js#L85-L98)

```diff
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ve() + 1,
-         Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Me.g,
-         Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Me.e;
-       const qe = new Uint8Array(ee);
-       for (const Me of ye) {
-         const ye = ("water" === Me.family ? 1 : 2) << 4,
-           le = Pe && "water" === Me.family ? Xe : 0,
-           se = ye | le | he(Me.family, Pe);
-         for (const Pe of [Me.stillId, Me.sourceId]) Pe < ee && (qe[Pe] = se);
-         for (const Pe of [Me.fallingId, ...Me.flowingIds]) Pe < ee && (qe[Pe] = Ne ? ye | le | ue | ("flowing" !== (te = Ye.get(Pe)).state ? 0 : 2 + Math.round(12 * te.distance / te.kind.reach)) : se)
-       }
-       var te;
-       return qe
-     }
+       const EE = 0,
+         mE = 1,
+         XE = 2,
+         uE = 3,
+         OE = 6,
+         pE = 8,
+         lE = 9,
+         UE = 10,
+         DE = 14;
+       let qE = null;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/365.js` (Changed code · before: `L100-L103` → after: `L25-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9bR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-a9af1b34d3a6dfb0251f037c95e0c8e6eaac2337b8daeaa0f6271a891a431e9b) · [After (L25-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/365.js#L25-L284) · [Before (L100-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/365.js#L100-L103)

```diff
-     function Ve() {
-       let ee = 0;
-       for (const Pe of ye) ee = Math.max(ee, Pe.stillId, Pe.sourceId, Pe.fallingId, ...Pe.flowingIds);
-       return ee
+       function CE(EE, mE, XE, uE, OE) {
+         const pE = EE.getImageTranscodedSizeInBytes(mE, XE, uE);
+         let lE = new Uint8Array(pE);
+         if (!EE.transcodeImage(lE, mE, XE, uE, 1, 0)) return null;
+         if (OE) {
+           lE = function(EE, mE, XE, uE) {
+             const OE = new Uint16Array(4),
+               pE = new Uint16Array(XE * uE),
+               lE = XE / 4,
+               UE = uE / 4;
+             for (let DE = 0; DE < UE; DE++)
+               for (let uE = 0; uE < lE; uE++) {
+                 const UE = mE + 8 * (DE * lE + uE);
+                 OE[0] = EE[UE] | EE[UE + 1] << 8, OE[1] = EE[UE + 2] | EE[UE + 3] << 8, OE[2] = (2 * (31 & OE[0]) + 1 * (31 & OE[1])) / 3 | (2 * (2016 & OE[0]) + 1 * (2016 & OE[1])) / 3 & 2016 | (2 * (63488 & OE[0]) + 1 * (63488 & OE[1])) / 3 & 63488, OE[3] = (2 * (31 & OE[1]) +  … [truncated]
+                 for (let mE = 0; mE < 4; mE++) {
+                   const lE = EE[UE + 4 + mE];
+ ... (244 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/366.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/366.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L4)

```diff
-   45456: (ee, Pe, Ne) => {
+   54449: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L6-L7)

```diff
-       d: () => Fe,
-       g: () => de
+       e: () => JE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L9-L19` → after: `L8-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L8-L18) · [Before (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L9-L19)

```diff
-     var Me = Ne(43148),
-       qe = Ne(43155),
-       ye = Ne(42938),
-       Ye = Ne(43110),
-       te = Ne(43141),
-       le = Ne(43137),
-       se = Ne(43e3),
-       Qe = Ne(43007),
-       xe = Ne(43251),
-       Re = Ne(43347),
-       Le = Ne(43214);
+     var uE = XE(43073),
+       OE = XE(43078),
+       pE = XE(42877),
+       lE = XE(43025),
+       UE = XE(43068),
+       DE = XE(43063),
+       qE = XE(42929),
+       CE = XE(42941),
+       IE = XE(43183),
+       cE = XE(43258),
+       LE = XE(43134);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L64-L65` → after: `L63-L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L63-L64) · [Before (L64-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L64-L65)

```diff
-     var He = Ne(43561),
-       Xe = Ne(43177);
+     var PE = XE(43425),
+       oE = XE(43094);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L67-L152` → after: `L66-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L66-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L66-L144) · [Before (L67-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L67-L152)

```diff
-         var ee;
-         let Pe, Ne, me, de, Ve, Fe, Se, Ze, je, Ke, ze, We, ke, De = te.d,
-           Je = [],
-           ve = [],
-           pe = [],
-           Ae = [],
-           ne = [],
-           Ue = [],
-           we = [],
-           Ee = [],
-           Te = [],
-           oe = [],
-           ge = [],
-           Ge = [],
-           re = [],
-           Be = [],
- ... (70 more removed lines; see GitHub link above)
+       var EE;
+       let mE, XE, ME, JE, TE, yE, bE, HE, hE, jE, zE, QE, SE, iE = UE.e,
+         sE = [],
+         RE = [],
+         BE = [],
+         fE = [],
+         KE = [],
+         gE = [],
+         WE = [],
+         xE = [],
+         NE = [],
+         FE = [],
+         wE = [],
+         GE = [],
+         vE = [],
+         nE = [],
+ ... (63 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L154-L159` → after: `L146-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L146-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L146-L149) · [Before (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L154-L159)

```diff
-               try {
-                 this._texture = je.createTexture(this.url, te, this._invertY, Ze, le, Ke, ze, this._buffer, void 0, this._format, this._forcedExtension, he, ue, Xe, Ve)
-               } catch (We) {
-                 throw ze("error loading", We), We
-               }
-               Le && (this._buffer = null)
+               const EE = this._texture.onLoadedObservable.add(jE);
+               this._texture.onErrorObservable.add((mE => {
+                 zE(mE.message, mE.exception), this._texture?.onLoadedObservable.remove(EE)
+               }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L162-L177` → after: `L160-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L160-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L160-L195) · [Before (L162-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L162-L177)

```diff
-           updateURL(ee) {
-             let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-               Ne = arguments.length > 2 ? arguments[2] : void 0,
-               Me = arguments.length > 3 ? arguments[3] : void 0;
-             this.url && (this.releaseInternalTexture(), this.W4().markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = ee), this.url = ee, this._buffer = Pe, this._forcedExtension = Me, this.delayLoadState = 4;
-             const qe = this._delayedOnLoad;
-             this._delayedOnLoad = () => {
-               qe ? qe() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), Ne && Ne()
-             }, this.delayLoad()
-           }
-           delayLoad() {
-             if (4 !== this.delayLoadState) return;
-             const ee = this.W4();
-             if (!ee) return;
-             let Pe = this.url;
-             !Pe && (this.name.indexOf("://") > 0 || this.name.startsWith("data:")) && (Pe = this.name), this.delayLoadState = 1, this._texture = this._getFromCache(Pe, this._noMipmap, this.samplingMode, this._invertY, this._useSRGBBuffer, this.isCube), this._texture ? this._delay … [truncated]
+         }
+         updateURL(EE) {
+           let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+             XE = arguments.length > 2 ? arguments[2] : void 0,
+             uE = arguments.length > 3 ? arguments[3] : void 0;
+           this.url && (this.releaseInternalTexture(), this.hXE().markAllMaterialsAsDirty(1, (EE => EE.hasTexture(this)))), this.name && !this.name.startsWith("data:") || (this.name = EE), this.url = EE, this._buffer = mE, this._forcedExtension = uE, this.delayLoadState = 4;
+           const OE = this._delayedOnLoad;
+           this._delayedOnLoad = () => {
+             OE ? OE() : this.onLoadObservable.hasObservers() && this.onLoadObservable.notifyObservers(this), XE && XE()
+           }, this.delayLoad()
+         }
+         delayLoad() {
+           if (4 !== this.delayLoadState) return;
+           const EE = this.hXE();
+           if (!EE) return;
+           let mE = this.url;
+ ... (20 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L179-L180` → after: `L197-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L197-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L197-L210) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L179-L180)

```diff
-           _prepareRowForTextureGeneration(ee, Pe, Ne, Me) {
-             ee *= this._cachedUScale, Pe *= this._cachedVScale, ee -= this.uRotationCenter * this._cachedUScale, Pe -= this.vRotationCenter * this._cachedVScale, Ne -= this.wRotationCenter, Ye.q.TransformCoordinatesFromFloatsToRef(ee, Pe, Ne, this._rowGenerationMatrix, Me), Me.x  … [truncated]
+           this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = lE.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = lE.c.Zero());
+           const XE = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
+           switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMode … [truncated]
+             case EE.PLANAR_MODE:
+               lE.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = thi … [truncated]
+               break;
+             case EE.PROJECTION_MODE: {
+               lE.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
+               const EE = mE.getProjectionMatrix();
+               this._cachedReflectionProjectionMatrixId = EE.updateFlag, EE.multiplyToRef(this._projectionModeMatrix, this._cachedReflectionTextureMatrix);
+               break
+             }
+             default:
+               lE.c.IdentityToRef(this._cachedReflectionTextureMatrix)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L182-L189` → after: `L212-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L212-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L212-L253) · [Before (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L182-L189)

```diff
-           getTextureMatrix() {
-             let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
-             if (this.uOffset === this._cachedUOffset && this.vOffset === this._cachedVOffset && this.uScale * ee === this._cachedUScale && this.vScale === this._cachedVScale && this.uAng === this._cachedUAng && this.vAng === this._cachedVAng && this.wAng === this._cachedWAng && t … [truncated]
-             this._cachedUOffset = this.uOffset, this._cachedVOffset = this.vOffset, this._cachedUScale = this.uScale * ee, this._cachedVScale = this.vScale, this._cachedUAng = this.uAng, this._cachedVAng = this.vAng, this._cachedWAng = this.wAng, this._cachedURotationCenter = thi … [truncated]
-             const Pe = this.W4();
-             if (!Pe) return this._cachedTextureMatrix;
-             const Ne = this._cachedIdentity3x2;
-             return this._cachedIdentity3x2 = this._cachedTextureMatrix.isIdentityAs3x2(), this.optimizeUVAllocation && Ne !== this._cachedIdentity3x2 && Pe.markAllMaterialsAsDirty(1, (ee => ee.hasTexture(this))), this._cachedTextureMatrix
+           return XE && mE.markAllMaterialsAsDirty(1, (EE => EE.hasTexture(this))), this._cachedReflectionTextureMatrix
+         }
+         clone() {
+           const mE = {
+             noMipmap: this._noMipmap,
+             invertY: this._invertY,
+             samplingMode: this.samplingMode,
+             onLoad: void 0,
+             onError: void 0,
+             buffer: this._texture ? this._texture._buffer : void 0,
+             deleteBuffer: this._deleteBuffer,
+             format: this.textureFormat,
+             mimeType: this.mimeType,
+             loaderOptions: this._loaderOptions,
+             creationFlags: this._creationFlags,
+             useSRGBBuffer: this._useSRGBBuffer
+ ... (26 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L191-L207` → after: `L255-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L255-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L255-L263) · [Before (L191-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L191-L207)

```diff
-           getReflectionTextureMatrix() {
-             const Pe = this.W4();
-             if (!Pe) return this._cachedReflectionTextureMatrix;
-             if (this.uOffset === this._cachedReflectionUOffset && this.vOffset === this._cachedReflectionVOffset && this.uScale === this._cachedReflectionUScale && this.vScale === this._cachedReflectionVScale && this.coordinatesMode === this._cachedReflectionCoordinatesMode) {
-               if (this.coordinatesMode !== ee.PROJECTION_MODE) return this._cachedReflectionTextureMatrix;
-               if (this._cachedReflectionProjectionMatrixId === Pe.getProjectionMatrix().updateFlag) return this._cachedReflectionTextureMatrix
-             }
-             this._cachedReflectionTextureMatrix || (this._cachedReflectionTextureMatrix = Ye.c.Zero()), this._projectionModeMatrix || (this._projectionModeMatrix = Ye.c.Zero());
-             const Ne = this._cachedReflectionCoordinatesMode !== this.coordinatesMode;
-             switch (this._cachedReflectionUOffset = this.uOffset, this._cachedReflectionVOffset = this.vOffset, this._cachedReflectionUScale = this.uScale, this._cachedReflectionVScale = this.vScale, this._cachedReflectionCoordinatesMode = this.coordinatesMode, this.coordinatesMo … [truncated]
-               case ee.PLANAR_MODE:
-                 Ye.c.IdentityToRef(this._cachedReflectionTextureMatrix), this._cachedReflectionTextureMatrix[0] = this.uScale, this._cachedReflectionTextureMatrix[5] = this.vScale, this._cachedReflectionTextureMatrix[12] = this.uOffset, this._cachedReflectionTextureMatrix[13] = t … [truncated]
-                 break;
-               case ee.PROJECTION_MODE: {
-                 Ye.c.FromValuesToRef(.5, 0, 0, 0, 0, -.5, 0, 0, 0, 0, 0, 0, .5, .5, 1, 1, this._projectionModeMatrix);
-                 const ee = Pe.getProjectionMatrix();
- ... (1 more removed lines; see GitHub link above)
+           if (mE.isCube && !mE.isRenderTarget) return EE._CubeTextureParser(mE, XE, uE);
+           const OE = void 0 !== mE.internalTextureUniqueId;
+           if (!mE.name && !mE.isRenderTarget && !OE) return null;
+           let pE;
+           if (OE) {
+             const EE = XE.LJ().getLoadedTexturesCache();
+             for (const XE of EE)
+               if (XE.uniqueId === mE.internalTextureUniqueId) {
+                 pE = XE;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L248-L266` → after: `L267-L270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L267-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L267-L270) · [Before (L248-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L248-L266)

```diff
-           dispose() {
-             super.dispose(), this.onLoadObservable.clear(), this._delayedOnLoad = null, this._delayedOnError = null, this._buffer = null
-           }
-           static Parse(Pe, Ne, Me) {
-             if (Pe.customType) {
-               const ee = xe.e.Instantiate(Pe.customType).Parse(Pe, Ne, Me);
-               return Pe.samplingMode && ee.updateSamplingMode && ee._samplingMode && ee._samplingMode !== Pe.samplingMode && ee.updateSamplingMode(Pe.samplingMode), ee
-             }
-             if (Pe.isCube && !Pe.isRenderTarget) return ee._CubeTextureParser(Pe, Ne, Me);
-             const qe = void 0 !== Pe.internalTextureUniqueId;
-             if (!Pe.name && !Pe.isRenderTarget && !qe) return null;
-             let ye;
-             if (qe) {
-               const ee = Ne.IH().getLoadedTexturesCache();
-               for (const Ne of ee)
-                 if (Ne.uniqueId === Pe.internalTextureUniqueId) {
- ... (3 more removed lines; see GitHub link above)
+           const lE = EE => {
+             if (EE && EE._texture && (EE._texture._cachedWrapU = null, EE._texture._cachedWrapV = null, EE._texture._cachedWrapR = null), mE.samplingMode) {
+               const XE = mE.samplingMode;
+               EE && EE.samplingMode !== XE && EE.updateSamplingMode(XE)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L268-L296` → after: `L272-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L272-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L272-L276) · [Before (L268-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L268-L296)

```diff
-             const Ye = ee => {
-               if (ee && ee._texture && (ee._texture._cachedWrapU = null, ee._texture._cachedWrapV = null, ee._texture._cachedWrapR = null), Pe.samplingMode) {
-                 const Ne = Pe.samplingMode;
-                 ee && ee.samplingMode !== Ne && ee.updateSamplingMode(Ne)
-               }
-               if (ee && Pe.animations)
-                 for (let Ne = 0; Ne < Pe.animations.length; Ne++) {
-                   const Me = Pe.animations[Ne],
-                     qe = (0, le.d)("BABYLON.Animation");
-                   qe && ee.animations.push(qe.Parse(Me))
-                 }
-               ee && ee._texture && (qe && !ye && ee._texture._setUniqueId(Pe.internalTextureUniqueId), ee._texture.label = Pe.internalTextureLabel)
-             };
-             return Xe.e.Parse((() => {
-               let qe = !0;
-               if (Pe.noMipmap && (qe = !1), Pe.mirrorPlane) {
- ... (13 more removed lines; see GitHub link above)
+             if (EE && mE.animations)
+               for (let XE = 0; XE < mE.animations.length; XE++) {
+                 const uE = mE.animations[XE],
+                   OE = (0, DE.c)("BABYLON.Animation");
+                 OE && EE.animations.push(OE.Parse(uE))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L298-L321` → after: `L278-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L278-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L278-L304) · [Before (L298-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L298-L321)

```diff
-               if (Pe.isVideo) {
-                 const ye = ee._CreateVideoTexture(Me + (Pe.url || Pe.name), Me + (Pe.src || Pe.url), Ne, qe, Pe.invertY, Pe.samplingMode, Pe.settings || {});
-                 return Ye(ye), ye
-               } {
-                 let te;
-                 if ("string" === typeof Pe.base64String && Pe.base64String && !ye) {
-                   const Me = {
-                       buffer: Pe.base64String,
-                       noMipmap: !qe,
-                       invertY: Pe.invertY,
-                       samplingMode: Pe.samplingMode,
-                       useSRGBBuffer: Pe._useSRGBBuffer ?? !1,
-                       creationFlags: Pe._creationFlags ?? 0,
-                       onLoad: () => {
-                         Ye(te)
-                       }
- ... (8 more removed lines; see GitHub link above)
+             EE && EE._texture && (OE && !pE && EE._texture._setUniqueId(mE.internalTextureUniqueId), EE._texture.label = mE.internalTextureLabel)
+           };
+           return oE.c.Parse((() => {
+             let OE = !0;
+             if (mE.noMipmap && (OE = !1), mE.mirrorPlane) {
+               const uE = EE._CreateMirror(mE.name, mE.renderTargetSize, XE, OE);
+               return uE._waitingRenderList = mE.renderList, uE.mirrorPlane = cE.c.FromArray(mE.mirrorPlane), lE(uE), uE
+             }
+             if (mE.isRenderTarget && !mE.base64String) {
+               let uE = null;
+               if (mE.isCube) {
+                 if (XE.reflectionProbes)
+                   for (let EE = 0; EE < XE.reflectionProbes.length; EE++) {
+                     const uE = XE.reflectionProbes[EE];
+                     if (uE.name === mE.name) return uE.cubeTexture
+                   }
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L329-L518` → after: `L312-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L312-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L312-L331) · [Before (L329-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L329-L518)

```diff
-                     },
-                     internalTexture: ye
-                   };
-                   te = new ee(le, Ne, se)
-                 }
-                 return te
-               }
-             }), Pe, Ne)
-           }
-           static CreateFromBase64String(Pe, Ne, Me, qe, ye) {
-             let Ye = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : ee.TRILINEAR_SAMPLINGMODE;
-             return new ee("data:" + Ne, Me, qe, ye, Ye, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, Pe, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0 … [truncated]
-           }
-           static LoadFromDataString(Pe, Ne, Me) {
-             let qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
-               ye = arguments.length > 4 ? arguments[4] : void 0,
- ... (174 more removed lines; see GitHub link above)
+                     }
+                   },
+                   pE = mE.base64String,
+                   DE = pE.startsWith("data:") ? pE.substring(5) : pE;
+                 UE = EE.CreateFromBase64String("", DE, XE, uE), UE.name = mE.name
+               } else {
+                 let DE;
+                 DE = mE.name && (mE.name.indexOf("://") > 0 || mE.name.startsWith("data:")) ? mE.name : uE + mE.name, mE.url && (mE.url.startsWith("data:") || EE.UseSerializedUrlIfAny) && (DE = mE.url);
+                 const qE = {
+                   noMipmap: !OE,
+                   invertY: mE.invertY,
+                   samplingMode: mE.samplingMode,
+                   useSRGBBuffer: mE._useSRGBBuffer ?? !1,
+                   creationFlags: mE._creationFlags ?? 0,
+                   onLoad: () => {
+                     lE(UE)
+ ... (4 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/366.js` (Changed code · before: `L520-L540` → after: `L333-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-12152c8bba628f5c9d3736b9338950824e43130da720c277cdfd33b7fe86acd3) · [After (L333-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/366.js#L333-L534) · [Before (L520-L540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/366.js#L520-L540)

```diff
-             },
-             metadata: ye
-           }, PP, NP), ye && Object.defineProperty(ee, Symbol.metadata, {
-             enumerable: !0,
-             configurable: !0,
-             writable: !0,
-             value: ye
-           })
-         })(), ee.SerializeBuffers = !0, ee.ForceSerializeBuffers = !1, ee.OnTextureLoadErrorObservable = new ye.b, ee._SerializeInternalTextureUniqueId = !1, ee._CubeTextureParser = (ee, Pe, Ne) => {
-           throw (0, se.m)("CubeTexture")
-         }, ee._CreateMirror = (ee, Pe, Ne, Me) => {
-           throw (0, se.m)("MirrorTexture")
-         }, ee._CreateRenderTargetTexture = (ee, Pe, Ne, Me, qe) => {
-           throw (0, se.m)("RenderTargetTexture")
-         }, ee.NEAREST_SAMPLINGMODE = 1, ee.NEAREST_NEAREST_MIPLINEAR = 8, ee.BILINEAR_SAMPLINGMODE = 2, ee.LINEAR_LINEAR_MIPNEAREST = 11, ee.TRILINEAR_SAMPLINGMODE = 3, ee.LINEAR_LINEAR_MIPLINEAR = 3, ee.NEAREST_NEAREST_MIPNEAREST = 4, ee.NEAREST_LINEAR_MIPNEAREST = 5, ee.NEAREST … [truncated]
-       })(),
- ... (5 more removed lines; see GitHub link above)
+               return UE
+             }
+           }), mE, XE)
+         }
+         static CreateFromBase64String(mE, XE, uE, OE, pE) {
+           let lE = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : EE.TRILINEAR_SAMPLINGMODE;
+           return new EE("data:" + XE, uE, OE, pE, lE, arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : null, arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null, mE, !1, arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : 5, void 0,  … [truncated]
+         }
+         static LoadFromDataString(mE, XE, uE) {
+           let OE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3],
+             pE = arguments.length > 4 ? arguments[4] : void 0,
+             lE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+             UE = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : EE.TRILINEAR_SAMPLINGMODE,
+             DE = arguments.length > 7 && void 0 !== arguments[7] ? arguments[7] : null,
+             qE = arguments.length > 8 && void 0 !== arguments[8] ? arguments[8] : null,
+             CE = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 5,
+ ... (186 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/367.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/367.js` (10 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/367.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/367.js#L4)

```diff
-   46159: (ee, Pe, Ne) => {
+   54470: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L6-L12` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/367.js#L6) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/367.js#L6-L12)

```diff
-       RESET_AFTER_PICK_MS: () => Se,
-       WEBGPU_OFF_RESET_SKIP_VALUES: () => he,
-       chromiumMajorOf: () => Xe,
-       pageGpuClass: () => de,
-       resetStaleWebGpuOff: () => Fe,
-       scheduleWebGpuOffReset: () => je,
-       webGpuOffResetSkip: () => He
+       _HDRTextureLoader: () => CE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L14-L41` → after: `L8-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L8-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/367.js#L8-L75) · [Before (L14-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/367.js#L14-L41)

```diff
-     var Me = Ne(449),
-       qe = Ne(2308),
-       ye = Ne(957),
-       Ye = Ne(99),
-       te = Ne(846),
-       le = Ne(818),
-       se = Ne(822),
-       Qe = Ne(37),
-       xe = Ne(806),
-       Re = Ne(1053),
-       Le = Ne(1051),
-       me = Ne(41311);
-     const he = {
-         override: "skip:override",
-         webgl_holdback: "skip:webgl_holdback",
-         ios: "skip:ios",
- ... (12 more removed lines; see GitHub link above)
+     var uE = XE(43025);
+     class OE {
+       static ConvertPanoramaToCubemap(EE, mE, XE, uE) {
+         let OE, pE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
+           lE = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
+         if (!EE) throw "ConvertPanoramaToCubemap: input cannot be null";
+         if (EE.length != mE * XE * 3) {
+           if (EE.length != mE * XE * 4) throw "ConvertPanoramaToCubemap: input size is wrong";
+           OE = 4
+         } else OE = 3;
+         return {
+           front: this.CreateCubemapTexture(uE, this.FACE_FRONT, EE, mE, XE, pE, lE, OE),
+           back: this.CreateCubemapTexture(uE, this.FACE_BACK, EE, mE, XE, pE, lE, OE),
+           left: this.CreateCubemapTexture(uE, this.FACE_LEFT, EE, mE, XE, pE, lE, OE),
+           right: this.CreateCubemapTexture(uE, this.FACE_RIGHT, EE, mE, XE, pE, lE, OE),
+           up: this.CreateCubemapTexture(uE, this.FACE_UP, EE, mE, XE, pE, lE, OE),
+ ... (52 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L43-L69` → after: `L77-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L77-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/367.js#L77-L80) · [Before (L43-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/367.js#L43-L69)

```diff
-     function He(ee) {
-       if (ee.override()) return "override";
-       if (ee.heldBack()) return "webgl_holdback";
-       const Pe = ee.os();
-       if ("ios" === Pe) return "ios";
-       if ("windows" === Pe) {
-         const Pe = ee.chromiumMajor();
-         if (null !== Pe && Pe <= ue) return "win_old_chromium"
-       }
-       if (!0 === ee.stored(xe.K)) return "intel_gen9";
-       const Ne = ee.stored(xe.N);
-       if (!0 === Ne || ee.oldIntelSeen()) return "old_intel";
-       const Me = ee.stored(xe.I);
-       if ("string" === typeof Me || !0 === Me) return "gpu_class_verdict";
-       if (!0 === ee.stored(xe.T)) return "webgl_family";
-       const qe = ee.gpuClass();
- ... (11 more removed lines; see GitHub link above)
+     function pE(EE, mE, XE, uE, OE, pE) {
+       OE > 0 ? (OE = function(EE, mE) {
+         return mE > 1023 ? EE * Math.pow(2, 1023) * Math.pow(2, mE - 1023) : mE < -1074 ? EE * Math.pow(2, -1074) * Math.pow(2, mE + 1074) : EE * Math.pow(2, mE)
+       }(1, OE - 136), EE[pE + 0] = mE * OE, EE[pE + 1] = XE * OE, EE[pE + 2] = uE * OE) : (EE[pE + 0] = 0, EE[pE + 1] = 0, EE[pE + 2] = 0)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L73-L85` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/367.js#L84-L86) · [Before (L73-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/367.js#L73-L85)

```diff
-       const Ne = null === Pe || void 0 === Pe ? void 0 : Pe.find((ee => {
-         let {
-           brand: Pe
-         } = ee;
-         return "Chromium" === Pe
-       }));
-       if (void 0 !== Ne) {
-         const ee = Number.parseInt(Ne.version, 10);
-         return Number.isFinite(ee) ? ee : null
-       }
-       if (/\b(Firefox|FxiOS|Edge)\//.test(ee)) return null;
-       const Me = /\bChrome\/(\d+)/.exec(ee);
-       return null === Me ? null : Number.parseInt(Me[1], 10)
+       let XE, uE = "";
+       for (let OE = mE; OE < EE.length - mE && (XE = String.fromCharCode(EE[OE]), "\n" != XE); OE++) uE += XE;
+       return uE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L88-L91` → after: `L89-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L89-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/367.js#L89-L109) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/367.js#L88-L91)

```diff
-     function de() {
-       var ee;
-       const Pe = (0, le.n)();
-       return "windows" === (0, Ye.getOperatingSystem)() ? null === Pe ? null : (0, ye.t)(Pe) : (0, ye.p)(null !== (ee = null === Pe || void 0 === Pe ? void 0 : Pe.vendor) && void 0 !== ee ? ee : "")
+     function UE(EE) {
+       let mE = lE(EE, 0);
+       if ("#" != mE[0] || "?" != mE[1]) throw "Bad HDR Format.";
+       let XE = !1,
+         uE = !1,
+         OE = 0;
+       do {
+         OE += mE.length + 1, mE = lE(EE, OE), "FORMAT=32-bit_rle_rgbe" == mE ? uE = !0 : 0 == mE.length && (XE = !0)
+       } while (!XE);
+       if (!uE) throw "HDR Bad header format, unsupported FORMAT";
+       OE += mE.length + 1, mE = lE(EE, OE);
+       const pE = /^-Y (.*) \+X (.*)$/g.exec(mE);
+       if (!pE || pE.length < 3) throw "HDR Bad header format, no size";
+       const UE = parseInt(pE[2]),
+         DE = parseInt(pE[1]);
+       if (UE < 8 || UE > 32767) throw "HDR Bad header format, unsupported size";
+ ... (5 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L95-L128` → after: `L112-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L112-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/367.js#L112-L134) · [Before (L95-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/367.js#L95-L128)

```diff
-     function Fe() {
-       let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
-           override: () => null !== (0, me.M)(),
-           heldBack: () => Re.d,
-           os: Ye.getOperatingSystem,
-           chromiumMajor: () => {
-             var ee;
-             const Pe = null === (ee = navigator.userAgentData) || void 0 === ee ? void 0 : ee.brands;
-             return Xe(navigator.userAgent, Pe)
-           },
-           stored: ee => Qe.k.getItem(ee),
-           oldIntelSeen: se.q,
-           gpuClass: de,
-           androidApp: () => "mobileAndroid" === te.siteUsed,
-           gpuNames: le.n
-         },
- ... (18 more removed lines; see GitHub link above)
+     function DE(EE, mE) {
+       return function(EE, mE) {
+         let XE = mE.height;
+         const uE = mE.width;
+         let OE, lE, UE, DE, CE, IE, cE, LE, ME = mE.dataPosition;
+         const eE = new ArrayBuffer(4 * uE),
+           AE = new Uint8Array(eE),
+           PE = new ArrayBuffer(mE.width * mE.height * 4 * 3),
+           oE = new Float32Array(PE);
+         for (; XE > 0;) {
+           if (OE = EE[ME++], lE = EE[ME++], UE = EE[ME++], DE = EE[ME++], 2 != OE || 2 != lE || 128 & UE || mE.width < 8 || mE.width > 32767) return qE(EE, mE);
+           if ((UE << 8 | DE) != uE) throw "HDR Bad header format, wrong scan line width";
+           for (IE = 0, LE = 0; LE < 4; LE++)
+             for (cE = (LE + 1) * uE; IE < cE;)
+               if (OE = EE[ME++], lE = EE[ME++], OE > 128) {
+                 if (CE = OE - 128, 0 == CE || CE > cE - IE) throw "HDR Bad Format, bad scanline data (run)";
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L130-L132` → after: `L136-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L136-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/367.js#L136-L148) · [Before (L130-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/367.js#L130-L132)

```diff
-         if ("unknown" === Pe) return Pe;
-         if (null !== Pe) return he[Pe];
-         Qe.k.removeItem(Me.jc), (0, Le.c)()
+         return oE
+       }(EE, mE)
+     }
+ 
+     function qE(EE, mE) {
+       let XE = mE.height;
+       const uE = mE.width;
+       let OE, lE, UE, DE, qE, CE = mE.dataPosition;
+       const IE = new ArrayBuffer(mE.width * mE.height * 4 * 3),
+         cE = new Float32Array(IE);
+       for (; XE > 0;) {
+         for (qE = 0; qE < mE.width; qE++) OE = EE[CE++], lE = EE[CE++], UE = EE[CE++], DE = EE[CE++], pE(cE, OE, lE, UE, DE, (mE.height - XE) * uE * 3 + 3 * qE);
+         XE--
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L134-L138` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/367.js#L150) · [Before (L134-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/367.js#L134-L138)

```diff
-       const ye = {
-         at: Pe,
-         reset: qe
-       };
-       return Qe.k.setItem(Me.nc, ye), qe ? "reset" : null
+       return cE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/367.js` (Changed code · before: `L140-L154` → after: `L152-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-ecda723e7a551e9b5d6ba38aa5acc63a8453227b681d37e3e9e4296437438ff0) · [After (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/367.js#L152-L171) · [Before (L140-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/367.js#L140-L154)

```diff
-     const Se = 2e4;
-     let Ze = !1;
- 
-     function je() {
-       Ze || (Ze = !0, setTimeout((() => {
-         try {
-           const ee = Fe();
-           null !== ee && (0, qe.h)({
-             id: "device.webgpu_off_reset",
-             value: ee
-           })
-         } catch (ee) {
-           console.error("The WebGPU setting's off reset failed", ee)
-         }
-       }), Se))
+     OE.FACE_LEFT = [new uE.s(-1, -1, -1), new uE.s(1, -1, -1), new uE.s(-1, 1, -1), new uE.s(1, 1, -1)], OE.FACE_RIGHT = [new uE.s(1, -1, 1), new uE.s(-1, -1, 1), new uE.s(1, 1, 1), new uE.s(-1, 1, 1)], OE.FACE_FRONT = [new uE.s(1, -1, -1), new uE.s(1, -1, 1), new uE.s(1, 1, -1), … [truncated]
+     class CE {
+       constructor() {
+         this.supportCascades = !1
+       }
+       loadCubeData() {
+         throw ".hdr not supported in Cube."
+       }
+       loadData(EE, mE, XE) {
+         const uE = new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength),
+           OE = UE(uE),
+           pE = DE(uE, OE),
+           lE = OE.width * OE.height,
+           qE = new Float32Array(4 * lE);
+         for (let UE = 0; UE < lE; UE += 1) qE[4 * UE] = pE[3 * UE], qE[4 * UE + 1] = pE[3 * UE + 1], qE[4 * UE + 2] = pE[3 * UE + 2], qE[4 * UE + 3] = 1;
+         XE(OE.width, OE.height, mE.generateMipMaps, !1, (() => {
+ ... (4 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/368.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/368.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L4)

```diff
-   55050: (ee, Pe, Ne) => {
+   54475: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L6)

```diff
-       default: () => MM
+       _KTXTextureLoader: () => eE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L8-L59` → after: `L8-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L8-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L8-L38) · [Before (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L8-L59)

```diff
-     var Me = Ne(55056),
-       qe = Ne(55097),
-       ye = Ne(55105),
-       Ye = Ne(64),
-       te = Ne(80),
-       le = Ne(55123),
-       se = Ne(55130),
-       Qe = Ne(7814),
-       xe = Ne(55132),
-       Re = Ne(2610),
-       Le = Ne(55137),
-       me = Ne(55151),
-       he = Ne.n(me),
-       ue = Ne(55107),
-       He = Ne(55115),
-       Xe = Ne(1982),
- ... (36 more removed lines; see GitHub link above)
+     var uE = XE(42898);
+     class OE {
+       constructor(EE, mE) {
+         if (this.data = EE, this.isInvalid = !1, !OE.IsValid(EE)) return this.isInvalid = !0, void uE.d.Error("texture missing KTX identifier");
+         const XE = Uint32Array.BYTES_PER_ELEMENT,
+           pE = new DataView(this.data.buffer, this.data.byteOffset + 12, 13 * XE),
+           lE = 67305985 === pE.getUint32(0, !0);
+         return this.glType = pE.getUint32(1 * XE, lE), this.glTypeSize = pE.getUint32(2 * XE, lE), this.glFormat = pE.getUint32(3 * XE, lE), this.glInternalFormat = pE.getUint32(4 * XE, lE), this.glBaseInternalFormat = pE.getUint32(5 * XE, lE), this.pixelWidth = pE.getUint32(6 *  … [truncated]
+       }
+       uploadLevels(EE, mE) {
+         switch (this.loadType) {
+           case OE.COMPRESSED_2D:
+             this._upload2DCompressedLevels(EE, mE);
+           case OE.TEX_2D:
+           case OE.COMPRESSED_3D:
+           case OE.TEX_3D:
+ ... (15 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L66-L97` → after: `L41-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L41-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L41-L44) · [Before (L66-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L66-L97)

```diff
-       get estimatedHeight() {
-         return -1
-       }
-       ignoreEvent() {
-         return !0
-       }
-     }
- 
-     function fe(ee, Pe) {
-       const Ne = [],
-         Me = [];
-       for (const [, Ye] of ee) {
-         const ee = Pe - Ye.lastMoved < ge;
-         if (Ne.push({
-             pos: Ye.head,
-             decoration: ke.c.widget({
- ... (16 more removed lines; see GitHub link above)
+       static IsValid(EE) {
+         if (EE.byteLength >= 12) {
+           const mE = new Uint8Array(EE.buffer, EE.byteOffset, 12);
+           if (171 === mE[0] && 75 === mE[1] && 84 === mE[2] && 88 === mE[3] && 32 === mE[4] && 49 === mE[5] && 49 === mE[6] && 187 === mE[7] && 13 === mE[8] && 10 === mE[9] && 26 === mE[10] && 10 === mE[11]) return !0
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L118-L284` → after: `L49-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L49-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L49-L55) · [Before (L118-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L118-L284)

```diff
-     const Ie = We.M.define({
-       create: () => ({
-         cursors: new Map,
-         IP: ke.c.none
-       }),
-       update(ee, Pe) {
-         let Ne = ee.cursors,
-           Me = !1;
-         if (Pe.docChanged) {
-           const ee = new Map;
-           for (const [Me, qe] of Ne) ee.set(Me, {
-             ...qe,
-             anchor: Pe.changes.mapPos(qe.anchor, 1),
-             head: Pe.changes.mapPos(qe.head, 1)
-           });
-           Ne = ee, Me = !0
- ... (151 more removed lines; see GitHub link above)
+     OE.HEADER_LEN = 64, OE.COMPRESSED_2D = 0, OE.COMPRESSED_3D = 1, OE.TEX_2D = 2, OE.TEX_3D = 3;
+     class pE {
+       constructor(EE) {
+         this._pendingActions = new Array, this._workerInfos = EE.map((EE => ({
+           workerPromise: Promise.resolve(EE),
+           idle: !0
+         })))
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L286-L341` → after: `L57-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L57-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L57-L76) · [Before (L286-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L286-L341)

```diff
-     }
-     var YP = Ne(5398),
-       tP = Ne(1535);
- 
-     function lP(ee, Pe) {
-       const {
-         t: Ne
-       } = (0, tP.D)();
-       (0, Ze.i)("CodeEditorInsertText", (Me => {
-         let {
-           text: qe,
-           focus: ye
-         } = Me;
-         const Ye = ee.current,
-           te = null !== Ye && void 0 !== Ye && Ye.dom.isConnected ? function(ee, Pe) {
-             if (!eP(ee)) return null;
- ... (40 more removed lines; see GitHub link above)
+       dispose() {
+         for (const EE of this._workerInfos) EE.workerPromise.then((EE => {
+           EE.terminate()
+         }));
+         this._workerInfos.length = 0, this._pendingActions.length = 0
+       }
+       push(EE) {
+         this._executeOnIdleWorker(EE) || this._pendingActions.push(EE)
+       }
+       _executeOnIdleWorker(EE) {
+         for (const mE of this._workerInfos)
+           if (mE.idle) return this._execute(mE, EE), !0;
+         return !1
+       }
+       _execute(EE, mE) {
+         EE.idle = !1, EE.workerPromise.then((XE => {
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L364-L376` → after: `L80-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L80-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L80-L105) · [Before (L364-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L364-L376)

```diff
- 
-     function mP(ee) {
-       return ee < 10 ? Math.round(10 * ee) / 10 : ee < 1e3 ? Math.round(ee) : 100 * Math.round(ee / 100)
-     }
- 
-     function hP(ee) {
-       const Pe = Math.floor(ee / 1e3);
-       return Pe < 60 ? {
-         unit: "s",
-         count: Pe
-       } : {
-         unit: "min",
-         count: Math.floor(Pe / 60)
+     class lE extends pE {
+       constructor(EE, mE) {
+         let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lE.DefaultOptions;
+         super([]), this._maxWorkers = EE, this._createWorkerAsync = mE, this._options = XE
+       }
+       push(EE) {
+         if (!this._executeOnIdleWorker(EE))
+           if (this._workerInfos.length < this._maxWorkers) {
+             const mE = {
+               workerPromise: this._createWorkerAsync(),
+               idle: !1
+             };
+             this._workerInfos.push(mE), this._execute(mE, EE)
+           } else this._pendingActions.push(EE)
+       }
+       _execute(EE, mE) {
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L379-L423` → after: `L108-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L108-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L108-L111) · [Before (L379-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L379-L423)

```diff
-     var uP = Ne(9566),
-       HP = Ne(1590);
- 
-     function XP(ee, Pe) {
-       return (0, tP.z)(HP.h.get().getCurrentLanguageCode(), ee, Pe)
-     }
- 
-     function dP() {
-       return HP.h.get().getCurrentLanguageCode() === HP.d.ENGLISH ? uP.p : new Map
-     }
- 
-     function VP(ee, Pe) {
-       let {
-         agoMs: Ne
-       } = ee;
-       if (null === Ne || Ne < 1e3) return Pe("codeEditorWhatRan:justNow");
- ... (29 more removed lines; see GitHub link above)
+     lE.DefaultOptions = {
+       idleTimeElapsedBeforeRelease: 1e3
+     };
+     var UE, DE, qE, CE = XE(43166);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L426-L474` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L114-L115) · [Before (L426-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L426-L474)

```diff
-       let Ne;
-       return "waiting" === ee.state ? Pe("codeEditorWhatRan:notYet") : (Ne = "running" === ee.state ? Pe("codeEditorWhatRan:running", {
-         count: String(LP(ee.perSecond))
-       }) : 1 === ee.runs ? Pe("codeEditorWhatRan:ranOnce", {
-         ago: VP(ee, Pe)
-       }) : Pe("codeEditorWhatRan:ranTimes", {
-         count: String(ee.runs),
-         ago: VP(ee, Pe)
-       }), Ne = Pe("codeEditorWhatRan:withTotal", {
-         label: Ne,
-         total: SP(ee, Pe)
-       }), ee.errors > 0 ? Pe("codeEditorWhatRan:withErrors", {
-         label: Ne,
-         errors: FP(ee, Pe)
-       }) : Ne)
-     }
- ... (33 more removed lines; see GitHub link above)
+       const XE = mE?.jsDecoderModule || KTX2DECODER;
+       EE && (EE.wasmBaseUrl && (XE.Transcoder.WasmBaseUrl = EE.wasmBaseUrl), EE.wasmUASTCToASTC && (XE.LiteTranscoder_UASTC_ASTC.WasmModuleURL = EE.wasmUASTCToASTC), EE.wasmUASTCToBC7 && (XE.LiteTranscoder_UASTC_BC7.WasmModuleURL = EE.wasmUASTCToBC7), EE.wasmUASTCToRGBA_UNORM &&  … [truncated]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L478-L514` → after: `L119-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L119-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L119-L130) · [Before (L478-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L478-L514)

```diff
-       var Pe;
-       let {
-         source: Ne,
-         now: Me
-       } = ee;
-       const {
-         activity: qe,
-         runs: ye
-       } = Ne.getState();
-       return null === qe || "notStarted" === (null === (Pe = (0, sP.k)(ye)) || void 0 === Pe ? void 0 : Pe.verdict) ? null : function(ee, Pe) {
-         const Ne = Math.max(1, ee.windowMs / 1e3);
-         return ee.callbacks.filter((ee => {
-           let {
-             callback: Pe
-           } = ee;
-           return Pe !== xP.f
- ... (21 more removed lines; see GitHub link above)
+       let mE;
+       "undefined" === typeof EE && "undefined" !== typeof KTX2DECODER && (EE = KTX2DECODER), onmessage = XE => {
+         if (XE.data) switch (XE.data.action) {
+           case "init": {
+             const uE = XE.data.urls;
+             uE && (uE.jsDecoderModule && "undefined" === typeof EE && (importScripts(uE.jsDecoderModule), EE = KTX2DECODER), IE(uE)), XE.data.wasmBinaries && IE(void 0, {
+               ...XE.data.wasmBinaries,
+               jsDecoderModule: EE
+             }), mE = new EE.KTX2Decoder, postMessage({
+               action: "init"
+             });
+             break
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L516-L539` → after: `L132-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L132-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L132-L153) · [Before (L516-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L516-L539)

```diff
-         }))
-       }(qe, Me())
-     }
- 
-     function vP(ee) {
-       return ke.n.fromClass(class {
-         constructor(Pe) {
-           this.view = Pe, this.shown = void 0, this.clearedAt = null, this.unsubscribe = void 0, this.clock = void 0, this.shown = DP(Pe.state.field(kP)), this.unsubscribe = ee.source.subscribe((() => {
-             this.refresh()
-           })), this.clock = window.setInterval((() => {
-             this.refresh()
-           }), KP)
-         }
-         refresh() {
-           let Pe = JP(ee);
-           const Ne = this.view.state.field(kP);
- ... (8 more removed lines; see GitHub link above)
+           case "setDefaultDecoderOptions":
+             EE.KTX2Decoder.DefaultDecoderOptions = XE.data.options;
+             break;
+           case "decode":
+             mE.decode(XE.data.data, XE.data.caps, XE.data.options).then((EE => {
+               const mE = [];
+               for (let XE = 0; XE < EE.mipmaps.length; ++XE) {
+                 const uE = EE.mipmaps[XE];
+                 uE && uE.data && mE.push(uE.data.buffer)
+               }
+               postMessage({
+                 action: "decoded",
+                 success: !0,
+                 decodedData: EE
+               }, mE)
+             })).catch((EE => {
+ ... (6 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L562-L566` → after: `L156-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L156-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L156-L204) · [Before (L562-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L562-L566)

```diff
-       toDOM() {
-         const ee = document.createElement("div");
-         ee.className = "WhatRanWaitingBox";
-         const Pe = document.createElement("strong");
-         return Pe.textContent = this.title, ee.append(Pe, ` ${this.text}`), ee
+     }! function(EE) {
+       EE[EE.ETC1S = 0] = "ETC1S", EE[EE.UASTC4x4 = 1] = "UASTC4x4", EE[EE.RGBA32 = 2] = "RGBA32"
+     }(UE || (UE = {})),
+     function(EE) {
+       EE[EE.ASTC_4X4_RGBA = 0] = "ASTC_4X4_RGBA", EE[EE.ASTC_4x4_RGBA = 0] = "ASTC_4x4_RGBA", EE[EE.BC7_RGBA = 1] = "BC7_RGBA", EE[EE.BC3_RGBA = 2] = "BC3_RGBA", EE[EE.BC1_RGB = 3] = "BC1_RGB", EE[EE.PVRTC1_4_RGBA = 4] = "PVRTC1_4_RGBA", EE[EE.PVRTC1_4_RGB = 5] = "PVRTC1_4_RGB",  … [truncated]
+     }(DE || (DE = {})),
+     function(EE) {
+       EE[EE.COMPRESSED_RGBA_BPTC_UNORM_EXT = 36492] = "COMPRESSED_RGBA_BPTC_UNORM_EXT", EE[EE.COMPRESSED_RGBA_ASTC_4X4_KHR = 37808] = "COMPRESSED_RGBA_ASTC_4X4_KHR", EE[EE.COMPRESSED_RGB_S3TC_DXT1_EXT = 33776] = "COMPRESSED_RGB_S3TC_DXT1_EXT", EE[EE.COMPRESSED_RGBA_S3TC_DXT5_EXT  … [truncated]
+     }(qE || (qE = {}));
+     class LE {
+       static GetDefaultNumWorkers() {
+         return "object" === typeof navigator && navigator.hardwareConcurrency ? Math.min(Math.floor(.5 * navigator.hardwareConcurrency), 4) : 1
+       }
+       static _Initialize(EE) {
+         if (LE._WorkerPoolPromise || LE._DecoderModulePromise) return;
+         const mE = {
+ ... (33 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L568-L593` → after: `L206-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L206-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L206-L255) · [Before (L568-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L568-L593)

```diff
-     }
- 
-     function nP(ee) {
-       let {
-         state: Pe,
-         fresh: Ne,
-         errors: Me
-       } = ee;
-       return `WhatRan-${Pe}${Ne?" WhatRanFresh":""}${Me>0?" WhatRanErrors":""}`
-     }
- 
-     function UP(ee, Pe) {
-       let {
-         translate: Ne,
-         plainWords: Me
-       } = Pe;
- ... (10 more removed lines; see GitHub link above)
+       constructor(EE) {
+         let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : LE.DefaultNumWorkers;
+         this._engine = EE;
+         const XE = "object" === typeof mE && mE.workerPool || LE.WorkerPool;
+         if (XE) LE._WorkerPoolPromise = Promise.resolve(XE);
+         else {
+           "object" === typeof mE ? LE._KTX2DecoderModule = mE?.binariesAndModulesContainer?.jsDecoderModule : "undefined" !== typeof KTX2DECODER && (LE._KTX2DecoderModule = KTX2DECODER);
+           const EE = "number" === typeof mE ? mE : mE.numWorkers ?? LE.DefaultNumWorkers;
+           LE._Initialize(EE)
+         }
+       }
+       async _uploadAsync(EE, mE, XE) {
+         const uE = await this._decodeAsync(EE, XE);
+         this._createTexture(uE, mE, XE)
+       }
+       async _decodeAsync(EE, mE) {
+ ... (34 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L595-L627` → after: `L257-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L257-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L257-L267) · [Before (L595-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L595-L627)

```diff
-         of
-         function(ee, Pe, Ne) {
-           const Me = new Map;
-           for (let qe = ee.topNode.firstChild; null !== qe; qe = qe.nextSibling)
-             for (const ee of QP(qe, Pe)) {
-               const ye = Pe(ee.from, ee.to);
-               Ne.has(ye) && (Me.delete(ye), Me.set(ye, {
-                 callback: ye,
-                 from: qe.from,
-                 to: qe.to
-               }))
-             }
-           return [...Me.values()]
-         }((0, Ee.nb)(ee), Ye, new Set(ye.keys()))) {
-         const Pe = ye.get(se),
-           Me = nP(Pe),
- ... (17 more removed lines; see GitHub link above)
+         if (LE._DecoderModulePromise) {
+           const uE = await LE._DecoderModulePromise;
+           return LE.DefaultDecoderOptions.isDirty && (LE._KTX2DecoderModule.KTX2Decoder.DefaultDecoderOptions = LE.DefaultDecoderOptions._getKTX2DecoderOptions()), await new Promise(((OE, pE) => {
+             uE.decode(EE, XE, mE).then((EE => {
+               OE(EE)
+             })).catch((EE => {
+               pE({
+                 message: EE
+               })
+             }))
+           }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L630-L718` → after: `L271-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L271-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L271-L286) · [Before (L630-L718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L630-L718)

```diff
-       return ke.c.set(le, !0)
-     }
- 
-     function wP(ee) {
-       return We.M.define({
-         create: Pe => UP(Pe, ee),
-         update: (Pe, Ne) => Ne.state.field(kP) !== Ne.startState.field(kP, !1) || Ne.docChanged || (0, Ee.nb)(Ne.state) !== (0, Ee.nb)(Ne.startState) ? UP(Ne.state, ee) : Pe,
-         provide: ee => ke.i.IP.from(ee)
-       })
-     }
-     var EP = Ne(55095);
-     const TP = "#e45649",
-       oP = "#383a42",
-       gP = "#696c77",
-       GP = "#986801",
-       rP = "#e5e5e6",
- ... (73 more removed lines; see GitHub link above)
+       _createTexture(EE, mE, XE) {
+         if ((EE.layerCount ?? 1) > 1) throw new Error("KTX2 container - array textures are not supported by this texture loader.");
+         this._engine._bindTextureDirectly(3553, mE), XE && (XE.transcodedFormat = EE.transcodedFormat, XE.isInGammaSpace = EE.isInGammaSpace, XE.hasAlpha = EE.hasAlpha, XE.transcoderName = EE.transcoderName);
+         let uE = !0;
+         switch (EE.transcodedFormat) {
+           case 32856:
+             mE.type = 0, mE.format = 5;
+             break;
+           case 33321:
+             mE.type = 0, mE.format = 6;
+             break;
+           case 33323:
+             mE.type = 0, mE.format = 7;
+             break;
+           default:
+             mE.format = EE.transcodedFormat, uE = !1
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L720-L782` → after: `L288-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L288-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L288-L292) · [Before (L720-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L720-L782)

```diff
-       }, {
-         dark: !1
-       }),
-       iP = Ee.c.define([{
-         tag: EP.l.keyword,
-         color: "#a626a4"
-       }, {
-         tag: [EP.l.name, EP.l.deleted, EP.l.character, EP.l.propertyName, EP.l.macroName],
-         color: TP
-       }, {
-         tag: [EP.l.function(EP.l.variableName), EP.l.labelName],
-         color: "#4078f2"
-       }, {
-         tag: [EP.l.color, EP.l.constant(EP.l.name), EP.l.standard(EP.l.name)],
-         color: GP
-       }, {
- ... (47 more removed lines; see GitHub link above)
+         if (mE._gammaSpace = EE.isInGammaSpace, mE.generateMipMaps = EE.mipmaps.length > 1, mE.width = EE.mipmaps[0].width, mE.height = EE.mipmaps[0].height, EE.errors) throw new Error("KTX2 container - could not transcode the data. " + EE.errors);
+         for (let OE = 0; OE < EE.mipmaps.length; ++OE) {
+           const XE = EE.mipmaps[OE];
+           if (!XE || !XE.data) throw new Error("KTX2 container - could not transcode one of the image");
+           uE ? (mE.width = XE.width, mE.height = XE.height, this._engine._uploadDataToTextureDirectly(mE, XE.data, 0, OE, void 0, !0)) : this._engine._uploadCompressedDataToTextureDirectly(mE, EE.transcodedFormat, XE.width, XE.height, XE.data, 0, OE)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L784-L850` → after: `L294-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L294-L299) · [Before (L784-L850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L784-L850)

```diff
-       }),
-       PN = [{
-         action: "explain",
-         label: "Explain this"
-       }, {
-         action: "fix",
-         label: "Fix this"
-       }, {
-         action: "change",
-         label: "Change this\u2026"
-       }];
- 
-     function NN(ee, Pe) {
-       return [eN, ye.j.fromClass(class {
-         constructor(ee) {
-           this.view = ee, this.onDown = ee => {
- ... (51 more removed lines; see GitHub link above)
+         mE._extension = ".ktx2", mE.isReady = !0, this._engine._bindTextureDirectly(3553, null)
+       }
+       static IsValid(EE) {
+         if (EE.byteLength >= 12) {
+           const mE = new Uint8Array(EE.buffer, EE.byteOffset, 12);
+           if (171 === mE[0] && 75 === mE[1] && 84 === mE[2] && 88 === mE[3] && 32 === mE[4] && 50 === mE[5] && 48 === mE[6] && 187 === mE[7] && 13 === mE[8] && 10 === mE[9] && 26 === mE[10] && 10 === mE[11]) return !0
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L852-L877` → after: `L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L301) · [Before (L852-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L852-L877)

```diff
-       }(Ne, ee, Pe)))]
-     }
-     var MN = Ne(42265);
-     const qN = /(?:api|console)\s*\.\s*log\s*\(\s*/y,
-       yN = {
-         n: "\n",
-         t: "\t",
-         r: "\r"
-       };
- 
-     function YN(ee, Pe) {
-       const Ne = ee[Pe];
-       let Me = "",
-         qe = !1,
-         ye = Pe + 1;
-       for (; ye < ee.length && ee[ye] !== Ne && ("`" === Ne || "\n" !== ee[ye]);)
- ... (10 more removed lines; see GitHub link above)
+         return !1
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L882-L919` → after: `L306-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L306-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L306-L365) · [Before (L882-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L882-L919)

```diff
-       const Pe = [],
-         Ne = new Map,
-         Me = [];
-       let qe = 1,
-         ye = 0;
-       for (; ye < ee.length;) {
-         const te = ee[ye];
-         if ("\n" === te) qe++, ye++;
-         else if ("/" === te && "/" === ee[ye + 1]) ye = ee.indexOf("\n", ye), ye = -1 === ye ? ee.length : ye;
-         else if ("/" === te && "*" === ee[ye + 1]) {
-           const Pe = ee.indexOf("*/", ye + 2),
-             Ne = -1 === Pe ? ee.length : Pe + 2;
-           qe += ee.slice(ye, Ne).split("\n").length - 1, ye = Ne
-         } else if ("'" === te || '"' === te || "`" === te) {
-           const {
-             end: Pe
- ... (22 more removed lines; see GitHub link above)
+       switch (EE) {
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
+           return 37808;
+         case 37841:
+ ... (44 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L921-L924` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L367-L368) · [Before (L921-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L921-L924)

```diff
-       return {
-         code: ee,
-         logCalls: Pe,
-         closingBrace: Ne
+       get isDirty() {
+         return this._isDirty
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L926-L939` → after: `L370-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L370-L371) · [Before (L926-L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L926-L939)

```diff
-     }
- 
-     function lN(ee, Pe) {
-       const Ne = new RegExp(`^[ \\t]*(?:export[ \\t]+)?(?:(?:const|let|var|function)[ \\t]+|globalThis[ \\t]*\\.[ \\t]*)?${Me=Pe,Me.replace(/[$.*+?^()[\]{}|\\]/g,"\\$&")}[ \\t]*(?:=(?!=)|\\()`, "gm");
-       var Me;
-       const qe = [...ee.matchAll(Ne)];
-       if (1 !== qe.length) return;
-       const {
-         index: ye
-       } = qe[0];
-       return {
-         line: ee.slice(0, ye).split("\n").length,
-         index: ye,
-         end: ye + qe[0][0].length
+       get useRGBAIfASTCBC7NotAvailableWhenUASTC() {
+         return this._useRGBAIfASTCBC7NotAvailableWhenUASTC
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L941-L964` → after: `L373-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L373-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L373-L374) · [Before (L941-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L941-L964)

```diff
-     }
- 
-     function sN(ee, Pe) {
-       var Ne;
-       return null === (Ne = lN(ee, Pe)) || void 0 === Ne ? void 0 : Ne.line
-     }
- 
-     function QN(ee, Pe) {
-       const Ne = lN(ee.code, Pe);
-       if (!Ne) return;
-       const Me = ee.code.indexOf("\n", ee.code.indexOf("\n", Ne.end) + 1),
-         qe = -1 === Me ? ee.code.length : Me;
-       for (const [ye, Ye] of ee.closingBrace)
-         if (ye >= Ne.end && ye < qe) return {
-           from: ye,
-           to: Ye
- ... (8 more removed lines; see GitHub link above)
+       set useRGBAIfASTCBC7NotAvailableWhenUASTC(EE) {
+         this._useRGBAIfASTCBC7NotAvailableWhenUASTC !== EE && (this._useRGBAIfASTCBC7NotAvailableWhenUASTC = EE, this._isDirty = !0)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L966-L1000` → after: `L376-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L376-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L376-L377) · [Before (L966-L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L966-L1000)

```diff
-       if (Ne !== xP.f && !qe.has(Ne)) return;
-       const ye = ee.logCalls.filter((ee => {
-         if (null !== ee.literal && !Pe.startsWith(`"${ee.literal}`)) return !1;
-         for (const [Pe, Me] of qe)
-           if (Pe !== Ne && ee.pos > Me.from && ee.pos < Me.to) return !1;
-         return !0
-       }));
-       return 1 === ye.length ? ye[0].line : void 0
-     }
- 
-     function RN(ee) {
-       var Pe;
-       const Ne = ee.runs.at(-1);
-       return "pending" === (null === Ne || void 0 === Ne ? void 0 : Ne.verdict) ? null : null !== (Pe = null === Ne || void 0 === Ne ? void 0 : Ne.id) && void 0 !== Pe ? Pe : 0
-     }
- 
- ... (19 more removed lines; see GitHub link above)
+       get useRGBAIfOnlyBC1BC3AvailableWhenUASTC() {
+         return this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1002-L1044` → after: `L379-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L379-L380) · [Before (L1002-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1002-L1044)

```diff
-     }
- 
-     function hN(ee) {
-       return ("error" === ee.kind ? 2 : 0) + ("line" === ee.anchor ? 1 : 0)
-     }
- 
-     function uN(ee, Pe, Ne, Me) {
-       var qe;
-       const ye = ee.runs.at(-1),
-         Ye = null !== (qe = null === ye || void 0 === ye ? void 0 : ye.callbacks) && void 0 !== qe ? qe : [],
-         te = new Map,
-         le = ee => {
-           const Pe = te.get(ee.line);
-           te.set(ee.line, Pe ? function(ee, Pe) {
-             const [Ne, Me] = hN(Pe) > hN(ee) || hN(Pe) === hN(ee) && Pe.lastAt >= ee.lastAt ? [Pe, ee] : [ee, Pe];
-             return {
- ... (27 more removed lines; see GitHub link above)
+       set useRGBAIfOnlyBC1BC3AvailableWhenUASTC(EE) {
+         this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC !== EE && (this._useRGBAIfOnlyBC1BC3AvailableWhenUASTC = EE, this._isDirty = !0)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1046-L1065` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L382-L383) · [Before (L1046-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1046-L1065)

```diff
-       return [...te.values()].sort(((ee, Pe) => ee.line - Pe.line))
-     }
- 
-     function HN(ee, Pe) {
-       return (0, tP.z)(HP.h.get().getCurrentLanguageCode(), `codeEditorConsoleNotes:${ee}`, Pe)
-     }
- 
-     function XN(ee, Pe, Ne) {
-       const Me = document.createElement(ee);
-       return Me.className = Pe, Ne.appendChild(Me), Me
-     }
-     class dN {
-       constructor(ee) {
-         this.dom = document.createElement("div"), this.title = void 0, this.value = void 0, this.count = void 0, this.where = void 0, this.stale = void 0, this.raw = void 0, this.rawText = void 0, this.dom.className = "cm-codeNotePopover", this.dom.setAttribute("role", "dialog");
-         const Pe = XN("div", "cm-codeNotePopoverHeader", this.dom);
-         this.title = XN("strong", "cm-codeNotePopoverTitle", Pe);
- ... (4 more removed lines; see GitHub link above)
+       get forceRGBA() {
+         return this._forceRGBA
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1067-L1076` → after: `L385-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L385-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L385-L386) · [Before (L1067-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1067-L1076)

```diff
-       show(ee) {
-         var Pe;
-         const Ne = "error" === ee.kind;
-         this.dom.classList.toggle("cm-codeNotePopoverError", Ne), this.title.textContent = Ne ? ee.text : HN("logTitle"), this.value.hidden = Ne, this.value.textContent = Ne ? "" : ee.text, this.count.hidden = ee.count < 2, this.count.textContent = HN(Ne ? "happened" : "printed", … [truncated]
-           count: String(ee.count)
-         }), this.where.textContent = HN(function(ee) {
-           return "log" === ee.kind ? "whereLog" : "callback" === ee.anchor ? "whereCallback" : ee.emptyValue ? "whereEmpty" : "whereLine"
-         }(ee), {
-           callback: null !== (Pe = ee.callback) && void 0 !== Pe ? Pe : ""
-         }), this.stale.hidden = !ee.stale, this.raw.hidden = !Ne || ee.raw === ee.text, this.rawText.textContent = ee.raw
+       set forceRGBA(EE) {
+         this._forceRGBA !== EE && (this._forceRGBA = EE, this._isDirty = !0)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1078-L1121` → after: `L388-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L388-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L388-L389) · [Before (L1078-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1078-L1121)

```diff
-     }
-     const VN = 3,
-       FN = 250,
-       SN = new WeakMap,
-       ZN = We.L.define(),
-       jN = We.L.define();
- 
-     function KN(ee, Pe, Ne) {
-       return Pe.notes.flatMap((Me => {
-         const qe = function(ee, Pe, Ne) {
-           if (Ne < 1 || Ne > ee.lines) return null;
-           const {
-             from: Me,
-             to: qe
-           } = ee.line(Ne);
-           return {
- ... (28 more removed lines; see GitHub link above)
+       get forceR8() {
+         return this._forceR8
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1123-L1125` → after: `L391-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L391-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L391-L392) · [Before (L1123-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1123-L1125)

```diff
-       eq(ee) {
-         const [Pe, Ne] = [this.note, ee.note];
-         return Pe.line === Ne.line && Pe.kind === Ne.kind && Pe.anchor === Ne.anchor && Pe.text === Ne.text && Pe.count === Ne.count && Pe.stale === Ne.stale
+       set forceR8(EE) {
+         this._forceR8 !== EE && (this._forceR8 = EE, this._isDirty = !0)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1127-L1143` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L394-L395) · [Before (L1127-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1127-L1143)

```diff
-       toDOM() {
-         const {
-           note: ee
-         } = this, Pe = document.createElement("span");
-         Pe.className = `cm-codeNoteChip cm-codeNote-${ee.kind}`, Pe.classList.toggle("cm-codeNoteSomewhere", "callback" === ee.anchor), Pe.classList.toggle("cm-codeNoteStale", ee.stale), Pe.setAttribute("role", "button"), Pe.title = ee.text;
-         const Ne = document.createElement("span");
-         if (Ne.className = "cm-codeNoteChipText", Ne.textContent = function(ee) {
-             return "log" === ee.kind ? ee.text : (0, MN.c)(ee.raw, void 0, !1).text.replace(/^Your code hit an error: /, "")
-           }(ee), Pe.appendChild(Ne), ee.count > 1) {
-           const Ne = document.createElement("span");
-           Ne.className = "cm-codeNoteChipCount", Ne.textContent = `\xd7${ee.count}`, Pe.appendChild(Ne)
-         }
-         return Pe.addEventListener("mousedown", (ee => {
-           ee.preventDefault()
-         })), Pe.addEventListener("click", (() => {
-           this.toggle(ee.line)
- ... (1 more removed lines; see GitHub link above)
+       get forceRG8() {
+         return this._forceRG8
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1145-L1148` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L397-L398) · [Before (L1145-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1145-L1148)

```diff
-     }
-     class kN extends ke.j {
-       constructor(ee) {
-         super(), this.note = ee
+       set forceRG8(EE) {
+         this._forceRG8 !== EE && (this._forceRG8 = EE, this._isDirty = !0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1150-L1152` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L400-L401) · [Before (L1150-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1150-L1152)

```diff
-       eq(ee) {
-         var Pe, Ne, Me, qe, ye, Ye;
-         return (null === (Pe = this.note) || void 0 === Pe ? void 0 : Pe.kind) === (null === (Ne = ee.note) || void 0 === Ne ? void 0 : Ne.kind) && (null === (Me = this.note) || void 0 === Me ? void 0 : Me.anchor) === (null === (qe = ee.note) || void 0 === qe ? void 0 : qe.anchor … [truncated]
+       get bypassTranscoders() {
+         return this._bypassTranscoders
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1154-L1159` → after: `L403-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L403-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L403-L404) · [Before (L1154-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1154-L1159)

```diff
-       toDOM() {
-         const ee = document.createElement("span"),
-           {
-             note: Pe
-           } = this;
-         return ee.className = Pe ? `cm-codeNoteDot cm-codeNote-${Pe.kind}` : "cm-codeNoteDot", ee.classList.toggle("cm-codeNoteSomewhere", "callback" === (null === Pe || void 0 === Pe ? void 0 : Pe.anchor)), ee.classList.toggle("cm-codeNoteStale", !0 === (null === Pe || void 0 == … [truncated]
+       set bypassTranscoders(EE) {
+         this._bypassTranscoders !== EE && (this._bypassTranscoders = EE, this._isDirty = !0)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1161-L1258` → after: `L406-L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L406-L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L406-L416) · [Before (L1161-L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1161-L1258)

```diff
-     }
- 
-     function DN(ee, Pe, Ne) {
-       var Me;
-       if (!Pe.errors && !Pe.logs) return [];
-       const qe = null !== (Me = SN.get(Ne)) && void 0 !== Me ? Me : new Map;
-       SN.set(Ne, qe);
-       const ye = We.M.define({
-           create(Me) {
-             const ye = Ne.getState(),
-               Ye = RN(ye),
-               te = qe.get(ee),
-               le = {
-                 ran: Me.doc,
-                 changes: We.ChangeSet.empty(Me.doc.length),
-                 lostEdits: !1
- ... (82 more removed lines; see GitHub link above)
+       _getKTX2DecoderOptions() {
+         if (!this._isDirty) return this._ktx2DecoderOptions;
+         this._isDirty = !1;
+         const EE = {};
+         return void 0 !== this._useRGBAIfASTCBC7NotAvailableWhenUASTC && (EE.useRGBAIfASTCBC7NotAvailableWhenUASTC = this._useRGBAIfASTCBC7NotAvailableWhenUASTC), void 0 !== this._forceRGBA && (EE.forceRGBA = this._forceRGBA), void 0 !== this._forceR8 && (EE.forceR8 = this._force … [truncated]
+           UASTC: {
+             transcodeFormat: [DE.BC1_RGB, DE.BC3_RGBA],
+             yes: {
+               transcodeFormat: DE.RGBA32,
+               engineFormat: 32856,
+               roundToMultiple4: !1
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1261-L1428` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L419) · [Before (L1261-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1261-L1428)

```diff
-         }, Ye.set(ee, Pe)), Pe
-       }
-       const le = ke.n.fromClass(class {
-         constructor(ee) {
-           this.view = ee, this.IP = void 0, this.timer = null, this.unsubscribe = void 0, this.toggle = ee => {
-             const Pe = this.view.state.field(ye).openLine;
-             this.view.dispatch({
-               effects: jN.of(Pe === ee ? null : ee)
-             })
-           }, this.IP = this.chips(), this.unsubscribe = Ne.subscribe((() => {
-             this.schedule()
-           }))
-         }
-         update(Pe) {
-           const Ne = Pe.state.field(ye);
-           (Pe.docChanged || Pe.viewportChanged || Pe.startState.field(ye) !== Ne) && (this.IP = this.chips()), Pe.docChanged && this.schedule(), qe.set(ee, Ne)
- ... (152 more removed lines; see GitHub link above)
+         }), this._ktx2DecoderOptions = EE, EE
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/368.js` (Changed code · before: `L1433-L1618` → after: `L424-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-efed9bc6132a6f8a0942ce0ba8bdc8298d1e5c3816bdb84b8c57c77a87f566c3) · [After (L424-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/368.js#L424-L450) · [Before (L1433-L1618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/368.js#L1433-L1618)

```diff
-         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((ee => {
-           for (const Me of ee) {
-             var Pe, Ne;
-             if (Me.isIntersecting) null === (Pe = this.observer) || void 0 === Pe || Pe.unobserve(Me.target), null === (Ne = this.callbacks.get(Me.target)) || void 0 === Ne || Ne()
-           }
-         })), this.whenVisible = (ee, Pe) => {
-           this.observer ? (this.callbacks.set(ee, Pe), this.observer.observe(ee)) : Pe()
-         }
-       }
-       disconnect() {
-         var ee;
-         null === (ee = this.observer) || void 0 === ee || ee.disconnect()
-       }
-     }
-     var wN = Ne(1411);
-     const EN = new Set(["(", "{", "[", "<"]),
- ... (170 more removed lines; see GitHub link above)
+         this.supportCascades = !1
+       }
+       loadCubeData(EE, mE, XE, uE) {
+         if (Array.isArray(EE)) return;
+         mE._invertVScale = !mE.invertY;
+         const pE = mE.LJ(),
+           lE = new OE(EE, 6),
+           UE = ME(lE.glInternalFormat);
+         null !== UE ? (mE.format = UE, mE._useSRGBBuffer = pE._getUseSRGBBuffer(!0, !mE.generateMipMaps), mE._gammaSpace = !0) : mE.format = lE.glInternalFormat;
+         const DE = lE.numberOfMipmapLevels > 1 && mE.generateMipMaps;
+         pE._unpackFlipY(!0), lE.uploadLevels(mE, mE.generateMipMaps), mE.width = lE.pixelWidth, mE.height = lE.pixelHeight, pE._setCubeMapTextureParams(mE, DE, lE.numberOfMipmapLevels - 1), mE.isReady = !0, mE.onLoadedObservable.notifyObservers(mE), mE.onLoadedObservable.clear(), … [truncated]
+       }
+       loadData(EE, mE, XE, pE) {
+         if (OE.IsValid(EE)) {
+           mE._invertVScale = !mE.invertY;
+           const uE = new OE(EE, 1),
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/369.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/369.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L4-L12)

```diff
-   55056: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       d: () => pP,
-       e: () => jP,
-       i: () => XP,
-       j: () => le,
-       m: () => AP,
-       p: () => se,
-       r: () => RP
+   54477: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       _TGATextureLoader: () => UE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L14-L15813` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L8) · [Before (L14-L15813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L14-L15813)

```diff
-     var Me = Ne(55060),
-       qe = Ne(55064),
-       ye = Ne(55088);
-     class Ye {
-       constructor(ee, Pe, Ne, Me) {
-         this.state = ee, this.pos = Pe, this.explicit = Ne, this.view = Me, this.abortListeners = [], this.abortOnDocChange = !1
-       }
-       tokenBefore(ee) {
-         let Pe = (0, ye.nb)(this.state).resolveInner(this.pos, -1);
-         for (; Pe && ee.indexOf(Pe.name) < 0;) Pe = Pe.parent;
-         return Pe ? {
-           from: Pe.from,
-           to: this.pos,
-           text: this.state.sliceDoc(Pe.from, this.pos),
-           type: Pe.type
-         } : null
- ... (15784 more removed lines; see GitHub link above)
+     var uE = XE(42898);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L15816-L15825` → after: `L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L11) · [Before (L15816-L15825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L15816-L15825)

```diff
-       let Pe, Ne = ee.scrollDOM.clientHeight < ee.scrollDOM.scrollHeight - 2,
-         Me = 0,
-         qe = 0;
-       if (Ne) {
-         for (let Pe of ee.state.facet(te.i.scrollMargins)) {
-           let Ne = Pe(ee);
-           (null === Ne || void 0 === Ne ? void 0 : Ne.top) && (Me = Math.max(null === Ne || void 0 === Ne ? void 0 : Ne.top, Me)), (null === Ne || void 0 === Ne ? void 0 : Ne.bottom) && (qe = Math.max(null === Ne || void 0 === Ne ? void 0 : Ne.bottom, qe))
-         }
-         Pe = ee.scrollDOM.clientHeight - Me - qe
-       } else Pe = (ee.dom.ownerDocument.defaultView || window).innerHeight;
+       let mE = 0;
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L15827-L15830` → after: `L13-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L13-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L13-L23) · [Before (L15827-L15830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L15827-L15830)

```diff
-         marginTop: Me,
-         marginBottom: qe,
-         selfScroll: Ne,
-         height: Math.max(ee.defaultLineHeight, Pe - 5)
+         id_length: EE[mE++],
+         colormap_type: EE[mE++],
+         image_type: EE[mE++],
+         colormap_index: EE[mE++] | EE[mE++] << 8,
+         colormap_length: EE[mE++] | EE[mE++] << 8,
+         colormap_size: EE[mE++],
+         origin: [EE[mE++] | EE[mE++] << 8, EE[mE++] | EE[mE++] << 8],
+         width: EE[mE++] | EE[mE++] << 8,
+         height: EE[mE++] | EE[mE++] << 8,
+         pixel_size: EE[mE++],
+         flags: EE[17]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L15835-L15872` → after: `L28-L37`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L28-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L28-L37) · [Before (L15835-L15872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L15835-L15872)

```diff
-       let Ne, Me = NP(ee),
-         {
-           state: qe
-         } = ee,
-         ye = ge(qe.selection, (Ne => Ne.empty ? ee.moveVertically(Ne, Pe, Me.height) : Be(Ne, Pe)));
-       if (ye.eq(qe.selection)) return !1;
-       if (Me.selfScroll) {
-         let Pe = ee.coordsAtPos(qe.selection.main.head),
-           Ye = ee.scrollDOM.getBoundingClientRect(),
-           le = Ye.top + Me.marginTop,
-           se = Ye.bottom - Me.marginBottom;
-         Pe && Pe.top > le && Pe.bottom < se && (Ne = te.i.scrollIntoView(ye.main.head, {
-           y: "start",
-           yMargin: Pe.top - le
-         }))
-       }
- ... (22 more removed lines; see GitHub link above)
+       if (mE.length < 19) return void uE.d.Error("Unable to load TGA file - Not enough data to contain header");
+       let XE = 18;
+       const pE = OE(mE);
+       if (pE.id_length + XE > mE.length) return void uE.d.Error("Unable to load TGA file - Not enough data");
+       XE += pE.id_length;
+       let UE, DE = !1,
+         qE = !1,
+         CE = !1;
+       switch (pE.image_type) {
+         case 9:
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L15874-L16090` → after: `L39-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L39-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L39-L49) · [Before (L15874-L16090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L15874-L16090)

```diff
-           let ye = qe.start.from == Pe.head ? qe.end.to : qe.end.from;
-           return Ne ? Ye.q.range(Pe.anchor, ye) : Ye.q.cursor(ye)
-         }));
-       return !!Me && (Pe(Ge(ee, qe)), !0)
-     }
- 
-     function lP(ee, Pe) {
-       let Ne = ge(ee.state.selection, (ee => {
-         let Ne = Pe(ee);
-         return Ye.q.range(ee.anchor, Ne.head, Ne.goalColumn, Ne.bidiLevel || void 0, Ne.assoc)
-       }));
-       return !Ne.eq(ee.state.selection) && (ee.dispatch(Ge(ee.state, Ne)), !0)
-     }
- 
-     function sP(ee, Pe) {
-       return lP(ee, (Ne => ee.moveByChar(Ne, Pe)))
- ... (201 more removed lines; see GitHub link above)
+         case 1:
+           qE = !0;
+           break;
+         case 10:
+           DE = !0;
+         case 2:
+           break;
+         case 11:
+           DE = !0;
+         case 3:
+           CE = !0
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L16092-L16162` → after: `L51-L66`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L51-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L51-L66) · [Before (L16092-L16162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L16092-L16162)

```diff
-       return !!Me.length && (Pe(ee.update({
-         changes: Me,
-         scrollIntoView: !0,
-         selection: Ye.q.create(qe, ee.selection.mainIndex),
-         userEvent: "move.line"
-       })), !0)
-     }
- 
-     function AP(ee, Pe, Ne) {
-       if (ee.readOnly) return !1;
-       let Me = [];
-       for (let ye of vP(ee)) Ne ? Me.push({
-         from: ye.from,
-         insert: ee.doc.slice(ye.from, ye.to) + ee.lineBreak
-       }) : Me.push({
-         from: ye.to,
- ... (55 more removed lines; see GitHub link above)
+       const IE = pE.pixel_size >> 3,
+         cE = pE.width * pE.height * IE;
+       let LE, ME, eE, AE, PE, oE, JE;
+       if (qE && (LE = mE.subarray(XE, XE += pE.colormap_length * (pE.colormap_size >> 3))), DE) {
+         let EE, uE, OE;
+         UE = new Uint8Array(cE);
+         let pE = 0;
+         const lE = new Uint8Array(IE);
+         for (; XE < cE && pE < cE;)
+           if (EE = mE[XE++], uE = 1 + (127 & EE), 128 & EE) {
+             for (OE = 0; OE < IE; ++OE) lE[OE] = mE[XE++];
+             for (OE = 0; OE < uE; ++OE) UE.set(lE, pE + OE * IE);
+             pE += IE * uE
+           } else {
+             for (uE *= IE, OE = 0; OE < uE; ++OE) UE[pE + OE] = mE[XE++];
+             pE += uE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L16164-L16168` → after: `L68-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L68-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L68-L81) · [Before (L16164-L16168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L16164-L16168)

```diff
-         }));
-         return Me(Ne.update(qe, {
-           scrollIntoView: !0,
-           userEvent: "input"
-         })), !0
+       } else UE = mE.subarray(XE, XE + (qE ? pE.width * pE.height : cE));
+       switch ((48 & pE.flags) >> 4) {
+         default:
+         case 2:
+           ME = 0, AE = 1, JE = pE.width, eE = 0, PE = 1, oE = pE.height;
+           break;
+         case 0:
+           ME = 0, AE = 1, JE = pE.width, eE = pE.height - 1, PE = -1, oE = -1;
+           break;
+         case 3:
+           ME = pE.width - 1, AE = -1, JE = -1, eE = 0, PE = 1, oE = pE.height;
+           break;
+         case 1:
+           ME = pE.width - 1, AE = -1, JE = -1, eE = pE.height - 1, PE = -1, oE = -1
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L16171-L16857` → after: `L87-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L87-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L87-L155) · [Before (L16171-L16857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L16171-L16857)

```diff
- 
-     function wP(ee, Pe) {
-       let Ne = -1;
-       return ee.changeByRange((Me => {
-         let qe = [];
-         for (let Ye = Me.from; Ye <= Me.to;) {
-           let ye = ee.doc.lineAt(Ye);
-           ye.number > Ne && (Me.empty || Me.to > ye.from) && (Pe(ye, qe, Me), Ne = ye.number), Ye = ye.to + 1
-         }
-         let ye = ee.changes(qe);
-         return {
-           changes: qe,
-           range: Ye.q.range(ye.mapPos(Me.anchor, 1), ye.mapPos(Me.head, 1))
-         }
-       }))
-     }
- ... (671 more removed lines; see GitHub link above)
+     const lE = {
+       GetTGAHeader: OE,
+       UploadContent: pE,
+       _getImageData8bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+         const qE = XE,
+           CE = mE,
+           IE = EE.width,
+           cE = EE.height;
+         let LE, ME, eE, AE = 0;
+         const PE = new Uint8Array(IE * cE * 4);
+         for (eE = uE; eE !== pE; eE += OE)
+           for (ME = lE; ME !== DE; ME += UE, AE++) LE = qE[AE], PE[4 * (ME + IE * eE) + 3] = 255, PE[4 * (ME + IE * eE) + 2] = CE[3 * LE + 0], PE[4 * (ME + IE * eE) + 1] = CE[3 * LE + 1], PE[4 * (ME + IE * eE) + 0] = CE[3 * LE + 2];
+         return PE
+       },
+       _getImageData16bits: function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+         const qE = XE,
+ ... (53 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L16859` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L157) · [Before (L16859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L16859)

```diff
-     }
+     };
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L16862-L16875` → after: `L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L160) · [Before (L16862-L16875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L16862-L16875)

```diff
-         this.interval = null, this.latches = new Set
-       }
-       add(ee) {
-         this.latches.add(ee), this.start()
-       }
-       remove(ee) {
-         this.latches.delete(ee), 0 === this.latches.size && this.stop()
-       }
-       start() {
-         null === this.interval && (this.interval = setInterval((() => {
-           this.latches.forEach((ee => {
-             ee.tR(), ee.isDone && this.remove(ee)
-           }))
-         }), 1))
+         this.supportCascades = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L16877-L16878` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L162-L163) · [Before (L16877-L16878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L16877-L16878)

```diff
-       stop() {
-         null !== this.interval && (clearInterval(this.interval), this.interval = null)
+       loadCubeData() {
+         throw ".env not supported in Cube."
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L16880-L16934` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L165-L168) · [Before (L16880-L16934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L16880-L16934)

```diff
-     }
-     var uN = null,
-       HN = Ye.e.define(),
-       XN = [];
- 
-     function dN(ee) {
-       var {
-         value: Pe,
-         selection: Ne,
-         onChange: Me,
-         onStatistics: qe,
-         onCreateEditor: le,
-         onUpdate: se,
-         extensions: Qe = XN,
-         autoFocus: xe,
-         theme: Re = "light",
- ... (39 more removed lines; see GitHub link above)
+       loadData(EE, mE, XE) {
+         const uE = new Uint8Array(EE.buffer, EE.byteOffset, EE.byteLength),
+           lE = OE(uE);
+         XE(lE.width, lE.height, mE.generateMipMaps, !1, (() => {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/369.js` (Changed code · before: `L16936-L17226` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-dce5ed9b99d3e88303476beee9a8eebcda807bb3b8edf65aa3bf18562283fbc9) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/369.js#L170) · [Before (L16936-L17226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/369.js#L16936-L17226)

```diff
-         }
-         qe && qe((ee => ({
-           line: ee.state.doc.lineAt(ee.state.selection.main.from),
-           lineCount: ee.state.doc.lines,
-           lineBreak: ee.state.lineBreak,
-           length: ee.state.doc.length,
-           readOnly: ee.state.readOnly,
-           tabSize: ee.state.tabSize,
-           selection: ee.state.selection,
-           selectionAsSingle: ee.state.selection.asSingle().main,
-           FR: ee.state.selection.FR,
-           selectionCode: ee.state.sliceDoc(ee.state.selection.main.from, ee.state.selection.main.to),
-           selections: ee.state.selection.FR.map((Pe => ee.state.sliceDoc(Pe.from, Pe.to))),
-           selectedText: ee.state.selection.FR.some((ee => !ee.empty))
-         }))(ee))
-       })), we = function(ee) {
- ... (275 more removed lines; see GitHub link above)
+         }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/370.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/370.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87)

#### 1. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L4-L28` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L7) · [Before (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L4-L28)

```diff
-   55060: (ee, Pe, Ne) => {
-     Ne.d(Pe, {
-       e: () => XP,
-       i: () => ve,
-       ChangeSet: () => pe,
-       m: () => DP,
-       q: () => ge,
-       u: () => AP,
-       y: () => Be,
-       B: () => Je,
-       D: () => qP,
-       H: () => gP,
-       E: () => GP,
-       I: () => UP,
-       L: () => FP,
-       M: () => ae,
- ... (9 more removed lines; see GitHub link above)
+   54479: (EE, mE, XE) => {
+     XE.r(mE), XE.d(mE, {
+       ReadExrDataAsync: () => Im,
+       _ExrTextureLoader: () => Cm
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L30-L31` → after: `L9-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L9-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L9-L26) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L30-L31)

```diff
-     let Me = [],
-       qe = [];
+     var uE = XE(42898),
+       OE = XE(43048),
+       pE = XE(43145);
+     const lE = 4,
+       UE = 4,
+       DE = 1,
+       qE = 2,
+       CE = 8,
+       IE = 65536,
+       cE = IE >> 3,
+       LE = 14,
+       ME = 65537,
+       eE = 1 << LE,
+       AE = eE - 1,
+       PE = 59,
+       oE = 63,
+ ... (2 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L33-L43` → after: `L28-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L28-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L28-L33) · [Before (L33-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L33-L43)

```diff
-     function ye(ee) {
-       if (ee < 768) return !1;
-       for (let Pe = 0, Ne = Me.length;;) {
-         let ye = Pe + Ne >> 1;
-         if (ee < Me[ye]) Ne = ye;
-         else {
-           if (!(ee >= qe[ye])) return !0;
-           Pe = ye + 1
-         }
-         if (Pe == Ne) return !1
-       }
+     function bE(EE, mE) {
+       const XE = new Uint8Array(EE);
+       let uE = 0;
+       for (; 0 != XE[mE.value + uE];) uE += 1;
+       const OE = (new TextDecoder).decode(XE.slice(mE.value, mE.value + uE));
+       return mE.value = mE.value + uE + 1, OE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L55` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L37-L38) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L55)

```diff
-       return (!(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2] ? se : Qe)(ee, Pe, !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
+       const XE = EE.getInt32(mE.value, !0);
+       return mE.value += lE, XE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L58-L76` → after: `L41-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L41-L43) · [Before (L58-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L58-L76)

```diff
-     function se(ee, Pe, Ne) {
-       if (Pe == ee.length) return Pe;
-       Pe && Re(ee.charCodeAt(Pe)) && Le(ee.charCodeAt(Pe - 1)) && Pe--;
-       let Me = xe(ee, Pe);
-       for (Pe += me(Me); Pe < ee.length;) {
-         let qe = xe(ee, Pe);
-         if (Me == te || qe == te || Ne && ye(qe)) Pe += me(qe), Me = qe;
-         else {
-           if (!Ye(qe)) break;
-           {
-             let Ne = 0,
-               Me = Pe - 2;
-             for (; Me >= 0 && Ye(xe(ee, Me));) Ne++, Me -= 2;
-             if (Ne % 2 == 0) break;
-             Pe += 2
-           }
- ... (3 more removed lines; see GitHub link above)
+     function hE(EE, mE) {
+       const XE = EE.getUint32(mE.value, !0);
+       return mE.value += lE, XE
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L79-L85` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L46-L48) · [Before (L79-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L79-L85)

```diff
-     function Qe(ee, Pe, Ne) {
-       for (; Pe > 0;) {
-         let Me = se(ee, Pe - 2, Ne);
-         if (Me < Pe) return Me;
-         Pe--
-       }
-       return 0
+     function jE(EE, mE) {
+       const XE = EE.getUint8(mE.value);
+       return mE.value += DE, XE
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L89-L92` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L52-L53) · [Before (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L89-L92)

```diff
-       let Ne = ee.charCodeAt(Pe);
-       if (!Le(Ne) || Pe + 1 == ee.length) return Ne;
-       let Me = ee.charCodeAt(Pe + 1);
-       return Re(Me) ? Me - 56320 + (Ne - 55296 << 10) + 65536 : Ne
+       const XE = EE.getUint16(mE.value, !0);
+       return mE.value += qE, XE
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L95-L96` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L56-L58) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L95-L96)

```diff
-     function Re(ee) {
-       return ee >= 56320 && ee < 57344
+     function QE(EE, mE) {
+       const XE = EE[mE.value];
+       return mE.value += DE, XE
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L99-L100` → after: `L61-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L61-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L61-L63) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L99-L100)

```diff
-     function Le(ee) {
-       return ee >= 55296 && ee < 56320
+     function SE(EE, mE) {
+       let XE;
+       return XE = "getBigInt64" in DataView.prototype ? Number(EE.getBigInt64(mE.value, !0)) : EE.getUint32(mE.value + 4, !0) + Number(EE.getUint32(mE.value, !0) << 32), mE.value += CE, XE
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L103-L104` → after: `L66-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L66-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L66-L68) · [Before (L103-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L103-L104)

```diff
-     function me(ee) {
-       return ee < 65536 ? 1 : 2
+     function iE(EE, mE) {
+       const XE = EE.getFloat32(mE.value, !0);
+       return mE.value += UE, XE
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L106-L169` → after: `L70-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L70-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L70-L72) · [Before (L106-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L106-L169)

```diff
-     class he {
-       lineAt(ee) {
-         if (ee < 0 || ee > this.length) throw new RangeError(`Invalid position ${ee} in document of length ${this.length}`);
-         return this.lineInner(ee, !1, 1, 0)
-       }
-       line(ee) {
-         if (ee < 1 || ee > this.lines) throw new RangeError(`Invalid line number ${ee} in ${this.lines}-line document`);
-         return this.lineInner(ee, !0, 1, 0)
-       }
-       replace(ee, Pe, Ne) {
-         [ee, Pe] = je(this, ee, Pe);
-         let Me = [];
-         return this.decompose(0, ee, Me, 2), Ne.length && Ne.decompose(0, Ne.length, Me, 3), this.decompose(Pe, this.length, Me, 1), He.from(Me, this.length - (Pe - ee) + Ne.length)
-       }
-       append(ee) {
-         return this.replace(this.length, this.length, ee)
- ... (48 more removed lines; see GitHub link above)
+ 
+     function sE(EE, mE) {
+       return (0, pE.b)(zE(EE, mE))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L171-L236` → after: `L74-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L74-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L74-L76) · [Before (L171-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L171-L236)

```diff
-     class ue extends he {
-       constructor(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function(ee) {
-           let Pe = -1;
-           for (let Ne of ee) Pe += Ne.length + 1;
-           return Pe
-         }(ee);
-         super(), this.text = ee, this.length = Pe
-       }
-       get lines() {
-         return this.text.length
-       }
-       get children() {
-         return null
-       }
-       lineInner(ee, Pe, Ne, Me) {
- ... (50 more removed lines; see GitHub link above)
+ 
+     function RE(EE, mE) {
+       return (0, pE.f)((0, OE.c)(iE(EE, mE), -pE.d, pE.d))
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L238-L275` → after: `L78-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L78-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L78-L105) · [Before (L238-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L238-L275)

```diff
-     class He extends he {
-       constructor(ee, Pe) {
-         super(), this.children = ee, this.length = Pe, this.lines = 0;
-         for (let Ne of ee) this.lines += Ne.lines
-       }
-       lineInner(ee, Pe, Ne, Me) {
-         for (let qe = 0;; qe++) {
-           let ye = this.children[qe],
-             Ye = Me + ye.length,
-             te = Ne + ye.lines - 1;
-           if ((Pe ? te : Ye) >= ee) return ye.lineInner(ee, Pe, Ne, Me);
-           Me = Ye + 1, Ne = te + 1
-         }
-       }
-       decompose(ee, Pe, Ne, Me) {
-         for (let qe = 0, ye = 0; ye <= Pe && qe < this.children.length; qe++) {
- ... (22 more removed lines; see GitHub link above)
+ 
+     function BE(EE, mE, XE, uE) {
+       switch (XE) {
+         case "string":
+         case "stringvector":
+         case "iccProfile":
+           return function(EE, mE, XE) {
+             const uE = (new TextDecoder).decode(new Uint8Array(EE).slice(mE.value, mE.value + XE));
+             return mE.value = mE.value + XE, uE
+           }(EE.buffer, mE, uE);
+         case "chlist":
+           return function(EE, mE, XE) {
+             const uE = mE.value,
+               OE = [];
+             for (; mE.value < uE + XE - 1;) {
+               const XE = bE(EE.buffer, mE),
+ ... (12 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L277-L306` → after: `L107-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L107-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L107-L163) · [Before (L277-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L277-L306)

```diff
-             qe = Ye + 1
-           }
-         return super.replace(ee, Pe, Ne)
-       }
-       sliceString(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.length,
-           Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "\n";
-         [ee, Pe] = je(this, ee, Pe);
-         let Me = "";
-         for (let qe = 0, ye = 0; qe < this.children.length && ye <= Pe; qe++) {
-           let Ye = this.children[qe],
-             te = ye + Ye.length;
-           ye > ee && qe && (Me += Ne), ee < te && Pe > ye && (Me += Ye.sliceString(ee - ye, Pe - ye, Ne)), ye = te + 1
-         }
-         return Me
-       }
- ... (14 more removed lines; see GitHub link above)
+             return mE.value += 1, OE
+           }(EE, mE, uE);
+         case "chromaticities":
+           return function(EE, mE) {
+             return {
+               redX: iE(EE, mE),
+               redY: iE(EE, mE),
+               greenX: iE(EE, mE),
+               greenY: iE(EE, mE),
+               blueX: iE(EE, mE),
+               blueY: iE(EE, mE),
+               whiteX: iE(EE, mE),
+               whiteY: iE(EE, mE)
+             }
+           }(EE, mE);
+         case "compression":
+ ... (41 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L308-L330` → after: `L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L165) · [Before (L308-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L308-L330)

```diff
-       static from(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ee.reduce(((ee, Pe) => ee + Pe.length + 1), -1),
-           Ne = 0;
-         for (let Re of ee) Ne += Re.lines;
-         if (Ne < 32) {
-           let Ne = [];
-           for (let Pe of ee) Pe.flatten(Ne);
-           return new ue(Ne, Pe)
-         }
-         let Me = Math.max(32, Ne >> 5),
-           qe = Me << 1,
-           ye = Me >> 1,
-           Ye = [],
-           te = 0,
-           le = -1,
-           se = [];
- ... (7 more removed lines; see GitHub link above)
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L332-L336` → after: `L167-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L167-L170) · [Before (L332-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L332-L336)

```diff
-         function xe() {
-           0 != te && (Ye.push(1 == se.length ? se[0] : He.from(se, le)), le = -1, te = se.length = 0)
-         }
-         for (let Re of ee) Qe(Re);
-         return xe(), 1 == Ye.length ? Ye[0] : new He(Ye, Pe)
+     function fE(EE) {
+       for (let mE = 1; mE < EE.length; mE++) {
+         const XE = EE[mE - 1] + EE[mE] - 128;
+         EE[mE] = XE
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L341-L349` → after: `L175-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L175-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L175-L186) · [Before (L341-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L341-L349)

```diff
-       let Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
-         Me = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1e9;
-       for (let qe = 0, ye = 0, Ye = !0; ye < ee.length && qe <= Me; ye++) {
-         let te = ee[ye],
-           le = qe + te.length;
-         le >= Ne && (le > Me && (te = te.slice(0, Me - qe)), qe < Ne && (te = te.slice(Ne - qe)), Ye ? (Pe[Pe.length - 1] += te, Ye = !1) : Pe.push(te)), qe = le + 1
-       }
-       return Pe
-     }
+       let XE = 0,
+         uE = Math.floor((EE.length + 1) / 2),
+         OE = 0;
+       const pE = EE.length - 1;
+       for (; !(OE > pE) && (mE[OE++] = EE[XE++], !(OE > pE));) mE[OE++] = EE[uE++]
+     }! function(EE) {
+       EE[EE.NO_COMPRESSION = 0] = "NO_COMPRESSION", EE[EE.RLE_COMPRESSION = 1] = "RLE_COMPRESSION", EE[EE.ZIPS_COMPRESSION = 2] = "ZIPS_COMPRESSION", EE[EE.ZIP_COMPRESSION = 3] = "ZIP_COMPRESSION", EE[EE.PIZ_COMPRESSION = 4] = "PIZ_COMPRESSION", EE[EE.PXR24_COMPRESSION = 5] = "PX … [truncated]
+     }(TE || (TE = {})),
+     function(EE) {
+       EE[EE.INCREASING_Y = 0] = "INCREASING_Y", EE[EE.DECREASING_Y = 1] = "DECREASING_Y"
+     }(yE || (yE = {}));
+     const gE = 20000630;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L351-L381` → after: `L188-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L188-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L188-L207) · [Before (L351-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L351-L381)

```diff
-     function de(ee, Pe, Ne) {
-       return Xe(ee, [""], Pe, Ne)
-     }
-     he.empty = new ue([""], 0);
-     class Ve {
-       constructor(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
-         this.dir = Pe, this.done = !1, this.lineBreak = !1, this.value = "", this.nodes = [ee], this.offsets = [Pe > 0 ? 1 : (ee instanceof ue ? ee.text.length : ee.children.length) << 1]
-       }
-       nextInner(ee, Pe) {
-         for (this.done = this.lineBreak = !1;;) {
-           let Ne = this.nodes.length - 1,
-             Me = this.nodes[Ne],
-             qe = this.offsets[Ne],
-             ye = qe >> 1,
-             Ye = Me instanceof ue ? Me.text.length : Me.children.length;
- ... (15 more removed lines; see GitHub link above)
+     function WE(EE, mE) {
+       if (EE.getUint32(0, !0) != gE) throw new Error("Incorrect OpenEXR format");
+       const XE = EE.getUint8(4),
+         OE = EE.getUint8(5),
+         pE = {
+           singleTile: !!(2 & OE),
+           longName: !!(4 & OE),
+           deepFormat: !!(8 & OE),
+           multiPart: !!(16 & OE)
+         };
+       mE.value = 8;
+       const lE = {};
+       let UE = !0;
+       for (; UE;) {
+         const XE = bE(EE.buffer, mE);
+         if (XE) {
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L383-L385` → after: `L209-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L209-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L209-L213) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L383-L385)

```diff
-       next() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
-         return ee < 0 && (this.nextInner(-ee, -this.dir), ee = this.value.length), this.nextInner(ee, this.dir)
+       if (0 != (-5 & OE)) throw new Error("Unsupported file format");
+       return {
+         version: XE,
+         spec: pE,
+         ...lE
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L388-L407` → after: `L216-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L216-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L216-L224) · [Before (L388-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L388-L407)

```diff
-     class Fe {
-       constructor(ee, Pe, Ne) {
-         this.value = "", this.done = !1, this.cursor = new Ve(ee, Pe > Ne ? -1 : 1), this.pos = Pe > Ne ? ee.length : 0, this.from = Math.min(Pe, Ne), this.to = Math.max(Pe, Ne)
-       }
-       nextInner(ee, Pe) {
-         if (Pe < 0 ? this.pos <= this.from : this.pos >= this.to) return this.value = "", this.done = !0, this;
-         ee += Math.max(0, Pe < 0 ? this.pos - this.to : this.from - this.pos);
-         let Ne = Pe < 0 ? this.pos - this.from : this.to - this.pos;
-         ee > Ne && (ee = Ne), Ne -= ee;
-         let {
-           value: Me
-         } = this.cursor.next(ee);
-         return this.pos += (Me.length + ee) * Pe, this.value = Me.length <= Ne ? Me : Pe < 0 ? Me.slice(Me.length - Ne) : Me.slice(0, Ne), this.done = !this.value, this
-       }
-       next() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
- ... (4 more removed lines; see GitHub link above)
+     const xE = 32768,
+       NE = 65535;
+ 
+     function FE(EE, mE, XE, uE, OE) {
+       for (; XE < EE;) mE = mE << 8 | QE(uE, OE), XE += 8;
+       return {
+         l: mE >> (XE -= EE) & (1 << EE) - 1,
+         c: mE,
+         lc: XE
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L410-L424` → after: `L227-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L227-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L227-L231) · [Before (L410-L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L410-L424)

```diff
-     class Se {
-       constructor(ee) {
-         this.inner = ee, this.afterBreak = !0, this.value = "", this.done = !1
-       }
-       next() {
-         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
-           {
-             done: Pe,
-             lineBreak: Ne,
-             value: Me
-           } = this.inner.next(ee);
-         return Pe && this.afterBreak ? (this.value = "", this.afterBreak = !1) : Pe ? (this.done = !0, this.value = "") : Ne ? this.afterBreak ? this.value = "" : (this.afterBreak = !0, this.next()) : (this.value = Me, this.afterBreak = !1), this
-       }
-       get lineBreak() {
-         return !1
+ 
+     function wE(EE, mE, XE, uE) {
+       return {
+         c: EE = EE << 8 | QE(XE, uE),
+         lc: mE += 8
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L427-L434` → after: `L234-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L234-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L234-L247) · [Before (L427-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L427-L434)

```diff
-     "undefined" != typeof Symbol && (he.prototype[Symbol.iterator] = function() {
-       return this.iter()
-     }, Ve.prototype[Symbol.iterator] = Fe.prototype[Symbol.iterator] = Se.prototype[Symbol.iterator] = function() {
-       return this
-     });
-     class Ze {
-       constructor(ee, Pe, Ne, Me) {
-         this.from = ee, this.to = Pe, this.number = Ne, this.text = Me
+ 
+     function GE(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+       if (EE == mE) {
+         if (uE < 8) {
+           const EE = wE(XE, uE, OE, pE);
+           XE = EE.c, uE = EE.lc
+         }
+         let EE = XE >> (uE -= 8);
+         if (EE = new Uint8Array([EE])[0], UE.value + EE > DE) return null;
+         const mE = lE[UE.value - 1];
+         for (; EE-- > 0;) lE[UE.value++] = mE
+       } else {
+         if (!(UE.value < DE)) return null;
+         lE[UE.value++] = EE
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L436-L437` → after: `L249-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L249-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L249-L251) · [Before (L436-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L436-L437)

```diff
-       get length() {
-         return this.to - this.from
+       return {
+         c: XE,
+         lc: uE
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L441-L456` → after: `L256-L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L256-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L256-L289) · [Before (L441-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L441-L456)

```diff
-     function je(ee, Pe, Ne) {
-       return [Pe = Math.max(0, Math.min(ee.length, Pe)), Math.max(Pe, Math.min(ee.length, Ne))]
-     }
- 
-     function Ke(ee, Pe) {
-       return le(ee, Pe, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2], !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3])
-     }
- 
-     function ze(ee, Pe) {
-       let Ne = ee.charCodeAt(Pe);
-       if (!((Me = Ne) >= 55296 && Me < 56320) || Pe + 1 == ee.length) return Ne;
-       var Me;
-       let qe = ee.charCodeAt(Pe + 1);
-       return function(ee) {
-         return ee >= 56320 && ee < 57344
-       }(qe) ? qe - 56320 + (Ne - 55296 << 10) + 65536 : Ne
+     function nE(EE, mE, XE, uE, OE, pE) {
+       const lE = mE;
+       let UE = 0,
+         DE = 0;
+       for (; uE <= OE; uE++) {
+         if (lE.value - mE.value > XE) return;
+         let qE = FE(6, UE, DE, EE, lE);
+         const CE = qE.l;
+         if (UE = qE.c, DE = qE.lc, pE[uE] = CE, CE == oE) {
+           if (lE.value - mE.value > XE) throw new Error("Error in HufUnpackEncTable");
+           qE = FE(8, UE, DE, EE, lE);
+           let CE = qE.l + JE;
+           if (UE = qE.c, DE = qE.lc, uE + CE > OE + 1) throw new Error("Error in HufUnpackEncTable");
+           for (; CE--;) pE[uE++] = 0;
+           uE--
+         } else if (CE >= PE) {
+ ... (18 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L460` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L293) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L460)

```diff
-       return ee <= 65535 ? String.fromCharCode(ee) : (ee -= 65536, String.fromCharCode(55296 + (ee >> 10), 56320 + (1023 & ee)))
+       return 63 & EE
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L464` → after: `L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L297) · [Before (L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L464)

```diff
-       return ee < 65536 ? 1 : 2
+       return EE >> 6
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L466-L505` → after: `L299-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L299-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L299-L334) · [Before (L466-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L466-L505)

```diff
-     const De = /\r\n?|\n/;
-     var Je = function(ee) {
-       return ee[ee.Simple = 0] = "Simple", ee[ee.TrackDel = 1] = "TrackDel", ee[ee.TrackBefore = 2] = "TrackBefore", ee[ee.TrackAfter = 3] = "TrackAfter", ee
-     }(Je || (Je = {}));
-     class ve {
-       constructor(ee) {
-         this.sections = ee
-       }
-       get length() {
-         let ee = 0;
-         for (let Pe = 0; Pe < this.sections.length; Pe += 2) ee += this.sections[Pe];
-         return ee
-       }
-       get newLength() {
-         let ee = 0;
-         for (let Pe = 0; Pe < this.sections.length; Pe += 2) {
- ... (24 more removed lines; see GitHub link above)
+ 
+     function kE(EE, mE, XE, uE, OE, pE) {
+       const lE = XE.value,
+         UE = hE(mE, XE),
+         DE = hE(mE, XE);
+       XE.value += 4;
+       const qE = hE(mE, XE);
+       if (XE.value += 4, UE < 0 || UE >= ME || DE < 0 || DE >= ME) throw new Error("Wrong HUF_ENCSIZE");
+       const CE = new Array(ME),
+         IE = new Array(eE);
+       ! function(EE) {
+         for (let mE = 0; mE < eE; mE++) EE[mE] = {}, EE[mE].len = 0, EE[mE].lit = 0, EE[mE].p = null
+       }(IE);
+       if (nE(EE, XE, uE - (XE.value - lE), UE, DE, CE), qE > 8 * (uE - (XE.value - lE))) throw new Error("Wrong hufUncompress");
+       ! function(EE, mE, XE, uE) {
+         for (; mE <= XE; mE++) {
+ ... (20 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L507-L519` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L336-L338) · [Before (L507-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L507-L519)

```diff
-         return new ve(ee)
-       }
-       composeDesc(ee) {
-         return this.empty ? ee : ee.empty ? this : Ee(this, ee)
-       }
-       mapDesc(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return ee.empty ? this : we(this, ee, Pe)
-       }
-       mapPos(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1,
-           Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Je.Simple,
-           Me = 0,
+       }(CE, UE, DE, IE),
+       function(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
+         let qE = 0,
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L521-L531` → after: `L340-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L340-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L340-L364) · [Before (L521-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L521-L531)

```diff
-         for (let ye = 0; ye < this.sections.length;) {
-           let Ye = this.sections[ye++],
-             te = this.sections[ye++],
-             le = Me + Ye;
-           if (te < 0) {
-             if (le > ee) return qe + (ee - Me);
-             qe += Ye
-           } else {
-             if (Ne != Je.Simple && le >= ee && (Ne == Je.TrackDel && Me < ee && le > ee || Ne == Je.TrackBefore && Me < ee || Ne == Je.TrackAfter && le > ee)) return null;
-             if (le > ee || le == ee && Pe < 0 && !Ye) return ee == Me || Pe < 0 ? qe : qe + te;
-             qe += te
+         const IE = lE,
+           cE = Math.trunc(uE.value + (OE + 7) / 8);
+         for (; uE.value < cE;) {
+           let OE = wE(qE, CE, XE, uE);
+           for (qE = OE.c, CE = OE.lc; CE >= LE;) {
+             const lE = mE[qE >> CE - LE & AE];
+             if (lE.len) {
+               CE -= lE.len;
+               const EE = GE(lE.lit, pE, qE, CE, XE, uE, UE, DE, IE);
+               EE && (qE = EE.c, CE = EE.lc)
+             } else {
+               if (!lE.p) throw new Error("hufDecode issues");
+               let mE;
+               for (mE = 0; mE < lE.lit; mE++) {
+                 const LE = VE(EE[lE.p[mE]]);
+                 for (; CE < LE && uE.value < cE;) OE = wE(qE, CE, XE, uE), qE = OE.c, CE = OE.lc;
+ ... (9 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L554-L588` → after: `L367-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L367-L374) · [Before (L554-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L554-L588)

```diff
-         return ee
-       }
-       toJSON() {
-         return this.sections
-       }
-       static fromJSON(ee) {
-         if (!Array.isArray(ee) || ee.length % 2 || ee.some((ee => "number" != typeof ee))) throw new RangeError("Invalid JSON representation of ChangeDesc");
-         return new ve(ee)
-       }
-       static create(ee) {
-         return new ve(ee)
-       }
-     }
-     class pe extends ve {
-       constructor(ee, Pe) {
-         super(ee), this.inserted = Pe
- ... (19 more removed lines; see GitHub link above)
+         const ME = 8 - OE & 7;
+         for (qE >>= ME, CE -= ME; CE > 0;) {
+           const EE = mE[qE << LE - CE & AE];
+           if (!EE.len) throw new Error("HufDecode issues");
+           {
+             CE -= EE.len;
+             const mE = GE(EE.lit, pE, qE, CE, XE, uE, UE, DE, IE);
+             mE && (qE = mE.c, CE = mE.lc)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L592-L602` → after: `L377-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L377-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L377-L397) · [Before (L592-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L592-L602)

```diff
-         return new pe(Pe, Ne)
-       }
-       compose(ee) {
-         return this.empty ? ee : ee.empty ? this : Ee(this, ee, !0)
-       }
-       map(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         return ee.empty ? this : we(this, ee, Pe, !0)
-       }
-       iterChanges(ee) {
-         Ue(this, ee, arguments.length > 1 && void 0 !== arguments[1] && arguments[1])
+       }(CE, IE, EE, XE, qE, DE, pE, OE, {
+         value: 0
+       })
+     }
+ 
+     function rE(EE) {
+       return 65535 & EE
+     }
+ 
+     function ZE(EE) {
+       const mE = rE(EE);
+       return mE > 32767 ? mE - 65536 : mE
+     }
+ 
+     function dE(EE, mE) {
+       const XE = ZE(EE),
+ ... (5 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L604-L605` → after: `L399-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L399-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L399-L407) · [Before (L604-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L604-L605)

```diff
-       get desc() {
-         return ve.create(this.sections)
+     }
+ 
+     function aE(EE, mE) {
+       const XE = rE(EE),
+         uE = rE(mE),
+         OE = XE - (uE >> 1) & NE;
+       return {
+         a: uE + OE - xE & NE,
+         b: OE
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L607-L619` → after: `L409-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L409-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L409-L437) · [Before (L607-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L607-L619)

```diff
-       filter(ee) {
-         let Pe = [],
-           Ne = [],
-           Me = [],
-           qe = new Te(this);
-         ee: for (let ye = 0, Ye = 0;;) {
-           let te = ye == ee.length ? 1e9 : ee[ye++];
-           for (; Ye < te || Ye == te && 0 == qe.len;) {
-             if (qe.done) break ee;
-             let ee = Math.min(qe.len, te - Ye);
-             Ae(Me, ee, -1);
-             let ye = -1 == qe.ins ? -1 : 0 == qe.off ? qe.ins : 0;
-             Ae(Pe, ee, ye), ye > 0 && ne(Ne, Pe, qe.text), qe.forward(ee), Ye += ee
+     }
+ 
+     function tE(EE, mE, XE, uE, OE, pE, lE) {
+       const UE = lE < 16384,
+         DE = XE > OE ? OE : XE;
+       let qE, CE, IE = 1;
+       for (; IE <= DE;) IE <<= 1;
+       for (IE >>= 1, qE = IE, IE >>= 1; IE >= 1;) {
+         CE = 0;
+         const lE = CE + pE * (OE - qE),
+           DE = pE * IE,
+           cE = pE * qE,
+           LE = uE * IE,
+           ME = uE * qE;
+         let eE, AE, PE, oE;
+         for (; CE <= lE; CE += cE) {
+ ... (13 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L621-L625` → after: `L439-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L439-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L439-L442) · [Before (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L621-L625)

```diff
-           let le = ee[ye++];
-           for (; Ye < le;) {
-             if (qe.done) break ee;
-             let ee = Math.min(qe.len, le - Ye);
-             Ae(Pe, ee, -1), Ae(Me, ee, -1 == qe.ins ? -1 : 0 == qe.off ? qe.ins : 0), qe.forward(ee), Ye += ee
+           if (XE & IE) {
+             const XE = OE + DE;
+             let uE;
+             uE = UE ? dE(EE[OE + mE], EE[XE + mE]) : aE(EE[OE + mE], EE[XE + mE]), eE = uE.a, EE[XE + mE] = uE.b, EE[OE + mE] = eE
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L628-L690` → after: `L445-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L445-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L445-L451) · [Before (L628-L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L628-L690)

```diff
-         return {
-           changes: new pe(Pe, Ne),
-           filtered: ve.create(Me)
-         }
-       }
-       toJSON() {
-         let ee = [];
-         for (let Pe = 0; Pe < this.sections.length; Pe += 2) {
-           let Ne = this.sections[Pe],
-             Me = this.sections[Pe + 1];
-           Me < 0 ? ee.push(Ne) : 0 == Me ? ee.push([Ne]) : ee.push([Ne].concat(this.inserted[Pe >> 1].toJSON()))
-         }
-         return ee
-       }
-       static of (ee, Pe, Ne) {
-         let Me = [],
- ... (47 more removed lines; see GitHub link above)
+         if (OE & IE) {
+           let OE = CE;
+           const pE = CE + uE * (XE - qE);
+           for (; OE <= pE; OE += ME) {
+             const XE = OE + LE;
+             let uE;
+             uE = UE ? dE(EE[OE + mE], EE[XE + mE]) : aE(EE[OE + mE], EE[XE + mE]), eE = uE.a, EE[XE + mE] = uE.b, EE[OE + mE] = eE
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L693-L696` → after: `L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L454) · [Before (L693-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L693-L696)

```diff
-         return new pe(Pe, Ne)
-       }
-       static createSet(ee, Pe) {
-         return new pe(ee, Pe)
+         qE = IE, IE >>= 1
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L700-L704` → after: `L459-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L459-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L459-L460) · [Before (L700-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L700-L704)

```diff
-     function Ae(ee, Pe, Ne) {
-       let Me = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (0 == Pe && Ne <= 0) return;
-       let qe = ee.length - 2;
-       qe >= 0 && Ne <= 0 && Ne == ee[qe + 1] ? ee[qe] += Pe : qe >= 0 && 0 == Pe && 0 == ee[qe] ? ee[qe + 1] += Ne : Me ? (ee[qe] += Pe, ee[qe + 1] += Ne) : ee.push(Pe, Ne)
+     function Em(EE) {
+       return new DataView(EE.array.buffer, EE.offset.value, EE.size)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L707-L714` → after: `L463-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L463-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L463-L486) · [Before (L707-L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L707-L714)

```diff
-     function ne(ee, Pe, Ne) {
-       if (0 == Ne.length) return;
-       let Me = Pe.length - 2 >> 1;
-       if (Me < ee.length) ee[ee.length - 1] = ee[ee.length - 1].append(Ne);
-       else {
-         for (; ee.length < Me;) ee.push(he.empty);
-         ee.push(Ne)
-       }
+     function mm(EE) {
+       const mE = EE.viewer.buffer.slice(EE.offset.value, EE.offset.value + EE.size),
+         XE = new Uint8Array(function(EE) {
+           let mE = EE.byteLength;
+           const XE = [];
+           let uE = 0;
+           const OE = new DataView(EE);
+           for (; mE > 0;) {
+             const EE = OE.getInt8(uE++);
+             if (EE < 0) {
+               const pE = -EE;
+               mE -= pE + 1;
+               for (let EE = 0; EE < pE; EE++) XE.push(OE.getUint8(uE++))
+             } else {
+               const pE = EE;
+               mE -= 2;
+ ... (8 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L717-L730` → after: `L489-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R489) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L489-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L489-L493) · [Before (L717-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L717-L730)

```diff
-     function Ue(ee, Pe, Ne) {
-       let Me = ee.inserted;
-       for (let qe = 0, ye = 0, Ye = 0; Ye < ee.sections.length;) {
-         let te = ee.sections[Ye++],
-           le = ee.sections[Ye++];
-         if (le < 0) qe += te, ye += te;
-         else {
-           let se = qe,
-             Qe = ye,
-             xe = he.empty;
-           for (; se += te, Qe += le, le && Me && (xe = xe.append(Me[Ye - 2 >> 1])), !(Ne || Ye == ee.sections.length || ee.sections[Ye + 1] < 0);) te = ee.sections[Ye++], le = ee.sections[Ye++];
-           Pe(qe, se, ye, Qe, xe), qe = se, ye = Qe
-         }
-       }
+     function Xm(EE) {
+       const mE = EE.array.slice(EE.offset.value, EE.offset.value + EE.size),
+         XE = fflate.unzlibSync(mE),
+         uE = new Uint8Array(XE.length);
+       return fE(XE), KE(XE, uE), new DataView(uE.buffer)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L733-L737` → after: `L496-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L496-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L496-L501) · [Before (L733-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L733-L737)

```diff
-     function we(ee, Pe, Ne) {
-       let Me = [],
-         qe = arguments.length > 3 && void 0 !== arguments[3] && arguments[3] ? [] : null,
-         ye = new Te(ee),
-         Ye = new Te(Pe),
+     function um(EE) {
+       const mE = EE.array.slice(EE.offset.value, EE.offset.value + EE.size),
+         XE = fflate.unzlibSync(mE),
+         uE = EE.lines * EE.channels * EE.width,
+         OE = 1 == EE.type ? new Uint16Array(uE) : new Uint32Array(uE);
+       let pE = 0,
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L739-L767` → after: `L503-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L503-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L503-L517) · [Before (L739-L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L739-L767)

```diff
-       for (let le = -1;;) {
-         if (++te > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - likely malformed ChangeSet");
-         if (ye.done && Ye.len || Ye.done && ye.len) throw new Error("Mismatched change set lengths");
-         if (-1 == ye.ins && -1 == Ye.ins) {
-           let ee = Math.min(ye.len, Ye.len);
-           Ae(Me, ee, -1), ye.forward(ee), Ye.forward(ee)
-         } else if (Ye.ins >= 0 && (ye.ins < 0 || le == ye.i || 0 == ye.off && (Ye.len < ye.len || Ye.len == ye.len && !Ne))) {
-           let ee = Ye.len;
-           for (Ae(Me, Ye.ins, -1); ee;) {
-             if (++te > 2e6) throw new Error("BLOXD CODEMIRROR: mapSet exceeded max iterations - inner while-b");
-             let Pe = Math.min(ye.len, ee);
-             ye.ins >= 0 && le < ye.i && ye.len <= Pe && (Ae(Me, 0, ye.ins), qe && ne(qe, Me, ye.text), le = ye.i), ye.forward(Pe), ee -= Pe
-           }
-           Ye.next()
-         } else {
-           if (!(ye.ins >= 0)) {
- ... (13 more removed lines; see GitHub link above)
+       const UE = new Array(4);
+       for (let DE = 0; DE < EE.lines; DE++)
+         for (let mE = 0; mE < EE.channels; mE++) {
+           let mE = 0;
+           switch (EE.type) {
+             case 1:
+               UE[0] = pE, UE[1] = UE[0] + EE.width, pE = UE[1] + EE.width;
+               for (let uE = 0; uE < EE.width; ++uE) {
+                 mE += XE[UE[0]++] << 8 | XE[UE[1]++], OE[lE] = mE, lE++
+               }
+               break;
+             case 2:
+               UE[0] = pE, UE[1] = UE[0] + EE.width, UE[2] = UE[1] + EE.width, pE = UE[2] + EE.width;
+               for (let uE = 0; uE < EE.width; ++uE) {
+                 mE += XE[UE[0]++] << 24 | XE[UE[1]++] << 16 | XE[UE[2]++] << 8, OE[lE] = mE, lE++
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L773` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L521) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L773)

```diff
-       }
+       return new DataView(OE.buffer)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L776-L832` → after: `L524-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L524-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L524-L628) · [Before (L776-L832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L776-L832)

```diff
-     function Ee(ee, Pe) {
-       let Ne = [],
-         Me = arguments.length > 2 && void 0 !== arguments[2] && arguments[2] ? [] : null,
-         qe = new Te(ee),
-         ye = new Te(Pe),
-         Ye = 0;
-       for (let te = !1;;) {
-         if (++Ye > 2e6) throw new Error("BLOXD CODEMIRROR: composeSets exceeded max iterations - likely malformed ChangeSet");
-         if (qe.done && ye.done) return Me ? pe.createSet(Ne, Me) : ve.create(Ne);
-         if (0 == qe.ins) Ae(Ne, qe.len, 0, te), qe.next();
-         else if (0 != ye.len || ye.done) {
-           if (qe.done || ye.done) throw new Error("Mismatched change set lengths");
-           {
-             let ee = Math.min(qe.len2, ye.len),
-               Pe = Ne.length;
-             if (-1 == qe.ins) {
- ... (41 more removed lines; see GitHub link above)
+     function Om(EE) {
+       const mE = EE.viewer,
+         XE = {
+           value: EE.offset.value
+         },
+         uE = new Uint16Array(EE.width * EE.scanlineBlockSize * (EE.channels * EE.type)),
+         OE = new Uint8Array(cE);
+       let pE = 0;
+       const lE = new Array(EE.channels);
+       for (let qE = 0; qE < EE.channels; qE++) lE[qE] = {}, lE[qE].start = pE, lE[qE].end = lE[qE].start, lE[qE].nx = EE.width, lE[qE].ny = EE.lines, lE[qE].size = EE.type, pE += lE[qE].nx * lE[qE].ny * lE[qE].size;
+       const UE = zE(mE, XE),
+         DE = zE(mE, XE);
+       if (DE >= cE) throw new Error("Wrong PIZ_COMPRESSION BITMAP_SIZE");
+       if (UE <= DE)
+         for (let qE = 0; qE < DE - UE + 1; qE++) OE[qE + UE] = jE(mE, XE);
+       const CE = new Uint16Array(IE),
+ ... (89 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L835-L877` → after: `L689-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L689-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L689-L716) · [Before (L835-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L835-L877)

```diff
-     class oe {
-       constructor(ee, Pe, Ne) {
-         this.from = ee, this.to = Pe, this.flags = Ne
-       }
-       get anchor() {
-         return 32 & this.flags ? this.to : this.from
-       }
-       get head() {
-         return 32 & this.flags ? this.from : this.to
-       }
-       get empty() {
-         return this.from == this.to
-       }
-       get assoc() {
-         return 8 & this.flags ? -1 : 16 & this.flags ? 1 : 0
-       }
- ... (27 more removed lines; see GitHub link above)
+ 
+     function qm(EE, mE, XE, uE) {
+       const OE = {
+         value: 0
+       };
+       for (let pE = 0; pE < EE.height / EE.scanlineBlockSize; pE++) {
+         const lE = HE(XE, uE) - mE.dataWindow.yMin;
+         EE.size = hE(XE, uE), EE.lines = lE + EE.scanlineBlockSize > EE.height ? EE.height - lE : EE.scanlineBlockSize;
+         const UE = EE.size < EE.lines * EE.bytesPerLine && EE.uncompress ? EE.uncompress(EE) : Em(EE);
+         uE.value += EE.size;
+         for (let XE = 0; XE < EE.scanlineBlockSize; XE++) {
+           const uE = pE * EE.scanlineBlockSize,
+             lE = XE + EE.scanOrder(uE);
+           if (lE >= EE.height) continue;
+           const DE = XE * EE.bytesPerLine,
+             qE = (EE.height - 1 - lE) * EE.outLineWidth;
+ ... (12 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L889-L904` → after: `L722-L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R722) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L722-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L722-L723) · [Before (L889-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L889-L904)

```diff
-       constructor(ee, Pe) {
-         this.FR = ee, this.mainIndex = Pe
-       }
-       map(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : -1;
-         return ee.empty ? this : ge.create(this.FR.map((Ne => Ne.map(ee, Pe))), this.mainIndex)
-       }
-       eq(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this.FR.length != ee.FR.length || this.mainIndex != ee.mainIndex) return !1;
-         for (let Ne = 0; Ne < this.FR.length; Ne++)
-           if (!this.FR[Ne].eq(ee.FR[Ne], Pe)) return !1;
-         return !0
-       }
-       get main() {
-         return this.FR[this.mainIndex]
+       constructor() {
+         this.supportCascades = !1
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L906-L907` → after: `L725-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L725-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L725-L726) · [Before (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L906-L907)

```diff
-       asSingle() {
-         return 1 == this.FR.length ? this : new ge([this.main], 0)
+       loadCubeData(EE, mE, XE, uE, OE) {
+         throw ".exr not supported in Cube."
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L909-L911` → after: `L728-L744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L728-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L728-L744) · [Before (L909-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L909-L911)

```diff
-       addRange(ee) {
-         let Pe = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-         return ge.create([ee].concat(this.FR), Pe ? 0 : this.mainIndex + 1)
+       loadData(EE, mE, XE) {
+         const OE = new DataView(EE.buffer),
+           pE = {
+             value: 0
+           },
+           lE = WE(OE, pE);
+         Dm(lE, OE, pE, Um.DefaultOutputType).then((EE => {
+           qm(EE, lE, OE, pE);
+           const uE = lE.dataWindow.xMax - lE.dataWindow.xMin + 1,
+             UE = lE.dataWindow.yMax - lE.dataWindow.yMin + 1;
+           XE(uE, UE, mE.generateMipMaps, !1, (() => {
+             const XE = mE.LJ();
+             mE.format = lE.format, mE.type = EE.textureType, mE.invertY = !1, mE._gammaSpace = !lE.linearSpace, EE.byteArray && XE._uploadDataToTextureDirectly(mE, EE.byteArray, 0, 0, void 0, !0)
+           }))
+         })).catch((EE => {
+           uE.d.Error("Failed to load EXR texture: ", EE)
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L913-L1067` → after: `L746-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L746-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L746-L765) · [Before (L913-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L913-L1067)

```diff
-       replaceRange(ee) {
-         let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.mainIndex,
-           Ne = this.FR.slice();
-         return Ne[Pe] = ee, ge.create(Ne, this.mainIndex)
-       }
-       toJSON() {
-         return {
-           FR: this.FR.map((ee => ee.toJSON())),
-           main: this.mainIndex
-         }
-       }
-       static fromJSON(ee) {
-         if (!ee || !Array.isArray(ee.FR) || "number" != typeof ee.main || ee.main >= ee.FR.length) throw new RangeError("Invalid JSON representation for EditorSelection");
-         return new ge(ee.FR.map((ee => oe.fromJSON(ee))), ee.main)
-       }
-       static single(ee) {
- ... (139 more removed lines; see GitHub link above)
+     }
+     async function Im(EE) {
+       const mE = new DataView(EE),
+         XE = {
+           value: 0
+         },
+         OE = WE(mE, XE);
+       try {
+         const EE = await Dm(OE, mE, XE, pm.Float);
+         return qm(EE, OE, mE, XE), EE.byteArray ? {
+           width: OE.dataWindow.xMax - OE.dataWindow.xMin + 1,
+           height: OE.dataWindow.yMax - OE.dataWindow.yMin + 1,
+           data: new Float32Array(EE.byteArray)
+         } : (uE.d.Error("Failed to decode EXR data: No byte array available."), {
+           width: 0,
+           height: 0,
+ ... (4 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/370.js` (Changed code · before: `L1070-L2143` → after: `L768-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-35240b5940c7ed9e5c28196b566b767365d6f3dd93375a5b48508d2f9a617f87) · [After (L768-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/370.js#L768-L770) · [Before (L1070-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/370.js#L1070-L2143)

```diff
-         create(ee) {
-           for (let Pe of Me) sP(ee, Pe);
-           return ee.values[Ye] = te(ee), 1
-         },
-         update(ee, Ne) {
-           if (!ie(ee, ye)) return 0;
-           let Me = te(ee);
-           return Pe.compare(Me, ee.values[Ye]) ? 0 : (ee.values[Ye] = Me, 1)
-         },
-         reconfigure(ee, qe) {
-           let ye = ie(ee, Me),
-             le = qe.config.facets[Pe.id],
-             se = qe.facet(Pe);
-           if (le && !ye && Ce(Ne, le)) return ee.values[Ye] = se, 0;
-           let Qe = te(ee);
-           return Pe.compare(Qe, se) ? (ee.values[Ye] = se, 0) : (ee.values[Ye] = Qe, 1)
- ... (1058 more removed lines; see GitHub link above)
+         width: 0,
+         height: 0,
+         data: null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/371.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/371.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/371.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/371.js#L4)

```diff
-   55132: (ee, Pe, Ne) => {
+   54559: (EE, mE, XE) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L8-L6410` → after: `L8-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L8-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/371.js#L8-L15) · [Before (L8-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/371.js#L8-L6410)

```diff
-     const Me = String.raw`interface Map<K, V> {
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
+     var uE = XE(42905);
+     const OE = "bakedVertexAnimation",
+       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\n{\n#ifdef INSTANCES\n#define BVASNAME bakedVertexAnimationSettingsInstanced\n#else\n#define BVASNAME bakedVertexAnimationSettings\n#endif\nfloat VATStartFrame=BVASNAME.x;float VATEndFrame=BVASNAME.y;float VATOffsetFrame=BVASNAME. … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L6412` → after: `L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/371.js#L17) · [Before (L6412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/371.js#L6412)

```diff
-   55130: (ee, Pe, Ne) => {
+   54520: (EE, mE, XE) => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/371.js` (Changed code · before: `L6416-L7448` → after: `L21-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3fR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-10c7b87be254ca01d41eea7f2e02939e30896613367d6101c30f1be43c68aa3f) · [After (L21-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/371.js#L21-L389) · [Before (L6416-L7448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/371.js#L6416-L7448)

```diff
-     const Me = String.raw`import type {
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
- ... (1017 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "bakedVertexAnimationDeclaration",
+       pE = "#ifdef BAKED_VERTEX_ANIMATION_TEXTURE\nuniform float bakedVertexAnimationTime;\n#if !defined(WEBGL2) && !defined(WEBGPU)\nuniform vec2 bakedVertexAnimationTextureSizeInverted;\n#endif\nuniform vec4 bakedVertexAnimationSettings;uniform sampler2D bakedVertexAnimationTex … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54517: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "bonesDeclaration",
+       pE = "#if NUM_BONE_INFLUENCERS>0\nattribute vec4 matricesIndices;attribute vec4 matricesWeights;\n#if NUM_BONE_INFLUENCERS>4\nattribute vec4 matricesIndicesExtra;attribute vec4 matricesWeightsExtra;\n#endif\n#ifndef BAKED_VERTEX_ANIMATION_TEXTURE\n#ifdef BONETEXTURE\nunifor … [truncated]
+ ... (353 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/372.js` (wnn0nb.b9159c50 → 6mv4m.1f885a5a)

- **File**: `bundles/preprod.bloxd.io/chunks/js/372.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659)

#### 1. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L4-L12` → after: `L4-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L4-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/372.js#L4-L41) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/372.js#L4-L12)

```diff
-   55137: (ee, Pe, Ne) => {
-     function Me() {
-       return Me = Object.assign ? Object.assign.bind() : function(ee) {
-         for (var Pe = 1; Pe < arguments.length; Pe++) {
-           var Ne = arguments[Pe];
-           for (var Me in Ne)({}).hasOwnProperty.call(Ne, Me) && (ee[Me] = Ne[Me])
-         }
-         return ee
-       }, Me.apply(null, arguments)
+   54601: (EE, mE, XE) => {
+     XE.d(mE, {
+       d: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "clipPlaneFragment",
+       pE = "#if defined(CLIPPLANE) || defined(CLIPPLANE2) || defined(CLIPPLANE3) || defined(CLIPPLANE4) || defined(CLIPPLANE5) || defined(CLIPPLANE6)\nif (false) {}\n#endif\n#ifdef CLIPPLANE\nelse if (fClipDistance>0.0)\n{discard;}\n#endif\n#ifdef CLIPPLANE2\nelse if (fClipDistan … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
+     }
+   },
+   54588: (EE, mE, XE) => {
+     XE.d(mE, {
+       e: () => lE
+ ... (22 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L15-L16` → after: `L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/372.js#L46) · [Before (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/372.js#L15-L16)

```diff
-       e: () => Re,
-       i: () => te
+       d: () => lE
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L18-L116` → after: `L48-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L48-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/372.js#L48-L54) · [Before (L18-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/372.js#L18-L116)

```diff
-     var qe = !1;
-     try {
-       qe = "undefined" !== typeof localStorage
-     } catch (me) {}
-     var ye = "undefined" !== typeof process,
-       Ye = qe && "function" === typeof localStorage.getItem && localStorage.getItem("DEBUG") || ye && {
-         NODE_ENV: "production",
-         PUBLIC_URL: "",
-         WDS_SOCKET_HOST: void 0,
-         WDS_SOCKET_PATH: void 0,
-         WDS_SOCKET_PORT: void 0,
-         FAST_REFRESH: !0,
-         REACT_APP_DEV_URLS: "false"
-       }.DEBUG ? console.log : function(ee) {
-         return ""
-       };
- ... (83 more removed lines; see GitHub link above)
+     var uE = XE(42905);
+     const OE = "fogFragment",
+       pE = "#ifdef FOG\nfloat fog=CalcFogFactor();\n#ifdef PBR\nfog=toLinearSpace(fog);\n#endif\ncolor.rgb=mix(vFogColor,color.rgb,fog);\n#endif\n";
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L118-L120` → after: `L56-L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L56-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/372.js#L56-L67) · [Before (L118-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/372.js#L118-L120)

```diff
- 
-     function le(ee) {
-       throw new Error("Method '" + ee + "' is not implemented.")
+   },
+   54592: (EE, mE, XE) => {
+     XE.d(mE, {
+       c: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "fogFragmentDeclaration",
+       pE = "#ifdef FOG\n#define FOGMODE_NONE 0.\n#define FOGMODE_EXP 1.\n#define FOGMODE_EXP2 2.\n#define FOGMODE_LINEAR 3.\n#define E 2.71828\nuniform vec4 vFogInfos;uniform vec3 vFogColor;varying vec3 vFogDistance;float CalcFogFactor()\n{float fogCoeff=1.0;float fogStart=vFogIn … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/372.js` (Changed code · before: `L122-L129` → after: `L69-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/ba4c16ca66a7a0f91f3061526b65a507fae213da...build/preprod.bloxd.io/6mv4m.1f885a5a#diff-8da96f351ff20848877987ab551d2b3b67de2b2a0b8b61022d5a9d05bf795659) · [After (L69-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/6mv4m.1f885a5a/bundles/preprod.bloxd.io/chunks/js/372.js#L69-L80) · [Before (L122-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/ba4c16ca66a7a0f91f3061526b65a507fae213da/bundles/preprod.bloxd.io/chunks/js/372.js#L122-L129)

```diff
- 
-     function se(ee, Pe) {
-       return function() {
-         for (var Ne = arguments.length, Me = new Array(Ne), qe = 0; qe < Ne; qe++) Me[qe] = arguments[qe];
-         var ye = Pe.apply(void 0, Me),
-           te = "string" === typeof ye ? ye.slice(0, 80) + "..." : ye;
-         return Ye.apply(void 0, ["> " + ee].concat(Me)), Ye("< " + te), ye
-       }
+   },
+   54510: (EE, mE, XE) => {
+     XE.d(mE, {
+       b: () => lE
+     });
+     var uE = XE(42905);
+     const OE = "helperFunctions",
+       pE = "const float PI=3.1415926535897932384626433832795;const float TWO_PI=6.283185307179586;const float HALF_PI=1.5707963267948966;const float RECIPROCAL_PI=0.3183098861837907;const float RECIPROCAL_PI2=0.15915494309189535;const float RECIPROCAL_PI4=0.07957747154594767;cons … [truncated]
+     uE.d.IncludesShadersStore[OE] || (uE.d.IncludesShadersStore[OE] = pE);
+     const lE = {
+       name: OE,
+       shader: pE
```
