# Changed — Bundle Modifications Report (Part 044 / 118)

- **Updated at**: `2026-12-12T01:22 JST`
- **Part**: `44 / 118` (**307** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 043](part-043.md) · [Part 045 →](part-045.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/252.js` (u5xdw.1043d2f9 → bvbs3a.145410a6 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/252.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af)

#### 11. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L123-L128` → after: `L152-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L152-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/252.js#L152-L167) · [Before (L123-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/252.js#L123-L128)

```diff
-         function zr(rr, Wr, or) {
-           gr((mr => mr.top === rr && mr.bottom === Wr && mr.belowToasts === or ? mr : {
-             top: rr,
-             bottom: Wr,
-             belowToasts: or
-           }))
+     function Gx(xx, Ex) {
+       var Hx, Kx, rx, vx;
+       const Bx = Ex.worldDistance;
+       if (null !== Bx) {
+         if ("worldgen" !== xx.xh.type) throw new Error(`worldDistance= needs a worldgen scene (groundTruth): ${xx.name}'s world is ${xx.xh.type}`);
+         const [Ex, Hx] = Bx, [Kx, rx] = Sx, [vx, ox] = dx;
+         if (Ex < Kx || Ex > rx || Hx < vx || Hx > ox) throw new Error(`worldDistance=${Ex},${Hx} is outside the client's clamp (horizontal ${Kx}-${rx}, vertical ${vx}-${ox})`)
+       }
+       return "worldgen" !== xx.xh.type || null === Ex.worldSeed && null === Ex.worldCenter && null === Bx ? xx : {
+         ...xx,
+         xh: {
+           ...xx.xh,
+           seed: null !== (Hx = Ex.worldSeed) && void 0 !== Hx ? Hx : xx.xh.seed,
+           center: null !== (Kx = Ex.worldCenter) && void 0 !== Kx ? Kx : xx.xh.center,
+           horizontalDistance: null !== (rx = null === Bx || void 0 === Bx ? void 0 : Bx[0]) && void 0 !== rx ? rx : xx.xh.horizontalDistance,
+           verticalDistance: null !== (vx = null === Bx || void 0 === Bx ? void 0 : Bx[1]) && void 0 !== vx ? vx : xx.xh.verticalDistance
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L445-L446` → after: `L172-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L172-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/252.js#L172-L176) · [Before (L445-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/252.js#L445-L446)

```diff
-     function gr(rr, Wr) {
-       return Math.abs(Math.atan2(Math.sin(rr - Wr), Math.cos(rr - Wr)))
+     function ux(xx) {
+       if (null === xx) return null;
+       const Ex = Number(xx);
+       if (!Number.isInteger(Ex) || Ex <= 0) throw new Error(`Expected a positive integer, got "${xx}"`);
+       return Ex
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L450` → after: `L180-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L180-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/252.js#L180-L183) · [Before (L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/252.js#L450)

```diff
-       return Math.max(0, Math.min(1, rr))
+       if (null === xx) return null;
+       const Ex = xx.split(",").map(Number);
+       if (3 !== Ex.length || Ex.some((xx => !Number.isFinite(xx)))) throw new Error(`Expected x,y,z, got "${xx}"`);
+       return [Ex[0], Ex[1], Ex[2]]
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/252.js` (Changed code · before: `L453-L454` → after: `L186-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3afR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-e279ebbec4c202fb0f52c1da46f07b66a4e3d2a987251c8be125b2890121a3af) · [After (L186-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/252.js#L186-L194) · [Before (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/252.js#L453-L454)

```diff
-     function nr(rr, Wr) {
-       const or = rr.indexOf(Wr); - 1 !== or && rr.splice(or, 1)
+     function Rx(xx) {
+       if (null === xx) return null;
+       const Ex = xx.split(",").map(Number);
+       if (2 !== Ex.length || Ex.some((xx => !Number.isInteger(xx) || xx <= 0))) throw new Error(`Expected worldDistance=horizontal,vertical in whole chunks, got "${xx}"`);
+       return [Ex[0], Ex[1]]
+     }
+ 
+     function tx(xx) {
+       return null === xx || "" === xx ? null : "0" !== xx && "false" !== xx
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/253.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/253.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/253.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/253.js#L2)

```diff
- export const ids = [253];
+ export const ids = [253, 254];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/253.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/253.js#L4)

```diff
-   37416: (rr, Wr, or) => {
+   37246: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L6-L29` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/253.js#L6-L7) · [Before (L6-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/253.js#L6-L29)

```diff
-       MAX_BLOCK_ID: () => mr,
-       armourReductionOf: () => Mr,
-       clipSizeOf: () => vr,
-       creativeAltNames: () => ZW,
-       creativeCategoryOf: () => Pr,
-       creativeItemCategories: () => dr,
-       creativeItemCategoryIcons: () => Rr,
-       creativeItemIds: () => ir,
-       descriptionOf: () => tr,
-       displayNameOf: () => Gr,
-       dropsNothing: () => Hr,
-       enchantmentPerksOf: () => sr,
-       gunTypeOf: () => qr,
-       harvestsNullLevelOf: () => ur,
-       isDevOnlyItem: () => oW,
-       itemIsDisabled: () => xW,
- ... (8 more removed lines; see GitHub link above)
+       reportJsMainStall: () => ox,
+       resetJsMainStallReport: () => fx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L31-L51` → after: `L9-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L9-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/253.js#L9-L49) · [Before (L31-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/253.js#L31-L51)

```diff
-     const mr = 8646,
-       xr = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
-       Vr = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
-       Zr = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
-       dr = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
-       Rr = {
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
- ... (5 more removed lines; see GitHub link above)
+     var Kx = Hx(37249),
+       rx = Hx(2225),
+       vx = Hx(37257);
+     let Bx = !1;
+ 
+     function ox(xx, Ex, Hx, ox) {
+       Bx || (Bx = !0, (0, rx.reportClientError)("wasm_load", (0, vx.d)(xx, Ex, Hx, ox, (0, vx.e)()), "JS-mainStall", !0, Kx.CAPPED_COUNTS_VISIT_CAP))
+     }
+ 
+     function fx() {
+       Bx = !1
+     }
+   },
+   37257: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => ox,
+ ... (25 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L54-L58` → after: `L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/253.js#L52) · [Before (L54-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/253.js#L54-L58)

```diff
-       let Wr = null;
-       return or => {
-         var mr;
-         return Wr ??= (0, Xr.E)(rr, 10218), null !== (mr = Wr[or]) && void 0 !== mr ? mr : 0
-       }
+       (0, Kx.reportClientError)("wasm_load", xx.message, xx.code)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L61-L201` → after: `L56-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L56-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/253.js#L56-L59) · [Before (L61-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/253.js#L61-L201)

```diff
-     function Er(rr, Wr, or) {
-       const mr = Sr(rr);
-       let xr = null,
-         Vr = [];
-       return rr => {
-         const Zr = mr(rr);
-         if (0 !== Zr) return null === xr && (xr = Wr.split(Xr.v), Vr = new Array(xr.length)), Vr[Zr - 1] ??= or(xr[Zr - 1])
-       }
-     }
- 
-     function Br(rr) {
-       return rr
-     }
- 
-     function Nr(rr) {
-       return rr === Xr.g ? null : (0, Xr.H)(rr)
- ... (125 more removed lines; see GitHub link above)
+     function Bx(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, Kx.MAX_ERRORS_PER_VISIT, {
+         context: rx
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L205-L207` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/253.js#L63-L65) · [Before (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/253.js#L205-L207)

```diff
-       var xr;
-       const Vr = null !== (xr = br(rr)) && void 0 !== xr ? xr : 0;
-       return 0 !== (Vr & Xr.d.DisabledInPublicLobbies) && Wr || 0 !== (Vr & Xr.d.DisabledInProduction) && !0 || !or || !mr && 0 !== (Vr & Xr.d.DevOnly)
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, 1 / 0, {
+         context: rx
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/253.js` (Changed code · before: `L211-L225` → after: `L68-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379cR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-134638ad847eeae1f3e661b9e09da9fa175ad70d8e491944fab98b9cf04a379c) · [After (L68-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/253.js#L68-L71) · [Before (L211-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/253.js#L211-L225)

```diff
-     function ZW() {
-       if (null === VW) {
-         const rr = Zr.split(Xr.v),
-           Wr = new Map,
-           or = new Xr.y(Vr);
-         let mr = 0,
-           xr = 0;
-         for (; !or.done;) {
-           mr += (0, Xr.O)(or.next());
-           const Vr = or.next();
-           Wr.set(mr, Object.freeze(rr.slice(xr, xr + Vr))), xr += Vr
-         }
-         VW = Wr
-       }
-       return VW
+     function fx(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, vx, {
+         context: rx
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/254.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/254.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce)

#### 1. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L4-L8` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L10) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/254.js#L4-L8)

```diff
-   39577: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Qr,
-       h: () => Fr,
-       i: () => Cr
+   37249: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       CAPPED_COUNTS_VISIT_CAP: () => vx,
+       reportCappedWasmFailure: () => fx,
+       reportUncappedWasmFailure: () => ox,
+       reportWasmCrash: () => rx,
+       reportWasmFailure: () => Bx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L10-L30` → after: `L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/254.js#L12) · [Before (L10-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/254.js#L10-L30)

```diff
-     var mr = or(39570),
-       xr = or(5793),
-       Vr = or(39586),
-       Zr = or(5804);
-     const dr = new(or(39592).e)(new URL(or.p + or.u(44), or.b), {
-       name: "figurePictureWorker",
-       type: "module"
-     });
-     var Rr = or(1079),
-       gr = or(103);
-     const Xr = 3e4,
-       nr = 1e4;
-     let Sr = null,
-       Er = !1,
-       Br = 0;
-     const Nr = new Map;
- ... (5 more removed lines; see GitHub link above)
+     var Kx = Hx(2225);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L33-L38` → after: `L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/254.js#L15) · [Before (L33-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/254.js#L33-L38)

```diff
-       var Wr;
-       Er || console.warn(`[loading-character] pictures are taken on the page, as their worker ${rr}`), Er = !0, null === (Wr = Sr) || void 0 === Wr || Wr.then((rr => {
-         rr.terminate()
-       }), (() => {})), Sr = null;
-       for (const or of Nr.values()) or("failed");
-       Nr.clear()
+       (0, Kx.reportClientError)("wasm_load", xx.message, xx.code)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L41-L88` → after: `L19-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L19-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/254.js#L19-L22) · [Before (L41-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/254.js#L41-L88)

```diff
-     function pr() {
-       return Sr ??= (async () => {
-         const rr = await async function() {
-           return await dr.ready(), dr.start()
-         }(), Wr = new Promise(((Wr, or) => {
-           rr.onmessage = or => {
-             var mr;
-             let {
-               data: xr
-             } = or;
-             "started" !== xr.type ? "failed" !== xr.type ? (null === (mr = Nr.get(xr.id)) || void 0 === mr || mr(xr.url), Nr.delete(xr.id)) : Dr(`failed a picture (${xr.message})`) : Wr(rr)
-           }, rr.onerror = rr => {
-             rr.preventDefault();
-             const Wr = rr.message || "its script did not load or run";
-             Dr(`stopped (${Wr})`), or(new Error(Wr))
-           }
- ... (32 more removed lines; see GitHub link above)
+     function Bx(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, Kx.MAX_ERRORS_PER_VISIT, {
+         context: rx
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L92-L187` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/254.js#L26-L28) · [Before (L92-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/254.js#L92-L187)

```diff
-       return new Promise((Vr => {
-         let dr = !1;
-         const Xr = xr => {
-           (0, mr.b)((() => {
-             if (!Wr() || !rr.isConnected) return void Vr();
-             const mr = Qr(rr),
-               Sr = ar(mr);
-             if (null === Sr) return void Vr();
-             if ("pn" === or.wanted(Sr.height)) return or.pn(), void Vr();
-             const Kr = (0, Zr.o)(),
-               Fr = () => {
-                 xr > 1 && Wr() ? Xr(xr - 1) : Vr()
-               },
-               Ar = rr => {
-                 const Wr = performance.now();
-                 or.taken(rr, Sr.height, Kr), lr(Lr.keep, Wr)
- ... (80 more removed lines; see GitHub link above)
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, 1 / 0, {
+         context: rx
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/254.js` (Changed code · before: `L190-L594` → after: `L31-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ceR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-92a7d054a4aaa382382f9f6372f5776b00d243d42005f22e204e056dee9685ce) · [After (L31-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/254.js#L31-L34) · [Before (L190-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/254.js#L190-L594)

```diff
-     function ar(rr) {
-       let {
-         width: Wr,
-         height: or
-       } = rr;
-       if (Wr <= 0 || or <= 0) return null;
-       const mr = Math.min(1, Kr / or);
-       return {
-         width: Math.max(1, Math.round(Wr * mr)),
-         height: Math.max(1, Math.round(or * mr))
-       }
-     }
- 
-     function Cr(rr) {
-       const Wr = ar(rr);
-       if (null === Wr) return null;
- ... (389 more removed lines; see GitHub link above)
+     function fx(xx, Ex, Hx, rx) {
+       (0, Kx.reportClientError)(xx, Ex, Hx, !1, vx, {
+         context: rx
+       })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/255.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/255.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L4-L6)

```diff
-   40216: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => Vr
+   37328: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       coreDevTools: () => rx,
+       devTools: () => vx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L8-L78` → after: `L9-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L9-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L9-L22) · [Before (L8-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L8-L78)

```diff
-     var mr = or(68),
-       xr = or(5164);
- 
-     function Vr(rr, Wr, or) {
-       const Vr = (0, mr.useRef)(null),
-         {
-           width: Zr,
-           height: dr
-         } = (0, xr.d)(rr);
-       (0, mr.useEffect)((() => {
-         const or = Wr(rr.current);
-         return Vr.current = or, () => {
-           or.close(), Vr.current = null
-         }
-       }), [rr, Wr]), (0, mr.useEffect)((() => {
-         Zr <= 0 || dr <= 0 || Vr.current.resize(Zr, dr)
- ... (55 more removed lines; see GitHub link above)
+     var Kx = Hx(1520);
+     const rx = {
+       tools: Hx(37331).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L80-L233` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L24) · [Before (L80-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L80-L233)

```diff
-     }
-     const dr = Zr([0, 0, 0], [0, 0, 0], .07),
-       Rr = (0, xr.e)((0, mr.e)(dr), "mobIdle"),
-       gr = Zr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Xr = Zr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       nr = (0, xr.e)((0, mr.e)(gr), "gunReady"),
-       Sr = (0, xr.e)((0, mr.e)(Xr), "gunAimed")
-   },
-   37486: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Vr
-     });
-     const mr = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
- ... (138 more removed lines; see GitHub link above)
+     };
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L236` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L27) · [Before (L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L236)

```diff
-         this.host = null, this.makeDefault = null
+         this.host = rx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L239` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L30) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L239)

```diff
-         this.host = rr
+         this.host = null !== xx && void 0 !== xx ? xx : rx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L241-L242` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L32-L33) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L241-L242)

```diff
-       setDefaultHost(rr) {
-         this.makeDefault = rr
+       supports(xx) {
+         return this.host.tools.has(xx)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L244-L249` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L35-L36) · [Before (L244-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L244-L249)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       downloadScene(xx, Ex) {
+         return this.host.downloadScene(xx, Ex)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L251-L252` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L38-L39) · [Before (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L251-L252)

```diff
-       openMob(rr) {
-         return new dr(this.current().openMob(rr))
+       setAmbientLightIntensity(xx) {
+         return this.host.setAmbientLightIntensity(xx)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L254-L255` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L41-L42) · [Before (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L254-L255)

```diff
-       openPet(rr) {
-         return new dr(this.current().openPet(rr))
+       capturePhoto(xx, Ex, Hx) {
+         return this.host.capturePhoto(xx, Ex, Hx)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L257-L258` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L44-L45) · [Before (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L257-L258)

```diff
-       openMobLineup(rr) {
-         return new dr(this.current().openMobLineup(rr))
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/255.js` (Changed code · before: `L260-L365` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525dR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8ec520d0a2658163e930075cc7a099a1f0f46fb59cdcccabc00af3966c75525d) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/255.js#L47-L49) · [Before (L260-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/255.js#L260-L365)

```diff
-       client() {
-         return this.current().client
-       }
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
-       }
-       openCharacter(rr, Wr) {
-         return new Rr(this.current().openCharacter(rr, Wr))
-       }
-     }
-   },
-   37476: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => mr.c,
-       f: () => Zr,
-       j: () => mr.d
- ... (90 more removed lines; see GitHub link above)
+     };
+     (0, Kx.P)((() => {
+       vx.setHost(rx)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/256.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/256.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L2)

```diff
- export const ids = [256];
+ export const ids = [255, 256];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L4` → after: `L4-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L4-L10) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L4)

```diff
-   66482: (rr, Wr, or) => {
+   37331: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Kx
+     });
+     const Kx = new Set(["chunkBorders"])
+   },
+   37328: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L6` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L12-L13) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L6)

```diff
-       MobPreview: () => nr
+       coreDevTools: () => rx,
+       devTools: () => vx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L8-L112` → after: `L15-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L15-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L15-L28) · [Before (L8-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L8-L112)

```diff
-     var mr = or(68),
-       xr = or(1247),
-       Vr = or.n(xr),
-       Zr = or(40216),
-       dr = or(37476),
-       Rr = or(40189),
-       gr = or(1425);
- 
-     function Xr(rr) {
-       return dr.j.openMob(rr)
-     }
-     const nr = (0, mr.memo)((function(rr) {
-       let {
-         mobType: Wr,
-         variation: or = null,
-         animation: xr = Rr.h,
- ... (89 more removed lines; see GitHub link above)
+     var Kx = Hx(1520);
+     const rx = {
+       tools: Hx(37331).e,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
+       },
+       snapshotNextFrame: async () => {
+         throw new Error("No game is drawing yet")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L114-L251` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L30) · [Before (L114-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L114-L251)

```diff
-     }
-     const dr = Zr([0, 0, 0], [0, 0, 0], .07),
-       Rr = (0, xr.e)((0, mr.e)(dr), "mobIdle"),
-       gr = Zr([-.2 * Math.PI, -.15 * Math.PI, 0], [-.1 * Math.PI, .18 * Math.PI, 0], .02),
-       Xr = Zr([-.4 * Math.PI, -.15 * Math.PI, 0], [-.3 * Math.PI, .18 * Math.PI, 0], .02),
-       nr = (0, xr.e)((0, mr.e)(gr), "gunReady"),
-       Sr = (0, xr.e)((0, mr.e)(Xr), "gunAimed")
-   },
-   37486: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Vr
-     });
-     const mr = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
- ... (122 more removed lines; see GitHub link above)
+     };
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L254` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L33) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L254)

```diff
-         this.host = null, this.makeDefault = null
+         this.host = rx
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L257` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L36) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L257)

```diff
-         this.host = rr
+         this.host = null !== xx && void 0 !== xx ? xx : rx
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L259-L260` → after: `L38-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L38-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L38-L39) · [Before (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L259-L260)

```diff
-       setDefaultHost(rr) {
-         this.makeDefault = rr
+       supports(xx) {
+         return this.host.tools.has(xx)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L262-L267` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L41-L42) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L262-L267)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
-         }
-         return this.host
+       downloadScene(xx, Ex) {
+         return this.host.downloadScene(xx, Ex)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L269-L270` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L44-L45) · [Before (L269-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L269-L270)

```diff
-       openMob(rr) {
-         return new dr(this.current().openMob(rr))
+       setAmbientLightIntensity(xx) {
+         return this.host.setAmbientLightIntensity(xx)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L272-L273` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L47-L48) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L272-L273)

```diff
-       openPet(rr) {
-         return new dr(this.current().openPet(rr))
+       capturePhoto(xx, Ex, Hx) {
+         return this.host.capturePhoto(xx, Ex, Hx)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L275-L276` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L50-L51) · [Before (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L275-L276)

```diff
-       openMobLineup(rr) {
-         return new dr(this.current().openMobLineup(rr))
+       snapshotNextFrame() {
+         return this.host.snapshotNextFrame()
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/256.js` (Changed code · before: `L278-L327` → after: `L53-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8a4feb0e265da9259ef3f692bccd3a663e9359b41c6d8a48db87bb3f504fe6d1) · [After (L53-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/256.js#L53-L56) · [Before (L278-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/256.js#L278-L327)

```diff
-       client() {
-         return this.current().client
-       }
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
-       }
-       openCharacter(rr, Wr) {
-         return new Rr(this.current().openCharacter(rr, Wr))
-       }
-     }
-   },
-   37476: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => mr.c,
-       f: () => Zr,
-       j: () => mr.d
- ... (34 more removed lines; see GitHub link above)
+     };
+     (0, Kx.P)((() => {
+       vx.setHost(rx)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/257.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/257.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775)

#### 1. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L4)

```diff
-   53194: (rr, Wr, or) => {
+   40274: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L6)

```diff
-       CharacterPreview: () => zr
+       isMoreOptionsInFooter: () => Wx,
+       isOnboardingShort: () => ix,
+       showOnboardingPopup: () => zx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L8-L17` → after: `L10-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L10-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L10-L81) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L8-L17)

```diff
-     var mr = or(68),
-       xr = or(5164),
-       Vr = or(727),
-       Zr = or(4217),
-       dr = or(37486),
-       Rr = or(37476),
-       gr = or(5114),
-       Xr = or(4575),
-       nr = or(1452),
-       Sr = or(1425);
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(1391),
+       ox = Hx(1499),
+       fx = Hx(1662),
+       cx = Hx(2706),
+       Tx = Hx(1772),
+       px = Hx(1505),
+       hx = Hx(1124),
+       Px = Hx(6189),
+       Zx = Hx(1891),
+       jx = Hx(468),
+       Yx = Hx(1884),
+       Sx = Hx(3058),
+       dx = Hx(1331),
+ ... (56 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L21-L22` → after: `L89-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L89-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L89-L92) · [Before (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L21-L22)

```diff
-         framing: mr,
-         owner: xr
+         label: Ex,
+         colours: Hx,
+         picked: Kx,
+         onPick: rx
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L24-L33` → after: `L94-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L94-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L94-L485) · [Before (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L24-L33)

```diff
-       try {
-         (0, nr.logClientErrorFromEveryPage)(Wr, {
-           site: "characterPreview",
-           step: rr,
-           framing: mr,
-           owner: xr,
-           client: Rr.j.client()
-         })
-       } catch (Vr) {
-         console.warn("Failed to log the character preview's failure", Vr)
+       const {
+         t: ox
+       } = (0, Bx.J)();
+       return (0, Ax.jsxs)("div", {
+         className: "OnboardingColours",
+         children: [(0, Ax.jsx)("div", {
+           className: "OnboardingColoursLabel",
+           children: Ex
+         }), (0, Ax.jsx)("div", {
+           className: "OnboardingSwatches",
+           role: "radiogroup",
+           "aria-label": Ex,
+           children: Hx.map(((xx, Ex) => {
+             let {
+               rbg: Hx,
+               index: Bx
+ ... (376 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L36-L63` → after: `L488-L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L488-L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L488-L503) · [Before (L36-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L36-L63)

```diff
-     let Br = null;
-     const Nr = [],
-       Ur = .6 * Math.PI,
-       zr = (0, mr.memo)((0, mr.forwardRef)((function(rr, Wr) {
-         let {
-           onReady: or,
-           onDrawn: nr,
-           onSetupFailed: zr,
-           owner: Dr = "other",
-           framing: pr = "player",
-           forcedCosmetics: Kr,
-           BX: Lr,
-           emotePlaySeq: lr,
-           turntableFromYaw: Qr = null,
-           nametag: Fr
-         } = rr;
- ... (12 more removed lines; see GitHub link above)
+ 
+     function Wx(xx) {
+       return xx < 500
+     }
+ 
+     function ix(xx) {
+       return xx < 320
+     }
+ 
+     function zx() {
+       const xx = {
+           finished: !1,
+           signIn: !1
+         },
+         Ex = {
+           press: null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L65-L100` → after: `L505-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L505-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L505-L555) · [Before (L65-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L65-L100)

```diff
-         const wr = (0, mr.useRef)(null),
-           Or = (0, mr.useRef)({}),
-           kr = (0, mr.useRef)({}),
-           [hr, cr] = (0, mr.useState)(!1),
-           br = (0, mr.useRef)(or);
-         br.current = or;
-         const Gr = (0, mr.useRef)(nr);
-         Gr.current = nr;
-         const tr = (0, mr.useRef)(zr);
-         tr.current = zr;
-         const er = (0, mr.useRef)(null),
-           Ir = (0, mr.useRef)(!1),
-           vr = (0, mr.useRef)(Fr);
-         vr.current = Fr;
-         const Mr = (0, mr.useRef)(0),
-           Jr = (0, mr.useRef)(!1),
- ... (20 more removed lines; see GitHub link above)
+       return fx.NotificationProvider.showCustomPopup({
+         body: Hx => (0, Ax.jsx)(Nx, {
+           onFinish: Ex => {
+             xx.finished || ((0, Px.i)(), Ex && (0, Px.x)(), xx.finished = !0, xx.signIn = Ex, Hx())
+           },
+           doneRef: Ex
+         }),
+         middleScreenPopupClassName: "OnboardingPopup",
+         disableExitButton: !0,
+         ignoreBackgroundPress: !0,
+         aboveTouchKeyboard: !0,
+         dismiss: () => {
+           var xx;
+           null === (xx = Ex.press) || void 0 === xx || xx.call(Ex)
+         },
+         onClose: () => {
+ ... (35 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L102-L114` → after: `L557-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L557-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L557-L628) · [Before (L102-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L102-L114)

```diff
-           }), []);
-         return (0, mr.useImperativeHandle)(Wr, (() => {
-           const rr = (rr, Wr) => {
-             var or;
-             (Or.current[rr] = Wr, null !== Kr && void 0 !== Kr && Kr[rr]) || (null === (or = wr.current) || void 0 === or || or.setCosmetic(rr, Wr), Hr())
-           };
-           return {
-             updateCosmetic: rr,
-             setAllCosmetics(Wr) {
-               for (const mr of Vr.p) {
-                 var or;
-                 rr(mr, null !== (or = Wr[mr]) && void 0 !== or ? or : (0, Zr.b)(mr))
-               }
+           }), [xx, rx]);
+           const {
+             userContext: vx,
+             isUserContextUpdating: Bx
+           } = (0, Rx.c)(), [ox, fx] = (0, Kx.useState)(!Bx);
+           (0, Kx.useEffect)((() => {
+             Bx || fx(!0)
+           }), [Bx]);
+           const cx = xx && Ex && ox && !vx.isLoggedIn(),
+             Tx = (0, Kx.useRef)(!1);
+           return (0, Kx.useEffect)((() => {
+             cx && !Tx.current && (Tx.current = !0, (0, Px.v)())
+           }), [cx]), cx
+         }(),
+         tx = () => {
+           Yx(!0)
+ ... (56 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L116-L245` → after: `L630-L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L630-L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L630-L634) · [Before (L116-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L116-L245)

```diff
-             isReady() {
-               var rr, Wr;
-               return null !== (rr = null === (Wr = wr.current) || void 0 === Wr ? void 0 : Wr.isReady()) && void 0 !== rr && rr
-             },
-             resetCamera() {
-               var rr;
-               null === (rr = wr.current) || void 0 === rr || rr.resetCamera()
-             },
-             setOrbit(rr) {
-               var Wr;
-               null === (Wr = wr.current) || void 0 === Wr || Wr.setOrbit(rr)
-             },
-             turnCamera(rr) {
-               var Wr;
-               const or = dr.c[pr];
-               null === (Wr = wr.current) || void 0 === Wr || Wr.setOrbit({
- ... (114 more removed lines; see GitHub link above)
+             children: rx("homePage:onboardingDone")
+           })]
+         })]
+       })
+     }
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L247` → after: `L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L636) · [Before (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L247)

```diff
-   37486: (rr, Wr, or) => {
+   37602: (xx, Ex, Hx) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L276-L283` → after: `L640-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L640-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L640-L644) · [Before (L276-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L276-L283)

```diff
-     var mr = or(1856),
-       xr = or(37486);
- 
-     function Vr(rr) {
-       var Wr;
-       return {
-         ...xr.c.store,
-         yaw: xr.c.store.yaw + (null !== (Wr = mr.b[rr].previewYaw) && void 0 !== Wr ? Wr : 0)
+     var Kx = Hx(2437),
+       rx = Hx(1834);
+     const vx = new class {
+       constructor() {
+         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L285-L295` → after: `L646-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L646-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L646-L669) · [Before (L285-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L285-L295)

```diff
-     }
- 
-     function Zr(rr, Wr) {
-       rr instanceof Promise ? rr.then(Wr).catch((rr => {
-         console.error("Couldn't open the preview", rr)
-       })) : Wr(rr)
-     }
-     class dr {
-       constructor(rr) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Zr(rr, (rr => {
-           this.closed ? rr.close() : (this.opened = rr, null !== this.size && rr.resize(this.size.width, this.size.height), null !== this.view && rr.show(this.view))
+       save(xx, Ex) {
+         xx !== this.userContext && this.sendHeld(), this.userContext = xx;
+         for (const [Kx, rx] of Ex) this.pending.set(Kx, rx);
+         if (null !== this.timer) return;
+         const Hx = this.lastSentAt + 1100 - Date.now();
+         Hx <= 0 ? this.send(xx) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), Hx), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
+       }
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       }
+       send(xx) {
+         const Ex = Array.from(this.pending, (xx => {
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L298-L300` → after: `L672-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L672-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L672-L727) · [Before (L298-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L298-L300)

```diff
-       show(rr) {
-         var Wr;
-         this.view = rr, null === (Wr = this.opened) || void 0 === Wr || Wr.show(rr)
+     };
+ 
+     function Bx(xx, Ex) {
+       for (const [Hx, Kx] of Ex) xx.setPlayerCosmetics(Hx, Kx);
+       if (null === Kx.gameBridge.latest("connectedGame").websocketUrl) vx.save(xx, Ex);
+       else
+         for (const [Hx, rx] of Ex) Kx.gameBridge.send("updateMyCosmetic", {
+           nH: Hx,
+           wH: rx
+         })
+     }
+   },
+   37337: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => dx,
+       i: () => cx,
+ ... (40 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L302-L307` → after: `L729-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L729-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L729-L762) · [Before (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L302-L307)

```diff
-       resize(rr, Wr) {
-         var or;
-         this.size = {
-           width: rr,
-           height: Wr
-         }, null === (or = this.opened) || void 0 === or || or.resize(rr, Wr)
+     }
+     async function Zx(xx) {
+       const Ex = await px(xx, "/index/name/random", {});
+       return hx(Ex) ? Ex : "err" in Ex ? Px(Ex.err) : (xx.setPlayerName(Ex.name), {
+         outcome: "changed",
+         name: Ex.name
+       })
+     }
+     async function jx(xx, Ex) {
+       const Hx = await px(xx, "/index/name/update", {
+         name: Ex
+       });
+       return hx(Hx) ? Hx : "err" in Hx ? Px(Hx.err) : Hx.nameExists ? {
+         outcome: "taken"
+       } : (xx.setPlayerName(Ex), {
+         outcome: "changed",
+ ... (18 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/257.js` (Changed code · before: `L309-L311` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-934f5250d105f74271b6aaf4204251a07a0c7e37a291dc0a40e88eb0b8f4f775) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/257.js#L764-L765) · [Before (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/257.js#L309-L311)

```diff
-       close() {
-         var rr;
-         this.closed = !0, null === (rr = this.opened) || void 0 === rr || rr.close(), this.opened = null
+       return {
+         outcome: "taken"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/258.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/258.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44)

#### 1. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L4-L6` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L16) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L4-L6)

```diff
-   40083: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       GiftOpening: () => ZW
+   37380: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => EE,
+       d: () => tE,
+       h: () => lE,
+       l: () => IE,
+       m: () => UE,
+       n: () => dE,
+       o: () => aE,
+       q: () => RE,
+       s: () => bE,
+       v: () => yE,
+       w: () => AE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L8-L27` → after: `L18-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L18-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L18-L54) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L8-L27)

```diff
-     var mr = or(68),
-       xr = or(1247),
-       Vr = or.n(xr),
-       Zr = or(1329),
-       dr = or(20),
-       Rr = or(1776),
-       gr = or(37486),
-       Xr = or(6268),
-       nr = or(1733),
-       Sr = or(1644),
-       Er = or(3894),
-       Br = or(4475),
-       Nr = or(3880),
-       Ur = or(1267),
-       zr = or(5468),
-       Dr = or(1425);
- ... (4 more removed lines; see GitHub link above)
+     var Kx = Hx(911),
+       rx = Hx(25),
+       vx = Hx(113),
+       Bx = Hx(1987),
+       ox = Hx(6368),
+       fx = Hx(5400),
+       cx = Hx(5408),
+       Tx = Hx(5526),
+       px = Hx(5517),
+       hx = Hx(42);
+     const {
+       windows: Px,
+       target: Zx,
+       stepDown: jx,
+       stepUp: Yx,
+       noGain: Sx,
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L29-L36` → after: `L56-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L56-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L56-L61) · [Before (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L29-L36)

```diff
-     function Kr(rr) {
-       let {
-         wrap: Wr,
-         className: or,
-         rootRef: mr,
-         bodyRef: xr,
-         lidRef: Zr,
-         seamRef: dr
+     function bx(xx, Ex, Hx) {
+       const {
+         fast: Kx,
+         masked: rx,
+         longFrame: vx,
+         paced: Bx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L38-L93` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L63) · [Before (L38-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L38-L93)

```diff
-       const Rr = pr[Wr];
-       return (0, Dr.jsxs)("div", {
-         className: Vr()("GiftBox", `GiftBoxWrap_${Wr}`, or),
-         ref: mr,
-         children: [(0, Dr.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, Dr.jsxs)("div", {
-           className: "GiftBoxBody",
-           ref: xr,
-           children: [(0, Dr.jsxs)("div", {
-             className: "GiftBoxCube",
-             children: [(0, Dr.jsxs)("div", {
-               className: "GiftBoxFace GiftBoxFront",
-               children: [Rr && (0, Dr.jsx)("span", {
-                 className: "GiftBoxPrint",
-                 children: Rr
- ... (40 more removed lines; see GitHub link above)
+       return !vx && (Kx && !Bx || Ex) ? rx && !Hx ? "hold" : "rise" : rx ? xx.dropping ? "break" : "hold" : (vx ? Kx || Ex : Kx && !Hx) ? "hold" : "break"
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L95-L97` → after: `L65-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L65-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L65-L339) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L95-L97)

```diff
-     var Lr = or(6109),
-       lr = or(4636),
-       Qr = or(3746);
+     const Qx = Px.windowMs,
+       nx = Px.settleMs,
+       wx = Px.graceMs,
+       Dx = Px.minIntervals,
+       Fx = 1e3 * Dx / Qx,
+       Xx = Math.floor(1e4 / Qx),
+       qx = Sx.backoffMs,
+       gx = Sx.maxMs;
+     class Vx {
+       constructor(xx, Ex) {
+         let {
+           lowest: Hx,
+           startStep: Kx = 0,
+           noGain: rx = null,
+           storesNoGain: vx = !0,
+           upWait: Bx = null,
+ ... (259 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L99-L109` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L341-L342) · [Before (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L99-L109)

```diff
-     function Fr(rr, Wr) {
-       const [or] = Wr.cosmeticPacks;
-       return void 0 !== or ? (0, Qr.j)(or) : Wr.superDays > 0 ? rr("paymentHistory:superRankDays", {
-         count: Wr.superDays
-       }) : Wr.hyperDays > 0 ? rr("paymentHistory:hyperRankDays", {
-         count: Wr.hyperDays
-       }) : void 0 !== Wr.seasonPassLevel ? rr("paymentHistory:seasonPassLevel", {
-         level: Wr.seasonPassLevel
-       }) : rr("paymentHistory:premiumCurrency", {
-         count: Wr.premiumCurrency
-       })
+     function mx() {
+       return (0, fx.F)(rx.d.get("clientEscMenuOptions").pixelScale) * (0, fx.A)()
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L112-L120` → after: `L345-L351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L345-L351) · [Before (L112-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L112-L120)

```diff
-     function ar(rr) {
-       var Wr, or;
-       const {
-         t: mr
-       } = (0, Zr.v)(), xr = (0, lr.e)(null !== (Wr = rr.message) && void 0 !== Wr ? Wr : "");
-       return null === xr ? null : mr(xr.key, {
-         name: rr.recipientName,
-         tier: null !== (or = rr.tierLabel) && void 0 !== or ? or : ""
-       })
+     function Lx() {
+       const xx = mx(),
+         Ex = (0, fx.o)(xx);
+       return (0, px.d)() ? function(xx, Ex) {
+         const Hx = cE(xx, Ex) + 1;
+         return xx.slice(Hx < xx.length ? Hx : 0)
+       }(Ex, xx) : null === (0, px.i)() ? Ex : Ex.slice(cE(Ex, xx))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L123-L145` → after: `L355-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L355-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L355-L375) · [Before (L123-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L123-L145)

```diff
-     function Cr(rr) {
-       let {
-         gift: Wr,
-         shown: or
-       } = rr;
-       const {
-         t: mr
-       } = (0, Zr.v)(), xr = ar(Wr);
-       return (0, Dr.jsxs)("div", {
-         className: Vr()("GiftOpeningCard", {
-           GiftOpeningCardShown: or
-         }),
-         children: [(0, Dr.jsx)("div", {
-           className: "GiftOpeningItem SmallTextBold",
-           children: Fr(mr, Wr.items)
-         }), null !== xr && (0, Dr.jsx)("div", {
- ... (7 more removed lines; see GitHub link above)
+     function Wx() {
+       if (null === Ox) {
+         const xx = new URLSearchParams(window.location.search).get("stepProbe"),
+           {
+             keepShare: Ex,
+             weakKeepShare: Hx
+           } = cx.c.probe;
+         if (null === xx) Ox = {
+           share: (0, Tx.i)() ? Hx : 0,
+           byUrl: !1
+         };
+         else {
+           const Kx = Number(xx),
+             rx = 1 === Kx ? (0, lx.f)() ? Hx : Ex : Kx > .5 && Kx < 1 ? Kx : 0;
+           0 !== Kx && 0 === rx && console.warn(`?stepProbe=${xx} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Ox = {
+             share: rx,
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L148-L156` → after: `L378-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L378-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L378-L379) · [Before (L148-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L148-L156)

```diff
-     function Ar(rr) {
-       let {
-         gift: Wr
-       } = rr;
-       const or = ar(Wr);
-       return null === or ? null : (0, Dr.jsx)("div", {
-         className: "GiftOpeningIntroMessage SmallTextLight",
-         children: `"${or}"`
-       })
+     function ix() {
+       return Wx().share
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L159-L199` → after: `L382-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L382-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L382-L383) · [Before (L159-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L159-L199)

```diff
-     function fr(rr) {
-       let {
-         gift: Wr,
-         preview: or,
-         analyticsValue: mr,
-         onReplay: xr,
-         onClose: Vr
-       } = rr;
-       const {
-         t: gr
-       } = (0, Zr.v)(), {
-         gameState: Xr
-       } = (0, dr.s)(["gameState"]), Er = !or && Wr.items.cosmeticPacks.length > 0 && !(0, dr.h)(Xr);
-       return (0, Dr.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [or && (0, Dr.jsxs)(nr.e, {
- ... (25 more removed lines; see GitHub link above)
+     function zx() {
+       return Wx().byUrl ? Mx : kx
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L219-L220` → after: `L386-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L386-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L386-L388) · [Before (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L219-L220)

```diff
-     function cr(rr, Wr) {
-       return "sting" === rr ? Or[Wr] : kr[rr]
+     function Nx() {
+       const xx = hx.j.getItem(zx());
+       return "object" !== typeof xx || null === xx || "string" !== typeof xx.gpu ? null : xx
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L223-L228` → after: `L391-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L391-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L391-L395) · [Before (L223-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L223-L228)

```diff
-     function br(rr, Wr) {
-       let or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         wr.e.play(cr(rr, Wr), hr[rr]).rate(Math.pow(2, 2 * or / 12))
-       } catch (mr) {
-         console.warn("[gift-opening] a sound failed to play", mr)
+     function Cx(xx) {
+       return {
+         untilEpochMs: Date.now() + (xx.untilMs - performance.now()),
+         backoffMs: xx.backoffMs,
+         fps: xx.fps
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L231-L550` → after: `L398-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L398-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L398-L403) · [Before (L231-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L231-L550)

```diff
-     const Gr = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class tr {
-       constructor(rr, Wr) {
-         this.parts = rr, this.options = Wr, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(rr) {
-         this.phase = rr, this.options.onPhase(rr)
-       }
-       at(rr, Wr) {
-         this.timers.push(setTimeout(Wr, rr))
-       }
-       animate(rr, Wr, or) {
-         this.animations.push(rr.animate(Wr, {
-           fill: "forwards",
-           ...or
-         }))
- ... (304 more removed lines; see GitHub link above)
+ 
+     function sx(xx) {
+       return void 0 === xx || "number" !== typeof xx.fps ? null : {
+         untilMs: performance.now() + (xx.untilEpochMs - Date.now()),
+         backoffMs: xx.backoffMs,
+         fps: xx.fps
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L553-L596` → after: `L406-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L406-L411) · [Before (L553-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L553-L596)

```diff
-     var er = or(4638);
-     const Ir = {
-       2: 500,
-       3: 1200
-     };
-     const vr = {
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
- ... (28 more removed lines; see GitHub link above)
+     let xE = null;
+ 
+     function EE() {
+       if (null === xE) {
+         const xx = new URLSearchParams(window.location.search).get("msaa");
+         xE = rx.d.get("clientEscMenuOptions").antiAliasing && ("0" === xx || "1" !== xx && !(0, ox.e)("antiAliasing") && (0, lx.f)())
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L598` → after: `L413-L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L413-L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L413-L414) · [Before (L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L598)

```diff
-     };
+       return xE
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L601-L605` → after: `L417-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L417-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L417-L418) · [Before (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L601-L605)

```diff
-       const Wr = vr[rr];
-       return {
-         ...Wr,
-         burstAt: Wr.chargeMs + Wr.hitStopMs
-       }
+       const Ex = "number" === typeof xx ? Date.now() - xx : -1;
+       return Ex >= 0 && Ex < Jx
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L607-L611` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L420) · [Before (L607-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L607-L611)

```diff
-     const Jr = {
-       1: "#5ab8ff",
-       2: "#b673ff",
-       3: "#ffc83d"
-     };
+     let KE = null;
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L613-L619` → after: `L422-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L422-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L422-L445) · [Before (L613-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L613-L619)

```diff
-     function qr(rr, Wr, or) {
-       const mr = document.createElement("canvas"),
-         xr = Math.ceil(rr * Wr);
-       mr.width = xr, mr.height = xr;
-       const Vr = mr.getContext("2d");
-       return Vr && or(Vr, xr), {
-         image: mr
+     function rE() {
+       return KE ??= (0, vx.getDeviceDefaultPixelScale)(), vE(KE)
+     }
+ 
+     function vE(xx) {
+       const Ex = rx.d.get("clientEscMenuOptions");
+       return Ex.pixelSmoothing && !(0, ox.e)("pixelScale") && Ex.pixelScale === xx
+     }
+     let BE = null,
+       oE = 0;
+ 
+     function fE() {
+       if (null === BE || oE !== mx()) {
+         var xx;
+         oE = mx();
+         const Ex = Number(null !== (xx = new URLSearchParams(window.location.search).get(ex)) && void 0 !== xx ? xx : ""),
+ ... (8 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L624-L626` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L451) · [Before (L624-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L624-L626)

```diff
-       return qr(16, Wr, ((Wr, or) => {
-         Wr.fillStyle = rr, Wr.fillRect(.3 * or, 0, .4 * or, or)
-       }))
+       return (0, fx.w)(xx, (0, fx.y)(Ex))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L630-L632` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L455-L456) · [Before (L630-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L630-L632)

```diff
-       return qr(14, or, ((or, mr) => {
-         or.fillStyle = Wr, or.fillRect(0, 0, mr, mr), or.fillStyle = rr, or.fillRect(0, 0, mr, .35 * mr)
-       }))
+       const Kx = xx.length - 1;
+       return !(0, vx.isMobile)() || ix() > 0 && ((0, lx.f)() || (0, Tx.i)()) ? Kx : Math.min(Kx, Math.max(Hx, cE(xx, Ex) + cx.c.pixels.mobileRungsBelowStart))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L636-L645` → after: `L460-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L460-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L460-L465) · [Before (L636-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L636-L645)

```diff
-       return qr(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Wr, ((Wr, or) => {
-         const mr = or / 2;
-         Wr.fillStyle = rr, Wr.beginPath();
-         for (let rr = 0; rr < 10; rr++) {
-           const or = rr % 2 === 0 ? mr : .45 * mr,
-             xr = -Math.PI / 2 + rr * Math.PI / 5;
-           Wr.lineTo(mr + Math.cos(xr) * or, mr + Math.sin(xr) * or)
-         }
-         Wr.closePath(), Wr.fill()
-       }))
+       var Hx;
+       const Kx = Ex.indexOf(null !== (Hx = xx.failedUpN) && void 0 !== Hx ? Hx : -1);
+       return Kx >= 0 && HE(xx.failedUpAt) ? {
+         step: Kx,
+         untilMs: performance.now() + cx.c.stepUp.failWaitsMs[0]
+       } : null
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L648-L652` → after: `L472-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L472-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L472-L473) · [Before (L648-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L648-L652)

```diff
-     function Yr(rr, Wr) {
-       return qr(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Wr, ((Wr, or) => {
-         const mr = Wr.createRadialGradient(or / 2, or / 2, 0, or / 2, or / 2, or / 2);
-         mr.addColorStop(0, "rgba(255,255,255,1)"), mr.addColorStop(.25, rr), mr.addColorStop(1, "rgba(0,0,0,0)"), Wr.fillStyle = mr, Wr.fillRect(0, 0, or, or)
-       }))
+     function YE() {
+       for (const xx of jE) xx()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L699-L701` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L476-L477) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L699-L701)

```diff
-     function ir(rr) {
-       let [Wr, or] = rr;
-       return Wr + Math.random() * (or - Wr)
+     function SE() {
+       return PE ? null : (DE(), null === hE ? (null !== KE || null !== (0, vx.peekGpuVendor)() ? rE() : vE(1)) ? fE() : null : rE() ? hE.currentStep() : null)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L704-L705` → after: `L480-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L480-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L480-L485) · [Before (L704-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L704-L705)

```diff
-     function Pr(rr) {
-       return rr[Math.floor(Math.random() * rr.length)]
+     function dE() {
+       const xx = SE();
+       if (null === xx) return null;
+       const Ex = Lx(),
+         Hx = Ex[Math.min(xx, Ex.length - 1)];
+       return Hx === GE() ? null : Hx
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L707-L885` → after: `L487-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L487-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L487-L509) · [Before (L707-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L707-L885)

```diff
-     class jr {
-       constructor(rr, Wr) {
-         var or, mr, xr;
-         this.canvas = rr, this.options = Wr, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const Wr = Math.min(rr - this.lastAt, 50);
-           this.lastAt = rr, this.spawnLingering(Wr), this.step(Wr), this.draw();
-           const or = rr < this.embersUntil || rr < this.rainUntil;
-           this.frame = this.particles.length > 0 || or ? requestAnimationFrame(this.yn) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = rr.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Wr.phone ? 1.5 : 2), this.sprites = (or = Wr.wrap, mr = Jr[Wr.tier], xr = this.scale, {
-           burst: sr[or](xr),
-           spark: Yr(mr, xr),
-           rain: [Tr("#ffc83d", xr, 16), Hr("#ffc83d", xr), Hr("#fff1b8", xr)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (163 more removed lines; see GitHub link above)
+ 
+     function GE() {
+       return (0, fx.s)(rx.d.get("clientEscMenuOptions").pixelScale, (0, fx.A)())
+     }
+ 
+     function uE() {
+       if (!(0, px.d)()) return GE();
+       const xx = Lx();
+       return xx[cE(xx, mx())]
+     }
+ 
+     function aE() {
+       const xx = null === hE ? null : dE();
+       return null !== xx && xx !== uE()
+     }
+ 
+ ... (7 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L895-L911` → after: `L513-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L513-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L513-L518) · [Before (L895-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L895-L911)

```diff
-       let {
-         request: Wr
-       } = rr;
-       const {
-         t: or
-       } = (0, Zr.v)(), {
-         userContext: xr
-       } = (0, Ur.d)(), {
-         gift: pr,
-         preview: lr
-       } = Wr, {
-         isTouchScreen: Qr
-       } = (0, dr.s)(["isTouchScreen"]), Fr = function(rr) {
-         var Wr;
-         const or = er.k.find((Wr => Wr.id === rr));
-         return null !== (Wr = null === or || void 0 === or ? void 0 : or.id) && void 0 !== Wr ? Wr : "classic"
- ... (1 more removed lines; see GitHub link above)
+       return jE.add(xx), () => {
+         jE.delete(xx)
+       }
+     }
+ 
+     function bE(xx, Ex, Hx) {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L913-L965` → after: `L520-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L520-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L520-L529) · [Before (L913-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L913-L965)

```diff
-       const kr = `${Fr}:t${ar}`,
-         [hr] = (0, mr.useState)((() => function(rr, Wr) {
-           const [or] = rr.cosmeticPacks;
-           let mr = null;
-           if ((0, rW.e)(rr) ? mr = "rank" : void 0 === or && rr.premiumCurrency > 0 && (mr = "gems"), void 0 === or) return {
-             cosmetics: Wr,
-             badge: mr
-           };
-           const xr = (0, WW.h)(or),
-             Vr = void 0 === xr ? void 0 : oW.b[xr];
-           if (void 0 !== Vr) return {
-             cosmetics: Vr.cosmetics,
-             badge: mr
-           };
-           const Zr = {
-               ...Wr
- ... (37 more removed lines; see GitHub link above)
+       if (null !== hE || PE || (0, lx.l)()) return;
+       const vx = (0, Ix.d)(xx, Ex, Hx);
+       null !== vx && ((0, lx.o)(vx.vendor), "" !== vx.renderer && (0, Kx.y)(vx.vendor, vx.renderer)), ZE = `${xx}:${(null===vx||void 0===vx?void 0:vx.renderer)||(null===vx||void 0===vx?void 0:vx.vendor)||""}`, (null === (rx = Nx()) || void 0 === rx ? void 0 : rx.gpu) !== ZE && (h … [truncated]
+         gpu: ZE
+       }), BE = null), wE(), document.addEventListener("visibilitychange", (() => {
+         if (document.hidden) try {
+           var xx;
+           null === (xx = hE) || void 0 === xx || xx.hidden()
+         } catch (Ex) {
+           yE(), console.error("The quality steps stopped", Ex)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L967-L998` → after: `L531-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L531-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L531-L551) · [Before (L967-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L967-L998)

```diff
-       }), []), (0, mr.useEffect)((() => {
-         const rr = (0, xW.e)(),
-           or = ir.canvas.current,
-           mr = or && !rr ? new jr(or, {
-             wrap: Fr,
-             tier: ar,
-             phone: Qr
-           }) : null,
-           xr = () => {
-             null === mr || void 0 === mr || mr.resize()
-           };
-         window.addEventListener("resize", xr),
-           function(rr) {
-             for (const Wr of ["wobble", "pop", "sparkle", "sting"]) wr.e.preload(cr(Wr, rr))
-           }(ar), Gr("arrive");
-         const Vr = new tr({
- ... (16 more removed lines; see GitHub link above)
+       }))
+     }
+     let QE = 0,
+       nE = !0;
+ 
+     function wE() {
+       var xx;
+       const Ex = null !== (xx = Nx()) && void 0 !== xx ? xx : {
+           gpu: ZE
+         },
+         Hx = Lx();
+       QE = mx();
+       const Kx = fE();
+       nE = Hx[0] === (0, fx.o)(QE)[0] && null === (0, px.i)(), hE = new Vx({
+           changed: YE,
+           Ap: () => {
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1000-L1009` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L553) · [Before (L1000-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1000-L1009)

```diff
-             lr || ((0, Rr.reportAnalyticsClick)({
-               id: "gift.open_anim",
-               value: kr
-             }), null === (rr = Wr.onOpened) || void 0 === rr || rr.call(Wr))
-           }
-         });
-         return yr.current = Vr, Vr.arrive(), () => {
-           window.removeEventListener("resize", xr), Vr.dispose(), mr && (! function(rr) {
-             if (rr.frameMs.length < 10) return;
-             const Wr = [...rr.frameMs].sort(((rr, Wr) => rr - Wr)),
+             const Hx = Lx()[xx],
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1011-L1013` → after: `L555-L557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L555-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L555-L557) · [Before (L1011-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1011-L1013)

```diff
-                 frames: Wr.length,
-                 medianFps: Math.round(1e3 / Math.max(Wr[Math.floor(Wr.length / 2)], 1)),
-                 p95FrameMs: Math.round(Wr[Math.floor(.95 * Wr.length)])
+                 heldN: Hx,
+                 heldAt: Date.now(),
+                 heldTarget: mx()
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1015-L1126` → after: `L559-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L559-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L559-L586) · [Before (L1015-L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1015-L1126)

```diff
-             window.giftOpeningFrames = or, console.info("[gift-opening] frames", or)
-           }(mr), mr.stop())
-         }
-       }), [vr]);
-       const Pr = () => {
-           (0, Lr.c)(Wr)
-         },
-         ZW = () => {
-           var rr;
-           lr || (0, Rr.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${kr}:${br}`
-           }), null === (rr = yr.current) || void 0 === rr || rr.skip()
-         },
-         dW = Hr || Tr,
-         RW = "arrive" === br || "wait" === br || "charge" === br,
- ... (96 more removed lines; see GitHub link above)
+             (null === (Ex = Nx()) || void 0 === Ex ? void 0 : Ex.failedUpN) === Hx && (Kx.failedUpN = void 0), FE(Kx)
+           },
+           upFailed: xx => {
+             FE({
+               failedUpN: Lx()[xx],
+               failedUpAt: Date.now()
+             })
+           },
+           noGain: xx => {
+             FE({
+               noGain: null === xx ? void 0 : Cx(xx)
+             })
+           }
+         }, {
+           lowest: TE(Hx, QE, Kx),
+           startStep: Kx,
+ ... (12 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1128-L1141` → after: `L588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L588) · [Before (L1128-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1128-L1141)

```diff
-               ("wait" !== br || dW) && (null === (rr = yr.current) || void 0 === rr || rr.tap())
-             }
-           }), gW && (0, Dr.jsxs)(nr.g, {
-             className: "GiftOpeningSkip",
-             onClick: ZW,
-             children: [or("giftOpening:skip"), " ", (0, Dr.jsx)(Sr.e, {
-               name: "arrow-right"
-             })]
-           }), "done" === br && (0, Dr.jsx)(fr, {
-             gift: pr,
-             preview: lr,
-             analyticsValue: kr,
-             onReplay: () => {
-               qr(vr + 1)
+               return null !== (xx = dE()) && void 0 !== xx ? xx : GE()
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1143-L1146` → after: `L590-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L590-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L590-L607) · [Before (L1143-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1143-L1146)

```diff
-             onClose: Pr
-           })]
-         })
-       })
+             get scale() {
+               var xx;
+               return (0, fx.o)(mx())[0] / (null !== (xx = dE()) && void 0 !== xx ? xx : GE())
+             },
+             get msaaOff() {
+               return EE()
+             },
+             get probeShare() {
+               return ix()
+             },
+             log: xx.log,
+             windows: xx.windows
+           };
+           Object.defineProperty(window, "__qualitySteps", {
+             value: Ex,
+             configurable: !0
+ ... (2 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1148-L1159` → after: `L609-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L609-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L609-L616) · [Before (L1148-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1148-L1159)

```diff
-   },
-   37486: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Vr
-     });
-     const mr = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       xr = {
+ 
+     function DE() {
+       null !== hE && mx() !== QE && (BE = null, wE())
+     }
+ 
+     function FE(xx) {
+       hx.j.setItem(zx(), {
+         ...Nx(),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1161-L1169` → after: `L618-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L618-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L618-L643) · [Before (L1161-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1161-L1169)

```diff
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
-       Vr = {
-         player: mr,
-         store: xr,
-         showcase: {
-           ...xr,
-           target: [0, 1.9, 0]
+         gpu: ZE
+       })
+     }
+     let XE = 0,
+       qE = 0,
+       gE = 0,
+       VE = !1;
+ 
+     function IE() {
+       XE++
+     }
+ 
+     function lE(xx, Ex, Hx) {
+       let Kx = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       DE(), null !== hE && (xx - gE >= 1e3 && (VE = XE - qE > cx.c.sceneChange.meshesPerSecond, qE = XE, gE = xx), Ux.c.isHeld() || yx.e.isHeld() ? hE.paused(xx) : hE.frame(xx, Ex, Hx && !document.hidden && rE(), VE || Kx > 0 || (0, Bx.r)()))
+     }
+ ... (10 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1172-L1177` → after: `L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L646) · [Before (L1172-L1177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1172-L1177)

```diff
-   },
-   40112: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => xr
-     });
-     var mr = or(3030);
+     }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1179-L1180` → after: `L648-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L648-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L648-L650) · [Before (L1179-L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1179-L1180)

```diff
-     function xr(rr) {
-       return rr === (0, mr.f)().WH ? (0, mr.f)().ZH : rr
+     function UE() {
+       var xx;
+       null === (xx = hE) || void 0 === xx || xx.resized(performance.now())
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1183` → after: `L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L653) · [Before (L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1183)

```diff
-   40089: (rr, Wr, or) => {
+   37388: (xx, Ex, Hx) => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1185` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L655) · [Before (L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1185)

```diff
-       e: () => Cr
+       d: () => vx
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1187-L1413` → after: `L657-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L657-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L657-L677) · [Before (L1187-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1187-L1413)

```diff
-     var mr = or(40094),
-       xr = or(860),
-       Vr = or(7071),
-       Zr = or(40100),
-       dr = or(40105),
-       Rr = or(40157),
-       gr = or(40112),
-       Xr = or(440),
-       nr = or.n(Xr),
-       Sr = or(3030),
-       Er = or(40151),
-       Br = or(25),
-       Nr = or(20),
-       Ur = or(40118),
-       zr = or(40123),
-       Dr = or(40129),
- ... (211 more removed lines; see GitHub link above)
+     var Kx = Hx(113),
+       rx = Hx(792);
+ 
+     function vx(xx, Ex, Hx) {
+       if ("webgpu" === xx) return Hx ? ((0, Kx.seedGpuVendor)(Hx), {
+         vendor: Hx,
+         renderer: ""
+       }) : null;
+       try {
+         const Hx = function(xx, Ex) {
+           if ("transferControlToOffscreen" in Ex) return "webgl" === xx ? Ex.getContext("webgl2") : Ex.getContext("webgl");
+           return Ex.getContext("webgl2")
+         }(xx, Ex);
+         "webgl" === xx && Hx && (0, rx.x)(Hx);
+         const vx = null === Hx || void 0 === Hx ? void 0 : Hx.getExtension("WEBGL_debug_renderer_info");
+         if (Hx && vx) {
+ ... (5 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/258.js` (Changed code · before: `L1425-L1438` → after: `L680-L682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-622165a49df515081ad456b3702491925cb2b1abc7d8e8402ef732fc4163cb44) · [After (L680-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/258.js#L680-L682) · [Before (L1425-L1438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/258.js#L1425-L1438)

```diff
-         return xr
-       }
-       makeSound(rr, Wr) {
-         (0, pr.e)(Wr);
-         const or = new ar(Wr);
-         return or.setGlobalVolume(Nr.d.get("soundVolume")), rr[Wr] = or, or
-       }
-       freeSoundsAfterGame() {
-         (0, Kr.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const rr of [this.stereoSounds, this.spatialSounds])
-           for (const [Wr, or] of Object.entries(rr)) !zr.c.has((0, mr.l)(Wr)) && or.loaded() && (or.unloadOnceIdle(), delete rr[Wr])
-       }
+         Hx && (0, rx.D)(String(Hx.getParameter(Hx.VENDOR)), String(Hx.getParameter(Hx.RENDERER)))
+       } catch {}
+       return null
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/259.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/259.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L4-L6)

```diff
-   40074: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       default: () => oW
+   37471: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => vx
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L8-L59` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L8-L9) · [Before (L8-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L8-L59)

```diff
-     var mr = or(68);
-     const xr = "newPlayerDeal",
-       Vr = 36e5,
-       Zr = [4, 12, 20, 20, 30];
-     const dr = 12 * Vr;
- 
-     function Rr(rr) {
-       return rr - dr
-     }
- 
-     function gr(rr, Wr, or) {
-       const mr = Rr(or);
-       return Wr >= mr && Wr < or && (null === rr.lastShownAt || rr.lastShownAt < mr)
-     }
- 
-     function Xr(rr, Wr) {
- ... (36 more removed lines; see GitHub link above)
+     var Kx = Hx(6418),
+       rx = Hx(6404);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L63-L65` → after: `L13-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L13-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L13-L18) · [Before (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L63-L65)

```diff
-         shownView: Wr,
-         close: or,
-         shownAt: xr
+         children: Ex,
+         showing: Hx,
+         globallyUniqueKey: vx,
+         alwaysMountChildren: Bx = !1,
+         doGameplayStartStopOnShow: ox = !0,
+         keepsMovement: fx = !1
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L67-L86` → after: `L20-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L20-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L20-L184) · [Before (L67-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L67-L86)

```diff
-       const {
-         t: Vr
-       } = (0, kr.v)(), Zr = (0, wr.M)(), {
-         purchaseUnderWay: dr,
-         notice: Rr,
-         needsLogin: gr,
-         buyPack: Xr
-       } = (0, tr.e)("popup", (() => {
-         or(!1)
-       })), nr = null === Zr;
-       (0, mr.useEffect)((() => {
-         nr && or(!1)
-       }), [nr, or]);
-       const Sr = null !== Zr && void 0 !== Zr ? Zr : Wr;
-       (0, mr.useLayoutEffect)((() => {
-         xr.current = performance.now()
- ... (4 more removed lines; see GitHub link above)
+       return (0, rx.b)(!0, Hx, vx, fx), (0, Kx.e)(ox, Hx), Hx || Bx ? Ex : null
+     }
+   },
+   37679: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       B: () => bx,
+       c: () => dx,
+       f: () => Sx,
+       g: () => jx,
+       h: () => Yx,
+       j: () => fx,
+       m: () => cx,
+       o: () => Tx,
+       q: () => px,
+       t: () => Gx,
+       u: () => ux,
+ ... (149 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L88` → after: `L186-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L186-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L186-L187) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L88)

```diff
-         className: "NewPlayerDealPopup",
+         className: "DamageFeedback",
+         ref: Ex.bindElement,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L90-L91` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L189-L192) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L90-L91)

```diff
-           className: "NewPlayerDealPopupTitle",
-           children: Vr("newPlayerDeal:title")
+           className: "DamageFeedbackLow",
+           children: (0, rx.jsx)("div", {
+             className: "DamageFeedbackShade"
+           })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L93-L125` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L194) · [Before (L93-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L93-L125)

```diff
-           className: "NewPlayerDealPopupSub",
-           children: Vr("newPlayerDeal:samePrice")
-         }), (0, er.jsx)(br.e, {
-           className: "NewPlayerDealClockBig",
-           endsAt: Sr.endsAt,
-           children: (0, er.jsx)("span", {
-             className: "NewPlayerDealClockLimit",
-             children: Vr("newPlayerDeal:limit")
-           })
-         }), (0, er.jsx)(br.f, {
-           view: Sr,
-           needsLogin: gr,
-           busy: dr,
-           highlight: null,
-           lit: !0,
-           limitBelow: !1,
- ... (17 more removed lines; see GitHub link above)
+           className: "DamageFeedbackArcs"
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L128-L393` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L197) · [Before (L128-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L128-L393)

```diff
-     }
- 
-     function vr(rr) {
-       let {
-         arm: Wr,
-         children: or
-       } = rr;
-       return (0, mr.useEffect)((() => {
-         (0, wr.D)(!0)
-       }), []), (0, wr.N)(Wr, "popup"), or
-     }
- 
-     function Mr(rr) {
-       let Wr = null;
-       const or = {
-         current: 1 / 0
- ... (250 more removed lines; see GitHub link above)
+     }))
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L395` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L199) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L395)

```diff
-   37495: (rr, Wr, or) => {
+   64495: (xx, Ex, Hx) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L541-L559` → after: `L203-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L203-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L203-L443) · [Before (L541-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L541-L559)

```diff
-     or(37502);
-     var mr = or(4355),
-       xr = or(1776),
-       Vr = or(4341),
-       Zr = or(4398),
-       dr = or(4427),
-       Rr = or(4369),
-       gr = or(1329),
-       Xr = or(1604),
-       nr = or(1267),
-       Sr = or(1733),
-       Er = or(1644),
-       Br = or(3894),
-       Nr = or(4276),
-       Ur = or(4236),
-       zr = or(4241),
- ... (3 more removed lines; see GitHub link above)
+     var Kx = Hx(4042),
+       rx = Hx(30);
+     const vx = "DamageFeedbackArcsShown",
+       Bx = .45,
+       ox = .2;
+     class fx {
+       constructor(xx, Ex) {
+         let {
+           arcs: Hx = !0,
+           edgeGlow: Kx = !0,
+           lowHealthShade: vx = !0,
+           enabled: Bx = !0
+         } = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
+         this.api = xx, this.localPlayerId = Ex, this.root = null, this.lowLayer = null, this.arcLayer = null, this.arcs = [], this.flashes = [], this.lastHealthPool = null, this.lastDrop = {
+           frac: 0,
+           at: -1 / 0
+ ... (225 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L562-L565` → after: `L446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L446) · [Before (L562-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L562-L565)

```diff
-       null !== rr && (0, Ur.n)(rr) || ((0, xr.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${Wr.pack.packageId}`
-       }), null !== rr && (0, Ur.s)(rr), lr(Wr.pack.gems))
+       return Math.abs(Math.atan2(Math.sin(xx - Ex), Math.cos(xx - Ex)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/259.js` (Changed code · before: `L569-L659` → after: `L450-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacdR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-4d0a0c02dce64cd67e0ec22fa13c7526aff4f4b114496d607e494799ffd4cacd) · [After (L450-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/259.js#L450-L456) · [Before (L569-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/259.js#L569-L659)

```diff
-       Xr.NotificationProvider.showCustomPopup({
-         body: Wr => (0, pr.jsx)(Qr, {
-           gems: rr,
-           close: Wr
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
-     }
- 
-     function Qr(rr) {
-       let {
-         gems: Wr,
-         close: or
-       } = rr;
-       const {
- ... (75 more removed lines; see GitHub link above)
+       return Math.max(0, Math.min(1, xx))
+     }
+ 
+     function px(xx, Ex) {
+       const Hx = xx.indexOf(Ex); - 1 !== Hx && xx.splice(Hx, 1)
+     }
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/260.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/260.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc)

#### 1. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L4-L6` → after: `L4-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L4-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L29) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/260.js#L4-L6)

```diff
-   37512: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => mr
+   37493: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       MAX_BLOCK_ID: () => Kx,
+       armourReductionOf: () => Mx,
+       clipSizeOf: () => kx,
+       creativeAltNames: () => BE,
+       creativeCategoryOf: () => Cx,
+       creativeItemCategories: () => ox,
+       creativeItemCategoryIcons: () => fx,
+       creativeItemIds: () => Nx,
+       descriptionOf: () => lx,
+       displayNameOf: () => Ix,
+       dropsNothing: () => mx,
+       enchantmentPerksOf: () => ix,
+       gunTypeOf: () => ex,
+       harvestsNullLevelOf: () => Lx,
+ ... (10 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/260.js` (Changed code · before: `L8` → after: `L31-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dcR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f1511e856dc3a0e5fa993d43f7da13e173583cd836f204972c8c591a25bf0dc) · [After (L31-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/260.js#L31-L226) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/260.js#L8)

```diff
-     const mr = 10
+     const Kx = 8646,
+       rx = "''WL&M3GT%cM)MK$YE1aM2'I+F+O_*c^*=%'%%%%%%%K>F>%%)K=H=%%[*W5_5['[R$ZW$S%[X&NH&L5C$W$5,KS&%]]&I%^Z&NM&b7TK$Y6G,Y>%M%M7P6$WD%Vc$LZ$OY$%+Q[&;S$/G$N&W%F$W%F$S$N&G'.F$c%`'1+%)41(1(+49$(2=b$/`N,RN,K/CO-%%%HK1Q0EC$O(''P`&O$%-%%^R2-*)&%;NV/ZT%IT%3XM$%%%%%_U$%b73.%%`-T-%%%%%%L … [truncated]
+       vx = "S-$SW$$R&$CM2$)$'$)$4$)$X*$I6$-$%$%$RI1$GJ1$%%%$]5$b7$cM4$%$%$%$%$%$%$%$%$%$)$N+$EG&$ZT%$IT%$3$XM$$%$%$%$%$%$Z1$Y[$$`D1$'$'$'$-&+&%&)&4&1&(&1*(*+&4&9&$&(&2&=&E$&'&%&%&%&1%_%$D]3$%$D.$$$Uc&$S$$S$$S$$S$$S$$S$$S$&S$&S$$S$$S$$S$$S$$S$$S$$S$$^1$S$$]I($%$M/$+$N-$%$Z$$%$I6$3 … [truncated]
+       Bx = "Crafting Table|Cauldron|Sign|Iron Nugget|Gold Nugget|Diamond Nugget|Moonstone Nugget|Iron Ingot|Gold Ingot|Draugr Knight Sword|Cooked Potato|Cooked Beef|Raw Lamb|Cooked Lamb|Gold Watermelon Stag Antlers|Bear Fur|Cave Golem Eye|Frost Golem Eye|Draugr Knight Heart|Fur B … [truncated]
+       ox = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"],
+       fx = {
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
+ ... (180 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/261.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/261.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa)

#### 1. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/261.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/261.js#L2)

```diff
- export const ids = [260, 261];
+ export const ids = [261];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/261.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/261.js#L4)

```diff
-   40007: (rr, Wr, or) => {
+   39781: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L8` → after: `L441-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L441-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/261.js#L441-L447) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/261.js#L8)

```diff
-       h: () => Nr
+       h: () => Yx,
+       l: () => Zx,
+       p: () => Px,
+       s: () => ux,
+       t: () => Sx,
+       w: () => dx,
+       y: () => jx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L10-L126` → after: `L449-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L449-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/261.js#L449-L523) · [Before (L10-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/261.js#L10-L126)

```diff
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(4122),
-       Zr = or(40019),
-       dr = or(40032),
-       Rr = or(1329),
-       gr = or(40013),
-       Xr = or(40026),
-       nr = or(1425);
- 
-     function Sr(rr) {
-       let {
-         achievementKey: Wr,
-         unlockedAt: or
-       } = rr;
-       const {
- ... (101 more removed lines; see GitHub link above)
+     var Kx = Hx(6579);
+     const rx = 30,
+       vx = 4;
+     let Bx = 0,
+       ox = [],
+       fx = !1,
+       cx = !1,
+       Tx = Number.NEGATIVE_INFINITY,
+       px = [];
+ 
+     function hx() {
+       0 === Bx && (fx = !1, cx = !1), Bx++;
+       let xx = !1;
+       return () => {
+         xx || (xx = !0, Bx--)
+       }
+ ... (59 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L128-L173` → after: `L525-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L525-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/261.js#L525-L567) · [Before (L128-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/261.js#L128-L173)

```diff
-       })
-     }
-   },
-   39997: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       ProfileCardAchievements: () => Sr,
-       default: () => nr
-     });
-     or(39999);
-     var mr = or(40043),
-       xr = or(1329),
-       Vr = or(1644),
-       Zr = or(40007),
-       dr = or(40026),
-       Rr = or(40036),
-       gr = or(40040),
- ... (30 more removed lines; see GitHub link above)
+       },
+       stallMs: 2e4
+     };
+     class rx {
+       constructor(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Kx;
+         this.url = xx, this.options = Ex, this.timing = Hx, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = xx
+       }
+       ready() {
+         if (null === this.fetched) {
+           const xx = new AbortController;
+           this.fetchAbort = xx, this.fetched = this.fetchWithRetries(xx.signal).then((Ex => (this.fetchAbort === xx && (this.fetchAbort = null), Ex)))
+         }
+         return this.fetched
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/261.js` (Changed code · before: `L175-L245` → after: `L569-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02faR569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-07e61f4f83880e1a6383d59689113037d7747d681a402966a9dd763c00ee02fa) · [After (L569-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/261.js#L569-L596) · [Before (L175-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/261.js#L175-L245)

```diff
-           children: [(0, Xr.jsx)(Vr.e, {
-             name: "trophy"
-           }), Rr("achievements:accountLevel", {
-             level: nr.level.toLocaleString(gr.code)
-           })]
-         }), (0, Xr.jsx)(Zr.b, {
-           showcase: or.achShowcase,
-           compact: !0
-         })]
-       })
-     }
-   },
-   40040: (rr, Wr, or) => {
-     or.d(Wr, {
-       e: () => Sr,
-       g: () => Rr,
- ... (55 more removed lines; see GitHub link above)
+           vx = () => {
+             Hx.abort()
+           };
+         Ex.addEventListener("abort", vx, {
+           once: !0
+         }), rx();
+         try {
+           var Bx;
+           const Ex = await fetch(xx, {
+             signal: Hx.signal
+           });
+           if (!Ex.ok) return !1;
+           const Kx = null === (Bx = Ex.body) || void 0 === Bx ? void 0 : Bx.getReader();
+           if (!Kx) return !1;
+           for (;;) {
+             const {
+ ... (12 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/262.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/262.js` (54 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L2)

```diff
- export const ids = [260, 262];
+ export const ids = [262];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L4)

```diff
-   42405: (rr, Wr, or) => {
+   40418: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L6-L7)

```diff
-       c: () => Er,
-       d: () => nr
+       c: () => vx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L9-L84` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L8-L9) · [Before (L9-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L9-L84)

```diff
-     or(42408);
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(1329),
-       Zr = or(40013),
-       dr = or(42388),
-       Rr = or(40026),
-       gr = or(42417),
-       Xr = or(1425);
- 
-     function nr() {
-       const {
-         t: rr
-       } = (0, Vr.v)();
-       return (0, Xr.jsx)("span", {
-         className: "AchievementUnverifiedBadge",
- ... (60 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(5231);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L86-L123` → after: `L11-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L11-L26) · [Before (L86-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L86-L123)

```diff
-     function Br(rr) {
-       let {
-         view: Wr
-       } = rr;
-       const {
-         t: or,
-         selectedLanguage: mr
-       } = (0, Vr.v)(), gr = null === Wr.unlockedAt;
-       return (0, Xr.jsxs)("div", {
-         className: xr()("AchievementRow", {
-           Locked: gr
-         }),
-         children: [(0, Xr.jsx)(Zr.c, {
-           className: "AchievementRowIcon",
-           scope: Wr.scope,
-           id: Wr.id,
- ... (22 more removed lines; see GitHub link above)
+     function vx(xx, Ex, Hx) {
+       const vx = (0, Kx.useRef)(null),
+         {
+           width: Bx,
+           height: ox
+         } = (0, rx.d)(xx);
+       (0, Kx.useEffect)((() => {
+         const Hx = Ex(xx.current);
+         return vx.current = Hx, () => {
+           Hx.close(), vx.current = null
+         }
+       }), [xx, Ex]), (0, Kx.useEffect)((() => {
+         Bx <= 0 || ox <= 0 || vx.current.resize(Bx, ox)
+       }), [Bx, ox]), (0, Kx.useEffect)((() => {
+         vx.current.show(Hx)
+       }), [Hx])
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L126` → after: `L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L29) · [Before (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L126)

```diff
-   42374: (rr, Wr, or) => {
+   40395: (xx, Ex, Hx) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L129` → after: `L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR33) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L33) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L129)

```diff
-       d: () => dr
+       g: () => fx
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L131-L134` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L35-L36) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L131-L134)

```diff
-     var mr = or(4129),
-       xr = or(1329),
-       Vr = or(40026),
-       Zr = or(1425);
+     var Kx = Hx(40402),
+       rx = Hx(40397);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L136-L137` → after: `L38-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L38-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L38-L46) · [Before (L136-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L136-L137)

```diff
-     function dr(rr) {
-       return `AchievementDifficulty-${rr}`
+     function vx(xx, Ex) {
+       let [Hx, Kx, rx] = xx;
+       return [0, .5, 1].map((xx => ({
+         timeFraction: xx,
+         rotation: {
+           kr: "catmull-rom-spline",
+           point: [Hx, Kx, rx + (.5 === xx ? Ex : 0)]
+         }
+       })))
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L140-L160` → after: `L49-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L49-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L49-L79) · [Before (L140-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L140-L160)

```diff
-     function Rr(rr) {
-       let {
-         difficulty: Wr,
-         labelShown: or = !0
-       } = rr;
-       const {
-         t: Rr
-       } = (0, xr.v)(), gr = mr.e.indexOf(Wr) + 1;
-       return (0, Zr.jsxs)("span", {
-         className: `AchievementDifficultyPips ${dr(Wr)}`,
-         children: [(0, Zr.jsx)("span", {
-           className: "AchievementDifficultyPipRow",
-           "aria-hidden": !0,
-           children: mr.e.map(((rr, Wr) => (0, Zr.jsx)("span", {
-             className: Wr < gr ? "AchievementDifficultyPip Filled" : "AchievementDifficultyPip"
-           }, rr)))
- ... (5 more removed lines; see GitHub link above)
+     function Bx(xx, Ex, Hx) {
+       return {
+         Vr: 3200,
+         loop: !0,
+         lr: {
+           Root: {
+             timeline: [0, .5, 1].map((xx => ({
+               timeFraction: xx,
+               position: {
+                 kr: "catmull-rom-spline",
+                 point: [0, .5 === xx ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((xx => ({
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L163` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L88) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L163)

```diff
-   40013: (rr, Wr, or) => {
+   37567: (xx, Ex, Hx) => {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L167-L197` → after: `L92-L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L92-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L92-L108) · [Before (L167-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L167-L197)

```diff
-     var mr = or(68),
-       xr = or(1247),
-       Vr = or.n(xr),
-       Zr = or(40019),
-       dr = or(4122),
-       Rr = or(4129);
-     const gr = new Map([
-       [Rr.lb, () => or.e(320).then((() => or(52857))).then((rr => rr.default))]
-     ]);
-     var Xr = or(1644),
-       nr = or(1425);
-     const Sr = new Map;
- 
-     function Er(rr) {
-       var Wr;
-       const [or, xr] = (0, mr.useState)(null);
- ... (15 more removed lines; see GitHub link above)
+     const Kx = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       rx = {
+         ...Kx,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       vx = {
+         player: Kx,
+         store: rx,
+         showcase: {
+           ...rx,
+ ... (1 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L199-L298` → after: `L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L110) · [Before (L199-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L199-L298)

```diff
-       }), [rr]), null === rr ? null : (null === or || void 0 === or ? void 0 : or.scope) === rr ? or.art : null !== (Wr = Sr.get(rr)) && void 0 !== Wr ? Wr : null
-     }
-     const Br = 128;
-     let Nr = 0;
- 
-     function Ur(rr) {
-       let {
-         src: Wr,
-         silhouette: or
-       } = rr;
-       const [xr] = (0, mr.useState)((() => Nr++)), [Vr, Zr] = (0, mr.useState)(!1);
-       if (Vr) return null;
-       const dr = `AchievementArtOutline${xr}${or?"Silhouette":""}`;
-       return (0, nr.jsxs)("svg", {
-         className: "AchievementIconArt",
-         viewBox: "-8 -8 144 144",
- ... (84 more removed lines; see GitHub link above)
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L300` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L112) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L300)

```diff
-   42388: (rr, Wr, or) => {
+   40397: (xx, Ex, Hx) => {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L302` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L114-L115) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L302)

```diff
-       b: () => dr
+       d: () => rx,
+       f: () => vx
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L304-L307` → after: `L117-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L117-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L117-L121) · [Before (L304-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L304-L307)

```diff
-     var mr = or(1247),
-       xr = or.n(mr),
-       Vr = or(1329),
-       Zr = or(1425);
+     const Kx = new WeakMap;
+ 
+     function rx(xx, Ex) {
+       return Kx.set(xx, Ex), xx
+     }
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L310-L343` → after: `L124-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L124-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L124-L125) · [Before (L310-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L310-L343)

```diff
-       let {
-         value: Wr,
-         target: or,
-         compact: mr = !1
-       } = rr;
-       const {
-         t: dr,
-         selectedLanguage: Rr
-       } = (0, Vr.v)(), gr = dr("achievements:progress", {
-         value: Wr.toLocaleString(Rr.code),
-         target: or.toLocaleString(Rr.code)
-       });
-       return (0, Zr.jsxs)("div", {
-         className: xr()("AchievementProgress", {
-           Compact: mr
-         }),
- ... (18 more removed lines; see GitHub link above)
+       var Ex;
+       return null !== (Ex = Kx.get(xx)) && void 0 !== Ex ? Ex : null
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L346-L348` → after: `L128-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L128-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L128-L131) · [Before (L346-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L346-L348)

```diff
-   53213: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       default: () => er
+   37564: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       f: () => cx
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L350-L355` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L133-L134) · [Before (L350-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L350-L355)

```diff
-     var mr = or(68),
-       xr = or(412),
-       Vr = or(20),
-       Zr = or(42313),
-       dr = or(1933),
-       Rr = or(42317);
+     var Kx = Hx(1891),
+       rx = Hx(37567);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L358-L366` → after: `L137-L140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L137-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L137-L140) · [Before (L358-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L358-L366)

```diff
-       switch (rr.kind) {
-         case "unlock":
-           return [rr.event.key];
-         case "moreUnlocks":
-           return rr.events.map((rr => rr.key));
-         case "backfill":
-           return rr.backfill.keys;
-         case "claimed":
-           return rr.claimed.keys
+       var Ex;
+       return {
+         ...rx.c.store,
+         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L371-L377` → after: `L145-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L145-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L145-L147) · [Before (L371-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L371-L377)

```diff
-       return "moreUnlocks" === rr.kind && "moreUnlocks" === Wr.kind ? {
-         kind: "moreUnlocks",
-         events: [...rr.events, ...Wr.events]
-       } : "claimed" === rr.kind && "claimed" === Wr.kind ? {
-         kind: "claimed",
-         claimed: (0, Rr.g)(rr.claimed, Wr.claimed)
-       } : null
+       xx instanceof Promise ? xx.then(Ex).catch((xx => {
+         console.error("Couldn't open the preview", xx)
+       })) : Ex(xx)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L379-L421` → after: `L149-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L149-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L149-L153) · [Before (L379-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L379-L421)

```diff
-     var nr = or(1947),
-       Sr = (or(39999), or(1247)),
-       Er = or.n(Sr),
-       Br = or(128),
-       Nr = or(4122),
-       Ur = or(40019),
-       zr = or(4129),
-       Dr = or(1329),
-       pr = or(2677),
-       Kr = or(2680),
-       Lr = or(42345),
-       lr = or(42437),
-       Qr = or(42405),
-       Fr = or(40013),
-       ar = or(42374),
-       Cr = or(40026),
- ... (27 more removed lines; see GitHub link above)
+     class ox {
+       constructor(xx) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
+           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
+         }))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L423-L464` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L155-L157) · [Before (L423-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L423-L464)

```diff
-       const Vr = (0, Nr.k)(rr),
-         Zr = Ur.h.getDefinition(rr);
-       return Vr && Zr ? {
-         key: rr,
-         scope: Vr.scope,
-         id: Vr.name,
-         title: Zr.title,
-         description: Zr.description,
-         difficulty: (0, zr.P)(Zr),
-         claimXp: (0, zr.ib)(Zr),
-         reward: Ur.h.getReward(rr),
-         creatorGameName: null,
-         companion: mr
-       } : (console.warn(`No achievement ${rr} to announce`), null)
-     }
- 
- ... (26 more removed lines; see GitHub link above)
+       show(xx) {
+         var Ex;
+         this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L466-L508` → after: `L159-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L159-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L159-L164) · [Before (L466-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L466-L508)

```diff
-       const dr = function(rr, Wr, or, mr) {
-           const xr = or.filter((rr => mr.unclaimed.includes(rr.key)));
-           let Vr = 0;
-           for (const Rr of xr) Vr += Rr.claimXp;
-           const Zr = rr => mr.rewardScopes.includes(rr.scope),
-             [dr] = xr;
-           if (1 === xr.length && dr.reward && !Zr(dr)) return (0, Cr.L)(rr, Wr, Vr, [dr.reward], dr.scope);
-           const gr = (0, Rr.h)(xr.map((rr => Zr(rr) ? rr.reward : null)));
-           return (0, Cr.L)(rr, Wr, Vr, gr, null)
-         }(rr, Wr, mr, xr),
-         gr = Vr && null !== dr ? rr("achievements:toastToClaim", {
-           what: dr
-         }) : dr;
-       if ("backfill" === or.kind) return {
-         name: (0, Cr.D)(rr, Wr, or.backfill.scope, or.backfill.keys),
-         happened: null,
- ... (27 more removed lines; see GitHub link above)
+       resize(xx, Ex) {
+         var Hx;
+         this.size = {
+           width: xx,
+           height: Ex
+         }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L510-L516` → after: `L166-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L166-L168) · [Before (L510-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L510-L516)

```diff
-       return {
-         name: rr("achievements:toastMoreUnlocked", {
-           count: Zr
-         }),
-         happened: null,
-         gains: gr,
-         description: null
+       close() {
+         var xx;
+         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L519-L606` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L171) · [Before (L519-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L519-L606)

```diff
- 
-     function cr(rr, Wr) {
-       return "claimed" !== rr.kind && gr(rr).some((rr => Wr.claimable.includes(rr)))
-     }
- 
-     function br(rr) {
-       const Wr = function(rr, Wr) {
-         const or = gr(rr).flatMap((rr => {
-           var or;
-           return Wr.claimable.includes(rr) && null !== (or = wr(rr, Wr)) && void 0 !== or ? or : []
-         }));
-         return or.length > 0 ? Or(or).key : null
-       }(rr, Zr.achievementClientState.getSnapshot());
-       null !== Wr && (0, lr.g)(Wr), Vr.d.set({
-         openEverythingMenuName: xr.w
-       })
- ... (72 more removed lines; see GitHub link above)
+     class fx {
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L608` → after: `L173-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L173-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L173-L180) · [Before (L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L608)

```diff
-         this.options = rr, this.pending = [], this.flushTimeout = null, this.waiting = [], this.isHeld = !1, this.isFeedScheduled = !1
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), Bx(xx, (xx => {
+           if (this.closed) xx.close();
+           else {
+             this.opened = xx, null !== this.size && xx.resize(...this.size);
+             for (const [Ex, Hx] of this.cosmetics) xx.setCosmetic(Ex, Hx);
+             null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
+           }
+         }))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L610-L625` → after: `L182-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L182-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L182-L183) · [Before (L610-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L610-L625)

```diff
-       attach(rr) {
-         const Wr = [rr.onUnlock((rr => {
-           this.push(rr)
-         })), rr.onBackfill((rr => {
-           this.pushBackfill(rr)
-         })), rr.onClaimed((rr => {
-           this.pushClaimed(rr)
-         })), rr.subscribe((() => {
-           !0 === rr.getSnapshot().hidden && this.clear()
-         })), dr.i.addListener((() => {
-           this.scheduleFeed()
-         }))];
-         return () => {
-           for (const rr of Wr) rr();
-           this.clear()
-         }
+       get dev() {
+         return this.opened.dev
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L627-L628` → after: `L185-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L185-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L185-L187) · [Before (L627-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L627-L628)

```diff
-       setHeld(rr) {
-         this.isHeld = rr, this.feed()
+       isReady() {
+         var xx, Ex;
+         return null !== (xx = null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L630-L631` → after: `L189-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L189-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L189-L191) · [Before (L630-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L630-L631)

```diff
-       achievementsMenuOpened() {
-         this.pending = [], this.waiting = this.waiting.filter((rr => "claimed" === rr.kind)), dr.i.hideAchievements((rr => "claimed" !== rr.kind))
+       setCosmetic(xx, Ex) {
+         var Hx;
+         this.cosmetics.set(xx, Ex), null === (Hx = this.opened) || void 0 === Hx || Hx.setCosmetic(xx, Ex)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L633-L636` → after: `L193-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L193-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L193-L195) · [Before (L633-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L633-L636)

```diff
-       push(rr) {
-         this.pending.push(rr), this.flushTimeout ??= setTimeout((() => {
-           this.flushTimeout = null, this.flush()
-         }), 250)
+       setNametag(xx) {
+         var Ex;
+         null === (Ex = this.opened) || void 0 === Ex || Ex.setNametag(xx)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L638-L642` → after: `L197-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L197-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L197-L199) · [Before (L638-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L638-L642)

```diff
-       pushBackfill(rr) {
-         !this.options.isAchievementsMenuOpen() && rr.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "backfill",
-           backfill: rr
-         })
+       playEmote(xx) {
+         var Ex;
+         null === (Ex = this.opened) || void 0 === Ex || Ex.playEmote(xx)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L644-L648` → after: `L201-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L201-L203) · [Before (L644-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L644-L648)

```diff
-       pushClaimed(rr) {
-         rr.keys.some(this.options.isAnnounceable) && this.enqueue({
-           kind: "claimed",
-           claimed: rr
-         })
+       setArmour(xx) {
+         var Ex;
+         this.armour = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setArmour(xx)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L650-L651` → after: `L205-L207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L205-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L205-L207) · [Before (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L650-L651)

```diff
-       clear() {
-         null !== this.flushTimeout && (clearTimeout(this.flushTimeout), this.flushTimeout = null), this.pending = [], this.waiting = [], dr.i.hideAchievements((() => !0))
+       setParked(xx) {
+         var Ex;
+         this.parked = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setParked(xx)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L653-L669` → after: `L209-L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L209-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L209-L211) · [Before (L653-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L653-L669)

```diff
-       flush() {
-         const rr = this.pending.filter((rr => {
-           var Wr, or, mr;
-           return this.options.isAnnounceable(rr.key) && (null === (Wr = null === (or = (mr = this.options).announcesUnlock) || void 0 === or ? void 0 : or.call(mr, rr.key)) || void 0 === Wr || Wr)
-         }));
-         if (this.pending = [], !this.options.isAchievementsMenuOpen())
-           for (const Wr of rr) {
-             const rr = this.getCards(),
-               or = rr.filter((rr => "unlock" === rr.kind)).length < 3 && !rr.some((rr => "moreUnlocks" === rr.kind));
-             this.enqueue(or ? {
-               kind: "unlock",
-               event: Wr
-             } : {
-               kind: "moreUnlocks",
-               events: [Wr]
-             })
- ... (1 more removed lines; see GitHub link above)
+       setStill(xx) {
+         var Ex;
+         this.still = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setStill(xx)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L671-L672` → after: `L213-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L213-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L213-L215) · [Before (L671-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L671-L672)

```diff
-       getCards() {
-         return [...this.getShownCards(), ...this.waiting]
+       setOrbit(xx) {
+         var Ex;
+         null === (Ex = this.opened) || void 0 === Ex || Ex.setOrbit(xx)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L674-L675` → after: `L217-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L217-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L217-L219) · [Before (L674-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L674-L675)

```diff
-       getShownCards() {
-         return dr.i.getToasts().flatMap((rr => "achievement" === rr.kind ? [rr.card] : []))
+       resetCamera() {
+         var xx;
+         null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L677-L682` → after: `L221-L223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L221-L223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L221-L223) · [Before (L677-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L677-L682)

```diff
-       enqueue(rr) {
-         for (const [Wr, or] of this.waiting.entries()) {
-           const mr = Xr(or, rr);
-           if (mr) return void(this.waiting[Wr] = mr)
-         }
-         this.waiting.push(rr), this.feed()
+       async untilDrawn(xx) {
+         var Ex;
+         await this.ready, await (null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.untilDrawn(xx))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L684-L687` → after: `L225-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L225-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L225-L227) · [Before (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L684-L687)

```diff
-       scheduleFeed() {
-         this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
-           this.isFeedScheduled = !1, this.feed()
-         })))
+       resize() {
+         for (var xx, Ex = arguments.length, Hx = new Array(Ex), Kx = 0; Kx < Ex; Kx++) Hx[Kx] = arguments[Kx];
+         this.size = Hx, null === (xx = this.opened) || void 0 === xx || xx.resize(...Hx)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L689-L697` → after: `L229-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L229-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L229-L231) · [Before (L689-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L689-L697)

```diff
-       feed() {
-         if (!this.isHeld && (this.waiting = this.waiting.filter((rr => !dr.i.joinAchievement((Wr => Xr(Wr, rr))))), !this.options.isAchievementsMenuOpen()))
-           for (; this.waiting.length > 0 && dr.i.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
-             const [rr, ...Wr] = this.waiting;
-             this.waiting = Wr, dr.i.showAchievement("moreUnlocks" === rr.kind && 1 === rr.events.length ? {
-               kind: "unlock",
-               event: rr.events[0]
-             } : rr)
-           }
+       close() {
+         var xx;
+         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L753-L755` → after: `L235-L236`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L235-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L235-L236) · [Before (L753-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L753-L755)

```diff
-       constructor(rr) {
-         let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
-         this.fetchRarities = rr, this.now = Wr, this.rarities = new Map, this.listeners = new Set, this.fetchedAtMs = null, this.fetching = !1, this.mocked = !1
+       constructor() {
+         this.host = null, this.makeDefault = null
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L757-L758` → after: `L238-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L238-L239) · [Before (L757-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L757-L758)

```diff
-       get() {
-         return this.rarities
+       setHost(xx) {
+         this.host = xx
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L760-L762` → after: `L241-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L241-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L241-L247) · [Before (L760-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L760-L762)

```diff
-       subscribe(rr) {
-         return this.listeners.add(rr), () => {
-           this.listeners.delete(rr)
+       setDefaultHost(xx) {
+         this.makeDefault = xx
+       }
+       current() {
+         if (null === this.host) {
+           if (null === this.makeDefault) throw new Error("no preview host");
+           this.host = this.makeDefault()
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L765-L773` → after: `L251-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L251-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L251-L252) · [Before (L765-L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L765-L773)

```diff
-       load() {
-         const rr = this.now();
-         this.mocked || this.fetching || null !== this.fetchedAtMs && rr - this.fetchedAtMs < 6e5 || (this.fetching = !0, this.fetchedAtMs = rr, this.fetchRarities().then((rr => {
-           this.mocked || this.set(Vr(rr))
-         }), (rr => {
-           console.error("Failed to load achievement rarities", rr)
-         })).finally((() => {
-           this.fetching = !1
-         })))
+       openMob(xx) {
+         return new ox(this.current().openMob(xx))
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L775-L776` → after: `L254-L255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L254-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L254-L255) · [Before (L775-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L775-L776)

```diff
-       setMock(rr) {
-         this.mocked = !0, this.set(Vr(rr))
+       openPet(xx) {
+         return new ox(this.current().openPet(xx))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L778-L780` → after: `L257-L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L257-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L257-L258) · [Before (L778-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L778-L780)

```diff
-       set(rr) {
-         this.rarities = rr;
-         for (const Wr of this.listeners) Wr()
+       openMobLineup(xx) {
+         return new ox(this.current().openMobLineup(xx))
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L782-L995` → after: `L260-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L260-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L260-L267) · [Before (L782-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L782-L995)

```diff
-     }((async () => Zr.e.makeSocialApiRequest("/social/get-achievement-rarity", await dr.userContextManager.getCurrentUserContext())));
- 
-     function nr() {
-       const [rr, Wr] = (0, mr.useState)((() => Xr.get()));
-       return (0, mr.useEffect)((() => (Xr.load(), Wr(Xr.get()), Xr.subscribe((() => {
-         Wr(Xr.get())
-       })))), []), rr
-     }
-     const Sr = (0, mr.createContext)(null);
- 
-     function Er() {
-       const rr = (0, mr.useContext)(Sr),
-         {
-           gameState: Wr
-         } = (0, Rr.s)(["gameState"]),
-         {
- ... (198 more removed lines; see GitHub link above)
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(xx, Ex) {
+         return new fx(this.current().openCharacter(xx, Ex))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L1007` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L271) · [Before (L1007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L1007)

```diff
-   42417: (rr, Wr, or) => {
+   37555: (xx, Ex, Hx) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L1009-L1010` → after: `L273-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L273-L275) · [Before (L1009-L1010)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L1009-L1010)

```diff
-       c: () => Zr,
-       d: () => Vr
+       c: () => Kx.c,
+       g: () => Bx,
+       k: () => Kx.f
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L1012-L1018` → after: `L277-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L277-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L277-L285) · [Before (L1012-L1018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L1012-L1018)

```diff
-     var mr = or(4122);
- 
-     function xr(rr, Wr) {
-       let or = 0;
-       for (const Vr in rr.unlocks) {
-         var xr;
-         (null === (xr = (0, mr.k)(Vr)) || void 0 === xr ? void 0 : xr.scope) === Wr && or++
+     var Kx = Hx(37564);
+     class rx {
+       constructor(xx) {
+         this.load = xx, this.loaded = null, this.loading = null
+       }
+       run(xx) {
+         return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
+           throw this.loading = null, xx
+         })), this.loading.then(xx))
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L1022-L1055` → after: `L288-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L288-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L288-L302) · [Before (L1022-L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L1022-L1055)

```diff
- 
-     function Vr(rr) {
-       const {
-         creatorSet: Wr
-       } = rr, or = [];
-       if (Wr) {
-         const {
-           scope: Vr,
-           name: Zr
-         } = Wr.game, dr = Wr.achievements.map((Wr => {
-           const or = (0, mr.f)(Vr, Wr.id),
-             xr = Object.hasOwn(rr.unlocks, or) ? rr.unlocks[or] : null,
-             Zr = Object.hasOwn(rr.counters, or) ? rr.counters[or] : 0;
-           return {
-             key: or,
-             scope: Vr,
- ... (18 more removed lines; see GitHub link above)
+     class vx {
+       constructor() {
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204) … [truncated]
+       }
+       openMob(xx) {
+         return this.mobScene.run((Ex => Ex.openMobPreview(xx)))
+       }
+       openPet(xx) {
+         return this.mobScene.run((Ex => Ex.openPetPreview(xx)))
+       }
+       openMobLineup(xx) {
+         return this.mobScene.run((Ex => Ex.openMobLineupPreview(xx)))
+       }
+       openCharacter(xx, Ex) {
+         return this.characterScene.run((Hx => Hx.openCharacterPreview(xx, Ex)))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L1068-L1075` → after: `L306-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L306-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L306-L307) · [Before (L1068-L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L1068-L1075)

```diff
-     function Zr(rr, Wr) {
-       const or = (0, mr.k)(Wr);
-       if (!or || !(0, mr.j)(or.scope)) return null;
-       const [xr] = Vr(rr), Zr = null !== xr && void 0 !== xr && xr.current && xr.scope === or.scope ? xr.achievements.find((rr => rr.key === Wr)) : void 0;
-       return Zr ? {
-         ...Zr,
-         gameName: xr.name
-       } : null
+     function Bx(xx) {
+       return Kx.f.openMobLineup(xx)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L1078-L1080` → after: `L311-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L311-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L311-L313) · [Before (L1078-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L1078-L1080)

```diff
-   37512: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => mr
+   66736: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       FrontlineMvpLineup: () => Tx
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/262.js` (Changed code · before: `L1082-L1084` → after: `L315-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638bR315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-5f53aa18377572898a9102841596d462acf2e329b55e47737a2261db262d638b) · [After (L315-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/262.js#L315-L367) · [Before (L1082-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/262.js#L1082-L1084)

```diff
-     const mr = 10
-   },
-   42408: () => {}
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(37555),
+       ox = Hx(40395),
+       fx = Hx(40418),
+       cx = Hx(1482);
+     const Tx = (0, Kx.memo)((function(xx) {
+       let {
+         players: Ex,
+         className: Hx
+       } = xx;
+       const rx = (0, Kx.useRef)(null),
+         Tx = (0, Kx.useMemo)((() => Ex.map((xx => {
+           let {
+             cosmetics: Ex,
+ ... (37 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/263.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/263.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696)

#### 1. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/263.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/263.js#L2)

```diff
- export const ids = [260, 263];
+ export const ids = [263];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/263.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/263.js#L4)

```diff
-   52854: (rr, Wr, or) => {
+   66742: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L6-L11` → after: `L6-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L6-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/263.js#L6-L9) · [Before (L6-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/263.js#L6-L11)

```diff
-       GameAchievementsPanel: () => wr,
-       default: () => fr
-     });
-     or(39999);
-     var mr = or(68),
-       xr = or(1247),
+       MobPreview: () => px
+     });
+     var Kx = Hx(76),
+       rx = Hx(1311),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L13-L28` → after: `L11-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L11-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/263.js#L11-L14) · [Before (L13-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/263.js#L13-L28)

```diff
-       Zr = or(1224),
-       dr = or(40019),
-       Rr = or(42329),
-       gr = or(1329),
-       Xr = or(42320),
-       nr = or(1733),
-       Sr = or(1644),
-       Er = or(42345),
-       Br = or(42388),
-       Nr = (or(42408), or(4129)),
-       Ur = or(40013),
-       zr = or(42374),
-       Dr = or(42381),
-       pr = or(42397),
-       Kr = or(40026),
-       Lr = or(1425);
+       Bx = Hx(40418),
+       ox = Hx(37555),
+       fx = Hx(40395),
+       cx = Hx(1482);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L32` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/263.js#L21-L23) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/263.js#L32)

```diff
-         view: Wr,
+         mobType: Ex,
+         variation: Hx = null,
+         animation: rx = fx.g,
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L35-L41` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/263.js#L26-L34) · [Before (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/263.js#L35-L41)

```diff
-       const {
-         t: mr
-       } = (0, gr.v)(), xr = (0, Kr.m)(mr, Wr);
-       return null !== xr && (0, Lr.jsx)("span", {
-         className: Vr()("AchievementProgressNote", or),
-         title: mr("achievements:progressLimitDetail"),
-         children: xr
+       const px = (0, Kx.useRef)(null),
+         hx = (0, Kx.useMemo)((() => ({
+           mobType: Ex,
+           variation: Hx,
+           animation: rx
+         })), [Ex, Hx, rx]);
+       return (0, Bx.c)(px, Tx, hx), (0, cx.jsx)("div", {
+         className: vx()("MobPreview", ox),
+         ref: px
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L43-L157` → after: `L36-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L36-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/263.js#L36-L152) · [Before (L43-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/263.js#L43-L157)

```diff
-     }
-     var Qr = or(42362);
- 
-     function Fr(rr) {
-       let {
-         view: Wr,
-         context: or
-       } = rr;
-       const {
-         t: mr,
-         selectedLanguage: xr
-       } = (0, gr.v)(), Zr = null === Wr.unlockedAt, dr = (0, Kr.h)(mr, Wr), Rr = Zr || Wr.toClaim ? (0, Kr.P)(mr, xr.code, Wr.xp) : null, Xr = or.rarities.get(Wr.key), nr = (0, Dr.j)(mr, xr.code, Wr, Date.now()), Er = null === or.claims && Wr.scope !== Nr.lb ? mr("achievements:cl … [truncated]
-         game: (0, Kr.r)(mr, Wr.scope)
-       }) : mr("achievements:toClaimTag");
-       return (0, Lr.jsxs)("div", {
-         className: Vr()("AchievementRow", (0, zr.d)(Wr.difficulty), {
- ... (99 more removed lines; see GitHub link above)
+     }))
+   },
+   40418: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx
+     });
+     var Kx = Hx(76),
+       rx = Hx(5231);
+ 
+     function vx(xx, Ex, Hx) {
+       const vx = (0, Kx.useRef)(null),
+         {
+           width: Bx,
+           height: ox
+         } = (0, rx.d)(xx);
+       (0, Kx.useEffect)((() => {
+ ... (101 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L161-L177` → after: `L156-L321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L156-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/263.js#L156-L321) · [Before (L161-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/263.js#L161-L177)

```diff
-       let {
-         gameNameWithVariation: or,
-         inEventPanel: mr
-       } = rr;
-       const xr = function(rr) {
-           var Wr;
-           return null !== (Wr = dr.h.getAchievementSetsForGame((0, Zr.f)(rr, !0))[0]) && void 0 !== Wr ? Wr : null
-         }(or),
-         Vr = (0, Cr.h)(xr && {
-           achScope: xr.scope
-         }),
-         gr = "loaded" === Vr.status ? Vr.response : null;
-       return xr && null !== (null === gr || void 0 === gr ? void 0 : gr.achView) && (0, Rr.f)(null !== (Wr = null === gr || void 0 === gr ? void 0 : gr.achReleasedScopes) && void 0 !== Wr ? Wr : Rr.c.releasedSets, xr.scope) ? (0, Lr.jsx)(wr, {
-         set: xr,
-         response: gr,
-         inEventPanel: mr
- ... (1 more removed lines; see GitHub link above)
+       return {
+         ...rx.c.store,
+         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
+       }
+     }
+ 
+     function Bx(xx, Ex) {
+       xx instanceof Promise ? xx.then(Ex).catch((xx => {
+         console.error("Couldn't open the preview", xx)
+       })) : Ex(xx)
+     }
+     class ox {
+       constructor(xx) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
+           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
+         }))
+ ... (150 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/263.js` (Changed code · before: `L181-L258` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-dbf40035a114b28c3cb1adf98b68d0556014aaa350ec7b73f73fe190b2e86696) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/263.js#L325-L327) · [Before (L181-L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/263.js#L181-L258)

```diff
-       let {
-         set: Wr,
-         response: or,
-         inEventPanel: xr
-       } = rr;
-       const {
-         t: Zr,
-         selectedLanguage: dr
-       } = (0, gr.v)(), [Nr, Ur] = (0, mr.useState)(!1), zr = (0, mr.useMemo)((() => function(rr) {
-         var Wr, or, mr, xr, Vr, Zr, dr, gr;
-         return (0, Xr.e)({
-           hasRecord: null !== rr,
-           releasedScopes: null !== (Wr = null === rr || void 0 === rr ? void 0 : rr.achReleasedScopes) && void 0 !== Wr ? Wr : Rr.c.releasedSets,
-           scopes: [],
-           rewardScopes: [],
-           unlocks: null !== (or = null === rr || void 0 === rr || null === (mr = rr.achOwnSet) || void 0 === mr ? void 0 : mr.achUnlocks) && void 0 !== or ? or : {},
- ... (62 more removed lines; see GitHub link above)
+       return Kx.f.openMobLineup(xx)
+     }
+     Kx.f.setDefaultHost((() => new vx))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/264.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/264.js` (41 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42)

#### 1. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L4)

```diff
-   53187: (rr, Wr, or) => {
+   53371: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L6)

```diff
-       CharacterCustomisationUI: () => zW
+       CharacterPreview: () => Sx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L8-L131` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L8-L17) · [Before (L8-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L8-L131)

```diff
-     var mr = or(68),
-       xr = or(3695),
-       Vr = or(5819),
-       Zr = or(5798),
-       dr = or(1267),
-       Rr = or(1270),
-       gr = or(1247),
-       Xr = or.n(gr),
-       nr = or(727),
-       Sr = or(682),
-       Er = or(675),
-       Br = or(412),
-       Nr = or(1329),
-       Ur = or(2950),
-       zr = or(1856),
-       Dr = or(4217),
- ... (108 more removed lines; see GitHub link above)
+     var Kx = Hx(76),
+       rx = Hx(5231),
+       vx = Hx(759),
+       Bx = Hx(4293),
+       ox = Hx(37567),
+       fx = Hx(37555),
+       cx = Hx(5194),
+       Tx = Hx(4631),
+       px = Hx(1524),
+       hx = Hx(1482);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L133` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L19) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L133)

```diff
-     function qr(rr) {
+     function Px(xx, Ex, Hx) {
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L135-L136` → after: `L21-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L21-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L21-L22) · [Before (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L135-L136)

```diff
-         wornOutfit: Wr,
-         onApply: or
+         framing: Kx,
+         owner: rx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L138-L151` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L24-L33) · [Before (L138-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L138-L151)

```diff
-       const {
-         t: xr
-       } = (0, Nr.v)(), {
-         accountId: Vr,
-         data: Zr
-       } = (0, br.h)(vr, !1), {
-         userContext: Rr
-       } = (0, dr.d)();
- 
-       function gr(rr) {
-         var or;
-         (0, pr.c)(null !== (or = vr.getState().data) && void 0 !== or ? or : [], Wr, rr) ? tr.i.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }): vr.save(rr, Wr)
+       try {
+         (0, px.logClientErrorFromEveryPage)(Ex, {
+           site: "characterPreview",
+           step: xx,
+           framing: Kx,
+           owner: rx,
+           client: fx.k.client()
+         })
+       } catch (vx) {
+         console.warn("Failed to log the character preview's failure", vx)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L228-L260` → after: `L36-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L36-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L36-L63) · [Before (L228-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L228-L260)

```diff
-     var Hr = or(423),
-       ur = or(1613),
-       Tr = or(2865);
- 
-     function Yr() {
-       (0, Tr.n)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
-     }
- 
-     function sr(rr) {
-       let {
-         OV: Wr,
-         kV: or,
- ... (17 more removed lines; see GitHub link above)
+     let Zx = null;
+     const jx = [],
+       Yx = .6 * Math.PI,
+       Sx = (0, Kx.memo)((0, Kx.forwardRef)((function(xx, Ex) {
+         let {
+           onReady: Hx,
+           onDrawn: px,
+           onSetupFailed: Sx,
+           owner: dx = "other",
+           framing: Gx = "player",
+           forcedCosmetics: ux,
+           JB: ax,
+           emotePlaySeq: Rx,
+           turntableFromYaw: tx = null,
+           nametag: Ax
+         } = xx;
+ ... (12 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L262-L267` → after: `L65-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L65-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L65-L149) · [Before (L262-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L262-L267)

```diff
-         if ("youtuber" === xr) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
-             subtitle: {
-               tierRank: mr
+         const Dx = (0, Kx.useRef)(null),
+           Fx = (0, Kx.useRef)({}),
+           Xx = (0, Kx.useRef)({}),
+           [qx, gx] = (0, Kx.useState)(!1),
+           Vx = (0, Kx.useRef)(Hx);
+         Vx.current = Hx;
+         const Ix = (0, Kx.useRef)(px);
+         Ix.current = px;
+         const lx = (0, Kx.useRef)(Sx);
+         lx.current = Sx;
+         const yx = (0, Kx.useRef)(null),
+           Ux = (0, Kx.useRef)(!1),
+           kx = (0, Kx.useRef)(Ax);
+         kx.current = Ax;
+         const Mx = (0, Kx.useRef)(0),
+           Jx = (0, Kx.useRef)(!1),
+ ... (69 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L269-L282` → after: `L151-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L151-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L151-L164) · [Before (L269-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L269-L282)

```diff
-           },
-           soldRankUnlocks: !1
-         };
-         const Vr = {
-           rank: Sr.k[xr].chatTag[0].str
-         };
-         return {
-           title: "homePage:creatorCape",
-           subtitle: Wr.some(Sr.q) ? "homePage:creatorCapeOtherTier" : "homePage:creatorCapeHow",
-           textOpts: {
-             title: Vr,
-             subtitle: {
-               ...Vr,
-               tierRank: mr
+           }
+         }), [ux, Gx, mx]), (0, Kx.useEffect)((() => {
+           const xx = cx.c.register(dx);
+           let Ex = !0;
+           const Hx = xx => {
+             const Hx = Dx.current,
+               Kx = fx.k.openCharacter(bx.current, Gx);
+             if (Dx.current = Kx, Zx = Kx, Hx) {
+               Hx.close();
+               const {
+                 width: xx,
+                 height: Ex
+               } = wx.current;
+               xx > 0 && Ex > 0 && Kx.resize(xx, Ex)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L284-L296` → after: `L166-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L166-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L166-L206) · [Before (L284-L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L284-L296)

```diff
-           },
-           soldRankUnlocks: !1
-         }
-       }(mr, xr, Rr, Xr), Dr = Vr && zr;
-       return (0, Jr.jsx)(ur.j, {
-         className: "RankLockedCosmeticPopup",
-         title: nr,
-         subtitle: Br,
-         textOpts: Ur,
-         confirm: Dr ? {
-           text: "general:getItNow",
-           onClick: () => {
-             Zr(), Yr()
+             Xx.current = {}, gx(!1), Kx.ready.then((() => {
+               if (Ex && Dx.current === Kx)
+                 if (gx(!0), xx) {
+                   Kx.resetCamera();
+                   for (const xx of vx.p) {
+                     var Hx;
+                     Kx.setCosmetic(xx, null !== (Hx = Fx.current[xx]) && void 0 !== Hx ? Hx : (0, Bx.d)(xx))
+                   }
+                 } else Vx.current()
+             })).catch((xx => {
+               var Hx;
+               (console.error("Failed to set up the character preview", xx), Ex && Dx.current === Kx) && (Px("setup", xx, ex.current), null === (Hx = lx.current) || void 0 === Hx || Hx.call(lx))
+             }))
+           };
+           Hx(!1);
+           const Kx = {
+ ... (25 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L298-L311` → after: `L208-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L208-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L208-L243) · [Before (L298-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L298-L311)

```diff
-         } : {
-           text: "general:ok",
-           onClick: Zr
-         },
-         cancel: Dr ? {
-           text: "general:cancel",
-           onClick: Zr
-         } : void 0,
-         children: (0, Jr.jsx)("div", {
-           className: "RankLockedCosmeticPicture",
-           children: (0, Jr.jsx)(hr.e, {
-             OV: Wr,
-             kV: or
-           })
+           Xx.current = {
+             ...ux
+           }, Jx.current = !0, mx()
+         }), [ux, qx, mx]), (0, Kx.useEffect)((() => {
+           qx && Dx.current.playEmote(null !== ax && void 0 !== ax ? ax : null)
+         }), [ax, Rx, qx]), (0, Kx.useEffect)((() => {
+           qx && 0 === Mx.current && Dx.current.setNametag(null !== Ax && void 0 !== Ax ? Ax : null)
+         }), [Ax, qx]), (0, Kx.useEffect)((() => {
+           if (!qx || null === tx) return;
+           const xx = Dx.current,
+             {
+               pitch: Ex,
+               radius: Hx
+             } = ox.c[Gx];
+           if ((0, Tx.b)()) return xx.setOrbit({
+             yaw: tx + Yx,
+ ... (20 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L313-L328` → after: `L245-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L245-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L245-L268) · [Before (L313-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L313-L328)

```diff
-       })
-     }
-     var yr = or(37520),
-       ir = or(4193);
- 
-     function Pr(rr, Wr) {
-       const or = (0, Ur.m)(rr, Wr);
-       return void 0 === (null === or || void 0 === or ? void 0 : or.colourGroup) ? null : `${or.cosmeticPack}_${rr}_${or.colourGroup}`
-     }
- 
-     function jr(rr, Wr) {
-       const or = new Set,
-         mr = new Set;
-       for (const xr of Object.keys(Ur.g[rr])) {
-         const Vr = Pr(rr, xr);
-         null !== Vr && ((0, ir.x)(rr, xr, Wr) ? mr : or).add(Vr)
+       })))
+   },
+   37567: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx
+     });
+     const Kx = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       rx = {
+         ...Kx,
+         radius: 33,
+         target: [0, 3.9, 0]
+ ... (8 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L330-L331` → after: `L270-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L270-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L270-L277) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L330-L331)

```diff
-       return new Set([...or].filter((rr => mr.has(rr))))
-     }
+   },
+   37564: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => vx,
+       f: () => cx
+     });
+     var Kx = Hx(1891),
+       rx = Hx(37567);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L333` → after: `L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L279) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L333)

```diff
-     function rW(rr, Wr, or) {
+     function vx(xx) {
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L335-L338` → after: `L281-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L281-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L281-L284) · [Before (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L335-L338)

```diff
-       const xr = (0, Ur.m)(rr, Wr);
-       if (void 0 === (null === xr || void 0 === xr ? void 0 : xr.colourGroup)) return null;
-       const Vr = null === (mr = Cr.d[xr.cosmeticPack].colourGroups) || void 0 === mr ? void 0 : mr[xr.colourGroup];
-       return !0 !== (null === Vr || void 0 === Vr ? void 0 : Vr.showSwatchSelector) || or.has(Pr(rr, Wr)) ? null : Vr
+       return {
+         ...rx.c.store,
+         yaw: rx.c.store.yaw + (null !== (Ex = Kx.b[xx].previewYaw) && void 0 !== Ex ? Ex : 0)
+       }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L341-L344` → after: `L287-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L287-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L287-L290) · [Before (L341-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L341-L344)

```diff
-     function WW(rr, Wr, or, mr) {
-       const xr = (0, Ur.q)(rr, Wr),
-         Vr = (0, Ar.F)(rr, Wr, or);
-       return !(xr.purchasable && !Vr && !mr) && (xr.clientSelectable || Vr)
+     function Bx(xx, Ex) {
+       xx instanceof Promise ? xx.then(Ex).catch((xx => {
+         console.error("Couldn't open the preview", xx)
+       })) : Ex(xx)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L346-L354` → after: `L292-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L292-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L292-L298) · [Before (L346-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L346-L354)

```diff
- 
-     function oW(rr, Wr, or, mr) {
-       const xr = jr(rr, Wr),
-         Vr = [],
-         Zr = Object.keys(Ur.g[rr]).sort(((Wr, or) => {
-           var mr, xr, Vr, Zr;
-           return (null !== (mr = null === (xr = (0, Ur.m)(rr, Wr)) || void 0 === xr ? void 0 : xr.clientIdx) && void 0 !== mr ? mr : 0) - (null !== (Vr = null === (Zr = (0, Ur.m)(rr, or)) || void 0 === Zr ? void 0 : Zr.clientIdx) && void 0 !== Vr ? Vr : 0)
-         }));
-       for (const Rr of Zr) {
+     class ox {
+       constructor(xx) {
+         this.opened = null, this.view = null, this.size = null, this.closed = !1, Bx(xx, (xx => {
+           this.closed ? xx.close() : (this.opened = xx, null !== this.size && xx.resize(this.size.width, this.size.height), null !== this.view && xx.show(this.view))
+         }))
+       }
+       show(xx) {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L356-L371` → after: `L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L300) · [Before (L356-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L356-L371)

```diff
-         if (!WW(rr, Rr, Wr, or)) continue;
-         const Zr = rW(rr, Rr, xr),
-           gr = (0, Ur.i)(Rr);
-         if (null === Zr || !gr) {
-           Vr.push({
-             kV: Rr,
-             hasColours: !1
-           });
-           continue
-         }
-         const Xr = (0, Cr.j)(Zr.colours),
-           nr = null !== (dr = mr[Pr(rr, Rr)]) && void 0 !== dr ? dr : Xr;
-         (null === (0, Ur.m)(rr, `${rr}_${gr[0]}_${nr}`) ? Xr : nr).toString() === gr[1].toString() && Vr.push({
-           kV: Rr,
-           hasColours: !0
-         })
+         this.view = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.show(xx)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L373-L385` → after: `L302-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L302-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L302-L307) · [Before (L373-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L373-L385)

```diff
-       return Vr
-     }
-     const mW = CSS.supports("content-visibility", "auto");
- 
-     function xW(rr, Wr, or) {
-       const xr = (0, mr.useRef)(null),
-         Vr = (0, mr.useRef)(new Map),
-         Zr = (0, mr.useRef)(null),
-         dr = (0, mr.useRef)(null),
-         [Rr, gr] = (0, mr.useState)(new Set);
- 
-       function Xr() {
-         null !== dr.current && (cancelAnimationFrame(dr.current), dr.current = null)
+       resize(xx, Ex) {
+         var Hx;
+         this.size = {
+           width: xx,
+           height: Ex
+         }, null === (Hx = this.opened) || void 0 === Hx || Hx.resize(xx, Ex)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L387-L395` → after: `L309-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L309-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L309-L322) · [Before (L387-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L387-L395)

```diff
- 
-       function nr(rr, Wr, or) {
-         if (0 === or) return void(dr.current = null);
-         const mr = xr.current,
-           Vr = mr.scrollTop;
-         mr.scrollTop += rr.getBoundingClientRect().top - mr.getBoundingClientRect().top;
-         const Zr = mr.scrollTop === Vr ? Wr + 1 : 0;
-         dr.current = Zr > 2 ? null : requestAnimationFrame((() => {
-           nr(rr, Zr, or - 1)
+       close() {
+         var xx;
+         this.closed = !0, null === (xx = this.opened) || void 0 === xx || xx.close(), this.opened = null
+       }
+     }
+     class fx {
+       constructor(xx) {
+         this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.closed = !1, this.ready = Promise.resolve(xx).then((xx => xx.ready)), Bx(xx, (xx => {
+           if (this.closed) xx.close();
+           else {
+             this.opened = xx, null !== this.size && xx.resize(...this.size);
+             for (const [Ex, Hx] of this.cosmetics) xx.setCosmetic(Ex, Hx);
+             null !== this.armour && xx.setArmour(this.armour), this.still && xx.setStill(!0), this.parked && xx.setParked(!0)
+           }
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L398-L417` → after: `L325-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L325-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L325-L332) · [Before (L398-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L398-L417)

```diff
-       return (0, mr.useEffect)((() => {
-         if (mW) return;
-         const rr = new Map;
-         for (const [or, mr] of Vr.current) rr.set(mr, or);
-         const Wr = new IntersectionObserver((Wr => {
-           const or = Wr.filter((rr => rr.isIntersecting));
-           or.length > 0 && gr((Wr => {
-             const mr = new Set(Wr);
-             for (const xr of or) mr.add(rr.get(xr.target));
-             return mr
-           }))
-         }), {
-           root: xr.current,
-           rootMargin: "100% 0px"
-         });
-         for (const or of rr.keys()) Wr.observe(or);
- ... (4 more removed lines; see GitHub link above)
+       get dev() {
+         return this.opened.dev
+       }
+       isReady() {
+         var xx, Ex;
+         return null !== (xx = null === (Ex = this.opened) || void 0 === Ex ? void 0 : Ex.isReady()) && void 0 !== xx && xx
+       }
+       setCosmetic(xx, Ex) {
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L419-L446` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L334) · [Before (L419-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L419-L446)

```diff
-         const xr = 0 === Wr.seq ? rr[0] : rr.includes(Wr.tab) ? Wr.tab : null !== (mr = Zr.current) && void 0 !== mr ? mr : rr[0];
-         Zr.current = xr, or(xr);
-         const dr = Vr.current.get(Wr.tab);
-         return 0 !== Wr.seq && dr && nr(dr, 0, 30), Xr
-       }), [Wr]), {
-         listRef: xr,
-         listProps: {
-           onScroll: function() {
-             if (null !== dr.current) return;
-             const Wr = xr.current,
-               mr = Wr.getBoundingClientRect().top,
-               Rr = Wr.scrollTop + Wr.clientHeight >= Wr.scrollHeight - 2;
-             let gr = rr[0];
-             for (const or of rr) {
-               const rr = Vr.current.get(or);
-               rr && (Rr || rr.getBoundingClientRect().top <= mr + 48) && (gr = or)
- ... (12 more removed lines; see GitHub link above)
+         this.cosmetics.set(xx, Ex), null === (Hx = this.opened) || void 0 === Hx || Hx.setCosmetic(xx, Ex)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L448-L696` → after: `L336-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L336-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L336-L338) · [Before (L448-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L448-L696)

```diff
-     }
-     var VW = or(2957),
-       ZW = or(4561),
-       dW = or(1618);
- 
-     function RW(rr) {
-       let {
-         emotes: Wr,
-         equippedEmoteIds: or,
-         ownedPacks: mr,
-         onUpdateLoadout: xr,
-         onEmoteSelected: Vr,
-         onEquipPreviewSkin: Zr
-       } = rr;
-       const {
-         t: dr
- ... (233 more removed lines; see GitHub link above)
+       setNametag(xx) {
+         var Ex;
+         null === (Ex = this.opened) || void 0 === Ex || Ex.setNametag(xx)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L698-L699` → after: `L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L340) · [Before (L698-L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L698-L699)

```diff
- 
-       function wW(rr, Wr, or) {
+       playEmote(xx) {
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L701-L712` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L342) · [Before (L701-L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L701-L712)

```diff
-         UW.current = {
-           ...UW.current,
-           [rr]: Wr
-         }, vr(), or && (0, yr.d)(er, [
-           [rr, Wr]
-         ]);
-         const xr = (0, Ur.i)(Wr),
-           Vr = Pr(rr, Wr);
-         xr && null !== Vr && ZW((rr => ({
-           ...rr,
-           [Vr]: parseInt(xr[1])
-         }))), null !== (mr = DW.current) && void 0 !== mr && mr.isReady() && DW.current.updateCosmetic(rr, Wr)
+         null === (Ex = this.opened) || void 0 === Ex || Ex.playEmote(xx)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L714-L721` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L344-L346) · [Before (L714-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L714-L721)

```diff
- 
-       function OW(rr) {
-         WW((Wr => {
-           const or = {
-             ...Wr
-           };
-           return delete or[rr], or
-         }))
+       setArmour(xx) {
+         var Ex;
+         this.armour = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setArmour(xx)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L723-L744` → after: `L348-L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L348-L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L348-L390) · [Before (L723-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L723-L744)

```diff
- 
-       function kW(rr) {
-         Object.keys(Tr).length > 0 && WW({});
-         const Wr = (0, ir.r)(rr, UW.current, hW, bW);
-         for (const [or, mr] of Wr) wW(or, mr, !1);
-         Wr.length > 0 && (0, yr.d)(er, Wr)
-       }(0, Lr.c)("cosmeticsUpdated", (rr => {
-         let Wr = !1;
-         for (const {
-             local: or,
-             OV: mr,
-             kV: xr
-           }
-           of rr) {
-           if (!or) return;
-           Wr = !0, zW.current || wW(mr, xr, !1), vr()
- ... (6 more removed lines; see GitHub link above)
+       setParked(xx) {
+         var Ex;
+         this.parked = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setParked(xx)
+       }
+       setStill(xx) {
+         var Ex;
+         this.still = xx, null === (Ex = this.opened) || void 0 === Ex || Ex.setStill(xx)
+       }
+       setOrbit(xx) {
+         var Ex;
+         null === (Ex = this.opened) || void 0 === Ex || Ex.setOrbit(xx)
+       }
+       resetCamera() {
+         var xx;
+         null === (xx = this.opened) || void 0 === xx || xx.resetCamera()
+       }
+ ... (27 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L746-L798` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L392) · [Before (L746-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L746-L798)

```diff
-       }), [Ir]), (0, mr.useEffect)((() => () => {
-         fW()
-       }), []);
-       const hW = er.getOwnedCosmeticPacks(),
-         cW = (0, BW.e)(er.dailyDrop, hW),
-         bW = (rr, Wr) => (0, BW.f)(cW, rr, Wr),
-         GW = (0, kr.usePurchasesAllowed)(),
-         tW = (0, mr.useMemo)((() => {
-           const rr = new Map;
-           for (const Wr of gr) "characters" !== Wr && rr.set(Wr, oW(Wr, hW, GW, VW));
-           return rr
-         }), [gr, hW, GW, VW]),
-         eW = er.getPlayerRanks(),
-         IW = er === Rr.NULL_USER_CONTEXT ? "" : er.getPlayerName(),
-         vW = null !== (Wr = null !== (or = Tr.nameColour) && void 0 !== or ? or : er.getPlayerCosmetics().nameColour) && void 0 !== Wr ? Wr : Sr.e,
-         MW = (0, mr.useMemo)((() => ({
- ... (37 more removed lines; see GitHub link above)
+         return this.host
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L800-L881` → after: `L394-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L394-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L394-L395) · [Before (L800-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L800-L881)

```diff
- 
-       function iW(rr, Wr) {
-         let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         const mr = Wr === UW.current[rr],
-           xr = Tr[rr] === Wr,
-           Vr = (0, ir.x)(rr, Wr, hW),
-           Zr = !Vr && (0, BW.f)(cW, rr, Wr),
-           dr = Vr || Zr,
-           Rr = dr || mr ? [] : function(rr, Wr, or) {
-             if ("cape" === rr) {
-               const {
-                 needsSuperRankPerks: rr,
-                 rank: mr
-               } = Sr.j[Wr];
-               return [...rr && !(0, Er.c)(or) ? [Er.v.rank] : [], ...void 0 === mr || or.includes(mr) ? [] : [mr]]
-             }
- ... (66 more removed lines; see GitHub link above)
+       openMob(xx) {
+         return new ox(this.current().openMob(xx))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L883-L945` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L397-L398) · [Before (L883-L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L883-L945)

```diff
- 
-       function PW() {
-         return (0, Jr.jsxs)(Jr.Fragment, {
-           children: [!1, (0, Jr.jsx)(qr, {
-             wornOutfit: (0, pr.j)(UW.current),
-             onApply: rr => {
-               kW(rr)
-             }
-           }), (0, Jr.jsx)("div", {
-             className: "CharacterPresetsGrid",
-             children: JW.map((rr => {
-               let [Wr, or] = rr;
-               const {
-                 cosmetics: mr
-               } = or, xr = (0, zr.c)(or), Vr = (0, ir.A)(mr, hW), Zr = !Vr && function(rr, Wr) {
-                 return Object.entries(Wr).some((Wr => {
- ... (47 more removed lines; see GitHub link above)
+       openPet(xx) {
+         return new ox(this.current().openPet(xx))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L947-L998` → after: `L400-L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L400-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L400-L401) · [Before (L947-L998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L947-L998)

```diff
- 
-       function jW(rr) {
-         return (0, Jr.jsxs)(Jr.Fragment, {
-           children: [("cape" === rr || "nameColour" === rr) && !(0, Er.c)(eW) && (0, Jr.jsxs)("div", {
-             className: "CharCustomisationBodyHeader",
-             children: [(0, Jr.jsx)(Qr.k, {}), tr((0, Qr.w)(Date.now()).unlockWithKey), GW && (0, Jr.jsx)(lr.n, {
-               onClick: () => {
-                 Yr()
-               },
-               children: tr("general:getItNow")
-             })]
-           }), "characters" === rr && PW(), "emote" === rr && (0, Jr.jsx)(RW, {
-             emotes: tW.get("emote"),
-             equippedEmoteIds: (0, ir.t)(UW.current.emote, hW, bW),
-             ownedPacks: hW,
-             onUpdateLoadout: rr => {
- ... (36 more removed lines; see GitHub link above)
+       openMobLineup(xx) {
+         return new ox(this.current().openMobLineup(xx))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1000-L1071` → after: `L403-L412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L403-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L403-L412) · [Before (L1000-L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L1000-L1071)

```diff
-       return (0, Jr.jsx)("div", {
-         className: "CharCustomisationBody",
-         children: (0, Jr.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: [(0, Jr.jsx)("div", {
-             ref: pW,
-             className: "CharCustomisPartSelectorWrapper",
-             ...KW,
-             children: gr.map((rr => (0, Jr.jsxs)("section", {
-               ref: lW(rr),
-               className: Xr()("CharCustomisationSection", {
-                 CharCustomisationSectionPending: !LW(rr)
-               }),
-               children: [(0, Jr.jsxs)("h3", {
-                 className: "CharCustomisationSectionHeading SmallTextBold",
-                 children: [(0, Jr.jsx)(Or.e, {
- ... (56 more removed lines; see GitHub link above)
+       client() {
+         return this.current().client
+       }
+       sharesCharacter() {
+         return !0 === this.current().sharesCharacter
+       }
+       openCharacter(xx, Ex) {
+         return new fx(this.current().openCharacter(xx, Ex))
+       }
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1073` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L414) · [Before (L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L1073)

```diff
-   37520: (rr, Wr, or) => {
+   37555: (xx, Ex, Hx) => {
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1075` → after: `L416-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L416-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L416-L418) · [Before (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L1075)

```diff
-       d: () => Zr
+       c: () => Kx.c,
+       g: () => Bx,
+       k: () => Kx.f
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1077-L1079` → after: `L420-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L420-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L420-L431) · [Before (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L1077-L1079)

```diff
-     var mr = or(2321),
-       xr = or(1793);
-     const Vr = new class {
+     var Kx = Hx(37564);
+     class rx {
+       constructor(xx) {
+         this.load = xx, this.loaded = null, this.loading = null
+       }
+       run(xx) {
+         return null !== this.loaded ? xx(this.loaded) : (this.loading ??= this.load().then((xx => (this.loaded = xx, xx)), (xx => {
+           throw this.loading = null, xx
+         })), this.loading.then(xx))
+       }
+     }
+     class vx {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1081` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L433) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L1081)

```diff
-         this.pending = new Map, this.userContext = null, this.timer = null, this.lastSentAt = -1 / 0, this.watchingVisibility = !1
+         this.client = "js", this.sharesCharacter = !0, this.mobScene = new rx((() => Promise.all([Hx.e(97), Hx.e(132), Hx.e(101), Hx.e(98), Hx.e(100), Hx.e(102), Hx.e(99), Hx.e(324), Hx.e(305), Hx.e(304), Hx.e(104), Hx.e(238), Hx.e(130), Hx.e(293), Hx.e(241), Hx.e(154), Hx.e(204) … [truncated]
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1083-L1092` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L435-L436) · [Before (L1083-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L1083-L1092)

```diff
-       save(rr, Wr) {
-         rr !== this.userContext && this.sendHeld(), this.userContext = rr;
-         for (const [mr, xr] of Wr) this.pending.set(mr, xr);
-         if (null !== this.timer) return;
-         const or = this.lastSentAt + 1100 - Date.now();
-         or <= 0 ? this.send(rr) : (this.timer = setTimeout((() => {
-           this.sendHeld()
-         }), or), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
-           "hidden" === document.visibilityState && this.sendHeld()
-         }))))
+       openMob(xx) {
+         return this.mobScene.run((Ex => Ex.openMobPreview(xx)))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1094-L1095` → after: `L438-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L438-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L438-L439) · [Before (L1094-L1095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L1094-L1095)

```diff
-       sendHeld() {
-         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
+       openPet(xx) {
+         return this.mobScene.run((Ex => Ex.openPetPreview(xx)))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1097-L1107` → after: `L441-L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L441-L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L441-L442) · [Before (L1097-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L1097-L1107)

```diff
-       send(rr) {
-         const Wr = Array.from(this.pending, (rr => {
-           let [Wr, or] = rr;
-           return {
-             OV: Wr,
-             kV: or
-           }
-         }));
-         this.pending.clear(), this.lastSentAt = Date.now(), xr.e.updateCosmetics(rr, Wr).catch((rr => {
-           console.error("Failed to update cosmetics", rr)
-         }))
+       openMobLineup(xx) {
+         return this.mobScene.run((Ex => Ex.openMobLineupPreview(xx)))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1109` → after: `L444-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L444-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L444-L447) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L1109)

```diff
-     };
+       openCharacter(xx, Ex) {
+         return this.characterScene.run((Hx => Hx.openCharacterPreview(xx, Ex)))
+       }
+     }
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/264.js` (Changed code · before: `L1111-L1118` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-ed1d5a33ace6ad3b56ea7d25d2ed37b1c5dde7c9918537df3c8e89b9059bae42) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/264.js#L449-L450) · [Before (L1111-L1118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/264.js#L1111-L1118)

```diff
-     function Zr(rr, Wr) {
-       for (const [or, mr] of Wr) rr.setPlayerCosmetics(or, mr);
-       if (null === mr.gameBridge.latest("connectedGame").websocketUrl) Vr.save(rr, Wr);
-       else
-         for (const [or, xr] of Wr) mr.gameBridge.send("updateMyCosmetic", {
-           OV: or,
-           kV: xr
-         })
+     function Bx(xx) {
+       return Kx.f.openMobLineup(xx)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/265.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/265.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250)

#### 1. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L4-L7)

```diff
-   37609: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => xr,
-       e: () => Vr
+   40294: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       GiftOpening: () => BE
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L9-L23` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L8-L27) · [Before (L9-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L9-L23)

```diff
-     var mr = or(5606);
- 
-     function xr() {
-       if ("undefined" === typeof BroadcastChannel) return null;
-       const rr = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
-       try {
-         const Wr = new BroadcastChannel(mr.j);
-         Wr.postMessage({
-           stored: rr
-         }), Wr.close()
-       } catch {
-         return null
-       }
-       return rr
-     }
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(1391),
+       ox = Hx(25),
+       fx = Hx(1811),
+       cx = Hx(37567),
+       Tx = Hx(6412),
+       px = Hx(1772),
+       hx = Hx(1700),
+       Px = Hx(3992),
+       Zx = Hx(4537),
+       jx = Hx(3978),
+       Yx = Hx(1326),
+       Sx = Hx(5572),
+       dx = Hx(1482);
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L26-L46` → after: `L30-L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L30-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L30-L92) · [Before (L26-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L26-L46)

```diff
-       const Wr = "object" === typeof rr && null !== rr ? rr.stored : null;
-       return "string" === typeof Wr ? Wr : null
-     }
-   },
-   37607: (rr, Wr, or) => {
-     or.d(Wr, {
-       d: () => Zr,
-       f: () => xr,
-       g: () => Vr
-     });
-     var mr = or(5606);
-     async function xr(rr, Wr, or) {
-       let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
-       const Vr = Zr(await rr.getItem(mr.c, Wr));
-       if (null === Vr || xr()) return null;
-       const dr = await rr.getItem(mr.g, Wr);
- ... (5 more removed lines; see GitHub link above)
+       let {
+         wrap: Ex,
+         className: Hx,
+         rootRef: Kx,
+         bodyRef: rx,
+         lidRef: Bx,
+         seamRef: ox
+       } = xx;
+       const fx = Gx[Ex];
+       return (0, dx.jsxs)("div", {
+         className: vx()("GiftBox", `GiftBoxWrap_${Ex}`, Hx),
+         ref: Kx,
+         children: [(0, dx.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, dx.jsxs)("div", {
+           className: "GiftBoxBody",
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L50-L53` → after: `L99-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L99-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L99-L109) · [Before (L50-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L50-L53)

```diff
-     function Vr(rr) {
-       return (0, mr.q)() ? Promise.resolve(null) : xr(rr, !1, (rr => {
-         console.error("Error removing temporary texture pack: ", rr)
-       }), mr.q)
+     function Ax(xx, Ex) {
+       const [Hx] = Ex.cosmeticPacks;
+       return void 0 !== Hx ? (0, tx.h)(Hx) : Ex.superDays > 0 ? xx("paymentHistory:superRankDays", {
+         count: Ex.superDays
+       }) : Ex.hyperDays > 0 ? xx("paymentHistory:hyperRankDays", {
+         count: Ex.hyperDays
+       }) : void 0 !== Ex.seasonPassLevel ? xx("paymentHistory:seasonPassLevel", {
+         level: Ex.seasonPassLevel
+       }) : xx("paymentHistory:premiumCurrency", {
+         count: Ex.premiumCurrency
+       })
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L57-L64` → after: `L113-L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L113-L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L113-L120) · [Before (L57-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L57-L64)

```diff
-       if ("object" !== typeof rr || null === rr) return null;
-       const Wr = rr.metaData;
-       return "object" !== typeof Wr || null === Wr || "string" !== typeof Wr.id ? null : rr
-     }
-   },
-   54249: (rr, Wr, or) => {
-     function mr(rr) {
-       return null === rr.gameSource ? "player" : "customGame"
+       var Ex, Hx;
+       const {
+         t: Kx
+       } = (0, Bx.J)(), rx = (0, Rx.h)(null !== (Ex = xx.message) && void 0 !== Ex ? Ex : "");
+       return null === rx ? null : Kx(rx.key, {
+         name: xx.recipientName,
+         tier: null !== (Hx = xx.tierLabel) && void 0 !== Hx ? Hx : ""
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L75` → after: `L124-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L124-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L124-L145) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L75)

```diff
-       return "" === rr || "string" === typeof rr && xr.test(rr)
+       let {
+         gift: Ex,
+         shown: Hx
+       } = xx;
+       const {
+         t: Kx
+       } = (0, Bx.J)(), rx = bx(Ex);
+       return (0, dx.jsxs)("div", {
+         className: vx()("GiftOpeningCard", {
+           GiftOpeningCardShown: Hx
+         }),
+         children: [(0, dx.jsx)("div", {
+           className: "GiftOpeningItem SmallTextBold",
+           children: Ax(Kx, Ex.items)
+         }), null !== rx && (0, dx.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
+ ... (6 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L79-L82` → after: `L149-L156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L149-L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L149-L156) · [Before (L79-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L79-L82)

```diff
-       return "object" === typeof rr && null !== rr && ("earth" === rr.type || Object.entries(rr).every((rr => {
-         let [Wr, or] = rr;
-         return "type" === Wr || Vr(or)
-       })))
+       let {
+         gift: Ex
+       } = xx;
+       const Hx = bx(Ex);
+       return null === Hx ? null : (0, dx.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${Hx}"`
+       })
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L92-L110` → after: `L160-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L160-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L160-L199) · [Before (L92-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L92-L110)

```diff
-       var Wr, or;
-       if (rr.includes("\\") || dr.test(rr)) return !0;
-       const mr = [...rr.matchAll(Rr)];
-       return mr.length !== (null !== (Wr = null === (or = rr.match(gr)) || void 0 === or ? void 0 : or.length) && void 0 !== Wr ? Wr : 0) || !mr.every((rr => {
-         var Wr, or, mr;
-         let {
-           groups: xr
-         } = rr;
-         return function(rr) {
-           try {
-             return Xr.every((Wr => {
-               const or = new URL(rr, Wr);
-               return "data:" === or.protocol || nr.has(or.origin) || Sr.has(or.href)
-             }))
-           } catch {
-             return !1
- ... (3 more removed lines; see GitHub link above)
+       let {
+         gift: Ex,
+         preview: Hx,
+         analyticsValue: Kx,
+         onReplay: rx,
+         onClose: vx
+       } = xx;
+       const {
+         t: cx
+       } = (0, Bx.J)(), {
+         gameState: Tx
+       } = (0, ox.j)(["gameState"]), Px = !Hx && Ex.items.cosmeticPacks.length > 0 && !(0, ox.g)(Tx);
+       return (0, dx.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [Hx && (0, dx.jsxs)(px.f, {
+           className: "GiftOpeningButton",
+ ... (24 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L113-L117` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L219-L220) · [Before (L113-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L113-L117)

```diff
-     function Br(rr) {
-       var Wr, or, mr, xr, dr, Rr, gr;
-       const Xr = [...Object.values(null !== (Wr = rr.textureOverrides) && void 0 !== Wr ? Wr : {}), ...Object.values(null !== (or = rr.modelOverrides) && void 0 !== or ? or : {})],
-         nr = [...Object.values(null !== (mr = null === (xr = rr.customCss) || void 0 === xr ? void 0 : xr.fontFaces) && void 0 !== mr ? mr : {}), ...Object.values(null !== (dr = null === (Rr = rr.customCss) || void 0 === Rr ? void 0 : Rr.classStyles) && void 0 !== dr ? dr : {})]. … [truncated]
-       return !Xr.every(Vr) || !Object.values(null !== (gr = rr.skyBoxes) && void 0 !== gr ? gr : {}).every(Zr) || nr.some((rr => "string" === typeof rr && Er(rr)))
+     function gx(xx, Ex) {
+       return "sting" === xx ? Fx[Ex] : Xx[xx]
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L121-L132` → after: `L224-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L224-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L224-L386) · [Before (L121-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L121-L132)

```diff
-       if (null === rr || "player" === Wr || !Br(rr)) return rr;
-       const or = {
-         ...rr
-       };
-       return rr.textureOverrides && (or.textureOverrides = zr(rr.textureOverrides, Vr, "texture")), rr.modelOverrides && (or.modelOverrides = zr(rr.modelOverrides, Vr, "model")), rr.skyBoxes && (or.skyBoxes = zr(rr.skyBoxes, Zr, "sky")), rr.customCss && (or.customCss = function(r … [truncated]
-         const Wr = rr => zr(rr, (rr => "string" === typeof rr && !Er(rr)), "CSS"),
-           {
-             fontFaces: or,
-             classStyles: mr
-           } = Ur(rr) ? rr : {},
-           xr = {};
-         for (const [Vr, Zr] of Object.entries(Ur(mr) ? mr : {})) xr[Vr] = Wr(Zr);
+       let Hx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         Dx.e.play(gx(xx, Ex), qx[xx]).rate(Math.pow(2, 2 * Hx / 12))
+       } catch (Kx) {
+         console.warn("[gift-opening] a sound failed to play", Kx)
+       }
+     }
+     const Ix = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class lx {
+       constructor(xx, Ex) {
+         this.parts = xx, this.options = Ex, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(xx) {
+         this.phase = xx, this.options.onPhase(xx)
+       }
+       at(xx, Ex) {
+ ... (147 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L134-L135` → after: `L388-L489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L388-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L388-L489) · [Before (L134-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L134-L135)

```diff
-           fontFaces: (Array.isArray(or) ? or : []).map(Wr),
-           classStyles: xr
+           x: xx.left + xx.width / 2,
+           y: xx.top + .45 * xx.height,
+           floorY: xx.bottom
+         }
+       }
+       burst(xx) {
+         const {
+           timeline: Ex,
+           tier: Hx,
+           fx: Kx
+         } = this.options;
+         if (this.popped) return;
+         this.popped = !0, this.markOpened();
+         const rx = Ex => Math.max(0, Ex - xx),
+           vx = {
+             duration: 620,
+ ... (86 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L137` → after: `L491-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L491-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L491-L551) · [Before (L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L137)

```diff
-       }(rr.customCss)), or
+         Vx("pop", Hx), Vx("sparkle", Hx, 2);
+         const {
+           x: Bx,
+           y: ox,
+           floorY: fx
+         } = this.boxCentre();
+         null === Kx || void 0 === Kx || Kx.burst(Bx, ox, Ex.burstParticles, fx), this.at(rx(Ex.revealAt), (() => {
+           this.reveal()
+         })), this.at(rx(Ex.cardAt), (() => {
+           this.setPhase("card")
+         })), this.at(rx(Ex.buttonsAt), (() => {
+           this.setPhase("done")
+         }))
+       }
+       reveal() {
+         const {
+ ... (45 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L141` → after: `L601-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L601-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L601-L605) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L141)

```diff
-       return "object" === typeof rr && null !== rr && !Array.isArray(rr)
+       const Ex = kx[xx];
+       return {
+         ...Ex,
+         burstAt: Ex.chargeMs + Ex.hitStopMs
+       }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L145-L160` → after: `L614-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L614-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L614-L620) · [Before (L145-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L145-L160)

```diff
-       const mr = Object.entries(Ur(rr) ? rr : {}),
-         xr = mr.filter((rr => {
-           let [, or] = rr;
-           return !Wr(or)
-         }));
-       if (xr.length > 0) {
-         const rr = xr.map((rr => {
-           let [Wr] = rr;
-           return Wr
-         }));
-         console.warn(`Ignoring a custom game texture pack's ${or} files that name another site: ${rr.join(", ")}`)
-       }
-       return Object.fromEntries(mr.filter((rr => {
-         let [, or] = rr;
-         return Wr(or)
-       })))
+       const Kx = document.createElement("canvas"),
+         rx = Math.ceil(xx * Ex);
+       Kx.width = rx, Kx.height = rx;
+       const vx = Kx.getContext("2d");
+       return vx && Hx(vx, rx), {
+         image: Kx
+       }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L162-L178` → after: `L622-L663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L622-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L622-L663) · [Before (L162-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L162-L178)

```diff
-   },
-   54251: (rr, Wr, or) => {
-     or.d(Wr, {
-       c: () => Br,
-       e: () => pr,
-       f: () => Dr
-     });
-     var mr = or(707),
-       xr = or(2670),
-       Vr = or(5593),
-       Zr = or(5606),
-       dr = or(37609),
-       Rr = or(37607),
-       gr = or(54249),
-       Xr = or(42208),
-       nr = or(42200),
- ... (1 more removed lines; see GitHub link above)
+ 
+     function mx(xx, Ex) {
+       return ex(16, Ex, ((Ex, Hx) => {
+         Ex.fillStyle = xx, Ex.fillRect(.3 * Hx, 0, .4 * Hx, Hx)
+       }))
+     }
+ 
+     function Lx(xx, Ex, Hx) {
+       return ex(14, Hx, ((Hx, Kx) => {
+         Hx.fillStyle = Ex, Hx.fillRect(0, 0, Kx, Kx), Hx.fillStyle = xx, Hx.fillRect(0, 0, Kx, .35 * Kx)
+       }))
+     }
+ 
+     function Ox(xx, Ex) {
+       return ex(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, Ex, ((Ex, Hx) => {
+         const Kx = Hx / 2;
+ ... (26 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L180-L181` → after: `L665-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L665-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L665-L696) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L180-L181)

```diff
-       pack: null,
-       gameSource: null
+       classic: {
+         gravity: 1e3,
+         speed: [380, 760],
+         lifeMs: [1e3, 1500],
+         drag: .35,
+         bounce: !1,
+         flutter: !0
+       },
+       blocks: {
+         gravity: 1500,
+         speed: [320, 700],
+         lifeMs: [1100, 1500],
+         drag: .6,
+         bounce: !0,
+         flutter: !1
+       },
+ ... (16 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L184-L185` → after: `L708-L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L708-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L708-L719) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L184-L185)

```diff
-       constructor(rr) {
-         this.host = rr, this.ready = void 0, this.state = Er, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks =  … [truncated]
+       constructor(xx, Ex) {
+         var Hx, Kx, rx;
+         this.canvas = xx, this.options = Ex, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const Ex = Math.min(xx - this.lastAt, 50);
+           this.lastAt = xx, this.spawnLingering(Ex), this.step(Ex), this.draw();
+           const Hx = xx < this.embersUntil || xx < this.rainUntil;
+           this.frame = this.particles.length > 0 || Hx ? requestAnimationFrame(this.zp) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = xx.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Ex.phone ? 1.5 : 2), this.sprites = (Hx = Ex.wrap, Kx = Jx[Ex.tier], rx = this.scale, {
+           burst: ix[Hx](rx),
+           spark: Wx(Kx, rx),
+           rain: [Ox("#ffc83d", rx, 16), mx("#ffc83d", rx), mx("#fff1b8", rx)]
+         }), this.resize()
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L187-L190` → after: `L721-L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L721-L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L721-L726) · [Before (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L187-L190)

```diff
-       readyWithin(rr) {
-         return Promise.race([this.ready, new Promise((Wr => {
-           setTimeout(Wr, rr)
-         }))])
+       resize() {
+         const {
+           clientWidth: xx,
+           clientHeight: Ex
+         } = this.canvas;
+         this.canvas.width = Math.round(xx * this.scale), this.canvas.height = Math.round(Ex * this.scale)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L192-L193` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L728-L729) · [Before (L192-L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L192-L193)

```diff
-       current() {
-         return this.state
+       count(xx) {
+         return Math.round(this.options.phone ? xx / 2 : xx)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L195-L198` → after: `L731-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R731) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L731-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L731-L766) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L195-L198)

```diff
-       playerState() {
-         return {
-           pack: this.playerPack,
-           gameSource: null
+       add(xx) {
+         this.particles.push({
+           motion: "fall",
+           vx: 0,
+           VV: 0,
+           gravity: 0,
+           drag: 0,
+           rotation: Math.random() * Math.PI * 2,
+           spin: 0,
+           flutterSpeed: 0,
+           fromX: xx.x,
+           fromY: xx.y,
+           toX: xx.x,
+           toY: xx.y,
+           floorY: 1 / 0,
+           additive: !1,
+ ... (20 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L201-L203` → after: `L769-L803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L769-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L769-L803) · [Before (L201-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L201-L203)

```diff
-       onPlayerPackChange(rr) {
-         return this.ownListeners.add(rr), () => {
-           this.ownListeners.delete(rr)
+       burst(xx, Ex, Hx, Kx) {
+         const rx = zx[this.options.wrap];
+         for (let vx = 0; vx < this.count(Hx); vx++) {
+           const Hx = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             vx = Nx(rx.speed);
+           this.add({
+             sprite: Cx(this.sprites.burst),
+             x: xx + 30 * (Math.random() - .5),
+             y: Ex,
+             vx: Math.cos(Hx) * vx,
+             VV: Math.sin(Hx) * vx,
+             gravity: rx.gravity,
+             drag: rx.drag,
+             spin: 14 * (Math.random() - .5),
+             flutterSpeed: rx.flutter ? Nx([8, 16]) : 0,
+             size: Nx([.7, 1.15]),
+ ... (19 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L206-L207` → after: `L806-L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L806-L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L806-L808) · [Before (L206-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L206-L207)

```diff
-       isUsingCustomGameTexturePack(rr) {
-         return (0, nr.c)(this.state, rr)
+       linger(xx, Ex, Hx) {
+         const Kx = performance.now();
+         this.embersX = xx, this.embersUntil = Kx + Ex, this.rainUntil = Hx ? Kx + Math.min(Ex, 1800) : 0, this.wake()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L209-L210` → after: `L810-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L810-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L810-L838) · [Before (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L209-L210)

```diff
-       setGamePackConfirm(rr) {
-         this.confirmGamePack = rr
+       spawnLingering(xx) {
+         const {
+           clientWidth: Ex,
+           clientHeight: Hx
+         } = this.canvas, Kx = performance.now(), rx = (Kx < this.embersUntil ? this.count(14) : 0) + (Kx < this.rainUntil ? this.count(50) : 0);
+         for (this.spawnCarry += rx * xx / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, Kx < this.rainUntil && Math.random() < .75 ? this.add({
+           sprite: Cx(this.sprites.rain),
+           x: Math.random() * Ex,
+           y: -20,
+           vx: 60 * (Math.random() - .5),
+           VV: Nx([160, 320]),
+           gravity: 500,
+           drag: .2,
+           spin: 8 * (Math.random() - .5),
+           flutterSpeed: Nx([6, 12]),
+           size: Nx([.6, 1]),
+ ... (13 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L212-L217` → after: `L840-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L840-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L840-L842) · [Before (L212-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L212-L217)

```diff
-       subscribe(rr) {
-         return this.listeners.set(rr, null), this.ready.then((() => {
-           this.deliver(rr)
-         })), () => {
-           this.listeners.delete(rr)
-         }
+       clear() {
+         var xx;
+         this.particles.length = 0, this.embersUntil = 0, this.rainUntil = 0, null === (xx = this.context) || void 0 === xx || xx.clearRect(0, 0, this.canvas.width, this.canvas.height)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L219-L250` → after: `L844-L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L844-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L844-L861) · [Before (L219-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L219-L250)

```diff
-       async setPlayerPack(rr) {
-         const Wr = Ur(rr) ? null : rr;
-         this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(Wr), this.change({
-           pack: Wr,
-           gameSource: null
-         }, !1);
-         const or = await this.storePlayerPack(Wr);
-         return or && this.announce(), or
-       }
-       async packForGame(rr, Wr, or) {
-         let xr = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
-         await this.readyWithin(Math.max(0, (null !== or && void 0 !== or ? or : performance.now() + Xr.b) - performance.now()));
-         const Vr = ++this.picks,
-           Zr = () => this.wE || this.picks !== Vr || !xr(),
-           dr = () => {
-             this.wE || this.picks !== Vr || xr() || this.usePlayerPack()
- ... (16 more removed lines; see GitHub link above)
+       stop() {
+         this.stopped = !0, cancelAnimationFrame(this.frame), this.frame = 0, this.clear(), this.canvas.style.visibility = "hidden"
+       }
+       wake() {
+         0 !== this.frame || this.stopped || (this.lastAt = performance.now(), this.frame = requestAnimationFrame(this.zp), this.canvas.style.visibility = "visible")
+       }
+       step(xx) {
+         const Ex = xx / 1e3;
+         let Hx = 0;
+         for (const Kx of this.particles)
+           if (Kx.ageMs += xx, !(Kx.ageMs >= Kx.lifeMs)) {
+             if ("converge" === Kx.motion) {
+               const xx = Kx.ageMs / Kx.lifeMs,
+                 Ex = xx * xx * xx;
+               Kx.x = Kx.fromX + (Kx.toX - Kx.fromX) * Ex, Kx.y = Kx.fromY + (Kx.toY - Kx.fromY) * Ex
+             } else {
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L253-L289` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L883) · [Before (L253-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L253-L289)

```diff
-         }(2e4);
-         try {
-           const rr = await Promise.race([Wr.packKey(Rr), Br.passed]);
-           if (null !== rr && this.onGamePack && this.state.gameSource === rr) return void dr();
-           if (null !== rr && rr === this.skippedKey) return void(this.wE || this.picks !== Vr || this.usePlayerPack());
-           nr = null === rr ? null : await Promise.race([Nr(Rr, rr, Wr), Br.passed])
-         } catch (Dr) {
-           const rr = !this.wE && this.picks === Vr && this.holdsOtherGamePack(Rr);
-           this.host.warn(`the texture pack of ${Rr} didn't load: ${rr?"the player's own shows":"the pack in play stays"}`, Dr), rr && this.usePlayerPack(), dr(), Er = {
-             error: Dr
-           }
-         } finally {
-           Br.clear()
-         }
-         if (null !== Er) return void(Zr() || this.isUsingCustomGameTexturePack(Rr) || !await this.retryAfterFailure(Rr, Er.error) || Zr() || await this.packForGame(rr, Wr, void 0, xr));
-         if (Zr()) return void dr();
- ... (21 more removed lines; see GitHub link above)
+           xx.globalAlpha = 1, xx.globalCompositeOperation = "source-over"
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L292` → after: `L886-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L886-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L886-L907) · [Before (L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L292)

```diff
-       async retryAfterFailure(rr, Wr) {
+     }
+     var xE = Hx(3960),
+       EE = Hx(1884),
+       HE = Hx(1891),
+       KE = Hx(3052);
+     var rE = Hx(4631);
+     const vE = 5e3;
+ 
+     function BE(xx) {
+       let {
+         request: Ex
+       } = xx;
+       const {
+         t: Hx
+       } = (0, Bx.J)(), {
+         userContext: rx
+ ... (6 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L294-L299` → after: `L909-L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L909-L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L909-L965) · [Before (L294-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L294-L299)

```diff
-         const mr = null === (or = this.confirmGamePack) || void 0 === or ? void 0 : or.failed;
-         if (void 0 === mr) return !1;
-         try {
-           return await mr(rr, Wr)
-         } catch (Wr) {
-           return this.host.warn(`the texture pack failure prompt of ${rr} failed: the pack is skipped`, Wr), !1
+         const Hx = yx.l.find((Ex => Ex.id === xx));
+         return null !== (Ex = null === Hx || void 0 === Hx ? void 0 : Hx.id) && void 0 !== Ex ? Ex : "classic"
+       }(Gx.wrap), bx = (Fx = Gx.gems) >= Ux[3] ? 3 : Fx >= Ux[2] ? 2 : 1;
+       var Fx;
+       const Xx = `${Ax}:t${bx}`,
+         [qx] = (0, Kx.useState)((() => function(xx, Ex) {
+           const [Hx] = xx.cosmeticPacks;
+           let Kx = null;
+           if ((0, xE.d)(xx) ? Kx = "rank" : void 0 === Hx && xx.premiumCurrency > 0 && (Kx = "gems"), void 0 === Hx) return {
+             cosmetics: Ex,
+             badge: Kx
+           };
+           const rx = (0, EE.d)(Hx),
+             vx = void 0 === rx ? void 0 : HE.b[rx];
+           if (void 0 !== vx) return {
+             cosmetics: vx.cosmetics,
+ ... (41 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L301-L311` → after: `L967-L1169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R967) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L967-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L967-L1169) · [Before (L301-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L301-L311)

```diff
-       }
-       async readPlayerPack() {
-         let rr = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (null !== rr && this.ownAnnouncements.delete(rr)) return;
-         await this.ready;
-         const Wr = this.ownChanges;
-         let or;
-         try {
-           or = await this.host.store.getItem(Zr.b, !0)
-         } catch (xr) {
-           return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", xr)
+       }), []), (0, Kx.useEffect)((() => {
+         const xx = (0, rE.b)(),
+           Hx = Nx.canvas.current,
+           Kx = Hx && !xx ? new sx(Hx, {
+             wrap: Ax,
+             tier: bx,
+             phone: tx
+           }) : null,
+           rx = () => {
+             null === Kx || void 0 === Kx || Kx.resize()
+           };
+         window.addEventListener("resize", rx),
+           function(xx) {
+             for (const Ex of ["wobble", "pop", "sparkle", "sting"]) Dx.e.preload(gx(Ex, xx))
+           }(bx), Ix("arrive");
+         const vx = new lx({
+ ... (187 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L320-L321` → after: `L1172-L1229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1172-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L1172-L1229) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L320-L321)

```diff
-       joinedWithout() {
-         this.picks++
+   },
+   40309: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => rx
+     });
+     var Kx = Hx(3130);
+ 
+     function rx(xx) {
+       return xx === (0, Kx.e)().XM ? (0, Kx.e)().gM : xx
+     }
+   },
+   40301: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       e: () => Qx
+     });
+     var Kx = Hx(12032),
+ ... (42 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L323-L324` → after: `L1231-L1295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1231-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L1231-L1295) · [Before (L323-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L323-L324)

```diff
-       dispose() {
-         this.wE = !0, this.listeners.clear()
+       play() {
+         let xx = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
+         const Ex = this._howl.play(Bx.d);
+         xx && this._howl.loop(!0, Ex);
+         let Hx = 1;
+         this._howl.volume(this._volumeMultiplier.getTotalMultipliedVal(), Ex);
+         const Kx = {
+           stop: () => {
+             var xx;
+             return null === (xx = this.liveHowl()) || void 0 === xx || xx.stop(Ex), Kx
+           },
+           fade: (xx, Hx, rx) => {
+             var vx;
+             return null === (vx = this.liveHowl()) || void 0 === vx || vx.fade(xx, Hx, rx, Ex), Kx
+           },
+           rate: xx => {
+ ... (49 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L326-L347` → after: `L1297-L1305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1297-L1305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L1297-L1305) · [Before (L326-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L326-L347)

```diff
-       async readStored() {
-         const {
-           store: rr,
-           warn: Wr
-         } = this.host;
-         await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Rr.f)(rr, !0, (rr => {
-           Wr("the custom game's texture pack wasn't removed from storage", rr)
-         })).then((rr => {
-           this.takeOneShot(rr)
-         }), (rr => {
-           Wr("the custom game's texture pack didn't read: the player's own shows", rr)
-         })), rr.getItem(Zr.b, !0).then((rr => {
-           this.takeStoredOwn(rr)
-         }), (rr => {
-           Wr("the stored texture pack didn't read: the default pack shows", rr), this.takeStoredOwn(null)
-         }))]), this.update()
- ... (6 more removed lines; see GitHub link above)
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, Bx.e)(this._howl, (() => {
+           this._unloaded = !0
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L350-L352` → after: `L1308-L1327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1308-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L1308-L1327) · [Before (L350-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L350-L352)

```diff
-       takeStoredOwn(rr) {
-         if (this.playerPicked || this.wE) return;
-         if (this.ownChanges++, this.setOwn(zr(rr)), this.onGamePack) return;
+       setGlobalVolume(xx) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", xx), this._howl.volume(xx)
+       }
+       _setPannerAttr(xx) {
+         let {
+           id: Ex,
+           coneInnerAngle: Hx = 360,
+           coneOuterAngle: Kx = 360,
+           coneOuterGain: rx = 0,
+           distanceModel: vx = "inverse",
+           maxDistance: Bx = 1e3,
+           panningModel: ox = "HRTF",
+           refDistance: fx = Px.d,
+           rolloffFactor: cx = 1
+         } = xx;
+         const Tx = this.liveHowl();
+ ... (4 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L354-L355` → after: `L1329-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1329-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L1329-L1336) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L354-L355)

```diff
-           pack: this.playerPack,
-           gameSource: null
+           coneInnerAngle: Hx,
+           coneOuterAngle: Kx,
+           coneOuterGain: rx,
+           distanceModel: vx,
+           maxDistance: Bx,
+           panningModel: ox,
+           refDistance: fx,
+           rolloffFactor: cx
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L357-L386` → after: `L1338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L1338) · [Before (L357-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L357-L386)

```diff
-         0 === this.changes ? this.state = Wr : this.change(Wr, !1)
-       }
-       async update() {
-         const rr = this.playerPack,
-           Wr = null === rr || void 0 === rr ? void 0 : rr.metaData.id;
-         if (!rr || !Wr || !this.host.fetchLatest || Wr === xr.d || Wr === xr.p.CUSTOM) return;
-         const or = xr.q[Wr];
-         if (void 0 === or || rr.metaData.version >= or) return;
-         let mr;
-         try {
-           mr = zr(await this.host.fetchLatest(Wr))
-         } catch (Vr) {
-           return void this.host.warn(`texture pack ${Wr} didn't update to version ${or}`, Vr)
-         }
-         null === mr || this.wE || this.playerPack !== rr || (this.ownChanges++, this.setOwn(mr), this.onGamePack || this.change({
-           pack: mr,
- ... (14 more removed lines; see GitHub link above)
+         Tx.pannerAttr(px, Ex)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L388-L399` → after: `L1340-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1340-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L1340-L1346) · [Before (L388-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L388-L399)

```diff
-       usePlayerPack() {
-         this.onGamePack && this.change({
-           pack: this.playerPack,
-           gameSource: null
-         }, !1)
-       }
-       async storePlayerPack(rr) {
-         try {
-           return null === rr ? (await this.host.store.removeItem(Zr.b), !0) : await this.host.store.setItem(Zr.b, rr)
-         } catch (Wr) {
-           return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", Wr), !1
-         }
+     }
+     const Qx = new class {
+       constructor() {
+         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Yx.c, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Zx.l.subscribe("appManagerUpdated|soundVolume", (xx => {
+           const Ex = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
+           for (const Hx of Ex) Hx.setGlobalVolume(xx)
+         }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L401-L404` → after: `L1348-L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1348-L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L1348-L1360) · [Before (L401-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L401-L404)

```diff
-       change(rr, Wr) {
-         if (!this.wE) {
-           this.changes++, this.onGamePack = Wr, this.state = rr;
-           for (const rr of [...this.listeners.keys()]) this.deliver(rr)
+       play(xx, Ex) {
+         var Hx;
+         let vx, Bx = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Hx = (0, hx.e)()) || void 0 === Hx ? void 0 : Hx.gM,
+           ox = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Px.b,
+           fx = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Px.d,
+           Tx = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
+         var Zx;
+         (0, hx.e)() ? vx = !!Array.isArray(Bx) || (0, cx.e)(Bx) !== (null === (Zx = (0, hx.e)()) || void 0 === Zx ? void 0 : Zx.gM): vx = !1;
+         const jx = (0, Kx.k)(xx),
+           Sx = this.loadSound(vx ? this.spatialSounds : this.stereoSounds, xx);
+         if (!vx) {
+           const xx = Sx.play(Tx);
+           return xx.setRelativeVolume(Ex), xx
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L407-L413` → after: `L1399-L1413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1399-L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L1399-L1413) · [Before (L407-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L407-L413)

```diff
-       deliver(rr) {
-         if (!this.wE && this.listeners.has(rr) && this.listeners.get(rr) !== this.state) {
-           this.listeners.set(rr, this.state);
-           try {
-             rr(this.state)
-           } catch (Wr) {
-             this.host.warn("a texture pack listener threw", Wr)
+       preloadAtIdle(xx) {
+         let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Gx.e;
+         const Hx = xx.filter((xx => !this.idlePreloads.has(xx)));
+         for (const rx of Hx) this.idlePreloads.add(rx);
+         const Kx = this.idlePreloadGeneration;
+         (0, dx.d)(Hx, {
+           ...Ex,
+           SK: () => Kx !== this.idlePreloadGeneration,
+           fetchFile: xx => {
+             this.idlePreloads.delete(xx);
+             try {
+               return this.preload(xx), Promise.resolve()
+             } catch (Ex) {
+               return Promise.reject(Ex)
+             }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/265.js` (Changed code · before: `L417-L430` → after: `L1427-L1437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250R1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-8247f614f919bd87d4c472f4d12a667ff83f1b69cc48adba4cd108d63457b250) · [After (L1427-L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/265.js#L1427-L1437) · [Before (L417-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/265.js#L417-L430)

```diff
-     }
-     async function Nr(rr, Wr, or) {
-       const mr = (0, Rr.d)(await or.fetchPack(Wr));
-       if (null !== mr) return {
-         pack: mr,
-         key: Wr
-       };
-       const xr = await or.packKey(rr);
-       if (null === xr) return null;
-       const Vr = (0, Rr.d)(await or.fetchPack(xr));
-       if (null === Vr) throw new Error(`no texture pack at ${xr}`);
-       return {
-         pack: Vr,
-         key: xr
+       makeSound(xx, Ex) {
+         (0, Gx.h)(Ex);
+         const Hx = new bx(Ex);
+         return Hx.setGlobalVolume(jx.d.get("soundVolume")), xx[Ex] = Hx, Hx
+       }
+       freeSoundsAfterGame() {
+         (0, ux.e)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const xx of [this.stereoSounds, this.spatialSounds])
+           for (const [Ex, Hx] of Object.entries(xx)) !Sx.e.has((0, Kx.k)(Ex)) && Hx.loaded() && (Hx.unloadOnceIdle(), delete xx[Ex])
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/266.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/266.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927)

#### 1. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L4` → after: `L4-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L4-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/266.js#L4-L396) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/266.js#L4)

```diff
-   37626: (rr, Wr, or) => {
+   40288: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => KE
+     });
+     var Kx = Hx(76);
+     const rx = "newPlayerDeal",
+       vx = 36e5,
+       Bx = [4, 12, 20, 20, 30];
+     const ox = 12 * vx;
+ 
+     function fx(xx) {
+       return xx - ox
+     }
+ 
+     function cx(xx, Ex, Hx) {
+       const Kx = fx(Hx);
+ ... (377 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L8-L16` → after: `L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/266.js#L399) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/266.js#L8-L16)

```diff
-       h: () => zr,
-       l: () => Zr,
-       m: () => dr,
-       n: () => Vr,
-       q: () => Ur,
-       t: () => Sr,
-       w: () => Er,
-       A: () => Rr,
-       C: () => nr
+       g: () => Sx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L18-L84` → after: `L401-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L401-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/266.js#L401-L632) · [Before (L18-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/266.js#L18-L84)

```diff
-     const mr = 1179937895,
-       xr = 1313821514;
-     class Vr extends Error {
-       constructor(rr) {
-         super(`GLB refused: it ${rr}`), this.reason = rr, this.name = "GlbRefused"
-       }
-     }
-     class Zr extends Error {
-       constructor(rr) {
-         super(rr), this.name = "GlbError"
-       }
-     }
-     class dr extends Zr {
-       constructor(rr, Wr, or) {
-         super(`fetching ${rr} failed: ${0===Wr?or:`${Wr} ${or}`}`), this.status = Wr
-       }
- ... (51 more removed lines; see GitHub link above)
+     Hx(37583);
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(1391),
+       ox = Hx(1475),
+       fx = Hx(1772),
+       cx = Hx(4338),
+       Tx = Hx(1700),
+       px = Hx(3992),
+       hx = Hx(4634),
+       Px = Hx(2982),
+       Zx = Hx(1482);
+ 
+     function jx(xx) {
+       let {
+ ... (216 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L86-L206` → after: `L634-L665`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L634-L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/266.js#L634-L665) · [Before (L86-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/266.js#L86-L206)

```diff
-         json: dr,
-         bin: Nr,
-         fileBytes: or.byteLength
-       }
-     }
- 
-     function Sr(rr) {
-       const Wr = rr.slice(rr.indexOf(",") + 1),
-         or = Uint8Array.fromBase64;
-       if (or) return or(Wr).buffer;
-       const mr = atob(Wr),
-         xr = new Uint8Array(mr.length);
-       for (let Vr = 0; Vr < mr.length; Vr++) xr[Vr] = mr.charCodeAt(Vr);
-       return xr.buffer
-     }
-     async function Er(rr) {
- ... (105 more removed lines; see GitHub link above)
+         purchaseUnderWay: ox,
+         notice: cx,
+         needsLogin: Zx,
+         buyPack: function(Ex, vx) {
+           (0, Yx.H)("new_player_deal.buy", (0, dx.b)(Ex.arm, xx, vx.pack.packageId)), null === Px ? Tx(function(xx) {
+             return {
+               sku: xx.pack.packageId,
+               tier: xx.tier,
+               amount: xx.pack.gems,
+               bonusPercent: 0,
+               package: xx.package
+             }
+           }(vx), null, "newPlayerDeal", {
+             followPending: !1
+           }).then((xx => {
+             ! function(xx, Ex, Hx) {
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L208-L261` → after: `L667-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L667-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/266.js#L667-L668) · [Before (L208-L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/266.js#L208-L261)

```diff
-             },
-             Vr = rr();
-           for (let Zr = 0; Zr < Vr; Zr++) rr(), xr();
-           xr()
-         }(nr, (Wr => {
-           if (or + Wr > rr.byteLength) throw new RangeError("past the stream");
-           or += Wr
-         }), mr);
-         const Ur = Sr < 2 ? xr : nr;
-         if (Er === Zr) return {
-           faces: 0,
-           vertices: xr(),
-           minor: Sr
-         };
-         if (Er !== dr) return null;
-         if (Br === Rr) {
- ... (38 more removed lines; see GitHub link above)
+             }(xx, Hx, vx)
+           })) : Zx ? rx(vx.pack.packageId, null) : ax((0, Yx.c)(Hx), vx)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/266.js` (Changed code · before: `L264-L309` → after: `L671-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-c92f9d43770d0fc46cdd1c099ce45838b28e19c096a0c0ebcb22d4ea345b9927) · [After (L671-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/266.js#L671-L673) · [Before (L264-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/266.js#L264-L309)

```diff
-       return null
-     }
-     const Er = "has a Draco stream whose counts don't match its accessors",
-       Br = "has a Draco stream too old to decode: export it again";
- 
-     function Nr(rr) {
-       var Wr;
-       return null !== (Wr = rr.name) && void 0 !== Wr ? Wr : rr.fromFolderName || rr.id
-     }
- 
-     function Ur(rr, Wr, or) {
-       return `Texture pack "${rr}": model "${Wr}" was not loaded because it ${or}. The default model is used instead.`
-     }
- 
-     function zr(rr, Wr, or) {
-       let {
- ... (30 more removed lines; see GitHub link above)
+     }
+   },
+   37583: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/267.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/267.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/267.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/267.js#L4)

```diff
-   37619: (rr, Wr, or) => {
+   37593: (xx, Ex, Hx) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L6-L8` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/267.js#L6) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/267.js#L6-L8)

```diff
-       e: () => kr,
-       g: () => Or,
-       j: () => wr
+       c: () => Kx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/267.js` (Changed code · before: `L10-L396` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-465464e980e01b2ca78ea007957fbd03e3c06d133dfdc3cc63840340d40f6e3c) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/267.js#L8) · [Before (L10-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/267.js#L10-L396)

```diff
-     var mr = or(37626);
-     const xr = {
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
-       },
-       Vr = {
-         items: 1024,
-         perFile: 1024,
- ... (371 more removed lines; see GitHub link above)
+     const Kx = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/268.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/268.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813)

#### 1. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L3` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L2) · [Before (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L3)

```diff
- export const ids = [268];
+ export const ids = [267, 268];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L5-L8` → after: `L4-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L4-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L4-L18) · [Before (L5-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L5-L8)

```diff
-   40835: (rr, Wr, or) => {
-     function mr() {
-       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
-     }
+   40207: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       b: () => Yx,
+       e: () => Px,
+       h: () => jx
+     });
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(4199),
+       Bx = Hx(40217),
+       ox = Hx(40228),
+       fx = Hx(1391),
+       cx = Hx(40215),
+       Tx = Hx(40225),
+       px = Hx(1482);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L11` → after: `L21-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L21-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L21-L39) · [Before (L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L11)

```diff
-       return rr instanceof Uint8Array && (!mr() || !Buffer.isBuffer(rr))
+       let {
+         achievementKey: Ex,
+         unlockedAt: Hx
+       } = xx;
+       const {
+         t: Kx,
+         selectedLanguage: rx
+       } = (0, fx.J)(), ox = (0, vx.i)(Ex), hx = Bx.c.getDefinition(Ex);
+       if (!ox || !hx) return null;
+       const Px = null === Hx ? hx.title : `${hx.title}\n${Kx("achievements:unlockedOn",{date:(0,Tx.c)(rx.code,Hx)})}`;
+       return (0, px.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: Px,
+         children: (0, px.jsx)(cx.e, {
+           scope: ox.scope,
+           id: ox.name,
+ ... (3 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L15` → after: `L43-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L43-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L43-L68) · [Before (L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L15)

```diff
-       return rr instanceof ArrayBuffer
+       var Ex;
+       let {
+         unlock: Hx,
+         onPick: Kx
+       } = xx;
+       const {
+         t: rx
+       } = (0, fx.J)(), vx = null === Hx.achKey ? null : Bx.c.getDefinition(Hx.achKey);
+       if (null !== Hx.achKey && !vx) return null;
+       const ox = null !== Hx.achKey ? (0, px.jsx)(hx, {
+         achievementKey: Hx.achKey,
+         unlockedAt: Hx.achUnlockedAt
+       }) : (0, px.jsx)("span", {
+         className: "UnlockedAchievementIcon",
+         title: rx("achievements:secretTitle"),
+         children: (0, px.jsx)(Zx, {
+ ... (10 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L19-L105` → after: `L72-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L72-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L72-L80) · [Before (L19-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L19-L105)

```diff
-       return !!mr() && Buffer.isBuffer(rr)
-     }
-     var dr = or(40844).d,
-       Rr = or(40851).e,
-       gr = "Argument compressed must be type of ArrayBuffer, Buffer, or Uint8Array";
-     Wr.c = function(rr) {
-       if (!xr(rr) && !Vr(rr) && !Zr(rr)) throw new TypeError(gr);
-       var Wr = !1,
-         or = !1;
-       xr(rr) ? Wr = !0 : Vr(rr) && (or = !0, rr = new Uint8Array(rr));
-       var mr, dr, Xr, nr = new Rr(rr),
-         Sr = nr.maxCompressedLength();
-       if (Wr ? (mr = new Uint8Array(Sr), Xr = nr.compressToBuffer(mr)) : or ? (mr = new ArrayBuffer(Sr), dr = new Uint8Array(mr), Xr = nr.compressToBuffer(dr)) : (mr = Buffer.alloc(Sr), Xr = nr.compressToBuffer(mr)), !mr.slice) {
-         var Er = new Uint8Array(Array.prototype.slice.call(mr, 0, Xr));
-         if (Wr) return Er;
-         if (or) return Er.buffer;
- ... (71 more removed lines; see GitHub link above)
+       let {
+         scope: Ex
+       } = xx;
+       return (0, px.jsx)(cx.e, {
+         scope: Ex,
+         id: "",
+         locked: !1,
+         hidden: !0
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L109` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L84) · [Before (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L109)

```diff
-       this.array = rr
+       return Bx.c.getKnownKeys(xx)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L131-L134` → after: `L87-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L87-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L87-L144) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L131-L134)

```diff
-     function mr(rr, Wr, or, mr, xr) {
-       var Vr;
-       for (Vr = 0; Vr < xr; Vr++) or[mr + Vr] = rr[Wr + Vr]
-     }
+     function Yx(xx) {
+       let {
+         showcase: Ex,
+         compact: Hx = !1,
+         showsEmptySlots: Kx = !1,
+         onPick: vx
+       } = xx;
+       const fx = jx(Ex);
+       return (0, px.jsx)("div", {
+         className: rx()("AchievementShowcaseBanner", {
+           Compact: Hx
+         }),
+         children: Array.from({
+           length: Kx ? ox.f : fx.length
+         }, ((xx, Ex) => {
+           const Kx = Ex < fx.length ? fx[Ex] : null,
+ ... (42 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L136-L138` → after: `L146-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L146-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L146-L153) · [Before (L136-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L136-L138)

```diff
-     function xr(rr, Wr, or, mr) {
-       var xr;
-       for (xr = 0; xr < mr; xr++) rr[Wr + xr] = rr[Wr - or + xr]
+     function px(xx) {
+       let {
+         player: Ex
+       } = xx;
+       const Hx = (0, fx.h)((0, fx.b)(Ex));
+       return "loaded" === Hx.status && null !== Hx.response.achView && (0, cx.t)(Hx.response.achView, !1) ? (0, Tx.jsx)(hx, {
+         view: Hx.response.achView
+       }) : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L142-L199` → after: `L157-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L157-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L157-L184) · [Before (L142-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L142-L199)

```diff
-       this.array = rr, this.pos = 0
-     }
-     Vr.prototype.readUncompressedLength = function() {
-       for (var rr, Wr, or = 0, mr = 0; mr < 32 && this.pos < this.array.length;) {
-         if (rr = this.array[this.pos], this.pos += 1, (Wr = 127 & rr) << mr >>> mr !== Wr) return -1;
-         if (or |= Wr << mr, rr < 128) return or;
-         mr += 7
-       }
-       return -1
-     }, Vr.prototype.uncompressToBuffer = function(rr) {
-       for (var Wr, Vr, Zr, dr, Rr = this.array, gr = Rr.length, Xr = this.pos, nr = 0; Xr < Rr.length;)
-         if (Wr = Rr[Xr], Xr += 1, 0 === (3 & Wr)) {
-           if ((Vr = 1 + (Wr >>> 2)) > 60) {
-             if (Xr + 3 >= gr) return !1;
-             Zr = Vr - 60, Vr = 1 + ((Vr = Rr[Xr] + (Rr[Xr + 1] << 8) + (Rr[Xr + 2] << 16) + (Rr[Xr + 3] << 24)) & or[Zr]), Xr += Zr
-           }
- ... (42 more removed lines; see GitHub link above)
+       var Ex;
+       let {
+         view: Hx
+       } = xx;
+       const {
+         t: fx,
+         selectedLanguage: cx
+       } = (0, rx.J)();
+       if (!Kx.e && 0 === Hx.achShowcase.length) return null;
+       const px = (0, Kx.i)(null !== (Ex = Hx.achXp) && void 0 !== Ex ? Ex : 0);
+       return (0, Tx.jsxs)("div", {
+         className: "ProfileCardAchievements",
+         children: [Kx.e && (0, Tx.jsxs)("span", {
+           className: "ProfileCardAchievementsLevel SmallTextBold",
+           title: (0, ox.K)(fx, cx.code, px),
+           style: {
+ ... (12 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L202` → after: `L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L187) · [Before (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L202)

```diff
-   41006: (rr, Wr, or) => {
+   40241: (xx, Ex, Hx) => {
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L208-L368` → after: `L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L192) · [Before (L208-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L208-L368)

```diff
-       o: () => Zr,
-       s: () => Br
-     });
-     var mr = or(41014);
-     const xr = [96e3, 88200, 64e3, 48e3, 44100, 32e3, 24e3, 22050, 16e3, 12e3, 11025, 8e3, 7350],
-       Vr = [-1, 1, 2, 3, 4, 5, 6, 8],
-       Zr = rr => {
-         if (!rr || rr.byteLength < 2) throw new TypeError("AAC description must be at least 2 bytes long.");
-         const Wr = new mr.c(rr),
-           or = dr(Wr),
-           {
-             frequencyIndex: xr,
-             sampleRate: Zr
-           } = Rr(Wr),
-           gr = Wr.readBits(4);
-         let Xr = null;
- ... (145 more removed lines; see GitHub link above)
+       q: () => cx,
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L370-L392` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L194) · [Before (L370-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L370-L392)

```diff
-       w: () => BW,
-       x: () => zr,
-       A: () => Dr,
-       B: () => ir,
-       E: () => Lr,
-       H: () => tr,
-       J: () => sr,
-       P: () => Jr,
-       N: () => pr,
-       Q: () => Ar,
-       T: () => Br,
-       U: () => Cr,
-       W: () => vr,
-       X: () => Sr,
-       Y: () => Er,
-       _: () => Pr,
- ... (7 more removed lines; see GitHub link above)
+       t: () => ox
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L394-L2873` → after: `L196-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L196-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L196-L201) · [Before (L394-L2873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L394-L2873)

```diff
-     var mr = or(41020),
-       xr = or(40988),
-       Vr = or(41036);
-     const Zr = [48e3, 44100, 32e3],
-       dr = [24e3, 22050, 16e3];
-     var Rr, gr, Xr = or(41014),
-       nr = or(41043);
-     ! function(rr) {
-       rr[rr.NON_IDR_SLICE = 1] = "NON_IDR_SLICE", rr[rr.SLICE_DPA = 2] = "SLICE_DPA", rr[rr.SLICE_DPB = 3] = "SLICE_DPB", rr[rr.SLICE_DPC = 4] = "SLICE_DPC", rr[rr.IDR = 5] = "IDR", rr[rr.SEI = 6] = "SEI", rr[rr.SPS = 7] = "SPS", rr[rr.PPS = 8] = "PPS", rr[rr.AUD = 9] = "AUD", rr … [truncated]
-     }(Rr || (Rr = {})),
-     function(rr) {
-       rr[rr.RASL_N = 8] = "RASL_N", rr[rr.RASL_R = 9] = "RASL_R", rr[rr.BLA_W_LP = 16] = "BLA_W_LP", rr[rr.RSV_IRAP_VCL23 = 23] = "RSV_IRAP_VCL23", rr[rr.VPS_NUT = 32] = "VPS_NUT", rr[rr.SPS_NUT = 33] = "SPS_NUT", rr[rr.PPS_NUT = 34] = "PPS_NUT", rr[rr.AUD_NUT = 35] = "AUD_NUT",  … [truncated]
-     }(gr || (gr = {}));
-     const Sr = function*(rr) {
-         let Wr = 0,
-           or = -1;
- ... (2464 more removed lines; see GitHub link above)
+     var Kx = Hx(40217),
+       rx = Hx(4202),
+       vx = Hx(4199);
+ 
+     function Bx(xx) {
+       return xx.achRecent.length > 0 || xx.achSets.some((xx => xx.achUnlocked > 0))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L2875-L2890` → after: `L203-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L203-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L203-L206) · [Before (L2875-L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L2875-L2890)

```diff
-   },
-   40994: (rr, Wr, or) => {
-     or.d(Wr, {
-       b: () => Vr,
-       c: () => Rr,
-       d: () => xr,
-       f: () => dr,
-       j: () => Zr,
-       k: () => gr
-     });
-     var mr = or(40988);
-     class xr {
-       constructor(rr, Wr) {
-         if (this.data = rr, this.mimeType = Wr, !(rr instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if ("string" !== typeof Wr) throw new TypeError("mimeType must be a string.")
-       }
+ 
+     function ox(xx, Ex) {
+       var Hx;
+       return Ex || (null !== (Hx = xx.achXp) && void 0 !== Hx ? Hx : 0) > 0 || Bx(xx)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L2892-L2897` → after: `L208-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L208-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L208-L224) · [Before (L2892-L2897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L2892-L2897)

```diff
-     class Vr {
-       constructor(rr, Wr, or, mr) {
-         if (this.data = rr, this.mimeType = Wr, this.name = or, this.description = mr, !(rr instanceof Uint8Array)) throw new TypeError("data must be a Uint8Array.");
-         if (void 0 !== Wr && "string" !== typeof Wr) throw new TypeError("mimeType, when provided, must be a string.");
-         if (void 0 !== or && "string" !== typeof or) throw new TypeError("name, when provided, must be a string.");
-         if (void 0 !== mr && "string" !== typeof mr) throw new TypeError("description, when provided, must be a string.")
+ 
+     function fx(xx) {
+       let Ex = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kx.c;
+       const Hx = [],
+         Bx = [];
+       let ox = 0;
+       for (const Kx of xx) {
+         const xx = Ex.getDefinition(Kx);
+         xx && (Ex.isClaimableIn(Kx, []) ? (Hx.push(Kx), ox += (0, rx._)(xx)) : Bx.push((0, vx.i)(Kx).scope))
+       }
+       if (0 === Hx.length && 0 === Bx.length) return null;
+       const fx = new Set(Bx);
+       return {
+         keys: Hx,
+         xp: ox,
+         inGames: Bx.length,
+ ... (1 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L2900-L2952` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L227) · [Before (L2900-L2952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L2900-L2952)

```diff
-     const Zr = rr => {
-         if (!rr || "object" !== typeof rr) throw new TypeError("tags must be an object.");
-         if (void 0 !== rr.title && "string" !== typeof rr.title) throw new TypeError("tags.title, when provided, must be a string.");
-         if (void 0 !== rr.description && "string" !== typeof rr.description) throw new TypeError("tags.description, when provided, must be a string.");
-         if (void 0 !== rr.artist && "string" !== typeof rr.artist) throw new TypeError("tags.artist, when provided, must be a string.");
-         if (void 0 !== rr.album && "string" !== typeof rr.album) throw new TypeError("tags.album, when provided, must be a string.");
-         if (void 0 !== rr.albumArtist && "string" !== typeof rr.albumArtist) throw new TypeError("tags.albumArtist, when provided, must be a string.");
-         if (void 0 !== rr.trackNumber && (!Number.isInteger(rr.trackNumber) || rr.trackNumber <= 0)) throw new TypeError("tags.trackNumber, when provided, must be a positive integer.");
-         if (void 0 !== rr.tracksTotal && (!Number.isInteger(rr.tracksTotal) || rr.tracksTotal <= 0)) throw new TypeError("tags.tracksTotal, when provided, must be a positive integer.");
-         if (void 0 !== rr.discNumber && (!Number.isInteger(rr.discNumber) || rr.discNumber <= 0)) throw new TypeError("tags.discNumber, when provided, must be a positive integer.");
-         if (void 0 !== rr.discsTotal && (!Number.isInteger(rr.discsTotal) || rr.discsTotal <= 0)) throw new TypeError("tags.discsTotal, when provided, must be a positive integer.");
-         if (void 0 !== rr.genre && "string" !== typeof rr.genre) throw new TypeError("tags.genre, when provided, must be a string.");
-         if (void 0 !== rr.date && (!(rr.date instanceof Date) || Number.isNaN(rr.date.getTime()))) throw new TypeError("tags.date, when provided, must be a valid Date.");
-         if (void 0 !== rr.beatsPerMinute && (!Number.isInteger(rr.beatsPerMinute) || rr.beatsPerMinute <= 0)) throw new TypeError("tags.beatsPerMinute, when provided, must be a positive integer.");
-         if (void 0 !== rr.lyrics && "string" !== typeof rr.lyrics) throw new TypeError("tags.lyrics, when provided, must be a string.");
-         if (void 0 !== rr.images) {
- ... (37 more removed lines; see GitHub link above)
+ 
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L2954` → after: `L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L229) · [Before (L2954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L2954)

```diff
-       if (!rr) throw new Error("Assertion failed.")
+       return xx.achSets.filter((xx => xx.achScope !== rx.eb && xx.achUnlocked > 0)).sort(((xx, Ex) => Ex.achUnlocked - xx.achUnlocked || Ex.achUnlocked / Ex.achTotal - xx.achUnlocked / xx.achTotal))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L2956-L3317` → after: `L231-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L231-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L231-L234) · [Before (L2956-L3317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L2956-L3317)

```diff
-     or.d(Wr, {
-       $: () => Tr,
-       $c: () => tW,
-       A: () => yr,
-       Ab: () => cr,
-       Bc: () => WW,
-       Dd: () => fW,
-       E: () => CW,
-       Eb: () => SW,
-       Fb: () => BW,
-       Fc: () => Ir,
-       Fd: () => IW,
-       H: () => aW,
-       Hc: () => pr,
-       I: () => Mr,
-       Ib: () => XW,
- ... (346 more removed lines; see GitHub link above)
+     const Tx = 4;
+ 
+     function px(xx) {
+       return xx > Tx + 1 ? Tx : xx
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L3319-L3551` → after: `L236-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L236-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L236-L238) · [Before (L3319-L3551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L3319-L3551)

```diff
-     let dW = null;
-     const RW = () => null !== dW ? dW : dW = !("undefined" === typeof navigator || !(navigator.vendor?.match(/apple/i) || /AppleWebKit/.test(navigator.userAgent) && !/Chrome/.test(navigator.userAgent) || /\b(iPad|iPhone|iPod)\b/.test(navigator.userAgent)));
-     let gW = null;
-     const XW = () => null !== gW ? gW : gW = "undefined" !== typeof navigator && navigator.userAgent?.includes("Firefox");
-     let nW = null;
-     const SW = () => null !== nW ? nW : nW = !("undefined" === typeof navigator || !navigator.vendor?.includes("Google Inc") && !/Chrome/.test(navigator.userAgent));
-     const EW = rr => "undefined" === typeof globalThis.isSecureContext || globalThis.isSecureContext ? `${rr} is not available in this environment.` : `${rr} is not available in this environment; this may be because this page is running in an insecure context. Try serving your pa … [truncated]
-       BW = rr => rr instanceof DOMException && "QuotaExceededError" === rr.name && /reclaimed/i.test(rr.message),
-       NW = (async () => {})().constructor,
-       UW = rr => rr instanceof NW || rr instanceof Promise || "function" === typeof rr?.then,
-       zW = (rr, Wr) => -1 !== rr ? rr : Wr,
-       DW = function*(rr) {
-         for (const Wr in rr) {
-           const or = rr[Wr];
-           void 0 !== or && (yield {
-             key: Wr,
- ... (217 more removed lines; see GitHub link above)
+ 
+     function hx(xx) {
+       return xx.achRecent.filter((Ex => null === Ex.achKey || !xx.achShowcase.includes(Ex.achKey)))
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L3555` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L241) · [Before (L3555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L3555)

```diff
-   41003: (rr, Wr, or) => {
+   37593: (xx, Ex, Hx) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L3557-L3561` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L243) · [Before (L3557-L3561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L3557-L3561)

```diff
-       c: () => eo,
-       e: () => Io,
-       f: () => to,
-       h: () => bo,
-       j: () => Mo
+       c: () => Kx
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/268.js` (Changed code · before: `L3563-L8304` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-089f8387ebd41dd3a597ac7fed02b4bf13ebad378e7f34b729af81275fd24813) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/268.js#L245) · [Before (L3563-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/268.js#L3563-L8304)

```diff
-     var mr = or(41006),
-       xr = or(41020);
-     var Vr;
-     ! function(rr) {
-       rr[rr.FrameCount = 1] = "FrameCount", rr[rr.FileSize = 2] = "FileSize", rr[rr.Toc = 4] = "Toc"
-     }(Vr || (Vr = {}));
-     var Zr = or(41036),
-       dr = or(40988);
-     class Rr {
-       constructor(rr, Wr, or, mr, xr) {
-         this.bytes = rr, this.view = Wr, this.offset = or, this.start = mr, this.end = xr, this.bufferPos = mr - or
-       }
-       static tempFromBytes(rr) {
-         return new Rr(rr, (0, dr.td)(rr), 0, 0, rr.length)
-       }
-       get length() {
- ... (4726 more removed lines; see GitHub link above)
+     const Kx = 10
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/269.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/269.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/269.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/269.js#L2)

```diff
- export const ids = [269];
+ export const ids = [267, 269];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/269.js#L4-L6)

```diff
-   43467: (rr, Wr, or) => {
-     or.r(Wr), or.d(Wr, {
-       default: () => Vr
+   42562: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       c: () => Zx,
+       e: () => hx
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L8-L9` → after: `L9-L18`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L9-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/269.js#L9-L18) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/269.js#L8-L9)

```diff
-     var mr = or(39525),
-       xr = or.n(mr);
+     Hx(42570);
+     var Kx = Hx(1311),
+       rx = Hx.n(Kx),
+       vx = Hx(1391),
+       Bx = Hx(1475),
+       ox = Hx(40215),
+       fx = Hx(42558),
+       cx = Hx(40225),
+       Tx = Hx(42579),
+       px = Hx(1482);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L12` → after: `L21-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L21-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/269.js#L21-L346) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/269.js#L12)

```diff
-       return xr()('/*! For license information please see replayMoments.worker.1ec16b69.worker.js.LICENSE.txt */\n(()=>{var rr={8:(rr,Wr,or)=>{var mr=or(13),xr=or(26);rr.exports={Protocol:mr.Service,assemble:mr.assembleProtocol},xr.copyOwnProperties(mr,rr.exports)},13:(rr,Wr,or)= … [truncated]
+       const {
+         t: xx
+       } = (0, vx.J)();
+       return (0, px.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: xx("achievements:unverifiedHint"),
+         children: xx("achievements:unverified")
+       })
+     }
+ 
+     function Px(xx) {
+       let {
+         snapshot: Ex
+       } = xx;
+       const {
+         t: Hx,
+ ... (310 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L15-L19` → after: `L349-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L349-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/269.js#L349-L530) · [Before (L15-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/269.js#L15-L19)

```diff
-   39525: rr => {
-     rr.exports = function(rr, Wr, or, mr) {
-       var xr = self || window;
-       try {
-         try {
+   53402: (xx, Ex, Hx) => {
+     Hx.r(Ex), Hx.d(Ex, {
+       default: () => Ux
+     });
+     var Kx = Hx(76),
+       rx = Hx(452),
+       vx = Hx(25),
+       Bx = Hx(42469),
+       ox = Hx(2011),
+       fx = Hx(42471);
+ 
+     function cx(xx) {
+       switch (xx.kind) {
+         case "unlock":
+           return [xx.event.key];
+         case "moreUnlocks":
+ ... (166 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L21-L24` → after: `L532-L672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L532-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/269.js#L532-L672) · [Before (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/269.js#L21-L24)

```diff
-           try {
-             Vr = new xr.Blob([rr])
-           } catch (gr) {
-             (Vr = new(xr.BlobBuilder || xr.WebKitBlobBuilder || xr.MozBlobBuilder || xr.MSBlobBuilder)).append(rr), Vr = Vr.getBlob()
+           return Ex.claimable.includes(xx) && null !== (Hx = Fx(xx, Ex)) && void 0 !== Hx ? Hx : []
+         }));
+         return Hx.length > 0 ? Xx(Hx).key : null
+       }(xx, Bx.achievementClientState.getSnapshot());
+       null !== Ex && (0, Rx.k)(Ex), vx.d.set({
+         openEverythingMenuName: rx.t
+       })
+     }
+     var lx = Hx(4190);
+     (0, px.i)({
+       View: function(xx) {
+         let {
+           toastKey: Ex,
+           card: Hx,
+           showKeys: rx,
+           hide: vx
+ ... (125 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L26-L31` → after: `L674-L684`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L674-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/269.js#L674-L684) · [Before (L26-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/269.js#L26-L31)

```diff
-           var Zr = xr.URL || xr.webkitURL,
-             dr = Zr.createObjectURL(Vr),
-             Rr = new xr[Wr](dr, or);
-           return Zr.revokeObjectURL(dr), Rr
-         } catch (gr) {
-           return new xr[Wr]("data:application/javascript,".concat(encodeURIComponent(rr)), or)
+       }
+       getCards() {
+         return [...this.getShownCards(), ...this.waiting]
+       }
+       getShownCards() {
+         return ox.l.getToasts().flatMap((xx => "achievement" === xx.kind ? [xx.card] : []))
+       }
+       enqueue(xx) {
+         for (const [Ex, Hx] of this.waiting.entries()) {
+           const Kx = Tx(Hx, xx);
+           if (Kx) return void(this.waiting[Ex] = Kx)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L33-L35` → after: `L686-L701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R686) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L686-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/269.js#L686-L701) · [Before (L33-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/269.js#L33-L35)

```diff
-       } catch (gr) {
-         if (!mr) throw Error("Inline worker is not supported");
-         return new xr[Wr](mr, or)
+         this.waiting.push(xx), this.feed()
+       }
+       scheduleFeed() {
+         this.isFeedScheduled || (this.isFeedScheduled = !0, queueMicrotask((() => {
+           this.isFeedScheduled = !1, this.feed()
+         })))
+       }
+       feed() {
+         if (!this.isHeld && (this.waiting = this.waiting.filter((xx => !ox.l.joinAchievement((Ex => Tx(Ex, xx))))), !this.options.isAchievementsMenuOpen()))
+           for (; this.waiting.length > 0 && ox.l.hasRoomForAchievement() && this.getShownCards().length < this.options.getShownLimit();) {
+             const [xx, ...Ex] = this.waiting;
+             this.waiting = Ex, ox.l.showAchievement("moreUnlocks" === xx.kind && 1 === xx.events.length ? {
+               kind: "unlock",
+               event: xx.events[0]
+             } : xx)
+           }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/269.js` (Changed code · before: `L38` → after: `L721-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70R721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-7ed2f02fa1db10a6babd9f250e90a26c890fd9b6768258b964a60fb4c0a6de70) · [After (L721-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/269.js#L721-L1088) · [Before (L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/269.js#L38)

```diff
-   }
+   },
+   42499: (xx, Ex, Hx) => {
+     Hx.d(Ex, {
+       d: () => px,
+       f: () => cx,
+       j: () => Px
+     });
+     var Kx = Hx(76),
+       rx = Hx(42469);
+ 
+     function vx(xx) {
+       let {
+         achRarities: Ex
+       } = xx;
+       return new Map(Object.entries(Ex).map((xx => {
+         let [Ex, {
+ ... (352 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/270.js` (u5xdw.1043d2f9 → bvbs3a.145410a6)

- **File**: `bundles/preprod.bloxd.io/chunks/js/270.js` (14 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0)

#### 1. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L2)

```diff
- export const ids = [270];
+ export const ids = [267, 270];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L4)

```diff
-   63768: (rr, Wr, or) => {
+   53027: (xx, Ex, Hx) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L6-L7)

```diff
-       loadGlbAsset: () => CW,
-       loadGlbTree: () => aW
+       GameAchievementsPanel: () => Fx,
+       default: () => Dx
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L9-L11` → after: `L9-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L9-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L9-L29) · [Before (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L9-L11)

```diff
-     var mr = or(41428),
-       xr = or(773),
-       Vr = or(1345);
+     Hx(40204);
+     var Kx = Hx(76),
+       rx = Hx(1311),
+       vx = Hx.n(rx),
+       Bx = Hx(1273),
+       ox = Hx(40217),
+       fx = Hx(42484),
+       cx = Hx(1391),
+       Tx = Hx(42474),
+       px = Hx(1475),
+       hx = Hx(1772),
+       Px = Hx(1700),
+       Zx = Hx(42499),
+       jx = Hx(42558),
+       Yx = (Hx(42570), Hx(4202)),
+       Sx = Hx(40215),
+ ... (5 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L14-L48` → after: `L32-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L32-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L32-L34) · [Before (L14-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L14-L48)

```diff
-       return (0, xr.isThroughDiscordProxy)() ? `https://${Vr.c.discordDomain}/${rr.href}` : rr.href
-     }
-     const dr = {
-       scriptUrl: Zr(new or.U(or(63774))),
-       wasmBinaryUrl: Zr(new or.U(or(63781)))
-     };
-     var Rr = or(3050),
-       gr = or(39525),
-       Xr = or.n(gr);
- 
-     function nr() {
-       return Xr()('(()=>{class rr extends Error{}function Wr(Wr,or){const mr=Wr._malloc(or);if(0===mr)throw new rr(`Draco: the decoder\'s heap refused ${or} bytes`);return mr}function or(or,mr,xr,Vr){let Zr=null,dr=null,Rr=null;try{Zr=new or.Decoder,dr=new or.DecoderBuffer,dr.Ini … [truncated]
-     }
-     var Sr = or(103),
-       Er = or(6185),
-       Br = or(949);
- ... (19 more removed lines; see GitHub link above)
+       let {
+         view: Ex,
+         className: Hx
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/270.js` (Changed code · before: `L352-L462` → after: `L37-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/cf861ea4e9d7cf94dbdd071cb42839bafeb89906...build/preprod.bloxd.io/bvbs3a.145410a6#diff-667377fd7f165b1487ed68e36a29bd1fc9ac3b97f0036e96adbe9e1d14176dc0) · [After (L37-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/bvbs3a.145410a6/bundles/preprod.bloxd.io/chunks/js/270.js#L37-L45) · [Before (L352-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/cf861ea4e9d7cf94dbdd071cb42839bafeb89906/bundles/preprod.bloxd.io/chunks/js/270.js#L352-L462)

```diff
-         vertices: Zr,
-         indices: dr,
-         components: Rr
-       } = xr.expected;
-       if (Vr.totalVertices !== Zr || (null !== (or = null === (mr = Vr.indices) || void 0 === mr ? void 0 : mr.length) && void 0 !== or ? or : 0) !== dr || Vr.attributes.some((rr => rr.size !== Rr[rr.kind] || rr.data.length !== Zr * rr.size))) throw new kr.l("Draco decoding gave  … [truncated]
-       for (const Xr of Vr.attributes) {
-         const rr = xr.normalized[Xr.kind];
-         void 0 !== rr && (Xr.normalized = rr)
-       }
-       return Vr
-     }
-     const tr = new WeakMap;
- 
-     function er(rr, Wr) {
-       var or;
-       const mr = null !== (or = tr.get(rr)) && void 0 !== or ? or : Wr(rr);
- ... (95 more removed lines; see GitHub link above)
+         t: Kx
+       } = (0, cx.J)(), rx = (0, ax.o)(Kx, Ex);
+       return null !== rx && (0, Rx.jsx)("span", {
+         className: vx()("AchievementProgressNote", Hx),
+         title: Kx("achievements:progressLimitDetail"),
+         children: rx
+       })
+     }
+     var Ax = Hx(42517);
```
