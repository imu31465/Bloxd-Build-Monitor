# Changed — Bundle Modifications Report (Part 015 / 083)

- **Updated at**: `2026-12-17T00:52 JST`
- **Part**: `15 / 83` (**327** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 014](part-014.md) · [Part 016 →](part-016.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/303.js` (f5x29.8b65fa83 → kqlyxh.90a31328 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/303.js` (57 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405)

#### 26. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L488-L490` → after: `L597-L618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L597-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L597-L618) · [Before (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L488-L490)

```diff
-       var JD, FD, kD, sD;
-       const UD = null !== (JD = DD.minFilter) && void 0 !== JD ? JD : 9987;
-       return 9729 === (null !== (FD = DD.magFilter) && void 0 !== FD ? FD : 9729) ? null !== (kD = QD[UD]) && void 0 !== kD ? kD : 3 : null !== (sD = XD[UD]) && void 0 !== sD ? sD : 4
+       let {
+         name: JI
+       } = II;
+       const {
+         t: iI
+       } = (0, DI.D)(), {
+         clientEscMenuOptions: pI
+       } = (0, cI.o)(["clientEscMenuOptions"]), rI = pI.ownCosmeticsInFirstPerson;
+       return (0, dI.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [iI("general:showInFirstPerson"), (0, dI.jsx)(kJ.b, {
+           checked: (0, xJ.h)(rI, JI),
+           onChange: II => {
+             cI.d.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...rI,
+ ... (6 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L493-L494` → after: `L623-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L623-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L623-L639) · [Before (L493-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L493-L494)

```diff
-       33071: 0,
-       33648: 2
+       skin: "homePage:getTriedOnSkin",
+       hat: "homePage:getTriedOnHat",
+       head: "homePage:getTriedOnHead",
+       eyebrows: "homePage:getTriedOnEyebrows",
+       eyes: "homePage:getTriedOnEyes",
+       back: "homePage:getTriedOnBack",
+       body: "homePage:getTriedOnBody",
+       legs: "homePage:getTriedOnLegs",
+       shoes: "homePage:getTriedOnShoes",
+       cape: "homePage:getTriedOnCape",
+       nameColour: "homePage:getTriedOnNameColour",
+       profileEffect: "homePage:getTriedOnProfileEffect",
+       emote: "homePage:getTriedOnEmote",
+       pet: "homePage:getTriedOnPet",
+       aura: "homePage:getTriedOnAura",
+       hands: "homePage:getTriedOnHands",
+ ... (1 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L498-L499` → after: `L643-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L643-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L643-L662) · [Before (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L498-L499)

```diff
-       var JD;
-       return null !== (JD = WD[null !== DD && void 0 !== DD ? DD : 10497]) && void 0 !== JD ? JD : 1
+       let {
+         get: {
+           kind: JI,
+           pack: iI
+         }
+       } = II;
+       const {
+         t: pI
+       } = (0, DI.D)();
+       return (0, dI.jsxs)(KI.O, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, PJ.g)(iI, "triedOnGet")
+         },
+         children: [(0, dI.jsx)(VI.d, {
+           name: "store"
+ ... (4 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L503` → after: `L667-L673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L667-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L667-L673) · [Before (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L503)

```diff
-       return 9728 === DD.minFilter || 9729 === DD.minFilter
+       let {
+         locked: JI,
+         children: iI
+       } = II;
+       return JI ? (0, dI.jsx)(hJ, {
+         children: iI
+       }) : iI
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L507-L516` → after: `L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L677) · [Before (L507-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L507-L516)

```diff
-       var JD, FD, kD;
-       const sD = Float64Array.from(null !== (JD = DD.scale) && void 0 !== JD ? JD : [1, 1, 1]);
-       return DD.hasCamera && (sD[0] = -1), {
-         translation: Float64Array.from(null !== (FD = DD.translation) && void 0 !== FD ? FD : [0, 0, 0]),
-         rotation: Float64Array.from(null !== (kD = DD.rotation) && void 0 !== kD ? kD : [0, 0, 0, 1]),
-         scale: sD
-       }
-     }
- 
-     function FJ(DD, JD) {
+       var JI;
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L518-L520` → after: `L679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L679) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L518-L520)

```diff
-         translation: FD,
-         rotation: kD,
-         scale: sD
+         children: iI
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L522-L523` → after: `L681-L691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L681-L691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L681-L691) · [Before (L522-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L522-L523)

```diff
-       const UD = new Float32Array(16);
-       return (0, bD.e)(sD, 0, kD, 0, FD, 0, UD), JD && (0, bD.n)(UD, JD, 0, UD), UD
+       const {
+         t: pI
+       } = (0, DI.D)(), {
+         userContext: rI
+       } = (0, gI.b)(), mI = null !== (JI = rI.dailyDrop) && void 0 !== JI && JI.hidden ? pI("dailyDrop:lockedFromHidden") : pI("dailyDrop:lockedFrom");
+       return (0, dI.jsx)(gJ.g, {
+         tooltipInner: (0, dI.jsx)(dI.Fragment, {
+           children: mI
+         }),
+         children: iI
+       })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L525-L563` → after: `L693-L727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L693-L727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L693-L727) · [Before (L525-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L525-L563)

```diff
-     class kJ {
-       constructor(DD, JD, FD, kD) {
-         this.model = DD, this.decode = JD, this.fileInfo = FD, this.uniqueRootUrl = kD, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
-         const sD = new Set,
-           UD = (JD, FD) => {
-             const kD = DD.nodes[JD];
-             if (this.parents.has(kD)) throw new iD.k(`/nodes/${JD}: Invalid recursive node hierarchy`);
-             this.parents.set(kD, FD);
-             const xD = null === kD.mesh ? [] : DD.meshes[kD.mesh].primitives,
-               dD = xD.map((DD => {
-                 const JD = xD.length > 1;
-                 return {
-                   name: JD ? `${lD(kD)}_primitive${DD.index}` : lD(kD),
-                   node: kD,
-                   primitive: DD,
-                   part: JD,
- ... (23 more removed lines; see GitHub link above)
+     const ZJ = (0, pI.memo)((function(II) {
+       var JI, iI;
+       let {
+         sections: MI,
+         jump: jI,
+         onSectionShown: oI
+       } = II;
+       const {
+         t: fI
+       } = (0, DI.D)(), {
+         userContext: sI,
+         isUserContextUpdating: tI
+       } = (0, gI.b)(), SI = (0, rI.b)(), {
+         gameState: YI
+       } = (0, cI.o)(["gameState"]), [RI, JJ] = (0, pI.useState)({}), pJ = (0, pI.useRef)(RI);
+       pJ.current = RI;
+ ... (19 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L565` → after: `L729-L730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L729-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L729-L730) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L565)

```diff
-       parentOf(DD) {
+ 
+       function bJ(II, JI, iI) {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L567-L580` → after: `L732-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L732-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L732-L743) · [Before (L567-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L567-L580)

```diff
-         return null !== (JD = this.parents.get(DD)) && void 0 !== JD ? JD : null
-       }
-       meshesUnder(DD) {
-         const JD = this.model.nodes.filter((DD => this.uses.has(DD)));
-         for (const kD of JD) {
-           const JD = this.uses.get(kD),
-             FD = JD.find((JD => JD.name === DD));
-           if (FD) return 1 === JD.length ? this.subtree(kD) : this.own.get(kD).includes(FD) ? [FD] : []
-         }
-         const FD = JD.find((JD => 1 !== this.uses.get(JD).length && lD(JD) === DD));
-         return FD ? this.subtree(FD) : null
-       }
-       subtree(DD) {
-         return [...this.own.get(DD), ...DD.children.flatMap((DD => this.subtree(this.model.nodes[DD])))]
+         DJ.current = {
+           ...DJ.current,
+           [II]: JI
+         }, SI(), iI && (0, lI.d)(sI, [
+           [II, JI]
+         ]);
+         const rI = (0, LI.h)(JI),
+           mI = zI(II, JI);
+         rI && null !== mI && EJ((II => ({
+           ...II,
+           [mI]: parseInt(rI[1])
+         }))), null !== (pI = hJ.current) && void 0 !== pI && pI.isReady() && hJ.current.updateCosmetic(II, JI)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L582-L603` → after: `L745-L752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L745-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L745-L752) · [Before (L582-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L582-L603)

```diff
-       worldMatrix(DD, JD, FD) {
-         let kD = FJ(JJ(JD ? OD : {}), null);
-         const sD = [];
-         for (let xD = DD.part ? DD.node : this.parentOf(DD.node); xD; xD = this.parentOf(xD)) sD.unshift(xD);
-         for (const xD of sD) kD = FJ(JJ(xD), kD);
-         const UD = JJ(DD.part ? {} : DD.node);
-         return void 0 !== FD && UD.scale.fill(FD), FJ(UD, kD)
-       }
-       floats(DD) {
-         const {
-           vertexAttributes: JD,
-           vertexCount: FD
-         } = DD.geometry;
-         return new Map(JD.map((DD => [DD.kind, (0, TD.i)(DD, FD)])))
-       }
-       imageUrl(DD) {
- ... (6 more removed lines; see GitHub link above)
+ 
+       function WJ(II) {
+         JJ((JI => {
+           const iI = {
+             ...JI
+           };
+           return delete iI[II], iI
+         }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L605-L649` → after: `L754-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L754-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L754-L765) · [Before (L605-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L605-L649)

```diff
-       textureDesc(DD, JD) {
-         var FD;
-         let {
-           texture: kD,
-           transform: sD
-         } = DD;
-         const {
-           sampler: UD,
-           image: xD
-         } = this.model.textures[kD], {
-           bufferView: dD,
-           mimeType: uD,
-           name: pD
-         } = this.model.images[xD], zD = sD && {
-           ...sD.offset ? {
-             uOffset: sD.offset[0],
- ... (29 more removed lines; see GitHub link above)
+ 
+       function GJ(II) {
+         Object.keys(RI).length > 0 && JJ({});
+         const JI = (0, vI.n)(II, DJ.current, jJ, fJ);
+         for (const [iI, pI] of JI) bJ(iI, pI, !1);
+         JI.length > 0 && (0, lI.d)(sI, JI)
+       }(0, ZI.e)("cosmeticsUpdated", (II => {
+         let JI = !1;
+         for (const {
+             local: iI,
+             EI: pI,
+             gI: rI
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L652-L730` → after: `L771-L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L771-L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L771-L772) · [Before (L652-L730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L652-L730)

```diff
-       }
-     }
-     async function sJ(DD, JD, FD, kD, sD, UD) {
-       let xD = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       const dD = function(DD, JD, FD) {
-           return "string" !== typeof JD ? {
-             url: "",
-             rootUrl: DD,
-             name: FD()
-           } : JD ? JD.startsWith("data:") ? {
-             url: JD,
-             rootUrl: DD,
-             name: ""
-           } : DD ? {
-             url: DD + JD,
-             rootUrl: DD,
- ... (63 more removed lines; see GitHub link above)
+         JI && (LJ.current = !0)
+       })), (0, pI.useEffect)((() => {
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L732-L733` → after: `L774-L775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L774-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L774-L775) · [Before (L732-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L732-L733)

```diff
-           const xD = DD.bufferView;
-           UD = xD ? this.viewBuffer(xD).then((DD => this.layoutVertexBuffer(DD, JD))) : Promise.resolve(kD).then((DD => new((0, UJ.e)().VertexBuffer)(this.OF.vG(), DD, FD, !1))), this.vertexBuffers.set(sD, UD)
+           for (const [II, JI] of Object.entries(sI.getPlayerCosmetics())) bJ(II, JI, !1);
+           SI()
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L735-L737` → after: `L777-L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L777-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L777-L813) · [Before (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L735-L737)

```diff
-         return UD
-       }
-       layoutVertexBuffer(DD, JD) {
+       }), [tI]), (0, pI.useEffect)((() => () => {
+         VJ()
+       }), []);
+       const jJ = sI.getOwnedCosmeticPacks(),
+         oJ = (0, HJ.d)(sI.dailyDrop, jJ),
+         fJ = (II, JI) => (0, HJ.e)(oJ, II, JI),
+         sJ = (0, bI.usePurchasesAllowed)(),
+         tJ = (0, pI.useMemo)((() => {
+           const II = new Map;
+           for (const JI of MI) "characters" !== JI && II.set(JI, iJ(JI, jJ, sJ, mJ));
+           return II
+         }), [MI, jJ, sJ, mJ]),
+         SJ = sI.getPlayerRanks(),
+         TJ = sI === wI.NULL_USER_CONTEXT ? "" : sI.getPlayerName(),
+         dJ = null !== (JI = null !== (iI = RI.nameColour) && void 0 !== iI ? iI : sI.getPlayerCosmetics().nameColour) && void 0 !== JI ? JI : kI.e,
+         aJ = (0, pI.useMemo)((() => ({
+ ... (21 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L739-L744` → after: `L815-L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L815-L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L815-L816) · [Before (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L739-L744)

```diff
-           kind: FD,
-           offset: kD,
-           stride: sD,
-           components: UD,
-           glType: xD,
-           isNormalized: dD
+           EI: iI,
+           gI: pI
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L746-L747` → after: `L818-L829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L818-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L818-L829) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L746-L747)

```diff
-         const uD = this.OF.vG();
-         return new((0, UJ.e)().VertexBuffer)(uD, DD, FD, !1, void 0, sD, void 0, kD, UD, xD, dD, !0, void 0, !0)
+         const rI = `${iI}_${(0,LI.h)(pI)[0]}_${JI}`;
+         EJ((II => ({
+           ...II,
+           [zI(iI, pI)]: JI
+         }))), MJ({
+           kind: "piece",
+           EI: iI,
+           gI: rI
+         }), ((II, JI) => (0, vI.A)(II, JI, jJ) || fJ(II, JI))(iI, rI) ? JJ((II => ({
+           ...II,
+           [iI]: rI
+         }))) : (RI[iI] && WJ(iI), bJ(iI, rI, !0))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L749-L763` → after: `L831-L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L831-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L831-L845) · [Before (L749-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L749-L763)

```diff
-       load(DD, JD, FD) {
-         const kD = (0, xJ.f)(FD),
-           sD = DD => {
-             kD || (FD._delayInfo = FD._delayInfo || [], -1 === FD._delayInfo.indexOf(DD) && FD._delayInfo.push(DD))
-           },
-           UD = JD.draco;
-         if (UD) {
-           for (const DD in UD.attributeIds) sD(DD);
-           let xD = this.dracoGeometry.get(UD.bufferView.index);
-           return xD || (xD = this.viewBytes(UD.bufferView).then((async () => {
-             let sD;
-             try {
-               sD = await YD(JD, this.decode)
-             } catch (uD) {
-               throw new iD.k(`${DD}: ${uD instanceof Error?uD.message:String(uD)}`)
+ 
+       function BJ(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const pI = JI === DJ.current[II],
+           rI = RI[II] === JI,
+           mI = (0, vI.A)(II, JI, jJ),
+           EI = !mI && (0, HJ.e)(oJ, II, JI),
+           gI = mI || EI,
+           wI = gI || pI ? [] : function(II, JI, iI) {
+             if ("cape" === II) {
+               const {
+                 needsSuperRankPerks: II,
+                 rank: pI
+               } = kI.j[JI];
+               return [...II && !(0, eI.c)(iI) ? [eI.s.rank] : [], ...void 0 === pI || iI.includes(pI) ? [] : [pI]]
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L765-L794` → after: `L847-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L847-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L847-L912) · [Before (L765-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L765-L794)

```diff
-             const UD = gD(JD, sD);
-             if (kD) return UD;
-             const xD = uJ(JD.position),
-               dD = new((0, UJ.e)().MirroredGeometry)(FD.name, this.OF);
-             xD && (dD._boundingInfo = xD, dD.useBoundingInfoFromGeometry = !0), UD.indexData && dD.setIndices(UD.indexData);
-             for (const DD of UD.vertexAttributes) dD.setVerticesBuffer(this.layoutVertexBuffer(DD.data, DD), UD.vertexCount);
-             return dD.link(UD), dD
-           })), this.dracoGeometry.set(UD.bufferView.index, xD)), xD
-         }
-         const xD = [],
-           dD = HD(JD);
-         if (kD) return FD.isUnIndexed = !dD.indexData, FD.hasVertexAlpha = (0, dJ.d)(JD), Promise.resolve(dD);
-         const uD = new((0, UJ.e)().MirroredGeometry)(FD.name, this.OF),
-           {
-             indexData: pD
-           } = dD;
- ... (14 more removed lines; see GitHub link above)
+             return "nameColour" !== II || (0, OI.pd)(iI, JI) ? [] : [eI.s.rank]
+           }(II, JI, SJ),
+           MI = 0 === wI.length;
+         return (0, dI.jsx)(qJ, {
+           locked: EI,
+           children: (0, dI.jsxs)("div", {
+             "data-pad-focusable": !0,
+             className: uI()("CharCustomPartWrapper", {
+               SelectedCharCustomPartWrapper: pI && !rI,
+               TryingOnCharCustomPartWrapper: rI,
+               DisabledCharCustomPartWrapper: !MI,
+               CharCustomPartWrapperProfileEffect: "profileEffect" === II
+             }),
+             onClick: () => {
+               if (!MI) return iI = {
+                 EI: II,
+ ... (50 more added lines; see GitHub link above)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L805-L815` → after: `L915-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L915-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L915-L976) · [Before (L805-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L805-L815)

```diff
-     function LJ(DD, JD) {
-       DD.metadata = DD.metadata || {};
-       const FD = DD._internalMetadata = DD._internalMetadata || {},
-         kD = FD.OE = FD.OE || {};
-       (kD.pointers = kD.pointers || []).push(JD)
-     }
- 
-     function SJ(DD, JD) {
-       if (JD && Object.keys(JD).length > 0) {
-         const FD = DD.metadata = DD.metadata || {};
-         (FD.OE = FD.OE || {}).extras = JD
+       function Ii() {
+         return (0, dI.jsxs)(dI.Fragment, {
+           children: [!1, (0, dI.jsx)(aI, {
+             wornOutfit: (0, qI.k)(DJ.current),
+             onApply: II => {
+               GJ(II)
+             }
+           }), (0, dI.jsx)("div", {
+             className: "CharacterPresetsGrid",
+             children: OJ.map((II => {
+               let [JI, iI] = II;
+               const {
+                 cosmetics: pI
+               } = iI, rI = (0, XI.f)(iI), mI = (0, vI.B)(pI, jJ), EI = !mI && function(II, JI) {
+                 return Object.entries(JI).some((JI => {
+                   let [iI, pI] = JI;
+ ... (46 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L819-L875` → after: `L979-L1029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L979-L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L979-L1029) · [Before (L819-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L819-L875)

```diff
-     function fJ(DD, JD) {
-       JD.position = DD.translation ? eJ.g.FromArray(DD.translation) : eJ.g.Zero(), JD.rotationQuaternion = DD.rotation ? eJ.e.FromArray(DD.rotation) : eJ.e.Identity(), JD.ij = DD.scale ? eJ.g.FromArray(DD.scale) : eJ.g.One()
-     }
-     class nJ {
-       constructor(DD, JD) {
-         if (this.OF = DD, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, JD) {
-           const JD = DD.vG(),
-             FD = DD.J9.add((() => {
-               this.dispose()
-             })),
-             kD = JD.IFD.add((() => {
-               for (const DD of [...this.geometries, ...this.meshes, ...this.textures]) DD._rebuild()
-             }));
-           this.release = () => {
-             DD.J9.remove(FD), JD.IFD.remove(kD)
-           }
- ... (41 more removed lines; see GitHub link above)
+       function Ji(II) {
+         return (0, dI.jsxs)(dI.Fragment, {
+           children: [("cape" === II || "nameColour" === II) && !(0, eI.c)(SJ) && (0, dI.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, dI.jsx)(yI.h, {}), fI((0, yI.q)(Date.now()).unlockWithKey), sJ && (0, dI.jsx)(KI.p, {
+               onClick: () => {
+                 QI()
+               },
+               children: fI("general:getItNow")
+             })]
+           }), "characters" === II && Ii(), "emote" === II && (0, dI.jsx)(wJ, {
+             emotes: tJ.get("emote"),
+             equippedEmoteIds: (0, vI.u)(DJ.current.emote, jJ, fJ),
+             ownedPacks: jJ,
+             onUpdateLoadout: II => {
+               const JI = (0, HI.m)(II);
+ ... (35 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L877-L904` → after: `L1031-L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1031-L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1031-L1121) · [Before (L877-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L877-L904)

```diff
-       async load() {
-         var DD;
-         this.asset.model.json.nodes && this.createRoot();
-         const JD = this.lite ? null : this.OF,
-           FD = null !== (DD = null === JD || void 0 === JD ? void 0 : JD.blockMaterialDirtyMechanism) && void 0 !== DD && DD;
-         let kD;
-         JD && (JD.blockMaterialDirtyMechanism = !0);
-         try {
-           kD = this.loadScene()
-         } finally {
-           null === JD || void 0 === JD || JD._forceBlockMaterialDirtyMechanism(FD)
-         }
-         await kD;
-         const {
-           root: sD,
-           tree: UD
- ... (12 more removed lines; see GitHub link above)
+       return (0, dI.jsx)("div", {
+         className: "CharCustomisationBody",
+         children: (0, dI.jsxs)("div", {
+           className: "CharCustomisationBodyInner",
+           children: [(0, dI.jsx)("div", {
+             ref: ZJ,
+             className: "CharCustomisPartSelectorWrapper",
+             ...KJ,
+             children: MI.map((II => {
+               const JI = (0, xJ.d)(II, DJ.current);
+               return (0, dI.jsxs)("section", {
+                 ref: cJ(II),
+                 className: uI()("CharCustomisationSection", {
+                   CharCustomisationSectionPending: !yJ(II)
+                 }),
+                 children: [(0, dI.jsxs)("h3", {
+ ... (75 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L906-L908` → after: `L1123-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1123-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1123-L1132) · [Before (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L906-L908)

```diff
-       createRoot() {
-         const DD = this.node("__root__", !0);
-         this.root = DD, DD.pI(!1), this.OF.useRightHandedSystem || fJ(OD, DD)
+       save(II, JI) {
+         II !== this.userContext && this.sendHeld(), this.userContext = II;
+         for (const [pI, rI] of JI) this.pending.set(pI, rI);
+         if (null !== this.timer) return;
+         const iI = this.lastSentAt + 1100 - Date.now();
+         iI <= 0 ? this.send(II) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), iI), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L910-L915` → after: `L1134-L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1134-L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1134-L1135) · [Before (L910-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L910-L915)

```diff
-       loadScene() {
-         const DD = [];
-         for (const JD of this.asset.model.rootNodes) DD.push(this.loadNode(this.asset.model.nodes[JD], (DD => {
-           DD.parent = this.root
-         })));
-         return DD.push(Promise.resolve()), Promise.all(DD).then((() => {}))
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L917-L944` → after: `L1137-L1142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1137-L1142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1137-L1142) · [Before (L917-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L917-L944)

```diff
-       loadNode(DD, JD) {
-         const FD = `/nodes/${DD.index}`,
-           kD = [],
-           sD = sD => {
-             if (LJ(sD, FD), fJ(DD, sD), DD.hasCamera && !this.OF.useRightHandedSystem) {
-               const {
-                 ij: DD
-               } = sD;
-               DD.set(-1, DD.y, DD.z)
-             }
-             for (const JD of DD.children) kD.push(this.loadNode(this.asset.model.nodes[JD], (DD => {
-               DD.parent = sD
-             })));
-             (FD => {
-               SJ(FD, DD.extras), JD(FD)
-             })(sD)
- ... (12 more removed lines; see GitHub link above)
+       send(II) {
+         const JI = Array.from(this.pending, (II => {
+           let [JI, iI] = II;
+           return {
+             EI: JI,
+             gI: iI
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L946` → after: `L1144-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1144-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1144-L1154) · [Before (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L946)

```diff
-           return this.nodeObjects.get(DD.index)
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const iI = this.heldWaiters;
+         this.heldWaiters = [];
+         const pI = rI.e.updateCosmetics(II, JI).then((() => !0), (II => (console.error("Failed to update cosmetics", II), !1))),
+           mI = this.sendsInFlight > 0 ? this.inFlight : Promise.resolve(!0);
+         this.sendsInFlight++, this.inFlight = Promise.all([mI, pI]).then((II => {
+           let [JI, iI] = II;
+           return this.sendsInFlight--, JI && iI
+         })), this.inFlight.then((II => {
+           for (const JI of iI) JI(II)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L949-L1026` → after: `L1157-L1160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1157-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1157-L1160) · [Before (L949-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L949-L1026)

```diff
-       loadMesh(DD, JD, FD, kD) {
-         const sD = [],
-           UD = lD(JD);
-         if (1 === FD.primitives.length) {
-           const kD = FD.primitives[0];
-           sD.push(this.loadPrimitive(`${DD}/primitives/${kD.index}`, UD, kD, (DD => {
-             this.nodeObjects.set(JD.index, DD), this.nodePrimitives.set(JD.index, [DD])
-           })))
-         } else {
-           const kD = this.node(UD, !1);
-           this.nodeObjects.set(JD.index, kD);
-           const xD = [];
-           this.nodePrimitives.set(JD.index, xD);
-           for (const JD of FD.primitives) sD.push(this.loadPrimitive(`${DD}/primitives/${JD.index}`, `${UD}_primitive${JD.index}`, JD, (DD => {
-             DD.parent = kD, xD.push(DD)
-           })))
- ... (62 more removed lines; see GitHub link above)
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((II => {
+           this.heldWaiters.push(II)
+         }))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1028` → after: `L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1162) · [Before (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L1028)

```diff
-     }
+     };
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1031-L1045` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1165) · [Before (L1031-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L1031-L1045)

```diff
-       tJ.e.dracoDecodes = nD.decodes, tJ.e.dracoWorkersStarted = nD.workersStarted, tJ.e.dracoMostWorkers = nD.mostWorkers
-     }
-     async function cJ(DD, JD, FD, sD, UD) {
-       try {
-         return await async function(DD, JD, FD, sD, UD, xD) {
-           var dD;
-           let uD;
-           const pD = null === (dD = (0, GJ.e)()) || void 0 === dD ? void 0 : dD.Kj,
-             zD = null !== pD && void 0 !== pD && pD.oV && JD === pD.pW() ? pD : null,
-             jD = UD && !zD;
-           return await sJ(DD, JD, FD, sD, kD.b, (DD => (uD = new nJ(JD, jD), new qJ(DD, JD, uD, jD, new zJ(JD, sD), xD, zD).load())), !UD), uD
-         }(DD, JD, FD, VD, sD, UD)
-       } finally {
-         IJ()
-       }
+       return mI.whenSaved()
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1047-L1052` → after: `L1167-L1175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1167-L1175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1167-L1175) · [Before (L1047-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L1047-L1052)

```diff
-     async function CJ(DD, JD, FD, sD) {
-       try {
-         return await sJ(DD, JD, FD, VD, kD.b, (DD => sD(DD, new zJ(JD, VD))))
-       } finally {
-         IJ()
-       }
+ 
+     function gI(II, JI) {
+       for (const [iI, pI] of JI) II.setPlayerCosmetics(iI, pI);
+       if (null === pI.gameBridge.latest("connectedGame").websocketUrl) mI.save(II, JI);
+       else
+         for (const [iI, rI] of JI) pI.gameBridge.send("updateMyCosmetic", {
+           EI: iI,
+           gI: rI
+         })
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1059-L1080` → after: `L1178-L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1178-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1178-L1202) · [Before (L1059-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L1059-L1080)

```diff
-   41146: DD => {
-     DD.exports = function(DD, JD, FD, kD) {
-       var sD = self || window;
-       try {
-         try {
-           var UD;
-           try {
-             UD = new sD.Blob([DD])
-           } catch (pD) {
-             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
-           }
-           var xD = sD.URL || sD.webkitURL,
-             dD = xD.createObjectURL(UD),
-             uD = new sD[JD](dD, FD);
-           return xD.revokeObjectURL(dD), uD
-         } catch (pD) {
- ... (6 more removed lines; see GitHub link above)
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
+ ... (9 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/303.js` (Changed code · before: `L1083-L1087` → after: `L1205-L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405R1205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-be40d24ff9e5e20f7731bb0aa7aea2ee746cbbd4d4f8b80708387c96eb4c7405) · [After (L1205-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/303.js#L1205-L1220) · [Before (L1083-L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/303.js#L1083-L1087)

```diff
-   66163: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/draco_decoder_gltf_v2_1.1207caa8c6e38dc2aa04.wasm"
-   },
-   66158: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/draco_wasm_wrapper_gltf_v2_1.8b33994b6159ad3fc976.js"
+   47006: (II, JI, iI) => {
+     iI.d(JI, {
+       d: () => mI,
+       h: () => EI
+     });
+     var pI = iI(139),
+       rI = iI(45392);
+ 
+     function mI(II, JI) {
+       return "pet" === II || "aura" === II ? (0, rI.d)(JI, II) : null
+     }
+ 
+     function EI(II, JI) {
+       var iI, mI, EI;
+       return null !== (iI = null !== (mI = (0, pI.b)(II, JI)) && void 0 !== mI ? mI : null === (EI = (0, rI.h)(JI)) || void 0 === EI ? void 0 : EI.ownInFirstPerson) && void 0 !== iI && iI
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/304.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/304.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/304.js#L4-L6)

```diff
-   66172: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       default: () => UD
+   39503: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => rI,
+       e: () => mI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L8-L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/304.js#L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/304.js#L8-L9)

```diff
-     var kD = FD(41146),
-       sD = FD.n(kD);
+     var pI = iI(6305);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L12` → after: `L12-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L12-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/304.js#L12-L27) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/304.js#L12)

```diff
-       return sD()('/*! For license information please see f5x29.procGen.worker.99801c2e.worker.js.LICENSE.txt */\n(()=>{var DD={37:DD=>{const JD="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,FD=()=>JD.now(),kD=DD=>DD===1/0||(DD=> … [truncated]
+       if ("undefined" === typeof BroadcastChannel) return null;
+       const II = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
+       try {
+         const JI = new BroadcastChannel(pI.l);
+         JI.postMessage({
+           stored: II
+         }), JI.close()
+       } catch {
+         return null
+       }
+       return II
+     }
+ 
+     function mI(II) {
+       const JI = "object" === typeof II && null !== II ? II.stored : null;
+       return "string" === typeof JI ? JI : null
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L15-L18` → after: `L30-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L30-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/304.js#L30-L253) · [Before (L15-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/304.js#L15-L18)

```diff
-   41146: DD => {
-     DD.exports = function(DD, JD, FD, kD) {
-       var sD = self || window;
-       try {
+   39496: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI,
+       g: () => rI,
+       j: () => mI
+     });
+     var pI = iI(6305);
+     async function rI(II, JI, iI) {
+       let rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
+       const mI = EI(await II.getItem(pI.f, JI));
+       if (null === mI || rI()) return null;
+       const gI = await II.getItem(pI.j, JI);
+       return rI() ? null : (await async function(II) {
+         await Promise.all([II.removeItem(pI.f), II.removeItem(pI.j)])
+       }(II).catch(iI), {
+         pack: mI,
+ ... (208 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L20` → after: `L255-L409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L255-L409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/304.js#L255-L409) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/304.js#L20)

```diff
-           var UD;
+           const II = await Promise.race([JI.packKey(wI), PI.passed]);
+           if (null !== II && this.onGamePack && this.state.gameSource === II) return void gI();
+           if (null !== II && II === this.skippedKey) return void(this.De || this.picks !== mI || this.usePlayerPack());
+           xI = null === II ? null : await Promise.race([DI(wI, II, JI), PI.passed])
+         } catch (HI) {
+           const II = !this.De && this.picks === mI && this.holdsOtherGamePack(wI);
+           this.host.warn(`the texture pack of ${wI} didn't load: ${II?"the player's own shows":"the pack in play stays"}`, HI), II && this.usePlayerPack(), gI(), eI = {
+             error: HI
+           }
+         } finally {
+           PI.clear()
+         }
+         if (null !== eI) return void(EI() || this.isUsingCustomGameTexturePack(wI) || !await this.retryAfterFailure(wI, eI.error) || EI() || await this.packForGame(II, JI, void 0, rI));
+         if (EI()) return void gI();
+         null !== xI && (0, MI.k)(xI.pack) && (this.host.warn(`the texture pack of ${wI} names files on other sites: the player's own shows`, null), xI = null);
+         const LI = null !== xI && null !== this.playerPack && (0, kI.c)(xI.pack, this.playerPack),
+ ... (139 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L22` → after: `L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/304.js#L411) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/304.js#L22)

```diff
-             UD = new sD.Blob([DD])
+             II(this.state)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/304.js` (Changed code · before: `L24` → after: `L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0aR413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2f65f2f2ea48276c8bfe3083a240d714536923a74f19c26915d11fbbf55ee0a) · [After (L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/304.js#L413) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/304.js#L24)

```diff
-             (UD = new(sD.BlobBuilder || sD.WebKitBlobBuilder || sD.MozBlobBuilder || sD.MSBlobBuilder)).append(DD), UD = UD.getBlob()
+             this.host.warn("a texture pack listener threw", JI)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/305.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/305.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L4` → after: `L4-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L4-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/305.js#L4-L96) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/305.js#L4)

```diff
-   41240: (DD, JD, FD) => {
+   39511: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       packDisplayName: () => DI,
+       packModelMessage: () => LI,
+       packModelSummary: () => HI,
+       refusedPackModels: () => XI
+     });
+     var pI = iI(6230),
+       rI = iI(6238);
+     const mI = "DRACO",
+       EI = 0,
+       gI = 1,
+       wI = 0,
+       MI = 1,
+       uI = 32768;
+ 
+ ... (77 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L6-L8` → after: `L98-L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L98-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/305.js#L98-L153) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/305.js#L6-L8)

```diff
-       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, JD).getContext("2d", FD);
-       const kD = document.createElement("canvas");
-       return kD.width = DD, kD.height = JD, kD.getContext("2d", FD)
+       var pI, rI;
+       if (null === (pI = null === (rI = II.extensionsUsed) || void 0 === rI ? void 0 : rI.includes("KHR_draco_mesh_compression")) || void 0 === pI || !pI) return null;
+       for (const DI of null !== (mI = II.meshes) && void 0 !== mI ? mI : []) {
+         var mI;
+         for (const pI of DI.primitives) {
+           var EI, gI, wI, MI, uI, kI;
+           const rI = null === (EI = pI.extensions) || void 0 === EI ? void 0 : EI.KHR_draco_mesh_compression;
+           if ("object" !== typeof rI || null === rI) continue;
+           const mI = null === (gI = II.bufferViews) || void 0 === gI ? void 0 : gI[rI.bufferView];
+           if (null === JI || void 0 === mI) return eI;
+           const DI = null !== (wI = mI.byteOffset) && void 0 !== wI ? wI : 0,
+             LI = xI(JI.subarray(DI, DI + mI.byteLength));
+           if (null === LI && !iI) continue;
+           const XI = null !== (MI = II.accessors) && void 0 !== MI ? MI : [],
+             HI = null === (uI = XI[pI.attributes.POSITION]) || void 0 === uI ? void 0 : uI.count,
+             qI = void 0 === pI.indices ? 0 : null === (kI = XI[pI.indices]) || void 0 === kI ? void 0 : kI.count;
+ ... (40 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/305.js` (Changed code · before: `L12-L971` → after: `L157-L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961fR157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-0d6f0a6cafce04761432c5d365c1717203286bfd19908c3df172ca97a68d961f) · [After (L157-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/305.js#L157-L161) · [Before (L12-L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/305.js#L12-L971)

```diff
-       return DD.getContext("2d", JD)
-     }
-     FD.d(JD, {
-       c: () => sD,
-       f: () => kD
-     })
-   },
-   41519: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => dD
-     });
-     const kD = 1 << 20,
-       sD = 1 << 21,
-       UD = 1024,
-       xD = 2048;
- 
- ... (944 more removed lines; see GitHub link above)
+       const iI = Object.keys(JI);
+       if (0 === iI.length) return null;
+       if (1 === iI.length) return LI(II, iI[0], JI[iI[0]]);
+       const pI = iI.map((II => `"${II}" ${JI[II]}`)).join("; ");
+       return `Texture pack "${II}": ${iI.length} models were not loaded (${pI}). The default models are used instead.`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/306.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/306.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/306.js` (Changed code · before: `L4-L16` → after: `L5-L8304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-683fc6d2b1494739993f71ce6ce1a498ff24c15367e648423dc07b78dc0c03f4) · [After (L5-L8304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/306.js#L5-L8304) · [Before (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/306.js#L4-L16)

```diff
-   41180: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       ITEM_FILES_WITHOUT_SPRITE: () => dD,
-       ITEM_SPRITES: () => UD,
-       ITEM_SPRITES_WITHOUT_FILE: () => xD,
-       ITEM_SPRITE_RUNS: () => sD,
-       MAX_SPRITE_ITEM_ID: () => kD
-     });
-     const kD = 10404,
-       sD = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
-       UD = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
-       xD = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
-       dD = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
+   42842: (II, JI, iI) => {
+     function pI() {
+       return "object" === typeof process && "object" === typeof process.versions && "undefined" !== typeof process.versions.node
+     }
+ 
+     function rI(II) {
+       return II instanceof Uint8Array && (!pI() || !Buffer.isBuffer(II))
+     }
+ 
+     function mI(II) {
+       return II instanceof ArrayBuffer
+     }
+ 
+     function EI(II) {
+       return !!pI() && Buffer.isBuffer(II)
+     }
+ ... (8284 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/307.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/307.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710)

#### 1. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/307.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/307.js#L4)

```diff
-   41224: (DD, JD, FD) => {
+   46250: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/307.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/307.js#L6)

```diff
-       rasterNametag: () => xD
+       default: () => mI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L8-L56` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L9) · [Before (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/307.js#L8-L56)

```diff
-     var kD = FD(41229),
-       sD = FD(41231),
-       UD = FD(41337);
-     async function xD(DD) {
-       var JD;
-       await UD.k.load();
-       const FD = {
-           name: DD.name,
-           info: null,
-           colour: null !== (JD = DD.nameColour) && void 0 !== JD ? JD : "default",
-           ranks: DD.ranks,
-           effects: [],
-           health: null,
-           Dp: null,
-           hideNameSeed: null,
-           player: !DD.isYou && void 0 === DD.relation
- ... (33 more removed lines; see GitHub link above)
+     var pI = iI(41562),
+       rI = iI.n(pI);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L58-L75` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/307.js#L11-L12) · [Before (L58-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/307.js#L58-L75)

```diff
-     function yD(DD, JD) {
-       let {
-         canvas: FD,
-         x: kD,
-         width: sD
-       } = DD;
-       if (0 === sD || 0 === FD.height) return null;
-       if (eD ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === eD) return null;
-       const UD = eD.canvas;
-       UD.height = Math.min(FD.height, JD), UD.width = Math.max(1, Math.round(sD * UD.height / FD.height));
-       const xD = eD;
-       return xD.imageSmoothingQuality = "high", xD.drawImage(FD, kD, 0, sD, FD.height, 0, 0, UD.width, UD.height), {
-         cols: UD.width,
-         rows: UD.height,
- ... (2 more removed lines; see GitHub link above)
+     function mI() {
+       return rI()('/*! For license information please see replayMoments.worker.d15934f3.worker.js.LICENSE.txt */\n(()=>{var II={10:(II,JI,iI)=>{var pI=iI(17),rI=iI(37);II.exports={Protocol:pI.Service,assemble:pI.assembleProtocol},rI.copyOwnProperties(pI,II.exports)},17:(II,JI,iI) … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L77-L187` → after: `L14-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L14-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/307.js#L14-L19) · [Before (L77-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/307.js#L77-L187)

```diff
-     var hD = FD(757),
-       rD = FD(4429);
-     const GD = 30,
-       BD = 1e4;
-     var LD = FD(41224),
-       SD = FD(41394);
-     const fD = !1,
-       nD = {
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: UD.B
-       },
-       qD = xD.d * uD.e / uD.d;
- 
-     function ID(DD, JD, FD, uD) {
-       const eD = sD.j.openCharacter(DD, "player");
- ... (95 more removed lines; see GitHub link above)
+   },
+   41562: II => {
+     II.exports = function(II, JI, iI, pI) {
+       var rI = self || window;
+       try {
+         try {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/307.js` (Changed code · before: `L189` → after: `L21-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-1b40e6cbde8f76b3ee83c5a47f6798e00a5cba3f1c1ae7eb3d5267433ce40710) · [After (L21-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/307.js#L21-L31) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/307.js#L189)

```diff
-           LD = !0, null === (DD = CD) || void 0 === DD || DD(), eD.close()
+           try {
+             mI = new rI.Blob([II])
+           } catch (MI) {
+             (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
+           }
+           var EI = rI.URL || rI.webkitURL,
+             gI = EI.createObjectURL(mI),
+             wI = new rI[JI](gI, iI);
+           return EI.revokeObjectURL(gI), wI
+         } catch (MI) {
+           return new rI[JI]("data:application/javascript,".concat(encodeURIComponent(II)), iI)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/308.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/308.js` (60 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f)

#### 1. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L4-L7` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L7) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L4-L7)

```diff
-   44098: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => xD,
-       e: () => UD
+   66641: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       loadGlbAsset: () => CJ,
+       loadGlbTree: () => nJ
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L9-L10` → after: `L9-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L9-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L9-L11) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L9-L10)

```diff
-     var kD = FD(3047),
-       sD = FD(734);
+     var pI = iI(43657),
+       rI = iI(870),
+       mI = iI(1576);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L12-L13` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L13-L14) · [Before (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L12-L13)

```diff
-     function UD(DD, JD) {
-       return null !== DD.gameSource && (0, kD.o)(JD, DD.gameSource)
+     function EI(II) {
+       return (0, rI.isThroughDiscordProxy)() ? `https://${mI.b.discordDomain}/${II.href}` : II.href
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L16-L41` → after: `L24-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L24-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L24-L25) · [Before (L16-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L16-L41)

```diff
-     function xD(DD, JD) {
-       if (null === DD.gameSource || "" === DD.gameSource || null === JD) return !0;
-       const FD = (0, sD.n)(JD) ? (0, sD.y)(JD) : null;
-       return null !== FD && UD(DD, FD)
-     }
-   },
-   44063: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => dD
-     });
-     var kD = FD(715),
-       sD = FD(44068),
-       UD = FD(41602);
-     async function xD(DD) {
-       const JD = await (0, sD.g)({
-         Helmet: FD(44070),
- ... (10 more removed lines; see GitHub link above)
+     function xI() {
+       return uI()('(()=>{class II extends Error{}function JI(JI,iI){const pI=JI._malloc(iI);if(0===pI)throw new II(`Draco: the decoder\'s heap refused ${iI} bytes`);return pI}function iI(iI,pI,rI,mI){let EI=null,gI=null,wI=null;try{EI=new iI.Decoder,gI=new iI.DecoderBuffer,gI.Ini … [truncated]
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L43-L51` → after: `L27-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L27-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L27-L70) · [Before (L43-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L43-L51)

```diff
-     const dD = new class {
-       constructor() {
-         let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xD,
-           JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : sD.n;
-         this.decode = DD, this.register = JD, this.decoded = new Map
-       }
-       warm() {
-         for (let DD = 0; DD < kD.b.length; DD++) this.part(DD).catch((JD => {
-           console.warn(`The grayscale armour ${kD.b[DD]} image didn't decode ahead of use`, JD)
+     var kI = iI(114),
+       eI = iI(6911),
+       PI = iI(1029);
+     const DI = 2;
+     const LI = 1e3;
+     let XI = null,
+       HI = null;
+     const qI = [],
+       hI = [];
+     let ZI = 0;
+     const KI = {
+       decodes: 0,
+       workersStarted: 0,
+       mostWorkers: 0
+     };
+     let yI = null;
+ ... (28 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L53-L92` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L72) · [Before (L53-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L53-L92)

```diff
-       }
-       async load(DD, JD) {
-         const {
-           width: FD,
-           height: UD,
-           pixels: xD
-         } = await this.part(DD), dD = new ImageData(function(DD, JD) {
-           const FD = new Uint8ClampedArray(DD.length);
-           for (let kD = 0; kD < DD.length; kD += 4) FD[kD] = Math.round(DD[kD] * JD[0] / 255), FD[kD + 1] = Math.round(DD[kD + 1] * JD[1] / 255), FD[kD + 2] = Math.round(DD[kD + 2] * JD[2] / 255), FD[kD + 3] = DD[kD + 3];
-           return FD
-         }(xD, function(DD) {
-           return [DD >>> 16 & 255, DD >>> 8 & 255, 255 & DD]
-         }(JD)), FD, UD);
-         let uD;
-         try {
-           uD = await createImageBitmap(dD, {
- ... (24 more removed lines; see GitHub link above)
+       }))
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L163-L178` → after: `L76-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L76-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L76-L78) · [Before (L163-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L163-L178)

```diff
-       const JD = (0, kD.o)();
-       JD.catch((() => {}));
-       let sD = null;
-       return {
-         glbUrl: DD,
-         lifeformAtlasUrl: async DD => (await JD).lifeformAtlasUrl(DD),
-         armourAtlasUrl: async () => (await FD.e(10).then((() => FD(39111)))).armourAtlasUrl,
-         capeUrl: async DD => (await JD).capeUrl(DD),
-         attachmentImageUrl: async DD => (await JD).attachmentImageUrl(DD),
-         blockImageUrl: async DD => (await JD).blockImageUrl(DD),
-         groupAtlasUrl: async DD => (await JD).groupAtlasUrl(DD),
-         particleTextureUrl: async DD => (await JD).particleTextureUrl(DD),
-         particleItemUrl: async DD => (sD ??= FD.e(52).then((() => FD(56555))).catch((DD => {
-           throw sD = null, DD
-         })), (await sD).particleItemUrl(DD))
-       }
+       const JI = qI.indexOf(II); - 1 !== JI && qI.splice(JI, 1);
+       const iI = hI.shift();
+       iI && FI(iI)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L180-L255` → after: `L80-L102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L80-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L80-L102) · [Before (L180-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L180-L255)

```diff
-     class GD {
-       constructor(DD, JD) {
-         var FD, dD, uD, pD, zD;
-         let jD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-         this.sources = DD, this.onFailure = JD, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.grey … [truncated]
-         const tD = null !== (FD = jD.pace) && void 0 !== FD ? FD : sD.f,
-           eD = null !== (dD = jD.load) && void 0 !== dD ? dD : (DD, JD, FD) => (0, xD.j)(this, DD, jD.fetchImage, JD, FD);
-         this.load = (DD, JD, FD) => tD((() => eD(DD, JD, FD))), this.release = null !== (uD = jD.release) && void 0 !== uD ? uD : DD => {
-           (0, xD.r)(this, DD)
-         }, this.fetchFile = null !== (pD = jD.fetchFile) && void 0 !== pD ? pD : DD => (0, kD.i)(DD), this.greyscaleArmour = null !== (zD = jD.greyscaleArmour) && void 0 !== zD ? zD : UD.e
-       }
-       get waiting() {
-         return this.ready.length
-       }
-       get inFlight() {
-         return this.loading.size
- ... (60 more removed lines; see GitHub link above)
+ 
+     function CI(II, JI) {
+       II.busy = !0, II.releaseTimer && (clearTimeout(II.releaseTimer), II.releaseTimer = null);
+       II.worker.then((iI => {
+         const pI = ZI++;
+         iI.onmessage = rI => {
+           let {
+             data: mI
+           } = rI;
+           if (("decoded" === mI.id || "decodeError" === mI.id) && mI.seq === pI) {
+             if (iI.onmessage = null, iI.onerror = null, "decoded" === mI.id) return KI.decodes++, JI.resolve({
+               indices: mI.indices,
+               attributes: mI.attributes,
+               totalVertices: mI.totalVertices
+             }), void(() => {
+               const JI = hI.shift();
+ ... (7 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L257-L265` → after: `L104-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L104-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L104-L106) · [Before (L257-L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L257-L265)

```diff
-       }
-       dispose() {
-         this.ue = !0, this.loading.clear(), this.ready.length = 0;
-         for (const DD of this.answered.keys()) this.release(DD);
-         this.answered.clear()
-       }
-       want(DD) {
-         const JD = BD(DD);
-         if (this.loading.has(JD)) return;
+         }, iI.onerror = pI => {
+           iI.onmessage = null, iI.onerror = null, iI.terminate(), JI.reject(new Error(`Draco: the decode worker failed: ${pI.message}`)), nI(II)
+         };
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L267` → after: `L108-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L108-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L108-L112) · [Before (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L267)

```diff
-           key: DD
+           id: "decode",
+           seq: pI,
+           data: JI.data,
+           attributeIds: JI.attributeIds,
+           expected: JI.expected
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L269-L337` → after: `L114-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L114-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L114-L117) · [Before (L269-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L269-L337)

```diff
-         this.loading.set(JD, FD), this.loadKey(DD).then((kD => {
-           this.ue || this.loading.get(JD) !== FD ? this.release(kD.id) : (this.loading.delete(JD), this.answered.set(kD.id, DD), this.ready.push({
-             record: SD(DD, eD, kD),
-             key: DD,
-             id: kD.id
-           }))
-         }), (kD => {
-           if (this.ue || this.loading.get(JD) !== FD) return;
-           this.loading.delete(JD), this.onFailure({
-             key: DD,
-             error: kD
-           });
-           const sD = kD instanceof xD.b && "decode" === kD.stage ? yD : hD;
-           this.ready.push({
-             record: SD(DD, sD, null),
-             key: DD,
- ... (53 more removed lines; see GitHub link above)
+         iI.postMessage(rI, [JI.data.buffer])
+       }), (iI => {
+         JI.reject(iI instanceof Error ? iI : new Error(String(iI))), nI(II)
+       }))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L341-L353` → after: `L121-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L121-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L121-L136) · [Before (L341-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L341-L353)

```diff
-       let {
-         kind: JD,
-         index: FD,
-         word: kD
-       } = DD;
-       return `${JD}:${FD}:${kD}`
-     }
- 
-     function LD(DD, JD) {
-       if (null === DD) throw new xD.b("fetch", `no URL for image ${BD(JD)}`, {
-         cause: null
-       });
-       return DD
+       const JI = qI.find((II => !II.busy));
+       if (JI) CI(JI, II);
+       else {
+         if (yI ??= (0, eI.e)() ? 1 : function(II, JI) {
+             const iI = II ? Math.max(1, Math.min(Math.floor(.5 * II), 4)) : 1;
+             return JI ? Math.min(iI, DI) : iI
+           }("object" === typeof navigator ? navigator.hardwareConcurrency : void 0, (0, kI.isMobile)()), qI.length < yI) {
+           const JI = {
+             worker: cI(),
+             busy: !0,
+             releaseTimer: null
+           };
+           return qI.push(JI), KI.mostWorkers = Math.max(KI.mostWorkers, qI.length), void CI(JI, II)
+         }
+         hI.push(II)
+       }
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L357-L360` → after: `L140-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L140-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L140-L148) · [Before (L357-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L357-L360)

```diff
-       var kD, sD, UD;
-       const xD = new Uint8Array(16),
-         dD = new DataView(xD.buffer);
-       return dD.setUint8(0, DD.kind), dD.setUint8(1, DD.index), dD.setUint8(2, JD), dD.setUint32(4, DD.word, !0), dD.setUint32(8, null !== (kD = null === FD || void 0 === FD ? void 0 : FD.id) && void 0 !== kD ? kD : 0, !0), dD.setUint16(12, Math.min(null !== (sD = null === FD ||  … [truncated]
+       return new Promise(((pI, rI) => {
+         FI({
+           data: new Int8Array(II.buffer, II.byteOffset, II.byteLength).slice(),
+           attributeIds: JI,
+           expected: iI,
+           resolve: pI,
+           reject: rI
+         })
+       }))
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L362-L364` → after: `L150-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L150-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L150-L160) · [Before (L362-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L362-L364)

```diff
-     const fD = 1179937895,
-       nD = 1313821514,
-       qD = 5130562;
+     var AI = iI(45511),
+       VI = iI(45520),
+       bI = iI(6238),
+       WI = iI(6230);
+     const GI = {
+       index: -1,
+       magFilter: void 0,
+       minFilter: void 0,
+       wrapS: void 0,
+       wrapT: void 0
+     };
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L367-L370` → after: `L163-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L163-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L163-L169) · [Before (L367-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L367-L370)

```diff
-       var JD;
-       const FD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
-       if (DD.byteLength < 20 || FD.getUint32(0, !0) !== fD || FD.getUint32(16, !0) !== nD) return [];
-       let kD, sD = 20 + FD.getUint32(12, !0);
+       const JI = (0, WI.i)(II.byteLength);
+       if (JI) throw new bI.t(JI);
+       const {
+         json: iI,
+         bin: pI
+       } = (0, bI.H)(II), rI = (0, WI.e)(iI, pI);
+       if (rI) throw new bI.t(rI);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L372-L448` → after: `L171-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L171-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L171-L338) · [Before (L372-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L372-L448)

```diff
-         kD = JSON.parse((new TextDecoder).decode(DD.subarray(20, sD)))
-       } catch {
-         return []
-       }
-       for (; sD + 8 <= DD.byteLength && FD.getUint32(sD + 4, !0) !== qD;) sD += 8 + FD.getUint32(sD, !0);
-       const UD = null !== (JD = kD.images) && void 0 !== JD ? JD : [];
-       if (0 === UD.length || sD + 8 > DD.byteLength) return UD.map((() => null));
-       const xD = DD.subarray(sD + 8, Math.min(DD.byteLength, sD + 8 + FD.getUint32(sD, !0)));
-       return UD.map((DD => {
-         var JD, FD, sD;
-         const UD = void 0 === DD.bufferView || null === (JD = kD.bufferViews) || void 0 === JD ? void 0 : JD[DD.bufferView];
-         if (!UD || 0 !== (null !== (FD = UD.buffer) && void 0 !== FD ? FD : 0) || void 0 === UD.byteLength) return null;
-         const dD = null !== (sD = UD.byteOffset) && void 0 !== sD ? sD : 0,
-           uD = dD + UD.byteLength;
-         return uD <= xD.byteLength ? xD.slice(dD, uD) : null
-       }))
- ... (61 more removed lines; see GitHub link above)
+         return function(II, JI) {
+           var iI, pI, rI, mI, EI, gI, wI, MI, uI, xI, kI, eI, PI, DI, LI;
+           const XI = new Map,
+             HI = iI => {
+               let pI = XI.get(iI);
+               if (!pI) {
+                 var rI;
+                 const mI = II.bufferViews[iI],
+                   EI = null !== (rI = mI.byteOffset) && void 0 !== rI ? rI : 0;
+                 pI = {
+                   index: iI,
+                   bytes: JI.subarray(EI, EI + mI.byteLength),
+                   byteStride: mI.byteStride
+                 }, XI.set(iI, pI)
+               }
+               return pI
+ ... (152 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L450-L453` → after: `L340-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L340-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L340-L349) · [Before (L450-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L450-L453)

```diff
-       change(DD) {
-         const JD = this.current;
-         if (DD(), this.current !== JD)
-           for (const FD of this.listeners) FD()
+     }
+     async function oI(II, JI) {
+       var iI, pI;
+       const rI = II.draco;
+       if (!rI) throw new bI.o("not a Draco primitive");
+       let mI;
+       try {
+         mI = await JI(rI.bufferView.bytes, rI.attributeIds, rI.expected)
+       } catch (MI) {
+         throw new bI.o(`Draco decoding failed: ${MI instanceof Error?MI.message:String(MI)}`)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L455-L473` → after: `L351-L359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L351-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L351-L359) · [Before (L455-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L455-L473)

```diff
-     };
- 
-     function xD(DD, JD) {
-       return {
-         ...DD,
-         armourAtlasUrl: () => {
-           var FD, kD;
-           return null !== (FD = null === (kD = JD()) || void 0 === kD ? void 0 : kD.armourAtlasUrl()) && void 0 !== FD ? FD : DD.armourAtlasUrl()
-         },
-         lifeformAtlasUrl: FD => uD(JD(), (DD => DD.LIFEFORM_ATLAS_PATHS[FD]), (() => DD.lifeformAtlasUrl(FD))),
-         groupAtlasUrl: FD => uD(JD(), (DD => DD.GROUP_ATLAS_PATHS[FD]), (() => DD.groupAtlasUrl(FD))),
-         particleItemUrl: kD => pD(JD(), (async () => {
-           const DD = await FD.e(52).then((() => FD(56555))).catch((() => null));
-           return (null === DD || void 0 === DD ? void 0 : DD.particleItemSprite(kD)) || null
-         }), (() => DD.particleItemUrl(kD))),
-         blockImageUrl: FD => pD(JD(), (async () => {
- ... (3 more removed lines; see GitHub link above)
+       const {
+         vertices: EI,
+         indices: gI,
+         components: wI
+       } = rI.expected;
+       if (mI.totalVertices !== EI || (null !== (iI = null === (pI = mI.indices) || void 0 === pI ? void 0 : pI.length) && void 0 !== iI ? iI : 0) !== gI || mI.attributes.some((II => II.size !== wI[II.kind] || II.data.length !== EI * II.size))) throw new bI.o("Draco decoding gave  … [truncated]
+       for (const uI of mI.attributes) {
+         const II = rI.normalized[uI.kind];
+         void 0 !== II && (uI.normalized = II)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L477-L496` → after: `L365-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L365-L368) · [Before (L477-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L477-L496)

```diff
-     function dD() {
-       return (0, sD.o)().catch((() => null))
-     }
- 
-     function uD(DD, JD, FD) {
-       return pD(DD, (async () => {
-         var DD;
-         const FD = await dD(),
-           kD = null === FD ? null : JD(FD),
-           sD = null !== (DD = null === kD || void 0 === kD ? void 0 : kD.slice(kD.lastIndexOf("/") + 1)) && void 0 !== DD ? DD : null;
-         return "Player_Atlas" === sD ? null : sD
-       }), FD)
-     }
-     async function pD(DD, JD, FD) {
-       if (null !== DD) {
-         const FD = await JD(),
- ... (4 more removed lines; see GitHub link above)
+     function sI(II, JI) {
+       var iI;
+       const pI = null !== (iI = fI.get(II)) && void 0 !== iI ? iI : JI(II);
+       return fI.set(II, pI), pI
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L501-L526` → after: `L372-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L372-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L372-L376) · [Before (L501-L526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L501-L526)

```diff
-       const JD = [kD.h.ArmourAtlas, kD.h.LifeformAtlas, kD.h.GroupAtlas, kD.h.BlockImage, kD.h.Particle];
-       DD.reload(JD, (DD => {
-         switch (DD.kind) {
-           case kD.h.Particle:
-             return DD.index === kD.l.Item;
-           case kD.h.LifeformAtlas:
-             return DD.word !== zD;
-           default:
-             return !0
-         }
-       }))
-     }
-   },
-   43989: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => kD,
- ... (10 more removed lines; see GitHub link above)
+       const JI = II.bufferView,
+         iI = 5125 === II.componentType ? Uint32Array : Uint16Array,
+         pI = JI.bytes.buffer,
+         rI = JI.bytes.byteOffset + (II.byteOffset || 0);
+       return rI % iI.BYTES_PER_ELEMENT !== 0 ? new iI(pI.slice(rI, rI + II.count * iI.BYTES_PER_ELEMENT), 0) : new iI(pI, rI, II.count)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L529-L536` → after: `L379-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L379-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L379-L388) · [Before (L529-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L529-L536)

```diff
-     function UD() {
-       return new Promise((() => {}))
-     }
- 
-     function xD(DD) {
-       uD((() => {
-         window.location.replace(DD(window.location.href))
-       }))
+     function SI(II, JI) {
+       if (II.min && II.max) return [new Float64Array(II.min), new Float64Array(II.max)];
+       const iI = JI.find((II => {
+           let {
+             kind: JI
+           } = II;
+           return "position" === JI
+         })),
+         pI = iI ? (0, VI.f)(iI, II.count) : new Float32Array(0);
+       return (0, VI.v)(pI.length / 3, ((II, JI) => pI[3 * II + JI]))
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L540-L547` → after: `L392-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L392-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L392-L427) · [Before (L540-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L540-L547)

```diff
-       Promise.resolve().then((() => FD(121))).then((JD => {
-         let {
-           currentUrl: FD
-         } = JD;
-         xD((() => FD.mergeSearchParamsInto(DD)))
-       }), (() => {
-         xD((() => DD))
-       }))
+       const JI = II.attributes.map((II => {
+           var JI, iI;
+           let {
+             kind: pI,
+             accessor: rI
+           } = II;
+           const {
+             bufferView: mI,
+             numComponents: EI
+           } = rI;
+           if (!mI) {
+             return {
+               kind: pI,
+               data: sI(rI, (() => new Float32Array(EI * rI.count))),
+               offset: 0,
+               stride: 4 * EI,
+ ... (20 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L550-L551` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L431-L432) · [Before (L550-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L550-L551)

```diff
-     function uD(DD) {
-       null !== window.onbeforeunload ? Promise.resolve().then((() => FD(2481))).then((JD => {
+     function aI(II, JI) {
+       const iI = JI.attributes.map((II => {
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L553` → after: `L434-L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L434-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L434-L439) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L553)

```diff
-           prepareForUnloadWithoutConfirmation: FD
+           kind: JI,
+           data: iI,
+           size: pI,
+           byteOffset: rI,
+           byteStride: mI,
+           normalized: EI
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L555-L558` → after: `L441-L448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L441-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L441-L448) · [Before (L555-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L555-L558)

```diff
-         try {
-           FD()
-         } catch (kD) {
-           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", kD), window.onbeforeunload = null
+         return {
+           kind: JI,
+           data: iI,
+           offset: rI,
+           stride: mI,
+           components: pI,
+           glType: 5120 + dI.indexOf(iI.constructor),
+           isNormalized: EI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L560-L593` → after: `L450-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L450-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L450-L451) · [Before (L560-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L560-L593)

```diff
-         DD()
-       }), (() => {
-         window.onbeforeunload = null, DD()
-       })) : DD()
-     }
-   },
-   41196: (DD, JD, FD) => {
-     FD.d(JD, {
-       A: () => BD,
-       B: () => hD,
-       d: () => LD,
-       g: () => tD,
-       j: () => rD,
-       n: () => yD,
-       r: () => eD,
-       v: () => SD,
- ... (18 more removed lines; see GitHub link above)
+       }));
+       return new VI.e(iI, JI.indices, JI.totalVertices, ...SI(II.position, iI))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L596-L605` → after: `L454-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L454-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L454-L456) · [Before (L596-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L596-L605)

```diff
-     function eD() {
-       let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sD;
-       xD + dD.length === 0 && (uD = !1);
-       const JD = {
-         fps: DD
-       };
-       return dD.push(JD), () => {
-         const DD = dD.indexOf(JD);
-         DD >= 0 && dD.splice(DD, 1)
-       }
+     function OI(II) {
+       const JI = II.lastIndexOf("/");
+       return JI < 0 ? II : II.substring(JI + 1)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L609` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L460-L461) · [Before (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L609)

```diff
-       DD && (pD = !0)
+       const JI = II.lastIndexOf("/");
+       return JI < 0 ? "" : II.substring(0, JI + 1)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L612-L613` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L464-L465) · [Before (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L612-L613)

```diff
-     function hD() {
-       return pD
+     function RI(II) {
+       return II.name || `node${II.index}`
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L617` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L488-L490) · [Before (L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L617)

```diff
-       uD = DD
+       var JI, iI, pI, rI;
+       const mI = null !== (JI = II.minFilter) && void 0 !== JI ? JI : 9987;
+       return 9729 === (null !== (iI = II.magFilter) && void 0 !== iI ? iI : 9729) ? null !== (pI = UI[mI]) && void 0 !== pI ? pI : 3 : null !== (rI = lI[mI]) && void 0 !== rI ? rI : 4
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L620-L621` → after: `L497-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L497-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L497-L499) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L620-L621)

```diff
-     function GD() {
-       return xD > 0
+     function BI(II) {
+       var JI;
+       return null !== (JI = zI[null !== II && void 0 !== II ? II : 10497]) && void 0 !== JI ? JI : 1
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L625` → after: `L503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L503) · [Before (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L625)

```diff
-       return (0, kD.d)(DD), !(xD + dD.length > 0 && (uD || DD - zD < 1e3 / Math.min(xD > 0 ? sD : 1 / 0, ...dD.map((DD => DD.fps))) - UD)) && (zD = DD, !0)
+       return 9728 === II.minFilter || 9729 === II.minFilter
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L629-L630` → after: `L507-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L507-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L507-L512) · [Before (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L629-L630)

```diff
-       return jD.push(DD), () => {
-         jD = jD.filter((JD => JD !== DD))
+       var JI, iI, pI;
+       const rI = Float64Array.from(null !== (JI = II.scale) && void 0 !== JI ? JI : [1, 1, 1]);
+       return II.hasCamera && (rI[0] = -1), {
+         translation: Float64Array.from(null !== (iI = II.translation) && void 0 !== iI ? iI : [0, 0, 0]),
+         rotation: Float64Array.from(null !== (pI = II.rotation) && void 0 !== pI ? pI : [0, 0, 0, 1]),
+         scale: rI
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L634-L642` → after: `L516-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L516-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L516-L523) · [Before (L634-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L634-L642)

```diff
-     function SD() {
-       if (0 === jD.length) return;
-       const DD = jD;
-       jD = [];
-       for (const FD of DD) try {
-         FD()
-       } catch (JD) {
-         console.warn("[bloxd-previews] an after-draw callback threw", JD)
-       }
+     function iJ(II, JI) {
+       let {
+         translation: iI,
+         rotation: pI,
+         scale: rI
+       } = II;
+       const mI = new Float32Array(16);
+       return (0, AI.d)(rI, 0, pI, 0, iI, 0, mI), JI && (0, AI.k)(mI, JI, 0, mI), mI
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L644-L671` → after: `L525-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L525-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L525-L649) · [Before (L644-L671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L644-L671)

```diff
-   },
-   44005: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => nD,
-       h: () => tD,
-       i: () => LD,
-       l: () => fD,
-       n: () => SD,
-       q: () => qD
-     });
-     var kD = FD(850),
-       sD = FD(18),
-       UD = FD(22),
-       xD = FD(5689),
-       dD = FD(1578),
-       uD = FD(38553),
- ... (12 more removed lines; see GitHub link above)
+     class pJ {
+       constructor(II, JI, iI, pI) {
+         this.model = II, this.decode = JI, this.fileInfo = iI, this.uniqueRootUrl = pI, this.primitives = void 0, this.parents = new Map, this.uses = new Map, this.own = new Map;
+         const rI = new Set,
+           mI = (JI, iI) => {
+             const pI = II.nodes[JI];
+             if (this.parents.has(pI)) throw new bI.o(`/nodes/${JI}: Invalid recursive node hierarchy`);
+             this.parents.set(pI, iI);
+             const EI = null === pI.mesh ? [] : II.meshes[pI.mesh].primitives,
+               gI = EI.map((II => {
+                 const JI = EI.length > 1;
+                 return {
+                   name: JI ? `${RI(pI)}_primitive${II.index}` : RI(pI),
+                   node: pI,
+                   primitive: II,
+                   part: JI,
+ ... (109 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L673-L682` → after: `L651-L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L651-L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L651-L652) · [Before (L673-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L673-L682)

```diff
-         }(sD.e.get("clientEscMenuOptions"), JD);
-       return FD.sampleCount > 1 && (0, uD.b)() && (FD.sampleCount = 1), FD.n = null !== (DD = (0, uD.m)()) && void 0 !== DD ? DD : FD.n, kD.j.includes((0, zD.getSoftwareRenderer)()) && (FD.sampleCount = 1, FD.n = Math.max(FD.n, (0, xD.s)(jD.t.pixelScale, JD))), FD
-     }
-     let eD = null,
-       yD = null;
-     const hD = new Set;
-     let rD = null;
- 
-     function GD() {
-       for (const DD of hD) DD()
+         }
+       }
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L684-L688` → after: `L654-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L654-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L654-L694) · [Before (L684-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L684-L688)

```diff
- 
-     function BD() {
-       if (null === eD) {
-         const DD = document.createElement("div");
-         DD.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", DD.setAttribute("aria-hidden", "true"), document.body.append(DD), yD = DD, eD = new xD.c(DD, GD)
+     async function rJ(II, JI, iI, pI, rI, mI) {
+       let EI = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
+       const gI = function(II, JI, iI) {
+           return "string" !== typeof JI ? {
+             url: "",
+             rootUrl: II,
+             name: iI()
+           } : JI ? JI.startsWith("data:") ? {
+             url: JI,
+             rootUrl: II,
+             name: ""
+           } : II ? {
+             url: II + JI,
+             rootUrl: II,
+             name: JI
+           } : {
+ ... (25 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L694-L696` → after: `L702-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L702-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L702-L707) · [Before (L694-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L694-L696)

```diff
-       const JD = (0, xD.l)(),
-         [FD, kD] = BD().size(JD);
-       return (0, xD.k)(FD, kD, JD, DD.n)
+       if (null === II || void 0 === II || !II.min || !II.max) return null;
+       const [JI, iI, pI] = II.min, [rI, mI, EI] = II.max, {
+         BoundingInfo: gI,
+         pC: wI
+       } = (0, mJ.d)();
+       return new gI(new wI(JI, iI, pI), new wI(rI, mI, EI))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L700-L705` → after: `L711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L711) · [Before (L700-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L700-L705)

```diff
-       var JD, FD, kD, sD;
-       const UD = (0, xD.l)(),
-         [uD, pD] = BD().size(UD);
-       if (uD <= 0 || pD <= 0) return null;
-       const zD = (0, xD.k)(uD, pD, UD, tD().n);
-       return (0, xD.g)(DD, zD), DD.style.left = `${null!==(JD=null===(FD=rD)||void 0===FD?void 0:FD.rect.left)&&void 0!==JD?JD:0}px`, DD.style.top = `${null!==(kD=null===(sD=rD)||void 0===sD?void 0:sD.rect.top)&&void 0!==kD?kD:0}px`, (0, dD.nb)(DD.style, rD), zD
+       (0, EJ.e)(II) || (II.geometry && II.geometry.useBoundingInfoFromGeometry ? II._updateBoundingInfo() : II.refreshBoundingInfo(!0, !0))
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L707-L709` → after: `L713-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR713) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L713-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L713-L795) · [Before (L707-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L707-L709)

```diff
- 
-     function fD(DD) {
-       rD = DD, BD(), (0, dD.db)(yD.style, DD, ""), GD()
+     class uJ {
+       constructor(II, JI) {
+         this.ip = II, this.decode = JI, this.bufferData = Promise.resolve(), this.viewData = new Map, this.viewBuffers = new Map, this.vertexBuffers = new Map, this.dracoGeometry = new Map
+       }
+       viewBytes(II) {
+         let JI = this.viewData.get(II.index);
+         return JI || (JI = this.bufferData.then((() => II.bytes)), this.viewData.set(II.index, JI)), JI
+       }
+       viewBuffer(II) {
+         let JI = this.viewBuffers.get(II.index);
+         return JI || (JI = this.viewBytes(II).then((II => new((0, mJ.d)().ux)(this.ip.DH(), II, !1))), this.viewBuffers.set(II.index, JI)), JI
+       }
+       vertexBuffer(II, JI) {
+         const {
+           kind: iI,
+           data: pI
+ ... (67 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L713` → after: `L806-L809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L806-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L806-L809) · [Before (L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L713)

```diff
-       DD.style.imageRendering = (0, xD.E)(JD.pixelated)
+       II.metadata = II.metadata || {};
+       const iI = II._internalMetadata = II._internalMetadata || {},
+         pI = iI.rV = iI.rV || {};
+       (pI.pointers = pI.pointers || []).push(JI)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L717-L723` → after: `L813-L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L813-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L813-L815) · [Before (L717-L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L717-L723)

```diff
-       const FD = (0, UD.j)("appManagerUpdated|clientEscMenuOptions", (() => {
-           nD(DD, tD()), JD()
-         })),
-         kD = (0, uD.B)(JD),
-         sD = (0, pD.u)(JD);
-       return BD(), hD.add(JD), () => {
-         FD(), kD(), sD(), hD.delete(JD)
+       if (JI && Object.keys(JI).length > 0) {
+         const iI = II.metadata = II.metadata || {};
+         (iI.rV = iI.rV || {}).extras = JI
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L726-L737` → after: `L818-L835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L818-L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L818-L835) · [Before (L726-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L726-L737)

```diff
-   },
-   44095: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => UD
-     });
-     var kD = FD(44098),
-       sD = FD(44091);
-     const UD = new class {
-       constructor(DD) {
-         this.pack = DD, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, DD.onWanted((() => {
-           this.release()
-         }))
+ 
+     function ZJ(II, JI) {
+       JI.position = II.translation ? eJ.j.FromArray(II.translation) : eJ.j.Zero(), JI.rotationQuaternion = II.rotation ? eJ.e.FromArray(II.rotation) : eJ.e.Identity(), JI.Gx = II.scale ? eJ.j.FromArray(II.scale) : eJ.j.One()
+     }
+     class KJ {
+       constructor(II, JI) {
+         if (this.ip = II, this.meshes = [], this.transformNodes = [], this.geometries = [], this.materials = [], this.textures = [], this.rootNodes = [], this.release = null, JI) {
+           const JI = II.DH(),
+             iI = II.y_.add((() => {
+               this.dispose()
+             })),
+             pI = JI.siI.add((() => {
+               for (const II of [...this.geometries, ...this.meshes, ...this.textures]) II._rebuild()
+             }));
+           this.release = () => {
+             II.y_.remove(iI), JI.siI.remove(pI)
+ ... (2 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L739-L744` → after: `L837-L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L837-L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L837-L838) · [Before (L739-L744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L739-L744)

```diff
-       setGame(DD) {
-         if (void 0 === DD && null !== this.hold) return void(this.endedWhileHeld = !0);
-         this.hold = null, this.endedWhileHeld = !1;
-         const JD = this.inGame();
-         if (this.game = DD, this.update(), this.inGame() !== JD)
-           for (const FD of this.gameListeners) FD()
+       getNodes() {
+         return [...this.meshes, ...this.transformNodes]
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L746-L747` → after: `L840-L848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L840-L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L840-L848) · [Before (L746-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L746-L747)

```diff
-       inGame() {
-         return void 0 !== this.game
+       addAllToScene() {
+         if (this.release) {
+           this.release(), this.release = null;
+           for (const II of this.meshes) this.ip.TiI(II);
+           for (const II of this.materials) this.ip.addMaterial(II);
+           for (const II of this.geometries) this.ip.addGeometry(II);
+           for (const II of this.transformNodes) this.ip.addTransformNode(II);
+           for (const II of this.textures) this.ip.addTexture(II)
+         }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L749-L751` → after: `L850-L854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L850-L854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L850-L854) · [Before (L749-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L749-L751)

```diff
-       onGameChange(DD) {
-         return this.gameListeners.add(DD), () => {
-           this.gameListeners.delete(DD)
+       dispose() {
+         var II;
+         for (const JI of [this.meshes, this.materials, this.geometries, this.transformNodes, this.textures]) {
+           for (const II of JI.slice()) II.dispose();
+           JI.length = 0
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L754-L757` → after: `L863-L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L863-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L863-L872) · [Before (L754-L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L754-L757)

```diff
-       unwantedLeave(DD) {
-         DD && void 0 !== this.game ? this.hold = {
-           game: this.game
-         } : this.release()
+       create(II) {
+         if (this.lite) return II();
+         const JI = this.ip;
+         JI._blockEntityCollection = !!this.container;
+         try {
+           const JI = II();
+           return this.container && (JI._parentContainer = this.container), JI
+         } finally {
+           JI._blockEntityCollection = !1
+         }
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L759-L760` → after: `L874-L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L874-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L874-L875) · [Before (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L759-L760)

```diff
-       rejoinHold() {
-         return this.hold
+       node(II, JI) {
+         return this.create((() => this.lite ? JI ? (0, PJ.b)(this.lite, II) : (0, PJ.k)(this.lite, II) : JI ? new((0, mJ.d)().Mesh)(II, this.ip) : new((0, mJ.d)().TransformNode)(II, this.ip)))
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L762-L763` → after: `L877-L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L877-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L877-L904) · [Before (L762-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L762-L763)

```diff
-       releaseHold(DD) {
-         null !== DD && DD === this.hold && this.release()
+       async load() {
+         var II;
+         this.asset.model.json.nodes && this.createRoot();
+         const JI = this.lite ? null : this.ip,
+           iI = null !== (II = null === JI || void 0 === JI ? void 0 : JI.blockMaterialDirtyMechanism) && void 0 !== II && II;
+         let pI;
+         JI && (JI.blockMaterialDirtyMechanism = !0);
+         try {
+           pI = this.loadScene()
+         } finally {
+           null === JI || void 0 === JI || JI._forceBlockMaterialDirtyMechanism(iI)
+         }
+         await pI;
+         const {
+           root: rI,
+           tree: mI
+ ... (12 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L765-L768` → after: `L906-L908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L906-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L906-L908) · [Before (L765-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L765-L768)

```diff
-       release() {
-         if (null === this.hold) return;
-         const DD = this.endedWhileHeld;
-         this.hold = null, this.endedWhileHeld = !1, DD && this.setGame(void 0)
+       createRoot() {
+         const II = this.node("__root__", !0);
+         this.root = II, II.Iy(!1), this.ip.useRightHandedSystem || ZJ(QI, II)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L770-L771` → after: `L910-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR910) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L910-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L910-L915) · [Before (L770-L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L770-L771)

```diff
-       setSettled(DD) {
-         this.settle = DD, this.update()
+       loadScene() {
+         const II = [];
+         for (const JI of this.asset.model.rootNodes) II.push(this.loadNode(this.asset.model.nodes[JI], (II => {
+           II.parent = this.root
+         })));
+         return II.push(Promise.resolve()), Promise.all(II).then((() => {}))
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L773-L774` → after: `L917-L947`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L917-L947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L917-L947) · [Before (L773-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L773-L774)

```diff
-       update() {
-         void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, kD.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
+       loadNode(II, JI) {
+         const iI = `/nodes/${II.index}`,
+           pI = [],
+           rI = rI => {
+             if (qJ(rI, iI), ZJ(II, rI), II.hasCamera && !this.ip.useRightHandedSystem) {
+               const {
+                 Gx: II
+               } = rI;
+               II.set(-1, II.y, II.z)
+             }
+             for (const JI of II.children) pI.push(this.loadNode(this.asset.model.nodes[JI], (II => {
+               II.parent = rI
+             })));
+             (iI => {
+               hJ(iI, II.extras), JI(iI)
+             })(rI)
+ ... (15 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L776-L814` → after: `L949-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR949) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L949-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L949-L967) · [Before (L776-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L776-L814)

```diff
-     }(sD.f)
-   },
-   44068: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => pD,
-       f: () => nD,
-       g: () => zD,
-       j: () => bD,
-       k: () => eD,
-       n: () => VD,
-       p: () => ZD,
-       r: () => iD,
-       u: () => mD,
-       x: () => CD
-     });
-     var kD = FD(3297),
- ... (23 more removed lines; see GitHub link above)
+       loadMesh(II, JI, iI, pI) {
+         const rI = [],
+           mI = RI(JI);
+         if (1 === iI.primitives.length) {
+           const pI = iI.primitives[0];
+           rI.push(this.loadPrimitive(`${II}/primitives/${pI.index}`, mI, pI, (II => {
+             this.nodeObjects.set(JI.index, II), this.nodePrimitives.set(JI.index, [II])
+           })))
+         } else {
+           const pI = this.node(mI, !1);
+           this.nodeObjects.set(JI.index, pI);
+           const EI = [];
+           this.nodePrimitives.set(JI.index, EI);
+           for (const JI of iI.primitives) rI.push(this.loadPrimitive(`${II}/primitives/${JI.index}`, `${mI}_primitive${JI.index}`, JI, (II => {
+             II.parent = pI, EI.push(II)
+           })))
+ ... (3 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L816-L839` → after: `L969-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L969-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L969-L985) · [Before (L816-L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L816-L839)

```diff
-     }
-     let tD = null;
- 
-     function eD(DD) {
-       tD = DD
-     }
-     async function yD(DD, JD, FD) {
-       const kD = tD,
-         sD = null === kD ? 0 : performance.now();
-       let UD, xD = 0;
-       try {
-         const JD = new Blob([DD.slice()], {
-             type: "image/png"
-           }),
-           sD = createImageBitmap(JD, {
-             premultiplyAlpha: "none",
- ... (8 more removed lines; see GitHub link above)
+       loadPrimitive(II, JI, iI, pI) {
+         const rI = [],
+           mI = this.node(JI, !0);
+         if (mI.sideOrientation = this.ip.useRightHandedSystem ? DJ.e.CounterClockWiseSideOrientation : DJ.e.ClockWiseSideOrientation, rI.push(this.geometryData.load(II, iI, mI).then((II => {
+             if ((0, EJ.e)(mI)) {
+               var JI, iI;
+               const pI = II;
+               mI.replaceModel(pI, Int32Array.of(0, null !== (JI = null === (iI = pI.indexData) || void 0 === iI ? void 0 : iI.length) && void 0 !== JI ? JI : pI.vertexCount, 0, pI.vertexCount))
+             } else this.create((() => (II.applyToMesh(mI), II)))
+           }))), this.materials) {
+           const II = 0 === iI.mode ? DJ.e.PointListDrawMode : DJ.e.TriangleFillMode,
+             JI = null === iI.material ? null : this.asset.model.materials[iI.material];
+           rI.push(this.loadMaterial(JI, II, (II => {
+             mI.material = II
+           })))
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L841-L852` → after: `L987-L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L987-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L987-L991) · [Before (L841-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L841-L852)

```diff
-       if (null !== kD) try {
-         kD({
-           url: JD,
-           bytes: DD.byteLength,
-           width: UD.width,
-           height: UD.height,
-           startMs: sD,
-           returnedMs: xD,
-           resolvedMs: performance.now()
-         })
-       } catch (uD) {
-         console.warn("an image decode listener threw", uD)
+       loadMaterial(II, JI, iI) {
+         var pI;
+         const rI = `${null!==(pI=null===II||void 0===II?void 0:II.index)&&void 0!==pI?pI:"default"}:${JI}`;
+         let mI = this.materialData.get(rI);
+         return mI || (mI = this.createMaterial(II, JI), this.materialData.set(rI, mI)), iI(mI.material), mI.promise
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L854-L869` → after: `L993-L1026`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L993-L1026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L993-L1026) · [Before (L854-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L854-L869)

```diff
-       return UD
-     }
-     let hD = null;
-     const rD = new Map;
-     let GD = 1;
-     const BD = new Map,
-       LD = new Map,
-       SD = new Map;
-     let fD = null;
- 
-     function nD(DD) {
-       var JD;
-       if (hD = DD, null !== DD) {
-         null === (JD = DD.o4) || void 0 === JD || JD.call(DD, cD);
-         for (const [JD, FD] of rD) qD(DD, JD, FD);
-         rD.clear()
+       createMaterial(II, JI) {
+         const iI = II ? II.name || `material${II.index}` : "__GLTFLoader._default",
+           {
+             style: pI,
+             unlit: rI
+           } = this.materials;
+         let mI;
+         const EI = this.create((() => {
+           const EI = (0, HJ.f)({
+             name: iI,
+             ip: this.ip,
+             sets: {
+               ...(0, gJ.d)(this.asset, II, pI, rI),
+               fillMode: JI
+             },
+             unrendered: !0
+ ... (18 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L893-L894` → after: `L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L1031) · [Before (L893-L894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L893-L894)

```diff
-       var DD;
-       return "function" === typeof(null === (DD = hD) || void 0 === DD ? void 0 : DD.IJD)
+       kJ.d.dracoDecodes = KI.decodes, kJ.d.dracoWorkersStarted = KI.workersStarted, kJ.d.dracoMostWorkers = KI.mostWorkers
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L896-L941` → after: `L1033-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1033-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L1033-L1044) · [Before (L896-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L896-L941)

```diff
- 
-     function ZD(DD, JD, FD) {
-       const kD = hD;
-       if (void 0 === (null === kD || void 0 === kD ? void 0 : kD.IJD)) return null;
-       const sD = GD++;
-       return kD.IJD(sD, JD, FD, DD), sD
-     }
- 
-     function VD(DD) {
-       const JD = GD++;
-       return ID(JD, DD), JD
-     }
-     async function bD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD.y,
-         sD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
-         UD = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
- ... (30 more removed lines; see GitHub link above)
+     async function nJ(II, JI, iI, rI, mI) {
+       try {
+         return await async function(II, JI, iI, rI, mI, EI) {
+           var gI;
+           let wI;
+           const MI = null === (gI = (0, XJ.h)()) || void 0 === gI ? void 0 : gI.ox,
+             uI = null !== MI && void 0 !== MI && MI.lF && JI === MI.k_() ? MI : null,
+             xI = mI && !uI;
+           return await rJ(II, JI, iI, rI, pI.b, (II => (wI = new KJ(JI, xI), new yJ(II, JI, wI, xI, new uJ(JI, rI), EI, uI).load())), !mI), wI
+         }(II, JI, iI, NI, rI, mI)
+       } finally {
+         cJ()
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L946-L963` → after: `L1048-L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1048-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L1048-L1051) · [Before (L946-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L946-L963)

```diff
-       const dD = "string" === typeof DD ? DD : null,
-         uD = await jD(DD, JD),
-         pD = await yD(uD, dD, FD),
-         {
-           width: zD,
-           height: tD
-         } = pD,
-         eD = GD++;
-       return kD && zD * tD * 4 >= ((0, sD.m)() ? xD : UD) && BD.set(eD, {
-         bytes: uD.slice(),
-         url: dD,
-         orientation: FD,
-         decoding: !1,
-         failures: 0
-       }), ID(eD, pD), {
-         id: eD,
- ... (2 more removed lines; see GitHub link above)
+       try {
+         return await rJ(II, JI, iI, NI, pI.b, (II => rI(II, new uJ(JI, NI))))
+       } finally {
+         cJ()
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/308.js` (Changed code · before: `L966-L983` → after: `L1054-L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995fR1054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-9b7e38a2fb187cfe79c4e790aab82dbd25507e737e4ff96cb1f7c67eb000995f) · [After (L1054-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/308.js#L1054-L1080) · [Before (L966-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/308.js#L966-L983)

```diff
- 
-     function iD(DD, JD) {
-       const FD = SD.get(JD);
-       void 0 !== FD && (!FD.holders.delete(DD) || FD.holders.size > 0) || KD(JD)
-     }
- 
-     function mD(DD) {
-       const JD = SD.get(DD);
-       void 0 !== JD && JD.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${DD} is shared: releaseHeldImage releases it once its last holder does`) : KD(DD)
-     }
- 
-     function KD(DD) {
-       var JD;
-       const FD = SD.get(DD);
-       void 0 !== FD && (SD.delete(DD), LD.get(FD.key) === FD && LD.delete(FD.key)), BD.delete(DD);
-       const kD = rD.get(DD);
- ... (2 more removed lines; see GitHub link above)
+     xJ = gI, XI || (XI = {
+       scriptUrl: new URL(xJ.scriptUrl, location.href).href,
+       wasmBinaryUrl: new URL(xJ.wasmBinaryUrl, location.href).href
+     })
+   },
+   41562: II => {
+     II.exports = function(II, JI, iI, pI) {
+       var rI = self || window;
+       try {
+         try {
+           var mI;
+           try {
+             mI = new rI.Blob([II])
+           } catch (MI) {
+             (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
+           }
+ ... (11 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/309.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/309.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/309.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/309.js#L4)

```diff
-   41224: (DD, JD, FD) => {
+   66665: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/309.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/309.js#L6)

```diff
-       rasterNametag: () => xD
+       default: () => mI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L8-L34` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L12) · [Before (L8-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/309.js#L8-L34)

```diff
-     var kD = FD(41229),
-       sD = FD(41231),
-       UD = FD(41337);
-     async function xD(DD) {
-       var JD;
-       await UD.k.load();
-       const FD = {
-           name: DD.name,
-           info: null,
-           colour: null !== (JD = DD.nameColour) && void 0 !== JD ? JD : "default",
-           ranks: DD.ranks,
-           effects: [],
-           health: null,
-           Dp: null,
-           hideNameSeed: null,
-           player: !DD.isYou && void 0 === DD.relation
- ... (11 more removed lines; see GitHub link above)
+     var pI = iI(41562),
+       rI = iI.n(pI);
+ 
+     function mI() {
+       return rI()('/*! For license information please see kqlyxh.procGen.worker.a5cb766c.worker.js.LICENSE.txt */\n(()=>{var II={74:II=>{const JI="object"===typeof performance&&performance&&"function"===typeof performance.now?performance:Date,iI=()=>JI.now(),pI=II=>II===1/0||(II= … [truncated]
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/309.js` (Changed code · before: `L37-L45` → after: `L15-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abdddR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-bc98122de852db29f0eaf3f4485ed00dca30a519bb19ad027f844da7450abddd) · [After (L15-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/309.js#L15-L36) · [Before (L37-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/309.js#L37-L45)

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
+   41562: II => {
+     II.exports = function(II, JI, iI, pI) {
+       var rI = self || window;
+       try {
+         try {
+           var mI;
+           try {
+             mI = new rI.Blob([II])
+           } catch (MI) {
+             (mI = new(rI.BlobBuilder || rI.WebKitBlobBuilder || rI.MozBlobBuilder || rI.MSBlobBuilder)).append(II), mI = mI.getBlob()
+           }
+           var EI = rI.URL || rI.webkitURL,
+             gI = EI.createObjectURL(mI),
+             wI = new rI[JI](gI, iI);
+           return EI.revokeObjectURL(gI), wI
+         } catch (MI) {
+ ... (6 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/310.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/310.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L4-L15` → after: `L4-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L4-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L35) · [Before (L4-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/310.js#L4-L15)

```diff
-   41351: (DD, JD, FD) => {
-     function kD() {
-       return FD(41357)
-     }
- 
-     function sD() {
-       return FD(41363)
-     }
- 
-     function UD(DD) {
-       return ["pl", "ru", "tr", "uk", "vi"].includes(DD)
-     }
+   41645: (II, JI, iI) => {
+     function pI(II, JI, iI) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, JI).getContext("2d", iI);
+       const pI = document.createElement("canvas");
+       return pI.width = II, pI.height = JI, pI.getContext("2d", iI)
+     }
+ 
+     function rI(II, JI) {
+       return II.getContext("2d", JI)
+     }
+     iI.d(JI, {
+       d: () => rI,
+       g: () => pI
+     })
+   },
+   41907: (II, JI, iI) => {
+ ... (16 more added lines; see GitHub link above)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L19-L20` → after: `L40-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L40-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/310.js#L40-L63) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/310.js#L19-L20)

```diff
-       m: () => sD
-     })
+       l: () => mI,
+       p: () => uI,
+       s: () => MI,
+       u: () => wI,
+       w: () => gI
+     });
+     iI(5807);
+     iI(41907);
+ 
+     function pI(II) {}
+ 
+     function rI(II) {}
+ 
+     function mI(II) {}
+ 
+     function EI(II) {}
+ ... (8 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L22-L23` → after: `L65-L853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L65-L853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/310.js#L65-L853) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/310.js#L22-L23)

```diff
-   41357: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   41890: (II, JI, iI) => {
+     iI.d(JI, {
+       c: () => ZI,
+       d: () => LI,
+       g: () => vI,
+       k: () => AI,
+       m: () => QI,
+       q: () => WI,
+       s: () => GI,
+       w: () => hI,
+       A: () => HI,
+       C: () => qI,
+       G: () => NI,
+       H: () => aI,
+       L: () => cI,
+       P: () => tI,
+ ... (773 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/310.js` (Changed code · before: `L25-L26` → after: `L855-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6R855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-b2a5a8703a3b9bd13f03b042e5852012dc1fe3bac222f9f8c6c3525548a961e6) · [After (L855-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/310.js#L855-L972) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/310.js#L25-L26)

```diff
-   41363: (DD, JD, FD) => {
-     DD.exports = FD.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
+   41913: (II, JI, iI) => {
+     iI.d(JI, {
+       e: () => EI,
+       f: () => mI
+     });
+     var pI = iI(7672);
+     let rI = null;
+ 
+     function mI(II) {
+       rI = {
+         scanned: !1
+       };
+       try {
+         return II()
+       } finally {
+         rI = null
+ ... (102 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/311.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/311.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/311.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/311.js#L4)

```diff
-   44802: (DD, JD, FD) => {
+   41596: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L6-L8` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/311.js#L6-L10) · [Before (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/311.js#L6-L8)

```diff
-       openMobLineupPreview: () => vD,
-       openMobPreview: () => gD,
-       openPetPreview: () => PD
+       ITEM_FILES_WITHOUT_SPRITE: () => gI,
+       ITEM_SPRITES: () => mI,
+       ITEM_SPRITES_WITHOUT_FILE: () => EI,
+       ITEM_SPRITE_RUNS: () => rI,
+       MAX_SPRITE_ITEM_ID: () => pI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/311.js` (Changed code · before: `L10-L356` → after: `L12-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551dR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-61d6e7084cda14d66719d12d78ea53e9eea6acadc5459fe32bbca712e606551d) · [After (L12-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/311.js#L12-L16) · [Before (L10-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/311.js#L10-L356)

```diff
-     var kD = FD(43101),
-       sD = FD(43382),
-       UD = FD(44809),
-       xD = FD(43680),
-       dD = FD(43682),
-       uD = FD(43555),
-       pD = FD(44820),
-       zD = FD(45655),
-       jD = FD(45660),
-       tD = FD(41799),
-       eD = FD(44823),
-       yD = FD(44841),
-       hD = FD(44855),
-       rD = FD(44858),
-       GD = FD(44978),
-       BD = FD(44868),
- ... (331 more removed lines; see GitHub link above)
+     const pI = 10404,
+       rI = "$######$################################################%=####################################################################################################################################################$########################################$#################### … [truncated]
+       mI = "unloaded|dirt|coarse_dirt|sand|clay|gravel|snow|log_maple|log_pine|log_plum|log_cedar|log_aspen|log_jungle|planks_maple|planks_aspen|planks_plum|planks_jungle|planks_pine|planks_cedar|stripped_maple_log|stripped_aspen_log|stripped_plum_log|stripped_jungle_log|stripped … [truncated]
+       EI = "############################################################################################################################################4+##&###############%####$##3########################0######&#####&####$%###############<#####$#&###%##########'*######G%#####-$ … [truncated]
+       gI = "amethite_armour_2|astral_armour_2|beetroot_plant_stage0|beetroot_plant_stage1|beetroot_plant_stage2|berry_bush_stage0|book_page|camel_painting_option2|carrot_plant_stage0|carrot_plant_stage1|carrot_plant_stage2|crimson_trapdoor|cursemetal_armour_2|date_pudding_option2 … [truncated]
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/312.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/312.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L4-L12` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L6) · [Before (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/312.js#L4-L12)

```diff
-   41450: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => bD,
-       h: () => OD,
-       k: () => lD,
-       m: () => PD,
-       o: () => ND,
-       p: () => vD,
-       r: () => oD
+   41627: (II, JI, iI) => {
+     iI.r(JI), iI.d(JI, {
+       rasterNametag: () => EI
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L14-L36` → after: `L8-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L8-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/312.js#L8-L56) · [Before (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/312.js#L14-L36)

```diff
-     var kD = FD(870),
-       sD = FD(105),
-       UD = FD(791),
-       xD = FD(938),
-       dD = FD(5759),
-       uD = FD(6612),
-       pD = FD(1183),
-       zD = FD(1600),
-       jD = FD(6615),
-       tD = FD(3138),
-       eD = FD(6623),
-       yD = FD(41453),
-       hD = FD(41458),
-       rD = FD(41463);
-     const GD = 1048576,
-       BD = 1024 * GD,
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(41634),
+       rI = iI(41638),
+       mI = iI(41732);
+     async function EI(II) {
+       var JI;
+       await mI.l.load();
+       const iI = {
+           name: II.name,
+           info: null,
+           colour: null !== (JI = II.nameColour) && void 0 !== JI ? JI : "default",
+           ranks: II.ranks,
+           effects: [],
+           health: null,
+           Ru: null,
+           hideNameSeed: null,
+           player: !II.isYou && void 0 === II.relation
+ ... (33 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L39-L41` → after: `L59-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L59-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/312.js#L59-L62) · [Before (L39-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/312.js#L39-L41)

```diff
-       const {
-         os: FD,
-         deviceMemory: kD
+       let {
+         canvas: iI,
+         x: pI,
+         width: rI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L43-L46` → after: `L64-L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L64-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/312.js#L64-L131) · [Before (L43-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/312.js#L43-L46)

```diff
-       if (DD.oldIosLowMem) return {
-         footprintBytes: cD,
-         basis: "ios-old",
-         namesLimit: !0
+       if (0 === rI || 0 === iI.height) return null;
+       if (eI ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === eI) return null;
+       const mI = eI.canvas;
+       mI.height = Math.min(iI.height, JI), mI.width = Math.max(1, Math.round(rI * mI.height / iI.height));
+       const EI = eI;
+       return EI.imageSmoothingQuality = "high", EI.drawImage(iI, pI, 0, rI, iI.height, 0, 0, mI.width, mI.height), {
+         cols: mI.width,
+         rows: mI.height,
+         pixels: EI.getImageData(0, 0, mI.width, mI.height).data
+       }
+     }
+     var DI = iI(813),
+       LI = iI(4702);
+     const XI = 30,
+ ... (52 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L48-L51` → after: `L133-L188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L133-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/312.js#L133-L188) · [Before (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/312.js#L48-L51)

```diff
-       if ("ios" === FD) switch ((0, xD.f)(DD)) {
-         case "ipad_m":
-           return {
-             footprintBytes: VD(yD.c, JD), basis: "ipad-m", namesLimit: !1
+       return eI.ready.then((() => !qI && function(II, JI, iI) {
+         for (const EI of DI.s) {
+           var pI;
+           II.setCosmetic(EI, null !== (pI = JI.cosmetics[EI]) && void 0 !== pI ? pI : (0, LI.e)(EI))
+         }
+         const rI = Promise.all(DI.s.map((JI => II.untilDrawn(JI)))).then((() => !0)),
+           mI = new Promise((II => {
+             setTimeout((() => {
+               iI((() => {
+                 II(!1)
+               }))
+             }), HI)
+           }));
+         return Promise.race([rI, mI])
+       }(eI, JI, mI.e))).then((async II => {
+         if (!qI && eI.isReady() && await FI() && II) return (0, MI.d)(eI.dev.canvas(), (() => !qI && eI.isReady()), wI, XI)
+ ... (40 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/312.js` (Changed code · before: `L53-L297` → after: `L190-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5R190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8dbae3c3e1b0ba376afe20b9fba19babc1f2775bd00ce2cbed70322953e8a4d5) · [After (L190-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/312.js#L190-L195) · [Before (L53-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/312.js#L53-L297)

```diff
-         case "ipad":
-           return {
-             footprintBytes: ID, basis: "ipad", namesLimit: !0
-           };
-         case "iphone_6gb":
-           return {
-             footprintBytes: qD, basis: "iphone-6gb", namesLimit: !0
-           };
-         case "iphone":
-           return {
-             footprintBytes: ID, basis: "iphone", namesLimit: !0
-           }
-       }
-       return "number" === typeof kD && Number.isFinite(kD) && kD > 0 ? {
-         footprintBytes: kD * BD * fD,
-         basis: `memory-${kD}`,
- ... (229 more removed lines; see GitHub link above)
+           JI(XI)
+         },
+         hitMask: () => cI,
+         close: () => {
+           var II;
+           qI = !0, null === (II = CI) || void 0 === II || II(), eI.close()
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/313.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/313.js` (65 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207)

#### 1. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L4)

```diff
-   43890: (DD, JD, FD) => {
+   44482: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L6-L7)

```diff
-       b: () => kD,
-       f: () => sD
+       d: () => EI,
+       g: () => mI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L9-L10` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L9-L20) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L9-L10)

```diff
-     const kD = "The world isn't loaded, so no blocks can be seen.",
-       sD = "The world isn't loaded, so nothing in it can be seen."
+     var pI = iI(3070),
+       rI = iI(792);
+ 
+     function mI(II, JI) {
+       return null !== II.gameSource && (0, pI.l)(JI, II.gameSource)
+     }
+ 
+     function EI(II, JI) {
+       if (null === II.gameSource || "" === II.gameSource || null === JI) return !0;
+       const iI = (0, rI.k)(JI) ? (0, rI.y)(JI) : null;
+       return null !== iI && mI(II, iI)
+     }
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L12` → after: `L22-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L22-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L22-L127) · [Before (L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L12)

```diff
-   43844: (DD, JD, FD) => {
+   44431: (II, JI, iI) => {
+     iI.d(JI, {
+       b: () => gI
+     });
+     var pI = iI(773),
+       rI = iI(44437),
+       mI = iI(42008);
+     async function EI(II) {
+       const JI = await (0, rI.f)({
+         Helmet: iI(44443),
+         Chestplate: iI(44446),
+         Gauntlets: iI(44453),
+         Leggings: iI(44457),
+         Boots: iI(44462)
+       } [pI.b[II]]);
+       try {
+ ... (90 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L16-L17` → after: `L130-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L130-L133) · [Before (L16-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L16-L17)

```diff
-       f: () => BD,
-       h: () => rD
+       h: () => XI,
+       i: () => xI,
+       l: () => kI,
+       o: () => LI
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L19-L25` → after: `L135-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L135-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L135-L160) · [Before (L19-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L19-L25)

```diff
-     var kD = FD(22),
-       sD = FD(43848),
-       UD = FD(41551),
-       xD = FD(43852),
-       dD = FD(43835),
-       uD = FD(43855),
-       pD = FD(43873);
+     var pI = iI(41994),
+       rI = iI(41991),
+       mI = iI(44431),
+       EI = iI(44437);
+     const gI = 396,
+       wI = 1,
+       MI = 2,
+       uI = 3,
+       xI = {
+         Glb: 1,
+         LifeformAtlas: 2,
+         ArmourAtlas: 3,
+         Cape: 4,
+         GroupAtlas: 5,
+         Particle: 6,
+         AttachmentImage: 7,
+ ... (10 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L28-L30` → after: `L163-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L163-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L163-L337) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L28-L30)

```diff
-       var JD, FD;
-       const kD = (0, UD.h)();
-       return kD ? null === (JD = (0, sD.b)(kD.api, DD[0], DD[1], DD[2])) || void 0 === JD || null === (FD = JD.persisted) || void 0 === FD ? void 0 : FD.shared : void 0
+       const JI = (0, pI.l)();
+       JI.catch((() => {}));
+       let rI = null;
+       return {
+         glbUrl: II,
+         lifeformAtlasUrl: async II => (await JI).lifeformAtlasUrl(II),
+         armourAtlasUrl: async () => (await iI.e(10).then((() => iI(39517)))).armourAtlasUrl,
+         capeUrl: async II => (await JI).capeUrl(II),
+         attachmentImageUrl: async II => (await JI).attachmentImageUrl(II),
+         blockImageUrl: async II => (await JI).blockImageUrl(II),
+         groupAtlasUrl: async II => (await JI).groupAtlasUrl(II),
+         particleTextureUrl: async II => (await JI).particleTextureUrl(II),
+         particleItemUrl: async II => (rI ??= iI.e(54).then((() => iI(57243))).catch((II => {
+           throw rI = null, II
+         })), (await rI).particleItemUrl(II))
+       }
+ ... (159 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L34` → after: `L341-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L341-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L341-L346) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L34)

```diff
-       return `${DD[0]},${DD[1]},${DD[2]}`
+       let {
+         kind: JI,
+         index: iI,
+         word: pI
+       } = II;
+       return `${JI}:${iI}:${pI}`
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L40` → after: `L349-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L349-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L349-L352) · [Before (L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L40)

```diff
-     function hD() {
+     function qI(II, JI) {
+       if (null === II) throw new EI.c("fetch", `no URL for image ${HI(JI)}`, {
+         cause: null
+       });
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L44-L62` → after: `L356-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L356-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L356-L360) · [Before (L44-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L44-L62)

```diff
-     function rD(DD) {
-       const JD = null !== eD && eD.key === jD(DD.pos) ? eD.type : null;
-       if (null === JD) return DD;
-       let FD = null;
-       if ("Iron" === JD) {
-         const {
-           cachedPasskey: JD,
-           ...kD
-         } = GD(DD.pos);
-         FD = {
-           mu: null !== JD && void 0 !== JD ? JD : [0, 0, 0, 0],
-           ...kD
-         }
-       }
-       return {
-         ...DD,
- ... (3 more removed lines; see GitHub link above)
+     function hI(II, JI, iI) {
+       var pI, rI, mI;
+       const EI = new Uint8Array(16),
+         gI = new DataView(EI.buffer);
+       return gI.setUint8(0, II.kind), gI.setUint8(1, II.index), gI.setUint8(2, JI), gI.setUint32(4, II.word, !0), gI.setUint32(8, null !== (pI = null === iI || void 0 === iI ? void 0 : iI.id) && void 0 !== pI ? pI : 0, !0), gI.setUint16(12, Math.min(null !== (rI = null === iI ||  … [truncated]
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L66-L168` → after: `L367-L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L367-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L367-L374) · [Before (L66-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L66-L168)

```diff
-       const JD = zD(DD),
-         FD = null === JD || void 0 === JD ? void 0 : JD.ownerDbId,
-         kD = function(DD) {
-           var JD;
-           let FD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : zD(DD);
-           const kD = jD(DD),
-             sD = tD.get(kD);
-           return sD ? sD.lastOpened < (null !== (JD = null === FD || void 0 === FD ? void 0 : FD.passkeyLastUpdated) && void 0 !== JD ? JD : 0) ? (tD.delete(kD), null) : [...sD.mu] : null
-         }(DD, JD);
-       return void 0 === FD ? {
-         cachedPasskey: kD
-       } : {
-         ownerDbId: FD,
-         cachedPasskey: kD
-       }
-     }(0, pD.l)(xD.e, (DD => {
- ... (87 more removed lines; see GitHub link above)
+       var JI;
+       const iI = new DataView(II.buffer, II.byteOffset, II.byteLength);
+       if (II.byteLength < 20 || iI.getUint32(0, !0) !== ZI || iI.getUint32(16, !0) !== KI) return [];
+       let pI, rI = 20 + iI.getUint32(12, !0);
+       try {
+         pI = JSON.parse((new TextDecoder).decode(II.subarray(20, rI)))
+       } catch {
+         return []
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L171` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L390) · [Before (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L171)

```diff
-   43880: (DD, JD, FD) => {
+   44471: (II, JI, iI) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L174-L175` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L393-L395) · [Before (L174-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L174-L175)

```diff
-       g: () => xD,
-       k: () => zD
+       e: () => mI,
+       f: () => xI,
+       g: () => EI
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L177-L197` → after: `L397-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L397-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L397-L423) · [Before (L177-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L177-L197)

```diff
-     var kD = FD(43822),
-       sD = FD(7532),
-       UD = FD(41551);
- 
-     function xD() {
-       var DD;
-       const JD = null === (DD = (0, UD.h)()) || void 0 === DD ? void 0 : DD.api.localId;
-       return void 0 === JD || JD === kD.pd ? null : String(JD)
-     }
-     const dD = new Set;
-     let uD = null;
- 
-     function pD() {
-       const DD = (0, UD.h)();
-       if (null === DD) return;
-       let JD = null;
- ... (5 more removed lines; see GitHub link above)
+     var pI = iI(44429),
+       rI = iI(41994);
+     const mI = new class {
+       constructor() {
+         this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
+       }
+       get current() {
+         return void 0 === this.session ? this.page : this.session
+       }
+       setPageFiles(II) {
+         this.change((() => {
+           this.page = II
+         }))
+       }
+       setSessionFiles(II) {
+         const JI = void 0 !== this.session && void 0 === II;
+ ... (11 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L200-L213` → after: `L426-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L426-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L426-L436) · [Before (L200-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L200-L213)

```diff
-       if (null !== JD) throw JD.error
-     }
- 
-     function zD(DD) {
-       let JD = null,
-         FD = null,
-         kD = !1;
-       const xD = {
-         follow(sD) {
-           if (kD || sD === JD) return;
-           const UD = FD;
-           if (JD = sD, FD = null, null === UD || void 0 === UD || UD(), kD) return;
-           const xD = DD(sD);
-           kD ? xD() : FD = xD
+       setFollower(II) {
+         this.follower = II, this.startFollower()
+       }
+       wanted() {
+         this.isWanted = !0;
+         for (const II of [...this.wantedListeners]) II();
+         this.startFollower()
+       }
+       onWanted(II) {
+         return this.wantedListeners.add(II), () => {
+           this.wantedListeners.delete(II)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L215-L221` → after: `L438-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L438-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L438-L462) · [Before (L215-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L215-L221)

```diff
-       };
-       dD.add(xD), uD ??= (0, sD.t)(pD);
-       const zD = () => {
-           var DD;
-           (kD = !0, dD.delete(xD), 0 === dD.size) && (null === (DD = uD) || void 0 === DD || DD(), uD = null);
-           const sD = FD;
-           JD = null, FD = null, null === sD || void 0 === sD || sD()
+       }
+       onChange(II) {
+         return this.listeners.add(II), () => {
+           this.listeners.delete(II)
+         }
+       }
+       startFollower() {
+         const II = this.follower;
+         this.isWanted && null !== II && (this.follower = null, II((() => {
+           this.follower = II
+         })))
+       }
+       change(II) {
+         const JI = this.current;
+         if (II(), this.current !== JI)
+           for (const iI of this.listeners) iI()
+ ... (9 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L223-L227` → after: `L464-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L464-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L464-L473) · [Before (L223-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L223-L227)

```diff
-         jD = (0, UD.h)();
-       if (null !== jD) try {
-         xD.follow(jD)
-       } catch (tD) {
-         throw zD(), tD
+         lifeformAtlasUrl: iI => wI(JI(), (II => II.LIFEFORM_ATLAS_PATHS[iI]), (() => II.lifeformAtlasUrl(iI))),
+         groupAtlasUrl: iI => wI(JI(), (II => II.GROUP_ATLAS_PATHS[iI]), (() => II.groupAtlasUrl(iI))),
+         particleItemUrl: pI => MI(JI(), (async () => {
+           const II = await iI.e(54).then((() => iI(57243))).catch((() => null));
+           return (null === II || void 0 === II ? void 0 : II.particleItemSprite(pI)) || null
+         }), (() => II.particleItemUrl(pI))),
+         blockImageUrl: iI => MI(JI(), (async () => {
+           var II, JI;
+           return null !== (II = null === (JI = await gI()) || void 0 === JI ? void 0 : JI.blockImageName(iI)) && void 0 !== II ? II : null
+         }), (() => II.blockImageUrl(iI)))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L229` → after: `L475-L478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L475-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L475-L478) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L229)

```diff
-       return zD
+     }
+ 
+     function gI() {
+       return (0, rI.l)().catch((() => null))
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L233-L245` → after: `L482-L494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L482-L494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L482-L494) · [Before (L233-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L233-L245)

```diff
-       return {
-         current: () => {
-           const FD = (0, UD.h)();
-           return null === FD ? JD : DD(FD)()
-         },
-         watch: JD => zD((kD => {
-           const sD = DD(kD);
-           let UD = sD();
-           return JD(UD), FD((() => {
-             const DD = sD();
-             DD !== UD && (UD = DD, JD(DD))
-           }))
-         }))
+       return MI(II, (async () => {
+         var II;
+         const iI = await gI(),
+           pI = null === iI ? null : JI(iI),
+           rI = null !== (II = null === pI || void 0 === pI ? void 0 : pI.slice(pI.lastIndexOf("/") + 1)) && void 0 !== II ? II : null;
+         return "Player_Atlas" === rI ? null : rI
+       }), iI)
+     }
+     async function MI(II, JI, iI) {
+       if (null !== II) {
+         const iI = await JI(),
+           pI = null === iI ? null : II.textureUrl(iI);
+         if (null !== pI) return pI
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L249` → after: `L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L514) · [Before (L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L249)

```diff
-   43875: (DD, JD, FD) => {
+   44370: (II, JI, iI) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L251` → after: `L516-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L516-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L516-L519) · [Before (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L251)

```diff
-       d: () => pD
+       d: () => pI,
+       h: () => gI,
+       l: () => rI,
+       p: () => mI
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L253-L255` → after: `L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R521) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L521) · [Before (L253-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L253-L255)

```diff
-     var kD = FD(41551),
-       sD = FD(43880),
-       UD = FD(43887);
+     const pI = 1e3;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L258-L259` → after: `L524-L530`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L524-L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L524-L530) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L258-L259)

```diff
-       var DD, JD;
-       return null !== (DD = null === (JD = (0, kD.h)()) || void 0 === JD ? void 0 : JD.itemBridgeSources) && void 0 !== DD ? DD : UD.e
+       wI((() => {
+         window.location.reload()
+       }))
+     }
+ 
+     function mI() {
+       return new Promise((() => {}))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L263-L269` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L534-L536) · [Before (L263-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L263-L269)

```diff
-       return {
-         current: () => xD().states[DD].current(),
-         watch: JD => (0, sD.k)((FD => {
-           const kD = FD.itemBridgeSources.states[DD];
-           return JD(kD.current()), kD.watch(JD)
-         }))
-       }
+       wI((() => {
+         window.location.replace(II(window.location.href))
+       }))
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L273-L275` → after: `L540-L547`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L540-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L540-L547) · [Before (L273-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L273-L275)

```diff
-       return {
-         watch: JD => (0, sD.k)((FD => FD.itemBridgeSources.events[DD].watch(JD)))
-       }
+       Promise.resolve().then((() => iI(121))).then((JI => {
+         let {
+           currentUrl: iI
+         } = JI;
+         EI((() => iI.mergeSearchParamsInto(II)))
+       }), (() => {
+         EI((() => II))
+       }))
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L277-L308` → after: `L549-L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L549-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L549-L563) · [Before (L277-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L277-L308)

```diff
-     const pD = {
-       states: {
-         inventory: dD("inventory"),
-         hotbar: dD("hotbar"),
-         crafting: dD("crafting"),
-         heldItemAim: dD("heldItemAim")
-       },
-       events: {
-         hotbarSlotRequested: uD("hotbarSlotRequested"),
-         hotbarScrolled: uD("hotbarScrolled"),
-         numberKeyPressed: uD("numberKeyPressed"),
-         inventoryDropRequested: uD("inventoryDropRequested"),
-         chestToggled: uD("chestToggled"),
-         chestRefreshed: uD("chestRefreshed"),
-         inventorySynced: uD("inventorySynced"),
-         enchantingTableOpened: uD("enchantingTableOpened")
- ... (16 more removed lines; see GitHub link above)
+ 
+     function wI(II) {
+       null !== window.onbeforeunload ? Promise.resolve().then((() => iI(2421))).then((JI => {
+         let {
+           prepareForUnloadWithoutConfirmation: iI
+         } = JI;
+         try {
+           iI()
+         } catch (pI) {
+           console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", pI), window.onbeforeunload = null
+         }
+         II()
+       }), (() => {
+         window.onbeforeunload = null, II()
+       })) : II()
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L311` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L566) · [Before (L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L311)

```diff
-   43887: (DD, JD, FD) => {
+   41604: (II, JI, iI) => {
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L313` → after: `L568-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L568-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L568-L578) · [Before (L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L313)

```diff
-       e: () => uD
+       A: () => KI,
+       B: () => XI,
+       C: () => qI,
+       e: () => yI,
+       h: () => PI,
+       j: () => hI,
+       n: () => LI,
+       r: () => HI,
+       t: () => DI,
+       u: () => cI,
+       w: () => ZI
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L315-L316` → after: `L580-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L580-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L580-L590) · [Before (L315-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L315-L316)

```diff
-     var kD = FD(43890),
-       sD = FD(42215);
+     var pI = iI(7244);
+     const rI = 30,
+       mI = 4;
+     let EI = 0,
+       gI = [],
+       wI = !1,
+       MI = !1,
+       uI = null,
+       xI = !1,
+       kI = Number.NEGATIVE_INFINITY,
+       eI = [];
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L318-L321` → after: `L592-L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L592-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L592-L596) · [Before (L318-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L318-L321)

```diff
-     function UD(DD) {
-       return {
-         current: () => DD,
-         watch: () => () => {}
+     function PI() {
+       0 === EI && (wI = !1, MI = !1, uI = null, xI = !1), EI++;
+       let II = !1;
+       return () => {
+         II || (II = !0, EI--)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L325-L557` → after: `L600-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L600-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L600-L608) · [Before (L325-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L325-L557)

```diff
-     function xD() {}
-     const dD = Object.freeze([0, 0, 0]),
-       uD = {
-         states: {
-           health: UD({
-             health: null,
-             maxHealth: null,
-             shield: null,
-             maxShield: null
-           }),
-           inventory: UD({
-             player: [],
-             chestOrCreative: [],
-             chest: null,
-             creative: !1,
-             selectedSlot: 0,
- ... (217 more removed lines; see GitHub link above)
+     function DI() {
+       let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rI;
+       EI + gI.length === 0 && (wI = !1);
+       const JI = {
+         fps: II
+       };
+       return gI.push(JI), () => {
+         const II = gI.indexOf(JI);
+         II >= 0 && gI.splice(II, 1)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L559-L581` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L610) · [Before (L559-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L559-L581)

```diff
-   },
-   43830: (DD, JD, FD) => {
-     FD.d(JD, {
-       c: () => cD,
-       g: () => ID,
-       k: () => CD,
-       m: () => qD,
-       o: () => fD
-     });
-     var kD = FD(43895),
-       sD = FD(409),
-       UD = FD(2742),
-       xD = FD(2759),
-       dD = FD(6027),
-       uD = FD(42221),
-       pD = FD(1725),
- ... (7 more removed lines; see GitHub link above)
+     }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L584-L593` → after: `L613-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L613-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L613-L617) · [Before (L584-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L584-L593)

```diff
-       const JD = new Map,
-         FD = FD => {
-           if ("string" !== typeof FD) return;
-           let kD = JD.get(FD);
-           return void 0 === kD && (kD = DD(FD), void 0 !== kD && JD.set(FD, kD)), kD
-         };
-       return new Proxy({}, {
-         get: (DD, JD) => FD(JD),
-         has: (DD, JD) => void 0 !== FD(JD)
-       })
+       II && !MI && (MI = !0, uI = performance.now())
+     }
+ 
+     function XI() {
+       return uI
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L597-L598` → after: `L621-L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R621) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L621-L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L621-L625) · [Before (L597-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L597-L598)

```diff
-       const JD = (0, dD.e)(DD);
-       return void 0 !== JD && (0, dD.g)(JD) === DD
+       xI = II
+     }
+ 
+     function qI() {
+       return xI
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L618-L619` → after: `L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L630) · [Before (L618-L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L618-L619)

```diff
-     }));
-     const SD = (0, xD.f)("DisplayName", "Description");
+     }
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L622` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L633) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L622)

```diff
-       return Boolean(UD.e.get("useInventory") && UD.e.get("useFullInventory"))
+       return EI > 0
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L754-L761` → after: `L636-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L636-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L636-L637) · [Before (L754-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L754-L761)

```diff
-     function dD(DD, JD) {
-       const FD = DD.queries.entityName(JD);
-       if (FD === sD.$c) return;
-       const xD = DD.memoryData(DD.scratch(), 4 + FD, 4, "entity_name's answer");
-       if (!xD) return;
-       const dD = xD.getUint32(0, !0),
-         uD = UD.decode(new Uint8Array(xD.buffer, xD.byteOffset + 4, FD));
-       return (0, kD.d)(uD, !1, dD === sD.ae ? null : dD)
+     function KI(II) {
+       return (0, pI.d)(II), !(EI + gI.length > 0 && (wI || II - kI < 1e3 / Math.min(EI > 0 ? rI : 1 / 0, ...gI.map((II => II.fps))) - mI)) && (kI = II, !0)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L764-L768` → after: `L640-L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L640-L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L640-L643) · [Before (L764-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L764-L768)

```diff
-     function uD(DD, JD, FD) {
-       const kD = xD.encode(FD);
-       if (kD.length > sD.Lb) return !1;
-       const UD = DD.memoryView(Uint8Array, DD.scratch(), kD.length, "has_effect's name");
-       return !!UD && (UD.set(kD), 1 === DD.queries.hasEffect(JD, kD.length))
+     function yI(II) {
+       return eI.push(II), () => {
+         eI = eI.filter((JI => JI !== II))
+       }
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L771-L775` → after: `L646-L654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L646-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L646-L654) · [Before (L771-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L771-L775)

```diff
-     function pD(DD, JD, FD, kD) {
-       const xD = DD.queries.blockData(JD, FD, kD);
-       if (xD === sD.$c) return;
-       const dD = DD.memoryView(Uint8Array, DD.scratch(), xD, "block_data's answer");
-       return dD ? JSON.parse(UD.decode(dD)) : void 0
+     function cI() {
+       if (0 === eI.length) return;
+       const II = eI;
+       eI = [];
+       for (const iI of II) try {
+         iI()
+       } catch (JI) {
+         console.warn("[bloxd-previews] an after-draw callback threw", JI)
+       }
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L778` → after: `L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L657) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L778)

```diff
-   41507: (DD, JD, FD) => {
+   44381: (II, JI, iI) => {
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L780-L781` → after: `L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L659) · [Before (L780-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L780-L781)

```diff
-       e: () => kD,
-       f: () => zD,
+       d: () => KI,
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L784-L785` → after: `L662-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L662-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L662-L664) · [Before (L784-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L784-L785)

```diff
-       n: () => dD,
-       r: () => pD
+       m: () => ZI,
+       q: () => hI,
+       s: () => yI
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L787-L790` → after: `L666-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L666-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L666-L686) · [Before (L787-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L787-L790)

```diff
-     class kD extends Error {
-       constructor() {
-         super(...arguments), this.name = "CoreCorruption"
-       }
+     var pI = iI(933),
+       rI = iI(12),
+       mI = iI(19),
+       EI = iI(5931),
+       gI = iI(1689),
+       wI = iI(38882),
+       MI = iI(1005),
+       uI = iI(114),
+       xI = iI(926);
+ 
+     function kI() {
+       var II;
+       const JI = (0, EI.C)(),
+         iI = function(II, JI) {
+           return {
+             sampleCount: II.antiAliasing ? 4 : 1,
+ ... (5 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L793-L794` → after: `L693-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L693-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L693-L702) · [Before (L793-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L793-L794)

```diff
-     function sD(DD) {
-       return DD instanceof RangeError && /call stack/i.test(DD.message) || DD instanceof Error && "InternalError" === DD.name && /recursion/i.test(DD.message)
+     function XI() {
+       for (const II of DI) II()
+     }
+ 
+     function HI() {
+       if (null === eI) {
+         const II = document.createElement("div");
+         II.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;visibility:hidden;pointer-events:none", II.setAttribute("aria-hidden", "true"), document.body.append(II), PI = II, eI = new EI.e(II, XI)
+       }
+       return eI
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L799-L800` → after: `L706-L708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L706-L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L706-L708) · [Before (L799-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L799-L800)

```diff
-       var JD;
-       return DD instanceof WebAssembly.RuntimeError || DD instanceof kD || sD(DD) && UD.test(null !== (JD = DD.stack) && void 0 !== JD ? JD : "")
+       const JI = (0, EI.m)(),
+         [iI, pI] = HI().size(JI);
+       return (0, EI.i)(iI, pI, JI, II.n)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L803-L805` → after: `L711-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L711-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L711-L717) · [Before (L803-L805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L803-L805)

```diff
-     function dD(DD, JD) {
-       if (xD(DD)) throw DD;
-       console.error(JD, DD)
+     function hI(II) {
+       var JI, iI, pI, rI;
+       const mI = (0, EI.m)(),
+         [wI, MI] = HI().size(mI);
+       if (wI <= 0 || MI <= 0) return null;
+       const uI = (0, EI.i)(wI, MI, mI, kI().n);
+       return (0, EI.g)(II, uI), II.style.left = `${null!==(JI=null===(iI=LI)||void 0===iI?void 0:iI.rect.left)&&void 0!==JI?JI:0}px`, II.style.top = `${null!==(pI=null===(rI=LI)||void 0===rI?void 0:rI.rect.top)&&void 0!==pI?pI:0}px`, (0, gI.ib)(II.style, LI), uI
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L808-L809` → after: `L720-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L720-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L720-L721) · [Before (L808-L809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L808-L809)

```diff
-     function uD(DD, JD, FD, sD, UD) {
-       if (JD % sD !== 0 || JD + FD > DD.byteLength) throw new kD(`${UD}: ${FD} bytes at ${JD}, ${sD}-aligned, outside ${DD.byteLength} bytes of memory`)
+     function ZI(II) {
+       LI = II, HI(), (0, gI.db)(PI.style, II, ""), XI()
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L812-L813` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L724-L725) · [Before (L812-L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L812-L813)

```diff
-     function pD(DD, JD, FD, kD, sD) {
-       return 0 === FD ? null : (uD(JD, FD, kD * DD.BYTES_PER_ELEMENT, DD.BYTES_PER_ELEMENT, sD), new DD(JD, FD, kD))
+     function KI(II, JI) {
+       II.style.imageRendering = (0, EI.F)(JI.pixelated)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L816-L817` → after: `L728-L736`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L728-L736)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L728-L736) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L816-L817)

```diff
-     function zD(DD, JD, FD, kD, sD) {
-       return 0 === JD ? null : (uD(DD, JD, FD, kD, sD), new DataView(DD, JD, FD))
+     function yI(II, JI) {
+       const iI = (0, mI.r)("appManagerUpdated|clientEscMenuOptions", (() => {
+           KI(II, kI()), JI()
+         })),
+         pI = (0, wI.D)(JI),
+         rI = (0, MI.u)(JI);
+       return HI(), DI.add(JI), () => {
+         iI(), pI(), rI(), DI.delete(JI)
+       }
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L820` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L739) · [Before (L820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L820)

```diff
-   41551: (DD, JD, FD) => {
+   44474: (II, JI, iI) => {
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L822-L823` → after: `L741-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L741-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L741-L794) · [Before (L822-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L822-L823)

```diff
-       b: () => kD,
-       d: () => GD,
+       e: () => mI
+     });
+     var pI = iI(44482),
+       rI = iI(44471);
+     const mI = new class {
+       constructor(II) {
+         this.pack = II, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, II.onWanted((() => {
+           this.release()
+         }))
+       }
+       setGame(II) {
+         if (void 0 === II && null !== this.hold) return void(this.endedWhileHeld = !0);
+         this.hold = null, this.endedWhileHeld = !1;
+         const JI = this.inGame();
+         if (this.game = II, this.update(), this.inGame() !== JI)
+           for (const iI of this.gameListeners) iI()
+ ... (38 more added lines; see GitHub link above)
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L828-L830` → after: `L800-L801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L800-L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L800-L801) · [Before (L828-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L828-L830)

```diff
-       s: () => zD,
-       t: () => jD,
-       x: () => yD
+       q: () => WI,
+       u: () => CI
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L833-L834` → after: `L810-L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L810-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L810-L824) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L833-L834)

```diff
-       constructor(DD) {
-         super(`the join's code did not load: ${DD instanceof Error?DD.message:String(DD)}`, {
+       constructor(II, JI, iI) {
+         super(`${"fetch"===II?"fetching":"decoding"} ${JI} failed`, iI), this.stage = II, this.source = JI, this.name = "ShellImageError"
+       }
+     }
+     async function uI(II) {
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pI.z,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "none";
+       return PI(await xI(II, JI), "string" === typeof II ? II : null, iI)
+     }
+     async function xI(II, JI) {
+       if ("string" !== typeof II) return II;
+       try {
+         return await JI(II)
+       } catch (iI) {
+         throw new MI("fetch", II, {
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L836` → after: `L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L826) · [Before (L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L836)

```diff
-         }), this.request = void 0, this.name = "GameCodeLoadError", this.request = null === DD || void 0 === DD ? void 0 : DD.request
+         })
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L845` → after: `L831-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L831-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L831-L837) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L845)

```diff
-     function pD(DD, JD) {
+     function eI(II) {
+       kI = II
+     }
+     async function PI(II, JI, iI) {
+       const pI = kI,
+         rI = null === pI ? 0 : performance.now();
+       let mI, EI = 0;
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L847` → after: `L839-L847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L839-L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L839-L847) · [Before (L847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L847)

```diff
-         DD(JD)
+         const JI = new Blob([II.slice()], {
+             type: "image/png"
+           }),
+           rI = createImageBitmap(JI, {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             imageOrientation: iI
+           });
+         EI = null === pI ? 0 : performance.now(), mI = await rI
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L849` → after: `L849-L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L849-L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L849-L864) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L849)

```diff
-         console.error("[bloxd-wasm-client] the game chunk's listener failed", FD)
+         throw new MI("decode", null !== JI && void 0 !== JI ? JI : `${II.byteLength} bytes`, {
+           cause: gI
+         })
+       }
+       if (null !== pI) try {
+         pI({
+           url: JI,
+           bytes: II.byteLength,
+           width: mI.width,
+           height: mI.height,
+           startMs: rI,
+           returnedMs: EI,
+           resolvedMs: performance.now()
+         })
+       } catch (wI) {
+         console.warn("an image decode listener threw", wI)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L858` → after: `L877-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L877-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L877-L882) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L858)

```diff
-       null === uD ? dD.push(DD) : pD(DD, uD)
+       var JI;
+       if (DI = II, null !== II) {
+         null === (JI = II.N7) || void 0 === JI || JI.call(II, nI);
+         for (const [JI, iI] of LI) yI(II, JI, iI);
+         LI.clear()
+       }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L861-L876` → after: `L885-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L885-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L885-L886) · [Before (L861-L876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L861-L876)

```diff
-     function tD(DD) {
-       return sD ??= Promise.all([FD.e(134), FD.e(100), FD.e(206), FD.e(107), FD.e(247), FD.e(287), FD.e(132), FD.e(305), FD.e(284), FD.e(127), FD.e(343), FD.e(344), FD.e(121), FD.e(110), FD.e(59), FD.e(125), FD.e(214), FD.e(329), FD.e(163), FD.e(323), FD.e(345), FD.e(82)]).then(( … [truncated]
-         JD.loadAudio(DD), uD = JD;
-         for (const DD of dD.splice(0)) pD(DD, JD);
-         return JD
-       })).catch((DD => {
-         throw sD = null, DD
-       })), sD
-     }
-     async function eD(DD, JD) {
-       try {
-         const FD = await tD(DD);
-         await FD.loadClientGame(JD)
-       } catch (FD) {
-         throw new kD(FD)
-       }
+     function yI(II, JI, iI) {
+       HI.has(JI) && void 0 !== II.Y1 ? II.Y1(JI, iI) : II.R7(JI, iI)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L880-L883` → after: `L890-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L890-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L890-L901) · [Before (L880-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L880-L883)

```diff
-       UD = {
-         running: DD,
-         shell: JD
-       }
+       DI ? yI(DI, II, JI) : LI.set(II, JI)
+     }
+ 
+     function nI(II) {
+       const JI = HI.get(II);
+       void 0 === JI || JI.decoding || (JI.decoding = !0, PI(JI.bytes, JI.url, JI.orientation).then((iI => {
+         JI.decoding = !1, HI.get(II) === JI ? (JI.failures = 0, cI(II, iI)) : iI.close()
+       }), (iI => {
+         JI.decoding = !1, JI.failures++, 1 === JI.failures && console.warn(`shellImages: decoding image ${II} again failed; trying again until it decodes`, iI), setTimeout((() => {
+           nI(II)
+         }), Math.min(gI * 2 ** (JI.failures - 1), wI))
+       })))
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L887` → after: `L905-L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R905) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L905-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L905-L906) · [Before (L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L887)

```diff
-       return xD
+       var II;
+       return "function" === typeof(null === (II = DI) || void 0 === II ? void 0 : II.tJI)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L889` → after: `L908-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L908-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L908-L909) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L889)

```diff
-     async function rD(DD) {
+ 
+     function FI(II, JI, iI) {
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L891-L898` → after: `L911-L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L911-L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L911-L913) · [Before (L891-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L891-L898)

```diff
-       if ((null === JD || void 0 === JD ? void 0 : JD.running) !== DD) throw new Error("the core's session has ended");
-       const FD = await tD(JD.shell.audio).catch((DD => {
-         throw new kD(DD)
-       }));
-       if (null !== xD) return xD;
-       if (UD !== JD || DD.isStopped) throw new Error("the core stopped while the game code loaded");
-       if (xD = FD.startGameHost(DD, JD.shell), null === xD) throw new Error("the core's shared tables didn't read, so the game can't start");
-       return xD
+       if (void 0 === (null === pI || void 0 === pI ? void 0 : pI.tJI)) return null;
+       const rI = XI++;
+       return pI.tJI(rI, JI, iI, II), rI
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L901-L902` → after: `L916-L976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L916-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L916-L976) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L901-L902)

```diff
-     function GD() {
-       null !== xD && (null !== uD ? uD.endGameHost(xD) : xD.closeGame()), xD = null, UD = null
+     function NI(II) {
+       const JI = XI++;
+       return cI(JI, II), JI
+     }
+     async function AI(II, JI) {
+       let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pI.z,
+         rI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "none",
+         mI = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+       if (mI && "string" === typeof JI && function() {
+           if (null === ZI) {
+             if ("undefined" === typeof window) return !1;
+             let II = new URLSearchParams(window.location.search).get("labAtlasReuse");
+             if (null === II) try {
+               II = window.localStorage.getItem("labAtlasReuse")
+             } catch {}
+             ZI = "off" !== II
+ ... (45 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/313.js` (Changed code · before: `L916-L919` → after: `L980-L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207R980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-10387bc319b32e680c5dfdcad3a59ec82d8db32ec1143e57284ca4592cb19207) · [After (L980-L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/313.js#L980-L995) · [Before (L916-L919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/313.js#L916-L919)

```diff
-       let FD = xD.get(JD);
-       void 0 === FD && (FD = new Map, xD.set(JD, FD));
-       let sD = FD.get(DD);
-       return void 0 === sD && (sD = `${DD}${(0,kD.y)(JD)}`, FD.set(DD, sD)), sD
+       const iI = hI.get(JI);
+       void 0 !== iI && (!iI.holders.delete(II) || iI.holders.size > 0) || GI(JI)
+     }
+ 
+     function WI(II) {
+       const JI = hI.get(II);
+       void 0 !== JI && JI.holders.size > 0 ? console.warn(`[lab-atlasreuse] image ${II} is shared: releaseHeldImage releases it once its last holder does`) : GI(II)
+     }
+ 
+     function GI(II) {
+       var JI;
+       const iI = hI.get(II);
+       void 0 !== iI && (hI.delete(II), qI.get(iI.key) === iI && qI.delete(iI.key)), HI.delete(II);
+       const pI = LI.get(II);
+       if (pI) return pI.close(), void LI.delete(II);
+       null === (JI = DI) || void 0 === JI || JI.J9(II)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (6 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 1. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/314.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/314.js#L4)

```diff
-   41648: (DD, JD, FD) => {
+   41627: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/314.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/314.js#L6)

```diff
-       default: () => ZD
+       rasterNametag: () => EI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L8-L30` → after: `L8-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L8-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L33) · [Before (L8-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/314.js#L8-L30)

```diff
-     var kD = FD(1319),
-       sD = FD.n(kD),
-       UD = FD(66),
-       xD = FD(1952),
-       dD = FD(1311),
-       uD = FD(128),
-       pD = FD(1447),
-       zD = FD(2736),
-       jD = FD(6352),
-       tD = FD(1942),
-       eD = FD(6334),
-       yD = FD(1788),
-       hD = FD(6275),
-       rD = FD(1349);
-     const GD = 2;
- 
- ... (7 more removed lines; see GitHub link above)
+     var pI = iI(41634),
+       rI = iI(41638),
+       mI = iI(41732);
+     async function EI(II) {
+       var JI;
+       await mI.l.load();
+       const iI = {
+           name: II.name,
+           info: null,
+           colour: null !== (JI = II.nameColour) && void 0 !== JI ? JI : "default",
+           ranks: II.ranks,
+           effects: [],
+           health: null,
+           Ru: null,
+           hideNameSeed: null,
+           player: !II.isYou && void 0 === II.relation
+ ... (10 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L33-L47` → after: `L36-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L36-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/314.js#L36-L41) · [Before (L33-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/314.js#L33-L47)

```diff
- 
-     function LD(DD) {
-       let {
-         game: JD,
-         showPlaceholder: FD
-       } = DD;
-       return null !== JD ? (0, rD.jsx)(hD.h, {
-         source: BD(JD),
-         gameWidth: "100%",
-         useLongRatio: !0,
-         entrySource: "customGamePlace"
-       }) : FD ? (0, rD.jsx)(hD.e, {
-         gameWidth: "100%",
-         useLongRatio: !0
-       }) : null
+   },
+   41645: (II, JI, iI) => {
+     function pI(II, JI, iI) {
+       if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, JI).getContext("2d", iI);
+       const pI = document.createElement("canvas");
+       return pI.width = II, pI.height = JI, pI.getContext("2d", iI)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L50-L97` → after: `L44-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L44-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/314.js#L44-L45) · [Before (L50-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/314.js#L50-L97)

```diff
-     function SD(DD) {
-       var JD;
-       let {
-         category: FD,
-         title: kD,
-         tintColour: sD,
-         layout: UD,
-         gameCount: xD,
-         games: dD,
-         landscape: uD = !1
-       } = DD;
-       const pD = null !== (JD = null === dD || void 0 === dD ? void 0 : dD.slice(0, xD)) && void 0 !== JD ? JD : [],
-         zD = {
-           "--custom-game-place-tint": sD
-         },
-         jD = UD.bigTiles ? "calc(var(--custom-game-place-tile-width) * 2 + var(--custom-game-place-inner-gap))" : "var(--custom-game-place-tile-width)",
- ... (32 more removed lines; see GitHub link above)
+     function rI(II, JI) {
+       return II.getContext("2d", JI)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L235-L520` → after: `L48-L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L48-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/314.js#L48-L50) · [Before (L235-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/314.js#L235-L520)

```diff
-       e: () => SD
-     });
-     var kD = FD(1530),
-       sD = FD(1313),
-       UD = FD(1319),
-       xD = FD.n(UD),
-       dD = FD(66),
-       uD = FD(1927),
-       pD = FD(4801),
-       zD = FD(1447),
-       jD = FD(3945),
-       tD = FD(1875),
-       eD = FD(4724),
-       yD = FD(4467),
-       hD = FD(4850),
-       rD = FD(1385),
- ... (270 more removed lines; see GitHub link above)
+       d: () => rI,
+       g: () => pI
+     })
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (102 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L4)

```diff
-   44567: (DD, JD, FD) => {
+   44976: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L6` → after: `L6-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L6-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L6-L32) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L6)

```diff
-       e: () => UD,
+       b: () => gI
+     });
+     var pI = iI(38372),
+       rI = iI(2704),
+       mI = iI(5231);
+     const EI = 1e3;
+ 
+     function gI(II) {
+       let JI;
+       const iI = () => {
+           clearTimeout(JI);
+           const II = (0, mI.r)(),
+             iI = (0, pI.g)(II);
+           null !== iI && (JI = setTimeout(gI, Math.min(iI - II + EI, rI.c)))
+         },
+         gI = () => {
+ ... (11 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L8` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L34) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L8)

```diff
-       j: () => sD
+       i: () => rI
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L10` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L36) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L10)

```diff
-     var kD = FD(41696);
+     var pI = iI(41661);
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L16` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L42) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L16)

```diff
-         if (kD) JD.set(kD.currency, (null !== (FD = JD.get(kD.currency)) && void 0 !== FD ? FD : 0) + kD.amount)
+         if (pI) JI.set(pI.currency, (null !== (iI = JI.get(pI.currency)) && void 0 !== iI ? iI : 0) + pI.amount)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L47` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L73) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L47)

```diff
-         newLevel: kD.c ? DD.achNewLevel : null
+         newLevel: pI.b ? II.achNewLevel : null
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L61` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L87) · [Before (L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L61)

```diff
-   44573: (DD, JD, FD) => {
+   44983: (II, JI, iI) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L63` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L89) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L63)

```diff
-       c: () => yD
+       b: () => LI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L65-L73` → after: `L91-L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L91-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L91-L100) · [Before (L65-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L65-L73)

```diff
-     var kD = FD(4316),
-       sD = FD(4323),
-       UD = FD(12639),
-       xD = FD(41676),
-       dD = FD(44582),
-       uD = FD(38950),
-       pD = FD(41696),
-       zD = FD(44594),
-       jD = FD(4307);
+     var pI = iI(4566),
+       rI = iI(4572),
+       mI = iI(38357),
+       EI = iI(42073),
+       gI = iI(44991),
+       wI = iI(39331),
+       MI = iI(38372),
+       uI = iI(41661),
+       xI = iI(45003),
+       kI = iI(4557);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L77-L78` → after: `L104-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L104-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L104-L105) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L77-L78)

```diff
-           kD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, dD.d)(JD, "all");
-         this.record = DD, this.Sj = JD, this.isScopeUnlockable = FD, this.releaseNow = kD
+           pI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, gI.e)(JI, "all");
+         this.record = II, this.Zx = JI, this.isScopeUnlockable = iI, this.releaseNow = pI
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L89-L90` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L116-L117) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L89-L90)

```diff
-       isClaimable(DD) {
-         return this.isUnlocked(DD) && !this.isClaimed(DD) && null !== this.Sj.getDefinition(DD) && this.release.isKeyShown(DD)
+       isUnclaimed(II) {
+         return this.isUnlocked(II) && !this.isClaimed(II) && null !== this.Zx.getDefinition(II) && this.release.isKeyShown(II)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L92` → after: `L119-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L119-L122) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L92)

```diff
-       getClaimableKeys() {
+       isClaimable(II, JI) {
+         return this.isUnclaimed(II) && this.Zx.givesClaimAt(II, JI)
+       }
+       getUnclaimedKeys() {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L96` → after: `L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L126) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L96)

```diff
-           return this.isClaimable(JD) && (null === DD || (null === (FD = (0, kD.j)(JD)) || void 0 === FD ? void 0 : FD.scope) === DD)
+           return this.isUnclaimed(JI) && (null === II || (null === (iI = (0, pI.j)(JI)) || void 0 === iI ? void 0 : iI.scope) === II)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L101` → after: `L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L135) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L101)

```diff
-         return DD === sD.W && sD.A.includes(JD) ? this.getDerivedCounters()[JD] : null !== (FD = this.record.counters[(0, kD.f)(DD, JD)]) && void 0 !== FD ? FD : 0
+         return II === rI.mb && rI.C.includes(JI) ? this.getDerivedCounters()[JI] : null !== (iI = this.record.counters[(0, pI.e)(II, JI)]) && void 0 !== iI ? iI : 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L108` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L142) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L108)

```diff
-         for (const kD in this.record.unlocks) !kD.startsWith(`${sD.W}/`) && DD.getDefinition(kD) && JD++;
+         for (const pI in this.record.unlocks) !pI.startsWith(`${rI.mb}/`) && II.getDefinition(pI) && JI++;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L120-L121` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L154-L155) · [Before (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L120-L121)

```diff
-         for (const FD of sD.A) {
-           const UD = (0, kD.f)(sD.W, FD);
+         for (const iI of rI.C) {
+           const mI = (0, pI.e)(rI.mb, iI);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L129-L130` → after: `L163-L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L163-L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L163-L164) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L129-L130)

```diff
-           const FD = this.Sj.getDefinition(JD);
-           FD && this.isUnlocked(JD) && (DD += (0, sD.Q)(FD))
+           const iI = this.Zx.getDefinition(JI);
+           iI && this.isUnlocked(JI) && (II += (0, rI.ib)(iI))
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L136` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L170) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L136)

```diff
-         return Math.floor(null !== (DD = this.record.counters[kD.b]) && void 0 !== DD ? DD : 0) * uD.e
+         return Math.floor(null !== (II = this.record.counters[pI.c]) && void 0 !== II ? II : 0) * wI.d
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L142` → after: `L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L176) · [Before (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L142)

```diff
-         return (0, pD.j)(this.getXp())
+         return (0, uI.g)(this.getXp())
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L145-L146` → after: `L179-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L179-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L179-L180) · [Before (L145-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L145-L146)

```diff
-         const JD = (0, sD.S)(DD);
-         return (0, sD.S)(DD, Number.POSITIVE_INFINITY).length > 0 && JD.length > 0 && JD.every((JD => this.isUnlocked((0, kD.f)(DD.scope, JD))))
+         const JI = (0, rI.lb)(II);
+         return (0, rI.lb)(II, Number.POSITIVE_INFINITY).length > 0 && JI.length > 0 && JI.every((JI => this.isUnlocked((0, pI.e)(II.scope, JI))))
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L161` → after: `L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L195) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L161)

```diff
-         return this.raiseCounter(null !== (sD = this.getStoredCounterSet(DD, JD, "sum")) && void 0 !== sD ? sD : this.getStoredCounterSet(DD, JD, "max"), DD, JD, FD, kD)
+         return this.raiseCounter(null !== (rI = this.getStoredCounterSet(II, JI, "sum")) && void 0 !== rI ? rI : this.getStoredCounterSet(II, JI, "max"), II, JI, iI, pI)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L165-L167` → after: `L199-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L199-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L199-L201) · [Before (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L165-L167)

```diff
-         if (!DD || !(Number.isSafeInteger(sD) && sD >= 0)) return console.warn(`Ignored achievement counter ${JD}/${FD} raised to ${sD}`), [];
-         const dD = (0, kD.f)(JD, FD);
-         return sD <= (null !== (xD = this.record.counters[dD]) && void 0 !== xD ? xD : 0) ? [] : (this.record.counters[dD] = sD, this.unlockReachedTargets(DD, FD, UD))
+         if (!II || !(Number.isSafeInteger(rI) && rI >= 0)) return console.warn(`Ignored achievement counter ${JI}/${iI} raised to ${rI}`), [];
+         const gI = (0, pI.e)(JI, iI);
+         return rI <= (null !== (EI = this.record.counters[gI]) && void 0 !== EI ? EI : 0) ? [] : (this.record.counters[gI] = rI, this.unlockReachedTargets(II, iI, mI))
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L170` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L204) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L170)

```diff
-         return this.unlockWithoutMeta(DD, JD, FD) ? [(0, kD.f)(DD, JD), ...this.evaluateDerivedUnlocks(FD)] : []
+         return this.unlockWithoutMeta(II, JI, iI) ? [(0, pI.e)(II, JI), ...this.evaluateDerivedUnlocks(iI)] : []
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L173-L175` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L207-L209) · [Before (L173-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L173-L175)

```diff
-         const UD = (0, kD.f)(DD, JD),
-           xD = this.Sj.getDefinition(UD);
-         return !xD || xD.progress || (0, sD.Z)(xD, 1e3 * FD) ? (console.warn(`Ignored direct unlock of achievement ${UD}`), !1) : !(this.isUnlocked(UD) || !this.isScopeUnlockable(DD)) && (this.record.unlocks[UD] = FD, !0)
+         const mI = (0, pI.e)(II, JI),
+           EI = this.Zx.getDefinition(mI);
+         return !EI || EI.progress || (0, rI.nb)(EI, 1e3 * iI) ? (console.warn(`Ignored direct unlock of achievement ${mI}`), !1) : !(this.isUnlocked(mI) || !this.isScopeUnlockable(II)) && (this.record.unlocks[mI] = iI, !0)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L180-L181` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L214-L215) · [Before (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L180-L181)

```diff
-         } = this.record, JD = jD.g.filter((JD => this.isUnlocked(JD) && !DD.includes(JD)));
-         return this.record.announcedOutOfGame = (0, xD.o)([...DD, ...JD]), JD
+         } = this.record, JI = kI.d.filter((JI => this.isUnlocked(JI) && !II.includes(JI)));
+         return this.record.announcedOutOfGame = (0, EI.k)([...II, ...JI]), JI
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L184-L185` → after: `L218-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L218-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L218-L219) · [Before (L184-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L184-L185)

```diff
-         const FD = this.Sj.getModeKey(DD);
-         return !this.record.modesPlayed.includes(FD) && this.record.modesPlayed.length < xD.d && this.record.modesPlayed.push(FD), this.evaluateDerivedUnlocks(JD)
+         const iI = this.Zx.getModeKey(II);
+         return !this.record.modesPlayed.includes(iI) && this.record.modesPlayed.length < EI.c && this.record.modesPlayed.push(iI), this.evaluateDerivedUnlocks(JI)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L194` → after: `L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L228) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L194)

```diff
-           for (const kD of sD.A) Object.hasOwn(JD.counters, kD) && FD.push(...this.unlockTargetsAt(JD, kD, UD[kD], DD))
+           for (const pI of rI.C) Object.hasOwn(JI.counters, pI) && iI.push(...this.unlockTargetsAt(JI, pI, mI[pI], II))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L200` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L234) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L200)

```diff
-           const JD = this.Sj.getDefinition(DD);
+           const JI = this.Zx.getDefinition(II);
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L204` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L238) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L204)

```diff
-             xp: JD ? (0, sD.Q)(JD) : 0
+             xp: JI ? (0, rI.ib)(JI) : 0
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L210` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L244) · [Before (L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L210)

```diff
-         return !!(FD && this.isClaimable(DD) && this.isScopeUnlockable(FD.scope)) && (this.record.claims[DD] = JD, !0)
+         return !!(iI && this.isClaimable(II, 1e3 * JI) && this.isScopeUnlockable(iI.scope)) && (this.record.claims[II] = JI, !0)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L213-L216` → after: `L247-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L247-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L247-L248) · [Before (L213-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L213-L216)

```diff
-         const JD = DD.map((DD => {
-           const JD = this.Sj.getDefinition(DD);
-           return JD ? (0, sD.Q)(JD) : 0
-         }));
+         const JI = II.map((II => this.Zx.getDefinition(II))),
+           iI = JI.map((II => II ? (0, rI.ib)(II) : 0));
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L219` → after: `L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R251) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L251) · [Before (L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L219)

```diff
-         let kD = (0, pD.j)(FD).level;
+         let mI = (0, uI.g)(pI).level;
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L222` → after: `L255-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L255-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L255-L256) · [Before (L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L222)

```diff
-           const UD = (0, pD.j)(FD).level,
+           const gI = (0, uI.g)(pI).level,
+             wI = JI[rI],
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L225-L226` → after: `L259-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L259-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L259-L260) · [Before (L225-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L225-L226)

```diff
-               xp: JD[sD],
-               newLevel: UD > kD ? UD : null
+               xp: wI ? (0, MI.c)(wI, 1e3 * (null !== (EI = this.record.claims[II]) && void 0 !== EI ? EI : 0)) : 0,
+               newLevel: gI > mI ? gI : null
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L233` → after: `L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L267) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L233)

```diff
-         const FD = DD.length <= xD.h && new Set(DD).size === DD.length && DD.every((DD => this.isUnlocked(DD) && null !== this.Sj.getDefinition(DD) && this.release.isKeyShown(DD)));
+         const iI = II.length <= EI.e && new Set(II).size === II.length && II.every((II => this.isUnlocked(II) && null !== this.Zx.getDefinition(II) && this.release.isKeyShown(II)));
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L237-L238` → after: `L271-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L271-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L271-L272) · [Before (L237-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L237-L238)

```diff
-         const FD = this.Sj.getAchievementSet(DD);
-         return FD ? Object.keys(FD.counters).flatMap((DD => "derived" === (0, sD.E)(FD, DD) ? [] : this.unlockReachedTargets(FD, DD, JD))) : []
+         const iI = this.Zx.getAchievementSet(II);
+         return iI ? Object.keys(iI.counters).flatMap((II => "derived" === (0, rI.J)(iI, II) ? [] : this.unlockReachedTargets(iI, II, JI))) : []
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L241-L242` → after: `L275-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L275-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L275-L276) · [Before (L241-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L241-L242)

```diff
-         const kD = this.Sj.getAchievementSet(DD);
-         return kD && Object.hasOwn(kD.counters, JD) && (0, sD.E)(kD, JD) === FD ? kD : null
+         const pI = this.Zx.getAchievementSet(II);
+         return pI && Object.hasOwn(pI.counters, JI) && (0, rI.J)(pI, JI) === iI ? pI : null
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L247-L249` → after: `L281-L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L281-L283) · [Before (L247-L249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L247-L249)

```diff
-         if (!UD || !(Number.isSafeInteger(FD) && FD > 0)) return console.warn(`Ignored achievement increment of ${DD}/${JD} by ${FD}`), null;
-         const xD = (0, kD.f)(DD, JD);
-         return this.record.counters[xD] = (null !== (sD = this.record.counters[xD]) && void 0 !== sD ? sD : 0) + FD, UD
+         if (!mI || !(Number.isSafeInteger(iI) && iI > 0)) return console.warn(`Ignored achievement increment of ${II}/${JI} by ${iI}`), null;
+         const EI = (0, pI.e)(II, JI);
+         return this.record.counters[EI] = (null !== (rI = this.record.counters[EI]) && void 0 !== rI ? rI : 0) + iI, mI
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L252` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L286) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L252)

```diff
-         const sD = this.unlockTargetsAt(DD, JD, this.record.counters[(0, kD.f)(DD.scope, JD)], FD);
+         const rI = this.unlockTargetsAt(II, JI, this.record.counters[(0, pI.e)(II.scope, JI)], iI);
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L258-L259` → after: `L292-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L292-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L292-L293) · [Before (L258-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L258-L259)

```diff
-         for (const dD of (0, sD.J)(DD, JD)) {
-           const JD = (0, kD.f)(DD.scope, dD),
+         for (const gI of (0, rI.S)(II, JI)) {
+           const JI = (0, pI.e)(II.scope, gI),
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L261` → after: `L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L295) · [Before (L261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L261)

```diff
-           !(0, sD.Z)(uD, 1e3 * UD) && !this.isUnlocked(JD) && FD >= uD.progress.target && (this.record.unlocks[JD] = UD, this.record.showcase = (0, zD.b)(this.Sj, JD, this.record.showcase), xD.push(JD))
+           !(0, rI.nb)(wI, 1e3 * mI) && !this.isUnlocked(JI) && iI >= wI.progress.target && (this.record.unlocks[JI] = mI, this.record.showcase = (0, xI.e)(this.Zx, JI, this.record.showcase), EI.push(JI))
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L266` → after: `L300-L301`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L300-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L300-L301) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L266)

```diff
-     const eD = (0, kD.f)(sD.W, "modes_played");
+     var PI = iI(5231);
+     const DI = (0, pI.e)(rI.mb, "modes_played");
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L269` → after: `L304-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L304-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L304-L305) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L269)

```diff
-       let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD.f;
+       let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI.d,
+         iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : (0, PI.r)();
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L271` → after: `L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L307) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L271)

```diff
-           ...(0, xD.i)(),
+           ...(0, EI.f)(),
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L282` → after: `L318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L318) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L282)

```diff
-         kD = (0, dD.d)(JD, DD.releasedScopes),
+         rI = (0, gI.e)(JI, II.releasedScopes),
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L288` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L324) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L288)

```diff
-       const pD = sD.getClaimableKeys();
+       const uI = wI.getClaimableKeys(iI);
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L312` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L348) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L312)

```diff
-   44559: (DD, JD, FD) => {
+   44965: (II, JI, iI) => {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L317-L329` → after: `L353-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L353-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L353-L366) · [Before (L317-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L317-L329)

```diff
-     var kD = FD(132),
-       sD = FD(22),
-       UD = FD(12639),
-       xD = FD(42271),
-       dD = FD(41676),
-       uD = FD(4316),
-       pD = FD(44594),
-       zD = FD(44587),
-       jD = FD(44567),
-       tD = FD(44573),
-       eD = FD(2711),
-       yD = FD(1725),
-       hD = FD(1739);
+     var pI = iI(139),
+       rI = iI(19),
+       mI = iI(38357),
+       EI = iI(42620),
+       gI = iI(42073),
+       wI = iI(4566),
+       MI = iI(45003),
+       uI = iI(44995),
+       xI = iI(44968),
+       kI = iI(44976),
+       eI = iI(44983),
+       PI = iI(2679),
+       DI = iI(1829),
+       LI = iI(1841);
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L355-L356` → after: `L392-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L392-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L392-L393) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L355-L356)

```diff
-         let JD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UD.f;
-         this.sender = DD, this.Sj = JD, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new rD, this.backfills = new rD, this.claimed = new rD, this.announced = new Set, this.snapshot = this.buildSnapshot(BD())
+         let JI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mI.d;
+         this.sender = II, this.Zx = JI, this.snapshot = void 0, this.listeners = new Set, this.unlocks = new XI, this.backfills = new XI, this.claimed = new XI, this.announced = new Set, this.stopWatchingClaimXp = null, this.snapshot = this.buildSnapshot(qI())
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L362-L363` → after: `L399-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L399-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L399-L403) · [Before (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L362-L363)

```diff
-         return this.listeners.add(DD), () => {
-           this.listeners.delete(DD)
+         return this.listeners.add(II), this.stopWatchingClaimXp ??= (0, kI.b)((() => {
+           this.snapshot = this.buildSnapshot(this.snapshot), this.notify()
+         })), () => {
+           var JI;
+           (this.listeners.delete(II), 0 === this.listeners.size) && (null === (JI = this.stopWatchingClaimXp) || void 0 === JI || JI.call(this), this.stopWatchingClaimXp = null)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L380` → after: `L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L420) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L380)

```diff
-         const JD = (0, xD.h)(DD);
+         const JI = (0, EI.k)(II);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L384` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L424) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L384)

```diff
-         return DD.length <= dD.h && new Set(DD).size === DD.length && DD.every((DD => Object.hasOwn(this.snapshot.unlocks, DD) && null !== this.snapshot.shown.getDefinition(DD))) && this.sendShown({
+         return II.length <= gI.e && new Set(II).size === II.length && II.every((II => Object.hasOwn(this.snapshot.unlocks, II) && null !== this.snapshot.shown.getDefinition(II))) && this.sendShown({
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L395-L396` → after: `L435-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L435-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L435-L436) · [Before (L395-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L395-L396)

```diff
-         for (let kD = 0; kD < JD.length; kD += xD.b) {
-           const DD = JD.slice(kD, kD + xD.b);
+         for (let pI = 0; pI < JI.length; pI += EI.c) {
+           const II = JI.slice(pI, pI + EI.c);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L426-L427` → after: `L466-L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L466-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L466-L467) · [Before (L426-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L426-L427)

```diff
-             const JD = (0, jD.e)(DD);
-             return this.markClaimed(JD.keys), this.claimed.emit(JD), void sD.h.zj("achievementsClaimed")
+             const JI = (0, xI.c)(II);
+             return this.markClaimed(JI.keys), this.claimed.emit(JI), void rI.p.Mx("achievementsClaimed")
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L469` → after: `L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L509) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L469)

```diff
-           releasedScopes: null !== (JD = DD.achReleasedScopes) && void 0 !== JD ? JD : [],
+           releasedScopes: null !== (JI = II.achReleasedScopes) && void 0 !== JI ? JI : [],
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L523` → after: `L563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L563) · [Before (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L523)

```diff
-           kD = (0, pD.b)(this.Sj, JD, this.snapshot.showcase),
+           pI = (0, MI.e)(this.Zx, JI, this.snapshot.showcase),
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L570` → after: `L610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R610) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L610) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L570)

```diff
-         }, ...xD].slice(0, dD.m)
+         }, ...EI].slice(0, gI.h)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L573` → after: `L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L613) · [Before (L573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L573)

```diff
-         return (0, tD.c)(DD, this.Sj)
+         return (0, eI.b)(II, this.Zx)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L583` → after: `L623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L623) · [Before (L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L583)

```diff
-         releasedScopes: zD.e.releasedSets,
+         releasedScopes: uI.c.releasedSets,
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L586-L588` → after: `L626-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L626-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L626-L628) · [Before (L586-L588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L586-L588)

```diff
-         unlocks: (0, kD.e)(),
-         claims: (0, kD.e)(),
-         counters: (0, kD.e)(),
+         unlocks: (0, pI.j)(),
+         claims: (0, pI.j)(),
+         counters: (0, pI.j)(),
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L592` → after: `L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L632) · [Before (L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L592)

```diff
-         companions: (0, kD.e)()
+         companions: (0, pI.j)()
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L597` → after: `L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L637) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L597)

```diff
-       const JD = (0, kD.e)();
+       const JI = (0, pI.j)();
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L603-L604` → after: `L643-L644`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L643-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L643-L644) · [Before (L603-L604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L603-L604)

```diff
-         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, hD.e.subscribe("connectedGameChanged", (() => {
-           (0, yD.d)().websocketUrl !== this.queuedFor && this.dropQueued()
+         this.sentAtMs = [], this.queued = [], this.queuedFor = null, this.timer = null, LI.b.subscribe("connectedGameChanged", (() => {
+           (0, DI.c)().websocketUrl !== this.queuedFor && this.dropQueued()
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L608-L609` → after: `L648-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L648-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L648-L649) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L608-L609)

```diff
-         if (null === (0, yD.d)().websocketUrl) return !1;
-         0 === this.queued.length && (this.queuedFor = (0, yD.d)().websocketUrl), this.queued.push(DD);
+         if (null === (0, DI.c)().websocketUrl) return !1;
+         0 === this.queued.length && (this.queuedFor = (0, DI.c)().websocketUrl), this.queued.push(II);
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L638` → after: `L678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L678) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L638)

```diff
-   44587: (DD, JD, FD) => {
+   44995: (II, JI, iI) => {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L640-L641` → after: `L680-L681`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L680-L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L680-L681) · [Before (L640-L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L640-L641)

```diff
-       e: () => zD,
-       h: () => uD,
+       c: () => uI,
+       g: () => wI,
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L644-L647` → after: `L684-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R684) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L684-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L684-L687) · [Before (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L644-L647)

```diff
-     var kD = FD(12642),
-       sD = FD(4325),
-       UD = FD(4316),
-       xD = FD(4323);
+     var pI = iI(38364),
+       rI = iI(4581),
+       mI = iI(4566),
+       EI = iI(4572);
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L650` → after: `L690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L690) · [Before (L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L650)

```diff
-       return (0, sD.e)() || kD.i.includes(DD)
+       return (0, rI.d)() || pI.j.includes(II)
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L655` → after: `L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L695) · [Before (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L655)

```diff
-       return (0, sD.e)() || (0, kD.e)(DD, JD, FD)
+       return (0, rI.d)() || (0, pI.h)(II, JI, iI)
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L659` → after: `L699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L699) · [Before (L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L659)

```diff
-       return JD === xD.W || (0, UD.g)(JD) || ("all" === DD || DD.includes(JD)) && dD(JD)
+       return JI === EI.mb || (0, mI.i)(JI) || ("all" === II || II.includes(JI)) && gI(JI)
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L665` → after: `L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L705) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L665)

```diff
-       releasedSets: (0, sD.e)() ? "all" : [],
+       releasedSets: (0, rI.d)() ? "all" : [],
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L672` → after: `L712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L712) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L672)

```diff
-   41696: (DD, JD, FD) => {
+   41661: (II, JI, iI) => {
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L675-L676` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L716-L717) · [Before (L675-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L675-L676)

```diff
-       f: () => yD,
-       j: () => jD
+       d: () => PI,
+       g: () => xI
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L678` → after: `L719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L719) · [Before (L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L678)

```diff
-     var kD = FD(38950);
+     var pI = iI(39331);
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L682` → after: `L723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L723) · [Before (L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L682)

```diff
-       dD = kD.e,
+       gI = pI.d,
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L737` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L778) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L737)

```diff
-         }))) && void 0 !== JD ? JD : tD[0])[0]
+         }))) && void 0 !== JI ? JI : kI[0])[0]
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L741` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L783) · [Before (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L741)

```diff
-   41676: (DD, JD, FD) => {
+   42073: (II, JI, iI) => {
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L743` → after: `L785-L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R785) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L785-L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L785-L787) · [Before (L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L743)

```diff
-       d: () => uD,
+       c: () => wI,
+       e: () => gI,
+       f: () => kI,
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L745-L747` → after: `L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L789) · [Before (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L745-L747)

```diff
-       i: () => tD,
-       m: () => pD,
-       o: () => eD
+       k: () => eI
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L749-L752` → after: `L791-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L791-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L791-L794) · [Before (L749-L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L749-L752)

```diff
-     var kD = FD(132),
-       sD = FD(4316),
-       UD = FD(4323),
-       xD = FD(4307);
+     var pI = iI(139),
+       rI = iI(4566),
+       mI = iI(4572),
+       EI = iI(4557);
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L762-L764` → after: `L804-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L804-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L804-L806) · [Before (L762-L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L762-L764)

```diff
-         unlocks: (0, kD.e)(),
-         claims: (0, kD.e)(),
-         counters: (0, kD.e)(),
+         unlocks: (0, pI.j)(),
+         claims: (0, pI.j)(),
+         counters: (0, pI.j)(),
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L769-L770` → after: `L811-L812`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L811-L812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L811-L812) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L769-L770)

```diff
-         seeds: (0, kD.e)(),
-         companions: (0, kD.e)(),
+         seeds: (0, pI.j)(),
+         companions: (0, pI.j)(),
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L773` → after: `L815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L815) · [Before (L773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L773)

```diff
-         unknownFields: (0, kD.e)()
+         unknownFields: (0, pI.j)()
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L780` → after: `L822`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L822) · [Before (L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L780)

```diff
-           return "string" === typeof DD && (null === (JD = (0, sD.j)(DD)) || void 0 === JD ? void 0 : JD.scope) === UD.W
+           return "string" === typeof II && (null === (JI = (0, rI.j)(II)) || void 0 === JI ? void 0 : JI.scope) === mI.mb
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L782` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L824) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L782)

```diff
-         FD = xD.g.filter((DD => JD.has(DD)));
+         iI = EI.d.filter((II => JI.has(II)));
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L786` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L828) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L786)

```diff
-   44582: (DD, JD, FD) => {
+   44991: (II, JI, iI) => {
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L788` → after: `L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R830) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L830) · [Before (L788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L788)

```diff
-       d: () => hD
+       e: () => DI
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L790-L794` → after: `L832-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L832-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L832-L836) · [Before (L790-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L790-L794)

```diff
-     var kD = FD(132),
-       sD = FD(44587),
-       UD = FD(4316),
-       xD = FD(12639),
-       dD = FD(4323);
+     var pI = iI(139),
+       rI = iI(44995),
+       mI = iI(4566),
+       EI = iI(38357),
+       gI = iI(4572);
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L797` → after: `L839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L839) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L797)

```diff
-       return (0, dD.S)(DD, Number.POSITIVE_INFINITY)
+       return (0, gI.lb)(II, Number.POSITIVE_INFINITY)
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L801` → after: `L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L843) · [Before (L801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L801)

```diff
-       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uD(DD)).reduce(((JD, FD) => JD + (0, dD.Q)(DD.achievements[FD])), 0)
+       return (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wI(II)).reduce(((JI, iI) => JI + (0, gI.ib)(II.achievements[iI])), 0)
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L812-L814` → after: `L854-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L854-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L854-L856) · [Before (L812-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L812-L814)

```diff
-       const JD = JD => (0, sD.h)(DD.scope, JD),
-         FD = JD => (0, sD.h)(DD.scope, JD, "counter");
-       return Object.keys(DD.achievements).every(JD) && Object.keys(DD.counters).every(FD) ? DD : {
+       const JI = JI => (0, rI.g)(II.scope, JI),
+         iI = JI => (0, rI.g)(II.scope, JI, "counter");
+       return Object.keys(II.achievements).every(JI) && Object.keys(II.counters).every(iI) ? II : {
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L816-L817` → after: `L858-L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L858-L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L858-L859) · [Before (L816-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L816-L817)

```diff
-         achievements: (0, kD.h)(DD.achievements, JD),
-         counters: (0, kD.h)(DD.counters, FD)
+         achievements: (0, pI.n)(II.achievements, JI),
+         counters: (0, pI.n)(II.counters, iI)
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L822` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L864) · [Before (L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L822)

```diff
-         this.shown = void 0, this.scopes = void 0, this.isScopeShown = DD => (0, UD.g)(DD) || null !== this.shown.getAchievementSet(DD), this.isKeyShown = DD => {
+         this.shown = void 0, this.scopes = void 0, this.isScopeShown = II => (0, mI.i)(II) || null !== this.shown.getAchievementSet(II), this.isKeyShown = II => {
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L825` → after: `L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L867) · [Before (L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L825)

```diff
-           return void 0 !== FD && ((0, UD.g)(FD) || null !== this.shown.getDefinition(DD))
+           return void 0 !== iI && ((0, mI.i)(iI) || null !== this.shown.getDefinition(II))
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L829` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L871) · [Before (L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L829)

```diff
-           if ((0, UD.g)(JD.scope)) return !0;
+           if ((0, mI.i)(JI.scope)) return !0;
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L848` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L890) · [Before (L848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L848)

```diff
-             for (; tD < UD.length && UD[tD].target <= jD;) jD += (0, dD.Q)(DD.achievements[UD[tD].id]), tD++;
+             for (; kI < mI.length && mI[kI].target <= xI;) xI += (0, gI.ib)(II.achievements[mI[kI].id]), kI++;
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L861` → after: `L903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L903) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L861)

```diff
-         this.shown = eD ? DD : new xD.b(tD), this.scopes = tD.map((DD => {
+         this.shown = eI ? II : new EI.c(kI), this.scopes = kI.map((II => {
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L880` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L922) · [Before (L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L880)

```diff
-   44594: (DD, JD, FD) => {
+   45003: (II, JI, iI) => {
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L882` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L924) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L882)

```diff
-       b: () => dD
+       e: () => gI
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L884-L885` → after: `L926-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R926) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L926-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L926-L927) · [Before (L884-L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L884-L885)

```diff
-     var kD = FD(4316),
-       sD = FD(4323);
+     var pI = iI(4566),
+       rI = iI(4572);
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L892` → after: `L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L934) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L892)

```diff
-       return dD && void 0 !== uD ? (0, sD.O)(dD, uD).map((DD => (0, kD.f)(dD.scope, DD))) : []
+       return gI && void 0 !== wI ? (0, rI.bb)(gI, wI).map((II => (0, pI.e)(gI.scope, II))) : []
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L897` → after: `L939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R939) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/315.js#L939) · [Before (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/315.js#L897)

```diff
-       return kD >= 0 && kD < DD.indexOf(FD) ? FD : JD
+       return pI >= 0 && pI < II.indexOf(iI) ? iI : JI
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L200` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L6) · [Before (L4-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L200)

```diff
-   41718: (DD, JD, FD) => {
-     FD.d(JD, {
-       b: () => zD,
-       e: () => dD,
-       h: () => pD,
-       j: () => uD,
-       n: () => LD
-     });
-     var kD = FD(730),
-       sD = FD(2493),
-       UD = FD(7546);
-     class xD {
-       constructor(DD, JD) {
-         this.width = DD, this.capacity = JD, this.data = void 0, this.next = 0, this.size = 0, this.data = new Float64Array(DD * JD)
-       }
-       push(DD) {
- ... (181 more removed lines; see GitHub link above)
+   41748: (II, JI, iI) => {
+     function pI() {
+       return iI(41755)
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L203-L210` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/316.js#L9-L10) · [Before (L203-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/316.js#L203-L210)

```diff
-     function uD(DD, JD) {
-       return `camera set by ${xD.get(DD[JD+1])}: heading ${`${dD(DD[JD+2])} -> ${dD(DD[JD+4])}`} deg, pitch ${`${dD(DD[JD+3])} -> ${dD(DD[JD+5])}`} deg, at ${DD[JD].toFixed(1)} ms`
-     }
-     var pD = FD(41718);
-     const zD = 2;
- 
-     function jD(DD) {
-       return Number.isFinite(DD) ? String(Math.round(10 * DD) / 10) : String(DD)
+     function rI() {
+       return iI(41758)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L214` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/316.js#L14) · [Before (L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/316.js#L214)

```diff
-       return Number.isFinite(DD) ? DD.toFixed(1) : String(DD)
+       return ["pl", "ru", "tr", "uk", "vi"].includes(II)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L216-L383` → after: `L16-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L16-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/316.js#L16-L26) · [Before (L216-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/316.js#L216-L383)

```diff
-     class eD {
-       constructor() {
-         this.frames = 0, this.looked = 0, this.idle = 0, this.VJD = 0, this.pastLimit = 0, this.lockSkips = 0, this.Je = 0, this.lost = 0, this.dropped = 0, this.longFrames = 0, this.dtMin = 1 / 0, this.dtMax = 0, this.dtSum = 0, this.raw = [0, 0], this.rawFrames = 0, this.turned … [truncated]
-       }
-       moved() {
-         return this.events > 0 || 0 !== this.raw[0] || 0 !== this.raw[1] || this.lockSkips > 0 || this.VJD > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
-       unlooked() {
-         return this.locklessFrames > 0 && this.pointerMoves >= 2 && 0 === this.rawFrames
-       }
-       inputWorthLogging() {
-         return this.locklessFrames > 0 || this.unpointedDrops > 0 || this.menuDrops > 0 || this.frozenDrops > 0
-       }
-       hasEvent() {
-         return this.VJD > 0 || this.pastLimit > 0 || this.bigEvents > 0 || this.dropped > 0 || this.cameraSets > 0
-       }
- ... (152 more removed lines; see GitHub link above)
+     iI.d(JI, {
+       d: () => mI,
+       h: () => pI,
+       j: () => rI
+     })
+   },
+   41755: (II, JI, iI) => {
+     II.exports = iI.p + "static/media/JetBrainsMonoNL-ExtraBold-latin.68689f5c710b4650e4b8.woff2"
+   },
+   41758: (II, JI, iI) => {
+     II.exports = iI.p + "static/media/JetBrainsMonoNL-ExtraBold-rest.d152b95e9e75f7dca56d.woff2"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/317.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/317.js#L4)

```diff
-   41765: (DD, JD, FD) => {
+   45225: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L6` → after: `L6-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L6-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/317.js#L6-L8) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/317.js#L6)

```diff
-       PartyStripFigures: () => SD
+       openMobLineupPreview: () => OI,
+       openMobPreview: () => aI,
+       openPetPreview: () => YI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L8-L19` → after: `L10-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L10-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/317.js#L10-L204) · [Before (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/317.js#L8-L19)

```diff
-     var kD = FD(66),
-       sD = FD(6934),
-       UD = FD(38865),
-       xD = FD(41772),
-       dD = FD(41807),
-       uD = FD(6917),
-       pD = FD(41196),
-       zD = FD(41208),
-       jD = FD(6927);
- 
-     function tD(DD) {
-       return (0, pD.d)(DD)
+     var pI = iI(43428),
+       rI = iI(43726),
+       mI = iI(45233),
+       EI = iI(44014),
+       gI = iI(44021),
+       wI = iI(43910),
+       MI = iI(45246),
+       uI = iI(46136),
+       xI = iI(46139),
+       kI = iI(42159),
+       eI = iI(45254),
+       PI = iI(45268),
+       DI = iI(45282),
+       LI = iI(45286),
+       XI = iI(45423),
+       HI = iI(45296),
+ ... (179 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L22-L113` → after: `L207-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L207-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/317.js#L207-L279) · [Before (L22-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/317.js#L22-L113)

```diff
-       constructor(DD, JD, FD) {
-         this.container = DD, this.onDone = FD, this.keys = void 0, this.shownSince = new Map, this.frame = 0, this.cancelFrame = void 0, this.timeoutIds = [], this.drawnSeen = !1, this.stopped = !1, this.Yj = () => {
-           this.frame++;
-           let DD = !1,
-             JD = 0;
-           if (this.keys.forEach(((FD, kD) => {
-               var sD;
-               if (void 0 !== jD.f.current().still(FD)) return;
-               JD++;
-               const UD = function(DD, JD, FD) {
-                 const kD = DD.getBoundingClientRect(),
-                   sD = kD.left + JD * kD.width / FD,
-                   UD = kD.left + (JD + 1) * kD.width / FD,
-                   xD = (sD + UD) / 2;
-                 let dD = null;
-                 for (const hD of DD.querySelectorAll("canvas")) {
- ... (76 more removed lines; see GitHub link above)
+       constructor(II, JI) {
+         let iI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .8;
+         this.place = JI, this.remove = null;
+         const {
+           engine: pI,
+           ip: rI,
+           canvas: mI,
+           camera: EI
+         } = oI();
+         II.appendChild(mI), EI.fov = iI, EI.radius = cI.d / (2 * Math.tan(iI / 2)), pI.resize(), pI.runRenderLoop((() => {
+           rI.render()
+         }))
+       }
+       show(II) {
+         var JI;
+         null === (JI = this.remove) || void 0 === JI || JI.call(this), this.remove = this.place(II)
+ ... (57 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L115-L121` → after: `L281-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L281-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/317.js#L281-L298) · [Before (L115-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/317.js#L115-L121)

```diff
-         for (const JD of DD) xD(JD);
-         return () => {
-           for (const DD of FD) clearTimeout(DD);
-           sD(new Map)
-         }
-       }), [JD, xD]), (0, kD.useMemo)((() => {
-         if (0 !== FD.size) return DD.map((DD => {
+           return MI.remove = function(II, JI, iI) {
+             return tI({
+               mobType: "NPC",
+               variation: null,
+               animation: II.animation
+             }, II, JI, iI)
+           }(iI, EI, (() => {
+             MI.placed = !0, this.checkDrawn()
+           })), MI
+         }));
+         for (const pI of this.placed.slice(II.length)) null === pI || void 0 === pI || pI.remove();
+         this.placed = iI, this.checkDrawn()
+       }
+       checkDrawn() {
+         const {
+           view: II
+ ... (2 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L123-L177` → after: `L300-L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L300-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/317.js#L300-L315) · [Before (L123-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/317.js#L123-L177)

```diff
-           return null !== (JD = FD.get(DD.name)) && void 0 !== JD ? JD : null
-         }))
-       }), [DD, FD])
-     }
-     var LD = FD(1349);
-     const SD = (0, kD.memo)((function(DD) {
-       let {
-         people: JD,
-         onShown: FD,
-         onStills: pD
-       } = DD;
-       const zD = (0, kD.useRef)(null),
-         jD = (0, kD.useRef)(FD);
-       jD.current = FD;
-       const tD = (0, kD.useRef)(!1),
-         yD = (0, kD.useRef)(null),
- ... (39 more removed lines; see GitHub link above)
+           this.view === II && this.drawnView === II && (null === (JI = II.onDrawn) || void 0 === JI || JI.call(II))
+         })))
+       }
+     }
+ 
+     function aI(II) {
+       return new TI(II, tI)
+     }
+ 
+     function OI(II) {
+       return new dI(II)
+     }
+ 
+     function YI(II) {
+       return new TI(II, SI)
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L179-L263` → after: `L317-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L317-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/317.js#L317-L327) · [Before (L179-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/317.js#L179-L263)

```diff
-   41807: (DD, JD, FD) => {
-     FD.d(JD, {
-       d: () => UD
-     });
-     var kD = FD(66),
-       sD = FD(5516);
- 
-     function UD(DD, JD, FD) {
-       const UD = (0, kD.useRef)(null),
-         {
-           width: xD,
-           height: dD
-         } = (0, sD.e)(DD);
-       (0, kD.useEffect)((() => {
-         const FD = JD(DD.current);
-         return UD.current = FD, () => {
- ... (69 more removed lines; see GitHub link above)
+   41777: (II, JI, iI) => {
+     function pI(II) {
+       let JI = mI[II];
+       const iI = II.split(" ");
+       if (iI.splice(iI.length - 2, 2), iI.length > 0) {
+         const II = iI.join(" "),
+           pI = rI[II];
+         pI && (JI = pI)
+       }
+       return JI
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L266` → after: `L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/317.js#L330) · [Before (L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/317.js#L266)

```diff
-       f: () => UD
+       e: () => pI
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L268-L277` → after: `L332-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L332-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/317.js#L332-L356) · [Before (L268-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/317.js#L268-L277)

```diff
-     const kD = new WeakMap;
- 
-     function sD(DD, JD) {
-       return kD.set(DD, JD), DD
-     }
- 
-     function UD(DD) {
-       var JD;
-       return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
-     }
+     const rI = {
+         Black: [29, 29, 33],
+         Red: [176, 46, 38],
+         Green: [94, 124, 22],
+         Brown: [131, 84, 50],
+         Blue: [60, 68, 170],
+         Purple: [137, 50, 184],
+         Cyan: [22, 156, 156],
+         "Light Gray": [157, 157, 151],
+         Gray: [71, 79, 82],
+         Pink: [243, 139, 170],
+         Lime: [128, 199, 31],
+         Yellow: [254, 216, 61],
+         "Light Blue": [58, 179, 218],
+         Magenta: [199, 78, 189],
+         Orange: [249, 128, 29],
+ ... (9 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L94` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/318.js#L4) · [Before (L4-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L94)

```diff
-   55410: (DD, JD, FD) => {
-     FD.r(JD), FD.d(JD, {
-       PostMatchWinners: () => eD
-     });
-     var kD = FD(66),
-       sD = FD(1319),
-       UD = FD.n(sD),
-       xD = FD(38865),
-       dD = FD(41772),
-       uD = FD(41807),
-       pD = FD(2772),
-       zD = FD(42131),
-       jD = FD(42138),
-       tD = FD(1349);
-     const eD = (0, kD.memo)((function(DD) {
-       var JD, FD;
- ... (75 more removed lines; see GitHub link above)
+   41839: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L97-L98` → after: `L7-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L7-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/318.js#L7-L12) · [Before (L97-L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/318.js#L97-L98)

```diff
-       h: () => jD,
-       k: () => uD
+       e: () => QI,
+       i: () => RI,
+       l: () => YI,
+       o: () => sI,
+       q: () => OI,
+       s: () => dI
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L100-L101` → after: `L14-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L14-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/318.js#L14-L36) · [Before (L100-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/318.js#L100-L101)

```diff
-     var kD = FD(41788),
-       sD = FD(41780);
+     var pI = iI(955),
+       rI = iI(114),
+       mI = iI(870),
+       EI = iI(998),
+       gI = iI(6012),
+       wI = iI(6894),
+       MI = iI(1257),
+       uI = iI(1706),
+       xI = iI(6903),
+       kI = iI(3182),
+       eI = iI(6911),
+       PI = iI(41842),
+       DI = iI(41849),
+       LI = iI(41854);
+     const XI = 1048576,
+       HI = 1024 * XI,
+ ... (7 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L104-L111` → after: `L39-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L39-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/318.js#L39-L103) · [Before (L104-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/318.js#L104-L111)

```diff
-       let [FD, kD, sD] = DD;
-       return [0, .5, 1].map((DD => ({
-         timeFraction: DD,
-         rotation: {
-           oJ: "catmull-rom-spline",
-           point: [FD, kD, sD + (.5 === DD ? JD : 0)]
-         }
-       })))
+       const {
+         os: iI,
+         deviceMemory: pI
+       } = II;
+       if (II.oldIosLowMem) return {
+         footprintBytes: nI,
+         basis: "ios-old",
+         namesLimit: !0
+       };
+       if ("ios" === iI) switch ((0, EI.h)(II)) {
+         case "ipad_m":
+           return {
+             footprintBytes: NI(PI.d, JI), basis: "ipad-m", namesLimit: !1
+           };
+         case "ipad":
+           return {
+ ... (49 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L116-L151` → after: `L124-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L124-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/318.js#L124-L222) · [Before (L116-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/318.js#L116-L151)

```diff
-         MJ: 3200,
-         loop: !0,
-         aJ: {
-           Root: {
-             timeline: [0, .5, 1].map((DD => ({
-               timeFraction: DD,
-               position: {
-                 oJ: "catmull-rom-spline",
-                 point: [0, .5 === DD ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((DD => ({
-               timeFraction: DD,
-               rotation: {
- ... (20 more removed lines; see GitHub link above)
+         footprintBytes: DI,
+         shedFootprintBytes: XI ? Math.max(DI, NI(ZI, kI)) : null,
+         chunkCap: ZI,
+         maxHorizDistance: null !== (wI = null === yI || void 0 === yI ? void 0 : yI.horizontal) && void 0 !== wI ? wI : pI.g.maxChunkHorizAddDistance,
+         maxVertDistance: null !== (MI = null === yI || void 0 === yI ? void 0 : yI.vertical) && void 0 !== MI ? MI : pI.g.maxChunkVertAddDistance,
+         basis: LI
+       }
+     }
+     let WI = null,
+       GI = null,
+       jI = null;
+ 
+     function oI() {
+       var II, JI, iI;
+       return WI ??= {
+         os: (0, rI.getOperatingSystem)(),
+ ... (83 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L153` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/318.js#L224) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/318.js#L153)

```diff
-   41780: (DD, JD, FD) => {
+   41849: (II, JI, iI) => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L156` → after: `L227-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L227-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/318.js#L227-L229) · [Before (L156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/318.js#L156)

```diff
-       f: () => UD
+       g: () => EI,
+       j: () => uI,
+       n: () => MI
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L158-L161` → after: `L231-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L231-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/318.js#L231-L240) · [Before (L158-L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/318.js#L158-L161)

```diff
-     const kD = new WeakMap;
- 
-     function sD(DD, JD) {
-       return kD.set(DD, JD), DD
+     var pI = iI(41565);
+     const rI = 216 * pI.f,
+       mI = 92 * pI.d,
+       EI = 64 * pI.f,
+       gI = 136 * pI.f,
+       wI = 16 * pI.f;
+ 
+     function MI() {
+       var II, JI;
+       return null !== (II = null === (JI = performance.memory) || void 0 === JI ? void 0 : JI.wq) && void 0 !== II ? II : null
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L165-L166` → after: `L244-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L244-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/318.js#L244-L299) · [Before (L165-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/318.js#L165-L166)

```diff
-       var JD;
-       return null !== (JD = kD.get(DD)) && void 0 !== JD ? JD : null
+       return "floor" === II ? gI : EI
+     }
+     class xI {
+       constructor(II, JI) {
+         this.budgetBytes = II, this.reads = JI, this.estimate = null, this.shedAt = null, this.peak = null
+       }
+       read(II) {
+         var JI, iI;
+         const pI = this.reads.storedChunks(),
+           EI = this.reads.gpuBytes(),
+           gI = Math.max(null !== (JI = this.reads.jsHeapBytes()) && void 0 !== JI ? JI : 0, this.reads.jsHeapFloorBytes),
+           wI = rI + II + gI + EI + pI * mI;
+         this.estimate = {
+           wasmBytes: II,
+           jsHeapBytes: gI,
+           gpuBytes: EI,
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (f5x29.8b65fa83 → kqlyxh.90a31328)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/319.js#L4)

```diff
-   41790: (DD, JD, FD) => {
+   44250: (II, JI, iI) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/319.js#L16) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/319.js#L7)

```diff
-       e: () => xD,
+       f: () => HI,
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L10-L54` → after: `L19-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L19-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/319.js#L19-L55) · [Before (L10-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/319.js#L10-L54)

```diff
-     const kD = 1024,
-       sD = 16,
-       UD = 36e4;
-     class xD {
-       constructor(DD) {
-         this.boneCount = DD, this.rotation = void 0, this.position = void 0, this.scale = void 0, this.touched = void 0, this.rotation = new Float64Array(3 * DD), this.position = new Float64Array(3 * DD), this.scale = new Float64Array(3 * DD).fill(1), this.touched = new Uint8Arra … [truncated]
-       }
-       clampToLimits() {
-         for (let DD = 0; DD < this.boneCount; DD++)
-           if (0 !== this.touched[DD])
-             for (let JD = 3 * DD; JD < 3 * DD + 3; JD++) {
-               const DD = this.rotation[JD],
-                 FD = this.position[JD],
-                 xD = this.scale[JD];
-               DD >= -36e4 && DD <= UD || (this.rotation[JD] = uD(DD, UD)), FD >= -1024 && FD <= kD || (this.position[JD] = uD(FD, kD)), xD >= -sD && xD <= sD || (this.scale[JD] = uD(xD, sD, 1))
-             }
- ... (29 more removed lines; see GitHub link above)
+     var pI = iI(19),
+       rI = iI(44197),
+       mI = iI(41948),
+       EI = iI(44199),
+       gI = iI(44191),
+       wI = iI(44207),
+       MI = iI(44227);
+ 
+     function uI(II) {
+       var JI, iI;
+       const pI = (0, mI.i)();
+       return pI ? null === (JI = (0, rI.b)(pI.api, II[0], II[1], II[2])) || void 0 === JI || null === (iI = JI.persisted) || void 0 === iI ? void 0 : iI.shared : void 0
+     }
+ 
+     function xI(II) {
+       return `${II[0]},${II[1]},${II[2]}`
+ ... (21 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L57-L61` → after: `L58-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L58-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/319.js#L58-L121) · [Before (L57-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/319.js#L57-L61)

```diff
-       clear() {
-         for (let DD = 0; DD < this.touchedCount; DD++) {
-           const JD = this.touchedBones[DD];
-           this.touched[JD] = 0, this.overrides[JD] = 0, this.boneWeight[JD] = 0;
-           for (let DD = 3 * JD; DD < 3 * JD + 3; DD++) this.rotation[DD] = 0, this.position[DD] = 0, this.scaleDelta[DD] = 0
+       return {
+         ...II,
+         type: JI,
+         ironChest: iI
+       }
+     }
+ 
+     function XI(II) {
+       const JI = uI(II),
+         iI = null === JI || void 0 === JI ? void 0 : JI.ownerDbId,
+         pI = function(II) {
+           var JI;
+           let iI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : uI(II);
+           const pI = xI(II),
+             rI = kI.get(pI);
+           return rI ? rI.lastOpened < (null !== (JI = null === iI || void 0 === iI ? void 0 : iI.passkeyLastUpdated) && void 0 !== JI ? JI : 0) ? (kI.delete(pI), null) : [...rI.mu] : null
+ ... (48 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L63-L70` → after: `L123-L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L123-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/319.js#L123-L169) · [Before (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/319.js#L63-L70)

```diff
-         this.touchedCount = 0
-       }
-     }
- 
-     function uD(DD, JD) {
-       let FD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       return Number.isNaN(DD) ? FD : Math.min(JD, Math.max(-JD, DD))
-     }
+       },
+       qI = {
+         writeOnBoard(II) {
+           var JI;
+           let {
+             pos: iI,
+             text: pI,
+             jE: rI,
+             textSize: EI
+           } = II;
+           null === (JI = (0, mI.i)()) || void 0 === JI || JI.send(gI.c.UpdateBoard, (0, gI.Z)({
+             WE: iI,
+             GE: pI,
+             jE: rI,
+             oE: EI
+           }))
+ ... (31 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L72-L372` → after: `L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR171) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9170af8297a15ba3768ff64d56f5dc07dfc12b2b...build/preprod.bloxd.io/kqlyxh.90a31328#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/kqlyxh.90a31328/bundles/preprod.bloxd.io/chunks/js/319.js#L171) · [Before (L72-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9170af8297a15ba3768ff64d56f5dc07dfc12b2b/bundles/preprod.bloxd.io/chunks/js/319.js#L72-L372)

```diff
-   41788: (DD, JD, FD) => {
-     FD.d(JD, {
-       e: () => uD,
-       h: () => dD
-     });
-     var kD = FD(41799),
-       sD = FD(424),
-       UD = FD(2673),
-       xD = FD(41790);
- 
-     function dD(DD) {
-       if ("MJ" in DD) return cD.createAnimationScript(DD);
-       return new zD(DD).createAnimationScript()
-     }
- 
-     function uD(DD, JD, FD, sD) {
- ... (285 more removed lines; see GitHub link above)
+   44237: (II, JI, iI) => {
```
