# Changed — Bundle Modifications Report (Part 013 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `13 / 83` (**306** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 012](part-012.md) · [Part 014 →](part-014.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/235.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/235.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248)

#### 7. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L510-L610` → after: `L50-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L50-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/235.js#L50-L57) · [Before (L510-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/235.js#L510-L610)

```diff
-         PV = GV();
-       CX = qV();
-       const tV = fX();
-       jX = new iV({
-           changed: kX,
-           Pc: () => {
-             OX({
-               heldN: void 0
-             })
-           },
-           Zg: VV => {
-             var XV;
-             const PV = GV()[VV],
-               tV = {
-                 heldN: PV,
-                 heldAt: Date.now(),
- ... (85 more removed lines; see GitHub link above)
+         setAmbientLightIntensity: async () => {
+           throw new Error("This client can't set the ambient light")
+         },
+         capturePhoto: async () => {
+           throw new Error("No game is drawing yet")
+         },
+         snapshotNextFrame: async () => {
+           throw new Error("No game is drawing yet")
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/235.js` (Changed code · before: `L612-L650` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-1e244eeb95cee2747e7b1b5f261825e2ebec5a0c628439b29f693ea812c37248) · [After (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/235.js#L59-L62) · [Before (L612-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/235.js#L612-L650)

```diff
-       }
-     }
- 
-     function zX() {
-       var VV;
-       null === (VV = jX) || void 0 === VV || VV.resized(performance.now())
-     }
-   },
-   36361: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => fV
-     });
-     var tV = PV(112),
-       pV = PV(143);
- 
-     function fV(VV, XV, PV) {
- ... (23 more removed lines; see GitHub link above)
+       };
+     qU.L && MU.setHost(ZU), (0, RU.R)((() => {
+       MU.setHost(ZU)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/236.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/236.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb)

#### 1. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/236.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/236.js#L2)

```diff
- export const ids = [236];
+ export const ids = [235, 236];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/236.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/236.js#L4)

```diff
-   36454: (VV, XV, PV) => {
+   36307: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU
+     });
+     const qU = new Set(["chunkBorders"])
+   },
+   36302: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L6-L29` → after: `L12-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/236.js#L12-L14) · [Before (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/236.js#L6-L29)

```diff
-       MAX_BLOCK_ID: () => tV,
-       armourReductionOf: () => hV,
-       clipSizeOf: () => oV,
-       creativeAltNames: () => IX,
-       creativeCategoryOf: () => HV,
-       creativeItemCategories: () => SV,
-       creativeItemCategoryIcons: () => gV,
-       creativeItemIds: () => xV,
-       descriptionOf: () => DV,
-       displayNameOf: () => vV,
-       dropsNothing: () => JV,
-       enchantmentPerksOf: () => AV,
-       gunTypeOf: () => GV,
-       harvestsNullLevelOf: () => NV,
-       isDevOnlyItem: () => PX,
-       itemIsDisabled: () => pX,
- ... (8 more removed lines; see GitHub link above)
+       ALL_DEV_TOOLS: () => VU,
+       coreDevTools: () => ZU,
+       devTools: () => MU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L31-L71` → after: `L16-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L16-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/236.js#L16-L23) · [Before (L31-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/236.js#L31-L71)

```diff
-     const tV = 8578,
-       pV = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       fV = "S-$SW$$R&$[H2$)$'$)$4$)$X*$I6$-$%$%$JE1$`E1$%%%$]5$b7$ZI4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$Wa0$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$]W3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       IV = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       SV = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       gV = {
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
+     var qU = yU(770),
+       RU = yU(1569),
+       DU = yU(36307);
+     const VU = new Set(["sceneDownload", "ambientLight", "weaponRaycasts", "chunkBorders"]);
+     async function kU() {
+       const {
+         noaDevTools: UU
+       } = await yU.e(295).then((() => yU(44415)));
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L74-L221` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/236.js#L26-L28) · [Before (L74-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/236.js#L74-L221)

```diff
- 
-     function TV(VV) {
-       return VV === ZV.d ? null : (0, ZV.A)(VV)
-     }
-     const wV = kV("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
-       nV = kV("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,@#%$+##$#4+#+##$+ … [truncated]
-       eV = new Map,
-       sV = new Map;
-     let YV = -1;
- 
-     function UV(VV, XV, PV) {
-       YV !== (0, jV.i)() && (YV = (0, jV.i)(), eV.clear(), sV.clear());
-       let tV = VV.get(XV);
-       return void 0 === tV && (tV = PV(), void 0 !== tV && VV.set(XV, tV)), tV
-     }
-     const CV = kV("_$EO+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
- ... (132 more removed lines; see GitHub link above)
+     const MU = new class {
+         constructor() {
+           this.loadHost = kU, this.tools = VU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/236.js` (Changed code · before: `L223-L226` → after: `L30-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-90e4e98b6843912e5c3015a7f716bed12ee5817055046817f20a838c37c705cb) · [After (L30-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/236.js#L30-L68) · [Before (L223-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/236.js#L223-L226)

```diff
-         fX = XV
-       }
-       return fX
-     }
+         setHost(UU) {
+           this.tools = null === UU ? VU : UU.tools, this.loadHost = null === UU ? kU : async () => UU
+         }
+         supports(UU) {
+           return this.tools.has(UU)
+         }
+         async downloadScene(UU, oU) {
+           const yU = await this.loadHost();
+           await yU.downloadScene(UU, oU)
+         }
+         async setAmbientLightIntensity(UU) {
+           const oU = await this.loadHost();
+           await oU.setAmbientLightIntensity(UU)
+         }
+         async capturePhoto(UU, oU, yU) {
+           return (await this.loadHost()).capturePhoto(UU, oU, yU)
+ ... (23 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/237.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/237.js` (37 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab)

#### 1. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L4-L48` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L4-L7) · [Before (L4-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L4-L48)

```diff
-   42350: (VV, XV, PV) => {
-     var tV = {
-       "./breach-zero-uncaught.webp": 42359,
-       "./breach-zero.webp": 42365,
-       "./brood-father-uncaught.webp": 42369,
-       "./brood-father.webp": 42371,
-       "./carousel-uncaught.webp": 42379,
-       "./carousel.webp": 42385,
-       "./deadlock-uncaught.webp": 42388,
-       "./deadlock.webp": 42390,
-       "./doom-warlord-uncaught.webp": 42392,
-       "./doom-warlord.webp": 42398,
-       "./frost-revenant-uncaught.webp": 42403,
-       "./frost-revenant.webp": 42412,
-       "./hollow-choir-uncaught.webp": 42416,
-       "./hollow-choir.webp": 42418,
- ... (29 more removed lines; see GitHub link above)
+   39211: (UU, oU, yU) => {
+     yU.r(oU), yU.d(oU, {
+       isMoreOptionsInFooter: () => dU,
+       showOnboardingPopup: () => uU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L50` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L9-L20) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L50)

```diff
-     var tV = PV(1250),
+     var qU = yU(68),
+       RU = yU(1440),
+       DU = yU(1687),
+       VU = yU(2630),
+       kU = yU(1799),
+       MU = yU(926),
+       ZU = yU(5608),
+       nU = yU(1913),
+       TU = yU(411),
+       hU = yU(1909),
+       PU = yU(3444),
+       pU = yU(1350),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L52` → after: `L22-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L22-L29) · [Before (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L52)

```diff
-       fV = PV(1452);
+       CU = yU(1377),
+       wU = yU(36534),
+       KU = yU(3673),
+       FU = yU(2695),
+       eU = yU(1369),
+       lU = yU(1721),
+       sU = yU(1548);
+     const rU = "OnboardingMorePanel";
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L56-L57` → after: `L33-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L33-L34) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L56-L57)

```diff
-         owned: XV,
-         total: PV
+         open: oU,
+         onToggle: yU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L59-L67` → after: `L36-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L36-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L36-L49) · [Before (L59-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L59-L67)

```diff
-       return PV <= 1 ? null : (0, fV.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: PV
-         }, ((VV, PV) => (0, fV.jsx)("span", {
-           className: pV()("TierPip", {
-             Filled: PV < XV
-           })
-         }, PV)))
+       const {
+         t: qU
+       } = (0, RU.J)();
+       return (0, sU.jsxs)("button", {
+         type: "button",
+         className: "OnboardingMoreOptions",
+         "aria-expanded": oU,
+         "aria-controls": oU ? rU : void 0,
+         onClick: () => {
+           oU || (0, ZU.h)("more"), yU()
+         },
+         children: [qU("homePage:onboardingMoreOptions"), (0, sU.jsx)(lU.c, {
+           name: oU ? "caret-up" : "caret-down"
+         })]
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L70-L94` → after: `L52-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L52-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L52-L71) · [Before (L70-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L70-L94)

```diff
-   },
-   42344: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       default: () => ZP
-     });
-     var tV = PV(70);
-     var pV = PV(24),
-       fV = PV(2282),
-       IV = PV(32),
-       SV = PV(3750),
-       gV = PV(1250),
-       jV = PV.n(gV),
-       ZV = PV(1728),
-       cV = PV(1338),
-       bV = PV(5843),
-       kV = PV(1625),
- ... (9 more removed lines; see GitHub link above)
+     const OU = Object.entries(nU.c).filter((UU => {
+       let [, oU] = UU;
+       return "default" === oU.cosmeticPack
+     }));
+ 
+     function JU(UU) {
+       return hU.b.default.colourGroups[UU].colours.map(((UU, oU) => {
+         let {
+           rbg: yU,
+           order: qU
+         } = UU;
+         return {
+           rbg: yU,
+           order: qU,
+           index: oU
+         }
+ ... (4 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L97-L99` → after: `L74-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L74-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L74-L81) · [Before (L97-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L97-L99)

```diff
-       const PV = XV ? VV : `${VV}-uncaught`,
-         tV = (0, sV.b)(UV, PV);
-       return void 0 !== tV || CV.has(PV) || (CV.add(PV), console.warn(`Containment Breach has no mugshot ${PV}: run tools/harnessCutouts/ContainmentMugshotCapture.ts`)), tV
+       var yU;
+       if (void 0 === oU || "default" !== (null === (yU = (0, PU.o)(UU, oU)) || void 0 === yU ? void 0 : yU.cosmeticPack)) return null;
+       const qU = (0, PU.k)(oU);
+       return qU && [qU[0], Number(qU[1])]
+     }
+ 
+     function AU(UU, oU, yU) {
+       return `${UU}_${oU}_${yU}`
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L107-L115` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L86-L89) · [Before (L107-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L107-L115)

```diff
-         open: XV,
-         onDismiss: PV,
-         title: tV,
-         className: pV,
-         decor: fV,
-         headerExtra: IV,
-         status: SV,
-         statusRefused: gV = !1,
-         children: ZV
+         label: oU,
+         colours: yU,
+         picked: qU,
+         onPick: DU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L117-L150` → after: `L91-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L91-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L91-L126) · [Before (L117-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L117-L150)

```diff
-       const cV = `${pV}Title`;
-       return (0, EV.jsx)(bV.c, {
-         show: XV,
-         close: PV,
-         togglePointerLock: !1,
-         className: "ContainmentBoardOverlay",
-         children: (0, EV.jsxs)("section", {
-           className: jV()("ContainmentBoardPanel", pV),
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-labelledby": cV,
-           children: [fV && (0, EV.jsx)("div", {
-             className: "BoardDecor",
-             "aria-hidden": "true",
-             children: fV
-           }), (0, EV.jsxs)("header", {
- ... (18 more removed lines; see GitHub link above)
+       const {
+         t: VU
+       } = (0, RU.J)();
+       return (0, sU.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, sU.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: oU
+         }), (0, sU.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": oU,
+           children: yU.map(((UU, oU) => {
+             let {
+               rbg: yU,
+               index: RU
+ ... (20 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L156` → after: `L132-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L132-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L132-L134) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L156)

```diff
-         itemName: XV
+         moreOptions: oU,
+         onToggleMoreOptions: yU,
+         moreOptionsBelowPresets: DU
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L158-L160` → after: `L136-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L136-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L136-L269) · [Before (L158-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L158-L160)

```diff
-       return (0, EV.jsx)(TV.e, {
-         itemName: XV,
-         amount: 0
+       const {
+         t: VU
+       } = (0, RU.J)(), {
+         userContext: kU,
+         isUserContextUpdating: MU
+       } = (0, eU.c)(), [, nU] = (0, qU.useReducer)((UU => UU + 1), 0), hU = (0, qU.useRef)({}), PU = (0, qU.useRef)(null), pU = (0, qU.useRef)({}), lU = (0, FU.e)(), JU = {
+         ...kU.getPlayerCosmetics(),
+         ...PU.current
+       }, bU = (0, qU.useRef)(null);
+       (0, qU.useEffect)((() => {
+         var UU;
+         oU && (null === (UU = bU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+       }), [oU]);
+       const xU = (UU, oU) => {
+ ... (118 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L166-L167` → after: `L278-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L278-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L278-L281) · [Before (L166-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L166-L167)

```diff
-         anomalyId: XV,
-         caught: PV
+         disabled: oU,
+         loading: yU,
+         onPress: qU,
+         withIcon: DU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L169-L179` → after: `L283-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L283-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L283-L293) · [Before (L169-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L169-L179)

```diff
-       const pV = (0, tV.useRef)(null);
-       return (0, kV.e)(pV, !PV), (0, EV.jsx)("span", {
-         ref: pV,
-         className: jV()("BoardMugshot", {
-           Uncaught: !PV
-         }),
-         children: (0, EV.jsx)("img", {
-           src: lV(XV, PV),
-           alt: "",
-           draggable: !1
-         })
+       const {
+         t: VU
+       } = (0, RU.J)();
+       return (0, sU.jsxs)(kU.e, {
+         className: "OnboardingSignInButton",
+         disabled: oU,
+         loading: yU,
+         onClick: qU,
+         children: [DU && (0, sU.jsx)(lU.c, {
+           name: "user"
+         }), VU("appPrompts:signInAction")]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L184-L203` → after: `L298-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L298-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L298-L307) · [Before (L184-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L184-L203)

```diff
-       let {
-         itemName: XV,
-         amount: PV,
-         Zg: tV,
-         inTile: pV = !1
-       } = VV;
-       return (0, EV.jsx)(wV.h, {
-         delayShow: 200,
-         hoverOnly: pV,
-         placement: "top",
-         tooltipClassName: "BoardChipTooltipBox",
-         tooltipInner: (0, EV.jsx)(iV, {
-           itemName: XV,
-           amount: PV,
-           Zg: tV
-         }),
- ... (4 more removed lines; see GitHub link above)
+       const {
+         t: oU
+       } = (0, RU.J)();
+       return (0, sU.jsxs)("div", {
+         className: "OnboardingSignIn",
+         children: [(0, sU.jsx)(lU.c, {
+           className: "OnboardingSignInIcon",
+           name: "user"
+         }), (0, sU.jsxs)("div", {
+           className: "OnboardingSignInText",
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L205-L210` → after: `L309-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L309-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L309-L317) · [Before (L205-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L205-L210)

```diff
-             className: "BoardChipIcon",
-             children: (0, EV.jsx)(rV, {
-               itemName: XV
-             })
-           }), PV.toLocaleString()]
-         })
+             children: oU("appPrompts:signInTitle")
+           }), (0, sU.jsx)("span", {
+             className: "OnboardingSignInOptional",
+             children: oU("appPrompts:optional")
+           })]
+         }), (0, sU.jsx)(vU, {
+           ...UU,
+           withIcon: !1
+         })]
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L213` → after: `L320-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L320-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L320-L324) · [Before (L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L213)

```diff
-     const aV = /^(.*?)\s*Salvaged from (?:an? )?(.+?)\.?$/;
+     var gU = yU(1521),
+       LU = yU(21),
+       IU = yU(36316),
+       BU = yU(1812),
+       jU = yU(2028);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L224-L230` → after: `L329-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L329-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L329-L388) · [Before (L224-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L224-L230)

```diff
-       } = (0, cV.F)(), IV = (0, eV.d)("itemInfo", (VV => VV[PV])), {
-         lore: SV,
-         droppedBy: gV
-       } = function(VV) {
-         if ("string" !== typeof VV) return {
-           lore: VV,
-           droppedBy: null
+       } = (0, RU.J)(), {
+         userContext: yU,
+         isUserContextUpdating: DU
+       } = (0, eU.c)(), VU = DU ? null : yU.getPlayerName(), MU = (0, qU.useRef)(null), [nU, TU] = (0, qU.useState)((() => null === VU ? (0, gU.i)() : null)), [hU, PU] = (0, qU.useState)(null), [pU, mU] = (0, qU.useState)(!1), CU = (0, qU.useRef)("TT"), wU = (0, FU.e)(), KU = (0,  … [truncated]
+         MU.current && (MU.current.value = UU), TU(UU)
+       }, YU = (0, qU.useRef)(!1);
+       (0, qU.useEffect)((() => {
+         var UU, oU;
+         !pU && YU.current && (YU.current = !1, null === (UU = MU.current) || void 0 === UU || UU.focus(), null === (oU = MU.current) || void 0 === oU || oU.select())
+       }), [pU]);
+       const QU = (0, qU.useRef)(null);
+       (0, qU.useEffect)((() => {
+         var UU;
+         null !== hU && (null === (UU = QU.current) || void 0 === UU || UU.scrollIntoView({
+           block: "nearest"
+         }))
+ ... (44 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L232-L238` → after: `L390-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L390-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L390-L398) · [Before (L232-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L232-L238)

```diff
-         const XV = aV.exec(VV);
-         return null === XV ? {
-           lore: VV,
-           droppedBy: null
-         } : {
-           lore: "" === XV[1] ? void 0 : XV[1],
-           droppedBy: XV[2]
+       (0, qU.useEffect)((() => {
+         if (!pU || null !== VU || !rU.current) return;
+         const UU = setTimeout((() => {
+           rU.current = !1, mU(!1), bU(OU, {
+             kind: "noAccount"
+           })
+         }), 2e4);
+         return () => {
+           clearTimeout(UU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L240-L283` → after: `L400-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L400-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L400-L431) · [Before (L240-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L240-L283)

```diff
-       }(null === IV || void 0 === IV ? void 0 : IV.description);
-       return (0, EV.jsxs)("div", {
-         className: "BoardChipTooltip",
-         children: [(0, EV.jsxs)("div", {
-           className: "BoardChipTooltipHeader",
-           children: [(0, EV.jsx)("span", {
-             className: "BoardChipTooltipIcon",
-             children: (0, EV.jsx)(rV, {
-               itemName: PV
-             })
-           }), (0, EV.jsx)(nV.b, {
-             text: null !== (XV = null === IV || void 0 === IV ? void 0 : IV.displayName) && void 0 !== XV ? XV : PV,
-             className: "BoardChipTooltipName"
-           })]
-         }), (void 0 !== SV || null !== gV) && (0, EV.jsxs)("div", {
-           className: "BoardChipTooltipBody",
- ... (28 more removed lines; see GitHub link above)
+       }), [pU, VU]), (0, qU.useEffect)((() => {
+         if (null === VU) return;
+         const UU = KU.current && "TT" === CU.current && yU.isLoggedIn();
+         KU.current = !1, aU.current = null, "noAccount" === (null === hU || void 0 === hU ? void 0 : hU.kind) && PU(null), UU && GU(VU), rU.current && (rU.current = !1, mU(!1), zU(UU ? VU : OU))
+       }), [VU]);
+       const vU = "error" === (null === hU || void 0 === hU ? void 0 : hU.kind) ? hU.message : "noAccount" === (null === hU || void 0 === hU ? void 0 : hU.kind) ? oU("homePage:onboardingNameNoAccount") : null;
+       return {
+         field: (0, sU.jsxs)("div", {
+           className: "OnboardingNameField",
+           ref: QU,
+           children: [(0, sU.jsx)("div", {
+             className: "OnboardingSubtitle",
+             children: oU("general:name")
+           }), null === OU && (0, sU.jsx)(BU.b, {}), null !== OU && (0, sU.jsxs)("div", {
+             className: "OnboardingNameRow",
+             children: [(0, sU.jsx)(jU.d, {
+ ... (16 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L287-L288` → after: `L467-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L467-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L467-L479) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L287-L288)

```diff
-         })]
-       })
+         }),
+         submit: () => {
+           if (!pU && null !== OU) {
+             if (null === VU) {
+               if (NU(OU)) return;
+               return YU.current = document.activeElement === MU.current, rU.current = !0, mU(!0), void PU(null)
+             }
+             zU(OU)
+           }
+         },
+         busy: pU,
+         ready: null !== OU
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L292-L307` → after: `L483-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L483-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L483-L499) · [Before (L292-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L292-L307)

```diff
-       let {
-         icon: XV,
-         name: PV,
-         selected: tV,
-         locked: pV,
-         className: fV,
-         buttonRef: IV,
-         onSelect: SV,
-         children: gV
-       } = VV;
-       return (0, EV.jsxs)("button", {
-         ref: IV,
-         type: "button",
-         className: jV()("BoardTile", fV, {
-           Selected: tV,
-           Locked: pV
+       return UU < 500
+     }
+ 
+     function uU() {
+       const UU = {
+           finished: !1,
+           signIn: !1
+         },
+         oU = {
+           press: null
+         };
+       return DU.NotificationProvider.showCustomPopup({
+         body: yU => (0, sU.jsx)(XU, {
+           onFinish: oU => {
+             UU.finished || ((0, ZU.g)(), oU && (0, ZU.t)(), UU.finished = !0, UU.signIn = oU, yU())
+           },
+ ... (1 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L309-L316` → after: `L501-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L501-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L501-L510) · [Before (L309-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L309-L316)

```diff
-         onClick: SV,
-         children: [(0, EV.jsx)("span", {
-           className: "BoardTileIcon",
-           children: XV
-         }), (0, EV.jsx)("span", {
-           className: "BoardTileName",
-           children: PV
-         }), gV]
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         dismiss: () => {
+           var UU;
+           null === (UU = oU.press) || void 0 === UU || UU.call(oU)
+         },
+         onClose: () => {
+           UU.finished || (0, ZU.f)(), UU.signIn && (0, VU.c)()
+         }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L322-L324` → after: `L516-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L516-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L516-L517) · [Before (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L322-L324)

```diff
-         icon: XV,
-         name: PV,
-         children: tV
+         onFinish: oU,
+         doneRef: yU
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L326-L330` → after: `L519-L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR519) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L519-L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L519-L574) · [Before (L326-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L326-L330)

```diff
-       return (0, EV.jsxs)("header", {
-         className: "BoardDetailHeader",
-         children: [(0, EV.jsx)("span", {
-           className: "BoardDetailIcon",
-           children: XV
+       const {
+         t: DU
+       } = (0, RU.J)(), [VU, nU] = (0, qU.useState)(!1), TU = (0, qU.useRef)(!1), hU = SU((() => {
+         oU(TU.current)
+       })), PU = UU => {
+         TU.current = UU, nU(UU), hU.submit()
+       };
+       (0, qU.useEffect)((() => {
+         !hU.busy && VU && nU(!1)
+       }), [hU.busy, VU]);
+       const pU = hU.busy ? VU ? "signIn" : "done" : null,
+         mU = UU => ({
+           loading: pU === UU,
+           disabled: !hU.ready || null !== pU && pU !== UU
+         }),
+         CU = hU.ready && !hU.busy ? () => {
+ ... (40 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L332-L337` → after: `L576-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L576-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L576-L601) · [Before (L332-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L332-L337)

```diff
-           className: "BoardDetailHeading",
-           children: [(0, EV.jsx)("h3", {
-             children: PV
-           }), (0, EV.jsx)("span", {
-             className: "BoardDetailStatus",
-             children: tV
+           className: "OnboardingBody",
+           children: [hU.field, (0, sU.jsx)(bU, {
+             moreOptions: lU,
+             onToggleMoreOptions: JU,
+             moreOptionsBelowPresets: !OU
+           })]
+         }), wU && !OU && (0, sU.jsx)(tU, {
+           ...mU("signIn"),
+           onPress: KU
+         }), (0, sU.jsxs)("div", {
+           className: "OnboardingFooter",
+           children: [OU && (0, sU.jsx)(aU, {
+             open: lU,
+             onToggle: JU
+           }), wU && OU && (0, sU.jsx)(vU, {
+             ...mU("signIn"),
+ ... (10 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L342-L358` → after: `L606-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L606-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L606-L613) · [Before (L342-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L342-L358)

```diff
- 
-     function vV(VV) {
-       let {
-         coins: XV,
-         children: PV
-       } = VV;
-       return (0, EV.jsxs)("div", {
-         className: "BoardWallet",
-         children: [(0, EV.jsx)(dV, {
-           itemName: FV,
-           amount: XV
-         }), PV]
-       })
-     }
-     var DV = PV(41482);
-     const BV = "containmentCodexView";
- ... (1 more removed lines; see GitHub link above)
+   },
+   36534: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU
+     });
+     var qU = yU(2335),
+       RU = yU(1860);
+     const DU = new class {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L360-L372` → after: `L615-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L615-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L615-L641) · [Before (L360-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L360-L372)

```diff
-         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = VV => {
-           this.selectedId = VV, this.emit()
-         }
-       }
-       Oc(VV) {
-         this.entries = VV.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
-       }
-       buildSnapshot() {
-         return {
-           open: this.open,
-           entries: this.entries,
-           selectedId: this.selectedId
-         }
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+       }
+       save(UU, oU) {
+         UU !== this.userContext && this.sendHeld(), this.userContext = UU;
+         for (const [qU, RU] of oU) this.pending.set(qU, RU);
+         if (null !== this.timer) return;
+         const yU = this.lastSentAt + 1100 - Date.now();
+         yU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), yU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L376-L390` → after: `L668-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L668-L672) · [Before (L376-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L376-L390)

```diff
-         codexAnyDifficulty: `${OV}:codexNeedsAny`,
-         codexNormalOnly: `${OV}:codexNeedsNormal`,
-         codexHardOnly: `${OV}:codexNeedsHard`
-       },
-       hV = {
-         codexContained: "Contained",
-         codexEncountered: "Sighted",
-         codexUnidentified: "Unknown"
-       },
-       qV = {
-         codexContained: `${OV}:codexContainedBadge`,
-         codexEncountered: `${OV}:codexEncounteredBadge`,
-         codexUnidentified: `${OV}:codexUnidentifiedBadge`
-       },
-       GV = ["94%", "81%", "88%", "46%", "72%"];
+       offline: "homePage:onboardingNameNoAccount",
+       outdated: "general:updatedReloading",
+       busy: "homePage:changeNameTooFast",
+       server: "homePage:changeNameFailed"
+     };
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L393-L402` → after: `L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L675) · [Before (L393-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L393-L402)

```diff
-       let {
-         entry: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, cV.F)();
-       return (0, EV.jsx)("span", {
-         className: jV()("BoardBadge", hV[XV.codexEntryState]),
-         children: PV(qV[XV.codexEntryState])
-       })
+       return MU[UU]
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L406-L409` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L679) · [Before (L406-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L406-L409)

```diff
-       const {
-         t: XV
-       } = (0, cV.F)();
-       return "codexUnidentified" === VV.codexEntryState ? XV(`${OV}:codexUnidentifiedName`) : VV.codexEntryName
+       return (0, kU.e)(UU) ? "outdated" : UU instanceof qU.b ? 429 === UU.httpCode ? "busy" : "server" : "offline"
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L412-L429` → after: `L682-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L682-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L682-L688) · [Before (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L412-L429)

```diff
-     function RV(VV) {
-       let {
-         entry: XV
-       } = VV;
-       return "codexUnidentified" === XV.codexEntryState ? (0, EV.jsx)(rV, {
-         itemName: "Book"
-       }) : (0, EV.jsxs)("span", {
-         className: "CodexPhoto",
-         children: [(0, EV.jsx)(WV, {
-           anomalyId: XV.codexEntryId,
-           caught: "codexContained" === XV.codexEntryState
-         }), (0, EV.jsx)("img", {
-           className: "CodexPaperclip",
-           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
-           alt: "",
-           draggable: !1
- ... (2 more removed lines; see GitHub link above)
+     function TU(UU, oU, yU) {
+       return (0, VU.postJsonWithMetricsCookiesAndJsonResponse)(`${DU.clientSideServerUrls.indexUrl}${oU}`, yU, {
+         retries: 3
+       }, UU.getMetricsCookies()).catch((UU => (console.error("Bad response from the server when trying to change name:", oU, UU), {
+         outcome: "failed",
+         failure: nU(UU)
+       })))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L433-L458` → after: `L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L692) · [Before (L433-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L433-L458)

```diff
-       let {
-         entry: XV,
-         selected: PV,
-         onSelect: tV
-       } = VV;
-       const pV = "codexUnidentified" === XV.codexEntryState;
-       return (0, EV.jsxs)(zV, {
-         icon: (0, EV.jsx)(RV, {
-           entry: XV
-         }),
-         name: NV(XV),
-         selected: PV,
-         locked: pV,
-         className: jV()("CodexFolder", hV[XV.codexEntryState]),
-         onSelect: () => {
-           tV(XV.codexEntryId)
- ... (10 more removed lines; see GitHub link above)
+       return "outcome" in UU && "failed" === UU.outcome
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L462-L480` → after: `L696-L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L696-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L696-L699) · [Before (L462-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L462-L480)

```diff
-       let {
-         count: XV
-       } = VV;
-       const PV = [];
-       for (let tV = Math.min(XV, 25); tV > 0; tV -= 5) PV.push(Math.min(tV, 5));
-       return (0, EV.jsx)("span", {
-         className: "CodexTallyMarks",
-         "aria-hidden": "true",
-         children: PV.map(((VV, XV) => (0, EV.jsx)("span", {
-           className: jV()("CodexTallyGroup", {
-             Gate: 5 === VV
-           }),
-           children: Array.from({
-             length: Math.min(VV, 4)
-           }, ((VV, XV) => (0, EV.jsx)("span", {
-             className: "CodexTallyMark"
- ... (3 more removed lines; see GitHub link above)
+       return console.error("Error when trying to get with new name from DB", UU), {
+         outcome: "refused",
+         message: UU
+       }
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L482-L503` → after: `L701-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L701-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L701-L705) · [Before (L482-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L482-L503)

```diff
- 
-     function yV(VV) {
-       let {
-         contained: XV,
-         total: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, cV.F)();
-       return (0, EV.jsxs)("div", {
-         className: "CodexProgress",
-         children: [tV(`${OV}:codexProgress`, {
-           contained: String(XV),
-           total: String(PV)
-         }), (0, EV.jsx)("span", {
-           className: "CodexProgressMeter",
- ... (6 more removed lines; see GitHub link above)
+     async function pU(UU) {
+       const oU = await TU(UU, "/index/name/random", {});
+       return hU(oU) ? oU : "err" in oU ? PU(oU.err) : (UU.setPlayerName(oU.name), {
+         outcome: "changed",
+         name: oU.name
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L506-L572` → after: `L708-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L708-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L708-L716) · [Before (L506-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L506-L572)

```diff
- 
-     function xV(VV) {
-       let {
-         entry: XV,
-         fileNumber: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, cV.F)(), pV = "codexContained" === XV.codexEntryState;
-       return (0, EV.jsx)("section", {
-         className: "BoardDetail",
-         children: (0, EV.jsxs)("article", {
-           className: jV()("CodexDossier", hV[XV.codexEntryState]),
-           children: [(0, EV.jsx)("span", {
-             className: "CodexFileNumber",
-             children: tV(`${OV}:codexFileNumber`, {
- ... (51 more removed lines; see GitHub link above)
+     async function mU(UU, oU) {
+       const yU = await TU(UU, "/index/name/update", {
+         name: oU
+       });
+       return hU(yU) ? yU : "err" in yU ? PU(yU.err) : yU.nameExists ? {
+         outcome: "taken"
+       } : (UU.setPlayerName(oU), {
+         outcome: "changed",
+         name: oU
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L1517-L1525` → after: `L721-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L721-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L721-L733) · [Before (L1517-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L1517-L1525)

```diff
-       return {
-         ...VV,
-         locatorEntries: VV.locatorEntries.map((VV => {
-           const PV = VV.locatorEntryId === XV;
-           return VV.locatorEntryArmed === PV ? VV : {
-             ...VV,
-             locatorEntryArmed: PV
-           }
-         }))
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const qU = 1 === oU ? 1 : 10 ** (oU - 1),
+         DU = String(qU + Math.floor(yU() * (10 ** oU - qU)));
+       return `${UU.slice(0,RU.k-oU)}${DU}`
+     }
+     const wU = [1, 2, 3, 4];
+     async function KU(UU, oU) {
+       const yU = await mU(UU, oU);
+       if ("taken" !== yU.outcome) return yU;
+       for (const qU of wU) {
+         const yU = CU(oU, qU),
+           RU = await mU(UU, yU);
+         if ("taken" !== RU.outcome) return RU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/237.js` (Changed code · before: `L1531-L1565` → after: `L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474abR736) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-570b8c0ed3adc77a35600672aadc0cd788d2acb04fe2c542c6a02c6bbc5474ab) · [After (L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/237.js#L736) · [Before (L1531-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/237.js#L1531-L1565)

```diff
-         locatorNoticeKey: VV,
-         locatorNoticeRefused: !1,
-         locatorNoticeName: XV
-       }
-     }
-     const RX = "containmentLocatorView";
-     class MX extends XX {
-       constructor(VV, XV, PV, tV) {
-         super(VV, XV, PV, tV, ((VV, XV) => ({
-           messageType: "containmentLocatorAction",
-           data: {
-             locatorAction: VV,
-             locatorAnomalyId: XV
-           }
-         })), GX), this.snapshot = this.buildSnapshot()
-       }
- ... (19 more removed lines; see GitHub link above)
+         outcome: "taken"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/238.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/238.js` (49 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94)

#### 1. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L4)

```diff
-   36479: (VV, XV, PV) => {
+   36358: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6)

```diff
-       e: () => pV,
+       d: () => iU,
+       g: () => Fo,
+       h: () => bo,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L8` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L10-L16) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L8)

```diff
-       j: () => fV
+       k: () => No,
+       m: () => mo,
+       q: () => wo,
+       u: () => Ko,
+       w: () => so,
+       A: () => xo,
+       B: () => eo
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L10-L4600` → after: `L18-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L18-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L18-L33) · [Before (L10-L4600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L10-L4600)

```diff
-     var tV = PV(70);
-     const pV = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(VV) {
-         var XV;
-         return null !== (XV = this.inFlight.get(VV)) && void 0 !== XV ? XV : 0
-       }
-       setInFlight(VV, XV) {
-         this.getInFlight(VV) !== XV && (this.inFlight.set(VV, XV), this.notify())
-       }
-       subscribe(VV) {
-         return this.listeners.add(VV), () => {
-           this.listeners.delete(VV)
-         }
- ... (4575 more removed lines; see GitHub link above)
+     var qU = yU(295),
+       RU = yU(21),
+       DU = yU(99),
+       VU = yU(1980),
+       kU = yU(5793),
+       MU = yU(4594),
+       ZU = yU(4601),
+       nU = yU(38);
+     const {
+       windows: TU,
+       target: hU,
+       stepDown: PU,
+       stepUp: pU,
+       noGain: mU,
+       probe: CU
+     } = ZU.b, wU = 1e3 / 60 * 1.08, KU = 1e3 / 55, FU = 1e3 / 45, eU = 1e3 / 30 * .92, lU = 1e3 / 30 * 1.08;
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4602-L4603` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L35-L36) · [Before (L4602-L4603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L4602-L4603)

```diff
-       constructor(VV) {
-         this.market = VV, this.waypoints = new jV.d(Xp, "greenvilleGame:marketDistance")
+       constructor() {
+         this.lastMs = -1, this.runBand = -1, this.runLength = 0, this.votes60 = 0, this.votesMid = 0, this.sumMidMs = 0, this.votes30 = 0, this.steadyVotes30 = 0, this.steadyFastAfter30 = 0, this.capRuledOut = !1
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4606-L4626` → after: `L39-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L39-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L39-L47) · [Before (L4606-L4626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L4606-L4626)

```diff
-         this.waypoints.setRender(VV);
-         const PV = this.market.getView();
-         if (PV && this.waypoints.hasMarkers())
-           for (const {
-               key: tV,
-               target: pV
-             }
-             of PV.waypoints) this.waypoints.update(tV, pV[0], pV[1] + 1, pV[2], XV)
-       }
-     }
-     const tp = "greenvilleMapView",
-       pp = {
-         open: !1
-       };
-     class fp extends ZX {
-       constructor(VV, XV, PV) {
- ... (5 more removed lines; see GitHub link above)
+         const yU = UU - this.lastMs;
+         this.lastMs = UU;
+         const qU = function(UU) {
+           if (UU <= 0 || UU > 100) return -1;
+           if (UU <= wU) return 0;
+           if (UU >= KU && UU <= FU) return 1;
+           return UU >= eU && UU <= lU ? 2 : -1
+         }(yU);
+         0 === qU && 2 === this.runBand && oU && (this.steadyFastAfter30++, this.capRuledOut ||= this.steadyVotes30 >= 60 && this.steadyFastAfter30 >= .1 * this.steadyVotes30), qU !== this.runBand && (this.runBand = qU, this.runLength = 0), qU < 0 || ++this.runLength < 3 || (0 === … [truncated]
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4628-L4630` → after: `L49-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L49-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L49-L50) · [Before (L4628-L4630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L4628-L4630)

```diff
-       dropPresses() {}
-       set(VV) {
-         super.set(VV), this.nav.setFullMapOpen(VV.open)
+       hz() {
+         return this.votes60 >= 60 ? 60 : this.votesMid >= 60 ? 1e3 * this.votesMid / this.sumMidMs : this.votes30 >= 60 && !this.capRuledOut ? 30 : 60
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4665-L4681` → after: `L55-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L55-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L55-L78) · [Before (L4665-L4681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L4665-L4681)

```diff
-       return 100 * (VV + 1) + XV + (PV ? 1 : 0)
-     }
- 
-     function kp(VV, XV, PV, tV) {
-       return {
-         x0: ct + VV,
-         z0: ct + XV,
-         x1: ct + VV + PV - 1,
-         z1: ct + XV + tV - 1
-       }
-     }
-     let Lp = null;
- 
-     function Tp(VV, XV, PV, tV) {
-       if (tV && "outside" !== tV.kind) {
-         const {
- ... (1 more removed lines; see GitHub link above)
+       const {
+         fast: qU,
+         masked: RU,
+         longFrame: DU,
+         paced: VU
+       } = UU;
+       return !DU && (qU && !VU || oU) ? RU && !yU ? "hold" : "rise" : RU ? UU.dropping ? "break" : "hold" : (DU ? qU || oU : qU && !yU) ? "hold" : "break"
+     }
+     const aU = TU.windowMs,
+       OU = TU.settleMs,
+       JU = TU.graceMs,
+       GU = TU.minIntervals,
+       YU = 1e3 * GU / aU,
+       QU = Math.floor(1e4 / aU),
+       AU = mU.backoffMs,
+       HU = mU.maxMs;
+ ... (8 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4683-L4688` → after: `L80-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L80-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L80-L87) · [Before (L4683-L4688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L4683-L4688)

```diff
-         if (!Tt(PV, VV, XV) && Tt({
-             x0: PV.x0 - 2,
-             z0: PV.z0 - 2,
-             x1: PV.x1 + 2,
-             z1: PV.z1 + 2
-           }, VV, XV)) return tV
+         this.hooks = UU, this.step = void 0, this.lowest = void 0, this.phase = {
+           kind: "watch"
+         }, this.noGain = void 0, this.downUntilMs = void 0, this.downBackoffMs = void 0, this.noGainFps = void 0, this.keptFps = void 0, this.lenientUpFps = void 0, this.lenientUpAtMs = void 0, this.upFailures = void 0, this.upUntilMs = void 0, this.probeFailures = void 0, this.p … [truncated]
+         const kU = yU + 1;
+         this.downUntilMs = new Array(kU).fill(0), this.downBackoffMs = new Array(kU).fill(0), this.noGainFps = new Array(kU).fill(0), this.noGainFps[0] = null === RU ? 0 : RU.fps, this.keptFps = new Array(kU).fill(0), this.lenientUpFps = new Array(kU).fill(0), this.lenientUpAtMs  … [truncated]
+       }
+       currentStep() {
+         return this.step
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4690` → after: `L89-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L89-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L89-L165) · [Before (L4690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L4690)

```diff
-       return function(VV, XV, PV) {
+       frame(UU, oU, yU) {
+         let qU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this.refresh.frame(UU, yU && !qU), !yU) return void this.leave(UU);
+         const RU = UU - this.lastFrameMs,
+           DU = this.resizeStall(UU);
+         if (RU > 2e3 && !DU && this.leave(this.lastFrameMs), !this.wasMeasuring) return this.wasMeasuring = !0, this.lastFrameMs = UU, this.quietUntilMs = Math.max(this.quietUntilMs, UU + JU), this.graceUntilMs = UU + JU, this.windowStartMs = -1, void(this.slowStartMs = -1);
+         RU > 500 && (this.hitch(UU), DU && (this.slowStartMs = -1)), this.lastFrameMs = UU, UU >= this.quietUntilMs && this.countWindow(UU, oU, qU) || oU && UU >= this.graceUntilMs && this.countSlow(UU, qU)
+       }
+       countWindow(UU, oU, yU) {
+         if (this.windowStartMs < 0) return !!oU && (this.windowStartMs = UU, this.lastDrawnMs = UU, this.windowIntervals = 0, this.windowHeld = 0, this.windowMaxIntervalMs = 0, this.windowMasked = yU, !1);
+         if (this.windowMasked ||= yU, !oU) return this.windowHeld++, !1;
+         this.windowIntervals++, this.windowMaxIntervalMs = Math.max(this.windowMaxIntervalMs, UU - this.lastDrawnMs), this.lastDrawnMs = UU;
+         const qU = UU - this.windowStartMs;
+         if (qU < aU) return !1;
+         const RU = this.windowIntervals,
+           DU = 1e3 * RU / qU,
+ ... (61 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4692-L4693` → after: `L167-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L167-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L167-L168) · [Before (L4692-L4693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L4692-L4693)

```diff
-           eastWest: tV,
-           northSouth: pV
+           dropping: RU,
+           masked: DU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L4696-L5099` → after: `L180-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L180-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L180-L207) · [Before (L4696-L5099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L4696-L5099)

```diff
-           case "outside":
-             return cp;
-           case "street": {
-             const XV = VV.segment * kt + bt,
-               PV = VV.line * kt;
-             return {
-               kind: "street",
-               box: "eastWest" === VV.axis ? kp(XV, PV, kt - bt, bt) : kp(PV, XV, bt, kt - bt),
-               street: Zp[VV.axis][VV.line],
-               block: 100 * (VV.segment + 1)
-             }
-           }
-           case "junction": {
-             const fV = kp(VV.column * kt, VV.row * kt, bt, bt),
-               IV = [tV[VV.row], pV[VV.column]],
-               SV = "street" === (null === PV || void 0 === PV ? void 0 : PV.kind) ? PV.street : "junction" === (null === PV || void 0 === PV ? void 0 : PV.kind) ? PV.along : null,
- ... (388 more removed lines; see GitHub link above)
+           case "watch": {
+             DU || 1 !== oU || (this.baseFps[this.baseNext] = UU, this.baseNext = (this.baseNext + 1) % this.baseFps.length, this.baseCount = Math.min(this.baseCount + 1, this.baseFps.length));
+             const VU = !RU && this.keptAfterDip(this.step) && UU >= this.keptFps[this.step] * pU.recoverGain;
+             return void this.watch(UU, oU, rU(yU, VU, !1), RU, DU, qU)
+           }
+           case "down": {
+             if (VU.judged += oU, VU.fpsSum += UU * oU, VU.minFps = Math.min(VU.minFps, UU), DU || (VU.clean += oU, VU.cleanFpsSum += UU * oU, VU.cleanMinFps = Math.min(VU.cleanMinFps, UU)), VU.judged < PU.judgeWindows) return;
+             const yU = VU.clean > 0 ? VU.cleanFpsSum / VU.clean : VU.fpsSum / VU.judged;
+             if (yU >= VU.fromFps * PU.keepGain) {
+               const UU = VU.clean > 0 ? VU.cleanMinFps : VU.minFps;
+               this.keepDown(VU.from, VU.fromFps, yU, Math.min(UU, VU.fromFps * PU.keepGain), qU)
+             } else this.noGainFrom(VU, yU, qU);
+             return
+           }
+           case "up": {
+             const oU = this.keptAfterDip(VU.from),
+ ... (12 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L5101-L5774` → after: `L209-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L209-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L209-L325) · [Before (L5101-L5774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L5101-L5774)

```diff
-           })),
-           animate: !1
-         }
-       }
-       start(VV) {
-         this.terrain = new rp(VV, this.map, this.plots.plots)
-       }
-       dispose() {
-         this.terrain.dispose()
-       }
-       getAddress() {
-         return this.address
-       }
-       isInSewers() {
-         return this.inSewers
-       }
- ... (658 more removed lines; see GitHub link above)
+             return
+           }
+         }
+       }
+       watch(UU, oU, yU, qU, RU, DU) {
+         const VU = this.climbed;
+         null !== VU && !qU && !RU && ++VU.heldWindows >= pU.heldWindows && (this.climbed = null, this.record(DU, UU, "AZ"), this.hooks.AZ(this.step)), qU ? (this.dropRun += oU, this.dropRunFpsSum += UU * oU, this.dropRunMasked ||= RU, RU || (this.dropRunClean += oU, this.dropRunC … [truncated]
+         const kU = null !== this.climbed ? pU : PU;
+         if (this.dropRun >= (this.dropRunMasked ? kU.maskedWindows : kU.dropWindows)) {
+           const oU = this.dropRunClean > 0 ? this.dropRunCleanFpsSum / this.dropRunClean : this.dropRunFpsSum / this.dropRun,
+             yU = this.dropRunClean >= PU.dropWindows && oU < this.noGainFps[this.step] * mU.heavierShare;
+           this.resetDropRun();
+           const qU = this.climbed;
+           return void(null !== qU ? (this.failUp(this.step, qU.from, UU, DU), this.climbed = qU.below) : this.step < this.lowest && (yU || this.waitOver(DU)) && (this.climbing = !1, this.phase = {
+             kind: "down",
+             from: this.step,
+ ... (101 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L5777-L5785` → after: `L336-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L336-L337) · [Before (L5777-L5785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L5777-L5785)

```diff
-     function ef(VV) {
-       let {
-         controller: XV
-       } = VV;
-       (0, eV.j)(Pt, null);
-       const PV = XV.getPlace();
-       return "hudHome" !== (null === PV || void 0 === PV ? void 0 : PV.kind) || null === PV.runStartedAt ? null : (0, YV.jsx)(sf, {
-         startedAt: PV.runStartedAt
-       })
+     function BU() {
+       return (0, MU.E)(RU.e.get("clientEscMenuOptions").pixelScale) * (0, MU.A)()
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L5788-L5800` → after: `L340-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L340-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L340-L341) · [Before (L5788-L5800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L5788-L5800)

```diff
-     function sf(VV) {
-       let {
-         startedAt: XV
-       } = VV;
-       const PV = Math.max(0, Math.floor(-(0, ht.e)(XV)));
-       return (0, YV.jsx)("div", {
-         className: "GreenvilleMarketCountdown",
-         role: "timer",
-         children: (0, YV.jsxs)("div", {
-           className: "GreenvilleMarketCountdownTime FullyFancyText",
-           children: [Math.floor(PV / 60), ":", String(PV % 60).padStart(2, "0")]
-         })
-       })
+     function jU() {
+       return (0, MU.o)(BU())
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L5802-L5846` → after: `L343-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L343-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L343-L353) · [Before (L5802-L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L5802-L5846)

```diff
-     const Yf = "greenvilleSmugglerView",
-       Uf = {
-         open: !1,
-         deals: [],
-         soldOutSlots: [],
-         selected: 0,
-         rotatesAtMs: 0,
-         statusKey: null,
-         boughtSlot: null
-       };
-     class Cf extends ZX {
-       constructor(VV, XV, PV, tV) {
-         super(Uf, VV, XV), this.onBought = tV, this.purchases = void 0, this.day = 0, this.select = VV => {
-           this.set({
-             ...this.getView(),
-             selected: VV
- ... (29 more removed lines; see GitHub link above)
+     let SU = null;
+ 
+     function dU() {
+       if (null === SU) {
+         const UU = new URLSearchParams(window.location.search).get("stepProbe"),
+           oU = Number(null !== UU && void 0 !== UU ? UU : ""),
+           {
+             keepShare: yU,
+             weakKeepShare: qU
+           } = ZU.b.probe;
+         SU = 1 === oU ? (0, NU.f)() ? qU : yU : oU > .5 && oU < 1 ? oU : 0, null !== UU && 0 !== oU && 0 === SU && console.warn(`?stepProbe=${UU} is not 0, 1 or a share over 0.5 and under 1: the probe is off`)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L5856-L5867` → after: `L358-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L358-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L358-L359) · [Before (L5856-L5867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L5856-L5867)

```diff
-     function Of(VV) {
-       let {
-         deal: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, KV.F)(), [tV, pV] = XV;
-       return (0, YV.jsxs)(YV.Fragment, {
-         children: [(0, YV.jsx)(YX, {
-           item: tV
-         }), pV > 1 && ` ${PV("greenvilleGame:smugglerAmount",{amount:pV})}`]
-       })
+     function uU() {
+       return dU() > 0 ? gU : tU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L5870-L5871` → after: `L362-L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L362-L364) · [Before (L5870-L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L5870-L5871)

```diff
-     function Ff(VV, XV) {
-       return VV.boughtSlot === XV ? "bought" : VV.soldOutSlots.includes(XV) ? "soldOut" : "forSale"
+     function XU() {
+       const UU = nU.k.getItem(uU());
+       return "object" !== typeof UU || null === UU || "string" !== typeof UU.gpu ? null : UU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L5875-L5889` → after: `L368-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L368-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L368-L372) · [Before (L5875-L5889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L5875-L5889)

```diff
-       let {
-         state: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, KV.F)();
-       return (0, YV.jsxs)(YV.Fragment, {
-         children: ["bought" === XV && (0, YV.jsx)("span", {
-           className: "GreenvilleBoardBadge",
-           children: PV("greenvilleGame:smugglerJustBought")
-         }), "soldOut" === XV && (0, YV.jsx)("span", {
-           className: "GreenvilleBoardBadge Muted",
-           children: PV("greenvilleGame:smugglerSoldOut")
-         })]
-       })
+       return {
+         untilEpochMs: Date.now() + (UU.untilMs - performance.now()),
+         backoffMs: UU.backoffMs,
+         fps: UU.fps
+       }
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L5898-L5941` → after: `L376-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L376-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L376-L380) · [Before (L5898-L5941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L5898-L5941)

```diff
-       let {
-         view: XV,
-         gold: PV,
-         controller: tV
-       } = VV;
-       const {
-         t: pV
-       } = (0, KV.F)(), fV = XV.selected, IV = XV.deals[fV], [SV, , gV] = IV, jV = Ff(XV, fV), ZV = gV > PV;
-       return (0, YV.jsxs)(FX, {
-         icon: (0, YV.jsx)(UX, {
-           item: SV
-         }),
-         name: (0, YV.jsx)(Of, {
-           deal: IV
-         }),
-         badges: (0, YV.jsx)(Kf, {
- ... (28 more removed lines; see GitHub link above)
+       return void 0 === UU || "number" !== typeof UU.fps ? null : {
+         untilMs: performance.now() + (UU.untilEpochMs - Date.now()),
+         backoffMs: UU.backoffMs,
+         fps: UU.fps
+       }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L5944-L6003` → after: `L384-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L384-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L384-L389) · [Before (L5944-L6003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L5944-L6003)

```diff
-     function df(VV) {
-       var XV;
-       let {
-         controller: PV
-       } = VV;
-       const tV = (0, eV.j)(Yf, PV.getView()),
-         pV = mV(),
-         {
-           t: fV
-         } = (0, KV.F)(),
-         IV = (0, lf.d)(Ef, tV.rotatesAtMs, tV.open);
-       return 0 === tV.deals.length ? null : (0, YV.jsxs)(CX, {
-         open: tV.open,
-         onDismiss: PV.dismiss,
-         title: fV("greenvilleGame:smugglerTitle"),
-         className: "GreenvilleSmugglerBoard",
- ... (44 more removed lines; see GitHub link above)
+     function iU() {
+       if (null === cU) {
+         const UU = new URLSearchParams(window.location.search).get("msaa");
+         cU = RU.e.get("clientEscMenuOptions").antiAliasing && ("0" === UU || "1" !== UU && !(0, kU.f)("antiAliasing") && (0, NU.f)())
+       }
+       return cU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6021` → after: `L393-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L393-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L393-L399) · [Before (L6021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6021)

```diff
-       return VV ? `${VV.number}|${VV.street.name}` : ""
+       const oU = "number" === typeof UU ? Date.now() - UU : -1;
+       return oU >= 0 && oU < LU
+     }
+     let Uo = null;
+ 
+     function oo() {
+       return Uo ??= (0, DU.getDeviceDefaultPixelScale)(), yo(Uo)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6025-L6078` → after: `L403-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L403-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L403-L410) · [Before (L6025-L6078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6025-L6078)

```diff
-       let {
-         address: XV,
-         large: PV,
-         rootRef: tV
-       } = VV;
-       const fV = function(VV) {
-           switch (VV.kind) {
-             case "junction":
-               return [{
-                 street: VV.along,
-                 number: null
-               }, {
-                 street: VV.cross,
-                 number: null
-               }];
-             case "plot":
- ... (38 more removed lines; see GitHub link above)
+       const oU = RU.e.get("clientEscMenuOptions");
+       return oU.pixelSmoothing && !(0, kU.f)("pixelScale") && oU.pixelScale === UU
+     }
+     let qo = null,
+       Ro = 0;
+ 
+     function Do() {
+       if (null === qo || Ro !== BU()) {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6080-L6107` → after: `L412-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L412-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L412-L420) · [Before (L6080-L6107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6080-L6107)

```diff
-         const XV = tV.current,
-           pV = cV.current;
-         cV.current = {
-           large: PV,
-           top: XV.offsetTop,
-           height: XV.offsetHeight
-         }, pV.large === PV || 0 === pV.height || 0 === XV.offsetHeight || (0, ZV.b)() || (null === (VV = kV.current) || void 0 === VV || VV.cancel(), kV.current = XV.animate([{
-           transform: `translateY(${pV.top-XV.offsetTop}px) scale(${pV.height/XV.offsetHeight})`
-         }, {
-           transform: "none"
-         }], {
-           duration: 260,
-           easing: "ease-out"
-         }))
-       }), [PV, IV, uf(fV[0]), uf(fV[1])]), (0, pV.useEffect)((() => {
-         const VV = tV.current,
- ... (12 more removed lines; see GitHub link above)
+         Ro = BU();
+         const oU = Number(null !== (UU = new URLSearchParams(window.location.search).get(IU)) && void 0 !== UU ? UU : ""),
+           yU = jU();
+         if (oU > 0 && oU <= 1) qo = (0, MU.u)(yU, yU[0] / oU);
+         else {
+           const UU = XU(),
+             oU = Vo(yU, BU()),
+             qU = !(0, NU.i)() && fU(null === UU || void 0 === UU ? void 0 : UU.heldAt) && (null === UU || void 0 === UU ? void 0 : UU.heldTarget) === BU() ? null === UU || void 0 === UU ? void 0 : UU.heldN : void 0;
+           qo = "number" === typeof qU ? Math.min(oU, (0, MU.u)(yU, qU)) : oU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6109-L6132` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L422-L423) · [Before (L6109-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6109-L6132)

```diff
-       }), [tV]);
-       const [TV, wV] = fV;
-       return (0, YV.jsxs)("div", {
-         ref: tV,
-         className: LV()("GreenvilleNavSign", {
-           Large: PV
-         }),
-         children: [(0, YV.jsxs)("div", {
-           className: "GreenvilleNavBlade",
-           children: [null !== IV && (0, YV.jsx)("span", {
-             className: "GreenvilleNavHeader",
-             children: IV
-           }), (0, YV.jsx)(Df, {
-             blade: TV,
-             textRef: SV
-           })]
- ... (8 more removed lines; see GitHub link above)
+       }
+       return qo
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6135-L6153` → after: `L426-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L426-L427) · [Before (L6135-L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6135-L6153)

```diff
-     function Df(VV) {
-       let {
-         blade: XV,
-         textRef: PV
-       } = VV;
-       return (0, YV.jsxs)("span", {
-         ref: PV,
-         className: "GreenvilleNavBladeText",
-         children: [null !== XV.number && (0, YV.jsx)("span", {
-           className: "GreenvilleNavNumber",
-           children: XV.number
-         }), (0, YV.jsxs)("span", {
-           className: "GreenvilleNavStreet",
-           children: [XV.street.shortName, " ", (0, YV.jsx)("span", {
-             className: "GreenvilleNavSuffix",
-             children: XV.street.suffix
- ... (3 more removed lines; see GitHub link above)
+     function Vo(UU, oU) {
+       return (0, MU.u)(UU, (0, MU.w)(oU))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6179-L6285` → after: `L430-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L430-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L430-L432) · [Before (L6179-L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6179-L6285)

```diff
-     function qf(VV) {
-       var XV;
-       let {
-         controller: PV,
-         nav: tV
-       } = VV;
-       (0, eV.j)(Pt, null), (0, eV.j)(ip, null);
-       const {
-         t: fV
-       } = (0, KV.F)(), IV = (0, nV.c)(), SV = (0, pV.useRef)(null), gV = (0, pV.useRef)(null), jV = (0, pV.useRef)(null), cV = (0, pV.useRef)(null), bV = (0, pV.useRef)(null), kV = (0, pV.useRef)(null), LV = (0, MX.h)("hiddenPlayerNames"), TV = PV.getPlace(), wV = tV.getAddress() … [truncated]
-         if (tV) return {
-           key: "sewers",
-           name: VV("greenvilleGame:placeSewers"),
-           eyebrow: null
-         };
-         switch (XV.kind) {
- ... (91 more removed lines; see GitHub link above)
+     function ko(UU, oU, yU) {
+       const qU = UU.length - 1;
+       return !(0, DU.isMobile)() || dU() > 0 && (0, NU.f)() ? qU : Math.min(qU, Math.max(yU, Vo(UU, oU) + ZU.b.pixels.mobileRungsBelowStart))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6288-L6313` → after: `L435-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L435-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L435-L441) · [Before (L6288-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6288-L6313)

```diff
-     function Gf(VV) {
-       let {
-         title: XV,
-         tagRef: PV,
-         job: tV,
-         home: pV,
-         sewers: fV
-       } = VV;
-       return (0, YV.jsxs)("div", {
-         ref: PV,
-         className: LV()("GreenvillePlaceTag", {
-           Sewers: fV
-         }),
-         role: "status",
-         children: [null !== XV.eyebrow && (0, YV.jsx)("span", {
-           className: "GreenvillePlaceTagEyebrow",
- ... (10 more removed lines; see GitHub link above)
+     function Mo(UU, oU) {
+       var yU;
+       const qU = oU.indexOf(null !== (yU = UU.failedUpN) && void 0 !== yU ? yU : -1);
+       return qU >= 0 && fU(UU.failedUpAt) ? {
+         step: qU,
+         untilMs: performance.now() + ZU.b.stepUp.failWaitsMs[0]
+       } : null
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6316-L6362` → after: `L448-L449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L448-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L448-L449) · [Before (L6316-L6362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6316-L6362)

```diff
-     function Jf(VV) {
-       let {
-         job: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, KV.F)(), {
-         level: tV,
-         expInto: pV,
-         expNeeded: fV
-       } = XV, IV = 0 === fV;
-       return (0, YV.jsxs)("div", {
-         className: "GreenvillePlaceTagRow",
-         children: [(0, YV.jsx)("span", {
-           className: "GreenvillePlaceTagJob",
-           "aria-hidden": "true",
- ... (31 more removed lines; see GitHub link above)
+     function Po() {
+       for (const UU of ho) UU()
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6365-L6410` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L452-L453) · [Before (L6365-L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6365-L6410)

```diff
-     function Nf(VV) {
-       let {
-         status: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, KV.F)();
-       switch (XV.kind) {
-         case "hudTier":
-           return (0, YV.jsxs)("span", {
-             className: LV()("GreenvillePlaceChip", {
-               Locked: XV.locked
-             }),
-             children: [XV.locked && (0, YV.jsx)(LX.e, {
-               name: "lock"
-             }), PV(`greenvilleGame:${XV.tierKey}`)]
- ... (30 more removed lines; see GitHub link above)
+     function po() {
+       return no ? null : (Oo(), null === Zo ? (null !== Uo || null !== (0, DU.peekGpuVendor)() ? oo() : yo(1)) ? Do() : null : oo() ? Zo.currentStep() : null)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6413-L6434` → after: `L456-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L456-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L456-L461) · [Before (L6413-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6413-L6434)

```diff
-     function Rf(VV) {
-       let {
-         home: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, KV.F)();
-       return XV.pvp || XV.parkour || !XV.visitorsAllowed ? (0, YV.jsxs)("div", {
-         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
-         children: [XV.pvp && (0, YV.jsx)("span", {
-           className: "GreenvillePlaceChip Danger",
-           children: PV("greenvilleGame:houseChipPvp")
-         }), XV.parkour && (0, YV.jsx)("span", {
-           className: "GreenvillePlaceChip",
-           children: PV("greenvilleGame:houseChipParkour")
-         }), !XV.visitorsAllowed && (0, YV.jsxs)("span", {
- ... (6 more removed lines; see GitHub link above)
+     function mo() {
+       const UU = po();
+       if (null === UU) return null;
+       const oU = jU(),
+         yU = oU[Math.min(UU, oU.length - 1)];
+       return yU === Co() ? null : yU
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6446-L6447` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L464-L465) · [Before (L6446-L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6446-L6447)

```diff
-     function mf(VV) {
-       return null === VV ? "" : "jobs" === VV.kind ? VV.kind : `${VV.owner}|${VV.lineKey}|${VV.action}`
+     function Co() {
+       return (0, MU.r)(RU.e.get("clientEscMenuOptions").pixelScale, (0, MU.A)())
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6449-L6634` → after: `L467-L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L467-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L467-L469) · [Before (L6449-L6634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6449-L6634)

```diff
-     class VI {
-       constructor(VV, XV, PV, tV, pV) {
-         this.markers = VV, this.mZ = XV, this.send = PV, this.celebrate = tV, this.nav = pV, this.view = Hf, this.tries = void 0, this.confirmedHouse = "", this.pressed = new Map, this.moveInTimer = null, this.go = () => {
-           this.press({
-             tutorialAction: "go",
-             tutorialPlace: null
-           })
-         }, this.goTo = VV => {
-           this.press({
-             tutorialAction: "go",
-             tutorialPlace: VV
-           })
-         }, this.skip = VV => {
-           this.press({
-             tutorialAction: "skip",
-             tutorialOwner: VV
- ... (170 more removed lines; see GitHub link above)
+ 
+     function wo() {
+       return null !== Zo && null !== mo()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6638` → after: `L472-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L472-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L472-L476) · [Before (L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6638)

```diff
-     function PI() {}
+     function Ko() {
+       if (null === Zo) return !1;
+       const UU = mo();
+       return null !== UU && UU > Co()
+     }
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6640-L6662` → after: `L478-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L478-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L478-L479) · [Before (L6640-L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6640-L6662)

```diff
-     function tI(VV) {
-       let {
-         controller: XV
-       } = VV;
-       (0, eV.j)(Mf, null);
-       const PV = XV.getView().picker;
-       return (0, YV.jsx)(sX.c, {
-         show: null !== PV,
-         forcePointerUnlock: null !== PV,
-         close: PI,
-         globallyUniqueKey: "greenvilleHousePicker",
-         escDoesExit: !1,
-         closeOnPressBackground: !1,
-         padBackCloses: !1,
-         doGameplayStartStopOnShow: !0,
-         cameraKeeper: !0,
- ... (7 more removed lines; see GitHub link above)
+     function Fo() {
+       Po()
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6666-L6718` → after: `L483-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L483-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L483-L485) · [Before (L6666-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6666-L6718)

```diff
-       let {
-         picker: XV,
-         controller: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, KV.F)();
-       return (0, YV.jsxs)("section", {
-         className: "GreenvilleHousePicker",
-         role: "dialog",
-         "aria-modal": "true",
-         "aria-labelledby": XI,
-         children: [(0, YV.jsx)("h2", {
-           id: XI,
-           className: "GreenvilleHousePickerTitle",
-           children: tV("greenvilleGame:tutPickerTitle")
- ... (37 more removed lines; see GitHub link above)
+       return ho.add(UU), () => {
+         ho.delete(UU)
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6729-L6745` → after: `L488-L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L488-L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L488-L501) · [Before (L6729-L6745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6729-L6745)

```diff
-     function SI(VV) {
-       let {
-         controller: XV,
-         hud: PV
-       } = VV;
-       (0, eV.j)(Mf, null);
-       const tV = XV.getView().card;
-       return (0, YV.jsxs)(YV.Fragment, {
-         children: ["step" === (null === tV || void 0 === tV ? void 0 : tV.kind) && (0, YV.jsx)(gI, {
-           card: tV,
-           controller: XV,
-           hud: PV
-         }), "jobs" === (null === tV || void 0 === tV ? void 0 : tV.kind) && (0, YV.jsx)(jI, {
-           card: tV,
-           controller: XV
-         })]
- ... (1 more removed lines; see GitHub link above)
+     function so(UU, oU, yU) {
+       var RU;
+       if (null !== Zo || no || (0, NU.i)()) return;
+       const DU = (0, xU.d)(UU, oU, yU);
+       null !== DU && ((0, NU.l)(DU.vendor), "" !== DU.renderer && (0, qU.r)(DU.vendor, DU.renderer)), To = `${UU}:${(null===DU||void 0===DU?void 0:DU.renderer)||(null===DU||void 0===DU?void 0:DU.vendor)||""}`, (null === (RU = XU()) || void 0 === RU ? void 0 : RU.gpu) !== To && (n … [truncated]
+         gpu: To
+       }), qo = null), ao(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var UU;
+           null === (UU = Zo) || void 0 === UU || UU.hidden()
+         } catch (oU) {
+           xo(), console.error("The quality steps stopped", oU)
+         }
+       }))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6748-L6786` → after: `L505-L546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L505-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L505-L546) · [Before (L6748-L6786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6748-L6786)

```diff
-     function gI(VV) {
-       let {
-         card: XV,
-         controller: PV,
-         hud: tV
-       } = VV;
-       const {
-         t: pV
-       } = (0, KV.F)(), {
-         isTouchScreen: fV
-       } = (0, OV.k)(["isTouchScreen"]);
-       (0, eV.j)(Pt, null);
-       const IV = tV.getPlace(),
-         SV = "hudJob" === (null === IV || void 0 === IV ? void 0 : IV.kind) && "quarry" === IV.place,
-         gV = pV(`greenvilleGame:${XV.lineKey}${XV.byDevice&&fV?"Touch":""}`, {
-           count: (0, MV.c)(XV.count),
- ... (23 more removed lines; see GitHub link above)
+     function ao() {
+       var UU;
+       const oU = null !== (UU = XU()) && void 0 !== UU ? UU : {
+           gpu: To
+         },
+         yU = jU();
+       ro = BU();
+       const qU = Do();
+       Zo = new bU({
+           changed: Po,
+           TT: () => {
+             Jo({
+               heldN: void 0
+             })
+           },
+           AZ: UU => {
+ ... (26 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6788-L6795` → after: `L548-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L548-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L548-L572) · [Before (L6788-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6788-L6795)

```diff
-         compactAction: ZV,
-         children: [jV && (0, YV.jsx)("div", {
-           className: "GreenvilleTutorialCardBar",
-           "aria-hidden": "true",
-           children: (0, YV.jsx)("span", {
-             style: {
-               width: `${Math.min(100,100*XV.count/XV.goal)}%`
-             }
+         function(UU) {
+           const oU = {
+             get step() {
+               return UU.currentStep()
+             },
+             get n() {
+               var UU;
+               return null !== (UU = mo()) && void 0 !== UU ? UU : Co()
+             },
+             get scale() {
+               var UU;
+               return jU()[0] / (null !== (UU = mo()) && void 0 !== UU ? UU : Co())
+             },
+             get msaaOff() {
+               return iU()
+             },
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6797-L6804` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L574) · [Before (L6797-L6804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6797-L6804)

```diff
-         }), (ZV || XV.skippable) && (0, YV.jsxs)("div", {
-           className: "GreenvilleTutorialCardActions",
-           children: [ZV, XV.skippable && (0, YV.jsx)(ZI, {
-             owner: XV.owner,
-             controller: PV
-           })]
-         })]
-       })
+         }(Zo), Po()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6807-L6850` → after: `L577-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L577-L578) · [Before (L6807-L6850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6807-L6850)

```diff
-     function jI(VV) {
-       let {
-         card: XV,
-         controller: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, KV.F)();
-       return (0, YV.jsxs)(cI, {
-         heading: (0, YV.jsx)("span", {
-           className: "GreenvilleTutorialCardLine",
-           children: tV("greenvilleGame:tutJobsTitle")
-         }),
-         children: [(0, YV.jsx)("ul", {
-           className: "GreenvilleTutorialCardJobs",
-           children: XV.places.map((VV => (0, YV.jsxs)("li", {
- ... (28 more removed lines; see GitHub link above)
+     function Oo() {
+       null !== Zo && BU() !== ro && (qo = null, ao())
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6854-L6867` → after: `L582-L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L582-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L582-L585) · [Before (L6854-L6867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6854-L6867)

```diff
-       let {
-         owner: XV,
-         controller: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, KV.F)();
-       return (0, YV.jsx)(TX.e, {
-         className: "GreenvilleTutorialCardSkip",
-         touchPressOn: "pointerup",
-         onClick: () => {
-           PV.skip(XV)
-         },
-         children: tV("guide" === XV ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
+       nU.k.setItem(uU(), {
+         ...XU(),
+         ...UU,
+         gpu: To
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6871-L6900` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L593-L594) · [Before (L6871-L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6871-L6900)

```diff
-     function cI(VV) {
-       let {
-         heading: XV,
-         compactAction: PV,
-         children: tV
-       } = VV;
-       const fV = (0, fI.g)(),
-         [IV, SV] = (0, pV.useState)(!1),
-         gV = fV && !IV;
-       return (0, YV.jsxs)("div", {
-         className: LV()("GreenvilleTrackerCard GreenvilleTutorialCard", {
-           Compact: gV
-         }),
-         children: [(0, YV.jsxs)("div", {
-           className: "GreenvilleTutorialCardHead",
-           children: [fV && (0, YV.jsxs)("button", {
- ... (14 more removed lines; see GitHub link above)
+     function Ho() {
+       Go++
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6903-L6934` → after: `L597-L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L597-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L597-L599) · [Before (L6903-L6934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6903-L6934)

```diff
-     function bI(VV) {
-       let {
-         controller: XV
-       } = VV;
-       (0, eV.j)(Mf, null), (0, eV.j)(zp, null);
-       const {
-         isTouchScreen: PV
-       } = (0, OV.k)(["isTouchScreen"]), {
-         t: tV
-       } = (0, KV.F)(), pV = XV.getTarget(), fV = XV.getShownHome();
-       return null === pV && null === fV ? null : (0, YV.jsxs)("div", {
-         className: "GreenvilleMarketWaypoints",
-         children: [null !== pV && (0, YV.jsx)(mt, {
-           bind: XV.markers.bindMarker(Af),
-           house: !0,
-           label: tV(pV.labelKey),
- ... (16 more removed lines; see GitHub link above)
+     function bo(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       Oo(), null !== Zo && (UU - Qo >= 1e3 && (Ao = Go - Yo > ZU.b.sceneChange.meshesPerSecond, Yo = Go, Qo = UU), vU.d.isHeld() || zU.e.isHeld() ? Zo.paused(UU) : Zo.frame(UU, oU, yU && !document.hidden && oo(), Ao || qU > 0 || (0, VU.j)()))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L6936-L7032` → after: `L601-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L601-L605) · [Before (L6936-L7032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L6936-L7032)

```diff
-     const kI = function(VV, XV, PV, tV) {
-       let ZV, {
-         localPlayerId: kV
-       } = tV;
-       const LV = new Wt((VV => {
-           fV.j.mZ(rt, VV)
-         })),
-         TV = new bV((VV => {
-           fV.j.mZ(cV, VV)
-         }), LV.holdFor),
-         wV = {
-           onGain: () => {
-             ZV.playSound(kV, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
-           },
-           onCoinLanded: (VV, XV) => {
-             ZV.playSound(kV, "pickUp", .3, 1 + .5 * VV / Math.max(1, XV - 1))
- ... (81 more removed lines; see GitHub link above)
+ 
+     function xo() {
+       if (!no) {
+         no = !0, null !== Zo && (Zo = null, Jo({
+           noGain: void 0
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L7034-L7119` → after: `L607-L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L607-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L607-L610) · [Before (L7034-L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L7034-L7119)

```diff
-       nV.push(sV, YV, UV, rV, WV, dV, OV);
-       let aV = null,
-         iV = null,
-         zV = null;
-       return {
-         onCreate: VV => {
-           ZV = VV, EV.start(VV), FV = new Pp(CV), KV = new VI(new jV.d(Xp, "greenvilleGame:marketDistance"), (VV => {
-             fV.j.mZ(Mf, VV)
-           }), (XV => {
-             VV.sendMessageToServer("greenvilleTutorialAction", XV)
-           }), LV.celebrate, EV), aV = (0, gV.U)((0, pV.createElement)(pV.Fragment, null, (0, pV.createElement)(GV, {
-             controller: TV
-           }), (0, pV.createElement)(ut, {
-             controller: LV
-           }), (0, pV.createElement)(xt, {
-             market: CV,
- ... (70 more removed lines; see GitHub link above)
+         try {
+           Po()
+         } catch (UU) {
+           console.error("The quality steps' resize to the player's n failed", UU)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L7123-L7126` → after: `L614-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L614-L617) · [Before (L7123-L7126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L7123-L7126)

```diff
-   },
-   42516: (VV, XV, PV) => {
-     function tV(VV) {
-       return document.querySelector(`.HotBar [data-inven-idx="${VV}"]`)
+ 
+     function No() {
+       var UU;
+       null === (UU = Zo) || void 0 === UU || UU.resized(performance.now())
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L7132` → after: `L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L620) · [Before (L7132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L7132)

```diff
-   42534: (VV, XV, PV) => {
+   36360: (UU, oU, yU) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/238.js` (Changed code · before: `L7137-L7170` → after: `L624-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94R624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-3b7a10ac08745df4a7cfb0bc44ce15577100992b9be297b582389f4399187d94) · [After (L624-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/238.js#L624-L649) · [Before (L7137-L7170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/238.js#L7137-L7170)

```diff
-     var tV = PV(11060);
-     const pV = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       fV = [150, 150, 150],
-       IV = -2147483648;
-     class SV {
-       constructor(VV) {
-         this.averages = VV, this.byId = new Map
-       }
-       get(VV) {
-         var XV, PV, IV, SV, gV;
-         const jV = this.byId.get(VV);
-         if (void 0 !== jV) return jV;
-         const ZV = null !== (XV = null === (PV = tV.j[VV]) || void 0 === PV ? void 0 : PV.name) && void 0 !== XV ? XV : "",
- ... (18 more removed lines; see GitHub link above)
+     var qU = yU(99),
+       RU = yU(138);
+ 
+     function DU(UU, oU, yU) {
+       if ("webgpu" === UU) return yU ? ((0, qU.seedGpuVendor)(yU), {
+         vendor: yU,
+         renderer: ""
+       }) : null;
+       try {
+         const yU = function(UU, oU) {
+           if ("transferControlToOffscreen" in oU) return "webgl" === UU ? oU.getContext("webgl2") : oU.getContext("webgl");
+           return oU.getContext("webgl2")
+         }(UU, oU);
+         "webgl" === UU && yU && (0, RU.x)(yU);
+         const DU = null === yU || void 0 === yU ? void 0 : yU.getExtension("WEBGL_debug_renderer_info");
+         if (yU && DU) {
+ ... (10 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/239.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/239.js` (35 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034)

#### 1. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L2)

```diff
- export const ids = [239, 262];
+ export const ids = [239];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L4)

```diff
-   38762: (VV, XV, PV) => {
+   36456: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L6-L10` → after: `L6-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L6-L29) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L6-L10)

```diff
-       capturePreviewPicture: () => JV,
-       holdPreviewsLow: () => IV.f,
-       openLiveFigure: () => GV,
-       pageRenderBackend: () => vV.y,
-       rasterNametag: () => AV
+       MAX_BLOCK_ID: () => qU,
+       armourReductionOf: () => IU,
+       clipSizeOf: () => LU,
+       creativeAltNames: () => Vo,
+       creativeCategoryOf: () => iU,
+       creativeItemCategories: () => kU,
+       creativeItemCategoryIcons: () => MU,
+       creativeItemIds: () => cU,
+       descriptionOf: () => vU,
+       displayNameOf: () => zU,
+       dropsNothing: () => SU,
+       enchantmentPerksOf: () => EU,
+       gunTypeOf: () => jU,
+       harvestsNullLevelOf: () => dU,
+       isDevOnlyItem: () => yo,
+       itemIsDisabled: () => Ro,
+ ... (8 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L12-L73` → after: `L31-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L31-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L31-L35) · [Before (L12-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L12-L73)

```diff
-     var tV = PV(1400),
-       pV = PV(3929),
-       fV = PV(36497),
-       IV = PV(38764),
-       SV = PV(38769),
-       gV = PV(4274),
-       jV = PV(38776),
-       ZV = PV(38781),
-       cV = PV(38888),
-       bV = PV(5280);
-     var kV = PV(5302);
-     var LV = PV(5290);
-     const TV = new(PV(38920).b)(new URL(PV.p + PV.u(42), PV.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
- ... (46 more removed lines; see GitHub link above)
+     const qU = 8629,
+       RU = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       DU = "S-$SW$$R&$bK2$)$'$)$4$)$X*$I6$-$%$%$PH1$EI1$%%%$]5$b7$aL4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$^C1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$cZ3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       VU = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       kU = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L75-L78` → after: `L37-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L37-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L37-L47) · [Before (L75-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L75-L78)

```diff
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
-         worker: "bloxd-figure-picture-worker",
-         keep: "bloxd-figure-picture-keep"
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
+         worldTools: "Code Block"
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L80-L88` → after: `L49-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L49-L51) · [Before (L80-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L80-L88)

```diff
- 
-     function dV(VV, XV) {
-       try {
-         performance.measure(VV, {
-           start: XV,
-           end: performance.now()
-         })
-       } catch {}
-     }
+     var ZU = yU(5132),
+       nU = yU(5134);
+     const TU = Object.freeze([]);
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L91-L95` → after: `L54-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L54-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L54-L57) · [Before (L91-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L91-L95)

```diff
-       const XV = Math.min(VV.width, Math.round(VV.height * bV.e));
-       return {
-         canvas: VV,
-         x: Math.round((VV.width - XV) / 2),
-         width: XV
+       let oU = null;
+       return yU => {
+         var qU;
+         return oU ??= (0, nU.v)(UU, 10201), null !== (qU = oU[yU]) && void 0 !== qU ? qU : 0
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L99-L196` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L61-L68) · [Before (L99-L196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L99-L196)

```diff
-     function iV(VV, XV, PV, tV) {
-       return new Promise((pV => {
-         let fV = !1;
-         const SV = tV => {
-           (0, IV.b)((() => {
-             if (!XV() || !VV.isConnected) return void pV();
-             const IV = aV(VV),
-               gV = zV(IV);
-             if (null === gV) return void pV();
-             const jV = PV.wanted(gV.height);
-             if ("take" !== jV) return "Pc" === jV && PV.Pc(), void pV();
-             const ZV = (0, LV.y)(),
-               cV = () => {
-                 tV > 1 && XV() ? SV(tV - 1) : pV()
-               },
-               bV = VV => {
- ... (82 more removed lines; see GitHub link above)
+     function PU(UU, oU, yU) {
+       const qU = hU(UU);
+       let RU = null,
+         DU = [];
+       return UU => {
+         const VU = qU(UU);
+         if (0 !== VU) return null === RU && (RU = oU.split(nU.p), DU = new Array(RU.length)), DU[VU - 1] ??= yU(RU[VU - 1])
+       }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L200-L209` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L72) · [Before (L200-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L200-L209)

```diff
-       let {
-         canvas: XV,
-         width: PV
-       } = VV;
-       if (0 === PV || 0 === XV.height) return null;
-       const tV = Math.min(1, rV / XV.height);
-       return {
-         width: Math.max(1, Math.round(PV * tV)),
-         height: Math.max(1, Math.round(XV.height * tV))
-       }
+       return UU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L213-L228` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L76) · [Before (L213-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L213-L228)

```diff
-       const XV = zV(VV);
-       if (null === XV) return null;
-       const {
-         canvas: PV,
-         x: tV,
-         width: pV
-       } = VV, fV = document.createElement("canvas");
-       fV.width = XV.width, fV.height = XV.height;
-       const IV = fV.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return IV ? (IV.drawImage(PV, tV, 0, pV, PV.height, 0, 0, fV.width, fV.height), function(VV) {
-         for (let XV = 3; XV < VV.length; XV += 4)
-           if (0 !== VV[XV]) return !0;
-         return !1
-       }(IV.getImageData(0, 0, fV.width, fV.height).data) ? fV.toDataURL("image/webp", .85) : null) : null
+       return UU === nU.g ? null : (0, nU.y)(UU)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L230-L240` → after: `L78-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L78-L82) · [Before (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L230-L240)

```diff
-     var vV = PV(38928);
-     const DV = 16,
-       BV = {
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: IV.q
-       },
-       QV = 30,
-       oV = 1e4,
-       hV = SV.d * bV.e / bV.b,
-       qV = 40;
+     const CU = PU("T$$#&#$T'#$F$#$$%$B#$>#$##=$$1$.)$*#$(&$)#)$N$#$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$+##$&#$$%$*/$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$*&$T$&$($$$*$(#$$1$$1$$1$$1$$1$$1$$)$$)$$)$$)$$)$*)$N2#$.($$1$$)$T$$$,#$4#$)##$V'#$)#[$$+#$#$($$'#%$&$$N)*$4#$ … [truncated]
+       wU = PU("$J$#$&$$F&$23$$J$$$A$$c$$,^'$&H2$$'$$'$$0$*9$$R$#49$$($$&$$%$$$#,C(##$$#$&U)#$#$$($B+#2R$$1#7$%#+$6#$$)$J$O$#*-$1#M1$$a$$&'#%$&)$$4$.&$(;$*%$$$$$#$$#$,Z/$$T&$&V$$$Z-$###$%/V$O$$&2$*5#X$#$V%.$&2$&#$*&$$5$$E$#c2R1$&$$cc$c]$$$R%$*G=$]/=$2:$J5-$b*#G$$,S%#%$+##$#4+#+##$ … [truncated]
+       KU = new Map,
+       FU = new Map;
+     let eU = -1;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L242-L389` → after: `L84-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L84-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L84-L101) · [Before (L242-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L242-L389)

```diff
-     function GV(VV, XV, PV, jV) {
-       let ZV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
-         dx: 0,
-         dy: 0
-       });
-       const cV = fV.h.openCharacter(VV, "player");
-       let bV = !1,
-         LV = !1,
-         TV = null;
-       const wV = {
-         alpha: fV.b.player.yaw,
-         beta: fV.b.player.pitch
-       };
-       let nV = wV,
-         eV = null;
-       const sV = () => {
- ... (132 more removed lines; see GitHub link above)
+     function lU(UU, oU, yU) {
+       eU !== (0, ZU.i)() && (eU = (0, ZU.i)(), KU.clear(), FU.clear());
+       let qU = UU.get(oU);
+       return void 0 === qU && (qU = yU(), void 0 !== qU && UU.set(oU, qU)), qU
+     }
+     const sU = PU("_$XP+###Y$#b'#%$=%/#I'%##7%))+%[%(#%9##%)(#%9(#%?(I$%'('%%('%%('%%('%#(%%%('%%('%%('%#(%%%('%#('%%('%%('%%('%%('%#(%%#(%%#(%%%('%#(%%%(#%I%##%%)M&%A)A%A)b&%b&(Q.%)(#%)(W%%#(1%#(-%#(#%#(Q$%#(G(%/(#%1('%I%$O&%+$+&3(-$%%+$+&3(-$%%+$+&3(-$%%+$+&3(-$?&#%#$3(-$+&#%#$ … [truncated]
+       rU = PU("J,##O$##$#%/$#%/$#%/$-%9$1%#$)%A$#%b&$1%-$[+%S%$%%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%/$#%9$M2#+%-$#%/$#%/$#%/$#%%$-&/$-%+$9%3$-%E$$b%%I%$A%#$%%=$b(&-$-&#%/$#%/$#%/$#%%$-&)%'$-%#$7%M'$E+%#$%%#$?%K)$5%#$-&#%%$#%+$#%/$#%/$#%/$#%%$-&Q$%#$-& … [truncated]
+       aU = PU(".__+#%#%#%#%#%#%#%#%%%#%#%#%%%#%#%#", "30|20|16|1|2|5|7|12|8|100|21|24|22|75", Number),
+       OU = PU("&WQ+#####%####################$#%#,#%#####,%&#)#,#.#%#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1#$#'#,#0#1$HD$'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$8'#*#/#,#&$1'#*# … [truncated]
+       JU = PU(">__+#%#)$)%9$", "none|sniper", pU),
+       GU = PU("*__+#%#%#%#%$%#)&%(%%%$%%)$)'%&", "semi_automatic|submachine|rifle|pistol|shotgun", pU),
+       YU = hU("]%SX+#c&M.$4E2$44$44$44$49$4/$4/$4/$"),
+       QU = hU("$a&#$9$Z$K?$&;$$[($(c($6Y&$$)$$$$&G%$*$$$*$(V*$Z$V$$$#$$#$&+$$#$$%$$$$$$$$$$&$$$#$$($,E0$$T&$&V$$D$`-$(%$6*$$%$T$M$$$L%$6;$$$$$2$$W:$*D^%$$N%$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$BB$2O'$2*$2*$2*$2*$2*$2*$2*$2*$2*$:*$0=$&^$$$N$$(Q$$$]$$.#$&6$$K%$:.$*I$$*&$*S+$V$,$H&&$"),
+       AU = PU("$KQ+#######%#$ZD$$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%(#$#%#&#'%($]$(.1($'(.1($'(.1($'(.1($2(.+($((.+($((.+($((.+($C&($@$", "1|2|3|4|5", (UU => "" === UU ? null : Number(UU))),
+       HU = PU("$F(#$%$$&#$)%$)%$0$$,$$%$$&$$6$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$@$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$%$$'$$I$%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$)%$.#$'&$'&$'&$'&$'&$'&$'&$'&$'&$'&$' … [truncated]
+       bU = PU(",XP+####$/#+#+###+#4####1+##S(+$$#2A#$H%#$%0$%0$%0$%0$%0$%0$%0$%0$%0$U.0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0$%0:C/(:.($Y$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$($$$#&#'#(#*++#0$%0&&(&$(?+$#(#0$%0&&(&#(,#+$#(#0$%0&&(&#(,#+$#(#0$%0 … [truncated]
+ ... (2 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L391-L400` → after: `L103-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L103-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L103-L107) · [Before (L391-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L391-L400)

```diff
-     function JV(VV, XV) {
-       return new Promise((PV => {
-         const tV = pV => {
-           (0, IV.b)((() => {
-             if (!XV()) return void PV(null);
-             const fV = VV.isConnected ? uV(aV(VV)) : null;
-             null !== fV || pV <= 1 || !VV.isConnected ? PV(fV) : tV(pV - 1)
-           }))
-         };
-         tV(QV)
+     function zU(UU) {
+       const oU = CU(UU);
+       return null !== oU ? oU : lU(KU, UU, (() => {
+         const oU = (0, ZU.g)(UU);
+         return void 0 === oU ? void 0 : (0, nU.E)(oU)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L405-L422` → after: `L111-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L111-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L111-L116) · [Before (L405-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L405-L422)

```diff
-     function RV(VV, XV) {
-       let {
-         canvas: PV,
-         x: tV,
-         width: pV
-       } = VV;
-       if (0 === pV || 0 === PV.height) return null;
-       if (NV ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === NV) return null;
-       const fV = NV.canvas;
-       fV.height = Math.min(PV.height, XV), fV.width = Math.max(1, Math.round(pV * fV.height / PV.height));
-       const IV = NV;
-       return IV.imageSmoothingQuality = "high", IV.drawImage(PV, tV, 0, pV, PV.height, 0, 0, fV.width, fV.height), {
-         cols: fV.width,
-         rows: fV.height,
- ... (2 more removed lines; see GitHub link above)
+     function vU(UU) {
+       const oU = wU(UU);
+       return null !== oU ? oU : lU(FU, UU, (() => {
+         var oU;
+         return null !== (oU = (0, nU.B)(zU(UU))) && void 0 !== oU ? oU : void 0
+       }))
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L426-L428` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L120) · [Before (L426-L428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L426-L428)

```diff
-       for (let XV = 3; XV < VV.length; XV += 4)
-         if (0 !== VV[XV]) return !0;
-       return !1
+       return sU(UU)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L465-L469` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L124) · [Before (L465-L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L465-L469)

```diff
-       var XV;
-       return {
-         ...SV.store,
-         yaw: SV.store.yaw + (null !== (XV = tV.c[VV].previewYaw) && void 0 !== XV ? XV : 0)
-       }
+       return rU(UU)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L491-L630` → after: `L127-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L127-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L127-L128) · [Before (L491-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L491-L630)

```diff
-     function gV(VV, XV) {
-       VV instanceof Promise ? VV.then(XV).catch((VV => {
-         console.error("Couldn't open the preview", VV)
-       })) : XV(VV)
-     }
-     class jV {
-       constructor(VV) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, gV(VV, (VV => {
-           this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
-         }))
-       }
-       show(VV) {
-         var XV;
-         this.view = VV, null === (XV = this.opened) || void 0 === XV || XV.show(VV)
-       }
-       resize(VV, XV) {
- ... (124 more removed lines; see GitHub link above)
+     function LU(UU) {
+       return aU(UU)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L642-L645` → after: `L131-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L131-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L131-L132) · [Before (L642-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L642-L645)

```diff
-     function fV(VV, XV, PV) {
-       let [fV, IV] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [VV, XV], SV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : tV, gV = Math.min(Number.isFinite(PV) && PV > 0 ? PV : 1, pV);
-       const jV = Math.max(0, fV, VV) * Math.max(0, IV, XV) * gV * gV;
-       return jV > SV && (gV *= Math.sqrt(SV / jV)), [Math.max(1, Math.floor(Math.max(0, VV) * gV)), Math.max(1, Math.floor(Math.max(0, XV) * gV))]
+     function IU(UU) {
+       return OU(UU)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L667-L672` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L135-L136) · [Before (L667-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L667-L672)

```diff
-     function ZV() {
-       0 === fV && (IV = !1, SV = !1), fV++;
-       let VV = !1;
-       return () => {
-         VV || (VV = !0, fV--)
-       }
+     function BU(UU) {
+       return JU(UU)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L676` → after: `L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L140) · [Before (L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L676)

```diff
-       VV && (SV = !0)
+       return GU(UU)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L679-L680` → after: `L143-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L143-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L143-L144) · [Before (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L679-L680)

```diff
-     function bV() {
-       return SV
+     function SU(UU) {
+       return 0 !== QU(UU)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L684` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L148) · [Before (L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L684)

```diff
-       IV = VV
+       return AU(UU)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L687-L688` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L151-L152) · [Before (L687-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L687-L688)

```diff
-     function LV() {
-       return fV > 0
+     function uU(UU) {
+       return 0 !== YU(UU)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L692` → after: `L156-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L156-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L156-L159) · [Before (L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L692)

```diff
-       return !(fV > 0 && (IV || VV - gV < 1e3 / tV - pV)) && (gV = VV, !0)
+       const oU = HU(UU);
+       if (void 0 === oU || oU.startsWith(nU.l)) return null === oU || void 0 === oU ? void 0 : oU.slice(nU.l.length);
+       const yU = (0, ZU.g)(UU);
+       return void 0 === yU ? void 0 : `${yU}${nU.p}${oU}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L696-L698` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L163-L164) · [Before (L696-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L696-L698)

```diff
-       return jV.push(VV), () => {
-         jV = jV.filter((XV => XV !== VV))
-       }
+       var oU;
+       return null !== (oU = bU(UU)) && void 0 !== oU ? oU : TU
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L702-L708` → after: `L169-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L169-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L169-L174) · [Before (L702-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L702-L708)

```diff
-       if (0 === jV.length) return;
-       const VV = jV;
-       jV = [];
-       for (const PV of VV) try {
-         PV()
-       } catch (XV) {
-         console.warn("[bloxd-previews] an after-draw callback threw", XV)
+       if (null === WU) {
+         const UU = [],
+           oU = new nU.q(RU);
+         let yU = 0;
+         for (; !oU.done;) yU += (0, nU.H)(oU.next()), UU.push(yU);
+         WU = Object.freeze(UU)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L711-L712` → after: `L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L178) · [Before (L711-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L711-L712)

```diff
-   },
-   39119: (VV, XV, PV) => {
+ 
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L714` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L180) · [Before (L714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L714)

```diff
-       return "fetch" === VV || "timeout" === VV || "integrity" === VV ? "download" : "browser"
+       return xU(UU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L729-L753` → after: `L184-L185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L184-L185) · [Before (L729-L753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L729-L753)

```diff
-       return "download" === VV ? {
-         icon: "wifi",
-         title: "wasmScreens:downloadFailedTitle",
-         help: "wasmScreens:downloadFailedHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       } : "memory" === VV || "noContext" === VV || "graphicsLost" === VV ? {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${VV}Title`,
-         help: `wasmUnsupported:${VV}Help${XV?"App":""}`,
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
- ... (9 more removed lines; see GitHub link above)
+       var yU;
+       return 0 !== ((null !== (yU = NU(UU)) && void 0 !== yU ? yU : 0) & oU)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L756-L760` → after: `L188-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L188-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L188-L189) · [Before (L756-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L756-L760)

```diff
-     function IV(VV, XV) {
-       return {
-         ...fV(VV, XV),
-         help: XV ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${VV}StillHelp`
-       }
+     function Uo(UU) {
+       return fU(UU, nU.e.OnlyInSearch)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L764-L772` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L193) · [Before (L764-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L764-L772)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${VV}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       return fU(UU, nU.e.OnlyInCategory)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L775-L786` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L196-L197) · [Before (L775-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L775-L786)

```diff
-     function gV(VV, XV) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: XV ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: VV.code
-         },
-         discordLink: XV,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
+     function yo(UU) {
+       return fU(UU, nU.e.DevOnly)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L789-L798` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L200-L201) · [Before (L789-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L789-L798)

```diff
-     function jV() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
+     function qo(UU) {
+       return !fU(UU, nU.e.HiddenByDefault) && void 0
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L801-L812` → after: `L204-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L204-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L204-L207) · [Before (L801-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L801-L812)

```diff
-     function ZV(VV, XV, PV) {
-       return {
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: PV ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: VV.reason
-         },
-         discordLink: null === VV.name,
-         confirm: XV ? "general:reconnect" : VV.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
-       }
+     function Ro(UU, oU, yU, qU) {
+       var RU;
+       const DU = null !== (RU = NU(UU)) && void 0 !== RU ? RU : 0;
+       return 0 !== (DU & nU.e.DisabledInPublicLobbies) && oU || 0 !== (DU & nU.e.DisabledInProduction) && !0 || !yU || !qU && 0 !== (DU & nU.e.DevOnly)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/239.js` (Changed code · before: `L814-L892` → after: `L209-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-dccaf687306ae2854e086f9227075910a742c5cbcf70ca5c6903f05bfa007034) · [After (L209-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/239.js#L209-L221) · [Before (L814-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/239.js#L814-L892)

```diff
-   },
-   38920: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => pV
-     });
-     const tV = {
-       wait: function(VV) {
-         return new Promise((XV => {
-           setTimeout(XV, VV)
-         }))
-       },
-       stallMs: 2e4
-     };
-     class pV {
-       constructor(VV) {
-         let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
- ... (63 more removed lines; see GitHub link above)
+     let Do = null;
+ 
+     function Vo() {
+       if (null === Do) {
+         const UU = VU.split(nU.p),
+           oU = new Map,
+           yU = new nU.q(DU);
+         let qU = 0,
+           RU = 0;
+         for (; !yU.done;) {
+           qU += (0, nU.H)(yU.next());
+           const DU = yU.next();
+           oU.set(qU, Object.freeze(UU.slice(RU, RU + DU))), RU += DU
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/240.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/240.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L4-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L4-L71) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L4)

```diff
-   39206: (VV, XV, PV) => {
+   42385: (UU, oU, yU) => {
+     var qU = {
+       "./breach-zero-uncaught.webp": 42388,
+       "./breach-zero.webp": 42395,
+       "./brood-father-uncaught.webp": 42403,
+       "./brood-father.webp": 42411,
+       "./carousel-uncaught.webp": 42419,
+       "./carousel.webp": 42426,
+       "./deadlock-uncaught.webp": 42433,
+       "./deadlock.webp": 42437,
+       "./doom-warlord-uncaught.webp": 42444,
+       "./doom-warlord.webp": 42449,
+       "./frost-revenant-uncaught.webp": 42451,
+       "./frost-revenant.webp": 42454,
+       "./hollow-choir-uncaught.webp": 42459,
+       "./hollow-choir.webp": 42467,
+ ... (52 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L6` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L73) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L6)

```diff
-       GiftOpening: () => IX
+       default: () => hy
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L8-L9` → after: `L75-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L75-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L75-L80) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L8-L9)

```diff
-     var tV = PV(70),
-       pV = PV(1250),
+     var qU = yU(68);
+     var RU = yU(21),
+       DU = yU(2318),
+       VU = yU(28),
+       kU = yU(3796),
+       MU = yU(1350),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L11-L27` → after: `L82-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L82-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L82-L103) · [Before (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L11-L27)

```diff
-       IV = PV(1338),
-       SV = PV(24),
-       gV = PV(1763),
-       jV = PV(36497),
-       ZV = PV(5843),
-       cV = PV(1736),
-       bV = PV(1596),
-       kV = PV(3688),
-       LV = PV(4057),
-       TV = PV(3633),
-       wV = PV(1270),
-       nV = PV(4954),
-       eV = PV(1452);
-     const sV = {
-       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
-       sweater: "\u2744"
- ... (1 more removed lines; see GitHub link above)
+       nU = yU(1793),
+       TU = yU(1440),
+       hU = yU(5897),
+       PU = yU(1817),
+       pU = yU(1799),
+       mU = yU(2325),
+       CU = yU(1695),
+       wU = yU(2306),
+       KU = yU(2385),
+       FU = yU(236);
+     const eU = yU(42385),
+       lU = Object.fromEntries(eU.keys().map((UU => [UU.replace(/^\.\/(.*)\.webp$/, "$1"), eU(UU)]))),
+       sU = new Set;
+ 
+     function rU(UU, oU) {
+       const yU = oU ? UU : `${UU}-uncaught`,
+ ... (6 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L31` → after: `L107-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L107-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L107-L109) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L31)

```diff
-         wrap: XV,
+         open: oU,
+         onDismiss: yU,
+         title: qU,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L33-L36` → after: `L111-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L111-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L111-L115) · [Before (L33-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L33-L36)

```diff
-         rootRef: tV,
-         bodyRef: pV,
-         lidRef: IV,
-         seamRef: SV
+         decor: DU,
+         headerExtra: VU,
+         status: kU,
+         statusRefused: MU = !1,
+         children: nU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L38-L86` → after: `L117-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L117-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L117-L139) · [Before (L38-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L38-L86)

```diff
-       const gV = sV[XV];
-       return (0, eV.jsxs)("div", {
-         className: fV()("GiftBox", `GiftBoxWrap_${XV}`, PV),
-         ref: tV,
-         children: [(0, eV.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, eV.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: pV,
-           children: [(0, eV.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, eV.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [gV && (0, eV.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: gV
- ... (33 more removed lines; see GitHub link above)
+       const TU = `${RU}Title`;
+       return (0, aU.jsx)(hU.e, {
+         show: oU,
+         close: yU,
+         togglePointerLock: !1,
+         className: "ContainmentBoardOverlay",
+         children: (0, aU.jsxs)("section", {
+           className: ZU()("ContainmentBoardPanel", RU),
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-labelledby": TU,
+           children: [DU && (0, aU.jsx)("div", {
+             className: "BoardDecor",
+             "aria-hidden": "true",
+             children: DU
+           }), (0, aU.jsxs)("header", {
+ ... (7 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L89-L90` → after: `L142-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L142-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L142-L148) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L89-L90)

```diff
-             className: "GiftBoxSeam",
-             ref: SV
+             className: "BoardBody",
+             children: nU
+           }), void 0 !== kU && (0, aU.jsx)("footer", {
+             className: ZU()("BoardStatus", {
+               Refused: MU
+             }),
+             children: kU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L92` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L150) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L92)

```diff
-         })]
+         })
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L99-L106` → after: `L154-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L154-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L154-L160) · [Before (L99-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L99-L106)

```diff
-     function EV(VV, XV) {
-       const [PV] = XV.cosmeticPacks;
-       return void 0 !== PV ? (0, lV.i)(PV) : XV.superDays > 0 ? VV("paymentHistory:superRankDays", {
-         count: XV.superDays
-       }) : XV.hyperDays > 0 ? VV("paymentHistory:hyperRankDays", {
-         count: XV.hyperDays
-       }) : VV("paymentHistory:premiumCurrency", {
-         count: XV.premiumCurrency
+     function YU(UU) {
+       let {
+         itemName: oU
+       } = UU;
+       return (0, aU.jsx)(mU.d, {
+         itemName: oU,
+         amount: 0
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L111-L119` → after: `L165-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L165-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L165-L173) · [Before (L111-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L111-L119)

```diff
-       var XV, PV;
-       const {
-         t: tV
-       } = (0, IV.F)(), pV = CV.k.find((XV => XV.id === VV.message));
-       return {
-         message: void 0 === pV ? null : tV(pV.key, {
-           name: VV.recipientName,
-           level: null !== (XV = VV.senderLevel) && void 0 !== XV ? XV : 1,
-           tier: null !== (PV = VV.tierLabel) && void 0 !== PV ? PV : ""
+       let {
+         anomalyId: oU,
+         caught: yU
+       } = UU;
+       const RU = (0, qU.useRef)(null);
+       return (0, PU.b)(RU, !yU), (0, aU.jsx)("span", {
+         ref: RU,
+         className: ZU()("BoardMugshot", {
+           Uncaught: !yU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L121-L122` → after: `L175-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L175-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L175-L178) · [Before (L121-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L121-L122)

```diff
-         level: null === VV.senderLevel || "levelFlex" === (null === pV || void 0 === pV ? void 0 : pV.kind) ? null : tV("giftOpening:gifterLevel", {
-           level: VV.senderLevel
+         children: (0, aU.jsx)("img", {
+           src: rU(oU, yU),
+           alt: "",
+           draggable: !1
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L124` → after: `L180-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L180-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L180-L211) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L124)

```diff
-       }
+       })
+     }
+ 
+     function AU(UU) {
+       let {
+         itemName: oU,
+         amount: yU,
+         AZ: qU,
+         inTile: RU = !1
+       } = UU;
+       return (0, aU.jsx)(CU.h, {
+         delayShow: 200,
+         hoverOnly: RU,
+         placement: "top",
+         tooltipClassName: "BoardChipTooltipBox",
+         tooltipInner: (0, aU.jsx)(bU, {
+ ... (16 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L129-L130` → after: `L218-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L218-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L218-L220) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L129-L130)

```diff
-         gift: XV,
-         shown: PV
+         itemName: yU,
+         amount: qU,
+         AZ: RU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L134-L137` → after: `L224-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L224-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L224-L240) · [Before (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L134-L137)

```diff
-       } = (0, IV.F)(), {
-         message: pV,
-         level: SV
-       } = OV(XV);
+       } = (0, TU.J)(), VU = (0, KU.g)("itemInfo", (UU => UU[yU])), {
+         lore: kU,
+         droppedBy: MU
+       } = function(UU) {
+         if ("string" !== typeof UU) return {
+           lore: UU,
+           droppedBy: null
+         };
+         const oU = HU.exec(UU);
+         return null === oU ? {
+           lore: UU,
+           droppedBy: null
+         } : {
+           lore: "" === oU[1] ? void 0 : oU[1],
+           droppedBy: oU[2]
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L139-L150` → after: `L242-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L242-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L242-L286) · [Before (L139-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L139-L150)

```diff
-         className: fV()("GiftOpeningCard", {
-           GiftOpeningCardShown: PV
-         }),
-         children: [(0, eV.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: EV(tV, XV.items)
-         }), null !== pV && (0, eV.jsx)("div", {
-           className: "GiftOpeningCardMessage SmallTextLight",
-           children: pV
-         }), (0, eV.jsxs)("div", {
-           className: "GiftOpeningFrom SmallTextLight",
-           children: [XV.senderName, null !== SV && ` \xb7 ${SV}`]
+         className: "BoardChipTooltip",
+         children: [(0, aU.jsxs)("div", {
+           className: "BoardChipTooltipHeader",
+           children: [(0, aU.jsx)("span", {
+             className: "BoardChipTooltipIcon",
+             children: (0, aU.jsx)(YU, {
+               itemName: yU
+             })
+           }), (0, aU.jsx)(wU.c, {
+             text: null !== (oU = null === VU || void 0 === VU ? void 0 : VU.displayName) && void 0 !== oU ? oU : yU,
+             className: "BoardChipTooltipName"
+           })]
+         }), (void 0 !== kU || null !== MU) && (0, aU.jsxs)("div", {
+           className: "BoardChipTooltipBody",
+           children: [void 0 !== kU && (0, aU.jsx)(wU.c, {
+             text: kU,
+ ... (29 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L157` → after: `L293-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L293-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L293-L300) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L157)

```diff
-         gift: XV
+         icon: oU,
+         name: yU,
+         selected: qU,
+         locked: RU,
+         className: DU,
+         buttonRef: VU,
+         onSelect: kU,
+         children: MU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L159-L168` → after: `L302-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L302-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L302-L311) · [Before (L159-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L159-L168)

```diff
-       const {
-         message: PV,
-         level: tV
-       } = OV(XV);
-       return (0, eV.jsxs)(eV.Fragment, {
-         children: [null !== PV && (0, eV.jsx)("div", {
-           className: "GiftOpeningIntroMessage SmallTextLight",
-           children: `"${PV}"`
-         }), null !== tV && (0, eV.jsx)("div", {
-           className: "GiftOpeningIntroLevel SmallTextBold",
+       return (0, aU.jsxs)("button", {
+         ref: VU,
+         type: "button",
+         className: ZU()("BoardTile", DU, {
+           Selected: qU,
+           Locked: RU
+         }),
+         onClick: kU,
+         children: [(0, aU.jsx)("span", {
+           className: "BoardTileIcon",
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L170` → after: `L313-L316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L313-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L313-L316) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L170)

```diff
-         })]
+         }), (0, aU.jsx)("span", {
+           className: "BoardTileName",
+           children: yU
+         }), MU]
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L176-L180` → after: `L322-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L322-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L322-L324) · [Before (L176-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L176-L180)

```diff
-         gift: XV,
-         preview: PV,
-         analyticsValue: tV,
-         onReplay: pV,
-         onClose: fV
+         icon: oU,
+         name: yU,
+         children: qU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L182-L212` → after: `L326-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L326-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L326-L338) · [Before (L182-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L182-L212)

```diff
-       const {
-         t: jV
-       } = (0, IV.F)(), {
-         gameState: ZV
-       } = (0, SV.k)(["gameState"]), kV = !PV && XV.items.cosmeticPacks.length > 0 && !(0, SV.e)(ZV);
-       return (0, eV.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [PV && (0, eV.jsxs)(cV.d, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: pV,
-           children: [(0, eV.jsx)(bV.e, {
-             name: "rotate-right"
-           }), " ", jV("giftOpening:replay")]
-         }), kV && (0, eV.jsx)(cV.d, {
-           className: "GiftOpeningButton",
- ... (15 more removed lines; see GitHub link above)
+       return (0, aU.jsxs)("header", {
+         className: "BoardDetailHeader",
+         children: [(0, aU.jsx)("span", {
+           className: "BoardDetailIcon",
+           children: oU
+         }), (0, aU.jsxs)("div", {
+           className: "BoardDetailHeading",
+           children: [(0, aU.jsx)("h3", {
+             children: yU
+           }), (0, aU.jsx)("span", {
+             className: "BoardDetailStatus",
+             children: qU
+           })]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L238-L244` → after: `L343-L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L343-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L343-L354) · [Before (L238-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L238-L244)

```diff
-     function uV(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         WV.c.play(zV(VV, XV), iV[VV]).rate(Math.pow(2, 2 * PV / 12))
-       } catch (tV) {
-         console.warn("[gift-opening] a sound failed to play", tV)
-       }
+     function zU(UU) {
+       let {
+         coins: oU,
+         children: yU
+       } = UU;
+       return (0, aU.jsxs)("div", {
+         className: "BoardWallet",
+         children: [(0, aU.jsx)(AU, {
+           itemName: JU,
+           amount: oU
+         }), yU]
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L246-L303` → after: `L356-L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L356-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L356-L361) · [Before (L246-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L246-L303)

```diff
-     const vV = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class DV {
-       constructor(VV, XV) {
-         this.parts = VV, this.options = XV, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(VV) {
-         this.phase = VV, this.options.onPhase(VV)
-       }
-       at(VV, XV) {
-         this.timers.push(setTimeout(XV, VV))
-       }
-       animate(VV, XV, PV) {
-         this.animations.push(VV.animate(XV, {
-           fill: "forwards",
-           ...PV
-         }))
- ... (42 more removed lines; see GitHub link above)
+     var vU = yU(41478);
+     const tU = "containmentCodexView";
+     class gU extends vU.d {
+       constructor() {
+         super(...arguments), this.entries = [], this.selectedId = "", this.snapshot = this.buildSnapshot(), this.select = UU => {
+           this.selectedId = UU, this.emit()
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L306-L398` → after: `L364-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L364-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L364-L365) · [Before (L306-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L306-L398)

```diff
-       openQuietly() {
-         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
-           opacity: 1
-         }, {
-           opacity: 0
-         }], {
-           duration: 300
-         }), this.animate(this.parts.character, [{
-           opacity: 0,
-           transform: "scale(0.95)"
-         }, {
-           opacity: 1,
-           transform: "none"
-         }], {
-           duration: 300
-         }), uV("sting", this.options.tier), this.at(300, (() => {
- ... (77 more removed lines; see GitHub link above)
+       HT(UU) {
+         this.entries = UU.codexEntries, this.selectedId = this.entries[0].codexEntryId, this.showOrRefresh()
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L400-L401` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L367) · [Before (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L400-L401)

```diff
-       boxCentre() {
-         const VV = this.parts.box.getBoundingClientRect();
+       buildSnapshot() {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L403-L504` → after: `L369-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L369-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L369-L371) · [Before (L403-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L403-L504)

```diff
-           x: VV.left + VV.width / 2,
-           y: VV.top + .45 * VV.height,
-           floorY: VV.bottom
-         }
-       }
-       burst(VV) {
-         const {
-           timeline: XV,
-           tier: PV,
-           fx: tV
-         } = this.options;
-         if (this.popped) return;
-         this.popped = !0, this.markOpened();
-         const pV = XV => Math.max(0, XV - VV),
-           fV = {
-             duration: 620,
- ... (86 more removed lines; see GitHub link above)
+           open: this.open,
+           entries: this.entries,
+           selectedId: this.selectedId
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L569-L584` → after: `L376-L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L376-L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L376-L378) · [Before (L569-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L569-L584)

```diff
-       2: 500,
-       3: 1200
-     };
-     const QV = {
-       1: {
-         arriveMs: 450,
-         wobbles: [5, 9],
-         chargeMs: 500,
-         hitStopMs: 80,
-         revealAt: 700,
-         cardAt: 1050,
-         buttonsAt: 2400,
-         burstParticles: 50,
-         flashAlpha: .25,
-         kickPx: 0,
-         rain: !1
+         codexAnyDifficulty: `${OU}:codexNeedsAny`,
+         codexNormalOnly: `${OU}:codexNeedsNormal`,
+         codexHardOnly: `${OU}:codexNeedsHard`
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L586-L597` → after: `L380-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L380-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L380-L383) · [Before (L586-L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L586-L597)

```diff
-       2: {
-         arriveMs: 450,
-         wobbles: [4, 7, 11],
-         chargeMs: 720,
-         hitStopMs: 100,
-         revealAt: 950,
-         cardAt: 1300,
-         buttonsAt: 3e3,
-         burstParticles: 90,
-         flashAlpha: .35,
-         kickPx: 0,
-         rain: !1
+       IU = {
+         codexContained: "Contained",
+         codexEncountered: "Sighted",
+         codexUnidentified: "Unknown"
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L599-L612` → after: `L385-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L385-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L385-L390) · [Before (L599-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L599-L612)

```diff
-       3: {
-         arriveMs: 450,
-         wobbles: [4, 8, 13],
-         chargeMs: 780,
-         hitStopMs: 140,
-         revealAt: 1050,
-         cardAt: 1450,
-         buttonsAt: 3400,
-         burstParticles: 140,
-         flashAlpha: .4,
-         kickPx: 4,
-         rain: !0
-       }
-     };
+       BU = {
+         codexContained: `${OU}:codexContainedBadge`,
+         codexEncountered: `${OU}:codexEncounteredBadge`,
+         codexUnidentified: `${OU}:codexUnidentifiedBadge`
+       },
+       jU = ["94%", "81%", "88%", "46%", "72%"];
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L615-L634` → after: `L393-L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L393-L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L393-L402) · [Before (L615-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L615-L634)

```diff
-       const XV = QV[VV];
-       return {
-         ...XV,
-         burstAt: XV.chargeMs + XV.hitStopMs
-       }
-     }
-     const hV = {
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
-     };
- 
-     function qV(VV, XV, PV) {
-       const tV = document.createElement("canvas"),
-         pV = Math.ceil(VV * XV);
-       tV.width = pV, tV.height = pV;
- ... (4 more removed lines; see GitHub link above)
+       let {
+         entry: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, TU.J)();
+       return (0, aU.jsx)("span", {
+         className: ZU()("BoardBadge", IU[oU.codexEntryState]),
+         children: yU(BU[oU.codexEntryState])
+       })
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L637-L640` → after: `L405-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L405-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L405-L409) · [Before (L637-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L637-L640)

```diff
-     function GV(VV, XV) {
-       return qV(16, XV, ((XV, PV) => {
-         XV.fillStyle = VV, XV.fillRect(.3 * PV, 0, .4 * PV, PV)
-       }))
+     function dU(UU) {
+       const {
+         t: oU
+       } = (0, TU.J)();
+       return "codexUnidentified" === UU.codexEntryState ? oU(`${OU}:codexUnidentifiedName`) : UU.codexEntryName
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L643-L646` → after: `L412-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L412-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L412-L429) · [Before (L643-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L643-L646)

```diff
-     function JV(VV, XV, PV) {
-       return qV(14, PV, ((PV, tV) => {
-         PV.fillStyle = XV, PV.fillRect(0, 0, tV, tV), PV.fillStyle = VV, PV.fillRect(0, 0, tV, .35 * tV)
-       }))
+     function uU(UU) {
+       let {
+         entry: oU
+       } = UU;
+       return "codexUnidentified" === oU.codexEntryState ? (0, aU.jsx)(YU, {
+         itemName: "Book"
+       }) : (0, aU.jsxs)("span", {
+         className: "CodexPhoto",
+         children: [(0, aU.jsx)(QU, {
+           anomalyId: oU.codexEntryId,
+           caught: "codexContained" === oU.codexEntryState
+         }), (0, aU.jsx)("img", {
+           className: "CodexPaperclip",
+           src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAcAAAAMCAYAAACulacQAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAQ0lEQVR4nGNggIIXb97/X7V57/+Wvtn/GZDBqs17UQTgClahScBATHrlf5ySeHWimo9NMbokCp9OkmD/oasGCaJLAAC5ZUIBS85GiAAAAABJRU5ErkJggg==",
+           alt: "",
+           draggable: !1
+ ... (2 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L649-L652` → after: `L432-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L432-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L432-L458) · [Before (L649-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L649-L652)

```diff
-     function NV(VV, XV) {
-       return qV(18, XV, ((XV, PV) => {
-         XV.fillStyle = VV, XV.beginPath(), XV.moveTo(PV / 2, 0), XV.lineTo(.85 * PV, .55 * PV), XV.lineTo(PV / 2, PV), XV.lineTo(.2 * PV, .45 * PV), XV.closePath(), XV.fill(), XV.fillStyle = "rgba(255,255,255,0.55)", XV.beginPath(), XV.moveTo(PV / 2, 0), XV.lineTo(.6 * PV, .5 * P … [truncated]
-       }))
+     function XU(UU) {
+       let {
+         entry: oU,
+         selected: yU,
+         onSelect: qU
+       } = UU;
+       const RU = "codexUnidentified" === oU.codexEntryState;
+       return (0, aU.jsxs)(xU, {
+         icon: (0, aU.jsx)(uU, {
+           entry: oU
+         }),
+         name: dU(oU),
+         selected: yU,
+         locked: RU,
+         className: ZU()("CodexFolder", IU[oU.codexEntryState]),
+         onSelect: () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L655-L665` → after: `L461-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L461-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L461-L480) · [Before (L655-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L655-L665)

```diff
-     function RV(VV, XV) {
-       return qV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, XV, ((XV, PV) => {
-         const tV = PV / 2;
-         XV.fillStyle = VV, XV.beginPath();
-         for (let VV = 0; VV < 10; VV++) {
-           const PV = VV % 2 === 0 ? tV : .45 * tV,
-             pV = -Math.PI / 2 + VV * Math.PI / 5;
-           XV.lineTo(tV + Math.cos(pV) * PV, tV + Math.sin(pV) * PV)
-         }
-         XV.closePath(), XV.fill()
-       }))
+     function EU(UU) {
+       let {
+         count: oU
+       } = UU;
+       const yU = [];
+       for (let qU = Math.min(oU, 25); qU > 0; qU -= 5) yU.push(Math.min(qU, 5));
+       return (0, aU.jsx)("span", {
+         className: "CodexTallyMarks",
+         "aria-hidden": "true",
+         children: yU.map(((UU, oU) => (0, aU.jsx)("span", {
+           className: ZU()("CodexTallyGroup", {
+             Gate: 5 === UU
+           }),
+           children: Array.from({
+             length: Math.min(UU, 4)
+           }, ((UU, oU) => (0, aU.jsx)("span", {
+ ... (4 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L668-L672` → after: `L483-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L483-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L483-L504) · [Before (L668-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L668-L672)

```diff
-     function MV(VV, XV) {
-       return qV(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, XV, ((XV, PV) => {
-         const tV = XV.createRadialGradient(PV / 2, PV / 2, 0, PV / 2, PV / 2, PV / 2);
-         tV.addColorStop(0, "rgba(255,255,255,1)"), tV.addColorStop(.25, VV), tV.addColorStop(1, "rgba(0,0,0,0)"), XV.fillStyle = tV, XV.fillRect(0, 0, PV, PV)
-       }))
+     function WU(UU) {
+       let {
+         contained: oU,
+         total: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, TU.J)();
+       return (0, aU.jsxs)("div", {
+         className: "CodexProgress",
+         children: [qU(`${OU}:codexProgress`, {
+           contained: String(oU),
+           total: String(yU)
+         }), (0, aU.jsx)("span", {
+           className: "CodexProgressMeter",
+           children: (0, aU.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L747-L748` → after: `L508-L573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L508-L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L508-L573) · [Before (L747-L748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L747-L748)

```diff
-       let [XV, PV] = VV;
-       return XV + Math.random() * (PV - XV)
+       let {
+         entry: oU,
+         fileNumber: yU
+       } = UU;
+       const {
+         t: qU
+       } = (0, TU.J)(), RU = "codexContained" === oU.codexEntryState;
+       return (0, aU.jsx)("section", {
+         className: "BoardDetail",
+         children: (0, aU.jsxs)("article", {
+           className: ZU()("CodexDossier", IU[oU.codexEntryState]),
+           children: [(0, aU.jsx)("span", {
+             className: "CodexFileNumber",
+             children: qU(`${OU}:codexFileNumber`, {
+               number: String(yU).padStart(3, "0")
+             })
+ ... (50 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L752` → after: `L577-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L577-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L577-L608) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L752)

```diff
-       return VV[Math.floor(Math.random() * VV.length)]
+       let {
+         controller: oU
+       } = UU;
+       const yU = (0, nU.l)(tU, oU.getSnapshot()),
+         {
+           t: qU
+         } = (0, TU.J)();
+       if (0 === yU.entries.length) return null;
+       const RU = yU.entries.find((UU => UU.codexEntryId === yU.selectedId)),
+         DU = yU.entries.filter((UU => "codexContained" === UU.codexEntryState)).length,
+         VU = yU.entries.map((UU => UU.codexEntryId)).sort().indexOf(RU.codexEntryId) + 1;
+       return (0, aU.jsxs)(GU, {
+         open: yU.open,
+         onDismiss: oU.dismiss,
+         title: qU(`${OU}:codexTitle`),
+         className: "ContainmentCodexPanel",
+ ... (16 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L754-L892` → after: `L610-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L610-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L610-L624) · [Before (L754-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L754-L892)

```diff
-     class mV {
-       constructor(VV, XV) {
-         var PV, tV, pV;
-         this.canvas = VV, this.options = XV, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const XV = Math.min(VV - this.lastAt, 50);
-           this.lastAt = VV, this.spawnLingering(XV), this.step(XV), this.draw();
-           const PV = VV < this.embersUntil || VV < this.rainUntil;
-           this.frame = this.particles.length > 0 || PV ? requestAnimationFrame(this.rc) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = VV.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, XV.phone ? 1.5 : 2), this.sprites = (PV = XV.wrap, tV = hV[XV.tier], pV = this.scale, {
-           burst: AV[PV](pV),
-           spark: MV(tV, pV),
-           rain: [RV("#ffc83d", pV, 16), GV("#ffc83d", pV), GV("#fff1b8", pV)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (123 more removed lines; see GitHub link above)
+     var fU = yU(411),
+       Uo = yU(36475);
+     class oo extends vU.d {
+       constructor(UU, oU, yU, qU, RU, DU) {
+         super(UU, oU, yU), this.requests = qU, this.toRequest = RU, this.predict = DU, this.board = null, this.confirmed = null, this.selectedId = "", this.notice = null, this.unsubscribeRequests = void 0, this.select = UU => {
+           this.selectedId = UU, this.emit()
+         }, this.act = (UU, oU) => {
+           if (!this.open || null === this.board || !this.requests.send(this.toRequest(UU, oU), this.rollBack)) return;
+           const yU = this.predict(this.board, UU, oU);
+           null !== yU && (this.board = yU.board, this.notice = yU.notice, this.emit())
+         }, this.rollBack = () => {
+           this.board !== this.confirmed && (this.board = this.confirmed, this.notice = null)
+         }, this.unsubscribeRequests = qU.subscribe((() => {
+           this.emit()
+         }))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L894-L895` → after: `L626-L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L626-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L626-L633) · [Before (L894-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L894-L895)

```diff
-       wake() {
-         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.rc), this.canvas.style.visibility = "visible")
+       HT(UU) {
+         const oU = this.messageOpens(UU);
+         if (oU && this.open) return this.board === this.confirmed && (this.board = UU), this.confirmed = UU, void this.emit();
+         this.board = UU, this.confirmed = UU;
+         const yU = this.requests.settle();
+         if (oU) return this.notice = null, this.selectedId = this.openingSelection(UU), void this.show();
+         const qU = this.messageNotice(UU);
+         (null !== qU || yU) && (this.notice = qU), this.emit()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L897-L911` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L635-L636) · [Before (L897-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L897-L911)

```diff
-       step(VV) {
-         const XV = VV / 1e3;
-         let PV = 0;
-         for (const tV of this.particles)
-           if (tV.ageMs += VV, !(tV.ageMs >= tV.lifeMs)) {
-             if ("converge" === tV.motion) {
-               const VV = tV.ageMs / tV.lifeMs,
-                 XV = VV * VV * VV;
-               tV.x = tV.fromX + (tV.toX - tV.fromX) * XV, tV.y = tV.fromY + (tV.toY - tV.fromY) * XV
-             } else {
-               const VV = Math.pow(1 - tV.drag, XV);
-               tV.YG *= VV, tV.nG = tV.nG * VV + tV.gravity * XV, tV.x += tV.YG * XV, tV.y += tV.nG * XV, tV.y > tV.floorY && tV.nG > 0 && (tV.y = tV.floorY, tV.nG *= -.35, tV.YG *= .6, tV.floorY = 1 / 0)
-             }
-             tV.rotation += tV.spin * XV, tV.flutter += tV.flutterSpeed * XV, this.particles[PV++] = tV
-           } this.particles.length = PV
+       dispose() {
+         this.unsubscribeRequests(), super.dispose()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L913-L931` → after: `L638-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L638-L639) · [Before (L913-L931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L913-L931)

```diff
-       draw() {
-         const VV = this.context;
-         if (VV) {
-           VV.setTransform(1, 0, 0, 1, 0, 0), VV.clearRect(0, 0, this.canvas.width, this.canvas.height);
-           for (const XV of this.particles) {
-             const PV = XV.ageMs / XV.lifeMs,
-               tV = "converge" === XV.motion ? .35 + .65 * PV : Math.min(1, 4 * (1 - PV)),
-               pV = XV.size,
-               fV = Math.cos(XV.rotation) * pV,
-               IV = Math.sin(XV.rotation) * pV,
-               SV = 0 === XV.flutterSpeed ? 1 : Math.cos(XV.flutter);
-             VV.globalAlpha = tV, VV.globalCompositeOperation = XV.additive ? "lighter" : "source-over", VV.setTransform(fV * SV, IV * SV, -IV, fV, XV.x * this.scale, XV.y * this.scale);
-             const {
-               image: gV
-             } = XV.sprite;
-             VV.drawImage(gV, -gV.width / 2, -gV.height / 2)
- ... (3 more removed lines; see GitHub link above)
+       onClosed() {
+         this.notice = null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L941-L973` → after: `L643-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L643-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L643-L673) · [Before (L941-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L941-L973)

```diff
-     function IX(VV) {
-       let {
-         request: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, IV.F)(), {
-         userContext: pV
-       } = (0, wV.d)(), {
-         gift: sV,
-         preview: lV
-       } = XV, {
-         isTouchScreen: EV
-       } = (0, SV.k)(["isTouchScreen"]), OV = function(VV) {
-         var XV;
-         const PV = CV.l.find((XV => XV.id === VV));
- ... (17 more removed lines; see GitHub link above)
+     function yo(UU, oU) {
+       return UU.loadoutCoins >= oU.loadoutCostCoins && oU.loadoutCostParts.every((oU => function(UU, oU) {
+         return qo(UU, oU).loadoutHeldPartAmount
+       }(UU, oU.loadoutPartCurrency) >= oU.loadoutPartAmount))
+     }
+ 
+     function qo(UU, oU) {
+       return UU.loadoutHeldParts.find((UU => UU.loadoutHeldPartCurrency === oU))
+     }
+ 
+     function Ro(UU, oU) {
+       return UU.loadoutSlots.find((UU => UU.loadoutSlotKind === oU))
+     }
+ 
+     function Do(UU) {
+       return UU.loadoutPerks.filter((UU => UU.loadoutPerkEquipped)).length >= UU.loadoutMaxPerks
+ ... (15 more added lines; see GitHub link above)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L975-L1024` → after: `L675-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L675-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L675-L677) · [Before (L975-L1024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L975-L1024)

```diff
-               ...XV
-             },
-             SV = new Set;
-           for (const gV of (0, tX.i)(PV)) {
-             const [VV, XV] = gV.split("|");
-             SV.has(VV) || (SV.add(VV), IV[VV] = XV)
-           }
-           return {
-             cosmetics: IV,
-             badge: tV
-           }
-         }(sV.items, {
-           ...pV.getPlayerCosmetics()
-         }))),
-         [vV, QV] = (0, tV.useState)("arrive"),
-         [qV, GV] = (0, tV.useState)(0),
- ... (34 more removed lines; see GitHub link above)
+             ...oU,
+             loadoutPerkOwned: !0,
+             loadoutPerkEquipped: !VU
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1026-L1051` → after: `L679-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L679-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L679-L681) · [Before (L1026-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1026-L1051)

```diff
-         window.addEventListener("resize", pV),
-           function(VV) {
-             for (const XV of ["wobble", "pop", "sparkle", "sting"]) WV.c.preload(zV(XV, VV))
-           }(dV), QV("arrive");
-         const fV = new DV({
-           box: IX.box.current,
-           body: IX.body.current,
-           lid: IX.lid.current,
-           seam: IX.seam.current,
-           character: IX.character.current,
-           ring: IX.ring.current,
-           beam: IX.beam.current,
-           flash: IX.flash.current,
-           shake: IX.shake.current
-         }, {
-           tier: dV,
- ... (10 more removed lines; see GitHub link above)
+           return {
+             board: no(To(UU, oU.loadoutPerkCost), yU),
+             notice: ho(VU ? "loadoutNoticeUnlockedNoRoom" : "loadoutNoticeUnlocked", DU)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1066-L1092` → after: `L684-L688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L684-L688) · [Before (L1066-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1066-L1092)

```diff
-       }), [qV]);
-       const SX = () => {
-           (0, UV.c)(XV)
-         },
-         gX = () => {
-           var VV;
-           lV || (0, gV.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${iV}:${vV}`
-           }), null === (VV = HV.current) || void 0 === VV || VV.skip()
-         },
-         jX = JV || RV || AV,
-         ZX = "arrive" === vV || "wait" === vV || "charge" === vV,
-         cX = "charge" === vV || "reveal" === vV || "card" === vV || "wait" === vV && jX,
-         bX = {
-           "--gift-tier": hV[dV]
- ... (11 more removed lines; see GitHub link above)
+         if ("loadoutUpgrade" === yU || !qU || "loadoutEquip" === yU === RU || !RU && VU) return null;
+         return {
+           board: no(UU, {
+             ...oU,
+             loadoutPerkEquipped: !RU
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1094-L1197` → after: `L690-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L690-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L690-L692) · [Before (L1094-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1094-L1197)

```diff
-           style: bX,
-           ref: IX.shake,
-           children: [(0, eV.jsx)("div", {
-             className: "GiftOpeningBackdrop"
-           }), (0, eV.jsx)("div", {
-             className: "GiftOpeningRays"
-           }), (0, eV.jsxs)("div", {
-             className: "GiftOpeningStage",
-             children: [(0, eV.jsx)("div", {
-               className: "GiftOpeningBeam",
-               ref: IX.beam
-             }), (0, eV.jsxs)("div", {
-               className: "GiftOpeningCharacter",
-               ref: IX.character,
-               children: [(0, eV.jsx)(tV.Suspense, {
-                 fallback: null,
- ... (88 more removed lines; see GitHub link above)
+           notice: ho(RU ? "loadoutNoticeUnequipped" : "loadoutNoticeEquipped", DU)
+         }
+       }(UU, qU, oU) : null
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1208-L1209` → after: `L695-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L695-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L695-L710) · [Before (L1208-L1209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1208-L1209)

```diff
-     function pV(VV) {
-       var XV;
+     function ko(UU, oU, yU, qU) {
+       const RU = yU.loadoutOptionOwnedTier,
+         DU = yU.loadoutOptionName;
+       if ("loadoutEquip" === qU) return 0 === RU ? null : {
+         board: Zo(UU, oU, yU.loadoutOptionId, null),
+         notice: ho("loadoutNoticeEquipped", DU)
+       };
+       const VU = "loadoutUnlock" === qU;
+       if (VU && 0 !== RU || "loadoutUpgrade" === qU && (0 === RU || RU >= yU.loadoutOptionTiers.length) || "loadoutUnequip" === qU) return null;
+       const kU = yU.loadoutOptionTiers[RU].loadoutTierCost;
+       if (!yo(UU, kU)) return null;
+       const MU = {
+           ...yU,
+           loadoutOptionOwnedTier: RU + 1
+         },
+         ZU = VU ? yU.loadoutOptionId : oU.loadoutSlotEquippedId;
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1211-L1212` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L712-L713) · [Before (L1211-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1211-L1212)

```diff
-         ...SV.store,
-         yaw: SV.store.yaw + (null !== (XV = tV.c[VV].previewYaw) && void 0 !== XV ? XV : 0)
+         board: Zo(To(UU, kU), oU, ZU, MU),
+         notice: VU ? ho("loadoutNoticeUnlocked", DU) : ho("loadoutNoticeUpgraded", DU, RU + 1)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1215-L1229` → after: `L716-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L716-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L716-L726) · [Before (L1215-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1215-L1229)

```diff
-     const fV = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       IV = {
-         ...fV,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       SV = {
-         player: fV,
-         store: IV,
-         showcase: {
+ 
+     function Mo(UU, oU, yU, qU) {
+       const RU = yU.loadoutOptionOwnedTier > 0,
+         DU = yU.loadoutOptionName;
+       if ("loadoutEquip" === qU && RU) return {
+         board: Zo(UU, oU, yU.loadoutOptionId, null),
+         notice: ho("loadoutNoticeEquipped", DU)
+       };
+       const VU = yU.loadoutOptionTiers[0].loadoutTierCost;
+       return "loadoutUnlock" !== qU || RU || !yo(UU, VU) ? null : {
+         board: Zo(To(UU, VU), oU, yU.loadoutOptionId, {
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1231-L1232` → after: `L728-L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L728-L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L728-L738) · [Before (L1231-L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1231-L1232)

```diff
-           target: [0, 1.9, 0]
-         }
+           loadoutOptionOwnedTier: 1
+         }),
+         notice: ho("loadoutNoticeUnlocked", DU)
+       }
+     }
+ 
+     function Zo(UU, oU, yU, qU) {
+       const RU = {
+         ...oU,
+         loadoutSlotEquippedId: yU,
+         loadoutSlotOptions: oU.loadoutSlotOptions.map((UU => null !== qU && UU.loadoutOptionId === qU.loadoutOptionId ? qU : UU))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1236-L1259` → after: `L747-L749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L747-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L747-L749) · [Before (L1236-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1236-L1259)

```diff
-       VV instanceof Promise ? VV.then(XV).catch((VV => {
-         console.error("Couldn't open the preview", VV)
-       })) : XV(VV)
-     }
-     class jV {
-       constructor(VV) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, gV(VV, (VV => {
-           this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
-         }))
-       }
-       show(VV) {
-         var XV;
-         this.view = VV, null === (XV = this.opened) || void 0 === XV || XV.show(VV)
-       }
-       resize(VV, XV) {
-         var PV;
- ... (8 more removed lines; see GitHub link above)
+       return {
+         ...UU,
+         loadoutPerks: UU.loadoutPerks.map((UU => UU.loadoutPerkId === oU.loadoutPerkId ? oU : UU))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1262-L1265` → after: `L752-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L752-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L752-L762) · [Before (L1262-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1262-L1265)

```diff
-     class ZV {
-       constructor(VV) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), gV(VV, (VV => {
-           this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(...this.size))
+ 
+     function To(UU, oU) {
+       return {
+         ...UU,
+         loadoutCoins: UU.loadoutCoins - oU.loadoutCostCoins,
+         loadoutHeldParts: UU.loadoutHeldParts.map((UU => {
+           const yU = oU.loadoutCostParts.find((oU => oU.loadoutPartCurrency === UU.loadoutHeldPartCurrency));
+           return yU ? {
+             ...UU,
+             loadoutHeldPartAmount: UU.loadoutHeldPartAmount - yU.loadoutPartAmount
+           } : UU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1268-L1281` → after: `L765-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L765-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L765-L772) · [Before (L1268-L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1268-L1281)

```diff
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var VV, XV;
-         return null !== (VV = null === (XV = this.opened) || void 0 === XV ? void 0 : XV.isReady()) && void 0 !== VV && VV
-       }
-       setCosmetic(VV, XV) {
-         var PV;
-         null === (PV = this.opened) || void 0 === PV || PV.setCosmetic(VV, XV)
-       }
-       setNametag(VV) {
-         var XV;
-         null === (XV = this.opened) || void 0 === XV || XV.setNametag(VV)
+     }
+ 
+     function ho(UU, oU) {
+       return {
+         loadoutNoticeKey: UU,
+         loadoutNoticeRefused: !1,
+         loadoutNoticeName: oU,
+         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1283-L1285` → after: `L774-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L774-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L774-L786) · [Before (L1283-L1285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1283-L1285)

```diff
-       playEmote(VV) {
-         var XV;
-         null === (XV = this.opened) || void 0 === XV || XV.playEmote(VV)
+     }
+     const Po = "containmentLoadoutView";
+     class po extends oo {
+       constructor(UU, oU, yU, qU) {
+         super(UU, oU, yU, qU, ((UU, oU) => ({
+           messageType: "containmentLoadoutAction",
+           data: {
+             loadoutAction: UU,
+             loadoutOptionId: oU
+           }
+         })), Vo), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = UU => {
+           this.slot = UU, this.selectedId = mo(this.board, UU), this.emit()
+         }
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1287-L1289` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L788-L789) · [Before (L1287-L1289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1287-L1289)

```diff
-       setOrbit(VV) {
-         var XV;
-         null === (XV = this.opened) || void 0 === XV || XV.setOrbit(VV)
+       messageOpens(UU) {
+         return UU.loadoutMessageOpens
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1291-L1293` → after: `L791-L792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L791-L792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L791-L792) · [Before (L1291-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1291-L1293)

```diff
-       resetCamera() {
-         var VV;
-         null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
+       messageNotice(UU) {
+         return UU.loadoutNotice
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1295-L1297` → after: `L794-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L794-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L794-L795) · [Before (L1295-L1297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1295-L1297)

```diff
-       async untilDrawn(VV) {
-         var XV;
-         await this.ready, await (null === (XV = this.opened) || void 0 === XV ? void 0 : XV.untilDrawn(VV))
+       openingSelection(UU) {
+         return mo(UU, this.slot)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1299-L1301` → after: `L797-L805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L797-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L797-L805) · [Before (L1299-L1301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1299-L1301)

```diff
-       resize() {
-         for (var VV, XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
-         this.size = PV, null === (VV = this.opened) || void 0 === VV || VV.resize(...PV)
+       buildSnapshot() {
+         return {
+           open: this.open,
+           loadout: this.board,
+           slot: this.slot,
+           selectedId: this.selectedId,
+           pending: this.requests.isPending(),
+           notice: this.notice
+         }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1303` → after: `L807-L810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L807-L810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L807-L810) · [Before (L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1303)

```diff
-       close() {
+     }
+ 
+     function mo(UU, oU) {
+       if ("loadoutPerks" === oU) {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1305` → after: `L812-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L812-L813) · [Before (L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1305)

```diff
-         this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
+         const oU = UU.loadoutPerks;
+         return (null !== (yU = oU.find((UU => UU.loadoutPerkEquipped))) && void 0 !== yU ? yU : oU[0]).loadoutPerkId
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1308-L1321` → after: `L817-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L817-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L817-L853) · [Before (L1308-L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1308-L1321)

```diff
-     const cV = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(VV) {
-         this.host = VV
-       }
-       setDefaultHost(VV) {
-         this.makeDefault = VV
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+     const Co = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
+     var wo = yU(39795),
+       Ko = yU(1532);
+     const Fo = {
+         loadoutPrimary: `${OU}:loadoutSlotPrimary`,
+         loadoutSecondary: `${OU}:loadoutSlotSecondary`,
+         loadoutOffensive: `${OU}:loadoutSlotOffensive`,
+         loadoutSelfHelp: `${OU}:loadoutSlotSelfHelp`,
+         loadoutArmour: `${OU}:loadoutSlotArmour`,
+         loadoutPerks: `${OU}:loadoutSlotPerks`
+       },
+       eo = {
+         section: "right",
+         OP: "bottom",
+         act: "top"
+       },
+ ... (21 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1328-L1332` → after: `L856-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L856-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L856-L861) · [Before (L1328-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1328-L1332)

```diff
-       openPet(VV) {
-         return new jV(this.current().openPet(VV))
-       }
-       openMobLineup(VV) {
-         return new jV(this.current().openMobLineup(VV))
+       const qU = Ro(UU, oU.loadoutTargetSection),
+         RU = qU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === yU));
+       return {
+         name: RU.loadoutOptionName,
+         owned: RU.loadoutOptionOwnedTier > 0,
+         equipped: qU.loadoutSlotEquippedId === yU
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1334-L1335` → after: `L863-L1228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L863-L1228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L863-L1228) · [Before (L1334-L1335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1334-L1335)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+     }
+ 
+     function Oo(UU, oU, yU, qU) {
+       const [RU, DU] = UU(`${OU}:${oU}`, {
+         [yU]: "\x01"
+       }).split("\x01");
+       return (0, aU.jsxs)(aU.Fragment, {
+         children: [RU, (0, aU.jsx)("span", {
+           className: "LoadoutWalkthroughName",
+           children: qU
+         }), DU]
+       })
+     }
+ 
+     function Jo(UU) {
+       let {
+ ... (350 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1337-L1338` → after: `L1230-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1230-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1230-L1512) · [Before (L1337-L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1337-L1338)

```diff
-       openCharacter(VV, XV) {
-         return new ZV(this.current().openCharacter(VV, XV))
+       const RU = Ro(qU, oU.slot),
+         DU = RU.loadoutSlotOptions.find((UU => UU.loadoutOptionId === oU.selectedId));
+       return (0, aU.jsx)("section", {
+         className: "BoardDetail",
+         children: DU && (0, aU.jsx)(xo, {
+           view: oU,
+           controller: yU,
+           slot: RU,
+           option: DU
+         })
+       })
+     }
+ 
+     function to(UU) {
+       let {
+         view: oU,
+ ... (267 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1341-L1351` → after: `L1515-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1515-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1515-L1525) · [Before (L1341-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1341-L1351)

```diff
-   },
-   36497: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => tV.e,
-       f: () => tV.g,
-       h: () => tV.j
-     });
-     var tV = PV(36499);
-     class pV {
-       constructor(VV) {
-         this.load = VV, this.loaded = null, this.loading = null
+ 
+     function uo(UU, oU) {
+       return {
+         ...UU,
+         locatorEntries: UU.locatorEntries.map((UU => {
+           const yU = UU.locatorEntryId === oU;
+           return UU.locatorEntryArmed === yU ? UU : {
+             ...UU,
+             locatorEntryArmed: yU
+           }
+         }))
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1353-L1356` → after: `L1527-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1527-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1527-L1533) · [Before (L1353-L1356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1353-L1356)

```diff
-       run(VV) {
-         return null !== this.loaded ? VV(this.loaded) : (this.loading ??= this.load().then((VV => (this.loaded = VV, VV)), (VV => {
-           throw this.loading = null, VV
-         })), this.loading.then(VV))
+     }
+ 
+     function Xo(UU, oU) {
+       return {
+         locatorNoticeKey: UU,
+         locatorNoticeRefused: !1,
+         locatorNoticeName: oU
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1359-L1361` → after: `L1536-L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1536-L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1536-L1545) · [Before (L1359-L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1359-L1361)

```diff
-     class fV {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(275), PV.e(292) … [truncated]
+     const Eo = "containmentLocatorView";
+     class Wo extends oo {
+       constructor(UU, oU, yU, qU) {
+         super(UU, oU, yU, qU, ((UU, oU) => ({
+           messageType: "containmentLocatorAction",
+           data: {
+             locatorAction: UU,
+             locatorAnomalyId: oU
+           }
+         })), So), this.snapshot = this.buildSnapshot()
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1363-L1364` → after: `L1547-L1548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1547-L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1547-L1548) · [Before (L1363-L1364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1363-L1364)

```diff
-       openMob(VV) {
-         return this.mobScene.run((XV => XV.openMobPreview(VV)))
+       messageOpens(UU) {
+         return UU.locatorMessageOpens
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1366-L1367` → after: `L1550-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1550-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1550-L1551) · [Before (L1366-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1366-L1367)

```diff
-       openPet(VV) {
-         return this.mobScene.run((XV => XV.openPetPreview(VV)))
+       messageNotice(UU) {
+         return UU.locatorNotice
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1369-L1370` → after: `L1553-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1553-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1553-L1556) · [Before (L1369-L1370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1369-L1370)

```diff
-       openMobLineup(VV) {
-         return this.mobScene.run((XV => XV.openMobLineupPreview(VV)))
+       openingSelection(UU) {
+         var oU;
+         const yU = UU.locatorEntries;
+         return (null !== (oU = yU.find((UU => UU.locatorEntryArmed))) && void 0 !== oU ? oU : yU[0]).locatorEntryId
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1372-L1373` → after: `L1558-L1565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1558-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1558-L1565) · [Before (L1372-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1372-L1373)

```diff
-       openCharacter(VV, XV) {
-         return this.characterScene.run((PV => PV.openCharacterPreview(VV, XV)))
+       buildSnapshot() {
+         return {
+           open: this.open,
+           locators: this.board,
+           selectedId: this.selectedId,
+           pending: this.requests.isPending(),
+           notice: this.notice
+         }
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1376-L1386` → after: `L1568-L1592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1568-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1568-L1592) · [Before (L1376-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1376-L1386)

```diff
-     tV.j.setDefaultHost((() => new fV))
-   },
-   39230: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => fV,
-       f: () => jV,
-       i: () => IV,
-       j: () => SV
-     });
-     var tV = PV(674),
-       pV = PV(2718);
+     const co = {
+         locatorContained: `${OU}:locatorFlavourContained`,
+         locatorEncountered: `${OU}:locatorFlavourEncountered`,
+         locatorUnseen: `${OU}:locatorFlavourUnseen`
+       },
+       io = {
+         codexAnyDifficulty: null,
+         codexNormalOnly: `${OU}:locatorAttunedNormal`,
+         codexHardOnly: `${OU}:locatorAttunedHard`
+       };
+ 
+     function fo() {
+       return (0, aU.jsx)(aU.Fragment, {
+         children: Array.from({
+           length: 5
+         }, ((UU, oU) => (0, aU.jsx)("span", {
+ ... (9 more added lines; see GitHub link above)
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1389` → after: `L1595-L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1595-L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1595-L1607) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1389)

```diff
-       return VV === (0, pV.f)().QJ ? (0, pV.f)().GJ : VV
+       let {
+         entry: oU
+       } = UU;
+       const {
+         t: yU
+       } = (0, TU.J)();
+       return oU.locatorEntryArmed ? (0, aU.jsx)("span", {
+         className: "BoardBadge Armed",
+         children: yU(`${OU}:locatorArmedBadge`)
+       }) : oU.locatorEntryOwned ? (0, aU.jsx)("span", {
+         className: "BoardBadge",
+         children: yU(`${OU}:locatorOwnedBadge`)
+       }) : null
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1392-L1394` → after: `L1610-L1621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1610-L1621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1610-L1621) · [Before (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1392-L1394)

```diff
-     function IV(VV, XV) {
-       const PV = fV(XV);
-       return String(PV) === String(VV.GJ) ? VV.GJ : PV
+     function oy(UU) {
+       let {
+         entry: oU,
+         coins: yU,
+         inTile: qU = !1
+       } = UU;
+       return (0, aU.jsx)(AU, {
+         itemName: JU,
+         amount: oU.locatorEntryPrice,
+         AZ: yU,
+         inTile: qU
+       })
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1398` → after: `L1625-L1665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1625-L1665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1625-L1665) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1398)

```diff
-       return !(0, tV.K)(VV) && fV(VV) === (0, pV.f)().GJ
+       let {
+         view: oU,
+         controller: yU,
+         entry: qU
+       } = UU;
+       const {
+         t: RU
+       } = (0, TU.J)(), DU = qU.locatorEntryId, VU = oU.locators.locatorEntries.find((UU => UU.locatorEntryArmed && UU !== qU));
+       return (0, aU.jsxs)("div", {
+         className: "BoardActions",
+         children: [qU.locatorEntryArmed && (0, aU.jsx)(pU.S, {
+           disabled: oU.pending,
+           onClick: () => {
+             yU.act("locatorDisarm", DU)
+           },
+           children: RU(`${OU}:locatorDisarm`)
+ ... (25 more added lines; see GitHub link above)
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1402-L1403` → after: `L1668-L1677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1668-L1677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1668-L1677) · [Before (L1402-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1402-L1403)

```diff
-     function jV() {
-       return (0, pV.f)().physics[gV][1]
+     function qy(UU) {
+       let {
+         entry: oU
+       } = UU;
+       return "locatorUnseen" === oU.locatorEntryStanding ? (0, aU.jsx)(YU, {
+         itemName: "Compass"
+       }) : (0, aU.jsx)(QU, {
+         anomalyId: oU.locatorEntryId,
+         caught: "locatorContained" === oU.locatorEntryStanding
+       })
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1405-L1442` → after: `L1679-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1679-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1679-L1800) · [Before (L1405-L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1405-L1442)

```diff
-   },
-   39210: (VV, XV, PV) => {
-     PV.d(XV, {
-       c: () => OV
-     });
-     var tV = PV(39215),
-       pV = PV(219),
-       fV = PV(6303),
-       IV = PV(39218),
-       SV = PV(39224),
-       gV = PV(39278),
-       jV = PV(39230),
-       ZV = PV(420),
-       cV = PV.n(ZV),
-       bV = PV(2718),
-       kV = PV(39269),
- ... (22 more removed lines; see GitHub link above)
+ 
+     function Ry(UU) {
+       let {
+         view: oU,
+         controller: yU,
+         entry: qU
+       } = UU;
+       const {
+         t: RU
+       } = (0, TU.J)(), DU = io[qU.locatorEntryDifficulty];
+       return (0, aU.jsxs)("section", {
+         className: "BoardDetail",
+         children: [(0, aU.jsxs)("div", {
+           className: ZU()("LocatorLabel", {
+             Armed: qU.locatorEntryArmed
+           }),
+ ... (106 more added lines; see GitHub link above)
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1445-L1450` → after: `L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1803) · [Before (L1445-L1450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1445-L1450)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._loadFailed = !1, this._unloaded = !1, this._volumeMultiplier = new gV.f, this._howl = (0, SV.countDecodesAs)(new fV.Howl({
-           src: [...(0, tV.y)(VV).src],
-           pool: 15
-         }), "sound"), this._howl.once("loaderror", (() => {
-           this._loadFailed = !0
-         }))
+         this.sendMessageToServer = UU, this.replyTimer = null, this.listeners = new Set
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1452-L1512` → after: `L1805-L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1805-L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1805-L1806) · [Before (L1452-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1452-L1512)

```diff
-       play() {
-         let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         const XV = this._howl.play(IV.e);
-         VV && this._howl.loop(!0, XV);
-         let PV = 1;
-         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), XV);
-         const tV = {
-           stop: () => {
-             var VV;
-             return null === (VV = this.liveHowl()) || void 0 === VV || VV.stop(XV), tV
-           },
-           fade: (VV, PV, pV) => {
-             var fV;
-             return null === (fV = this.liveHowl()) || void 0 === fV || fV.fade(VV, PV, pV, XV), tV
-           },
-           rate: VV => {
- ... (45 more removed lines; see GitHub link above)
+       isPending() {
+         return null !== this.replyTimer
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1514-L1515` → after: `L1808-L1811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1808-L1811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1808-L1811) · [Before (L1514-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1514-L1515)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       send(UU, oU) {
+         return !this.isPending() && (this.replyTimer = setTimeout((() => {
+           this.replyTimer = null, oU(), this.notify()
+         }), ky.b), this.sendMessageToServer(UU), this.notify(), !0)
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1517-L1518` → after: `L1813-L1814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1813-L1814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1813-L1814) · [Before (L1517-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1517-L1518)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       settle() {
+         return null !== this.replyTimer && (clearTimeout(this.replyTimer), this.replyTimer = null, !0)
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1520-L1523` → after: `L1816-L1819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1816-L1819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1816-L1819) · [Before (L1520-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1520-L1523)

```diff
-       unloadOnceIdle() {
-         (0, IV.g)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1525-L1526` → after: `L1821-L1822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1821-L1822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1821-L1822) · [Before (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1525-L1526)

```diff
-       setGlobalVolume(VV) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", VV), this._howl.volume(VV)
+       dispose() {
+         this.settle(), this.listeners.clear()
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1528-L1555` → after: `L1824-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1824-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1824-L1825) · [Before (L1528-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1528-L1555)

```diff
-       _setPannerAttr(VV) {
-         let {
-           id: XV,
-           coneInnerAngle: PV = 360,
-           coneOuterAngle: tV = 360,
-           coneOuterGain: pV = 0,
-           distanceModel: fV = "inverse",
-           maxDistance: IV = 1e3,
-           panningModel: SV = "HRTF",
-           refDistance: gV = kV.i,
-           rolloffFactor: jV = 1
-         } = VV;
-         const ZV = this.liveHowl();
-         if (null === ZV) return;
-         ZV.pannerAttr({
-           coneOuterAngle: tV
- ... (12 more removed lines; see GitHub link above)
+       notify() {
+         for (const UU of this.listeners) UU()
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1558-L1629` → after: `L1828-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1828-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1828-L1874) · [Before (L1558-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1558-L1629)

```diff
-     const OV = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new wV.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, LV.j.subscribe("appManagerUpdated|soundVolume", (VV => {
-           const XV = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const PV of XV) PV.setGlobalVolume(VV)
-         }))
-       }
-       play(VV, XV) {
-         var PV;
-         let fV, IV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (PV = (0, bV.f)()) || void 0 === PV ? void 0 : PV.GJ,
-           SV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : kV.h,
-           gV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : kV.i,
-           ZV = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var LV;
-         (0, bV.f)() ? fV = !!Array.isArray(IV) || (0, jV.e)(IV) !== (null === (LV = (0, bV.f)()) || void 0 === LV ? void 0 : LV.GJ): fV = !1;
-         const TV = (0, tV.o)(VV),
- ... (56 more removed lines; see GitHub link above)
+     var Zy = yU(41506);
+     const ny = new Map([
+       ["npc_general", Co],
+       ["npc_tentacle_guy", Zy]
+     ]);
+ 
+     function Ty(UU) {
+       const oU = ny.get(UU);
+       if (void 0 === oU) return null;
+       const yU = document.createElement("img");
+       return yU.src = oU, yU.alt = "", yU.draggable = !1, yU.style.imageRendering = "pixelated", yU
+     }
+     const hy = function() {
+       let UU, oU = !1,
+         yU = null,
+         MU = null;
+ ... (31 more added lines; see GitHub link above)
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/240.js` (Changed code · before: `L1631-L1640` → after: `L1876-L1888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0R1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-5aeaea7664c5d170bcfda3660745f12056ea81f46f6cc08198e6d9485ca7e0a0) · [After (L1876-L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/240.js#L1876-L1888) · [Before (L1631-L1640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/240.js#L1631-L1640)

```diff
-           }
-         })
-       }
-       loadSound(VV, XV) {
-         const PV = VV[XV];
-         if (PV) return PV;
-         const pV = this.makeSound(VV, XV);
-         for (const IV of null !== (fV = (0, tV.x)(XV)) && void 0 !== fV ? fV : []) {
-           var fV;
-           VV[IV] || this.makeSound(VV, IV)
+           }), MU = (0, DU.f)(Ty)
+         },
+         onReceivedMessageFromServer: (UU, oU) => {
+           "containmentLoadout" === UU ? PU.HT(oU) : "containmentLoadoutClose" === UU ? PU.isOpen() && (PU.close(), (0, kU.n)()) : "containmentCodex" === UU ? pU.HT(oU) : "containmentLocator" === UU && mU.HT(oU)
+         },
+         NT: () => {
+           oU || RU.e.get("loadingOverlayVisible") || (oU = !0, UU.sendMessageToServer("containmentEntered", null))
+         },
+         onClose: () => {
+           var UU, oU;
+           null === (UU = yU) || void 0 === UU || UU(), yU = null, null === (oU = MU) || void 0 === oU || oU(), MU = null;
+           for (const yU of ZU) yU.dispose();
+           hU.dispose()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/241.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/241.js` (56 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774)

#### 1. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L4)

```diff
-   55097: (VV, XV, PV) => {
+   36478: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L6)

```diff
-       b: () => fV
+       e: () => RU,
+       h: () => VU,
+       i: () => DU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L8-L20` → after: `L10-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L10-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L10-L39) · [Before (L8-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L8-L20)

```diff
-     var tV = PV(70),
-       pV = PV(4359);
- 
-     function fV(VV, XV, PV) {
-       const fV = (0, tV.useRef)(null),
-         {
-           width: IV,
-           height: SV
-         } = (0, pV.c)(VV);
-       (0, tV.useEffect)((() => {
-         const PV = XV(VV.current);
-         return fV.current = PV, () => {
-           PV.close(), fV.current = null
+     var qU = yU(68);
+     const RU = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(UU) {
+         var oU;
+         return null !== (oU = this.inFlight.get(UU)) && void 0 !== oU ? oU : 0
+       }
+       setInFlight(UU, oU) {
+         this.getInFlight(UU) !== oU && (this.inFlight.set(UU, oU), this.notify())
+       }
+       subscribe(UU) {
+         return this.listeners.add(UU), () => {
+           this.listeners.delete(UU)
+         }
+ ... (14 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L22-L26` → after: `L41-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L41-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L41-L61) · [Before (L22-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L22-L26)

```diff
-       }), [VV, XV]), (0, tV.useEffect)((() => {
-         IV <= 0 || SV <= 0 || fV.current.resize(IV, SV)
-       }), [IV, SV]), (0, tV.useEffect)((() => {
-         fV.current.show(PV)
-       }), [PV])
+       }
+       notify() {
+         for (const UU of this.listeners) UU()
+       }
+     };
+ 
+     function DU(UU, oU) {
+       const [yU, DU] = (0, qU.useState)((() => RU.getInFlight(UU)));
+       return (0, qU.useLayoutEffect)((() => {
+         const oU = () => {
+           DU(RU.getInFlight(UU))
+         };
+         return oU(), RU.subscribe(oU)
+       }), [UU]), Math.max(0, oU - yU)
+     }
+ 
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L29` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L64) · [Before (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L29)

```diff
-   55094: (VV, XV, PV) => {
+   42573: (UU, oU, yU) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L31-L33` → after: `L66-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L66-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L66-L184) · [Before (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L31-L33)

```diff
-       e: () => bV,
-       f: () => cV,
-       g: () => gV
+       d: () => RU
+     });
+     var qU = yU(42575);
+     async function RU() {
+       const {
+         averageColors: UU
+       } = await yU.e(257).then((() => yU(36643)));
+       return new qU.d(UU)
+     }
+   },
+   42552: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => MU
+     });
+     var qU = yU(39602),
+       RU = yU(1440),
+ ... (103 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L35-L36` → after: `L186-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L186-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L186-L371) · [Before (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L35-L36)

```diff
-     var tV = PV(40026),
-       pV = PV(41637);
+     const qU = ["market", "demolition", "mining", "woodcutting", "farming"];
+     var RU = yU(68),
+       DU = yU(28),
+       VU = yU(41648),
+       kU = yU(3799),
+       MU = yU(3796),
+       ZU = yU(42552),
+       nU = yU(4935);
+     const TU = "greenvilleBackpackView";
+     class hU {
+       constructor(UU, oU) {
+         this.MT = UU, this.onCentredBurst = oU, this.view = null, this.arrivalToken = 0, this.showToken = 0, this.unloadToken = 0, this.burstTimer = null
+       }
+       getView() {
+         return this.view
+       }
+ ... (170 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L39-L44` → after: `L374-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L374-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L374-L412) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L39-L44)

```diff
-       let [PV, tV, pV] = VV;
-       return [0, .5, 1].map((VV => ({
-         timeFraction: VV,
-         rotation: {
-           VI: "catmull-rom-spline",
-           point: [PV, tV, pV + (.5 === VV ? XV : 0)]
+       const yU = UU.getBoundingClientRect(),
+         qU = oU.left + oU.width / 2 - (yU.left + yU.width / 2);
+       return UU.animate([{
+         transform: `translate(${qU}px, ${oU.bottom-yU.bottom}px) scale(${oU.width/yU.width})`
+       }, {
+         transform: "none"
+       }], {
+         duration: 480,
+         easing: "cubic-bezier(0.34, 1.35, 0.64, 1)"
+       })
+     }
+ 
+     function AU(UU) {
+       let {
+         view: oU,
+         bursting: yU,
+ ... (23 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L46` → after: `L414-L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L414-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L414-L446) · [Before (L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L46)

```diff
-       })))
+       }), [yU, qU]), (0, aU.createPortal)((0, eU.jsxs)("div", {
+         className: pU()("GreenvilleBackpackSpotlight", {
+           Bursting: yU
+         }),
+         role: "status",
+         children: [(0, eU.jsx)("span", {
+           className: "GreenvilleBackpackSpotlightTitle FullyFancyText",
+           children: kU("greenvilleGame:backpackFull")
+         }), (0, eU.jsxs)("div", {
+           className: "GreenvilleBackpackSpotlightStage",
+           children: [(0, eU.jsx)("div", {
+             className: "GreenvilleBackpackSpotlightGlow"
+           }), (0, eU.jsx)("div", {
+             className: "GreenvilleBackpackSpotlightRing"
+           }), (0, eU.jsx)("div", {
+             ref: ZU,
+ ... (17 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L49` → after: `L457-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L457-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L457-L461) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L49)

```diff
-     function IV(VV, XV, PV) {
+     function zU(UU) {
+       let {
+         x: oU,
+         y: yU
+       } = UU;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L51-L68` → after: `L463-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L463-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L463-L511) · [Before (L51-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L51-L68)

```diff
-         Mf: 3200,
-         loop: !0,
-         yf: {
-           Root: {
-             timeline: [0, .5, 1].map((VV => ({
-               timeFraction: VV,
-               position: {
-                 VI: "catmull-rom-spline",
-                 point: [0, .5 === VV ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((VV => ({
-               timeFraction: VV,
-               rotation: {
- ... (2 more removed lines; see GitHub link above)
+         x: Math.min(Math.max(oU, 32), window.innerWidth - 32),
+         y: Math.min(Math.max(yU, 32), window.innerHeight - 32)
+       }
+     }
+ 
+     function vU(UU) {
+       let {
+         unload: oU,
+         from: yU
+       } = UU;
+       const qU = (0, wU.b)(),
+         [DU, VU] = (0, RU.useState)([]),
+         [kU, MU] = (0, RU.useState)([]),
+         ZU = (0, RU.useRef)(null),
+         TU = (0, RU.useRef)(null === oU || void 0 === oU ? void 0 : oU.token);
+       (0, RU.useLayoutEffect)((() => {
+ ... (33 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L70` → after: `L513-L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L513-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L513-L553) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L70)

```diff
-             })))
+             }))
+           }(oU, yU.current.getBoundingClientRect());
+           VU((oU => [...oU, ...UU]))
+         }
+       }), [oU]), (0, RU.useEffect)((() => () => {
+         var UU;
+         null === (UU = ZU.current) || void 0 === UU || UU.cancel()
+       }), []);
+       const hU = (0, RU.useCallback)(((UU, oU) => {
+           var yU;
+           null !== oU && void 0 !== oU && oU.slot && (null === (yU = ZU.current) || void 0 === yU || yU.cancel(), ZU.current = oU.element.animate(xU, {
+             duration: 200,
+             easing: "ease-out"
+           }));
+           if (null !== oU && null !== UU.gain) {
+             const yU = oU.element.getBoundingClientRect(),
+ ... (25 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L72-L73` → after: `L555-L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L555-L556) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L72-L73)

```diff
-           ArmLeftMesh: {
-             timeline: fV(VV, PV)
+           onAnimationEnd: () => {
+             PU(UU.id)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L75-L76` → after: `L558-L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L558-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L558-L641) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L75-L76)

```diff
-           ArmRightMesh: {
-             timeline: fV(XV, -PV)
+           children: ["+", UU.count, (0, eU.jsx)("div", {
+             className: "GreenvilleBackpackGainIcon",
+             children: (0, eU.jsx)(CU.d, {
+               itemName: UU.item,
+               amount: 0
+             })
+           })]
+         }, UU.id)))]
+       }), document.body)
+     }
+ 
+     function tU(UU, oU, yU) {
+       let {
+         x: qU,
+         y: RU
+       } = UU;
+ ... (68 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L79` → after: `L646-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L646-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L646-L653) · [Before (L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L79)

```diff
-       }
+       }), [oU, yU]), (0, eU.jsx)("div", {
+         ref: qU,
+         className: "GreenvilleBackpackFlyingOut",
+         children: (0, eU.jsx)(CU.d, {
+           itemName: oU.item,
+           amount: 0
+         })
+       })
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L81-L93` → after: `L655-L671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L655-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L655-L671) · [Before (L81-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L81-L93)

```diff
-     const SV = IV([0, 0, 0], [0, 0, 0], .07),
-       gV = (0, pV.e)((0, tV.h)(SV), "mobIdle"),
-       jV = IV([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       ZV = IV([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       cV = (0, pV.e)((0, tV.h)(jV), "gunReady"),
-       bV = (0, pV.e)((0, tV.h)(ZV), "gunAimed")
-   },
-   41637: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => pV,
-       h: () => fV
-     });
-     const tV = new WeakMap;
+     const LU = [{
+         transform: "scale(1)"
+       }, {
+         transform: "scale(1.12, 0.86)",
+         offset: .3
+       }, {
+         transform: "scale(0.96, 1.05)",
+         offset: .65
+       }, {
+         transform: "scale(1)"
+       }],
+       IU = [{
+         transform: "scale(1.3)"
+       }, {
+         transform: "scale(1)"
+       }];
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L95-L96` → after: `L673-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L673-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L673-L684) · [Before (L95-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L95-L96)

```diff
-     function pV(VV, XV) {
-       return tV.set(VV, XV), VV
+     function jU(UU) {
+       let {
+         controller: oU
+       } = UU;
+       (0, KU.l)(TU, null), (0, RU.useEffect)(sU, []);
+       const yU = oU.getView();
+       return null === yU ? null : (0, eU.jsx)(mU.d, {
+         placement: "bottomLeft",
+         children: (0, eU.jsx)(SU, {
+           view: yU
+         })
+       })
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L100-L101` → after: `L688-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L688-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L688-L825) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L100-L101)

```diff
-       var XV;
-       return null !== (XV = tV.get(VV)) && void 0 !== XV ? XV : null
+       let {
+         view: oU
+       } = UU;
+       const yU = (0, wU.b)(),
+         [qU, DU] = (0, RU.useState)([]),
+         VU = (0, RU.useRef)(null),
+         kU = (0, RU.useRef)(null),
+         MU = (0, RU.useRef)(null),
+         ZU = (0, RU.useRef)(null),
+         TU = (0, RU.useRef)([]),
+         hU = (0, RU.useRef)({
+           arrival: oU.arrival,
+           showToken: oU.showToken
+         }),
+         {
+           arrival: PU,
+ ... (122 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L103-L110` → after: `L827-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L827-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L827-L913) · [Before (L103-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L103-L110)

```diff
-   },
-   36499: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => SV,
-       g: () => pV,
-       j: () => cV
-     });
-     var tV = PV(1850);
+ 
+     function dU(UU) {
+       let {
+         shards: oU,
+         shardsPerItem: yU
+       } = UU;
+       return (0, eU.jsx)("div", {
+         className: "GreenvilleBackpackShards",
+         children: Array.from({
+           length: yU
+         }, ((UU, yU) => (0, eU.jsx)("span", {
+           className: pU()("GreenvilleBackpackShard", {
+             Filled: yU < oU
+           })
+         }, yU)))
+       })
+ ... (71 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L114-L117` → after: `L917-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L917-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L917-L924) · [Before (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L114-L117)

```diff
-       return {
-         ...SV.store,
-         yaw: SV.store.yaw + (null !== (XV = tV.c[VV].previewYaw) && void 0 !== XV ? XV : 0)
-       }
+       let {
+         sounds: yU
+       } = UU;
+       const qU = null === (oU = (0, EU.g)("currencyAmounts")) || void 0 === oU ? void 0 : oU[cU];
+       return !qU || qU.hidden ? null : (0, eU.jsx)(Ro, {
+         gold: qU.amount,
+         sounds: yU
+       })
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L119-L135` → after: `L926-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L926-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L926-L963) · [Before (L119-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L119-L135)

```diff
-     const fV = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       IV = {
-         ...fV,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       SV = {
-         player: fV,
-         store: IV,
-         showcase: {
-           ...IV,
- ... (1 more removed lines; see GitHub link above)
+ 
+     function Ro(UU) {
+       let {
+         gold: oU,
+         sounds: yU
+       } = UU;
+       const qU = (0, wU.b)(),
+         [DU, VU] = (0, RU.useState)([]),
+         kU = (0, RU.useRef)(null),
+         MU = (0, RU.useRef)(null),
+         ZU = (0, RU.useRef)(null),
+         TU = (0, RU.useRef)(null),
+         hU = (0, RU.useRef)(oU);
+       (0, RU.useLayoutEffect)((() => {
+         const UU = oU - hU.current;
+         if (hU.current = oU, !(UU <= 0) && (yU.onGain(), !qU && !(0, nU.d)())) {
+ ... (22 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L137` → after: `L965-L1016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L965-L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L965-L1016) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L137)

```diff
-       };
+       }), [oU]), (0, RU.useEffect)((() => () => {
+         var UU;
+         null === (UU = ZU.current) || void 0 === UU || UU.cancel()
+       }), []), (0, RU.useLayoutEffect)((() => () => {
+         WU.e.setInFlight(cU, 0)
+       }), []);
+       const PU = (0, RU.useCallback)(((UU, oU) => {
+           TU.current = oU, yU.onCoinLanded(UU.step, UU.steps), VU((oU => oU.filter((oU => {
+             let {
+               id: yU
+             } = oU;
+             return yU !== UU.id
+           }))))
+         }), [yU]),
+         pU = DU.length,
+         mU = (0, RU.useRef)(pU);
+ ... (36 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L139-L142` → after: `L1018-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1018-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1018-L1092) · [Before (L139-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L139-L142)

```diff
-     function gV(VV, XV) {
-       VV instanceof Promise ? VV.then(XV).catch((VV => {
-         console.error("Couldn't open the preview", VV)
-       })) : XV(VV)
+     function Do(UU) {
+       let {
+         coin: oU,
+         target: yU,
+         onLanded: qU
+       } = UU;
+       const DU = (0, RU.useRef)(null),
+         [VU] = (0, RU.useState)((() => WU.e.getLanding(cU))),
+         [kU, MU] = (0, RU.useState)(null !== VU);
+       return (0, RU.useEffect)((() => {
+         const UU = (null !== VU && void 0 !== VU ? VU : yU.current).getBoundingClientRect(),
+           {
+             burst: RU
+           } = oU,
+           kU = window.innerWidth / 2,
+           ZU = window.innerHeight / 2,
+ ... (59 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L146-L148` → after: `L1097-L1099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1097-L1099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1097-L1099) · [Before (L146-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L146-L148)

```diff
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, gV(VV, (VV => {
-           this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(this.size.width, this.size.height), null !== this.view && VV.show(this.view))
-         }))
+         this.onTimedOut = UU, this.timer = null, this.onTimeout = () => {
+           this.timer = null, this.onTimedOut()
+         }
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L150-L152` → after: `L1101-L1103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1101-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1101-L1103) · [Before (L150-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L150-L152)

```diff
-       show(VV) {
-         var XV;
-         this.view = VV, null === (XV = this.opened) || void 0 === XV || XV.show(VV)
+       start() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vo.b;
+         this.timer ??= setTimeout(this.onTimeout, UU)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L154-L159` → after: `L1105-L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1105-L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1105-L1106) · [Before (L154-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L154-L159)

```diff
-       resize(VV, XV) {
-         var PV;
-         this.size = {
-           width: VV,
-           height: XV
-         }, null === (PV = this.opened) || void 0 === PV || PV.resize(VV, XV)
+       restart() {
+         this.stop(), this.start()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L161-L163` → after: `L1108-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1108-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1108-L1109) · [Before (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L161-L163)

```diff
-       close() {
-         var VV;
-         this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
+       stop() {
+         null !== this.timer && (clearTimeout(this.timer), this.timer = null)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L167-L170` → after: `L1113-L1118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1113-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1113-L1118) · [Before (L167-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L167-L170)

```diff
-       constructor(VV) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(VV).then((VV => VV.ready)), gV(VV, (VV => {
-           this.closed ? VV.close() : (this.opened = VV, null !== this.size && VV.resize(...this.size))
-         }))
+       constructor(UU, oU) {
+         this.send = UU, this.onAnswersTimedOut = oU, this.unanswered = [], this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           const UU = performance.now();
+           for (; this.unanswered.length > 0 && UU - this.unanswered[0].sentAtMs >= Vo.b;) this.unanswered.shift();
+           this.waitForOldest(), this.onAnswersTimedOut()
+         }, this.answerTimer = new ko(this.onAnswerTimeout)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L172-L173` → after: `L1120-L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1120-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1120-L1126) · [Before (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L172-L173)

```diff
-       get dev() {
-         return this.opened.dev
+       getPending() {
+         return this.unanswered.map((UU => {
+           let {
+             request: oU
+           } = UU;
+           return oU
+         }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L175-L177` → after: `L1128-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1128-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1128-L1129) · [Before (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L175-L177)

```diff
-       isReady() {
-         var VV, XV;
-         return null !== (VV = null === (XV = this.opened) || void 0 === XV ? void 0 : XV.isReady()) && void 0 !== VV && VV
+       JT() {
+         return 0 === this.unanswered.length
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L179-L181` → after: `L1131-L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1131-L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1131-L1137) · [Before (L179-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L179-L181)

```diff
-       setCosmetic(VV, XV) {
-         var PV;
-         null === (PV = this.opened) || void 0 === PV || PV.setCosmetic(VV, XV)
+       push(UU) {
+         const oU = this.nextId++;
+         this.unanswered.push({
+           request: UU,
+           id: oU,
+           sentAtMs: performance.now()
+         }), this.answerTimer.start(), this.send(UU, oU)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L183-L185` → after: `L1139-L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1139-L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1139-L1145) · [Before (L183-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L183-L185)

```diff
-       setNametag(VV) {
-         var XV;
-         null === (XV = this.opened) || void 0 === XV || XV.setNametag(VV)
+       takeAnswer(UU) {
+         const oU = this.unanswered.findIndex((oU => oU.id === UU));
+         if (-1 === oU) return null;
+         const {
+           request: yU
+         } = this.unanswered[oU];
+         return this.unanswered.splice(0, oU + 1), this.waitForOldest(), yU
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L187-L189` → after: `L1147-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1147-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1147-L1148) · [Before (L187-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L187-L189)

```diff
-       playEmote(VV) {
-         var XV;
-         null === (XV = this.opened) || void 0 === XV || XV.playEmote(VV)
+       clear() {
+         this.unanswered = [], this.answerTimer.stop()
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L191-L193` → after: `L1150-L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1150-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1150-L1151) · [Before (L191-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L191-L193)

```diff
-       setOrbit(VV) {
-         var XV;
-         null === (XV = this.opened) || void 0 === XV || XV.setOrbit(VV)
+       waitForOldest() {
+         this.answerTimer.stop(), this.unanswered.length > 0 && this.answerTimer.start(Math.max(0, this.unanswered[0].sentAtMs + Vo.b - performance.now()))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L195-L197` → after: `L1153-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1153-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1153-L1158) · [Before (L195-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L195-L197)

```diff
-       resetCamera() {
-         var VV;
-         null === (VV = this.opened) || void 0 === VV || VV.resetCamera()
+     }
+     class Zo {
+       constructor(UU, oU, yU) {
+         this.confirmed = UU, this.send = oU, this.onAnswersTimedOut = yU, this.sent = void 0, this.AZ = void 0, this.nextId = 0, this.answerTimer = void 0, this.onAnswerTimeout = () => {
+           this.sendHeld() || this.onAnswersTimedOut()
+         }, this.answerTimer = new ko(this.onAnswerTimeout)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L199-L201` → after: `L1160-L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1160-L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1160-L1161) · [Before (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L199-L201)

```diff
-       async untilDrawn(VV) {
-         var XV;
-         await this.ready, await (null === (XV = this.opened) || void 0 === XV ? void 0 : XV.untilDrawn(VV))
+       confirm(UU) {
+         this.confirmed = UU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L203-L205` → after: `L1163-L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1163-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1163-L1165) · [Before (L203-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L203-L205)

```diff
-       resize() {
-         for (var VV, XV = arguments.length, PV = new Array(XV), tV = 0; tV < XV; tV++) PV[tV] = arguments[tV];
-         this.size = PV, null === (VV = this.opened) || void 0 === VV || VV.resize(...PV)
+       getLastPending() {
+         var UU, oU;
+         return null !== (UU = this.AZ) && void 0 !== UU ? UU : null === (oU = this.sent) || void 0 === oU ? void 0 : oU.OP
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L207` → after: `L1167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1167) · [Before (L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L207)

```diff
-       close() {
+       getLatest() {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L209-L217` → after: `L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1169) · [Before (L209-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L209-L217)

```diff
-         this.closed = !0, null === (VV = this.opened) || void 0 === VV || VV.close(), this.opened = null
-       }
-     }
-     const cV = new class {
-       constructor() {
-         this.host = null, this.makeDefault = null
-       }
-       setHost(VV) {
-         this.host = VV
+         return null !== (UU = this.getLastPending()) && void 0 !== UU ? UU : this.confirmed
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L219-L227` → after: `L1171-L1172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1171-L1172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1171-L1172) · [Before (L219-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L219-L227)

```diff
-       setDefaultHost(VV) {
-         this.makeDefault = VV
-       }
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       JT() {
+         return void 0 === this.sent
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L229-L230` → after: `L1174-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1174-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1174-L1175) · [Before (L229-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L229-L230)

```diff
-       openMob(VV) {
-         return new jV(this.current().openMob(VV))
+       push(UU) {
+         void 0 === this.sent ? this.sendPick(UU) : this.AZ = UU
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L232-L233` → after: `L1177-L1179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1177-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1177-L1179) · [Before (L232-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L232-L233)

```diff
-       openPet(VV) {
-         return new jV(this.current().openPet(VV))
+       takeAnswer(UU, oU) {
+         var yU;
+         this.confirmed = oU, UU === (null === (yU = this.sent) || void 0 === yU ? void 0 : yU.id) && (this.answerTimer.stop(), this.sendHeld())
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L235-L236` → after: `L1181-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1181-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1181-L1182) · [Before (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L235-L236)

```diff
-       openMobLineup(VV) {
-         return new jV(this.current().openMobLineup(VV))
+       clear() {
+         this.sent = void 0, this.AZ = void 0, this.answerTimer.stop()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L238-L239` → after: `L1184-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1184-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1184-L1188) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L238-L239)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       sendPick(UU) {
+         this.sent = {
+           OP: UU,
+           id: this.nextId++
+         }, this.answerTimer.restart(), this.send(UU, this.sent.id)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L241-L242` → after: `L1190-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1190-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1190-L1192) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L241-L242)

```diff
-       openCharacter(VV, XV) {
-         return new ZV(this.current().openCharacter(VV, XV))
+       sendHeld() {
+         const UU = this.AZ;
+         return this.sent = void 0, this.AZ = void 0, void 0 !== UU && UU !== this.confirmed && (this.sendPick(UU), !0)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L254-L255` → after: `L1196-L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1196-L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1196-L1201) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L254-L255)

```diff
-       constructor(VV) {
-         this.load = VV, this.loaded = null, this.loading = null
+       constructor(UU, oU, yU) {
+         this.closed = UU, this.MT = oU, this.menu = yU, this.view = void 0, this.dismiss = () => {
+           this.closePanel() && this.menu.dismiss()
+         }, this.onMenuClosed = () => {
+           this.closePanel()
+         }, this.view = UU
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L257-L260` → after: `L1203-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1203-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1203-L1204) · [Before (L257-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L257-L260)

```diff
-       run(VV) {
-         return null !== this.loaded ? VV(this.loaded) : (this.loading ??= this.load().then((VV => (this.loaded = VV, VV)), (VV => {
-           throw this.loading = null, VV
-         })), this.loading.then(VV))
+       getView() {
+         return this.view
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L262-L265` → after: `L1206-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1206-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1206-L1213) · [Before (L262-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L262-L265)

```diff
-     }
-     class fV {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(275), PV.e(292) … [truncated]
+       show(UU) {
+         this.set(UU), this.menu.open(this)
+       }
+       close() {
+         this.closePanel() && this.menu.close()
+       }
+       set(UU) {
+         this.view = UU, this.MT(UU)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L267-L268` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1215-L1216) · [Before (L267-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L267-L268)

```diff
-       openMob(VV) {
-         return this.mobScene.run((XV => XV.openMobPreview(VV)))
+       closePanel() {
+         return !!this.view.open && (this.dropPresses(), this.set(this.closed), !0)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L270-L271` → after: `L1218-L1248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1218-L1248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1218-L1248) · [Before (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L270-L271)

```diff
-       openPet(VV) {
-         return this.mobScene.run((XV => XV.openPetPreview(VV)))
+     }
+     const To = "greenvilleDepotView",
+       ho = {
+         open: !1,
+         explosives: [],
+         picked: 0,
+         selected: 0,
+         level: 1,
+         line: "demolitionDepotIntro"
+       };
+     class Po extends no {
+       constructor(UU, oU, yU) {
+         super(ho, UU, oU), this.picks = void 0, this.select = UU => {
+           this.set({
+             ...this.getView(),
+             selected: UU
+ ... (15 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L273-L274` → after: `L1250-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1250-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1250-L1267) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L273-L274)

```diff
-       openMobLineup(VV) {
-         return this.mobScene.run((XV => XV.openMobLineupPreview(VV)))
+       HT(UU) {
+         if ("openDepot" === UU[0]) {
+           const oU = UU[4];
+           null !== oU && this.picks.takeAnswer(oU, UU[2]);
+           const yU = this.getView();
+           if (null !== oU && !yU.open) return;
+           this.picks.confirm(UU[2]);
+           const qU = this.picks.getLatest(),
+             RU = !yU.open;
+           this.show({
+             open: !0,
+             explosives: UU[1],
+             picked: qU,
+             selected: RU ? qU : yU.selected,
+             level: UU[3],
+             line: RU ? "demolitionDepotIntro" : yU.line
+ ... (2 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L276-L277` → after: `L1269-L1270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1269-L1270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1269-L1270) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L276-L277)

```diff
-       openCharacter(VV, XV) {
-         return this.characterScene.run((PV => PV.openCharacterPreview(VV, XV)))
+       dropPresses() {
+         this.picks.clear()
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L280-L292` → after: `L1273-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1273-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1273-L1278) · [Before (L280-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L280-L292)

```diff
-     tV.j.setDefaultHost((() => new fV))
-   },
-   55510: (VV, XV, PV) => {
-     PV.r(XV), PV.d(XV, {
-       FrontlineMvpLineup: () => cV
-     });
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV),
-       IV = PV(36497),
-       SV = PV(55094),
-       gV = PV(55097),
-       jV = PV(1452);
+     var po = yU(1721),
+       mo = yU(1799),
+       Co = yU(36456),
+       wo = yU(5132),
+       Ko = yU(2306),
+       Fo = yU(5897);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L295-L297` → after: `L1281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1281) · [Before (L295-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L295-L297)

```diff
-       return IV.h.openMobLineup(VV)
-     }
-     const cV = (0, tV.memo)((function(VV) {
+       var oU;
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L299` → after: `L1283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1283) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L299)

```diff
-         players: XV,
+         item: yU,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/241.js` (Changed code · before: `L302-L341` → after: `L1286-L7171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774R1286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-7383cd6337432ed90e2f8f2e4ef325b863008edb7308e6024f6a8e31cb015774) · [After (L1286-L7171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/241.js#L1286-L7171) · [Before (L302-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/241.js#L302-L341)

```diff
-       const pV = (0, tV.useRef)(null),
-         IV = (0, tV.useMemo)((() => XV.map((VV => {
-           let {
-             cosmetics: XV,
-             size: PV,
-             heldGun: tV
-           } = VV;
-           return {
-             cosmetics: XV,
-             size: PV,
-             OE: tV.name,
-             animation: tV.aimed ? SV.e : SV.f
-           }
-         }))), [XV]),
-         cV = function(VV) {
-           const [XV, PV] = (0, tV.useState)([]);
- ... (24 more removed lines; see GitHub link above)
+       return (0, eU.jsx)(Ko.c, {
+         className: qU,
+         text: null !== (oU = (0, Co.displayNameOf)((0, wo.e)(yU))) && void 0 !== oU ? oU : yU
+       })
+     }
+ 
+     function so(UU) {
+       let {
+         item: oU
+       } = UU;
+       return (0, eU.jsx)(CU.d, {
+         itemName: oU,
+         amount: 0
+       })
+     }
+ 
+ ... (5870 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/242.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/242.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L2)

```diff
- export const ids = [242];
+ export const ids = [242, 270];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L4)

```diff
-   55325: (VV, XV, PV) => {
+   38654: (UU, oU, yU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L6)

```diff
-       MobPreview: () => cV
+       capturePreviewPicture: () => SU,
+       holdPreviewsLow: () => VU.g,
+       openLiveFigure: () => jU,
+       pageRenderBackend: () => zU.D,
+       rasterNametag: () => EU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L8-L19` → after: `L12-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L12-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L12-L199) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L8-L19)

```diff
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV),
-       IV = PV(55097),
-       SV = PV(36497),
-       gV = PV(55094),
-       jV = PV(1452);
- 
-     function ZV(VV) {
-       return SV.h.openMob(VV)
-     }
-     const cV = (0, tV.memo)((function(VV) {
+     var qU = yU(1493),
+       RU = yU(3990),
+       DU = yU(36501),
+       VU = yU(38659),
+       kU = yU(38664),
+       MU = yU(4317),
+       ZU = yU(38666),
+       nU = yU(38671),
+       TU = yU(38765),
+       hU = yU(5333);
+     var PU = yU(5358);
+     var pU = yU(5342);
+     const mU = new(yU(38802).d)(new URL(yU.p + yU.u(43), yU.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+ ... (172 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L21-L24` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L201-L202) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L21-L24)

```diff
-         mobType: XV,
-         variation: PV = null,
-         animation: pV = gV.g,
-         className: SV
+         canvas: oU,
+         width: yU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L26-L36` → after: `L204-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L204-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L204-L454) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L26-L36)

```diff
-       const cV = (0, tV.useRef)(null),
-         bV = (0, tV.useMemo)((() => ({
-           mobType: XV,
-           variation: PV,
-           animation: pV
-         })), [XV, PV, pV]);
-       return (0, IV.b)(cV, ZV, bV), (0, jV.jsx)("div", {
-         className: fV()("MobPreview", SV),
-         ref: cV
-       })
-     }))
+       if (0 === yU || 0 === oU.height) return null;
+       const qU = Math.min(1, YU / oU.height);
+       return {
+         width: Math.max(1, Math.round(yU * qU)),
+         height: Math.max(1, Math.round(oU.height * qU))
+       }
+     }
+ 
+     function NU(UU) {
+       const oU = xU(UU);
+       if (null === oU) return null;
+       const {
+         canvas: yU,
+         x: qU,
+         width: RU
+       } = UU, DU = document.createElement("canvas");
+ ... (235 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L38` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L456) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L38)

```diff
-   55097: (VV, XV, PV) => {
+   36505: (UU, oU, yU) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L40` → after: `L458-L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L458-L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L458-L460) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L40)

```diff
-       b: () => fV
+       c: () => kU,
+       d: () => RU,
+       e: () => TU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L42-L128` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L462) · [Before (L42-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L42-L128)

```diff
-     var tV = PV(70),
-       pV = PV(4359);
- 
-     function fV(VV, XV, PV) {
-       const fV = (0, tV.useRef)(null),
-         {
-           width: IV,
-           height: SV
-         } = (0, pV.c)(VV);
-       (0, tV.useEffect)((() => {
-         const PV = XV(VV.current);
-         return fV.current = PV, () => {
-           PV.close(), fV.current = null
-         }
-       }), [VV, XV]), (0, tV.useEffect)((() => {
-         IV <= 0 || SV <= 0 || fV.current.resize(IV, SV)
- ... (71 more removed lines; see GitHub link above)
+     var qU = yU(1913);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L134` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L468) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L134)

```diff
-         yaw: SV.store.yaw + (null !== (XV = tV.c[VV].previewYaw) && void 0 !== XV ? XV : 0)
+         yaw: kU.store.yaw + (null !== (oU = qU.c[UU].previewYaw) && void 0 !== oU ? oU : 0)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L264` → after: `L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R598) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L598) · [Before (L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L264)

```diff
-   36497: (VV, XV, PV) => {
+   36501: (UU, oU, yU) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L266-L268` → after: `L600-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L600-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L600-L602) · [Before (L266-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L266-L268)

```diff
-       b: () => tV.e,
-       f: () => tV.g,
-       h: () => tV.j
+       b: () => qU.c,
+       d: () => qU.d,
+       f: () => qU.e
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L270` → after: `L604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L604) · [Before (L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L270)

```diff
-     var tV = PV(36499);
+     var qU = yU(36505);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L283` → after: `L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R617) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L617) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L283)

```diff
-         this.sharesCharacter = !0, this.mobScene = new pV((() => Promise.all([PV.e(89), PV.e(279), PV.e(278), PV.e(305), PV.e(119), PV.e(306), PV.e(93), PV.e(90), PV.e(303), PV.e(91), PV.e(92), PV.e(313), PV.e(307), PV.e(312), PV.e(310), PV.e(302), PV.e(325), PV.e(275), PV.e(292) … [truncated]
+         this.sharesCharacter = !0, this.mobScene = new RU((() => Promise.all([yU.e(90), yU.e(290), yU.e(289), yU.e(315), yU.e(121), yU.e(316), yU.e(94), yU.e(91), yU.e(95), yU.e(313), yU.e(92), yU.e(93), yU.e(323), yU.e(317), yU.e(322), yU.e(320), yU.e(312), yU.e(338), yU.e(286), … [truncated]
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/242.js` (Changed code · before: `L298` → after: `L632-L895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-f763886172fb33ab44d6d7330f9e0817484aa7ee8cd04c5640cb3986bfedf3e0) · [After (L632-L895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/242.js#L632-L895) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/242.js#L298)

```diff
-     tV.j.setDefaultHost((() => new fV))
+     qU.e.setDefaultHost((() => new DU))
+   },
+   38664: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU,
+       e: () => DU
+     });
+     const qU = 4e5,
+       RU = 2;
+ 
+     function DU(UU, oU, yU) {
+       let [DU, VU] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [UU, oU], kU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : qU, MU = Math.min(Number.isFinite(yU) && yU > 0 ? yU : 1, RU);
+       const ZU = Math.max(0, DU, UU) * Math.max(0, VU, oU) * MU * MU;
+       return ZU > kU && (MU *= Math.sqrt(kU / ZU)), [Math.max(1, Math.floor(Math.max(0, UU) * MU)), Math.max(1, Math.floor(Math.max(0, oU) * MU))]
+     }
+   },
+ ... (248 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/243.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f)

- **File**: `bundles/preprod.bloxd.io/chunks/js/243.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L4)

```diff
-   39202: (VV, XV, PV) => {
+   39230: (UU, oU, yU) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L6)

```diff
-       default: () => PX
+       GiftOpening: () => Vo
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L8-L12` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L8-L27) · [Before (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L8-L12)

```diff
-     var tV = PV(70);
-     const pV = "newPlayerDeal",
-       fV = 36e5,
-       IV = [4, 12, 20, 20, 30];
-     const SV = 12 * fV;
+     var qU = yU(68),
+       RU = yU(1350),
+       DU = yU.n(RU),
+       VU = yU(1440),
+       kU = yU(21),
+       MU = yU(1833),
+       ZU = yU(36501),
+       nU = yU(5897),
+       TU = yU(1799),
+       hU = yU(1721),
+       PU = yU(3711),
+       pU = yU(4104),
+       mU = yU(3673),
+       CU = yU(1369),
+       wU = yU(4977),
+       KU = yU(1548);
+ ... (4 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L15` → after: `L30-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L30-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L30-L93) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L15)

```diff
-       return VV - SV
+       let {
+         wrap: oU,
+         className: yU,
+         rootRef: qU,
+         bodyRef: RU,
+         lidRef: VU,
+         seamRef: kU
+       } = UU;
+       const MU = FU[oU];
+       return (0, KU.jsxs)("div", {
+         className: DU()("GiftBox", `GiftBoxWrap_${oU}`, yU),
+         ref: qU,
+         children: [(0, KU.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, KU.jsxs)("div", {
+           className: "GiftBoxBody",
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L18-L20` → after: `L99-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L99-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L99-L107) · [Before (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L18-L20)

```diff
-     function jV(VV, XV, PV) {
-       const tV = gV(PV);
-       return XV >= tV && XV < PV && (null === VV.lastShownAt || VV.lastShownAt < tV)
+     function aU(UU, oU) {
+       const [yU] = oU.cosmeticPacks;
+       return void 0 !== yU ? (0, rU.g)(yU) : oU.superDays > 0 ? UU("paymentHistory:superRankDays", {
+         count: oU.superDays
+       }) : oU.hyperDays > 0 ? UU("paymentHistory:hyperRankDays", {
+         count: oU.hyperDays
+       }) : UU("paymentHistory:premiumCurrency", {
+         count: oU.premiumCurrency
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L23` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L110-L111) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L23)

```diff
-     function ZV(VV, XV) {
+     function OU(UU) {
+       var oU, yU;
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L25-L59` → after: `L113-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L113-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L113-L125) · [Before (L25-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L25-L59)

```diff
-         arrival: PV,
-         now: tV,
-         endsAt: pV,
-         playedOnDevice: SV
-       } = XV;
-       return !(tV >= pV || !SV) && (!(!jV(VV, tV, pV) && 0 !== VV.shownCount && null !== VV.lastShownAt) || "open" === PV && tV - VV.lastShownAt >= (gV = VV.shownCount, IV[Math.min(Math.max(gV, 1), IV.length) - 1] * fV));
-       var gV
-     }
-     var cV = PV(396),
-       bV = PV(1763),
-       kV = PV(24),
-       LV = PV(2421),
-       TV = PV(4709),
-       wV = PV(4237),
-       nV = PV(2321),
-       eV = PV(1351),
- ... (19 more removed lines; see GitHub link above)
+         t: qU
+       } = (0, VU.J)(), RU = sU.k.find((oU => oU.id === UU.message));
+       return {
+         message: void 0 === RU ? null : qU(RU.key, {
+           name: UU.recipientName,
+           level: null !== (oU = UU.senderLevel) && void 0 !== oU ? oU : 1,
+           tier: null !== (yU = UU.tierLabel) && void 0 !== yU ? yU : ""
+         }),
+         level: null === UU.senderLevel || "levelFlex" === (null === RU || void 0 === RU ? void 0 : RU.kind) ? null : qU("giftOpening:gifterLevel", {
+           level: UU.senderLevel
+         })
+       }
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L63-L65` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L129-L130) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L63-L65)

```diff
-         shownView: XV,
-         close: PV,
-         shownAt: pV
+         gift: oU,
+         shown: yU
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L69-L86` → after: `L134-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L134-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L134-L137) · [Before (L69-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L69-L86)

```diff
-       } = (0, aV.F)(), IV = (0, WV.V)(), {
-         purchaseUnderWay: SV,
-         notice: gV,
-         needsLogin: jV,
-         buyPack: ZV
-       } = (0, DV.g)("popup", (() => {
-         PV(!1)
-       })), cV = null === IV;
-       (0, tV.useEffect)((() => {
-         cV && PV(!1)
-       }), [cV, PV]);
-       const bV = null !== IV && void 0 !== IV ? IV : XV;
-       (0, tV.useLayoutEffect)((() => {
-         pV.current = performance.now()
-       }), [pV]);
-       const kV = VV => {
- ... (2 more removed lines; see GitHub link above)
+       } = (0, VU.J)(), {
+         message: RU,
+         level: kU
+       } = OU(oU);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L88` → after: `L139-L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L139-L141) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L88)

```diff
-         className: "NewPlayerDealPopup",
+         className: DU()("GiftOpeningCard", {
+           GiftOpeningCardShown: yU
+         }),
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L90-L118` → after: `L143-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L143-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L143-L150) · [Before (L90-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L90-L118)

```diff
-           className: "NewPlayerDealPopupTitle",
-           children: fV("newPlayerDeal:title")
-         }), (0, BV.jsx)("div", {
-           className: "NewPlayerDealPopupSub",
-           children: fV("newPlayerDeal:samePrice")
-         }), (0, BV.jsx)(uV.d, {
-           className: "NewPlayerDealClockBig",
-           endsAt: bV.endsAt
-         }), (0, BV.jsx)(uV.h, {
-           view: bV,
-           needsLogin: jV,
-           busy: SV,
-           highlight: null,
-           onBuy: VV => {
-             kV((() => {
-               ZV(bV, VV)
- ... (13 more removed lines; see GitHub link above)
+           className: "GiftOpeningItem SmallTextBold",
+           children: aU(qU, oU.items)
+         }), null !== RU && (0, KU.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+           children: RU
+         }), (0, KU.jsxs)("div", {
+           className: "GiftOpeningFrom SmallTextLight",
+           children: [oU.senderName, null !== kU && ` \xb7 ${kU}`]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L125-L126` → after: `L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L157) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L125-L126)

```diff
-         arm: XV,
-         children: PV
+         gift: oU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L128-L130` → after: `L159-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L159-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L159-L171) · [Before (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L128-L130)

```diff
-       return (0, tV.useEffect)((() => {
-         (0, WV.M)(!0)
-       }), []), (0, WV.W)(XV, "popup"), PV
+       const {
+         message: yU,
+         level: qU
+       } = OU(oU);
+       return (0, KU.jsxs)(KU.Fragment, {
+         children: [null !== yU && (0, KU.jsx)("div", {
+           className: "GiftOpeningIntroMessage SmallTextLight",
+           children: `"${yU}"`
+         }), null !== qU && (0, KU.jsx)("div", {
+           className: "GiftOpeningIntroLevel SmallTextBold",
+           children: qU
+         })]
+       })
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L134-L136` → after: `L175-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L175-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L175-L231) · [Before (L134-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L134-L136)

```diff
-       let XV = null;
-       const PV = {
-         current: 1 / 0
+       let {
+         gift: oU,
+         preview: yU,
+         analyticsValue: qU,
+         onReplay: RU,
+         onClose: DU
+       } = UU;
+       const {
+         t: ZU
+       } = (0, VU.J)(), {
+         gameState: nU
+       } = (0, kU.q)(["gameState"]), PU = !yU && oU.items.cosmeticPacks.length > 0 && !(0, kU.h)(nU);
+       return (0, KU.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [yU && (0, KU.jsxs)(TU.e, {
+           className: "GiftOpeningButton",
+ ... (41 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L138-L147` → after: `L233-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L233-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L233-L374) · [Before (L138-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L138-L147)

```diff
-       let tV = () => {};
-       YV.NotificationProvider.showCustomPopup({
-         body: pV => (tV = pV, (0, BV.jsx)(oV, {
-           arm: VV.arm,
-           children: (0, BV.jsx)(QV, {
-             shownView: VV,
-             close: VV => {
-               XV ??= VV, pV()
-             },
-             shownAt: PV
+ 
+     function xU(UU, oU) {
+       return "sting" === UU ? AU[oU] : HU[UU]
+     }
+ 
+     function NU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         QU.b.play(xU(UU, oU), bU[UU]).rate(Math.pow(2, 2 * yU / 12))
+       } catch (qU) {
+         console.warn("[gift-opening] a sound failed to play", qU)
+       }
+     }
+     const zU = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class vU {
+       constructor(UU, oU) {
+ ... (126 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L149-L158` → after: `L376-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L376-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L376-L566) · [Before (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L149-L158)

```diff
-         })),
-         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
-         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
-         dismiss: () => {
-           (0, vV.i)(PV.current, performance.now()) || tV()
-         },
-         unlockPointerKey: "NewPlayerDealPopup"
-       }).getResult().then((PV => {
-         (0, WV.M)(!1), !1 !== XV && "notificationTornDown" !== PV && (0, WV.F)("new_player_deal.close", (0, vV.d)(VV.arm, "popup"))
-       }))
+         })), kU.push({
+           opacity: 1,
+           transform: "translate(-50%, -50%) scale(1.3)"
+         }), this.animate(this.parts.seam, kU, {
+           duration: RU,
+           easing: "linear"
+         });
+         const MU = this.parts.box.querySelector(".GiftBoxCracks");
+         MU && this.animate(MU, [{
+           opacity: 0
+         }, {
+           opacity: 1
+         }], {
+           duration: RU,
+           easing: "steps(3, end)"
+         });
+ ... (175 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L160-L163` → after: `L568-L612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L568-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L568-L612) · [Before (L160-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L160-L163)

```diff
-     const qV = 2500,
-       GV = 6e4;
-     const JV = 500,
-       NV = 6e4;
+     const tU = {
+       2: 500,
+       3: 1200
+     };
+     const gU = {
+       1: {
+         arriveMs: 450,
+         wobbles: [5, 9],
+         chargeMs: 500,
+         hitStopMs: 80,
+         revealAt: 700,
+         cardAt: 1050,
+         buttonsAt: 2400,
+         burstParticles: 50,
+         flashAlpha: .25,
+         kickPx: 0,
+ ... (29 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L166-L172` → after: `L615-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L615-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L615-L634) · [Before (L166-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L166-L172)

```diff
-       const XV = Date.now() + NV;
-       return new Promise((PV => {
-         const tV = () => {
-           VV() ? (0, OV.g)() || YV.NotificationProvider.hasPopup() || (0, EV.l)() || (0, WV.v)() || null !== kV.b.get("openEverythingMenuName") ? Date.now() > XV ? PV(!1) : setTimeout(tV, JV) : PV(!0) : PV(!1)
-         };
-         tV()
-       }))
+       const oU = gU[UU];
+       return {
+         ...oU,
+         burstAt: oU.chargeMs + oU.hitStopMs
+       }
+     }
+     const IU = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
+ 
+     function BU(UU, oU, yU) {
+       const qU = document.createElement("canvas"),
+         RU = Math.ceil(UU * oU);
+       qU.width = RU, qU.height = RU;
+ ... (4 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L179-L180` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L638-L640) · [Before (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L179-L180)

```diff
-       var PV;
-       return (null === (PV = yV) || void 0 === PV ? void 0 : PV.accountId) === XV && yV.shownCount === VV.shownCount
+       return BU(16, oU, ((oU, yU) => {
+         oU.fillStyle = UU, oU.fillRect(.3 * yU, 0, .4 * yU, yU)
+       }))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/243.js` (Changed code · before: `L184` → after: `L644-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d09ca28a15a428bbdbf9a46662e5284886666818a6a02003ff37ec192be2e9f7) · [After (L644-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/243.js#L644-L646) · [Before (L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/243.js#L184)

```diff
-       return !!xV(XV, PV) && (yV = null, (0, WV.A)(PV), hV(VV), !0)
+       return BU(14, yU, ((yU, qU) => {
+         yU.fillStyle = oU, yU.fillRect(0, 0, qU, qU), yU.fillStyle = UU, yU.fillRect(0, 0, qU, .35 * qU)
+       }))
```
