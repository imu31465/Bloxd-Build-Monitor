# Changed — Bundle Modifications Report (Part 025 / 073)

- **Updated at**: `2026-12-02T00:57 JST`
- **Part**: `25 / 73` (**320** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 024](part-024.md) · [Part 026 →](part-026.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/91.js` (2goem.1258214c → 1zrnn8.1a81ae0c · continued)

- **File**: `bundles/bloxd.io/chunks/js/91.js` (67 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619)

#### 20. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L1918-L1990` → after: `L2622-L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R2622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L2622-L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L2622-L2633) · [Before (L1918-L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L1918-L1990)

```diff
-         } finally {
-           Ox.indicesWithThinObjects.delete(Hx), rx.attachedThinObjectIds.length = 0, this.updateAttachmentReach(Ox)
-         }
-       }
-       disposeAllThinObjects(xx, Hx) {
-         const Ox = this.getObjectData(xx),
-           rx = this.qKx(xx, Hx);
-         try {
-           this.disposeAllThinObjectsInternal(rx)
-         } finally {
-           Ox.indicesWithThinObjects.delete(Hx), rx.attachedThinObjectIds.length = 0, this.updateAttachmentReach(Ox)
-         }
-       }
-       attachTransformNode(xx, Hx, Ox) {
-         const rx = this.getObjectData(Hx),
-           Kx = this.getObjectNode(rx, Ox);
- ... (57 more removed lines; see GitHub link above)
+         },
+         "Moonstone Orb": {
+           displayName: {
+             translationKey: "item:moonstoneOrb"
+           },
+           type: "Item",
+           textureInfo: "moonstone_orb",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:moonstoneOrbDescription"
```

#### 21. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L1992-L1998` → after: `L2635-L3063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L2635-L3063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L2635-L3063) · [Before (L1992-L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L1992-L1998)

```diff
-           const Jx = this.types[hx.type].typeNodes;
-           for (let Ox = 0; Ox < Jx.length; Ox++) {
-             const cx = hx.nodes[Ox];
-             if (cx.GKx && null !== cx.thinInstanceId) {
-               const hx = Jx[Ox];
-               this.pickInstance(Kx, hx.thinMeshIndex, cx.thinInstanceId, cx, xx, Hx, rx)
-             }
+         },
+         Fireball: {
+           displayName: {
+             translationKey: "item:fireball"
+           },
+           type: "Item",
+           textureInfo: "fireball",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:fireballDescription"
+           },
+           secondaryDamage: 13
+         },
+         "Bouncy Bomb": {
+ ... (413 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L2000-L2607` → after: `L3065-L3077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R3065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L3065-L3077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L3065-L3077) · [Before (L2000-L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L2000-L2607)

```diff
-         }
-         if (-1 === rx.thinMeshIndex || -1 === rx.thinInstanceId) return null;
-         const Kx = this.thinMeshes[rx.thinMeshIndex],
-           hx = this.getEntityId(rx.KV);
-         return {
-           result: {
-             distance: Math.sqrt(rx.sqrDistance),
-             pickedPoint: rx.position,
-             pickedMesh: Kx.getMesh(rx.thinInstanceId)
-           },
-           eId: hx
-         }
-       }
-       defineType(xx, Hx, Ox, rx, Kx, hx, cx, Jx) {
-         if (!xx) throw new Error(`Falsy type name: ${xx}`);
-         if (this.hasType(xx)) throw new Error(`Type ${xx} already defined`);
- ... (592 more removed lines; see GitHub link above)
+         }),
+         "Chunk Map": {
+           displayName: "Chunk Map",
+           type: "Item",
+           textureInfo: "chunk_map",
+           weight: 1,
+           heldItemScale: 1.25,
+           stackable: !0,
+           description: "Drop into any locked chunk to instantly unlock it."
+         },
+         Bread: {
+           displayName: {
+             translationKey: "item:bread"
```

#### 23. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L2609-L3856` → after: `L3079-L3092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R3079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L3079-L3092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L3079-L3092) · [Before (L2609-L3856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L2609-L3856)

```diff
-           Ftx: this.Ptx.Ftx
-         }), this.Yj && this.Yj.attach(this)
-       }
-       Qj() {
-         return this.ODx
-       }
-       Xtx(xx, Hx) {
-         this.engine = this.Yj?.Rrx || this.Ptx.PKx(xx, Hx), this.Yj || (xx.addEventListener("webglcontextlost", (Hx => {
-           Hx.preventDefault();
-           const Ox = function(xx, Hx, Ox) {
-             const rx = {
-                 timestamp: (new Date).toISOString(),
-                 userAgent: navigator.userAgent,
-                 XDx: Ox,
-                 ci: `${Hx.width}x${Hx.height}`,
-                 devicePixelRatio: window.devicePixelRatio,
- ... (1232 more removed lines; see GitHub link above)
+           type: "Chargeable",
+           textureInfo: "bread",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           eatable: !0,
+           chargeSound: "eat1",
+           eatHealAmt: 24,
+           description: {
+             translationKey: "item:foodDescription"
+           },
+           chargeStages: 1,
+           chargeTime: 950,
+           rootMetaDesc: "Bread|meta|charging1"
```

#### 24. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L3858-L4944` → after: `L3094-L3112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R3094) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L3094-L3112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L3094-L3112) · [Before (L3858-L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L3858-L4944)

```diff
-         children: "+"
-       })
-     }
- 
-     function Tx(xx, Hx) {
-       return xx / Hx + "px"
-     }
- 
-     function ax(xx, Hx, Ox, rx) {
-       return {
-         ...Wx(xx, Hx, Ox),
-         width: Tx(xx.w, Ox),
-         height: Tx(xx.h, Ox),
-         background: rx
-       }
-     }
- ... (1071 more removed lines; see GitHub link above)
+         "Bowl of Rice": {
+           displayName: {
+             translationKey: "item:bowlOfRice"
+           },
+           type: "Chargeable",
+           textureInfo: "bowl_of_rice",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           eatable: !0,
+           afterEatenItem: "Bowl",
+           chargeSound: "eat1",
+           eatHealAmt: 26,
+           description: {
+             translationKey: "item:foodDescription"
+           },
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L4946-L4948` → after: `L3114-L3131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R3114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L3114-L3131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L3114-L3131) · [Before (L4946-L4948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L4946-L4948)

```diff
-         "Ice Bridge": {
-           block: "Melting Ice",
-           makeGetPositions: ux
+         Apple: {
+           displayName: {
+             translationKey: "item:apple"
+           },
+           type: "Chargeable",
+           textureInfo: "apple",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           eatable: !0,
+           chargeSound: "eat1",
+           eatHealAmt: 12,
+           description: {
+             translationKey: "item:foodDescription"
+           },
+           chargeStages: 1,
+ ... (2 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L4950-L4952` → after: `L3133-L3149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R3133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L3133-L3149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L3133-L3149) · [Before (L4950-L4952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L4950-L4952)

```diff
-         "Maple Planks Bridge": {
-           block: "Maple Wood Planks",
-           makeGetPositions: ux
+         Plum: {
+           displayName: {
+             translationKey: "item:plum"
+           },
+           type: "Chargeable",
+           textureInfo: "plum",
+           weight: 1,
+           heldItemScale: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           stackable: !0,
+           description: {
+             translationKey: "item:plumDescription"
+           },
+           chargeStages: 1,
+           chargeTime: 750,
+ ... (1 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L4954-L4956` → after: `L3151-L3163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R3151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L3151-L3163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L3151-L3163) · [Before (L4954-L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L4954-L4956)

```diff
-         "Messy Stone Bridge": {
-           block: "Messy Stone",
-           makeGetPositions: ux
+         Coconut: {
+           displayName: {
+             translationKey: "item:coconut"
+           },
+           type: "Item",
+           textureInfo: "coconut",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:coconutDescription"
+           },
+           secondaryDamage: 5
```

#### 28. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L4958-L40384` → after: `L3165-L5414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R3165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L3165-L5414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L3165-L5414) · [Before (L4958-L40384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L4958-L40384)

```diff
-         ...tx.Jc.reduce(((xx, Hx) => (xx[`${Hx} Popup Tower`] = {
-           block: `${Hx} Wool`,
-           makeGetPositions: dx
-         }, xx)), {})
-       },
-       bx = Object.fromEntries(Object.entries(Gx).map((xx => {
-         let [Hx, {
-           block: Ox,
-           makeGetPositions: rx
-         }] = xx;
-         return [Hx, {
-           block: Ox,
-           getPositions: rx(Ox)
-         }]
-       }))),
-       Mx = ["Updraft", "Snowdash", ...Object.keys(bx)];
- ... (35411 more removed lines; see GitHub link above)
+         "Cracked Coconut": {
+           displayName: {
+             translationKey: "item:crackedCoconut"
+           },
+           type: "Chargeable",
+           textureInfo: "cracked_coconut",
+           weight: 1,
+           heldItemScale: 1,
+           eatable: !0,
+           chargeSound: "eat1",
+           stackable: !0,
+           description: {
+             translationKey: "item:crackedCoconutDescription"
+           },
+           chargeStages: 1,
+           chargeTime: 750,
+ ... (2234 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40387-L40402` → after: `L5417-L5470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R5417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L5417-L5470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L5417-L5470) · [Before (L40387-L40402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40387-L40402)

```diff
-         [rx.i.SPEED]: {
-           fluidSpeedMultiplier: 60,
-           airSpeedMultiplier: 56,
-           movementForceMultiplier: .07,
-           steering: {
-             turnRate: 1.6,
-             corneringSpeedDamping: .2,
-             gripStrength: 4.5,
-             gripInFluid: !0
-           },
-           horizontalBounciness: .2,
-           fluidDragVertical: 1,
-           fluidSkip: {
-             minSpeed: 11,
-             launchSpeedFraction: .4,
-             launchApproachRate: 25
+         "Ice Bridge": {
+           displayName: {
+             translationKey: "item:iceBridge"
+           },
+           type: "Item",
+           textureInfo: "ice_bridge",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:iceBridgeDescription"
+           },
+           bridgeLength: ke
+         },
+         "Maple Planks Bridge": {
+           displayName: {
+ ... (38 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40404-L40500` → after: `L5472-L7401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R5472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L5472-L7401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L5472-L7401) · [Before (L40404-L40500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40404-L40500)

```diff
-         }
-       },
-       tx = {
-         turnRate: 3,
-         corneringSpeedDamping: .25,
-         gripStrength: 10,
-         gripInFluid: !1
-       },
-       Sx = {
-         Rc: 2.5,
-         fluidDrag: 1,
-         fluidDragHorizontal: 1,
-         fluidDragVertical: 0,
-         gravityMultiplier: 3,
-         width: .25,
-         height: 1.1,
- ... (81 more removed lines; see GitHub link above)
+         }),
+         ...(0, Qe.F)((ee => `INTERNAL_MESH_${ee} Balloon`), {
+           textureInfo: ee => `${(0,Be.He)(ee)}_balloon`,
+           heldItemGlb: ee => `${ee} Balloon`,
+           type: "Item",
+           weight: 1,
+           heldItemScale: 4,
+           stackable: !1
+         }),
+         ...(0, Qe.F)((ee => `${ee} Popup Tower`), {
+           displayName: ee => ({
+             translationKey: `item:${(0,Be.De)(ee)}PopupTower`
+           }),
+           textureInfo: ee => `${(0,Be.He)(ee)}_popup_tower`,
+           type: "Item",
+           weight: 1,
+ ... (1914 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40502-L40507` → after: `L7403-L7415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R7403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L7403-L7415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L7403-L7415) · [Before (L40502-L40507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40502-L40507)

```diff
-         minVerticalSpeedToBounce: 2,
-         verticalImpactCameraShake: {
-           minSpeed: 4,
-           intensityPerSpeed: .0125,
-           maxIntensity: .25,
-           durationMs: 250
+         "Blinding Pebble": {
+           displayName: {
+             translationKey: "item:blindingPebble"
+           },
+           type: "Item",
+           textureInfo: "blinding_pebble",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:blindingPebbleDescription"
+           },
+           secondaryDamage: 15
```

#### 32. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40509-L40578` → after: `L7417-L7563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R7417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L7417-L7563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L7417-L7563) · [Before (L40509-L40578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40509-L40578)

```diff
-         speedMultiplierByBlock: Object.fromEntries(["Dirt", "Messy Dirt", "Rocky Dirt", "Grass Block", "Pine Grass Block", "Jungle Grass Block", "Overgrown Grass Block", "Overgrown Pine Grass Block", "Overgrown Jungle Grass Block", "Dry Grass Block", "Overgrown Dry Grass Block",  … [truncated]
-       },
-       [rx.m.GOLD_MINING_DRILL]: ix("Gold Mining Drill", 5),
-       [rx.m.IRON_MINING_DRILL]: ix("Iron Mining Drill", 4),
-       [rx.m.DIAMOND_MINING_DRILL]: ix("Diamond Mining Drill", 6),
-       [rx.m.MOONSTONE_MINING_DRILL]: ix("Moonstone Mining Drill", 7),
-       [rx.m.ARMORED_CAR]: {
-         Rc: 4.5,
-         gravityMultiplier: 4,
-         jumpMultiplier: 2.5,
-         speedMultiplier: 9,
-         fluidSpeedMultiplier: .4 / 9,
-         riderOffset: [0, .25, -.2],
-         effect: {
-           name: "Driving",
-           icon: "Armored Car"
- ... (54 more removed lines; see GitHub link above)
+         "Sheep's Milk": {
+           displayName: {
+             translationKey: "item:sheepsMilk"
+           },
+           type: "Chargeable",
+           textureInfo: "sheeps_milk",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:sheepsMilkDescription"
+           },
+           chargeStages: 1,
+           eatable: !0,
+           chargeSound: "drink",
+           chargeTime: 500,
+ ... (131 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40580-L40581` → after: `L7565-L7577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R7565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L7565-L7577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L7565-L7577) · [Before (L40580-L40581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40580-L40581)

```diff
-         [rx.p.GOLD]: {
-           airborneMovement: Ix(21)
+         Poop: {
+           displayName: {
+             translationKey: "item:poop"
+           },
+           type: "Item",
+           textureInfo: "poop",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:poopDescription"
+           },
+           secondaryDamage: 1
```

#### 34. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40583-L40662` → after: `L7579-L8512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R7579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L7579-L8512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L7579-L8512) · [Before (L40583-L40662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40583-L40662)

```diff
-         [rx.p.DIAMOND]: {
-           airborneMovement: Ix(25)
-         }
-       },
-       Ax = {
-         gravityMultiplier: 0,
-         upwardImpulseOnUse: 20,
-         ...Tx("Red"),
-         airborneMode: {
-           activeMovementType: rx.q.FLOATING,
-           durationMs: 16e3,
-           exitsVehicleOnEnd: !0
-         },
-         airborneMovement: {
-           model: "heading"
-         },
- ... (64 more removed lines; see GitHub link above)
+         Fertiliser: {
+           displayName: {
+             translationKey: "item:fertiliser"
+           },
+           type: "Item",
+           textureInfo: "fertiliser",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: "item:fertiliserDescription"
+           }
+         },
+         Medkit: {
+           displayName: {
+             translationKey: "item:medkit"
+ ... (918 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40664-L40677` → after: `L8514-L8599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R8514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L8514-L8599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L8514-L8599) · [Before (L40664-L40677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40664-L40677)

```diff
-         }
-         this.tierSettings = {
-           ...Ox
-         };
-         const rx = {},
-           hx = {};
-         for (const Kx in this.baseSettings) {
-           const xx = this.baseSettings[Kx];
-           if ("number" !== typeof xx) continue;
-           let Hx = xx,
-             Ox = xx;
-           for (const rx in this.tierSettings) {
-             const xx = this.tierSettings[rx][Kx];
-             "number" === typeof xx && (xx > Ox && (Ox = xx), xx < Hx && (Hx = xx))
+         },
+         "Common Lottery Ticket": {
+           displayName: [{
+             str: "Common Lottery Ticket",
+             style: {
+               color: "#4d4d4d"
+             }
+           }],
+           description: "Take it to the Lottery stall in the spawn hub to redeem it for a reward.",
+           type: "Item",
+           textureInfo: "book",
+           heldItemGlb: "Book",
+           weight: 0,
+           heldItemScale: 1,
+           stackable: !0
+         },
+ ... (70 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40679-L40697` → after: `L8601-L8611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R8601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L8601-L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L8601-L8611) · [Before (L40679-L40697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40679-L40697)

```diff
-           rx[Kx] = Hx, hx[Kx] = Ox
-         }
-         this.minSettings = {
-           ...rx
-         }, this.maxSettings = {
-           ...hx
-         };
-         const cx = this.buildTierLookups((xx => xx.speedMultiplierByBlock), Yx),
-           Jx = this.buildTierLookups((xx => xx.canAutoStepByBlock), Fx);
-         this.baseBlockLookups = {
-           speedMultiplier: cx.base,
-           canAutoStep: Jx.base
-         };
-         const tx = {};
-         for (const Kx in this.tierSettings) {
-           const xx = Number(Kx);
- ... (3 more removed lines; see GitHub link above)
+         }),
+         ...(0, Fe.j)("Gold Clock", "clock_gold", {
+           displayName: {
+             translationKey: "item:goldClock"
+           },
+           type: "Item",
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !1,
+           description: {
+             translationKey: "item:clockDescription"
```

#### 37. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40700-L40750` → after: `L8779-L8815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R8779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L8779-L8815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L8779-L8815) · [Before (L40700-L40750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40700-L40750)

```diff
-         this.tierBlockLookups = tx
-       }
-       getAllSettingsForTier(xx) {
-         return null === xx ? this.baseSettings : this.tierSettings[xx]
-       }
-       getBlockLookupsForTier(xx) {
-         return null === xx ? this.baseBlockLookups : this.tierBlockLookups[xx]
-       }
-       getMinSetting(xx) {
-         return this.minSettings[xx]
-       }
-       getMaxSetting(xx) {
-         return this.maxSettings[xx]
-       }
-       buildTierLookups(xx, Hx) {
-         const Ox = xx(this.baseSettings),
- ... (35 more removed lines; see GitHub link above)
+       };
+     for (const ae of ge.p)
+       for (const ee of ae.materials)
+         for (const Me of ae.kinds) {
+           var me, Oe, Re, ue;
+           const Pe = null === (me = ae.inheritsFrom) || void 0 === me ? void 0 : me.call(ae, Me),
+             fe = (0, ge.m)(ee, Me);
+           if (de[fe]) throw new Error(`Item family "${ae.name}" would overwrite the existing item "${fe}"`);
+           const Ee = {
+               displayName: null !== (Oe = null === (Re = ae.displayName) || void 0 === Re ? void 0 : Re.call(ae, fe)) && void 0 !== Oe ? Oe : fe
+             },
+             Ne = null === (ue = ae.description) || void 0 === ue ? void 0 : ue.call(ae, ee, Me);
+           if (void 0 !== Ne && (Ee.description = Ne), !Pe) {
+             if (!ae.metadata) throw new Error(`Item family "${ae.name}" declares neither inheritsFrom nor metadata`);
+             const ee = (0, Be.He)(fe);
+             de[fe] = {
+ ... (21 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40752-L40812` → after: `L8817-L9333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R8817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L8817-L9333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L8817-L9333) · [Before (L40752-L40812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40752-L40812)

```diff
-         if (Ox) return !1
-       }
-       return Ox
-     }
-     const dx = {
-       [rx.s.DEFAULT]: new Wx(Kx.i, {}),
-       [rx.s.BOAT]: new Wx(cx, Jx),
-       [rx.s.GLIDER]: new Wx(jx, Nx),
-       [rx.s.BALLOON]: new Wx(Ax, fx),
-       [rx.s.SLEEPING]: new Wx({
-         canRun: !1,
-         jumpMultiplier: 0,
-         speedMultiplier: 0,
-         pose: "sleeping",
-         effect: {
-           name: "Sleeping",
- ... (45 more removed lines; see GitHub link above)
+     de["Cracked Rubellite Pickaxe"] = {
+       ...de["Rubellite Pickaxe"],
+       displayName: "Cracked Rubellite Pickaxe",
+       description: "Ruby calls it cracked, not beaten. A sturdy pickaxe ready for the stubborn stone in her mine.",
+       multiplier: 4.75,
+       level: 3,
+       damage: 24
+     };
+     for (const [ae, oe] of [
+         ["Goldheart Engine", "goldheartEngine"],
+         ["Deepbite Drill Tip", "deepbiteDrillTip"],
+         ["Empty Fuel Cell", "emptyFuelCell"],
+         ["Blackfire Fuel Cell", "blackfireFuelCell"]
+       ]) de[ae] = {
+       displayName: {
+         translationKey: `item:${oe}`
+ ... (501 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40820` → after: `L9337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9337) · [Before (L40820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40820)

```diff
-       return dx[xx].getAllSettingsForTier(Hx)
+       return [...ee, ...(0, ge.l)(ge.p, Me)].map((ee => ve[ee].id))
```

#### 40. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40823-L40827` → after: `L9340-L9341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9340-L9341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9340-L9341) · [Before (L40823-L40827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40823-L40827)

```diff
-     function* Mx() {
-       for (const xx in dx) {
-         const Hx = Number(xx);
-         yield Hx
-       }
+     function Se(ee) {
+       return ee.split(" ")[0]
```

#### 41. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40829-L40832` → after: `L9343-L9350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9343-L9350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9343-L9350) · [Before (L40829-L40832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40829-L40832)

```diff
- 
-     function Qx(xx, Hx, Ox) {
-       const rx = Hx ? xx.fluidSpeedMultiplier : Ox ? xx.landSpeedMultiplier : xx.airSpeedMultiplier;
-       return xx.speedMultiplier * rx
+     const re = .0018;
+     let Ie = Object.values(Ne.h).reduce(((ee, Me) => Math.max(ee, Me.id)), 0) + 1;
+     for (const ae in de) de[ae].id = Ie, de[ae].name = ae, de[Ie] = de[ae], (0, fe.j)(de, de[ae]), ++Ie;
+     const De = {};
+     for (const ae in de) {
+       var be;
+       const ee = de[ae];
+       De[ae] = null !== (be = De[ee.id]) && void 0 !== be ? be : new Ee.i(ee)
```

#### 42. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40834-L40836` → after: `L9352-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9352-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9352-L9357) · [Before (L40834-L40836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40834-L40836)

```diff
- 
-     function mx(xx, Hx, Ox) {
-       return null !== xx.fixedHeading ? xx.fixedHeading : xx.steering ? Hx : Ox
+     const ve = {},
+       ne = [Ne.h, De].flatMap(Object.entries);
+     for (const [ae, oe] of ne) ve[ae] = oe, ve[oe.id] = oe;
+     for (const ae of Ue.d) {
+       const ee = ae;
+       if (!ve[ee]) throw new Error(`Missing "${ee}" item for vehicle type "${ae}"`)
```

#### 43. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40839` → after: `L9370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9370) · [Before (L40839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40839)

```diff
-   40031: (xx, Hx, Ox) => {
+   39502: (ee, Me, Pe) => {
```

#### 44. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40841` → after: `L9372-L9379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9372-L9379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9372-L9379) · [Before (L40841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40841)

```diff
-       c: () => cx
+       b: () => ie,
+       d: () => Oe,
+       f: () => Qe,
+       j: () => Ke,
+       n: () => ke,
+       r: () => Fe,
+       v: () => Re,
+       x: () => de
```

#### 45. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40843-L40874` → after: `L9381-L9394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9381-L9394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9381-L9394) · [Before (L40843-L40874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40843-L40874)

```diff
-     var rx = Ox(10785),
-       Kx = Ox(409);
-     const hx = {
-         Vines: {
-           upForceScalar: 1.05
-         },
-         "Maple Ladder": {
-           upForceScalar: 1.05
-         },
-         "Pine Ladder": {
-           upForceScalar: 1.05
-         },
-         "Plum Ladder": {
-           upForceScalar: 1.05
-         },
-         "Cedar Ladder": {
- ... (16 more removed lines; see GitHub link above)
+     var Be = Pe(349),
+       fe = Pe(663),
+       Ee = Pe(10724),
+       Ne = Pe(36146);
+ 
+     function Qe(ee, Me) {
+       console.assert("meta|charging1" === Me.rootMetaDesc.split("|").slice(1).join("|"), "charging root item .rootMetaDesc must be |meta|charging1");
+       const Pe = {
+         ...Me
+       };
+       return delete Pe.rootMetaDesc, {
+         [ee]: {
+           ...Me,
+           textureInfo: Me.textureName
```

#### 46. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40876-L40877` → after: `L9396-L9398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9396-L9398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9396-L9398) · [Before (L40876-L40877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40876-L40877)

```diff
-         "Spectral Ladder": {
-           upForceScalar: 1.05
+         [`${ee}|meta|charging2`]: {
+           ...Pe,
+           textureInfo: `${Me.textureName}_charging_2`
```

#### 47. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40879-L40880` → after: `L9400-L9402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9400-L9402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9400-L9402) · [Before (L40879-L40880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40879-L40880)

```diff
-         "Mango Ladder": {
-           upForceScalar: 1.05
+         [`${ee}|meta|charging3`]: {
+           ...Pe,
+           textureInfo: `${Me.textureName}_charging_3`
```

#### 48. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40882-L40883` → after: `L9404-L9420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9404-L9420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9404-L9420) · [Before (L40882-L40883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40882-L40883)

```diff
-         "Iron Ladder": {
-           upForceScalar: 1.4
+         [`${ee}|meta|charging4`]: {
+           ...Pe,
+           textureInfo: `${Me.textureName}_charging_4`
+         }
+       }
+     }
+ 
+     function Fe(ee, Me) {
+       console.assert("meta|dir1" === Me.rootMetaDesc.split("|").slice(1).join("|"), "charging root item .rootMetaDesc must be |meta|dir1");
+       const Pe = {
+         ...Me
+       };
+       return delete Pe.rootMetaDesc, {
+         [ee]: {
+           ...Me,
+           heldItemGlb: ee,
+ ... (1 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40885-L40886` → after: `L9422-L9425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9422-L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9422-L9425) · [Before (L40885-L40886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40885-L40886)

```diff
-         "Maple Trapdoor": {
-           upForceScalar: .95
+         [`${ee}|meta|dir2`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_2`
```

#### 50. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40888-L40889` → after: `L9427-L9430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9427-L9430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9427-L9430) · [Before (L40888-L40889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40888-L40889)

```diff
-         "Pine Trapdoor": {
-           upForceScalar: .95
+         [`${ee}|meta|dir3`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_3`
```

#### 51. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40891-L40892` → after: `L9432-L9435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9432-L9435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9432-L9435) · [Before (L40891-L40892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40891-L40892)

```diff
-         "Plum Trapdoor": {
-           upForceScalar: .95
+         [`${ee}|meta|dir4`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_4`
```

#### 52. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40894-L40895` → after: `L9437-L9440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9437-L9440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9437-L9440) · [Before (L40894-L40895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40894-L40895)

```diff
-         "Cedar Trapdoor": {
-           upForceScalar: .95
+         [`${ee}|meta|dir5`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_5`
```

#### 53. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40897-L40898` → after: `L9442-L9445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9442-L9445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9442-L9445) · [Before (L40897-L40898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40897-L40898)

```diff
-         "Aspen Trapdoor": {
-           upForceScalar: .95
+         [`${ee}|meta|dir6`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_6`
```

#### 54. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40900-L40901` → after: `L9447-L9450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9447-L9450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9447-L9450) · [Before (L40900-L40901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40900-L40901)

```diff
-         "Jungle Trapdoor": {
-           upForceScalar: .95
+         [`${ee}|meta|dir7`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_7`
```

#### 55. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40903-L40904` → after: `L9452-L9455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9452-L9455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9452-L9455) · [Before (L40903-L40904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40903-L40904)

```diff
-         "Palm Trapdoor": {
-           upForceScalar: .95
+         [`${ee}|meta|dir8`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_8`
```

#### 56. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40906-L40907` → after: `L9457-L9460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9457-L9460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9457-L9460) · [Before (L40906-L40907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40906-L40907)

```diff
-         "Pear Trapdoor": {
-           upForceScalar: .95
+         [`${ee}|meta|dir9`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_9`
```

#### 57. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40909-L40910` → after: `L9462-L9465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9462-L9465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9462-L9465) · [Before (L40909-L40910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40909-L40910)

```diff
-         "Cherry Trapdoor": {
-           upForceScalar: .95
+         [`${ee}|meta|dir10`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_10`
```

#### 58. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40912-L40913` → after: `L9467-L9470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9467-L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9467-L9470) · [Before (L40912-L40913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40912-L40913)

```diff
-         "Spectral Trapdoor": {
-           upForceScalar: .95
+         [`${ee}|meta|dir11`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_11`
```

#### 59. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L40915-L41100` → after: `L9472-L9475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9472-L9475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9472-L9475) · [Before (L40915-L41100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L40915-L41100)

```diff
-         "Mango Trapdoor": {
-           upForceScalar: .95
-         }
-       },
-       cx = (0, Kx._)(rx.p, (xx => {
-         var Hx, Ox, Kx, cx, Jx;
-         const tx = (0, rx.f)(xx);
-         return null !== (Hx = null !== (Ox = null === (Kx = hx[tx]) || void 0 === Kx ? void 0 : Kx.upForceScalar) && void 0 !== Ox ? Ox : null === (cx = rx.p[xx]) || void 0 === cx || null === (Jx = cx.climbableInside) || void 0 === Jx ? void 0 : Jx.upForceScalar) && void 0 !== Hx … [truncated]
-       }), Float64Array)
-   },
-   40130: (xx, Hx, Ox) => {
-     function rx(xx, Hx, Ox, rx) {
-       return xx || Hx && (Ox > 0 || rx)
-     }
-     Ox.d(Hx, {
-       e: () => Kx,
- ... (170 more removed lines; see GitHub link above)
+         [`${ee}|meta|dir12`]: {
+           ...Pe,
+           displayName: ee,
+           textureInfo: `${Me.textureName}_dir_12`
```

#### 60. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L41157-L41165` → after: `L9479-L9480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9479-L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9479-L9480) · [Before (L41157-L41165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L41157-L41165)

```diff
-   },
-   40735: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       e: () => tx,
-       g: () => Dx
-     });
-     const rx = .001,
-       Kx = .001,
-       hx = [0, 0, 0, 1, 1, 1];
+     const ge = "midday",
+       Ue = ["midnight", "late_night", "sunrise", "early_day", ge, "late_day", "sunset", "early_night"].filter((ee => ee !== ge));
```

#### 61. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L41168-L41178` → after: `L9483-L9487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9483-L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9483-L9487) · [Before (L41168-L41178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L41168-L41178)

```diff
-       const rx = Math.floor(Hx.base[0] + Kx),
-         cx = Math.floor(Hx.max[0] - Kx),
-         Jx = Math.floor(Hx.base[2] + Kx),
-         tx = Math.floor(Hx.max[2] - Kx);
-       let Sx = -1 / 0;
-       for (let Dx = rx; Dx <= cx; Dx++)
-         for (let rx = Jx; rx <= tx; rx++) {
-           const cx = xx(Dx, Ox, rx);
-           if (!cx) continue;
-           const Jx = Array.isArray(cx) ? cx : hx;
-           for (let xx = 0; xx < Jx.length; xx += 6) Hx.base[0] < Dx + Jx[xx + 3] - Kx && Hx.max[0] > Dx + Jx[xx] + Kx && Hx.base[1] < Ox + Jx[xx + 4] - Kx && Hx.max[1] > Ox + Jx[xx + 1] + Kx && Hx.base[2] < rx + Jx[xx + 5] - Kx && Hx.max[2] > rx + Jx[xx + 2] + Kx && Ox + Jx[xx +  … [truncated]
+       const Be = {
+         [ee]: {
+           ...Pe,
+           heldItemGlb: `${Me}_${ge}`,
+           textureInfo: `${Me}_${ge}`
```

#### 62. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L41183-L41195` → after: `L9498-L9502`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9498-L9502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9498-L9502) · [Before (L41183-L41195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L41183-L41195)

```diff
-     function Jx(xx, Hx, Ox) {
-       const rx = Math.floor(Hx.base[0] + Kx),
-         hx = Math.floor(Hx.max[0] - Kx),
-         cx = Math.floor(Hx.base[2] + Kx),
-         Jx = Math.floor(Hx.max[2] - Kx);
-       for (let Kx = rx; Kx <= hx; Kx++)
-         for (let Hx = cx; Hx <= Jx; Hx++)
-           if (xx(Kx, Ox, Hx)) return !0;
-       return !1
-     }
- 
-     function tx(xx) {
-       return xx.sC && xx.Rc > 0 && xx.depenetrate && null === xx.nC
+     function ke(ee, Me) {
+       const Pe = {},
+         Be = (0, Ee.F)(ee, Me);
+       for (const fe in Be) Object.assign(Pe, Qe(fe, Be[fe]));
+       return Pe
```

#### 63. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L41203-L41252` → after: `L9506-L9538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9506-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9506-L9538) · [Before (L41203-L41252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L41203-L41252)

```diff
-       const hx = Ox.base[1],
-         tx = Math.floor(hx),
-         Dx = cx(xx, Ox, tx),
-         ox = Dx - hx;
-       if (!(ox >= rx)) return 0;
-       if (Jx(Hx, Ox, tx)) return 0;
-       const ix = Sx;
-       for (let rx = 0; rx < 3; rx++) ix.base[rx] = Ox.base[rx], ix.max[rx] = Ox.max[rx];
-       ix.base[1] += ox, ix.max[1] += ox;
-       const Xx = Math.floor(ix.max[1] - Kx);
-       for (let rx = Math.floor(Dx); rx <= Xx; rx++)
-         if (Jx(Hx, ix, rx) || cx(xx, ix, rx) !== -1 / 0) return 0;
-       return ox
-     }
-   },
-   39986: (xx, Hx, Ox) => {
- ... (34 more removed lines; see GitHub link above)
+       console.assert(4 === Pe.length, "Must have 4 textures for bowl fill metadatas");
+       const Be = {
+         ...Me
+       };
+       delete Be.rootMetaDesc, delete Be.textureInfo, delete Be.afterEatenItem;
+       const fe = `Partially Full ${ee}`,
+         Ee = `Half Full ${ee}`,
+         Ne = `Nearly Full ${ee}`,
+         Qe = ee;
+       return {
+         [fe]: {
+           ...Me,
+           textureInfo: Pe[0],
+           afterEatenItem: "Bowl",
+           rootMetaDesc: `${fe}|meta|charging1`
+         },
+ ... (17 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L41767-L41772` → after: `L9543-L9563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9543-L9563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9543-L9563) · [Before (L41767-L41772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L41767-L41772)

```diff
-     function hx(xx) {
-       if (!Ox.o(rx, xx)) {
-         var Hx = new Error("Cannot find module '" + xx + "'");
-         throw Hx.code = "MODULE_NOT_FOUND", Hx
-       }
-       return rx[xx]
+     function de() {
+       return Object.fromEntries(fe.w.map((ee => {
+         const Me = (0, Be.De)(ee),
+           Pe = (0, Be.He)(ee);
+         return [(0, Be.Zb)(ee), {
+           displayName: {
+             translationKey: `item:${Me}SpawnOrb`
+           },
+           type: "Item",
+           textureInfo: `${Pe}_spawn_orb`,
+           weight: 1,
+           heldItemScale: 1,
+           stackable: !0,
+           description: {
+             translationKey: `item:${Me}SpawnOrbDescription`,
+             params: {
+ ... (5 more added lines; see GitHub link above)
```

#### 65. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L41805-L41836` → after: `L9566-L9571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9566-L9571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9566-L9571) · [Before (L41805-L41836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L41805-L41836)

```diff
-         opaque: 1,
-         emissive: 2,
-         vegetation: 4,
-         dirt: 8,
-         sand: 16,
-         rock: 32,
-         slab: 64,
-         stairs: 128,
-         flat: 256,
-         UJ: 512,
-         dropped: 1024,
-         thrown: 2048,
-         placed: 4096,
-         lifeform: 65536
-       },
-       Kx = 32768,
- ... (16 more removed lines; see GitHub link above)
+       Sheep: fe.r.Sheep,
+       "Cave Golem": ["corrupted"],
+       "Draugr Zombie": ["flower", "flower2", "mushroom", "vine", "vine2", "corrupted", "corrupted2"],
+       "Draugr Huntress": ["chainmail"],
+       "Frost Wraith": ["tattered", "frostKing", "accursed"]
+     };
```

#### 66. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L41838-L41839` → after: `L9573-L9591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9573-L9591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9573-L9591) · [Before (L41838-L41839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L41838-L41839)

```diff
-     function cx(xx, Hx) {
-       return xx + 65536 * Hx
+     function Oe() {
+       return Object.fromEntries(fe.p.flatMap((ee => {
+         const Me = (0, Be.He)(ee);
+         return fe.r[ee].map((Pe => {
+           var fe;
+           const Ee = "default" !== Pe && (null === (fe = me[ee]) || void 0 === fe ? void 0 : fe.includes(Pe)),
+             Ne = Ee ? {
+               heldItemGlb: (0, Be.Cb)(ee, "default")
+             } : {};
+           return [(0, Be.Cb)(ee, Pe), {
+             type: "Item",
+             textureInfo: `caught_${Me}_${Ee?"default":Pe}`,
+             weight: 1,
+             heldItemScale: 1,
+             stackable: !1,
+             ...Ne
+ ... (3 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/91.js` (Changed code · before: `L41843-L41847` → after: `L9595-L9612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619R9595) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-8d3b430d89322260cda29542e1a2d2727c97e72fa13c2304ea30bfe464a07619) · [After (L9595-L9612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/91.js#L9595-L9612) · [Before (L41843-L41847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/91.js#L41843-L41847)

```diff
-       return tx(xx) + 4 * tx(Hx)
-     }
- 
-     function tx(xx) {
-       return (Math.round(xx / (Math.PI / 2)) % 4 + 4) % 4
+       var Pe;
+       const Be = {
+         type: "Gun",
+         textureInfo: ee,
+         weight: 1,
+         stackable: !1,
+         keepMetaInChest: !0,
+         ...Me,
+         ...Ne.e[ee]
+       };
+       return {
+         [ee]: Be,
+         [`${ee}|RequiresAmmo`]: {
+           ...Be,
+           displayName: ee,
+           heldItemGlb: null !== (Pe = Be.heldItemGlb) && void 0 !== Pe ? Pe : ee
+ ... (2 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/92.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/92.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca)

#### 1. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/92.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/92.js#L4)

```diff
-   5844: (xx, Hx, Ox) => {
+   39514: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L8-L18` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/92.js#L7) · [Before (L8-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/92.js#L8-L18)

```diff
-       f: () => kH,
-       i: () => HO,
-       k: () => ZH,
-       o: () => yH,
-       r: () => eH,
-       s: () => VH,
-       u: () => GH,
-       y: () => DO,
-       B: () => SO,
-       E: () => wH,
-       H: () => lH
+       h: () => fe
```

#### 3. `bundles/bloxd.io/chunks/js/92.js` (Changed code · before: `L20-L505` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562caR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-89a1960c4af07210b8f29a3da82ab9c13b693920aa532642d03a4836bef562ca) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/92.js#L9-L10) · [Before (L20-L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/92.js#L20-L505)

```diff
-     var rx = Ox(2671);
-     const Kx = Function.prototype.toString,
-       hx = RegExp.prototype.exec,
-       cx = Reflect.apply,
-       Jx = Function.prototype.call,
-       tx = Function.prototype.apply,
-       Sx = Function.prototype.bind,
-       Dx = Object.defineProperty,
-       ox = Uint8Array;
-     let ix, Xx;
-     try {
-       ix = globalThis.crypto, Xx = void 0 === ix || null === ix ? void 0 : ix.getRandomValues
-     } catch {}
-     const Ix = "bloxdBindApply";
-     let jx;
-     try {
- ... (470 more removed lines; see GitHub link above)
+     const Be = ["Boat", "Obsidian Boat", "Hovercraft", "Yellow Kart", "White Kart", "Red Kart", "Purple Kart", "Pink Kart", "Orange Kart", "Magenta Kart", "Lime Kart", "Light Gray Kart", "Light Blue Kart", "Green Kart", "Gray Kart", "Cyan Kart", "Brown Kart", "Blue Kart", "Black  … [truncated]
+       fe = 50 == Pe.j ? ["canAutoStep", "speedMultiplier"] : null
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/93.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/93.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b)

#### 1. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L4-L12009` → after: `L4-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L4-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L4-L139) · [Before (L4-L12009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L4-L12009)

```diff
-   35837: (xx, Hx, Ox) => {
-     Ox.r(Hx), Ox.d(Hx, {
-       EverythingMenu: () => Mo
-     });
-     var rx = Ox(64),
-       Kx = Ox(1271),
-       hx = Ox.n(Kx),
-       cx = Ox(1360),
-       Jx = Ox(1641),
-       tx = Ox(2465),
-       Sx = Ox(1778),
-       Dx = Ox(1281),
-       ox = Ox(1484);
- 
-     function ix(xx) {
-       return !!xx.iconElement || !!xx.faIcon
- ... (11990 more removed lines; see GitHub link above)
+   39516: (ee, Me, Pe) => {
+     if (Pe.d(Me, {
+         c: () => Fe,
+         e: () => fe,
+         h: () => Ne,
+         i: () => Ee,
+         j: () => re,
+         n: () => Re
+       }), 50 == Pe.j) var Be = Pe(39525);
+     const fe = ["Wood", "Stone", "Iron", "Gold", "Diamond", "Moonstone", "Magmasteel", "Sanguine", "Astral"],
+       Ee = ["Blade", "Guard", "Handle"],
+       Ne = {
+         Wood: {
+           material: "Wood",
+           baseSword: "Wood Sword",
+           value: 1,
+ ... (120 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12011-L12146` → after: `L141-L183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L141-L183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L141-L183) · [Before (L12011-L12146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12011-L12146)

```diff
-       Kx = Object.freeze({
-         style: "classic",
-         color: 16777215,
-         opacity: 100,
-         outline: 1.2,
-         outlineColor: 0,
-         growOnClick: !0,
-         size: 100,
-         lines: !0,
-         lineLength: 6,
-         lineThickness: 2,
-         gap: 3,
-         tStyle: !1,
-         dot: !1,
-         dotSize: 2,
-         circle: !1,
- ... (120 more removed lines; see GitHub link above)
+       Ue = 1.15,
+       Ke = 1.35,
+       ke = .06,
+       ie = {
+         defence: {
+           name: "Bulwark",
+           amount: .06,
+           describe: ee => `${be(.06*ee)} less damage taken`
+         },
+         coins: {
+           name: "Midas",
+           amount: 4,
+           describe: ee => `Mobs you slay drop ${Math.round(4*ee)}+ extra coins`
+         },
+         crit: {
+           name: "Keen Edge",
+ ... (27 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12206-L12257` → after: `L187-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR187) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L187-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L187-L190) · [Before (L12206-L12257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12206-L12257)

```diff
-         recordingStarted: {
-           text: "Started recording",
-           type: "Success"
-         },
-         recordingStopped: {
-           text: "Stopped recording",
-           type: "Success"
-         },
-         recordingSaved: {
-           text: "Recording saved",
-           type: "Success"
-         },
-         clipSaved: {
-           text: "Clip saved",
-           type: "Success"
-         },
- ... (36 more removed lines; see GitHub link above)
+         eclipseField: {
+           name: "Eclipse Field",
+           description: "Right-click: slow every mob within 6 blocks for 3s",
+           cooldownMs: 25e3
```

#### 4. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12259-L12261` → after: `L192-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L192-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L192-L195) · [Before (L12259-L12261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12259-L12261)

```diff
-         saveBusy: {
-           text: "Wait for the last save to finish, then try again.",
-           type: "Error"
+         starfall: {
+           name: "Meteor Shower",
+           description: "Right-click: call five falling stars around you",
+           cooldownMs: 3e4
```

#### 5. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12263-L12265` → after: `L197-L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L197-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L197-L200) · [Before (L12263-L12265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12263-L12265)

```diff
-         saveClosed: {
-           text: "The replay closed or changed before it was saved, so save it again.",
-           type: "Error"
+         magmaWave: {
+           name: "Magma Wave",
+           description: "Right-click: lay a line of fire pools ahead of you",
+           cooldownMs: 2e4
```

#### 6. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12267-L12269` → after: `L202-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L202-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L202-L205) · [Before (L12267-L12269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12267-L12269)

```diff
-         cantOpen: {
-           text: "This replay can't be opened, so try a different file.",
-           type: "Error"
+         bloodPact: {
+           name: "Blood Pact",
+           description: "Right-click: heal 30% of your health",
+           cooldownMs: 4e4
```

#### 7. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12271-L12273` → after: `L207-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L207-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L207-L210) · [Before (L12271-L12273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12271-L12273)

```diff
-         replayTooOld: {
-           text: "This replay was made with an older version of Bloxd and can't be opened.",
-           type: "Error"
+         moonDash: {
+           name: "Moon Dash",
+           description: "Right-click: dash forward, striking mobs you pass",
+           cooldownMs: 12e3
```

#### 8. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12275-L12277` → after: `L212-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L212-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L212-L215) · [Before (L12275-L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12275-L12277)

```diff
-         replayNotKept: {
-           text: "Bloxd updated as your replay opened, so open it again.",
-           type: "Error"
+         warcry: {
+           name: "Warcry",
+           description: "Right-click: deal 30% more damage for 8s",
+           cooldownMs: 35e3
```

#### 9. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12279-L12282` → after: `L217-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L217-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L217-L220) · [Before (L12279-L12282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12279-L12282)

```diff
-         matchDownloading: {
-           text: "Loading the match's replay",
-           type: "Success",
-           timeoutMs: 12e4
+         quake: {
+           name: "Quake",
+           description: "Right-click: slam the ground, hurling mobs within 5 blocks",
+           cooldownMs: 18e3
```

#### 10. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12284-L12306` → after: `L222-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L222-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L222-L225) · [Before (L12284-L12306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12284-L12306)

```diff
-         matchNotKept: {
-           text: "This match's replay is no longer kept.",
-           type: "Error"
-         },
-         matchDownloadFailed: {
-           text: "The match's replay didn't load, so try again shortly.",
-           type: "Error"
-         },
-         cropFailed: {
-           text: "The crop didn't work, so try again.",
-           type: "Error"
-         },
-         cropBusy: {
-           text: "Wait for the crop to finish, then try again.",
-           type: "Error"
-         },
- ... (7 more removed lines; see GitHub link above)
+         gildedEdge: {
+           name: "Gilded Edge",
+           description: "Right-click: your next 5 hits deal 50% more damage",
+           cooldownMs: 25e3
```

#### 11. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12309-L12622` → after: `L228-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L228-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L228-L229) · [Before (L12309-L12622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12309-L12622)

```diff
-       Jx = new Set(Object.values(cx).filter((xx => "Error" === xx.type)).map((xx => xx.text)));
- 
-     function tx(xx) {
-       return xx instanceof Error && Jx.has(xx.message) ? xx.message : void 0
-     }
- 
-     function Sx(xx) {
-       rx.j.ao("hideBottomMessage", xx.text)
-     }
- 
-     function Dx(xx) {
-       var Hx;
-       const Ox = null !== (Hx = xx.timeoutMs) && void 0 !== Hx ? Hx : "Error" === xx.type ? Kx : hx;
-       rx.j.ao("showBottomMessage", {
-         message: xx.text,
-         timeoutLength: Ox,
- ... (298 more removed lines; see GitHub link above)
+       me = 50 == Pe.j ? Be.b : null,
+       Oe = "skyblock:forged:";
```

#### 12. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12625-L12639` → after: `L232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L232) · [Before (L12625-L12639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12625-L12639)

```diff
-       return xx ? () => !0 : Hx()
-     }
-     async function ox(xx) {
-       try {
-         const Hx = Dx(xx, Sx),
-           Ox = navigator.gpu;
-         if (void 0 === Hx || void 0 === Ox) return !1;
-         const rx = await (0, cx.j)(Ox, {
-           seed: !1,
-           compatibility: Hx
-         });
-         return "string" !== typeof rx && rx.compatibility && !(0, cx.h)(rx.adapter)
-       } catch (Hx) {
-         return console.error("WebGPU compatibility-mode adapter request failed.", Hx), !1
-       }
+       return `${ee} ${Me}`
```

#### 13. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12641-L12827` → after: `L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L234) · [Before (L12641-L12827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12641-L12827)

```diff
-   },
-   36014: (xx, Hx, Ox) => {
-     Ox.d(Hx, {
-       c: () => Kx,
-       g: () => cx
-     });
-     const rx = [{
-       threshold: 10n ** 180n,
-       suffix: "NoQig"
-     }, {
-       threshold: 10n ** 177n,
-       suffix: "OcQig"
-     }, {
-       threshold: 10n ** 174n,
-       suffix: "SpQig"
-     }, {
- ... (171 more removed lines; see GitHub link above)
+     fe.flatMap((ee => Ee.map((Me => Re(ee, Me)))));
```

#### 14. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12869` → after: `L238-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L238-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L238-L240) · [Before (L12869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12869)

```diff
-         threshold: Hx
+         blade: Me,
+         guard: Pe,
+         handle: Be
```

#### 15. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12871-L12887` → after: `L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L242) · [Before (L12871-L12887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12871-L12887)

```diff
-       return Number.isFinite(Hx)
-     }));
- 
-     function cx(xx) {
-       const Hx = Math.abs(xx),
-         Ox = xx < 0 ? "-" : "";
-       for (const {
-           threshold: rx,
-           suffix: Kx
-         }
-         of hx)
-         if (Hx >= rx) {
-           const xx = Hx / rx;
-           if (xx >= 1e3) return `${Ox}${Hx.toExponential(2).replace("e+","e")}`;
-           let hx;
-           return hx = xx >= 100 ? Math.floor(xx).toString() : xx >= 10 ? xx.toFixed(1).replace(/\.0$/, "") : xx.toFixed(2).replace(/\.?0+$/, ""), `${Ox}${hx}${Kx}`
- ... (1 more removed lines; see GitHub link above)
+       return `${Oe}${Me.toLowerCase()}-${Pe.toLowerCase()}-${Be.toLowerCase()}`
```

#### 16. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12977-L12979` → after: `L246-L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L246-L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L246-L253) · [Before (L12977-L12979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12977-L12979)

```diff
-       var Hx;
-       return null !== (Hx = hx[xx]) && void 0 !== Hx ? Hx : {
-         translationKey: ""
+       if (! function(ee) {
+           return "string" === typeof ee && ee.startsWith(Oe)
+         }(ee)) return null;
+       const Me = ee.slice(Oe.length).split("-").map((ee => fe.find((Me => Me.toLowerCase() === ee))));
+       return 3 !== Me.length || Me.includes(void 0) ? null : {
+         blade: Me[0],
+         guard: Me[1],
+         handle: Me[2]
```

#### 17. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L12982-L13037` → after: `L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L256) · [Before (L12982-L13037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L12982-L13037)

```diff
-     const Jx = {
-       "Wood Enchanting Table": [{
-         min: 1,
-         max: 2
-       }, {
-         min: 3,
-         max: 4
-       }, {
-         min: 5,
-         max: 6
-       }],
-       "Stone Enchanting Table": [{
-         min: 2,
-         max: 4
-       }, {
-         min: 5,
- ... (40 more removed lines; see GitHub link above)
+     const Se = new Map;
```

#### 18. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L13041` → after: `L260-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L260-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L260-L323) · [Before (L13041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L13041)

```diff
-       return !0 === (null === xx || void 0 === xx || null === (Hx = xx.customAttributes) || void 0 === Hx ? void 0 : Hx.cannotEnchant)
+       let Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : me;
+       const Be = "string" === typeof ee ? Ze(ee) : ee;
+       if (null === Be) return null;
+       const fe = ue(Be),
+         Fe = Pe === me ? Se.get(fe) : void 0;
+       if (void 0 !== Fe) return Fe;
+       const Oe = function(ee, Me) {
+         var Pe, Be, fe, Fe, me, Oe, Re, Ze, Se;
+         const {
+           blade: re,
+           guard: ne,
+           handle: Ae
+         } = ee, ae = Ne, oe = re === ne && ne === Ae, we = De((1 + ae[re].bladeDamage) * (oe ? 1 + ke : 1)), Je = null !== (Pe = Me.damageMultiplier) && void 0 !== Pe ? Pe : we, Xe = null !== (Be = Me.cooldownMultiplier) && void 0 !== Be ? Be : ae[Ae].handleCooldown, le = null != … [truncated]
+           const Me = {},
+             Pe = {};
+           for (const Qe of Ee) {
+ ... (48 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L13045-L13048` → after: `L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L327) · [Before (L13045-L13048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L13045-L13048)

```diff
-       const {
-         max: Ox
-       } = Jx[xx].at(-1);
-       return Hx <= Ox
+       return "Blade" === Me ? ee.blade : "Guard" === Me ? ee.guard : ee.handle
```

#### 20. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L13052-L13078` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L331) · [Before (L13052-L13078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L13052-L13078)

```diff
-       const Hx = Math.sin(xx / 80),
-         Ox = xx => {
-           if (xx <= 0) return 0;
-           if (xx > 1) return 1;
-           let Hx = 0;
-           const Ox = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let rx = 0; rx < Ox.length; rx++) {
-             Hx += (rx % 2 === 0 ? 1 : -1) * Ox[rx] * Math.pow(xx, 2 + rx) / (2 + rx)
-           }
-           return 72 * Hx
-         },
-         rx = .3 - .78 * Hx,
-         Kx = .5 - .78 * Hx,
-         hx = .6 - .7 * Hx,
-         cx = .8 - .6 * Hx;
-       let Jx = Ox(rx),
- ... (11 more removed lines; see GitHub link above)
+       return Math.round(100 * ee) / 100
```

#### 21. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L13081-L13089` → after: `L334-L335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L334-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L334-L335) · [Before (L13081-L13089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L13081-L13089)

```diff
-     function ix(xx, Hx) {
-       const {
-         min: Ox,
-         max: Kx
-       } = Jx[xx][Hx], hx = rx.b.sampleUniformIntDistribution(Ox, Kx, "includeMax");
-       return {
-         ...ox(hx),
-         level: hx
-       }
+     function be(ee) {
+       return `${Math.round(100*ee)}%`
```

#### 22. `bundles/bloxd.io/chunks/js/93.js` (Changed code · before: `L13127` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205bR339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-f3db39c2f0444b32bf243400ff6c9545d2e2dc22ac36423a8ba29c521279205b) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/93.js#L339) · [Before (L13127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/93.js#L13127)

```diff
-       return Math.ceil(xx / 16384 * 1e3)
+       return `${ee>=0?"+":""}${be(ee)}`
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/94.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/94.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030)

#### 1. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L4` → after: `L4-L902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L4-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/94.js#L4-L902) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/94.js#L4)

```diff
-   5870: (xx, Hx, Ox) => {
+   39641: (ee, Me, Pe) => {
+     var Be = {
+       "./67/67_Atlas.png": 28782,
+       "./67/67_Model.glb": 35042,
+       "./67/67_Reconstructed.glb": 35048,
+       "./67/variations/0_67_default.png": 28790,
+       "./Armour Collector/Armour Collector_Atlas.png": 28794,
+       "./Armour Collector/Armour Collector_Model.glb": 35051,
+       "./Armour Collector/Armour Collector_Reconstructed.glb": 35060,
+       "./Armour Collector/variations/0_armour collector_default.png": 28801,
+       "./Bear/BearSaddle_Atlas.png": 28808,
+       "./Bear/Bear_Atlas.png": 28816,
+       "./Bear/Bear_Model.glb": 35069,
+       "./Bear/variations/0_bear_default.png": 28818,
+       "./Bobino Musculino/Bobino Musculino_Atlas.png": 28820,
+       "./Bobino Musculino/Bobino Musculino_Model.glb": 35074,
+ ... (883 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L6` → after: `L904-L40944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L904-L40944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/94.js#L904-L40944) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/94.js#L6)

```diff
-       reportCarriedGlLossWait: () => Kx
+       default: () => Be
+     })
+   },
+   40760: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => Oe,
+       h: () => Se,
+       i: () => ie
+     });
+     var Be = Pe(40762),
+       fe = Pe.n(Be),
+       Ee = Pe(359),
+       Ne = Pe.n(Ee),
+       Qe = Pe(40775),
+       Fe = Pe(40782);
+     class ge {
+ ... (40025 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L8` → after: `L40946-L41495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R40946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L40946-L41495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/94.js#L40946-L41495) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/94.js#L8)

```diff
-     var rx = Ox(5481);
+     var Be = Pe(39405),
+       fe = Pe(10699);
+     const Ee = [],
+       Ne = [],
+       Qe = [],
+       Fe = [];
+     for (const Ue of Object.keys(fe.n))(0, Be.g)(Ue) ? Ee.push(Ue) : (0, Be.i)(Ue) && Ne.push(Ue), (0, Be.h)(Ue) && Qe.push(Ue), (Ue.includes(" Bed Head") || Ue.includes(" Strongbed Head")) && Fe.push(Ue);
+     const ge = {
+       leafBeds: Ee,
+       woolBeds: Ne,
+       strongBeds: Qe,
+       beds: [...Ee, ...Ne, ...Qe],
+       bedHeads: Fe,
+       blockRemoveActionRoots: ["Chest", "Loot Chest", "Iron Chest", "Mailbox", "Bookshelf", "Empty Bookshelf"]
+     }
+   },
+ ... (534 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/94.js` (Changed code · before: `L12-L14` → after: `L41728-L41998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030R41728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-144a34b6e2679088350e14dbbc3e2e78535888d647cfdddc09207124de64e030) · [After (L41728-L41998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/94.js#L41728-L41998) · [Before (L12-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/94.js#L12-L14)

```diff
-         (0, rx.c)(xx.message, xx.code, void 0, {}, {})
-       } catch (Hx) {
-         console.warn("Couldn't report the last page's WebGL context wait", Hx)
+         ne(ee[ue[1]] = Object, ee[ue[13]][ue[24]]("".__proto__.constructor.name))
+       } catch (Ue) {}
+       ee: for (ee[ue[4]] = ue[2]; ee[ue[4]] < ee[ue[14]][ue[12]]; ee[ue[4]]++) try {
+         for (ee[ue[1]] = ee[ue[14]][ee[ue[4]]](), ee[ue[15]] = ue[2]; ee[ue[15]] < ee[ue[13]][ue[12]]; ee[ue[15]]++)
+           if (typeof ee[ue[1]][ee[ue[13]][ee[ue[15]]]] === ue[16]) continue ee;
+         return ee[ue[1]]
+       } catch (Ue) {}
+       return ee[ue[1]] || this
+     }() || {}, ke = Ke.TextDecoder, ie = Ke.Uint8Array, de = Ke.jU, me = Ke.String || String, Oe = Ke.Array || Array, Re = function(...ee) {
+       return ne(ee[ue[12]] = ue[2], ee[ue[9]] = new Oe(128), ee[ue[0]] = me[ue[21]] || me.fromCharCode, ee[ue[18]] = []),
+         function(...Me) {
+           for (ne(Me[ue[12]] = ue[0], Me[ue[0]] = ue[17], Me[ue[18]] = ue[17], Me[ue[4]] = Me[ue[2]][ue[12]], ee[ue[18]][ue[12]] = ue[2]), Me[ue[19]] = ue[2]; Me[ue[19]] < Me[ue[4]];) ne(Me[ue[18]] = Me[ue[2]][Me[ue[19]]++], Me[ue[18]] <= 127 ? Me[ue[0]] = Me[ue[18]] : Me[ue[18]] … [truncated]
+           return ee[ue[18]].join("")
+         }
+     }()), Ze(75) + "7" in re && function(...ee) {
+       ne(ee[ue[12]] = ue[2], ee[ue[13]] = function(...Me) {
+ ... (255 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/95.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/95.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557)

#### 1. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L2)

```diff
- export const ids = [95, 111];
+ export const ids = [95];
```

#### 2. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L4-L7` → after: `L4-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L4-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L4-L40) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L4-L7)

```diff
-     5997: (xx, Hx, Ox) => {
-       Ox.d(Hx, {
-         d: () => Nx,
-         h: () => Ax
+   5785: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => YM,
+       h: () => KP,
+       i: () => sM,
+       k: () => MP,
+       n: () => pM,
+       q: () => hM,
+       r: () => yM,
+       v: () => HM,
+       y: () => aM,
+       A: () => UP,
+       E: () => gP,
+       H: () => qM,
+       K: () => VM
+     });
+ ... (21 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L9-L23` → after: `L42-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L42-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L42-L45) · [Before (L9-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L9-L23)

```diff
-       var rx = Ox(1271),
-         Kx = Ox.n(rx),
-         hx = Ox(64),
-         cx = Ox(1360),
-         Jx = Ox(6003),
-         tx = Ox(2290),
-         Sx = Ox(3633),
-         Dx = Ox(6011),
-         ox = Ox(1484);
-       const ix = new WeakMap;
-       let Xx = 0;
- 
-       function Ix(xx) {
-         let Hx = ix.get(xx);
-         return void 0 === Hx && (Hx = Xx++, ix.set(xx, Hx)), Hx
+       try {
+         me = ee[de](Fe)
+       } finally {
+         delete ee[de]
```

#### 4. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L25-L40` → after: `L47-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L47-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L47-L97) · [Before (L25-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L25-L40)

```diff
- 
-       function jx(xx) {
-         let {
-           piece: Hx
-         } = xx;
-         return "space" === Hx.kind ? (0, ox.jsx)(ox.Fragment, {
-           children: Hx.text
-         }) : (0, ox.jsx)("span", {
-           className: "DialogueWord",
-           style: {
-             "--word-delay": `${Hx.delayMs}ms`
-           },
-           children: (0, ox.jsx)(Jx.d, {
-             text: "icon" === Hx.kind ? `[[${Hx.icon}]]` : Hx.text
-           })
-         })
+     } catch {}
+     const Oe = 16,
+       Re = 256,
+       ue = 0,
+       Ze = 1,
+       Se = 2,
+       re = 3;
+     let Ie, De = ue,
+       be = Ne,
+       ve = 0;
+ 
+     function ne(ee, Me) {
+       return ee === `function ${Me}() { [native code] }` || ee === `function ${Me}() {\n    [native code]\n}`
+     }
+     const Ae = 0,
+       ae = 1,
+ ... (35 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L42-L66` → after: `L99-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L99-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L99-L163) · [Before (L42-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L42-L66)

```diff
- 
-       function Nx(xx) {
-         let {
-           display: Hx
-         } = xx;
-         const {
-           selectedLanguage: Ox
-         } = (0, cx.D)(), rx = (0, hx.useMemo)((() => (0, Dx.c)((0, Dx.e)(Hx).plan.pieces)), [Hx, Ox.code]);
-         return (0, ox.jsxs)("div", {
-           className: Kx()("Dialogue", {
-             DialogueAnimateIn: !1 !== Hx.animateIn
-           }),
-           children: [Hx.speakerName && (0, ox.jsx)(tx.e, {
-             text: Hx.speakerName,
-             className: "DialogueSpeaker"
-           }), (0, ox.jsx)("p", {
- ... (9 more removed lines; see GitHub link above)
+       return we = oe, Be
+     }
+     let Xe = Ne;
+ 
+     function le() {
+       return (Xe === Ne ? 0 : 3) + we
+     }
+ 
+     function Ge() {
+       const ee = le();
+       return Xe = Ne, ee
+     }
+ 
+     function Ve(ee) {
+       Xe = ee >= 3 ? Je : Ne, we = ee % 3
+     }
+ ... (49 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L68-L140` → after: `L165-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L165-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L165-L430) · [Before (L68-L140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L68-L140)

```diff
-       const Ax = (0, hx.memo)((function() {
-         const xx = (0, Sx.k)("dialogue");
-         return (0, ox.jsx)("div", {
-           className: "DialogueAnchor",
-           "data-camera-keeper": "",
-           role: "status",
-           "aria-live": "polite",
-           "aria-atomic": "true",
-           children: xx && (0, ox.jsx)(Nx, {
-             display: xx
-           }, Ix(xx))
-         })
-       }))
-     },
-     5872: (xx, Hx, Ox) => {
-         Ox.r(Hx), Ox.d(Hx, {
- ... (57 more removed lines; see GitHub link above)
+     }
+ 
+     function iM() {
+       return KM
+     }
+     const dM = KM?.Instance.prototype,
+       mM = KM?.Memory.prototype;
+ 
+     function OM() {
+       return mM
+     }
+     let RM, uM;
+     try {
+       const ee = globalThis.crypto,
+         Me = ee?.subtle;
+       RM = ee ? UM(ee) : void 0, uM = Me ? UM(Me) : void 0
+ ... (250 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L263-L545` → after: `L433-L475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L433-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L433-L475) · [Before (L263-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L263-L545)

```diff
-           return hx(), Hx
-         }
- 
-         function Gx(xx) {
-           return "methods" === xx || "callbacks" === xx || "settings" === xx
-         }
-         const bx = {
-             readme: {
-               icon: "code-block",
-               summary: "Code blocks, boards and World Code, and the globals your code can use.",
-               layout: "article"
-             },
-             snippets: {
-               icon: "scroll",
-               summary: "Ready-made code for common jobs, from moving players to running code every second.",
-               layout: "snippets"
- ... (267 more removed lines; see GitHub link above)
+           return !0
+         }(ee)
+       } catch {
+         return !1
+       }
+     }
+ 
+     function NP(ee) {
+       const Me = `wh:${ee.code}`;
+       if ("punished" === ee.tier) return Me;
+       try {
+         return `${Me}${te(QP(ee))}`
+       } catch {
+         return `${Me}${te(void 0)}`
+       }
+     }
+ ... (27 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L547-L549` → after: `L477-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L477-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L477-L479) · [Before (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L547-L549)

```diff
-             if (Ux(xx, Kx)) return {
-               page: xx,
-               anchor: Kx
+             for (let Pe = 0; Pe < SM.length; Pe++) {
+               const ee = SM[Pe];
+               void 0 === ee || EP(ee) || Me(NP(ee))
```

#### 9. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L551-L709` → after: `L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L481) · [Before (L551-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L551-L709)

```diff
-           }
-           return {
-             page: rx,
-             anchor: Kx
-           }
-         }
-         const Lx = {
-           Examples: {
-             pageId: "snippets",
-             anchor: ""
-           },
-           Notes: {
-             pageId: "readme",
-             anchor: "Globals"
-           },
-           "Glossary-of-Referenced-Types": {
- ... (143 more removed lines; see GitHub link above)
+             Me((0, MM.p)());
```

#### 10. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L711-L728` → after: `L483-L484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L483-L484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L483-L484) · [Before (L711-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L711-L728)

```diff
-               var Kx;
-               if (!rx[hx].trimStart().startsWith("/**")) continue;
-               const xx = hx;
-               for (; hx < rx.length && !rx[hx].includes("*/");) hx++;
-               const Hx = null === (Kx = rx[hx + 1]) || void 0 === Kx ? void 0 : Kx.match(/^\s*([A-Za-z_$][\w$]*)\s*[<(]/);
-               if (!Hx) continue;
-               let cx = null;
-               const Jx = [];
-               let tx = "description",
-                 Sx = !1;
-               for (const Ox of rx.slice(xx, hx + 1).join("\n").split("\n").map((xx => xx.replace(/^\s*\/\*\*\s?/, "").replace(/\s*\*\/\s*$/, "").replace(/^\s*\*\s?/, "").replace(/\\(`|\$\{)/g, "$1")))) {
-                 const xx = Ox.match(/^@deprecated\s*(?:-\s*)?(.*)$/);
-                 xx ? (cx = xx[1].trim(), tx = "deprecation") : Ox.startsWith("@") ? (tx = "otherTag", Sx = !0) : "" === Ox.trim() ? Sx || (tx = "description", Jx.push(Ox)) : "deprecation" !== tx || /^[A-Z]/.test(Ox.trim()) ? "otherTag" !== tx && (tx = "description", Jx.push(Ox))  … [truncated]
-               }
-               Ox.set(Hx[1], {
-                 deprecation: cx,
- ... (2 more removed lines; see GitHub link above)
+               const ee = nM[Pe];
+               void 0 === ee || EP(ee) || Me(oM(ee))
```

#### 11. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L731-L1568` → after: `L487-L488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L487-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L487-L488) · [Before (L731-L1568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L731-L1568)

```diff
-           }(wx.default), hH
-         }
- 
-         function tH() {
-           if (!cH) {
-             cH = new Map;
-             for (const xx of lx) {
-               const Hx = (0, Yx.t)(Rx(xx)).flatMap((xx => xx.blocks));
-               for (const xx of (0, Yx.k)(Hx))
-                 if ("ts" === xx.lang || "typescript" === xx.lang)
-                   for (const [Hx, Ox] of dx(xx.code)) cH.set(Hx, Ox)
-             }
-             for (const [xx, Hx] of(KH ??= rH(wx.default), KH)) cH.has(xx) || cH.set(xx, Hx)
-           }
-           return cH
-         }
- ... (822 more removed lines; see GitHub link above)
+           }();
+           (null === PP || null !== ee && FP(ee) > FP(PP)) && (PP = ee)
```

#### 12. `bundles/bloxd.io/chunks/js/95.js` (Changed code · before: `L1570-L7325` → after: `L490-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-074d228cc047cd033faa17f28ded17b1da12853030538d3a7cf1d00e920b0557) · [After (L490-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/95.js#L490-L509) · [Before (L1570-L7325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/95.js#L1570-L7325)

```diff
- 
-         function SO(xx) {
-           let {
-             level: Hx,
-             text: Ox,
-             anchor: rx,
-             className: Kx
-           } = xx;
-           const cx = `h${Math.min(Hx,6)}`;
-           return (0, Ix.jsxs)(cx, {
-                 id: rx,
-                 className: hx()("DocsHeading", Kx),
-                 children: [(0, Ix.jsx)(WH, {
-                       text: Ox
-                     }), (0, Ix.jsx)("a", {
-                         className: "DocsHeadingAnchor",
- ... (5740 more removed lines; see GitHub link above)
+       } finally {
+         Ve(ee)
+       }
+     }
+ 
+     function UP() {
+       BP = !0
+     }
+ 
+     function KP() {
+       if (BP) return "wb";
+       if ((!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) && gP(), null !== PP) return PP;
+       if (void 0 === KM) return "wn:unsupported";
+       const ee = (0, Be.o)();
+       return null === ee ? null : `wn:${ee}`
+     }
+ ... (4 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/96.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/96.js` (88 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926)

#### 1. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L4-L21` → after: `L4-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L4-L21) · [Before (L4-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L4-L21)

```diff
-   5886: xx => {
-     function Hx(xx) {
-       return xx instanceof Map ? xx.clear = xx.delete = xx.set = function() {
-         throw new Error("map is read-only")
-       } : xx instanceof Set && (xx.add = xx.clear = xx.delete = function() {
-         throw new Error("set is read-only")
-       }), Object.freeze(xx), Object.getOwnPropertyNames(xx).forEach((Ox => {
-         const rx = xx[Ox],
-           Kx = typeof rx;
-         "object" !== Kx && "function" !== Kx || Object.isFrozen(rx) || Hx(rx)
-       })), xx
-     }
-     class Ox {
-       constructor(xx) {
-         void 0 === xx.data && (xx.data = {}), this.data = xx.data, this.isMatchIgnored = !1
-       }
- ... (2 more removed lines; see GitHub link above)
+   36250: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       e: () => ke,
+       i: () => ge,
+       l: () => Ue,
+       o: () => Ke
+     });
+     var Be = Pe(3726),
+       fe = Pe(3731),
+       Ee = Pe(1617),
+       Ne = Pe(1355),
+       Qe = Pe(1272),
+       Fe = Pe(1456);
+ 
+     function ge(ee, Me) {
+       return null === ee ? null : {
+ ... (2 more added lines; see GitHub link above)
```

#### 2. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L25-L26` → after: `L25-L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L25-L26) · [Before (L25-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L25-L26)

```diff
-     function rx(xx) {
-       return xx.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#x27;")
+     function Ue(ee, Me, Pe) {
+       return null !== ee && !(0, Be.f)(fe.d, Me, Pe, ee.collected, ee.ownedPacks)
```

#### 3. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L29-L141` → after: `L29-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L29-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L29-L33) · [Before (L29-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L29-L141)

```diff
-     function Kx(xx) {
-       const Hx = Object.create(null);
-       for (const hx in xx) Hx[hx] = xx[hx];
-       for (var Ox = arguments.length, rx = new Array(Ox > 1 ? Ox - 1 : 0), Kx = 1; Kx < Ox; Kx++) rx[Kx - 1] = arguments[Kx];
-       return rx.forEach((function(xx) {
-         for (const Ox in xx) Hx[Ox] = xx[Ox]
-       })), Hx
-     }
-     const hx = xx => !!xx.scope;
-     class cx {
-       constructor(xx, Hx) {
-         this.buffer = "", this.classPrefix = Hx.classPrefix, xx.walk(this)
-       }
-       addText(xx) {
-         this.buffer += rx(xx)
-       }
- ... (97 more removed lines; see GitHub link above)
+     function Ke(ee, Me) {
+       return Object.entries(Me).some((Me => {
+         let [Pe, Be] = Me;
+         return Ue(ee, Pe, Be)
+       }))
```

#### 4. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L145` → after: `L37-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L37-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L37-L43) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L145)

```diff
-       return xx ? "string" === typeof xx ? xx : xx.source : null
+       let {
+         locked: Me,
+         children: Pe
+       } = ee;
+       return Me ? (0, Fe.jsx)(ie, {
+         children: Pe
+       }) : Pe
```

#### 5. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L149` → after: `L47-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L47-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L47-L61) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L149)

```diff
-       return Ix("(?=", xx, ")")
+       var Me;
+       let {
+         children: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Ne.A)(), {
+         userContext: fe
+       } = (0, Qe.c)(), ge = null !== (Me = fe.dailyDrop) && void 0 !== Me && Me.hidden ? Be("dailyDrop:lockedFromHidden") : Be("dailyDrop:lockedFrom");
+       return (0, Fe.jsx)(Ee.g, {
+         tooltipInner: (0, Fe.jsx)(Fe.Fragment, {
+           children: ge
+         }),
+         children: Pe
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L153` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L80) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L153)

```diff
-       return Ix("(?:", xx, ")*")
+       return !!ee.iconElement || !!ee.faIcon
```

#### 7. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L157-L167` → after: `L84-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L84-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L84-L97) · [Before (L157-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L157-L167)

```diff
-       return Ix("(?:", xx, ")?")
-     }
- 
-     function Ix() {
-       for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-       return Hx.map((xx => Dx(xx))).join("")
-     }
- 
-     function jx() {
-       for (var xx = arguments.length, Hx = new Array(xx), Ox = 0; Ox < xx; Ox++) Hx[Ox] = arguments[Ox];
-       const rx = function(xx) {
+       var Me;
+       let {
+         items: Pe,
+         link: Be,
+         onClick: fe,
+         selectedItemId: Ee,
+         className: de,
+         padStartsOnTab: me = !0
+       } = ee;
+       const {
+         t: Oe
+       } = (0, Fe.A)(), Re = (0, Ke.i)(), ue = [];
+       for (const Ne of Pe) {
+         var Ze;
```

#### 8. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L169-L171` → after: `L99-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L99-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L99-L163) · [Before (L169-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L169-L171)

```diff
-         return "object" === typeof Hx && Hx.constructor === Object ? (xx.splice(xx.length - 1, 1), Hx) : {}
-       }(Hx);
-       return "(" + (rx.capture ? "" : "?:") + Hx.map((xx => Dx(xx))).join("|") + ")"
+         var Se;
+         if (ee && ee.title === (null !== (Ze = Ne.section) && void 0 !== Ze ? Ze : null)) ee.items.push(Ne);
+         else ue.push({
+           title: null !== (Se = Ne.section) && void 0 !== Se ? Se : null,
+           items: [Ne]
+         })
+       }
+       const re = Re && Pe.every(ie);
+       return (0, ke.jsxs)("div", {
+         className: Ne()("MenuSideBarBody", de),
+         "data-pad-tabs": "2",
+         children: [ue.map(((ee, Me) => {
+           var Pe;
+           return (0, ke.jsxs)("div", {
+             className: "MenuSideBarSection",
+             children: [ee.title && (0, ke.jsx)("div", {
+ ... (49 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L181-L197` → after: `L169-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L169-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L169-L205) · [Before (L181-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L181-L197)

```diff
-         joinWith: Ox
-       } = Hx, rx = 0;
-       return xx.map((xx => {
-         rx += 1;
-         const Hx = rx;
-         let Ox = Dx(xx),
-           Kx = "";
-         for (; Ox.length > 0;) {
-           const xx = Ax.exec(Ox);
-           if (!xx) {
-             Kx += Ox;
-             break
-           }
-           Kx += Ox.substring(0, xx.index), Ox = Ox.substring(xx.index + xx[0].length), "\\" === xx[0][0] && xx[1] ? Kx += "\\" + String(Number(xx[1]) + Hx) : (Kx += xx[0], "(" === xx[0] && rx++)
-         }
-         return Kx
- ... (1 more removed lines; see GitHub link above)
+         columnRef: Me,
+         shown: Pe = !0,
+         ...fe
+       } = ee;
+       const Ee = (0, Be.useRef)(null),
+         {
+           before: Fe,
+           after: ge
+         } = (0, me.b)(Ee, "y");
+       return (0, Be.useLayoutEffect)((() => {
+         const ee = Ee.current,
+           Me = ee.querySelector(".ActiveMenuSideBarBodyTab");
+         if (!Me || 0 === ee.clientHeight) return;
+         const Pe = parseFloat(getComputedStyle(ee).scrollPaddingTop) || 0,
+           Be = ee.getBoundingClientRect(),
+           fe = Me.getBoundingClientRect();
+ ... (21 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L199-L333` → after: `L207-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L207-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L207-L219) · [Before (L199-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L199-L333)

```diff
-     const Tx = "[a-zA-Z]\\w*",
-       ax = "[a-zA-Z_]\\w*",
-       Px = "\\b\\d+(\\.\\d+)?",
-       zx = "(-?)(\\b0[xX][a-fA-F0-9]+|(\\b\\d+(\\.\\d*)?|\\.\\d+)([eE][-+]?\\d+)?)",
-       Wx = "\\b(0b[01]+)",
-       Yx = {
-         qo: "\\\\[\\s\\S]",
-         relevance: 0
-       },
-       Fx = {
-         scope: "string",
-         qo: "'",
-         end: "'",
-         illegal: "\\n",
-         contains: [Yx]
-       },
- ... (119 more removed lines; see GitHub link above)
+     var Re = Pe(3159),
+       ue = Pe(1272),
+       Ze = Pe(3529),
+       Se = Pe(4539),
+       re = Pe(105),
+       Ie = Pe(2269),
+       De = Pe(3401),
+       be = Pe(3410),
+       ve = Pe(1951),
+       ne = Pe(1576),
+       Ae = Pe(6159),
+       ae = Pe(24),
+       oe = Pe(35973);
```

#### 11. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L335-L337` → after: `L221-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L221-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L221-L227) · [Before (L335-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L335-L337)

```diff
-     function Rx(xx, Hx) {
-       "." === xx.input[xx.index - 1] && Hx.ignoreMatch()
-     }
+     function we(ee) {
+       let {
+         setApplySettingsCallback: Me
+       } = ee;
+       const {
+         clientEscMenuOptions: Pe
+       } = (0, ae.o)(["clientEscMenuOptions"]), [fe, Ee] = (0, Be.useState)(!1), [Ne, Qe] = (0, Be.useState)(!1), [Fe, ge] = (0, Be.useState)(6400), [Ke, ie] = (0, Be.useState)(3600), [de, me] = (0, Be.useState)(!1), [Oe, Re] = (0, Be.useState)(!1);
```

#### 12. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L339-L340` → after: `L229-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L229-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L229-L344) · [Before (L339-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L339-L340)

```diff
-     function Ux(xx, Hx) {
-       void 0 !== xx.className && (xx.scope = xx.className, delete xx.className)
+       function ue(ee) {
+         const Me = "screenshot" === ee ? Qe : Ee;
+         Me(!0);
+         const Pe = de ? "normals" : Oe ? "depth" : null;
+         oe.devTools.downloadScene(ee, {
+           width: Fe,
+           height: Ke,
+           colouring: Pe
+         }).catch((ee => {
+           console.error("Couldn't download the scene", ee)
+         })).finally((() => {
+           Me(!1)
+         }))
+       }
+       return (0, ke.jsxs)("div", {
+         className: "DeveloperToolsCategory",
+ ... (100 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L343-L344` → after: `L362-L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L362-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L362-L380) · [Before (L343-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L343-L344)

```diff
-     function qx(xx, Hx) {
-       Hx && xx.beginKeywords && (xx.qo = "\\b(" + xx.beginKeywords.split(" ").join("|") + ")(?!\\.)(?=\\b|\\s)", xx.__beforeBegin = Rx, xx.keywords = xx.keywords || xx.beginKeywords, delete xx.beginKeywords, void 0 === xx.relevance && (xx.relevance = 0))
+     function pe(ee) {
+       let {
+         until: Me,
+         className: Pe
+       } = ee;
+       const {
+         t: Be,
+         selectedLanguage: fe
+       } = (0, Fe.A)(), Ee = new Date(Me).toLocaleDateString((0, Fe.j)(fe.code, ze), {
+         year: "numeric",
+         month: "short",
+         day: "numeric"
+       });
+       return (0, ke.jsx)("span", {
+         className: Pe,
+         children: Be(ze, {
+ ... (3 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L348` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L395) · [Before (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L348)

```diff
-       Array.isArray(xx.illegal) && (xx.illegal = jx(...xx.illegal))
+       return null !== Me && void 0 !== Me ? Me : se.m[ee]
```

#### 15. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L352-L354` → after: `L399-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L399-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L399-L406) · [Before (L352-L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L352-L354)

```diff
-       if (xx.match) {
-         if (xx.qo || xx.end) throw new Error("begin & end are not supported with match");
-         xx.qo = xx.match, delete xx.match
+       let {
+         store: Pe,
+         managementUrl: Be
+       } = ee;
+       if (!(0, se.h)(Pe)) return null;
+       return {
+         store: Pe,
+         url: Pe === Me || !(0, he.d)(Me) ? PM(Pe, Be) : null
```

#### 16. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L357-L387` → after: `L409-L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L409-L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L409-L429) · [Before (L357-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L357-L387)

```diff
- 
-     function wx(xx, Hx) {
-       void 0 === xx.relevance && (xx.relevance = 1)
-     }
-     const Bx = (xx, Hx) => {
-         if (!xx.beforeMatch) return;
-         if (xx.starts) throw new Error("beforeMatch cannot be used with starts");
-         const Ox = Object.assign({}, xx);
-         Object.keys(xx).forEach((Hx => {
-           delete xx[Hx]
-         })), xx.keywords = Ox.keywords, xx.qo = Ix(Ox.beforeMatch, ox(Ox.qo)), xx.starts = {
-           relevance: 0,
-           contains: [Object.assign(Ox, {
-             endsParent: !0
-           })]
-         }, xx.relevance = 0, delete Ox.beforeMatch
- ... (15 more removed lines; see GitHub link above)
+     async function fM() {
+       try {
+         return function(ee) {
+           const Me = new Map;
+           for (const {
+               store: Pe,
+               status: Be,
+               autoRenewStatus: fe,
+               managementUrl: Ee
+             }
+             of Object.values(ee.subscriptions)) !(0, se.h)(Pe) || (0, se.l)(Be) || "willNotRenew" === fe || Me.has(Pe) || Me.set(Pe, PM(Pe, Ee));
+           return Array.from(Me, (ee => {
+             let [Me, Pe] = ee;
+             return {
+               store: Me,
+               managementUrl: Pe
+ ... (5 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L390-L407` → after: `L432-L436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L432-L436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L432-L436) · [Before (L390-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L390-L407)

```diff
- 
-     function Cx(xx, Hx) {
-       return Hx ? Number(Hx) : function(xx) {
-         return Zx.includes(xx.toLowerCase())
-       }(xx) ? 0 : 1
-     }
-     const kx = {},
-       yx = xx => {
-         console.error(xx)
-       },
-       vx = function(xx) {
-         for (var Hx = arguments.length, Ox = new Array(Hx > 1 ? Hx - 1 : 0), rx = 1; rx < Hx; rx++) Ox[rx - 1] = arguments[rx];
-         console.log(`WARN: ${xx}`, ...Ox)
-       },
-       xH = (xx, Hx) => {
-         kx[`${xx}/${Hx}`] || (console.log(`Deprecated as of ${xx}. ${Hx}`), kx[`${xx}/${Hx}`] = !0)
- ... (2 more removed lines; see GitHub link above)
+     var EM = Pe(4328),
+       NM = Pe(228),
+       QM = Pe(1907),
+       FM = Pe(1415),
+       gM = Pe(4346);
```

#### 18. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L410-L417` → after: `L439-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L439-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L439-L447) · [Before (L410-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L410-L417)

```diff
-       let {
-         key: rx
-       } = Ox, Kx = 0;
-       const hx = xx[rx],
-         cx = {},
-         Jx = {};
-       for (let tx = 1; tx <= Hx.length; tx++) Jx[tx + Kx] = hx[tx], cx[tx + Kx] = !0, Kx += Nx(Hx[tx - 1]);
-       xx[rx] = Jx, xx[rx]._emit = cx, xx[rx]._multi = !0
+       const Be = xe.s[(0, xe.l)(xe.s, Me)],
+         fe = void 0 === Be ? void 0 : (0, NM.c)(ee.entitlements, Be.entitlementId);
+       return void 0 === fe || null === fe.expiresAt || (0, se.f)(fe) <= Pe ? null : fe.willRenew && null === fe.billingIssueDetectedAt ? {
+         renews: !0,
+         at: Math.max(fe.expiresAt, Pe)
+       } : {
+         renews: !1,
+         at: (0, se.f)(fe)
+       }
```

#### 19. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L421-L449` → after: `L457-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L457-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L457-L468) · [Before (L421-L449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L421-L449)

```diff
-       ! function(xx) {
-         xx.scope && "object" === typeof xx.scope && null !== xx.scope && (xx.beginScope = xx.scope, delete xx.scope)
-       }(xx), "string" === typeof xx.beginScope && (xx.beginScope = {
-           _wrap: xx.beginScope
-         }), "string" === typeof xx.endScope && (xx.endScope = {
-           _wrap: xx.endScope
-         }),
-         function(xx) {
-           if (Array.isArray(xx.qo)) {
-             if (xx.skip || xx.excludeBegin || xx.returnBegin) throw yx("skip, excludeBegin, returnBegin not compatible with beginScope: {}"), HH;
-             if ("object" !== typeof xx.beginScope || null === xx.beginScope) throw yx("beginScope must be object"), HH;
-             OH(xx, xx.qo, {
-               key: "beginScope"
-             }), xx.qo = fx(xx.qo, {
-               joinWith: ""
-             })
- ... (13 more removed lines; see GitHub link above)
+       return ee instanceof EM.c && "storeUnavailable" === ee.code ? (console.warn("Billing: the store didn't take a subscription change:", ee), "store:subscriptionStoreUnavailable") : ee instanceof EM.c && "subscriptionActionUnavailable" === ee.code ? (console.warn("Billing: a su … [truncated]
+     }
+     async function dM() {
+       try {
+         var ee;
+         const {
+           offering: Me
+         } = await (0, eM.getBillingClient)().getOfferings((0, He.l)(xe.f.id).placementId);
+         return null !== (ee = null === Me || void 0 === Me ? void 0 : Me.packages.find(KM.isPricedPackage)) && void 0 !== ee ? ee : null
+       } catch (Me) {
+         return console.warn("Billing: loading the rank plan's price failed:", Me), null
+       }
```

#### 20. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L453-L486` → after: `L472-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L472-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L472-L481) · [Before (L453-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L453-L486)

```diff
-       function Hx(Hx, Ox) {
-         return new RegExp(Dx(Hx), "m" + (xx.case_insensitive ? "i" : "") + (xx.unicodeRegex ? "u" : "") + (Ox ? "g" : ""))
-       }
-       class Ox {
-         constructor() {
-           this.matchIndexes = {}, this.regexes = [], this.matchAt = 1, this.position = 0
-         }
-         addRule(xx, Hx) {
-           Hx.position = this.position++, this.matchIndexes[this.matchAt] = Hx, this.regexes.push([Hx, xx]), this.matchAt += Nx(xx) + 1
-         }
-         compile() {
-           0 === this.regexes.length && (this.exec = () => null);
-           const xx = this.regexes.map((xx => xx[1]));
-           this.matcherRe = Hx(fx(xx, {
-             joinWith: "|"
-           }), !0), this.lastIndex = 0
- ... (18 more removed lines; see GitHub link above)
+       const {
+         userContext: Me
+       } = (0, ue.c)(), {
+         superRankInfo: Pe
+       } = Me, fe = (0, je.usePurchasesAllowed)(), Ee = (0, Te.Dc)(Pe), Ne = ee && fe && (Ee || Me.ranksMayChange), [Qe, Fe] = (0, Be.useState)(null), [ge, Ue] = (0, Be.useState)(!1), [Ke, ke] = (0, Be.useState)(!1), [ie, de] = (0, Be.useState)(null);
+       (0, Be.useEffect)((() => {
+         if (!Ne) return;
+         let ee = !1;
+         const Pe = () => {
+           Promise.all([(0, eM.getBillingClient)().getSubscriptions(), dM()]).then((Pe => {
```

#### 21. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L488-L495` → after: `L483-L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L483-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L483-L495) · [Before (L488-L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L488-L495)

```diff
-             return Hx.addRule(Ox, rx)
-           })), Hx.compile(), this.multiRegexes[xx] = Hx, Hx
-         }
-         resumingScanAtSamePosition() {
-           return 0 !== this.regexIndex
-         }
-         considerAll() {
-           this.regexIndex = 0
+             ee || (Fe({
+               for: Me,
+               answer: Be,
+               pkg: fe
+             }), Ue(!1))
+           }), (Me => {
+             console.error("Billing: loading the player's subscriptions failed:", Me), ee || Ue(!0)
+           }))
+         };
+         Pe();
+         const Be = QM.c.addRefetchListener("billing", Pe);
+         return () => {
+           ee = !0, Be()
```

#### 22. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L497-L498` → after: `L497-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L497-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L497-L518) · [Before (L497-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L497-L498)

```diff
-         addRule(xx, Hx) {
-           this.rules.push([xx, Hx]), "qo" === Hx.type && this.count++
+       }), [Ne, Me]);
+       const me = Ne && Ee && null !== Qe && Qe.for === Me ? function(ee, Me, Pe, Be) {
+         var fe;
+         const {
+           customerInfo: Ee,
+           actions: Ne
+         } = ee, Qe = xe.s[(0, xe.l)(xe.s, Me)], Fe = void 0 === Qe ? void 0 : (0, NM.c)(Ee.entitlements, Qe.entitlementId), ge = UM(Ee, Me, Be);
+         if (void 0 === Fe || null === ge) return null;
+         const Ue = Object.entries(Ee.subscriptions).find((ee => {
+           let [, Me] = ee;
+           return Me.productId === Fe.productId && Me.store === Fe.store && !(0, se.l)(Me.status)
+         }));
+         if (void 0 === Ue) return null;
+         const [Ke, ke] = Ue, ie = (0, je.getBillingStore)(), de = (null === Pe || void 0 === Pe ? void 0 : Pe.productId) === ke.productId && ke.store === ie;
+         return {
+           key: Ke,
+ ... (6 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L500-L509` → after: `L520-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L520-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L520-L554) · [Before (L500-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L500-L509)

```diff
-         exec(xx) {
-           const Hx = this.getMatcher(this.regexIndex);
-           Hx.lastIndex = this.lastIndex;
-           let Ox = Hx.exec(xx);
-           if (this.resumingScanAtSamePosition())
-             if (Ox && Ox.index === this.lastIndex);
-             else {
-               const Hx = this.getMatcher(0);
-               Hx.lastIndex = this.lastIndex + 1, Ox = Hx.exec(xx)
-             } return Ox && (this.regexIndex += Ox.position + 1, this.regexIndex === this.count && this.considerAll()), Ox
+       }(Qe.answer, Pe.tier, Qe.pkg, Date.now()) : null;
+       return {
+         subscription: me,
+         loadFailed: Ne && Ee && ge,
+         busy: Ke,
+         errorKey: ie,
+         change: async function(ee) {
+           if (null === me || Ke) return;
+           ke(!0), de(null);
+           const Pe = (0, eM.getBillingClient)();
+           try {
+             const Be = await ("cancel" === ee ? Pe.cancelSubscription(me.key) : Pe.resumeSubscription(me.key));
+             Fe({
+               for: Me,
+               answer: Be,
+               pkg: me.pkg
+ ... (19 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L512-L546` → after: `L557-L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L557-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L557-L566) · [Before (L512-L546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L512-L546)

```diff
-       if (xx.compilerExtensions || (xx.compilerExtensions = []), xx.contains && xx.contains.includes("self")) throw new Error("ERR: contains `self` is not supported at the top-level of a language.  See documentation.");
-       return xx.classNameAliases = Kx(xx.classNameAliases || {}),
-         function Ox(hx, cx) {
-           const Jx = hx;
-           if (hx.isCompiled) return Jx;
-           [Ux, Vx, rH, Bx].forEach((xx => xx(hx, cx))), xx.compilerExtensions.forEach((xx => xx(hx, cx))), hx.__beforeBegin = null, [qx, Lx, wx].forEach((xx => xx(hx, cx))), hx.isCompiled = !0;
-           let tx = null;
-           return "object" === typeof hx.keywords && hx.keywords.$pattern && (hx.keywords = Object.assign({}, hx.keywords), tx = hx.keywords.$pattern, delete hx.keywords.$pattern), tx = tx || /\w+/, hx.keywords && (hx.keywords = gx(hx.keywords, xx.case_insensitive)), Jx.keywordPat … [truncated]
-             return function(xx) {
-               xx.variants && !xx.cachedVariants && (xx.cachedVariants = xx.variants.map((function(Hx) {
-                 return Kx(xx, {
-                   variants: null
-                 }, Hx)
-               })));
-               if (xx.cachedVariants) return xx.cachedVariants;
-               if (hH(xx)) return Kx(xx, {
- ... (19 more removed lines; see GitHub link above)
+     }
+     var OM = Pe(1605),
+       RM = Pe(4375);
+ 
+     function uM(ee, Me) {
+       return new Date(ee).toLocaleDateString(Me, {
+         year: "numeric",
+         month: "short",
+         day: "numeric"
+       })
```

#### 25. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L550` → after: `L570-L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L570-L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L570-L674) · [Before (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L550)

```diff
-       return !!xx && (xx.endsWithParent || hH(xx.starts))
+       var Me;
+       let {
+         showing: Pe,
+         className: Be
+       } = ee;
+       const {
+         t: fe,
+         selectedLanguage: Ee
+       } = (0, Fe.A)(), {
+         subscription: ge,
+         loadFailed: Ke,
+         busy: ie,
+         errorKey: de,
+         change: me,
+         openManagePage: Oe
+       } = mM(Pe);
+ ... (89 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L552-L554` → after: `L676-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L676-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L676-L713) · [Before (L552-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L552-L554)

```diff
-     class cH extends Error {
-       constructor(xx, Hx) {
-         super(xx), this.name = "HTMLInjectionError", this.html = Hx
+     var SM = Pe(3194),
+       rM = Pe(3797);
+ 
+     function IM(ee) {
+       const {
+         t: Me,
+         selectedLanguage: Pe
+       } = (0, Fe.A)(), {
+         userContext: fe
+       } = (0, ue.c)(), {
+         superRankInfo: Ee
+       } = fe, Ne = (0, je.usePurchasesAllowed)(), Qe = ee && ((0, Te.Dc)(Ee) || fe.ranksMayChange) && Ne, {
+         accountId: ge,
+         data: Ue
+       } = (0, rM.f)(gM.e, Qe);
+       if ((0, Be.useEffect)((() => {
+ ... (22 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L557-L580` → after: `L716-L721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L716-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L716-L721) · [Before (L557-L580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L557-L580)

```diff
-     const JH = rx,
-       tH = Kx,
-       SH = Symbol("nomatch"),
-       DH = function(xx) {
-         const rx = Object.create(null),
-           Kx = Object.create(null),
-           hx = [];
-         let cx = !0;
-         const Jx = "Could not find the language '{}', did you forget to load/include a language module?",
-           tx = {
-             disableAutodetect: !0,
-             name: "Plain text",
-             contains: []
-           };
-         let Dx = {
-           ignoreUnescapedHTML: !1,
- ... (8 more removed lines; see GitHub link above)
+     var DM = Pe(1617),
+       bM = Pe(1384),
+       vM = Pe(35991),
+       nM = Pe(1729),
+       AM = Pe(5139),
+       aM = Pe(3489);
```

#### 28. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L582-L584` → after: `L723-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L723-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L723-L760) · [Before (L582-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L582-L584)

```diff
-         function Nx(xx) {
-           return Dx.noHighlightRe.test(xx)
-         }
+     function oM(ee) {
+       let {
+         showing: Me
+       } = ee;
+       const {
+         t: Pe
+       } = (0, Fe.A)(), {
+         data: Be,
+         failed: fe
+       } = (0, rM.f)(AM.h, Me);
+       return 0 === (null === Be || void 0 === Be ? void 0 : Be.length) || null === Be && !fe ? null : (0, ke.jsxs)("div", {
+         className: "SettingBox AccountSettingsPaymentHistory",
+         children: [(0, ke.jsx)("div", {
+           className: "AccountSettingsLabel",
+           children: Pe("paymentHistory:title")
+         }), null === Be && fe && (0, ke.jsx)("div", {
+ ... (22 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L586-L624` → after: `L762-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L762-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L762-L766) · [Before (L586-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L586-L624)

```diff
-         function Ax(xx, Hx, Ox) {
-           let rx = "",
-             Kx = "";
-           "object" === typeof Hx ? (rx = xx, Ox = Hx.ignoreIllegals, Kx = Hx.language) : (xH("10.7.0", "highlight(lang, code, ...args) has been deprecated."), xH("10.7.0", "Please use highlight(code, options) instead.\nhttps://github.com/highlightjs/highlight.js/issues/2277"), Kx … [truncated]
-           const hx = {
-             code: rx,
-             language: Kx
-           };
-           ux("before:highlight", hx);
-           const cx = hx.result ? hx.result : fx(hx.language, hx.code, Ox);
-           return cx.code = hx.code, ux("after:highlight", cx), cx
-         }
- 
-         function fx(xx, Hx, Kx, hx) {
-           const tx = Object.create(null);
- 
- ... (23 more removed lines; see GitHub link above)
+     function JM() {
+       (0, wM.e)({
+         titleKey: "payments:logInToRestore"
+       })
+     }
```

#### 30. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L626-L636` → after: `L768-L785`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R768) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L768-L785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L768-L785) · [Before (L626-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L626-L636)

```diff
-           function ox() {
-             null != ux.subLanguage ? function() {
-               if ("" === bx) return;
-               let xx = null;
-               if ("string" === typeof ux.subLanguage) {
-                 if (!rx[ux.subLanguage]) return void Gx.addText(bx);
-                 xx = fx(ux.subLanguage, bx, !0, dx[ux.subLanguage]), dx[ux.subLanguage] = xx._top
-               } else xx = Tx(bx, ux.subLanguage.length ? ux.subLanguage : null);
-               ux.relevance > 0 && (Mx += xx.relevance), Gx.__addSublanguage(xx._emitter, xx.language)
-             }() : Sx(), bx = ""
-           }
+     function XM(ee) {
+       let {
+         status: Me
+       } = ee;
+       switch (Me) {
+         case "restored":
+           return (0, gM.h)(), {
+             key: "payments:purchasesRestored",
+             failed: !1
+           };
+         case "nothingToRestore":
+           return {
+             key: "payments:nothingToRestore", failed: !1
+           };
+         case "dismissed":
+           return null
+ ... (2 more added lines; see GitHub link above)
```

#### 31. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L638-L640` → after: `L787-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L787-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L787-L811) · [Before (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L638-L640)

```diff
-           function ix(xx, Hx) {
-             "" !== xx && (Gx.startScope(Hx), Gx.addText(xx), Gx.endScope())
-           }
+     function lM() {
+       const ee = (0, eM.usePageBillingClient)(),
+         {
+           userContext: Me
+         } = (0, ue.c)(),
+         [Pe, fe] = (0, Be.useState)(!1),
+         [Ee, Ne] = (0, Be.useState)(null);
+       return {
+         restoring: Pe,
+         notice: Ee,
+         restore: () => {
+           Me.isLoggedIn() ? (fe(!0), Ne(null), ee.restorePurchases().then(XM, (ee => ee instanceof EM.c && "loginRequired" === ee.code ? (JM(), null) : function(ee) {
+             return ee instanceof EM.c && "storeBusy" === ee.code ? {
+               key: "payments:storeBusy",
+               failed: !0
+             } : (console.error("Billing: restoring purchases failed:", ee), (0, gM.h)(), {
+ ... (9 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L642-L654` → after: `L813-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L813-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L813-L862) · [Before (L642-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L642-L654)

```diff
-           function Xx(xx, Hx) {
-             let Ox = 1;
-             const rx = Hx.length - 1;
-             for (; Ox <= rx;) {
-               if (!xx._emit[Ox]) {
-                 Ox++;
-                 continue
-               }
-               const rx = zx.classNameAliases[xx[Ox]] || xx[Ox],
-                 Kx = Hx[Ox];
-               rx ? ix(Kx, rx) : (bx = Kx, Sx(), bx = ""), Ox++
-             }
-           }
+     function GM(ee) {
+       let {
+         restoring: Me,
+         notice: Pe,
+         restore: fe
+       } = ee;
+       const {
+         t: Ee
+       } = (0, Fe.A)(), Qe = (0, je.usePurchasesAllowed)(), ge = (0, je.getBillingStore)(), Ke = (0, Be.useRef)(null);
+       return (0, Be.useEffect)((() => {
+         var ee;
+         null === (ee = Ke.current) || void 0 === ee || ee.scrollIntoView({
+           block: "nearest"
+         })
+       }), [Pe]), Qe && (0, he.d)(ge) ? (0, ke.jsxs)("div", {
+         className: "AccountSettingsRestorePurchases",
+ ... (34 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L656-L659` → after: `L864-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L864-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L864-L892) · [Before (L656-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L656-L659)

```diff
-           function Ix(xx, Hx) {
-             return xx.scope && "string" === typeof xx.scope && Gx.openNode(zx.classNameAliases[xx.scope] || xx.scope), xx.beginScope && (xx.beginScope._wrap ? (ix(bx, zx.classNameAliases[xx.beginScope._wrap] || xx.beginScope._wrap), bx = "") : xx.beginScope._multi && (Xx(xx.begin … [truncated]
-               parent: {
-                 value: ux
+     function xM(ee) {
+       let {
+         warning: Me,
+         subscriptions: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Fe.A)();
+       return null !== Pe && 0 === Pe.length ? (0, ke.jsx)(ke.Fragment, {
+         children: Be(Me)
+       }) : (0, ke.jsxs)("div", {
+         className: "DeleteAccountSubtitle",
+         children: [Be(Me), null === Pe && (0, ke.jsx)("div", {
+           className: "DeleteAccountSubtitleNote",
+           children: Be("auth:deleteAccountSubscriptionsLoadFailed")
+         }), null !== Pe && (0, ke.jsxs)(ke.Fragment, {
+ ... (13 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L661-L662` → after: `L894-L899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L894-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L894-L899) · [Before (L661-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L661-L662)

```diff
-             }), ux
-           }
+             }))
+           })]
+         })]
+       })
+     }
+     var HM = Pe(5702);
```

#### 35. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L664-L676` → after: `L901-L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L901-L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L901-L959) · [Before (L664-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L664-L676)

```diff
-           function jx(xx, Hx, rx) {
-             let Kx = function(xx, Hx) {
-               const Ox = xx && xx.exec(Hx);
-               return Ox && 0 === Ox.index
-             }(xx.endRe, rx);
-             if (Kx) {
-               if (xx["on:end"]) {
-                 const rx = new Ox(xx);
-                 xx["on:end"](Hx, rx), rx.isMatchIgnored && (Kx = !1)
-               }
-               if (Kx) {
-                 for (; xx.endsParent && xx.parent;) xx = xx.parent;
-                 return xx
+     function qM(ee) {
+       let {
+         showing: Me
+       } = ee;
+       const {
+         userContext: Pe,
+         isUserContextUpdating: fe
+       } = (0, ue.c)(), {
+         t: Ee
+       } = (0, Fe.A)(), [Ne, Qe] = (0, Be.useState)(!1), [ge, Ke] = (0, Be.useState)(null), ie = (0, Be.useRef)(Me);
+       (0, Be.useEffect)((() => (ie.current = Me, () => {
+         ie.current = !1
+       })), [Me]);
+       const de = fe || Ne;
+       return (0, ke.jsxs)("div", {
+         className: "AccountSettingsDeleteAccountButtonContainer",
+ ... (43 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L679-L684` → after: `L963-L975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L963-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L963-L975) · [Before (L679-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L679-L684)

```diff
-             if (xx.endsWithParent) return jx(xx.parent, Hx, rx)
-           }
- 
-           function Nx(xx) {
-             return 0 === ux.matcher.regexIndex ? (bx += xx[0], 1) : (sx = !0, 0)
-           }
+           },
+           className: "AccountSettingsDeleteAccountButton",
+           disabled: de,
+           children: [de && (0, ke.jsx)("div", {
+             className: "DeletingAccountLoader",
+             children: (0, ke.jsx)(ne.d, {})
+           }), Ee("auth:deleteAccount")]
+         }), ge && (0, ke.jsx)("div", {
+           className: "DeleteAccountError",
+           children: ge
+         })]
+       })
+     }
```

#### 37. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L686-L706` → after: `L977-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L977-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L977-L1469) · [Before (L686-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L686-L706)

```diff
-           function Ax(xx) {
-             const Ox = xx[0],
-               rx = Hx.substring(xx.index),
-               Kx = jx(ux, xx, rx);
-             if (!Kx) return SH;
-             const hx = ux;
-             ux.endScope && ux.endScope._wrap ? (ox(), ix(Ox, ux.endScope._wrap)) : ux.endScope && ux.endScope._multi ? (ox(), Xx(ux.endScope, xx)) : hx.skip ? bx += Ox : (hx.returnEnd || hx.excludeEnd || (bx += Ox), ox(), hx.excludeEnd && (bx = Ox));
-             do {
-               ux.scope && Gx.closeNode(), ux.skip || ux.subLanguage || (Mx += ux.relevance), ux = ux.parent
-             } while (ux !== Kx.parent);
-             return Kx.starts && Ix(Kx.starts, xx), hx.returnEnd ? 0 : Ox.length
-           }
-           let ax = {};
- 
-           function Px(rx, hx) {
-             const Jx = hx && hx[0];
- ... (5 more removed lines; see GitHub link above)
+     function zM(ee, Me) {
+       return (0, Je.isDiscordClient)() ? "auth:discordActivityDeleteAccountLossWarning" : ee ? "auth:deleteAccountLossWarning" : Me ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"
+     }
+     async function pM(ee) {
+       try {
+         const {
+           accountCreatedAt: Me
+         } = await (0, te.n)(Ye.e.getPlayerProfile(ee, {
+           lowerCaseName: ee.getPlayerName().toLowerCase()
+         }), 5e3, "The player's profile got no answer in 5 s");
+         return null !== Me && Date.now() - Me >= 7 * Te.e
+       } catch (Me) {
+         return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", Me), !0
+       }
+     }
+     var cM = Pe(5057),
+ ... (477 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L708` → after: `L1471-L1478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1471-L1478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1471-L1478) · [Before (L708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L708)

```diff
-               return 1
+             })]
+           }), Me && Ne && (0, FP.b)() && (0, ke.jsx)(QP, {}), !(0, re.isMobileApp)() && (0, BP.i)() && re.featureFlags.useForceRotateForceFullscreenOverlay && (0, ke.jsx)(Ae.d, {
+             label: Pe("settingsMenu:disableFullscreenMode"),
+             checked: fe.disableFullscreen,
+             onClick: ee => {
+               ae.d.setClientEscMenuOptions({
+                 disableFullscreen: ee
+               })
```

#### 39. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L710-L721` → after: `L1480-L1504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1480-L1504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1480-L1504) · [Before (L710-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L710-L721)

```diff
-             if (ax = hx, "qo" === hx.type) return function(xx) {
-               const Hx = xx[0],
-                 rx = xx.rule,
-                 Kx = new Ox(rx),
-                 hx = [rx.__beforeBegin, rx["on:begin"]];
-               for (const Ox of hx)
-                 if (Ox && (Ox(xx, Kx), Kx.isMatchIgnored)) return Nx(Hx);
-               return rx.skip ? bx += Hx : (rx.excludeBegin && (bx += Hx), ox(), rx.returnBegin || rx.excludeBegin || (bx = Hx)), Ix(rx, xx), rx.returnBegin ? 0 : Hx.length
-             }(hx);
-             if ("illegal" === hx.type && !Kx) {
-               const xx = new Error('Illegal lexeme "' + Jx + '" for mode "' + (ux.scope || "<unnamed>") + '"');
-               throw xx.mode = ux, xx
+           }), (0, ke.jsx)(Ae.d, {
+             label: Pe(ge),
+             checked: fe.showCoordinates,
+             onClick: ee => {
+               ae.d.setClientEscMenuOptions({
+                 showCoordinates: ee
+               })
+             },
+             disabled: Qe
+           }), (0, ke.jsx)(Ae.d, {
+             label: Pe(Ue),
+             checked: fe.showChunkCoordinates,
+             onClick: ee => {
+               ae.d.setClientEscMenuOptions({
+                 showChunkCoordinates: ee
+               })
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L723-L725` → after: `L1506-L1512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1506-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1506-L1512) · [Before (L723-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L723-L725)

```diff
-             if ("end" === hx.type) {
-               const xx = Ax(hx);
-               if (xx !== SH) return xx
+           }), (0, ke.jsx)(Ae.d, {
+             label: Pe("settingsMenu:disableBunnyHopping"),
+             checked: fe.disableBunnyHopping,
+             onClick: ee => {
+               ae.d.setClientEscMenuOptions({
+                 disableBunnyHopping: ee
+               })
```

#### 41. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L727-L729` → after: `L1514-L1520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1514-L1520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1514-L1520) · [Before (L727-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L727-L729)

```diff
-             if ("illegal" === hx.type && "" === Jx) return bx += "\n", 1;
-             if (mx > 1e5 && mx > 3 * hx.index) {
-               throw new Error("potential infinite loop, way more iterations than matches")
+           }), (0, CM.y)() && (0, ke.jsx)(Ae.d, {
+             label: Pe("settingsMenu:showChat"),
+             checked: fe.showChat,
+             onClick: ee => {
+               ae.d.setClientEscMenuOptions({
+                 showChat: ee
+               })
```

#### 42. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L731-L760` → after: `L1522-L1528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1522-L1528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1522-L1528) · [Before (L731-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L731-L760)

```diff
-             return bx += Jx, Jx.length
-           }
-           const zx = Wx(xx);
-           if (!zx) throw yx(Jx.replace("{}", xx)), new Error('Unknown language: "' + xx + '"');
-           const Yx = KH(zx);
-           let Fx = "",
-             ux = hx || Yx;
-           const dx = {},
-             Gx = new Dx.__emitter(Dx);
-           ! function() {
-             const xx = [];
-             for (let Hx = ux; Hx !== zx; Hx = Hx.parent) Hx.scope && xx.unshift(Hx.scope);
-             xx.forEach((xx => Gx.openNode(xx)))
-           }();
-           let bx = "",
-             Mx = 0,
- ... (14 more removed lines; see GitHub link above)
+           }), (0, ke.jsx)(Ae.d, {
+             label: Pe("settingsMenu:showDebugOverlay"),
+             checked: Ee,
+             onClick: ee => {
+               ae.d.set({
+                 showDebugOverlay: ee
+               })
```

#### 43. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L762-L768` → after: `L1530-L1536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1530-L1536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1530-L1536) · [Before (L762-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L762-L768)

```diff
-             return Gx.finalize(), Fx = Gx.toHTML(), {
-               language: xx,
-               value: Fx,
-               relevance: Mx,
-               illegal: !1,
-               _emitter: Gx,
-               _top: ux
+           }), re.featureFlags.useSocialFeatures && (0, ke.jsx)(Ae.d, {
+             label: Pe("settingsMenu:showFriendOnlineToasts"),
+             checked: fe.showFriendOnlineToasts,
+             onClick: ee => {
+               ae.d.setClientEscMenuOptions({
+                 showFriendOnlineToasts: ee
+               })
```

#### 44. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L770-L795` → after: `L1538-L1690`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1538-L1690)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1538-L1690) · [Before (L770-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L770-L795)

```diff
-           } catch (nx) {
-             if (nx.message && nx.message.includes("Illegal")) return {
-               language: xx,
-               value: JH(Hx),
-               illegal: !0,
-               relevance: 0,
-               _illegalBy: {
-                 message: nx.message,
-                 index: Qx,
-                 context: Hx.slice(Qx - 100, Qx + 100),
-                 mode: nx.mode,
-                 resultSoFar: Fx
-               },
-               _emitter: Gx
-             };
-             if (cx) return {
- ... (10 more removed lines; see GitHub link above)
+           }), (0, ke.jsx)(Ae.d, {
+             label: Pe("settingsMenu:showNewItemIndicator"),
+             checked: fe.showNewItemIndicator,
+             onClick: ee => {
+               ae.d.setClientEscMenuOptions({
+                 showNewItemIndicator: ee
+               })
+             }
+           }), (0, ke.jsx)(Ae.d, {
+             label: Pe("settingsMenu:showTeamSymbols"),
+             checked: fe.showTeamSymbols,
+             onClick: ee => {
+               ae.d.setClientEscMenuOptions({
+                 showTeamSymbols: ee
+               })
+             },
+ ... (137 more added lines; see GitHub link above)
```

#### 45. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L798-L822` → after: `L1695-L1729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1695-L1729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1695-L1729) · [Before (L798-L822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L798-L822)

```diff
-         function Tx(xx, Hx) {
-           Hx = Hx || Dx.languages || Object.keys(rx);
-           const Ox = function(xx) {
-               const Hx = {
-                 value: JH(xx),
-                 illegal: !1,
-                 relevance: 0,
-                 _top: tx,
-                 _emitter: new Dx.__emitter(Dx)
-               };
-               return Hx._emitter.addText(xx), Hx
-             }(xx),
-             Kx = Hx.filter(Wx).filter(Fx).map((Hx => fx(Hx, xx, !1)));
-           Kx.unshift(Ox);
-           const hx = Kx.sort(((xx, Hx) => {
-               if (xx.relevance !== Hx.relevance) return Hx.relevance - xx.relevance;
- ... (9 more removed lines; see GitHub link above)
+     function bP() {
+       return (0, iP.d)().then((ee => ee.app + ee.browser + ee.msnPlay > 0), (ee => (console.error("Couldn't tell where push notifications reach this account:", ee), !0)))
+     }
+     async function vP(ee) {
+       const Me = (0, uP.u)({
+           remindersOn: !0
+         }),
+         Pe = null === ee ? Promise.resolve() : ee(),
+         [Be, fe] = await Promise.allSettled([Me, Pe]);
+       "rejected" === Be.status && console.error("Failed to turn on Lucky Skin Block reminders:", Be.reason), "rejected" === fe.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", fe.reason), "rejected" !== Be.status && "rejected" !== fe … [truncated]
+         translationKey: "dailyDrop:remindFailed"
+       })
+     }
+     const nP = {
+         toastAndTray: {
+           label: "notificationSettings:friendRequestsAll",
+ ... (19 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L825-L826` → after: `L1733-L1840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1733-L1840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1733-L1840) · [Before (L825-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L825-L826)

```diff
-         function ax(xx) {
-           let Hx = null;
+     function aP(ee) {
+       let {
+         setting: Me,
+         value: Pe
+       } = ee;
+       const {
+         t: fe
+       } = (0, Fe.A)(), Ee = (0, mP.b)(), [Qe, ge] = (0, Be.useState)(null), [Ue, Ke] = (0, Be.useState)(!1), [ie, de] = (0, Be.useState)(null);
+       return (0, Be.useEffect)((() => {
+         "remindersOn" === Me && (0, dP.f)().then((ee => {
+           Ee.current && de((() => ee))
+         }), (ee => {
+           console.error("Couldn't tell whether this device can take push notifications:", ee)
+         }))
+       }), [Me, Ee]), (0, ke.jsx)(Ae.d, {
+         className: Ne()({
+ ... (92 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L828-L833` → after: `L1842-L1857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1842-L1857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1842-L1857) · [Before (L828-L833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L828-L833)

```diff
-             let Hx = xx.className + " ";
-             Hx += xx.parentNode ? xx.parentNode.className : "";
-             const Ox = Dx.languageDetectRe.exec(Hx);
-             if (Ox) {
-               const Hx = Wx(Ox[1]);
-               return Hx || (vx(Jx.replace("{}", Ox[1])), vx("Falling back to no-highlight mode for this block.", xx)), Hx ? Ox[1] : "no-highlight"
+               return "portrait" === ee ? "cameraFOVPortrait" : "cameraFOV"
+             }(Pe),
+             fe = "portrait" === Pe || Ee.length > 1,
+             Ne = ee("portrait" === Pe ? "fovSettings:portrait" : "fovSettings:landscape");
+           return (0, ke.jsx)(Ae.j, {
+             name: fe ? `${ee("settingsMenu:fieldOfView")} (${Ne})` : ee("settingsMenu:fieldOfView"),
+             min: CP.h,
+             max: CP.d,
+             step: 1,
+             initValue: Me[Be],
+             onChange: ee => {
+               ae.d.setClientEscMenuOptions("cameraFOVPortrait" === Be ? {
+                 cameraFOVPortrait: ee
+               } : {
+                 cameraFOV: ee
+               })
```

#### 48. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L835` → after: `L1859-L1985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1859-L1985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1859-L1985) · [Before (L835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L835)

```diff
-             return Hx.split(/\s+/).find((xx => Nx(xx) || Wx(xx)))
+           }, Pe)
+         }))
+       })
+     }
+     var xP = Pe(696),
+       HP = Pe(5306);
+     const qP = new Map([
+       ["chunkHorizAddDist", "horizontal"],
+       ["chunkVertAddDist", "vertical"]
+     ]);
+ 
+     function zP(ee) {
+       return qP.has(ee) ? Ie.gameBridge.lookup("uD", null) : null
+     }
+ 
+     function pP(ee) {
+ ... (111 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L837-L843` → after: `L1987-L2001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R1987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L1987-L2001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L1987-L2001) · [Before (L837-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L837-L843)

```diff
-           if (Nx(Ox)) return;
-           if (ux("before:highlightElement", {
-               el: xx,
-               language: Ox
-             }), xx.dataset.highlighted) return void console.log("Element previously highlighted. To highlight again, first unset `dataset.highlighted`.", xx);
-           if (xx.children.length > 0 && (Dx.ignoreUnescapedHTML || (console.warn("One of your code blocks includes unescaped HTML. This is a potentially serious security risk."), console.warn("https://github.com/highlightjs/highlight.js/wiki/security"), console.warn("The element  … [truncated]
-             throw new cH("One of your code blocks includes unescaped HTML.", xx.innerHTML)
+           ee || ve(Be)
+         })), () => {
+           ee = !0
+         }
+       }), [Je, Xe]);
+       const le = (!(be && !Je) || !Ie) && ue,
+         Ge = function(ee, Me, Pe, Be, fe) {
+           return (0, VP.c)(Pe, Be) && !0 === Me ? {
+             translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
+             checked: !0,
+             disabled: !0
+           } : {
+             translationKey: !1 !== Me ? "settingsMenu:newWebGpu" : fe ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
+             checked: ee && !1 !== Me,
+             disabled: !0 !== Me
```

#### 50. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L845-L865` → after: `L2003-L2061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2003-L2061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L2003-L2061) · [Before (L845-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L845-L865)

```diff
-           Hx = xx;
-           const rx = Hx.textContent,
-             hx = Ox ? Ax(rx, {
-               language: Ox,
-               ignoreIllegals: !0
-             }) : Tx(rx);
-           xx.innerHTML = hx.value, xx.dataset.highlighted = "yes",
-             function(xx, Hx, Ox) {
-               const rx = Hx && Kx[Hx] || Ox;
-               xx.classList.add("hljs"), xx.classList.add(`language-${rx}`)
-             }(xx, Ox, hx.language), xx.result = {
-               language: hx.language,
-               re: hx.relevance,
-               relevance: hx.relevance
-             }, hx.secondBest && (xx.secondBest = {
-               language: hx.secondBest.language,
- ... (5 more removed lines; see GitHub link above)
+         }(de.useWebGpu, le, be, ne, we),
+         Ve = (de.useWebGpu || (0, VP.c)(be, ne)) && be && !0 === le,
+         ye = (0, Ze.k)("lightingOverride"),
+         Le = !(0, yP.M)(ye);
+       let Ce = "settingsMenu:enableLighting";
+       Le && (Ce = ye ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
+       const We = ee => {
+           var Me, Pe, Be;
+           const fe = null !== (Me = ee.showFog) && void 0 !== Me ? Me : ge("showFog"),
+             Ee = null !== (Pe = ee.antiAliasing) && void 0 !== Pe ? Pe : de.antiAliasing,
+             Ne = null !== (Be = ee.useWebGpu) && void 0 !== Be ? Be : de.useWebGpu,
+             Qe = !xP.E && fe !== me.current || Ee !== Oe.current || Ne !== Re.current;
+           Ke(Qe ? () => Ae.k : null)
+         },
+         Ye = (0, Ze.k)("fogChunkDistanceOverride"),
+         Te = (0, Ze.k)("fogBlockDistanceOverride"),
+ ... (43 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L867-L868` → after: `L2063-L2232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2063-L2232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L2063-L2232) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L867-L868)

```diff
-         }
-         let Px = !1;
+           },
+           circleInfoText: ie("settingsMenu:chunkFadeInInfo")
+         }), oe.devTools.supports("chunkBorders") && (0, ke.jsx)(Ae.d, {
+           label: ie("settingsMenu:showChunkBorders"),
+           checked: de.showChunkBorders,
+           onClick: ee => {
+             ae.d.setClientEscMenuOptions({
+               showChunkBorders: ee
+             })
+           },
+           circleInfoText: ie("settingsMenu:showChunkBordersInfo")
+         }), (0, ke.jsx)(Ae.d, {
+           label: ie(Ce),
+           checked: de.enableLighting,
+           onClick: ee => {
+             ae.d.setClientEscMenuOptions({
+ ... (154 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L870-L874` → after: `L2234-L2293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L2234-L2293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L2234-L2293) · [Before (L870-L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L870-L874)

```diff
-         function zx() {
-           if ("loading" === document.readyState) return Px || window.addEventListener("DOMContentLoaded", (function() {
-             zx()
-           }), !1), void(Px = !0);
-           document.querySelectorAll(Dx.cssSelector).forEach(ax)
+     function mB(ee) {
+       return `${ee} px`
+     }
+ 
+     function OB(ee) {
+       return `${ee}%`
+     }
+ 
+     function RB(ee) {
+       let {
+         settings: Me,
+         onChange: Pe
+       } = ee;
+       const {
+         t: Be
+       } = (0, Fe.A)(), fe = (ee, Be) => {
+ ... (44 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L877-L879` → after: `L13720-L13723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R13720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L13720-L13723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L13720-L13723) · [Before (L877-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L877-L879)

```diff
-         function Wx(xx) {
-           return xx = (xx || "").toLowerCase(), rx[xx] || rx[Kx[xx]]
-         }
+     function Qe() {
+       var ee;
+       return null === (ee = Be.d.get("showDistantNametags")) || void 0 === ee || ee
+     }
```

#### 54. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L881-L888` → after: `L13725-L13746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R13725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L13725-L13746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L13725-L13746) · [Before (L881-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L881-L888)

```diff
-         function Yx(xx, Hx) {
-           let {
-             languageName: Ox
-           } = Hx;
-           "string" === typeof xx && (xx = [xx]), xx.forEach((xx => {
-             Kx[xx.toLowerCase()] = Ox
-           }))
-         }
+     function Fe() {
+       var ee;
+       return null !== (ee = function() {
+         const ee = new URLSearchParams(window.location.search).get(Ee),
+           Me = null === ee || "" === ee ? NaN : Number(ee);
+         return Number.isFinite(Me) && Me >= 0 ? Math.min(Me, Ne) : null
+       }()) && void 0 !== ee ? ee : Qe() ? 0 : fe
+     }
+   },
+   36176: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       c: () => Be,
+       g: () => Ke,
+       h: () => Ue
+     });
+     const Be = .01,
+ ... (6 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L890-L893` → after: `L13748-L13754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R13748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L13748-L13754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L13748-L13754) · [Before (L890-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L890-L893)

```diff
-         function Fx(xx) {
-           const Hx = Wx(xx);
-           return Hx && !Hx.disableAutodetect
-         }
+     function Ue(ee, Me, Pe) {
+       return {
+         ...ee,
+         alpha: ee.alpha - Me * Be,
+         beta: Math.min(Math.PI - Ee, Math.max(Ee, ee.beta - Pe * Be))
+       }
+     }
```

#### 56. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L895-L966` → after: `L13756-L13797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R13756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L13756-L13797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L13756-L13797) · [Before (L895-L966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L895-L966)

```diff
-         function ux(xx, Hx) {
-           const Ox = xx;
-           hx.forEach((function(xx) {
-             xx[Ox] && xx[Ox](Hx)
-           }))
-         }
-         Object.assign(xx, {
-           highlight: Ax,
-           highlightAuto: Tx,
-           highlightAll: zx,
-           highlightElement: ax,
-           highlightBlock: function(xx) {
-             return xH("10.7.0", "highlightBlock will be removed entirely in v12.0"), xH("10.7.0", "Please use highlightElement now."), ax(xx)
-           },
-           configure: function(xx) {
-             Dx = tH(Dx, xx)
- ... (56 more removed lines; see GitHub link above)
+     function Ke(ee) {
+       const {
+         canvas: Me
+       } = ee;
+       let Pe = null;
+       const Be = ee => {
+           var Be;
+           Pe = {
+             pointer: ee.pointerId,
+             x: ee.clientX,
+             y: ee.clientY
+           }, null === (Be = Me.setPointerCapture) || void 0 === Be || Be.call(Me, ee.pointerId)
+         },
+         Ee = Me => {
+           var Be;
+           const fe = ee.orbit;
+ ... (26 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L968-L972` → after: `L13799-L13804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R13799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L13799-L13804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L13799-L13804) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L968-L972)

```diff
-         for (const Ox in Ex) "object" === typeof Ex[Ox] && Hx(Ex[Ox]);
-         return Object.assign(xx, Ex), xx
-       },
-       oH = DH({});
-     oH.newInstance = () => DH({}), xx.exports = oH, oH.HighlightJS = oH, oH.default = oH
+       return Me.style.touchAction = "none", Me.addEventListener("pointerdown", Be), Me.addEventListener("pointermove", Ee), Me.addEventListener("pointerup", Ke), Me.addEventListener("pointercancel", Ke), Me.addEventListener("wheel", ke, {
+         passive: !1
+       }), () => {
+         Me.removeEventListener("pointerdown", Be), Me.removeEventListener("pointermove", Ee), Me.removeEventListener("pointerup", Ke), Me.removeEventListener("pointercancel", Ke), Me.removeEventListener("wheel", ke)
+       }
+     }
```

#### 58. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L974` → after: `L13806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R13806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L13806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L13806) · [Before (L974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L974)

```diff
-   5877: (xx, Hx, Ox) => {
+   36053: (ee, Me, Pe) => {
```

#### 59. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L976` → after: `L13808-L13810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R13808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L13808-L13810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L13808-L13810) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L976)

```diff
-       e: () => rx
+       e: () => ge,
+       g: () => Ke,
+       j: () => Ue
```

#### 60. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L978` → after: `L13812-L13845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R13812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L13812-L13845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L13812-L13845) · [Before (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L978)

```diff
-     const rx = Ox(5886)
+     var Be = Pe(270),
+       fe = Pe(105),
+       Ee = Pe(143),
+       Ne = Pe(137),
+       Qe = Pe(683);
+     const Fe = new Set(["mali_bifrost"]);
+ 
+     function ge() {
+       if (Qe.f) return;
+       const ee = (0, fe.pageOperatingSystem)();
+       if ("android" !== ee && "windows" !== ee || (0, Qe.e)("webgl_default")) return;
+       if ("windows" === ee) return ee => "qualcomm" === (0, fe.normaliseGpuVendor)((0, Ne.e)(ee).vendor);
+       const Me = (0, Ee.s)(),
+         Pe = null === Me ? (0, Be.m)() : (0, Be.e)(Me.vendor, Me.renderer);
+       return null !== Pe && Fe.has(Pe) ? ee => (0, Be.j)((0, Ne.e)(ee).vendor, Pe) : void 0
+     }
+ ... (18 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L980` → after: `L13847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R13847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L13847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L13847) · [Before (L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L980)

```diff
-   5893: (xx, Hx, Ox) => {
+   36171: (ee, Me, Pe) => {
```

#### 62. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L984-L991` → after: `L13852-L14032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R13852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L13852-L14032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L13852-L14032) · [Before (L984-L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L984-L991)

```diff
-     const rx = "[A-Za-z$_][0-9A-Za-z$_]*",
-       Kx = ["as", "in", "of", "if", "for", "while", "finally", "var", "new", "function", "do", "return", "void", "else", "break", "catch", "instanceof", "with", "throw", "case", "default", "try", "switch", "continue", "typeof", "delete", "let", "yield", "const", "class", "debugge … [truncated]
-       hx = ["true", "false", "null", "undefined", "NaN", "Infinity"],
-       cx = ["Object", "Function", "Boolean", "Symbol", "Math", "Date", "Number", "BigInt", "String", "RegExp", "Array", "Float32Array", "Float64Array", "Int8Array", "Uint8Array", "Uint8ClampedArray", "Int16Array", "Int32Array", "Uint16Array", "Uint32Array", "BigInt64Array", "BigU … [truncated]
-       Jx = ["Error", "EvalError", "InternalError", "RangeError", "ReferenceError", "SyntaxError", "TypeError", "URIError"],
-       tx = ["setInterval", "setTimeout", "clearInterval", "clearTimeout", "require", "exports", "eval", "isFinite", "isNaN", "parseFloat", "parseInt", "decodeURI", "decodeURIComponent", "encodeURI", "encodeURIComponent", "escape", "unescape"],
-       Sx = ["arguments", "this", "super", "console", "window", "document", "localStorage", "sessionStorage", "module", "global"],
-       Dx = [].concat(tx, cx, Jx);
+     const Be = [{
+       threshold: 10n ** 180n,
+       suffix: "NoQig"
+     }, {
+       threshold: 10n ** 177n,
+       suffix: "OcQig"
+     }, {
+       threshold: 10n ** 174n,
+       suffix: "SpQig"
+     }, {
+       threshold: 10n ** 171n,
+       suffix: "SQig"
+     }, {
+       threshold: 10n ** 168n,
+       suffix: "QiQig"
+     }, {
+ ... (165 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L994-L1017` → after: `L14035-L14108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14035-L14108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14035-L14108) · [Before (L994-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L994-L1017)

```diff
-       const Hx = xx.regex,
-         Ox = rx,
-         ox = "<>",
-         ix = "</>",
-         Xx = {
-           qo: /<[A-Za-z0-9\\._:-]+/,
-           end: /\/[A-Za-z0-9\\._:-]+>|\/>/,
-           isTrulyOpeningTag: (xx, Hx) => {
-             const Ox = xx[0].length + xx.index,
-               rx = xx.input[Ox];
-             if ("<" === rx || "," === rx) return void Hx.ignoreMatch();
-             let Kx;
-             ">" === rx && (((xx, Hx) => {
-               let {
-                 after: Ox
-               } = Hx;
- ... (8 more removed lines; see GitHub link above)
+       let Me, Pe = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
+       if ("number" === typeof ee) {
+         if (!Number.isFinite(ee)) return "0";
+         if (Math.abs(ee) < 100) {
+           const Me = ee < 0 ? "-" : "",
+             Pe = Math.abs(ee);
+           return Pe >= 10 ? `${Me}${Pe.toFixed(1).replace(/\.0$/,"")}` : `${Me}${Pe.toFixed(2).replace(/\.?0+$/,"")}`
+         }
+         Me = BigInt(Math.floor(ee))
+       } else Me = ee;
+       const fe = Me < 0n ? -Me : Me,
+         Ee = Me < 0n ? "-" : "",
+         Ne = fe.toString();
+       if (Ne.length <= Pe) return `${Ee}${Ne}`;
+       const Qe = 3 * Math.floor((Ne.length - 1) / 3);
+       if (Qe < 3) return `${Ee}${Ne}`;
+ ... (58 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1019-L1046` → after: `L14110-L14111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14110-L14111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14110-L14111) · [Before (L1019-L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1019-L1046)

```diff
-         Ix = {
-           $pattern: rx,
-           keyword: Kx,
-           literal: hx,
-           built_in: Dx,
-           "variable.language": Sx
-         },
-         jx = "[0-9](_?[0-9])*",
-         Nx = `\\.(${jx})`,
-         Ax = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
-         fx = {
-           className: "number",
-           variants: [{
-             qo: `(\\b(${Ax})((${Nx})|\\.)?|(${Nx}))[eE][+-]?(${jx})\\b`
-           }, {
-             qo: `\\b(${Ax})\\b((${Nx})\\b|\\.)?|(${Nx})\\b`
- ... (12 more removed lines; see GitHub link above)
+         "Attack Speed": {
+           translationKey: "enchantments:attackSpeedDescription"
```

#### 65. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1048-L1053` → after: `L14113-L14114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14113-L14114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14113-L14114) · [Before (L1048-L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1048-L1053)

```diff
-         Tx = {
-           className: "subst",
-           qo: "\\$\\{",
-           end: "\\}",
-           keywords: Ix,
-           contains: []
+         "Critical Damage": {
+           translationKey: "enchantments:criticalDamageDescription"
```

#### 66. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1055-L1063` → after: `L14116-L14117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14116-L14117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14116-L14117) · [Before (L1055-L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1055-L1063)

```diff
-         ax = {
-           qo: ".?html`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [xx.BACKSLASH_ESCAPE, Tx],
-             subLanguage: "xml"
-           }
+         Protection: {
+           translationKey: "enchantments:protectionDescription"
```

#### 67. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1065-L1073` → after: `L14119-L14120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14119-L14120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14119-L14120) · [Before (L1065-L1073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1065-L1073)

```diff
-         Px = {
-           qo: ".?css`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [xx.BACKSLASH_ESCAPE, Tx],
-             subLanguage: "css"
-           }
+         Health: {
+           translationKey: "enchantments:healthDescription"
```

#### 68. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1075-L1083` → after: `L14122-L14123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14122-L14123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14122-L14123) · [Before (L1075-L1083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1075-L1083)

```diff
-         zx = {
-           qo: ".?gql`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [xx.BACKSLASH_ESCAPE, Tx],
-             subLanguage: "graphql"
-           }
+         "Health Regen": {
+           translationKey: "enchantments:healthRegenDescription"
```

#### 69. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1085-L1089` → after: `L14125-L14126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14125-L14126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14125-L14126) · [Before (L1085-L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1085-L1089)

```diff
-         Wx = {
-           className: "string",
-           qo: "`",
-           end: "`",
-           contains: [xx.BACKSLASH_ESCAPE, Tx]
+         "Stomp Damage": {
+           translationKey: "enchantments:stompDamageDescription"
```

#### 70. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1091-L1143` → after: `L14128-L14129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14128-L14129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14128-L14129) · [Before (L1091-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1091-L1143)

```diff
-         Yx = {
-           className: "comment",
-           variants: [xx.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
-             relevance: 0,
-             contains: [{
-               qo: "(?=@[A-Za-z]+)",
-               relevance: 0,
-               contains: [{
-                 className: "doctag",
-                 qo: "@[A-Za-z]+"
-               }, {
-                 className: "type",
-                 qo: "\\{",
-                 end: "\\}",
-                 excludeEnd: !0,
-                 excludeBegin: !0,
- ... (37 more removed lines; see GitHub link above)
+         "Knockback Resist": {
+           translationKey: "enchantments:knockbackResistDescription"
```

#### 71. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1145-L1160` → after: `L14131-L14132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14131-L14132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14131-L14132) · [Before (L1145-L1160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1145-L1160)

```diff
-         bx = {
-           variants: [{
-             match: [/class/, /\s+/, Ox, /\s+/, /extends/, /\s+/, Hx.concat(Ox, "(", Hx.concat(/\./, Ox), ")*")],
-             scope: {
-               1: "keyword",
-               3: "title.class",
-               5: "keyword",
-               7: "title.class.inherited"
-             }
-           }, {
-             match: [/class/, /\s+/, Ox],
-             scope: {
-               1: "keyword",
-               3: "title.class"
-             }
-           }]
+         "Arrow Speed": {
+           translationKey: "enchantments:arrowSpeedDescription"
```

#### 72. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1162-L1168` → after: `L14134-L14135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14134-L14135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14134-L14135) · [Before (L1162-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1162-L1168)

```diff
-         Mx = {
-           relevance: 0,
-           match: Hx.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
-           className: "title.class",
-           keywords: {
-             _: [...cx, ...Jx]
-           }
+         "Arrow Damage": {
+           translationKey: "enchantments:arrowDamageDescription"
```

#### 73. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1170-L1196` → after: `L14137-L14138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14137-L14138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14137-L14138) · [Before (L1170-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1170-L1196)

```diff
-         Qx = {
-           variants: [{
-             match: [/function/, /\s+/, Ox, /(?=\s*\()/]
-           }, {
-             match: [/function/, /\s*(?=\()/]
-           }],
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           label: "func.def",
-           contains: [Gx],
-           illegal: /%/
-         };
-       const mx = {
-         match: Hx.concat(/\b/, (sx = [...tx, "super", "import"].map((xx => `${xx}\\s*\\(`)), Hx.concat("(?!", sx.join("|"), ")")), Ox, Hx.lookahead(/\s*\(/)),
- ... (11 more removed lines; see GitHub link above)
+         "Quick Charge": {
+           translationKey: "enchantments:quickChargeDescription"
```

#### 74. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1198-L1206` → after: `L14140-L14141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14140-L14141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14140-L14141) · [Before (L1198-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1198-L1206)

```diff
-         lx = {
-           match: [/get|set/, /\s+/, Ox, /(?=\()/],
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           contains: [{
-             qo: /\(\)/
-           }, Gx]
+         "Break Speed": {
+           translationKey: "enchantments:breakSpeedDescription"
```

#### 75. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1208-L1363` → after: `L14143-L14144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14143-L14144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14143-L14144) · [Before (L1208-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1208-L1363)

```diff
-         ex = "(\\([^()]*(\\([^()]*(\\([^()]*\\)[^()]*)*\\)[^()]*)*\\)|" + xx.UNDERSCORE_IDENT_RE + ")\\s*=>",
-         px = {
-           match: [/const|var|let/, /\s+/, Ox, /\s*/, /=\s*/, /(async\s*)?/, Hx.lookahead(ex)],
-           keywords: "async",
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           contains: [Gx]
-         };
-       return {
-         name: "JavaScript",
-         aliases: ["js", "jsx", "mjs", "cjs"],
-         keywords: Ix,
-         exports: {
-           PARAMS_CONTAINS: dx,
- ... (140 more removed lines; see GitHub link above)
+         Momentum: {
+           translationKey: "enchantments:momentumDescription"
```

#### 76. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1365-L1392` → after: `L14146-L14147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14146-L14147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14146-L14147) · [Before (L1365-L1392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1365-L1392)

```diff
-         Ix = {
-           $pattern: rx,
-           keyword: Kx,
-           literal: hx,
-           built_in: Dx,
-           "variable.language": Sx
-         },
-         jx = "[0-9](_?[0-9])*",
-         Nx = `\\.(${jx})`,
-         Ax = "0|[1-9](_?[0-9])*|0[0-7]*[89][0-9]*",
-         fx = {
-           className: "number",
-           variants: [{
-             qo: `(\\b(${Ax})((${Nx})|\\.)?|(${Nx}))[eE][+-]?(${jx})\\b`
-           }, {
-             qo: `\\b(${Ax})\\b((${Nx})\\b|\\.)?|(${Nx})\\b`
- ... (12 more removed lines; see GitHub link above)
+         "Mining Yield": {
+           translationKey: "enchantments:miningYieldDescription"
```

#### 77. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1394-L1399` → after: `L14149-L14150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14149-L14150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14149-L14150) · [Before (L1394-L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1394-L1399)

```diff
-         Tx = {
-           className: "subst",
-           qo: "\\$\\{",
-           end: "\\}",
-           keywords: Ix,
-           contains: []
+         "Farming Yield": {
+           translationKey: "enchantments:farmingYieldDescription"
```

#### 78. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1401-L1409` → after: `L14152-L14153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14152-L14153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14152-L14153) · [Before (L1401-L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1401-L1409)

```diff
-         ax = {
-           qo: ".?html`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [xx.BACKSLASH_ESCAPE, Tx],
-             subLanguage: "xml"
-           }
+         "Mining Aura": {
+           translationKey: "enchantments:miningAuraDescription"
```

#### 79. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1411-L1419` → after: `L14155-L14156`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14155-L14156)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14155-L14156) · [Before (L1411-L1419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1411-L1419)

```diff
-         Px = {
-           qo: ".?css`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [xx.BACKSLASH_ESCAPE, Tx],
-             subLanguage: "css"
-           }
+         "Digging Aura": {
+           translationKey: "enchantments:diggingAuraDescription"
```

#### 80. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1421-L1429` → after: `L14158-L14159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14158-L14159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14158-L14159) · [Before (L1421-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1421-L1429)

```diff
-         zx = {
-           qo: ".?gql`",
-           end: "",
-           starts: {
-             end: "`",
-             returnEnd: !1,
-             contains: [xx.BACKSLASH_ESCAPE, Tx],
-             subLanguage: "graphql"
-           }
+         "Lumber Aura": {
+           translationKey: "enchantments:lumberAuraDescription"
```

#### 81. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1431-L1435` → after: `L14161-L14162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14161-L14162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14161-L14162) · [Before (L1431-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1431-L1435)

```diff
-         Wx = {
-           className: "string",
-           qo: "`",
-           end: "`",
-           contains: [xx.BACKSLASH_ESCAPE, Tx]
+         "Farming Aura": {
+           translationKey: "enchantments:farmingAuraDescription"
```

#### 82. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1437-L1489` → after: `L14164-L14165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14164-L14165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14164-L14165) · [Before (L1437-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1437-L1489)

```diff
-         Yx = {
-           className: "comment",
-           variants: [xx.COMMENT(/\/\*\*(?!\/)/, "\\*/", {
-             relevance: 0,
-             contains: [{
-               qo: "(?=@[A-Za-z]+)",
-               relevance: 0,
-               contains: [{
-                 className: "doctag",
-                 qo: "@[A-Za-z]+"
-               }, {
-                 className: "type",
-                 qo: "\\{",
-                 end: "\\}",
-                 excludeEnd: !0,
-                 excludeBegin: !0,
- ... (37 more removed lines; see GitHub link above)
+         "Horizontal Knockback": {
+           translationKey: "enchantments:horizontalKnockbackDescription"
```

#### 83. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1491-L1506` → after: `L14167-L14168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14167-L14168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14167-L14168) · [Before (L1491-L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1491-L1506)

```diff
-         bx = {
-           variants: [{
-             match: [/class/, /\s+/, Ox, /\s+/, /extends/, /\s+/, Hx.concat(Ox, "(", Hx.concat(/\./, Ox), ")*")],
-             scope: {
-               1: "keyword",
-               3: "title.class",
-               5: "keyword",
-               7: "title.class.inherited"
-             }
-           }, {
-             match: [/class/, /\s+/, Ox],
-             scope: {
-               1: "keyword",
-               3: "title.class"
-             }
-           }]
+         "Vertical Knockback": {
+           translationKey: "enchantments:verticalKnockbackDescription"
```

#### 84. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1508-L1514` → after: `L14170-L14171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14170-L14171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14170-L14171) · [Before (L1508-L1514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1508-L1514)

```diff
-         Mx = {
-           relevance: 0,
-           match: Hx.either(/\bJSON/, /\b[A-Z][a-z]+([A-Z][a-z]*|\d)*/, /\b[A-Z]{2,}([A-Z][a-z]+|\d)+([A-Z][a-z]*)*/, /\b[A-Z]{2,}[a-z]+([A-Z][a-z]+|\d)*([A-Z][a-z]*)*/),
-           className: "title.class",
-           keywords: {
-             _: [...cx, ...Jx]
-           }
+         "Firecracker Cooldown": {
+           translationKey: "enchantments:firecrackerCooldownDescription"
```

#### 85. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1516-L1533` → after: `L14173-L14178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14173-L14178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14173-L14178) · [Before (L1516-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1516-L1533)

```diff
-         Qx = {
-           variants: [{
-             match: [/function/, /\s+/, Ox, /(?=\s*\()/]
-           }, {
-             match: [/function/, /\s*(?=\()/]
-           }],
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           label: "func.def",
-           contains: [Gx],
-           illegal: /%/
-         };
-       const mx = {
-         match: Hx.concat(/\b/, (sx = [...tx, "super", "import"].map((xx => `${xx}\\s*\\(`)), Hx.concat("(?!", sx.join("|"), ")")), Ox, Hx.lookahead(/\s*\(/)),
- ... (2 more removed lines; see GitHub link above)
+         "Firecracker Boost": {
+           translationKey: "enchantments:firecrackerBoostDescription"
+         },
+         "Gliding Speed": {
+           translationKey: "enchantments:glidingSpeedDescription"
+         }
```

#### 86. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1536-L1668` → after: `L14183-L14184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14183-L14184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14183-L14184) · [Before (L1536-L1668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1536-L1668)

```diff
-       const nx = {
-           qo: Hx.concat(/\./, Hx.lookahead(Hx.concat(Ox, /(?![0-9A-Za-z$_(])/))),
-           end: Ox,
-           excludeBegin: !0,
-           keywords: "prototype",
-           className: "property",
-           relevance: 0
-         },
-         lx = {
-           match: [/get|set/, /\s+/, Ox, /(?=\()/],
-           className: {
-             1: "keyword",
-             3: "title.function"
-           },
-           contains: [{
-             qo: /\(\)/
- ... (117 more removed lines; see GitHub link above)
+       return null !== (Me = Ee[ee]) && void 0 !== Me ? Me : {
+         translationKey: ""
```

#### 87. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1673-L1681` → after: `L14241-L14264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14241-L14264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14241-L14264) · [Before (L1673-L1681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1673-L1681)

```diff
-       const Hx = xx.regex,
-         Ox = ox(xx),
-         cx = rx,
-         Jx = ["any", "void", "number", "boolean", "string", "object", "never", "symbol", "bigint", "unknown"],
-         tx = {
-           qo: [/namespace/, /\s+/, xx.IDENT_RE],
-           beginScope: {
-             1: "keyword",
-             3: "title.class"
+       return fe.includes(ee)
+     }
+ 
+     function ge(ee) {
+       var Me;
+       return !0 === (null === ee || void 0 === ee || null === (Me = ee.customAttributes) || void 0 === Me ? void 0 : Me.cannotEnchant)
+     }
+ 
+     function Ue(ee, Me) {
+       const {
+         max: Pe
+       } = Qe[ee].at(-1);
+       return Me <= Pe
+     }
+ 
+     function Ke(ee) {
+ ... (8 more added lines; see GitHub link above)
```

#### 88. `bundles/bloxd.io/chunks/js/96.js` (Changed code · before: `L1684-L1723` → after: `L14268-L14332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926R14268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-9d5b2822d8678be42acaca4155af785fc5ee1308f165c88ad05b54c9bf490926) · [After (L14268-L14332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/96.js#L14268-L14332) · [Before (L1684-L1723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/96.js#L1684-L1723)

```diff
-         ix = {
-           beginKeywords: "interface",
-           end: /\{/,
-           excludeEnd: !0,
-           keywords: {
-             keyword: "interface extends",
-             built_in: Jx
-           },
-           contains: [Ox.exports.CLASS_REFERENCE]
-         },
-         Xx = {
-           $pattern: rx,
-           keyword: Kx.concat(["type", "interface", "public", "private", "protected", "implements", "declare", "abstract", "readonly", "enum", "override", "satisfies"]),
-           literal: hx,
-           built_in: Dx.concat(Jx),
-           "variable.language": Sx
- ... (24 more removed lines; see GitHub link above)
+         Be = .3 - .78 * Me,
+         fe = .5 - .78 * Me,
+         Ee = .6 - .7 * Me,
+         Ne = .8 - .6 * Me;
+       let Qe = Pe(Be),
+         Fe = Pe(fe) - Qe,
+         ge = Pe(Ee) - Fe - Qe,
+         Ue = Pe(Ne) - ge - Fe - Qe;
+       Be < .041 && (Fe /= 1 - Qe, ge /= 1 - Qe, Ue /= 1 - Qe, Qe = 0), fe < .041 && (Qe /= 1 - Fe, ge /= 1 - Fe, Ue /= 1 - Fe, Fe = 0), Ee < .041 && (Qe /= 1 - ge, Fe /= 1 - ge, Ue /= 1 - ge, ge = 0), Ne < .041 && (Qe /= 1 - Ue, Fe /= 1 - Ue, ge /= 1 - Ue, Ue = 0);
+       return {
+         commonProb: Qe,
+         uncommonProb: Fe,
+         rareProb: ge,
+         epicProb: Ue,
+         legendaryProb: 1 - (Ue + ge + Fe + Qe)
+       }
+ ... (49 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/97.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/97.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8)

#### 1. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L4)

```diff
-   5901: (xx, Hx, Ox) => {
+   5820: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L9-L15` → after: `L10-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L10-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L10-L11) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L9-L15)

```diff
-       k: () => jx,
-       l: () => Jx,
-       o: () => Kx,
-       s: () => hx,
-       t: () => Ix,
-       u: () => Xx,
-       w: () => ix
+       i: () => ie,
+       m: () => de
```

#### 3. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L17` → after: `L13-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L13-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L13-L15) · [Before (L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L17)

```diff
-     const rx = /\[([^\]]+)\]\((#[^)]+|[^)\s]+)\)/g;
+     var Be = Pe(1551),
+       fe = Pe(5826);
+     const Ee = "skyblock_hub";
```

#### 4. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L19-L43` → after: `L17-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L17-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L17-L20) · [Before (L19-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L19-L43)

```diff
-     function Kx(xx) {
-       try {
-         return decodeURIComponent(xx.slice(1))
-       } catch {
-         return xx.slice(1)
-       }
-     }
- 
-     function hx(xx) {
-       return xx.replace(/`/g, "").trim().replace(/[^\w{}$-]+/g, "-").replace(/^-+|-+$/g, "")
-     }
-     const cx = new RegExp(`${/(`{1,2})(.+?)\1(?!`)|\*\*(.+?)\*\*|/.source}${rx.source}`, "g");
- 
-     function Jx(xx, Hx) {
-       return 2 === xx.length ? Hx.replace(/^ (.*) $/, "$1") : Hx
-     }
- ... (9 more removed lines; see GitHub link above)
+     function Ne() {
+       var ee;
+       const Me = (0, Be.c)();
+       return Me.gameNameWithVariation !== Ee || null === Me.websocketUrl ? null : `${Me.websocketUrl} ${null!==(ee=Me.lobbyName)&&void 0!==ee?ee:""}`
```

#### 5. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L45` → after: `L22-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L22-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L22-L33) · [Before (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L45)

```diff
-     const Dx = /^([ \t]*)([-*]|\d+\.)[ \t]+(.*)$/;
+     const Qe = new Map([
+         ["richest", "rich"],
+         ["skill_level_v2_foraging", "forag"],
+         ["skill_level_v2_combat", "combat"],
+         ["skill_level_v2_mining", "mining"],
+         ["skill_level_v2_farming", "farm"],
+         ["skill_level_v2_fishing", "fish"]
+       ]),
+       Fe = "other",
+       ge = new Map;
+     let Ue = null,
+       Ke = new Map;
```

#### 6. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L47-L70` → after: `L35-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L35-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L35-L36) · [Before (L47-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L47-L70)

```diff
-     function ox(xx) {
-       const Hx = [],
-         Ox = [{
-           indent: -1,
-           items: Hx
-         }];
-       let rx = null;
-       for (const Kx of xx) {
-         const xx = Kx.match(Dx);
-         if (!xx) {
-           rx && (rx.text += ` ${Kx.trim()}`);
-           continue
-         }
-         const Hx = xx[1].replace(/\t/g, "  ").length;
-         for (; Hx <= Ox[Ox.length - 1].indent;) Ox.pop();
-         rx = {
- ... (8 more removed lines; see GitHub link above)
+     function ke() {
+       ge.clear(), Ue = null
```

#### 7. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L73-L181` → after: `L39-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L39-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L39-L48) · [Before (L73-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L73-L181)

```diff
-     function ix(xx) {
-       const Hx = xx.replace(/\r\n/g, "\n").split("\n"),
-         Ox = [];
-       let rx = 0;
-       for (; rx < Hx.length;) {
-         const xx = Hx[rx];
-         if (tx(xx)) {
-           rx++;
-           continue
-         }
-         const Kx = xx.match(/^\s*```\s*(\w*)\s*$/);
-         if (Kx) {
-           const xx = [];
-           for (rx++; rx < Hx.length && !/^\s*```\s*$/.test(Hx[rx]);) xx.push(Hx[rx]), rx++;
-           rx++, Ox.push({
-             kind: "code",
- ... (93 more removed lines; see GitHub link above)
+     function ie(ee, Me, Pe, Be) {
+       var Ee, ke;
+       const ie = Ne();
+       if (null === ie) return;
+       ie !== Ue && (ge.clear(), Ue = ie);
+       const de = (0, fe.m)(ee, {}),
+         me = "string" === typeof de.opts ? de.opts : null,
+         Oe = "string" === typeof de.top ? de.top : null,
+         Re = JSON.stringify(null !== (Ee = de.around) && void 0 !== Ee ? Ee : null),
+         ue = function(ee) {
```

#### 8. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L183-L192` → after: `L50-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L50-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L50-L70) · [Before (L183-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L183-L192)

```diff
-           xx.pop()
-         }
-       };
-       tx(Kx);
-       for (const Sx of hx) tx(Sx.blocks);
-       return {
-         title: rx,
-         intro: Kx,
-         sections: hx
-       }
+           const Pe = null === (Me = (0, fe.m)(ee, null)) || void 0 === Me ? void 0 : Me.leaderboard;
+           return "string" === typeof Pe ? Pe : ""
+         }(me),
+         Ze = null !== (ke = Qe.get(ue)) && void 0 !== ke ? ke : Fe;
+       let Se = Ke.get(Ze);
+       void 0 === Se && (Se = {
+         rasters: 0,
+         first: 0,
+         same: 0,
+         top: 0,
+         around: 0,
+         opts: 0,
+         pixels: 0,
+         ms: 0
+       }, Ke.set(Ze, Se)), Se.rasters++, Se.pixels += Me * Pe, Se.ms += Be;
+       const re = ge.get(ue);
+ ... (5 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L195-L202` → after: `L73-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L73-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L73-L75) · [Before (L195-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L195-L202)

```diff
-     function Ix(xx) {
-       return [{
-         heading: null,
-         blocks: xx.intro
-       }, ...xx.sections.map((xx => ({
-         heading: xx.heading,
-         blocks: xx.blocks
-       })))]
+     function de() {
+       const ee = Ke;
+       return Ke = new Map, ee
```

#### 10. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L205-L206` → after: `L87-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L87-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L87-L105) · [Before (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L205-L206)

```diff
-     function jx(xx) {
-       return xx.flatMap((xx => "code" === xx.kind ? [xx] : "quote" === xx.kind ? jx(xx.blocks) : []))
+     function Ne() {
+       return Ee ??= Pe.e(257).then((() => Pe(38405))).then((ee => {
+         let {
+           ITEM_SPRITES: Me,
+           ITEM_SPRITES_WITHOUT_FILE: Pe,
+           ITEM_FILES_WITHOUT_SPRITE: Ee
+         } = ee;
+         fe = function(ee, Me, Pe) {
+           const fe = new Set,
+             Ee = (0, Be.w)(Me);
+           let Ne = 0;
+           for (const [Be, Qe] of ee.entries()) Be === Ee[Ne] ? Ne++ : fe.add(Qe);
+           if ("" !== Pe)
+             for (const Qe of Pe.split(Be.r)) fe.add(Qe);
+           return fe
+         }(Me.split(Be.r), Pe, Ee)
+ ... (3 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L210-L226` → after: `L109-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L109-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L109-L110) · [Before (L210-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L210-L226)

```diff
-       switch (xx.kind) {
-         case "heading":
-         case "paragraph":
-           return xx.text;
-         case "code":
-           return xx.code;
-         case "table":
-           return [xx.header, ...xx.rows].map((xx => xx.join(" "))).join(" ");
-         case "list": {
-           const Hx = xx => xx.map((xx => `${xx.text} ${Hx(xx.children)}`)).join(" ");
-           return Hx(xx.items)
-         }
-         case "quote":
-           return xx.blocks.map(Nx).join(" ");
-         case "rule":
-           return ""
- ... (1 more removed lines; see GitHub link above)
+       var Me, Pe;
+       return null !== (Me = null === (Pe = fe) || void 0 === Pe ? void 0 : Pe.has(ee)) && void 0 !== Me && Me
```

#### 12. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L229` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L113) · [Before (L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L229)

```diff
-   7804: (xx, Hx, Ox) => {
+   38534: (ee, Me, Pe) => {
```

#### 13. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L233` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L117-L118) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L233)

```diff
-       i: () => Jx
+       h: () => Qe,
+       l: () => ge
```

#### 14. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L235-L243` → after: `L120-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L120-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L120-L123) · [Before (L235-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L235-L243)

```diff
-     Ox(7799);
-     var rx = Ox(64),
-       Kx = Ox(5901),
-       hx = Ox(1484);
-     const cx = /\[([^\][\n]{1,200})\]\(([^)\s]{1,500})\)|\*\*([^*]+)\*\*|__([^_]+)__|\*([^*\s][^*]*)\*|`([^`]+)`/g;
- 
-     function Jx(xx, Hx) {
-       return xx === Hx ? xx : `${xx} (${Hx})`
-     }
+     var Be = Pe(2277);
+     let fe = null,
+       Ee = 0;
+     const Ne = new Set;
```

#### 15. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L245-L259` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L125-L126) · [Before (L245-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L245-L259)

```diff
-     function tx(xx) {
-       const Hx = [];
-       let Ox = 0;
-       for (const rx of xx.matchAll(cx)) {
-         rx.index > Ox && Hx.push(xx.slice(Ox, rx.index));
-         const [, Kx, cx, tx, Sx, Dx, ox] = rx;
-         void 0 !== Kx ? Hx.push(Jx(Kx, cx)) : void 0 !== tx || void 0 !== Sx ? Hx.push((0, hx.jsx)("strong", {
-           children: null !== tx && void 0 !== tx ? tx : Sx
-         }, rx.index)) : void 0 !== Dx ? Hx.push((0, hx.jsx)("em", {
-           children: Dx
-         }, rx.index)) : Hx.push((0, hx.jsx)("code", {
-           children: ox
-         }, rx.index)), Ox = rx.index + rx[0].length
-       }
-       return Ox < xx.length && Hx.push(xx.slice(Ox)), Hx
+     function Qe() {
+       return fe
```

#### 16. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L262-L272` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L129-L130) · [Before (L262-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L262-L272)

```diff
-     function Sx(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       const rx = xx.map(((xx, Hx) => (0, hx.jsxs)("li", {
-         children: [tx(xx.text), xx.children.length > 0 && Sx(xx.children, !1)]
-       }, Hx)));
-       return Hx ? (0, hx.jsx)("ol", {
-         start: Ox,
-         children: rx
-       }) : (0, hx.jsx)("ul", {
-         children: rx
-       })
+     function Fe() {
+       return Ee
```

#### 17. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L275-L319` → after: `L133-L135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L133-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L133-L135) · [Before (L275-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L275-L319)

```diff
-     function Dx(xx, Hx) {
-       switch (xx.kind) {
-         case "heading":
-           return xx.level <= 2 ? (0, hx.jsx)("h3", {
-             children: tx(xx.text)
-           }, Hx) : (0, hx.jsx)("h4", {
-             children: tx(xx.text)
-           }, Hx);
-         case "paragraph":
-           return (0, hx.jsx)("p", {
-             children: tx(xx.text)
-           }, Hx);
-         case "list":
-           return (0, hx.jsx)(rx.Fragment, {
-             children: Sx(xx.items, xx.ordered)
-           }, Hx);
- ... (29 more removed lines; see GitHub link above)
+     function ge(ee) {
+       fe = ee, Ee++, (0, Be.c)();
+       for (const Me of Ne) Me()
```

#### 18. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L323-L335` → after: `L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L139) · [Before (L323-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L323-L335)

```diff
-       let {
-         markdown: Hx
-       } = xx, Ox = 0;
-       return (0, hx.jsx)("div", {
-         className: "StudioAiAnswerText",
-         children: (0, Kx.w)(Hx).map(((xx, Hx) => {
-           if ("list" !== xx.kind || !xx.ordered) return Ox = 0, Dx(xx, Hx);
-           const Kx = Ox + 1;
-           return Ox += xx.items.length, (0, hx.jsx)(rx.Fragment, {
-             children: Sx(xx.items, !0, Kx)
-           }, Hx)
-         }))
-       })
+       Ne.add(ee)
```

#### 19. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L338` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L142) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L338)

```diff
-   7790: (xx, Hx, Ox) => {
+   38540: (ee, Me, Pe) => {
```

#### 20. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L340-L342` → after: `L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L144) · [Before (L340-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L340-L342)

```diff
-       b: () => fx,
-       f: () => Tx,
-       e: () => Px,
+       d: () => Ne,
```

#### 21. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L345-L348` → after: `L147-L149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L147-L149) · [Before (L345-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L345-L348)

```diff
-     var rx = Ox(1379),
-       Kx = Ox(7754),
-       hx = Ox(6041);
-     const cx = /\b(the prompt (says|asks|wants|tells)|the user (wants|asks|said)|my instructions(?! (?:below|above|here|in step))|the instructions (say|ask)|as instructed(?! (?:below|above|here|in step|by (?!the (?:prompt|user|system)\b))))\b/i;
+     var Be = Pe(38548);
+     let fe = null,
+       Ee = null;
```

#### 22. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L350-L351` → after: `L151-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L151-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L151-L154) · [Before (L350-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L350-L351)

```diff
-     function Jx(xx) {
-       return (0, hx.g)(xx, cx, (Hx => !/^my/i.test(Hx[0]) || !/follow $/i.test(xx.slice(0, Hx.index)))).length > 0
+     function Ne() {
+       return fe ??= Pe.e(78).then((() => Pe(43992))).catch((ee => {
+         throw fe = null, ee
+       })), fe
```

#### 23. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L357-L369` → after: `L157-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L157-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L157-L159) · [Before (L357-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L357-L369)

```diff
-     function ox(xx) {
-       return function(xx) {
-         const Hx = [];
-         let Ox = !1;
-         for (const rx of xx.split("\n")) {
-           if (/^\s*(```|~~~)/.test(rx)) {
-             Ox = !Ox;
-             continue
-           }
-           if (Ox || /^\s*>/.test(rx)) continue;
-           const xx = rx.replace(/`[^`]*`/g, "code").replace(/"[^"]*"|\u201c[^\u201d]*\u201d/g, '"quote"').trim();
-           Hx.push(...(0, Kx.m)(xx))
-         }
+     function Qe() {
+       return Ee ??= Promise.all([Ne(), (0, Be.h)()]).then((ee => {
+         let [Me] = ee;
```

#### 24. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L371` → after: `L161-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L161-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L161-L163) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L371)

```diff
-       }(xx).filter((xx => Jx(xx) || Sx.test(xx) && !tx.test(xx)))
+       }), (ee => {
+         throw Ee = null, ee
+       })), Ee
```

#### 25. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L373` → after: `L165-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L165-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L165-L178) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L373)

```diff
-     const ix = "https://oai.endpoints.kepler.ai.cloud.ovh.net/v1/chat/completions",
+   },
+   38454: (ee, Me, Pe) => {
+     Pe.d(Me, {
+       d: () => re
+     });
+     var Be = Pe(5451),
+       fe = Pe(1433),
+       Ee = Pe(651),
+       Ne = Pe(2375),
+       Qe = Pe(38461),
+       Fe = Pe(38445);
+     const ge = 10,
+       Ue = 3,
+       Ke = 3,
```

#### 26. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L375-L377` → after: `L180-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L180-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L180-L181) · [Before (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L375-L377)

```diff
-         name: "Qwen3.6-27B",
-         temperature: .7,
-         reasoningEffort: "none"
+         healthFraction: .25,
+         colour: "#ff0000"
```

#### 27. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L379-L381` → after: `L183-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L183-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L183-L184) · [Before (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L379-L381)

```diff
-         name: "Qwen3.5-397B-A17B",
-         temperature: .7,
-         reasoningEffort: "none"
+         healthFraction: .5,
+         colour: "#ffaa00"
```

#### 28. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L383-L385` → after: `L186-L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L186-L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L186-L190) · [Before (L383-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L383-L385)

```diff
-         name: "Mistral-Small-3.2-24B-Instruct-2506",
-         temperature: .15
-       }];
+         healthFraction: 1,
+         colour: "#00ff00"
+       }],
+       ie = 64,
+       de = 69;
```

#### 29. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L388-L396` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L193) · [Before (L388-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L388-L396)

```diff
-       const Hx = Xx.findIndex((Hx => Hx.name === xx));
-       return -1 === Hx ? Xx.length : Hx
-     }
-     const jx = 2500,
-       Nx = 12e4;
-     class Ax extends Error {
-       constructor(xx) {
-         super(`Studio AI chat ${xx}`), this.reason = xx
-       }
+       return "object" !== typeof ee || null === ee || Array.isArray(ee) ? void 0 : ee
```

#### 30. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L400-L412` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L198) · [Before (L400-L412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L400-L412)

```diff
-       const Ox = new AbortController,
-         rx = () => {
-           Ox.abort()
-         },
-         Kx = setTimeout(rx, xx);
-       return null !== Hx && void 0 !== Hx && Hx.aborted && rx(), null === Hx || void 0 === Hx || Hx.addEventListener("abort", rx, {
-         once: !0
-       }), {
-         signal: Ox.signal,
-         clear: () => {
-           clearTimeout(Kx), null === Hx || void 0 === Hx || Hx.removeEventListener("abort", rx)
-         }
-       }
+       return "string" === typeof ee ? (0, Fe.o)(ee, Me) : Me
```

#### 31. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L415-L457` → after: `L201-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L201-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L201-L208) · [Before (L415-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L415-L457)

```diff
-     function Tx(xx, Hx, Ox) {
-       return new Promise(((Kx, hx) => {
-         const cx = new AbortController,
-           Jx = () => {
-             cx.abort(), hx((0, rx.g)(Ox))
-           };
-         if (null !== Ox && void 0 !== Ox && Ox.aborted) return void Jx();
-         null === Ox || void 0 === Ox || Ox.addEventListener("abort", Jx, {
-           once: !0
-         });
-         const tx = Xx.map((() => !1));
-         let Sx = null;
-         const Dx = Xx.map((() => !1)),
-           ox = Xx.map((() => !1));
-         Xx.forEach(((rx, ix) => {
-           const Ix = fx(Nx, cx.signal);
- ... (27 more removed lines; see GitHub link above)
+     function ue(ee) {
+       return Re(ee.width, Ue)
+     }
+ 
+     function Ze(ee, Me) {
+       var Pe;
+       const Be = null !== (Pe = ee.applyTo) && void 0 !== Pe ? Pe : "both";
+       return "both" === Be || Be === Me
```

#### 32. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L461-L462` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L212-L213) · [Before (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L461-L462)

```diff
-       var Hx, Ox;
-       return "length" === (null === xx || void 0 === xx || null === (Hx = xx.choices) || void 0 === Hx || null === (Ox = Hx[0]) || void 0 === Ox ? void 0 : Ox.finish_reason)
+       const Me = ue(ee);
+       return "glow" === ee.style ? Me * Ke : Math.ceil(Me / 2) + 1
```

#### 33. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L464-L474` → after: `L215-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L215-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L215-L245) · [Before (L464-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L464-L474)

```diff
-     async function Px(xx, Hx, Ox) {
-       const rx = Xx.find((Hx => Hx.name === xx));
-       if (void 0 === rx) return "failed";
-       const Kx = fx(Nx, Ox);
-       try {
-         const xx = await zx(rx, Hx, Kx.signal);
-         return null !== xx && "object" === typeof xx ? xx.isCutOff ? (console.warn(`Studio AI: ${rx.name}'s answer was cut off at the token limit`), null) : {
-           text: xx.text
-         } : xx
-       } finally {
-         Kx.clear()
+ 
+     function re(ee, Me, Pe) {
+       var Be, Ue;
+       const re = null !== (Be = me(ee.info)) && void 0 !== Be ? Be : {},
+         Ie = "string" === typeof ee.name ? ee.name : "",
+         De = re.subtitle;
+       if (Array.isArray(re.content) && 0 === re.content.length && !(Array.isArray(De) && De.length > 0)) return null;
+       const be = "number" === typeof ee.hideNameSeed ? ee.hideNameSeed : null,
+         ve = "" === Ie || !0 === ee.mesh ? Ie : (0, fe.d)(Ie, !Pe.canSeeRealPlayerNames, be);
+       if (!ve && !re.content) return null;
+       const ne = "string" === typeof ee.colour ? ee.colour : "default",
+         Ae = Object.hasOwn(Ee.q, ne) ? Ee.q[ne] : void 0,
+         ae = re.content ? (0, Fe.i)(re.content, Fe.d.DEFAULT_FONT_SIZE, Pe, Ae) : [{
+           kind: "text",
+           text: ve,
+           size: Fe.d.DEFAULT_FONT_SIZE,
+ ... (15 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L476-L492` → after: `L247-L256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L247-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L247-L256) · [Before (L476-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L476-L492)

```diff
-     }
-     async function zx(xx, Hx, Ox) {
-       const rx = await fetch(ix, {
-         method: "POST",
-         headers: {
-           "Content-Type": "application/json"
-         },
-         body: JSON.stringify({
-           model: xx.name,
-           messages: Hx,
-           max_tokens: jx,
-           temperature: xx.temperature,
-           reasoning_effort: xx.reasoningEffort
-         }),
-         credentials: "omit",
-         referrerPolicy: "no-referrer",
- ... (1 more removed lines; see GitHub link above)
+       oe.push(...ae);
+       const Xe = we && "" !== Ie ? Pe.socialBadge(Ie) : null;
+       null !== Xe && oe.push({
+         kind: "rank",
+         rank: Ne.g[Xe]
+       }), "number" === typeof ee.KQ && oe.push({
+         kind: "text",
+         text: ` ${ee.KQ}m`,
+         size: Fe.d.DEFAULT_FONT_SIZE,
+         colour: "#cef3ff"
```

#### 35. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L494-L509` → after: `L258-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L258-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L258-L357) · [Before (L494-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L494-L509)

```diff
-       if (429 === rx.status) return "busy";
-       if (!rx.ok) return console.warn(`Studio AI: ${xx.name} answered ${rx.status}`), "failed";
-       const Kx = await rx.json().catch((() => null)),
-         hx = function(xx) {
-           var Hx, Ox, rx;
-           const Kx = null === xx || void 0 === xx || null === (Hx = xx.choices) || void 0 === Hx || null === (Ox = Hx[0]) || void 0 === Ox || null === (rx = Ox.message) || void 0 === rx ? void 0 : rx.content;
-           if ("string" !== typeof Kx) return null;
-           const hx = Kx.replace(/<think>[\s\S]*?<\/think>/g, "").trim();
-           return "" === hx ? null : hx
-         }(Kx);
-       return null !== hx && function(xx) {
-         const Hx = ox(xx);
-         return Hx.length >= Dx || Hx.some((xx => Jx(xx)))
-       }(hx) ? (console.warn(`Studio AI: ${xx.name} thought out loud instead of answering`), "failed") : null === hx ? null : {
-         text: hx,
-         isCutOff: ax(Kx)
+       const le = De ? (0, Fe.i)(De, Fe.d.DEFAULT_SUBTITLE_FONT_SIZE, Pe) : null,
+         Ge = "string" === typeof re.backgroundColor ? re.backgroundColor : "#22283b",
+         Ve = "string" === typeof re.subtitleBackgroundColor ? re.subtitleBackgroundColor : "#1a1e2d",
+         ye = me(re.healthbar),
+         Le = me(re.border),
+         Ce = Array.isArray(ee.effects) ? ee.effects.filter((ee => "string" === typeof ee && Oe.has(ee))) : [],
+         We = "number" === typeof ee.health ? Math.max(0, Math.min(1, ee.health)) : null,
+         Ye = (0, Fe.e)(oe, Me, Pe),
+         Te = (0, Fe.e)(null !== le && void 0 !== le ? le : [], Me, Pe),
+         xe = {
+           width: Fe.d.EFFECT_ICON_SIZE * Ce.length,
+           height: Ce.length > 0 ? Fe.d.EFFECT_ICON_SIZE : 0
+         },
+         He = Le && Ze(Le, "nametag") ? Se(Le) : 0,
+         qe = Re(null === ye || void 0 === ye ? void 0 : ye.height, ge),
+         ze = Le && Ze(Le, "healthbar") ? Se(Le) : 0,
+ ... (84 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L513` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L361) · [Before (L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L513)

```diff
-   7754: (xx, Hx, Ox) => {
+   38445: (ee, Me, Pe) => {
```

#### 37. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L525` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L364) · [Before (L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L525)

```diff
-       h: () => cx,
+       e: () => re,
```

#### 38. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L528-L531` → after: `L369-L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L369-L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L369-L370) · [Before (L528-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L528-L531)

```diff
-       m: () => Dx,
-       q: () => hx,
-       t: () => Kx,
-       x: () => ax
+       o: () => ke,
+       q: () => de
```

#### 39. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L533-L535` → after: `L372-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L372-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L372-L386) · [Before (L533-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L533-L535)

```diff
-     var rx = Ox(6041);
-     const Kx = 2e3,
-       hx = 2e4;
+     var Be = Pe(651),
+       fe = Pe(340),
+       Ee = Pe(2389),
+       Ne = Pe(38450);
+     const Qe = {
+         DEFAULT_FONT_SIZE: 47,
+         DEFAULT_SUBTITLE_FONT_SIZE: 30,
+         HORIZONTAL_PADDING: 30,
+         VERTICAL_PADDING: 22,
+         TEXT_SHADOW_WIDTH: 2,
+         LINE_SPACING: 8,
+         EFFECT_ICON_SIZE: 70
+       },
+       Fe = 41,
+       ge = Qe.DEFAULT_FONT_SIZE + Qe.VERTICAL_PADDING / 2;
```

#### 40. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L538` → after: `L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L389) · [Before (L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L538)

```diff
-       return xx.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+       return `bolder ${ee}px 'Jetbrains Mono'`
```

#### 41. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L542` → after: `L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L393) · [Before (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L542)

```diff
-       return xx.replace(/\$/g, "\\$")
+       return "object" === typeof ee && null !== ee
```

#### 42. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L547-L549` → after: `L397-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L397-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L397-L398) · [Before (L547-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L547-L549)

```diff
-       tx.lastIndex = Hx;
-       const Ox = tx.exec(xx);
-       return Ox.index + Ox[0].length
+       const Pe = "number" === typeof ee ? ee : "string" === typeof ee ? Number(ee.replace("px", "")) : NaN;
+       return Number.isFinite(Pe) && Pe > 0 ? Pe : Me
```

#### 43. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L553` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L402) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L553)

```diff
-       return (0, rx.v)(xx, /\s+/g, (0, rx.q)(".!?")).flatMap((xx => xx.split("\n")))
+       return Ke(ee) ? ee : void 0
```

#### 44. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L556-L561` → after: `L405-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L405-L407) · [Before (L556-L561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L556-L561)

```diff
-     function ox(xx, Hx) {
-       let Ox = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Hx;
-       const rx = [...xx.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((xx => xx.index)),
-         Kx = rx.filter((xx => xx < Hx)),
-         hx = rx.find((xx => xx >= Ox));
-       return [0 === Kx.length ? 0 : Kx.at(-1) + 1, void 0 === hx ? xx.length : hx + 1]
+     function de(ee) {
+       const Me = "number" === typeof ee ? Be.r[ee] : ee;
+       return "string" === typeof Me && Object.hasOwn(Be.f, Me) ? Be.f[Me] : void 0
```

#### 45. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L565-L566` → after: `L411-L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L411-L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L411-L476) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L565-L566)

```diff
-       const Ox = xx.charCodeAt(Hx - 1);
-       return xx.slice(0, Hx > 0 && Hx < xx.length && Ox >= 55296 && Ox <= 56319 ? Hx - 1 : Hx)
+       return "string" === typeof ee ? ee : Ke(ee) ? "string" === typeof ee.translationKey ? Me.translate(ee.translationKey, ee.params).map((ee => "string" === typeof ee ? ee : ee.icon)).join("") : "string" === typeof ee.entityName ? Me.shownPlayerName(ee.entityName) : "" : void 0 … [truncated]
+     }
+ 
+     function Oe(ee, Me, Pe, Be) {
+       if (!Array.isArray(ee)) return [];
+       const Ee = [];
+       for (const ge of ee) {
+         var Ne, Fe;
+         if (Ke(ge) && "chatTag" in ge) {
+           Ee.push({
+             kind: "rank",
+             rank: ge
+           });
+           continue
+         }
+         if (Ke(ge) && "icon" in ge && !("mainRGB" in ge)) {
+ ... (50 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L570` → after: `L480-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L480-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L480-L482) · [Before (L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L570)

```diff
-       return `${Hx}${xx.replace(/\\/g,"\\\\").split(Hx).join(`\\${Hx}`)}${Hx}`
+       const Pe = Re(ee),
+         Be = Re(Me);
+       return void 0 === ee && !Be || !Pe && void 0 === Me ? 0 : Pe !== Be ? .5 * Qe.HORIZONTAL_PADDING : 0
```

#### 47. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L574` → after: `L486-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L486-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L486-L493) · [Before (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L574)

```diff
-       return xx.charAt(0).toUpperCase() + xx.slice(1)
+       return "rank" === ee.kind ? Qe.DEFAULT_FONT_SIZE : ee.size
+     }
+ 
+     function Se(ee, Me, Pe) {
+       return "icon" === ee.kind ? ee.size : "rank" === ee.kind ? ee.rank.icon === Be.k ? ge * Ee.e : function(ee, Me) {
+         const Pe = Me.rankIcon(ee.rank.icon);
+         return Pe ? Fe * (Pe.width / Pe.height) : Fe
+       }(ee, Pe) + Qe.HORIZONTAL_PADDING : (Pe.glyphsShown(ee.text), Me.font = Ue(ee.size), Me.measureText(ee.text).width)
```

#### 48. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L578` → after: `L650-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L650-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L650-L653) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L578)

```diff
-       return Math.round(xx).toLocaleString("en-US")
+       return ee.split(",").map((ee => {
+         const [Me, Pe = Me] = ee.slice(2).split("-");
+         return [parseInt(Me, 16), parseInt(Pe, 16)]
+       }))
```

#### 49. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L582` → after: `L662-L664`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L662-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L662-L664) · [Before (L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L582)

```diff
-       return xx.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((xx => "" !== xx))
+       return Me => {
+         console.warn(`[bloxd-wasm-client] the text font's ${ee} file did not load`, Me)
+       }
```

#### 50. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L584` → after: `L666-L677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L666-L677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L666-L677) · [Before (L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L584)

```diff
-     const Ax = 3;
+     const Ve = 397,
+       ye = 1,
+       Le = {
+         translate: ee => [ee],
+         keyBindingText: ee => ee,
+         socialBadge: () => null,
+         hiddenNames: {},
+         loadsFontRest: !1
+       };
+     let Ce = null,
+       We = 0,
+       Ye = "none";
```

#### 51. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L586-L587` → after: `L679-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R679) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L679-L680) · [Before (L586-L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L586-L587)

```diff
-     function fx(xx, Hx) {
-       return Nx(xx).filter((xx => xx.length >= Ax && !/\d/.test(xx))).map((xx => `${xx} ${Hx}`))
+     function Te() {
+       return We
```

#### 52. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L591` → after: `L685-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L685-L687) · [Before (L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L591)

```diff
-       return xx.split(/[\s:_]+/).filter((xx => "" !== xx)).map(cx).join("[`:_\\s]+")
+       return xe.add(ee), () => {
+         xe.delete(ee)
+       }
```

#### 53. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L595` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L737) · [Before (L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L595)

```diff
-       return Nx(xx.split(".").pop())
+       Object.assign(Le, ee), Le.loadsFontRest && ze.loadRest(), qe(!1)
```

#### 54. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L599` → after: `L741`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L741) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L599)

```diff
-       return xx.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+       ee !== Ce && (Ce = ee, qe())
```

#### 55. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L603-L609` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L745-L746) · [Before (L603-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L603-L609)

```diff
-       let Hx = null;
-       return () => {
-         const Ox = Hx ??= xx();
-         return Ox.catch((() => {
-           Hx === Ox && (Hx = null)
-         })), Ox
-       }
+       if ("none" === Ye || null === ee) return;
+       ee(Ve, "all" === Ye ? 0 : ye, new Uint8Array(0)) && (Ye = "none")
```

#### 56. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L611-L612` → after: `L748-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L748-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L748-L795) · [Before (L611-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L611-L612)

```diff
-   },
-   6041: (xx, Hx, Ox) => {
+     const se = new Map,
+       he = new Map;
+ 
+     function te(ee, Me, Pe) {
+       var Be;
+       const fe = Pe ? `${ee}#${Pe.join(",")}` : ee,
+         Ee = se.get(fe);
+       if (Ee) return Ee.image;
+       const Ne = {
+         image: null !== (Be = he.get(fe)) && void 0 !== Be ? Be : null
+       };
+       return se.set(fe, Ne), Me().then((async ee => {
+         if (null === ee) return null;
+         const Me = new Image;
+         Me.crossOrigin = "anonymous", Me.src = ee, await Me.decode();
+         const Be = await createImageBitmap(Me);
+ ... (32 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L614-L615` → after: `L797-L852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L797-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L797-L852) · [Before (L614-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L614-L615)

```diff
-       return {
-         notAfter: xx
+       return eM.has(ee) ? te(`icon:${ee}`, (async () => {
+         var Me, Pe;
+         return null !== (Me = null === (Pe = (0, ie.h)()) || void 0 === Pe ? void 0 : Pe.textureUrl(ee)) && void 0 !== Me ? Me : (await (0, de.d)()).ingameIconUrl(ee)
+       })) : null
+     }
+     let fM = "unasked";
+     const EM = {
+       get canSeeRealPlayerNames() {
+         return Ue.featureFlags.canSeeRealPlayerNames
+       },
+       get canSeePlayerWrittenText() {
+         return Ue.featureFlags.canSeePlayerWrittenText
+       },
+       get localPlayerDbId() {
+         return Ce
+       },
+ ... (40 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L620-L627` → after: `L861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L861) · [Before (L620-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L620-L627)

```diff
-       g: () => Sx,
-       h: () => Jx,
-       l: () => rx,
-       m: () => Kx,
-       n: () => hx,
-       q: () => cx,
-       u: () => Dx,
-       v: () => ox
+       i: () => Ge
```

#### 59. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L629-L630` → after: `L863-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L863-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L863-L868) · [Before (L629-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L629-L630)

```diff
-     const Kx = rx("\\w$."),
-       hx = rx("\\w.,");
+     var Be = Pe(38529),
+       fe = Pe(5820),
+       Ee = Pe(4115),
+       Ne = Pe(38433),
+       Qe = Pe(38436),
+       Fe = Pe(38445);
```

#### 60. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L632-L633` → after: `L870-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L870-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L870-L956) · [Before (L632-L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L632-L633)

```diff
-     function cx(xx) {
-       return Hx => tx(Hx, xx)
+     function ge(ee, Me, Pe) {
+       const Be = "object" === typeof ee && null !== ee ? ee : {},
+         fe = function(ee, Me, Pe) {
+           if (!Array.isArray(ee) || 0 === ee.length) return [];
+           const Be = [{
+             width: 0,
+             height: 0,
+             y: 0,
+             items: []
+           }];
+           for (const Ee of (0, Fe.i)(ee, Fe.d.DEFAULT_FONT_SIZE, Pe)) {
+             if ("text" !== Ee.kind) {
+               Be[Be.length - 1].items.push({
+                 content: Ee,
+                 chars: 1,
+                 size: {
+ ... (71 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L637` → after: `L1028-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L1028-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L1028-L1040) · [Before (L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L637)

```diff
-       return Hx => !xx.test(Hx.input.slice(0, Hx.index))
+       Re.m.load().then((() => {
+         if (ee()) return;
+         const Me = (0, Ne.f)(1, 1, {
+           willReadFrequently: !0
+         });
+         var Pe;
+         Me && (Pe = Me.canvas, le.map((ee => xe(ee, Pe))))
+       }))
+     }
+     let Ve = Re.u;
+ 
+     function ye() {
+       Ae.clear(), ae.clear()
```

#### 62. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L641` → after: `L1044-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L1044-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L1044-L1045) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L641)

```diff
-       return xx.index > 0 && new RegExp(`[${Hx}]`).test(xx.input[xx.index - 1])
+       const Pe = ee.get(Me);
+       return void 0 !== Pe && (ee.delete(Me), ee.set(Me, Pe)), Pe
```

#### 63. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L645-L655` → after: `L1049-L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R1049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L1049-L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L1049-L1082) · [Before (L645-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L645-L655)

```diff
-       return function(xx) {
-         return void 0 !== xx && "function" !== typeof xx
-       }(Ox) ? function(xx, Hx, Ox) {
-         const rx = Hx.flags.replace(/[gy]/g, ""),
-           Kx = new RegExp(`[^${Ox}](?:${Hx.source})`, `${rx}g`),
-           hx = [],
-           cx = Ox => {
-             const rx = Ox.index + Ox[0].length;
-             return ("" === Ox[0] ? ix(xx, Hx, rx) : rx) - 1
-           },
-           Jx = new RegExp(`(?:${Hx.source})`, `${rx}y`).exec(xx);
+       ee.set(Me, Pe), ee.size > Se && ee.delete(ee.keys().next().value)
+     }
+ 
+     function We(ee, Me, Pe) {
+       if (ee === ue.Nametag) {
+         let ee = Le(Ae, Me);
+         return void 0 === ee && (ee = (0, Ue.d)(JSON.parse(Me), Pe, ve), Ce(Ae, Me, ee)), ee
+       }
+       if (ee === ue.MultilineText) {
+         var fe;
+         const ee = JSON.parse(Me),
+           Be = JSON.stringify(null !== (fe = ee.box) && void 0 !== fe ? fe : null),
+           Ee = "number" === typeof ee.shown ? ee.shown : null;
+         let Ne = Le(ae, Be);
+         void 0 === Ne && (Ne = ge(ee.box, Pe, ve), Ce(ae, Be, Ne));
+         const Qe = null === Ee ? null : Math.min(Math.max(0, Math.floor(Ee)), Ne.chars),
+ ... (18 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L657-L658` → after: `L1084-L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R1084) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L1084-L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L1084-L1088) · [Before (L657-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L657-L658)

```diff
-           if (hx.push(Jx), !Hx.global) return hx;
-           Kx.lastIndex = cx(Jx)
+           var ge, Ue;
+           Fe = null !== (ge = null === fe || void 0 === fe || null === (Ue = fe.text) || void 0 === Ue ? void 0 : Ue.toString()) && void 0 !== ge ? ge : ""
+         } else {
+           if ("string" !== typeof(null === fe || void 0 === fe ? void 0 : fe.text)) return null;
+           Fe = fe.text
```

#### 65. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L660-L663` → after: `L1090-L1104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L1090-L1104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L1090-L1104) · [Before (L660-L663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L660-L663)

```diff
-         for (let tx = Kx.exec(xx); tx; tx = Kx.exec(xx)) {
-           const Ox = ix(xx, Hx, tx.index) - tx.index;
-           if (tx[0] = tx[0].slice(Ox), tx.index += Ox, hx.push(tx), !Hx.global) break;
-           Kx.lastIndex = cx(tx)
+         if ("" === Fe.trim()) return null;
+         const me = null !== (Pe = null === fe || void 0 === fe ? void 0 : fe.textSize) && void 0 !== Pe ? Pe : 0,
+           Oe = Be.e[me].ingameFontSize;
+         let Re = de,
+           ue = ke;
+         Qe || (Fe = (0, Be.n)(Fe, me, Ee, Ne), Re = (0, Be.x)(Ee, Ne), ue = Math.min(ke, ie / Math.max(Re.width, Re.height)));
+         const Ze = Math.round(ue * Re.width),
+           Se = Math.round(ue * Re.height),
+           re = ue / ke;
+         return {
+           width: Ze,
+           height: Se,
+           draw: ee => {
+             Ke.e.fontSize = Oe * re, Ke.e.fontWeight = "bold", Ke.e.font = "'Jetbrains Mono', monospace", Ke.e.drawText(ee, Fe, 0, (-10 - 7 * me) * re, Ze, Se)
+           }
```

#### 66. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L665-L682` → after: `L1106-L1129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L1106-L1129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L1106-L1129) · [Before (L665-L682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L665-L682)

```diff
-         return hx
-       }(xx, Hx, Ox.notAfter) : function(xx, Hx, Ox) {
-         const rx = new RegExp(Hx.source, `${Hx.flags.replace(/[gy]/g,"")}g`),
-           Kx = [];
-         for (let hx = rx.exec(xx); hx; hx = rx.exec(xx))
-           if (!Ox || Ox(hx)) {
-             if (Kx.push(hx), !Hx.global) break;
-             "" === hx[0] && (rx.lastIndex = ix(xx, Hx, rx.lastIndex))
-           } else rx.lastIndex = ix(xx, Hx, hx.index);
-         return Kx
-       }(xx, Hx, Ox)
-     }
- 
-     function Dx(xx, Hx, Ox, rx) {
-       let Kx = "",
-         hx = 0;
- ... (2 more removed lines; see GitHub link above)
+       }(JSON.parse(Me), ve);
+       if (ee === ue.Leaderboard) return function(ee, Me, Pe) {
+         var Be;
+         const fe = (0, me.m)(ee.opts, Oe),
+           Ee = (0, me.i)(fe, Pe),
+           Ne = {
+             top: (0, me.k)(fe, (0, me.q)(ee.top)),
+             around: null !== (Be = ee.around) && void 0 !== Be ? Be : null,
+             showPlayerText: Me.canSeePlayerWrittenText,
+             localPlayerDbId: Me.localPlayerDbId
+           };
+         return {
+           width: Ee.pixelWidth,
+           height: Ee.pixelHeight,
+           draw: ee => {
+             const {
+ ... (8 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L685-L689` → after: `L1132-L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L1132-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L1132-L1133) · [Before (L685-L689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L685-L689)

```diff
-     function ox(xx, Hx, Ox) {
-       const rx = [];
-       let Kx = 0;
-       for (const hx of Sx(xx, Hx, Ox)) rx.push(xx.slice(Kx, hx.index)), Kx = hx.index + hx[0].length;
-       return [...rx, xx.slice(Kx)]
+     function Ye(ee, Me) {
+       oe < re && (oe++, console.warn(`[bloxd-wasm-client] ${ee}`, Me))
```

#### 68. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L692-L694` → after: `L1137-L1188`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L1137-L1188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L1137-L1188) · [Before (L692-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L692-L694)

```diff
-     function ix(xx, Hx, Ox) {
-       var rx;
-       return Ox + (Hx.unicode && (null !== (rx = xx.codePointAt(Ox)) && void 0 !== rx ? rx : 0) > 65535 ? 2 : 1)
+     function xe(ee, Me) {
+       let Pe = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Be = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+       try {
+         if (ee.length < 2) return [0, 0];
+         const Fe = (0, Ne.d)(Me);
+         if (!Fe) return [0, 0];
+         const ge = Ve();
+         ge !== ne && (ne = ge, ye());
+         const [Ue] = ee, Ke = be.decode(ee.subarray(1));
+         Ue !== ue.Board && Ue !== ue.Leaderboard || !ve.canSeePlayerWrittenText || ve.glyphsShown(Ke);
+         const ke = Ue === ue.Leaderboard && (0, Ee.o)("boards") ? performance.now() : null;
+         let ie;
+         Fe.save();
+         try {
+           ie = We(Ue, Ke, Fe)
+ ... (36 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/97.js` (Changed code · before: `L696-L697` → after: `L1190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8R1190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-4c30c9d9b7a104056ebbff3e2398e3173a13973116701ce3930fb5e2188ce5b8) · [After (L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/97.js#L1190) · [Before (L696-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/97.js#L696-L697)

```diff
-   },
-   7799: () => {}
+   }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/98.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/98.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1)

#### 1. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/98.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/98.js#L4)

```diff
-   5906: (xx, Hx, Ox) => {
+   38526: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/98.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/98.js#L6)

```diff
-       c: () => jx
+       e: () => Qe
```

#### 3. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L8-L17` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/98.js#L8) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/98.js#L8-L17)

```diff
-     const rx = '# Callbacks\n\nPlayers can use World Code in custom worlds get functions they\'ve written to run when game events happen. These special functions are called callbacks. The world code can be viewed by pressing F8 by default. Initially the world code will have this  … [truncated]
-       Kx = '# Client Options\n\nA player\'s "Client Options" impact what they are capable of doing in the world. For example you can give them a double jump by setting the player\'s `airJumpCount` to `1`. Alternatively their health bar can be increased by setting their `maxHealth … [truncated]
-       hx = '# Entity Settings\n\nAn "Entity Setting" impacts how a player sees or interacts with another player or entity.\nE.g. Player 1 could have an otherEntitySetting for entity 2 as opacity set to 0.5. This means player 1 sees entity 2 as partly see-through. Player1 is the r … [truncated]
-       cx = '# Mob Settings\n\nThese impact the behaviour of mobs, what they look like, and how they sound. These can either be set on a per-mob basis or the default can be set for all mobs of a particular type.\nThese API methods allow you to modify mob settings:\n\n```js\n/**\n  … [truncated]
-       Jx = '# Vehicle Settings\n\nA vehicle is something you get into and ride, like a boat or a kart. A physics type is a list of settings describing how something moves - its weight, speed, steering, and so on. The two are separate: riding a vehicle normally changes your physic … [truncated]
-       tx = "# API Reference\n\n## addCustomKillfeedMessage\nAdd a custom killfeed message to the killfeed\n\n### Parameters:\n| Parameter | Type | Description |\n|-----------|------|-------------|\n| killer | ` { eId: EntityId } \\| { name: string; colour: string } ` | The entity … [truncated]
-     var Sx = Ox(5908),
-       Dx = Ox(5917);
-     const ox = '# How-Tos\n\nThis contains a quick list of tutorials for some features that may be harder to understand on first glance.\n\n## Variations\n\nCustom games now support *variations*, which allow you to create your own alterations of gameplay.\n\n### Custom Games\n\nI … [truncated]
-       ix = '# Snippets\n\nShort pieces of code to copy into a code block and change to suit your world. In a code block or board, `myId` is the player who ran it. In World Code, use the player ID a callback is given instead.\n\n## Make the player jump\n\nSets the player\'s veloci … [truncated]
+     var Be = Pe(1394);
```

#### 4. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L20` → after: `L11-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L11-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/98.js#L11-L12) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/98.js#L20)

```diff
-       return xx.split("\n").filter((xx => xx.startsWith("## "))).map((xx => xx.replace(/^## (.+)$/gm, "$1").trim()))
+       const Me = /(\d*\.?\d+)px/.exec(ee);
+       return Me ? Number(Me[1]) : null
```

#### 5. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L24` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/98.js#L16) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/98.js#L24)

```diff
-       return xx.split("\n").map(((xx, Hx) => 0 === Hx ? xx.trim() : xx.trim().replace(/^# ?/gm, " "))).join("\n\n")
+       return ee.split(/[\s,]+/).pop()
```

#### 6. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L27-L93` → after: `L477-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L477-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/98.js#L477-L480) · [Before (L27-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/98.js#L27-L93)

```diff
-       id: "readme",
-       title: "Getting started",
-       content: '# Getting started\n\nThere are three places to write JavaScript in Bloxd: code blocks, code boards and World Code. Code in any of them controls the game through `api`, in custom games and worlds. Only players who can edit code (the `canEditCode` client option) can … [truncated]
-     }, {
-       id: "snippets",
-       title: "Snippets",
-       content: ix,
-       subsections: Xx(ix)
-     }, {
-       id: "changelog",
-       title: "Changelog",
-       content: '# Changelog\n\nHere you can discover the latest changes to the API.\n\n### 24th November 2026\n- A `"follow"` [`gameCamera`](#clientOptions-gameCamera) takes `anchor: "eye"`, to watch another player through their eyes: it sits at their eye and looks where they loo … [truncated]
-     }, {
-       id: "howTo",
-       title: "How-Tos",
-       content: ox,
- ... (51 more removed lines; see GitHub link above)
+       numLines: 7,
+       charsPerLine: 16,
+       uiFontSize: 3.3,
+       ingameFontSize: 25
```

#### 7. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L95-L97` → after: `L482-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L482-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/98.js#L482-L485) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/98.js#L95-L97)

```diff
-       id: "icons",
-       title: "Icons",
-       content: '# Icons\n\nIcons can be used in `CustomTextStyling` arrays with the `StyledIcon` type:\n\n```js\napi.sendMessage(playerId, [{ icon: "fa-solid fa-heart" }, " You gained a life!"])\napi.sendMessage(playerId, [{ icon: "fa-solid fa-star", style: { color: "gold" } }, " … [truncated]
+       numLines: 5,
+       charsPerLine: 11,
+       uiFontSize: 4.6,
+       ingameFontSize: 36
```

#### 8. `bundles/bloxd.io/chunks/js/98.js` (Changed code · before: `L99-L112` → after: `L487-L583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1R487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-c1921f9e802e5593624b24417c56f23fcf7b328b13a561929cc48863772bb4a1) · [After (L487-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/98.js#L487-L583) · [Before (L99-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/98.js#L99-L112)

```diff
-       id: "skins",
-       title: "Skins & Poses",
-       content: '# Skins and Poses\n\nThis document lists all API-selectable skins and poses that can be used with the game API.\n\n## Usage\n\n### Changing Player Skin\n\nUse `api.changePlayerIntoSkin(playerId, part, skinName)` to change a player\'s skin:\n\n```js\napi.changePlay … [truncated]
-     }, {
-       id: "blockNames",
-       title: "Block Names",
-       content: Ix(Sx),
-       raw: Sx
-     }, {
-       id: "itemNames",
-       title: "Item Names",
-       content: Ix(Dx),
-       raw: Dx
-     }]
+       numLines: 3,
+       charsPerLine: 7,
+       uiFontSize: 7.5,
+       ingameFontSize: 58
+     }];
+ 
+     function Ee(ee) {
+       return (0, Be.w)(ee.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
+     }
+ 
+     function Ne(ee, Me) {
+       const {
+         numLines: Pe,
+         charsPerLine: Be
+       } = fe[Me];
+       return re(ee, Pe, Be, !1)
+ ... (81 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/99.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/99.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae)

#### 1. `bundles/bloxd.io/chunks/js/99.js` (Changed code · before: `L4-L5` → after: `L4-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-1257c3187e0cf05f9f07c81838b80338c39bc7b687adedef58cdc4934fa053ae) · [After (L4-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/99.js#L4-L16) · [Before (L4-L5)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/99.js#L4-L5)

```diff
-   5908: xx => {
-     xx.exports = '# Block Names (1535 blocks)\n#\n# Each block name listed below is the ROOT block - use it exactly as shown (no suffix).\n# Some blocks also have meta variants, indicated by codes in brackets.\n#\n# ROOT BLOCK: Use the block name exactly as listed (e.g. "Maple Do … [truncated]
+   5837: (ee, Me, Pe) => {
+     Pe.r(Me), Pe.d(Me, {
+       reportCarriedGlLossWait: () => fe
+     });
+     var Be = Pe(5371);
+ 
+     function fe(ee) {
+       try {
+         (0, Be.b)(ee.message, ee.code, void 0, {}, {})
+       } catch (Me) {
+         console.warn("Couldn't report the last page's WebGL context wait", Me)
+       }
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/babylon-backend.js` (2goem.1258214c → 1zrnn8.1a81ae0c)

- **File**: `bundles/bloxd.io/chunks/js/babylon-backend.js` (235 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d)

#### 1. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L4)

```diff
-   43721: (xx, Hx, Ox) => {
+   43916: (ee, Me, Pe) => {
```

#### 2. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L11-L21` → after: `L11-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L21) · [Before (L11-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L11-L21)

```diff
-     var rx = Ox(43726),
-       Kx = Ox(40366);
-     class hx extends((0, rx.g)(Kx.e)) {}(0, rx.j)(Kx.e, hx);
-     var cx = Ox(39676);
-     class Jx extends((0, rx.g)(cx.e)) {}(0, rx.j)(cx.e, Jx);
-     var tx = Ox(40204);
-     class Sx extends((0, rx.g)(tx.f)) {}(0, rx.j)(tx.f, Sx);
-     var Dx = Ox(39699),
-       ox = Ox(43021),
-       ix = Ox(39691);
-     class Xx extends((0, rx.g)(ix.i)) {
+     var Be = Pe(43922),
+       fe = Pe(40521);
+     class Ee extends((0, Be.f)(fe.c)) {}(0, Be.j)(fe.c, Ee);
+     var Ne = Pe(39780);
+     class Qe extends((0, Be.f)(Ne.f)) {}(0, Be.j)(Ne.f, Qe);
+     var Fe = Pe(40331);
+     class ge extends((0, Be.f)(Fe.h)) {}(0, Be.j)(Fe.h, ge);
+     var Ue = Pe(39804),
+       Ke = Pe(43273),
+       ke = Pe(39795);
+     class ie extends((0, Be.f)(ke.h)) {
```

#### 3. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L23` → after: `L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L23) · [Before (L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L23)

```diff
-         super(xx, Hx, Ox), (0, Dx.j)(xx)
+         super(ee, Me, Pe), (0, Ue.g)(ee)
```

#### 4. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L26)

```diff
-         (0, Dx.l)(this._material), super.dispose(xx)
+         (0, Ue.i)(this._material), super.dispose(ee)
```

#### 5. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L28-L29` → after: `L28-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L28-L29) · [Before (L28-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L28-L29)

```diff
-     }(0, rx.j)(ix.i, Xx), (0, ix.k)({
-       disableUnusedSpecularTerm: rx.c,
+     }(0, Be.j)(ke.h, ie), (0, ke.k)({
+       disableUnusedSpecularTerm: Be.e,
```

#### 6. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L32-L41` → after: `L32-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L41) · [Before (L32-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L32-L41)

```diff
-     var Ix = Ox(41076);
-     class jx extends((0, rx.g)(Ix.f)) {}(0, rx.j)(Ix.f, jx);
-     var Nx = Ox(41178),
-       Ax = Ox(39560),
-       fx = Ox(40478),
-       Tx = Ox(39686);
-     class ax extends((0, rx.g)(Nx.b)) {}(0, rx.j)(Nx.b, ax);
-     class Px extends((0, rx.g)(Ax.c)) {}(0, rx.j)(Ax.c, Px);
-     class zx extends((0, rx.g)(fx.p)) {}(0, rx.j)(fx.p, zx);
-     class Wx extends((0, rx.g)(Tx.e)) {}(0, rx.j)(Tx.e, Wx)
+     var de = Pe(41295);
+     class me extends((0, Be.f)(de.e)) {}(0, Be.j)(de.e, me);
+     var Oe = Pe(41396),
+       Re = Pe(39679),
+       ue = Pe(40653),
+       Ze = Pe(39792);
+     class Se extends((0, Be.f)(Oe.c)) {}(0, Be.j)(Oe.c, Se);
+     class re extends((0, Be.f)(Re.e)) {}(0, Be.j)(Re.e, re);
+     class Ie extends((0, Be.f)(ue.o)) {}(0, Be.j)(ue.o, Ie);
+     class De extends((0, Be.f)(Ze.c)) {}(0, Be.j)(Ze.c, De)
```

#### 7. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L43` → after: `L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L43) · [Before (L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L43)

```diff
-   54908: (xx, Hx, Ox) => {
+   55215: (ee, Me, Pe) => {
```

#### 8. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L49-L61` → after: `L49-L61`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L61) · [Before (L49-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L49-L61)

```diff
-     var rx = Ox(54911),
-       Kx = (Ox(42701), Ox(43719), Ox(43233), Ox(54917)),
-       hx = Ox(39549),
-       cx = Ox(39424),
-       Jx = Ox(54926),
-       tx = Ox(54932),
-       Sx = Ox(39612),
-       Dx = (Ox(43726), Ox(54943)),
-       ox = Ox(54941),
-       ix = Ox(41115),
-       Xx = Ox(54949),
-       Ix = Ox(42569),
-       jx = Ox(41094);
+     var Be = Pe(55222),
+       fe = (Pe(42991), Pe(43913), Pe(43497), Pe(55232)),
+       Ee = Pe(39666),
+       Ne = Pe(39545),
+       Qe = Pe(55242),
+       Fe = Pe(55250),
+       ge = Pe(39734),
+       Ue = (Pe(43922), Pe(55261)),
+       Ke = Pe(55256),
+       ke = Pe(41330),
+       ie = Pe(55265),
+       de = Pe(42872),
+       me = Pe(41309);
```

#### 9. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L64` → after: `L64`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR64) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L64) · [Before (L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L64)

```diff
-       fx = jx.t,
+       ue = me.r,
```

#### 10. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L68-L73` → after: `L68-L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L73) · [Before (L68-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L68-L73)

```diff
-       }, ((Kx, hx) => `(${((xx,Hx,Ox)=>0===Hx?`${xx} < 1`:Hx===Ox-1?`${xx} >= ${Hx}`:`${xx} == ${Hx}`)(xx,hx,Hx)} ? ${Ox(hx)} : ${rx})`)).join("\n\t\t+ "),
-       Px = (xx, Hx, Ox) => `vec4 ${xx}(int i) {\n\treturn ${ax("i",Ox,(xx=>`gpuParticleSystem[${Hx+xx}]`),"vec4(0.0)")};\n}\n`,
-       zx = `\n${Px("colorPositionsAt",Tx(fx.colorPositions),jx.e/4)}\n${Px("color1At",Tx(fx.color1),jx.e)}\n${Px("color2At",Tx(fx.color2),jx.e)}\n${Px("velocityAt",Tx(fx.sN),jx.e)}\n${Px("remapStopAt",Tx(fx.remap),jx.e)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${ax("j",4,(x … [truncated]
-       Wx = (xx, Hx, Ox, rx) => xx ? `${Ox}(${rx})` : `gpuParticleSystem[${Hx} + ${rx}]`,
-       Yx = xx => `gpuParticleSystem[${xx>>2}].${"xyzw"[3&xx]}`,
-       Fx = xx => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${jx.e}\n#define COLOR_POSITIONS ${Tx(fx.colorPositions)}\n#define COLOR1 ${Tx(fx.color1)}\n#define COLOR2 ${Tx(fx.color2)}\n#define VELOCITY ${Tx(fx.sN)}\n#define R … [truncated]
+       }, ((fe, Ee) => `(${((ee,Me,Pe)=>0===Me?`${ee} < 1`:Me===Pe-1?`${ee} >= ${Me}`:`${ee} == ${Me}`)(ee,Ee,Me)} ? ${Pe(Ee)} : ${Be})`)).join("\n\t\t+ "),
+       re = (ee, Me, Pe) => `vec4 ${ee}(int i) {\n\treturn ${Se("i",Pe,(ee=>`gpuParticleSystem[${Me+ee}]`),"vec4(0.0)")};\n}\n`,
+       Ie = `\n${re("colorPositionsAt",Ze(ue.colorPositions),me.b/4)}\n${re("color1At",Ze(ue.color1),me.b)}\n${re("color2At",Ze(ue.color2),me.b)}\n${re("velocityAt",Ze(ue.SO),me.b)}\n${re("remapStopAt",Ze(ue.remap),me.b)}\nfloat componentAt(vec4 v, int j) {\n\treturn ${Se("j",4,(e … [truncated]
+       De = (ee, Me, Pe, Be) => ee ? `${Pe}(${Be})` : `gpuParticleSystem[${Me} + ${Be}]`,
+       be = ee => `gpuParticleSystem[${ee>>2}].${"xyzw"[3&ee]}`,
+       ve = ee => `\nprecision highp float;\nprecision highp int;\nprecision highp usampler2D;\n\n#define MAX_STOPS ${me.b}\n#define COLOR_POSITIONS ${Ze(ue.colorPositions)}\n#define COLOR1 ${Ze(ue.color1)}\n#define COLOR2 ${Ze(ue.color2)}\n#define VELOCITY ${Ze(ue.SO)}\n#define R … [truncated]
```

#### 11. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L75` → after: `L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR75) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L75) · [Before (L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L75)

```diff
-     Ix.d.ShadersStore[`${Nx}VertexShader`] = Fx(!1), Ix.d.ShadersStore[`${Nx}PixelShader`] = ux, Ix.d.ShadersStore[`${Ax}VertexShader`] = Fx(!0), Ix.d.ShadersStore[`${Ax}PixelShader`] = ux;
+     de.d.ShadersStore[`${Oe}VertexShader`] = ve(!1), de.d.ShadersStore[`${Oe}PixelShader`] = ne, de.d.ShadersStore[`${Re}VertexShader`] = ve(!0), de.d.ShadersStore[`${Re}PixelShader`] = ne;
```

#### 12. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L78-L80` → after: `L78-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L78-L80) · [Before (L78-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L78-L80)

```diff
-     var bx = Ox(41088),
-       Mx = Ox(54958);
-     class Qx extends bx.b {
+     var oe = Pe(41304),
+       we = Pe(55274);
+     class Je extends oe.d {
```

#### 13. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L82)

```diff
-         super(xx, Hx, Ox), this.renderer = Ox, this.oN = rx, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(jx.p), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
+         super(ee, Me, Pe), this.renderer = Pe, this.PO = Be, this.id = void 0, this.renderingGroupId = 0, this.layerMask = 268435455, this.records = void 0, this.uniforms = new Float32Array(me.l), this.uniformBits = new Uint32Array(this.uniforms.buffer), this.ramp = null, this.ra … [truncated]
```

#### 14. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L89-L91` → after: `L89-L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L89-L91) · [Before (L89-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L89-L91)

```diff
-             const xx = Math.floor(hx / jx.n),
-               Ox = Math.min(Hx, (xx + 1) * jx.n);
-             rx.texSubImage2D(rx.TEXTURE_2D, 0, hx % jx.n * 4, xx, 4 * (Ox - hx), 1, rx.RGBA_INTEGER, rx.UNSIGNED_INT, Kx, hx * jx.i), hx = Ox
+             const ee = Math.floor(Ee / me.k),
+               Pe = Math.min(Me, (ee + 1) * me.k);
+             Be.texSubImage2D(Be.TEXTURE_2D, 0, Ee % me.k * 4, ee, 4 * (Pe - Ee), 1, Be.RGBA_INTEGER, Be.UNSIGNED_INT, fe, Ee * me.d), Ee = Pe
```

#### 15. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L95)

```diff
-         const Kx = rx.rj();
+         const fe = Be.xd();
```

#### 16. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L98-L99` → after: `L98-L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L98-L99) · [Before (L98-L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L98-L99)

```diff
-           cx = Math.min(hx, jx.n);
-         this.records = Kx.createRawTexture(null, 4 * cx, Math.ceil(hx / cx), Dx.e.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Dx.e.TEXTURE_NEAREST_SAMPLINGMODE, null, Dx.e.TEXTURETYPE_UNSIGNED_INTEGER)
+           Ne = Math.min(Ee, me.k);
+         this.records = fe.createRawTexture(null, 4 * Ne, Math.ceil(Ee / Ne), Ue.c.TEXTUREFORMAT_RGBA_INTEGER, !1, !1, Ue.c.TEXTURE_NEAREST_SAMPLINGMODE, null, Ue.c.TEXTURETYPE_UNSIGNED_INTEGER)
```

#### 17. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L102-L103` → after: `L102-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L102-L103) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L102-L103)

```diff
-         let xx = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.oN.getAnimationRatio() || 1;
-         const Hx = this.oN.getFrameId();
+         let ee = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : this.PO.getAnimationRatio() || 1;
+         const Me = this.PO.getFrameId();
```

#### 18. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L116-L117` → after: `L116-L117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L116-L117) · [Before (L116-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L116-L117)

```diff
-         (0, Mx.f)(this, this.uniforms, this.uniformBits, xx);
-         for (const Ox of jx.s) this.uniforms[Ox] = this.uniformBits[Ox];
+         (0, we.h)(this, this.uniforms, this.uniformBits, ee);
+         for (const Pe of me.p) this.uniforms[Pe] = this.uniformBits[Pe];
```

#### 19. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L119)

```diff
-         (0, Mx.i)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Hx = this.ramp) || void 0 === Hx || Hx.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = ox.d.CreateRGBATexture(this.rampTexels.texels, jx.m, … [truncated]
+         (0, we.j)(this, this.rampTexels) && (0 === this.rampTexels.key.length ? (null === (Me = this.ramp) || void 0 === Me || Me.dispose(), this.ramp = null) : this.ramp ? this.ramp.update(this.rampTexels.texels) : this.ramp = Ke.e.CreateRGBATexture(this.rampTexels.texels, me.h, … [truncated]
```

#### 20. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L129)

```diff
-         this.oN = xx, this.reportFailure = Hx, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Nx, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
+         this.PO = ee, this.reportFailure = Me, this.failed = !1, this.engine = void 0, this.effect = void 0, this.multiplyEffect = void 0, this.linkingPair = !1, this.pairFailure = null, this.shader = Oe, this.whiteRamp = void 0, this.vertexBuffers = {}, this.frame = new Float32A … [truncated]
```

#### 21. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L132` → after: `L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L132) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L132)

```diff
-         null === rx && null !== Ox ? (console.warn(`GPU particles link their fallback here: ${Ox}`), this.reportFailure(Ox, !0)) : null !== rx && this.fail(rx === mx ? mx : null !== Ox && void 0 !== Ox ? Ox : rx)
+         null === Be && null !== Pe ? (console.warn(`GPU particles link their fallback here: ${Pe}`), this.reportFailure(Pe, !0)) : null !== Be && this.fail(Be === Xe ? Xe : null !== Pe && void 0 !== Pe ? Pe : Be)
```

#### 22. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L135-L138` → after: `L135-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L135-L138) · [Before (L135-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L135-L138)

```diff
-         const Ox = jx.n * this.engine.getCaps().maxTextureSize;
-         Hx > Ox && this.warnOnce(`capacity:${xx}`, `particle system ${xx} holds ${Ox} particles, not ${Hx}: its records texture's limit`);
-         const rx = new Qx(xx, Math.min(Hx, Ox), this, this.oN);
-         return this.oN.addParticleSystem(rx), rx
+         const Pe = me.k * this.engine.getCaps().maxTextureSize;
+         Me > Pe && this.warnOnce(`capacity:${ee}`, `particle system ${ee} holds ${Pe} particles, not ${Me}: its records texture's limit`);
+         const Be = new Je(ee, Math.min(Me, Pe), this, this.PO);
+         return this.PO.addParticleSystem(Be), Be
```

#### 23. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L143)

```diff
-         for (const rx of (0, ix.h)(xx.blendMode))
+         for (const Be of (0, ke.j)(ee.blendMode))
```

#### 24. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L148)

```diff
-         this.oN._toBeDisposed.push(xx)
+         this.PO._toBeDisposed.push(ee)
```

#### 25. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L151` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L151) · [Before (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L151)

```diff
-         this.oN.removeParticleSystem(xx), xx.releaseGl()
+         this.PO.removeParticleSystem(ee), ee.releaseGl()
```

#### 26. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L158)

```diff
-           oN: rx,
+           PO: Be,
```

#### 27. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L164` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L164) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L164)

```diff
-           Jx = null !== (Hx = xx.ramp) && void 0 !== Hx ? Hx : this.whiteRamp;
+           Qe = null !== (Me = ee.ramp) && void 0 !== Me ? Me : this.whiteRamp;
```

#### 28. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L166` → after: `L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L166) · [Before (L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L166)

```diff
-         for (const tx of (0, ix.h)(xx.blendMode)) {
+         for (const Fe of (0, ke.j)(ee.blendMode)) {
```

#### 29. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L168` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L168) · [Before (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L168)

```diff
-           Ox.enableEffect(Hx), Hx.setTexture("gpuParticleTexture", xx.texture.mirror), Hx.setTexture("gpuParticleRampTexture", Jx), Hx._bindTexture("gpuParticleRecords", xx.records), Hx.setMatrix("gpuParticleView", rx.getViewMatrix()), Hx.setMatrix("gpuParticleProjection", rx.get … [truncated]
+           Pe.enableEffect(Me), Me.setTexture("gpuParticleTexture", ee.texture.mirror), Me.setTexture("gpuParticleRampTexture", Qe), Me._bindTexture("gpuParticleRecords", ee.records), Me.setMatrix("gpuParticleView", Be.getViewMatrix()), Me.setMatrix("gpuParticleProjection", Be.get … [truncated]
```

#### 30. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L170` → after: `L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L170) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L170)

```diff
-         return Ox.setAlphaMode(Dx.e.ALPHA_DISABLE), cx
+         return Pe.setAlphaMode(Ue.c.ALPHA_DISABLE), Ne
```

#### 31. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L190` → after: `L190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L190) · [Before (L190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L190)

```diff
-             if (Hx) return `${rx} ${Hx}`
+             if (Me) return `${Be} ${Me}`
```

#### 32. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L199` → after: `L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L199) · [Before (L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L199)

```diff
-         return xx === ix.e ? this.multiplyEffect : this.effect
+         return ee === ke.c ? this.multiplyEffect : this.effect
```

#### 33. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L204` → after: `L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L204) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L204)

```diff
-           xx === this.shader && this.programFailed(null !== (rx = this.gl()) && void 0 !== rx && rx.isContextLost() ? mx : function(xx) {
+           ee === this.shader && this.programFailed(null !== (Be = this.gl()) && void 0 !== Be && Be.isContextLost() ? Xe : function(ee) {
```

#### 34. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L211` → after: `L211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L211) · [Before (L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L211)

```diff
-         this.linkingPair ? this.pairFailure ??= xx : this.fail(xx)
+         this.linkingPair ? this.pairFailure ??= ee : this.fail(ee)
```

#### 35. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L215-L216` → after: `L215-L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L215-L216) · [Before (L215-L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L215-L216)

```diff
-           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${xx}`), this.reportFailure(xx, !1);
-           for (const xx of this.oN.QG.slice()) xx instanceof Qx && xx.disposeOnStop && xx.dispose()
+           this.failed = !0, console.warn(`GPU particles cannot compile here, so new particle systems are Babylon's: ${ee}`), this.reportFailure(ee, !1);
+           for (const ee of this.PO.GJ.slice()) ee instanceof Je && ee.disposeOnStop && ee.dispose()
```

#### 36. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L220-L221` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L220-L221) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L220-L221)

```diff
-     var nx = Ox(42528);
-     class lx extends nx.e {
+     var Ge = Pe(42842);
+     class Ve extends Ge.c {
```

#### 37. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L234-L250` → after: `L234-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L234-L250) · [Before (L234-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L234-L250)

```diff
-     var Ex = Ox(42973),
-       Rx = Ox(43704),
-       Ux = Ox(42667),
-       qx = Ox(42933),
-       Lx = Ox(42924),
-       Vx = Ox(42841),
-       wx = Ox(43767),
-       Bx = Ox(39886),
-       Zx = Ox(54962),
-       gx = Ox(54967),
-       Cx = Ox(54974),
-       kx = Ox(42867),
-       yx = Ox(4208),
-       vx = Ox(39751),
-       xH = Ox(43064),
-       HH = Ox(39835),
- ... (1 more removed lines; see GitHub link above)
+     var Ce = Pe(43203),
+       We = Pe(43903),
+       Ye = Pe(42955),
+       Te = Pe(43172),
+       xe = Pe(43163),
+       He = Pe(43098),
+       qe = Pe(43955),
+       ze = Pe(39990),
+       pe = Pe(55281),
+       ce = Pe(55290),
+       je = Pe(55298),
+       se = Pe(43112),
+       he = Pe(4146),
+       te = Pe(39862),
+       eM = Pe(43311),
+       MM = Pe(39940),
+ ... (1 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L254)

```diff
-       const Hx = xx.YG;
+       const Me = ee.aJ;
```

#### 39. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L258` → after: `L258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L258) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L258)

```diff
-           Kx = rx.Sj();
+           fe = Be.jd();
```

#### 40. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L265)

```diff
-         this.xX = xx, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Hx.onBeforeActiveMeshesEvaluationObservable.add((() => {
+         this.Ik = ee, this.culled = 0, this.armed = !1, this.vis = null, this.eye = [0, 0, 0], this.passable = new Set, this.meshes = [], this.cellSlots = new Int32Array(256), this.count = 0, Me.onBeforeActiveMeshesEvaluationObservable.add((() => {
```

#### 41. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L275-L278` → after: `L275-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L275-L278) · [Before (L275-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L275-L278)

```diff
-           xX: rx
-         } = this, Kx = null === (Hx = rx.JG) || void 0 === Hx ? void 0 : Hx.visibility;
-         if (!Kx || !xx || rx.yo.Yj) return !1;
-         if (!(rx.Ki.BJx[0] >= HH.i)) return !1;
+           Ik: Be
+         } = this, fe = null === (Me = Be.OJ) || void 0 === Me ? void 0 : Me.visibility;
+         if (!fe || !ee || Be.SK.km) return !1;
+         if (!(Be.nK.ZFe[0] >= MM.d)) return !1;
```

#### 42. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L281` → after: `L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L281) · [Before (L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L281)

```diff
-         const cx = rx.NX,
+         const Ne = Be.Wk,
```

#### 43. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L284` → after: `L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L284) · [Before (L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L284)

```diff
-         return tx[0] = Jx.x + cx[0], tx[1] = Jx.y + cx[1], tx[2] = Jx.z + cx[2], !!Kx.eyeClear(tx[0], tx[1], tx[2], xx.minZ, hx, rx.Ki) && (this.vis = Kx, this.passable.clear(), this.count = 0, !0)
+         return Fe[0] = Qe.x + Ne[0], Fe[1] = Qe.y + Ne[1], Fe[2] = Qe.z + Ne[2], !!fe.eyeClear(Fe[0], Fe[1], Fe[2], ee.minZ, Ee, Be.nK) && (this.vis = fe, this.passable.clear(), this.count = 0, !0)
```

#### 44. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L305-L306` → after: `L305-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L305-L306) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L305-L306)

```diff
-           Ki: Jx
-         } = this.xX, [tx, Sx] = Jx.BJx, Dx = null !== Ox && Ox.update(rx[0], rx[1], rx[2], Jx.Uo, tx, Sx, this.passable);
+           nK: Qe
+         } = this.Ik, [Fe, ge] = Qe.ZFe, Ue = null !== Pe && Pe.update(Be[0], Be[1], Be[2], Qe.KK, Fe, ge, this.passable);
```

#### 45. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L317` → after: `L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L317) · [Before (L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L317)

```diff
-           kx.i.prototype.push.call(xx, rx)
+           se.g.prototype.push.call(ee, Be)
```

#### 46. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L322-L327` → after: `L322-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L322-L327) · [Before (L322-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L322-L327)

```diff
-     var hH = Ox(39817),
-       cH = Ox(39761),
-       JH = Ox(43039),
-       tH = Ox(54982),
-       SH = Ox(43047),
-       DH = Ox(42989);
+     var EM = Pe(39926),
+       NM = Pe(39872),
+       QM = Pe(43297),
+       FM = Pe(55300),
+       gM = Pe(43302),
+       UM = Pe(43225);
```

#### 47. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L341-L342` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L341-L342) · [Before (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L341-L342)

```diff
-       if (!Hx || !0 !== Hx[vx.l]) return;
-       const Ox = Hx[vx.q],
+       if (!Me || !0 !== Me[te.t]) return;
+       const Pe = Me[te.x],
```

#### 48. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L350` → after: `L350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L350) · [Before (L350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L350)

```diff
-       const Hx = xx.YG;
+       const Me = ee.aJ;
```

#### 49. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L352` → after: `L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L352) · [Before (L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L352)

```diff
-         const xx = Hx[Ox].Sj();
+         const ee = Me[Pe].jd();
```

#### 50. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L356` → after: `L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L356) · [Before (L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L356)

```diff
-         const xx = Hx[Ox].Sj();
+         const ee = Me[Pe].jd();
```

#### 51. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L366` → after: `L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L366) · [Before (L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L366)

```diff
-       if ("function" !== typeof Ox) throw new Error(`terrainDrawState: Babylon has no ${Hx} to hook`);
+       if ("function" !== typeof Pe) throw new Error(`terrainDrawState: Babylon has no ${Me} to hook`);
```

#### 52. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L371` → after: `L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L371) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L371)

```diff
-       const hx = Ox.Ki.Uo,
+       const Ee = Pe.nK.KK,
```

#### 53. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L375` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L375) · [Before (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L375)

```diff
-         Sx = new hH.d(hx, xx.rj());
+         ge = new EM.d(Ee, ee.xd());
```

#### 54. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L377` → after: `L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L377) · [Before (L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L377)

```diff
-         if (fH.has(xx) || (fH.add(xx), xx.onContextLostObservable.add(IH), xx.Oj.add(IH)), AH) return;
+         if (uM.has(ee) || (uM.add(ee), ee.onContextLostObservable.add(dM), ee.Td.add(dM)), RM) return;
```

#### 55. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L407` → after: `L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L407) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L407)

```diff
-       }(xx.rj());
+       }(ee.xd());
```

#### 56. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L422-L423` → after: `L422-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L422-L423) · [Before (L422-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L422-L423)

```diff
-             Ox = xx.xtx[0],
-             rx = xx.xtx[1];
+             Pe = ee.nFe[0],
+             Be = ee.nFe[1];
```

#### 57. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L439` → after: `L439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L439) · [Before (L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L439)

```diff
-             hx = tx.qo(xx.activeCamera),
+             Ee = Fe.kK(ee.activeCamera),
```

#### 58. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L442` → after: `L442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L442) · [Before (L442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L442)

```diff
-             const Hx = xx.rj().currentRenderPassId;
+             const Me = ee.xd().currentRenderPassId;
```

#### 59. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L459` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L459) · [Before (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L459)

```diff
-             if (!xH.d.IsInFrustum(Hx.xtx, rx)) continue;
+             if (!eM.e.IsInFrustum(Me.nFe, Be)) continue;
```

#### 60. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L469)

```diff
-                 if (cx && rx[Hx] === Sx) Xx && 1 === Kx[Hx] && rH(ix) && 0, tx.see(ix, 1 === Kx[Hx] ? ox : -1);
+                 if (Ne && Be[Me] === ge) ie && 1 === fe[Me] && BM(ke) && 0, Fe.see(ke, 1 === fe[Me] ? Ke : -1);
```

#### 61. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L476` → after: `L476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L476) · [Before (L476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L476)

```diff
-                 } else hx ? ax(ix, ox, !0 === ix.metadata[cH.l]) : kx.i.prototype.push.call(Ox, ix)
+                 } else Ee ? Se(ke, Ke, !0 === ke.metadata[NM.l]) : se.g.prototype.push.call(Pe, ke)
```

#### 62. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L483` → after: `L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L483) · [Before (L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L483)

```diff
-         const hx = Hx.vJx;
+         const Ee = Me.vFe;
```

#### 63. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L486` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L486) · [Before (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L486)

```diff
-           Hx.isEnabled() && kx.i.prototype.push.call(rx, Hx)
+           Me.isEnabled() && se.g.prototype.push.call(Be, Me)
```

#### 64. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L490-L491` → after: `L490-L491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L490-L491) · [Before (L490-L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L490-L491)

```diff
-         Htx: () => tx.culled,
-         Khx: (xx, Hx) => {
+         AFe: () => Fe.culled,
+         JEe: (ee, Me) => {
```

#### 65. `bundles/bloxd.io/chunks/js/babylon-backend.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115dR495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/f073aec0700189c3b532da8188c7d6280603af41...build/bloxd.io/1zrnn8.1a81ae0c#diff-7b57d0b0f82943f53f25aaeabf45cdbe95d65c889f855fe467f9fd4db116115d) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/1zrnn8.1a81ae0c/bundles/bloxd.io/chunks/js/babylon-backend.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/f073aec0700189c3b532da8188c7d6280603af41/bundles/bloxd.io/chunks/js/babylon-backend.js#L495)

```diff
-             Sx = `${Kx}|${Jx}|${tx}`;
+             ge = `${fe}|${Qe}|${Fe}`;
```
