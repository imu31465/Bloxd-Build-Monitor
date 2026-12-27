# Changed — Bundle Modifications Report (Part 105 / 125)

- **Updated at**: `2026-12-27T19:57 JST`
- **Part**: `105 / 125` (**388** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 104](part-104.md) · [Part 106 →](part-106.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (4rici8.5a649d89 → vulf6.a745cd61 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (381 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d)

#### 303. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2214` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2230) · [Before (L2214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2214)

```diff
-     var rR = Ui(43984);
+     var es = QZ(44519);
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2218` → after: `L2234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2234) · [Before (L2218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2218)

```diff
-       if (!ii) return rR.h;
+       if (!ZZ) return es.g;
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2227-L2229` → after: `L2243-L2245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2243-L2245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2243-L2245) · [Before (L2227-L2229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2227-L2229)

```diff
-         null !== ii.game && ui.push(`Game: ${ii.game}.`);
-         const Ui = null === ii.health ? "" : `, health ${Math.round(ii.health)}${null===ii.maxHealth?"":` of ${Math.round(ii.maxHealth)}`}`;
-         ui.push(`The player (the creator) stands at ${hR(ii.position)}${Ui}, ${ii.creative?"in":"not in"} creative mode.`);
+         null !== ZZ.game && fZ.push(`Game: ${ZZ.game}.`);
+         const QZ = null === ZZ.health ? "" : `, health ${Math.round(ZZ.health)}${null===ZZ.maxHealth?"":` of ${Math.round(ZZ.maxHealth)}`}`;
+         fZ.push(`The player (the creator) stands at ${Ss(ZZ.position)}${QZ}, ${ZZ.creative?"in":"not in"} creative mode.`);
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2231-L2233` → after: `L2247-L2249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2247-L2249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2247-L2249) · [Before (L2231-L2233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2231-L2233)

```diff
-         ui.push(ei ? `Holding (slot ${ii.heldSlot}): ${gR(ei)}.` : `Holding nothing (slot ${ii.heldSlot} is empty).`);
-         const Ri = ii.slots.flatMap(((ii, ui) => ii ? [`slot ${ui}: ${gR(ii)}`] : []));
-         ui.push(Ri.length > 0 ? `Inventory: ${Ri.join(", ")}.` : "Inventory: empty.");
+         fZ.push(aZ ? `Holding (slot ${ZZ.heldSlot}): ${Ls(aZ)}.` : `Holding nothing (slot ${ZZ.heldSlot} is empty).`);
+         const sZ = ZZ.slots.flatMap(((ZZ, fZ) => ZZ ? [`slot ${fZ}: ${Ls(ZZ)}`] : []));
+         fZ.push(sZ.length > 0 ? `Inventory: ${sZ.join(", ")}.` : "Inventory: empty.");
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2240` → after: `L2256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2256) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2256) · [Before (L2240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2240)

```diff
-             const Ui = "player" === ii.kind ? `player "${ii.name||"?"}"` : ii.name && ii.name !== ii.kind ? `${ii.kind} "${ii.name}"` : ii.kind,
+             const QZ = "player" === ZZ.kind ? `player "${ZZ.name||"?"}"` : ZZ.name && ZZ.name !== ZZ.kind ? `${ZZ.kind} "${ZZ.name}"` : ZZ.kind,
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2242` → after: `L2258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2258) · [Before (L2242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2242)

```diff
-             ui.push(`- ${Ui} at ${hR(ii.position)}, ${ei} block${1===ei?"":"s"} away`)
+             fZ.push(`- ${QZ} at ${Ss(ZZ.position)}, ${aZ} block${1===aZ?"":"s"} away`)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2244` → after: `L2260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2260) · [Before (L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2244)

```diff
-           mi.length > 20 && ui.push(`- and ${mi.length-20} more further away`)
+           pZ.length > 20 && fZ.push(`- and ${pZ.length-20} more further away`)
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2246` → after: `L2262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2262) · [Before (L2246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2246)

```diff
-         return ii.droppedItems > 0 && ui.push(`${ii.droppedItems} dropped item${1===ii.droppedItems?" is":"s are"} on the ground nearby.`), ui.join("\n")
+         return ZZ.droppedItems > 0 && fZ.push(`${ZZ.droppedItems} dropped item${1===ZZ.droppedItems?" is":"s are"} on the ground nearby.`), fZ.join("\n")
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2248` → after: `L2264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2264) · [Before (L2248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2248)

```diff
-         game: null !== (ui = (0, Bu.b)().gameNameWithVariation) && void 0 !== ui ? ui : null,
+         game: null !== (fZ = (0, xf.e)().gameNameWithVariation) && void 0 !== fZ ? fZ : null,
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2250-L2252` → after: `L2266-L2268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2266-L2268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2266-L2268) · [Before (L2250-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2250-L2252)

```diff
-         health: null !== (Ui = Ii.e.get("_health")) && void 0 !== Ui ? Ui : null,
-         maxHealth: null !== (ei = Ii.e.get("_totalMaxHealth")) && void 0 !== ei ? ei : null,
-         creative: !0 === Ii.e.get("creative"),
+         health: null !== (QZ = NZ.c.get("_health")) && void 0 !== QZ ? QZ : null,
+         maxHealth: null !== (aZ = NZ.c.get("_totalMaxHealth")) && void 0 !== aZ ? aZ : null,
+         creative: !0 === NZ.c.get("creative"),
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2270-L2271` → after: `L2286-L2287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2286-L2287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2286-L2287) · [Before (L2270-L2271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2270-L2271)

```diff
-           const ii = ui.bY(ui.localId);
-           return null !== ii && void 0 !== ii && ii.every(Number.isFinite) ? ii : null
+           const ZZ = fZ.eW(fZ.localId);
+           return null !== ZZ && void 0 !== ZZ && ZZ.every(Number.isFinite) ? ZZ : null
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2273` → after: `L2289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2289) · [Before (L2273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2273)

```diff
-         chunkBlocks: ii => Ui.isLoaded(ii[0], ii[1], ii[2]) ? (ii, ui, ei) => Ui.ov(ii, ui, ei) : null,
+         chunkBlocks: ZZ => QZ.isLoaded(ZZ[0], ZZ[1], ZZ[2]) ? (ZZ, fZ, aZ) => QZ.ZI(ZZ, fZ, aZ) : null,
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2289-L2291` → after: `L2305-L2307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2305-L2307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2305-L2307) · [Before (L2289-L2291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2289-L2291)

```diff
-             if (null === Wi || ui.isLocal(mi) || li >>> Hi.b !== Hi.r.Lifeform) continue;
-             const Gi = ui.bY(mi),
-               Ii = TR.f[li & Hi.f];
+             if (null === GZ || fZ.isLocal(pZ) || yZ >>> dZ.c !== dZ.q.Lifeform) continue;
+             const rZ = fZ.eW(pZ),
+               NZ = As.h[yZ & dZ.e];
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2294` → after: `L2310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2310) · [Before (L2294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2294)

```diff
-               name: null !== (ei = ii.clientApi.getEntityName(Wi)) && void 0 !== ei ? ei : null,
+               name: null !== (aZ = ZZ.clientApi.getEntityName(GZ)) && void 0 !== aZ ? aZ : null,
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2302` → after: `L2318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2318) · [Before (L2302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2302)

```diff
-           for (let Ui = 0; Ui < ui.idStr.length; Ui++) null !== ui.idStr[Ui] && ui.kinds[Ui] >>> Hi.b === Hi.r.Item && ii++;
+           for (let QZ = 0; QZ < fZ.idStr.length; QZ++) null !== fZ.idStr[QZ] && fZ.kinds[QZ] >>> dZ.c === dZ.q.Item && ZZ++;
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2309` → after: `L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2325) · [Before (L2309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2309)

```diff
-           if (!ii) return rR.d;
+           if (!ZZ) return es.e;
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2312-L2313` → after: `L2328-L2329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2328-L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2328-L2329) · [Before (L2312-L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2312-L2313)

```diff
-           const ei = Vi.e.HS,
-             Ri = (0, qR.e)(null !== ui && void 0 !== ui ? ui : Ui, ei),
+           const aZ = XZ.h.IC,
+             sZ = (0, Ws.k)(null !== fZ && void 0 !== fZ ? fZ : QZ, aZ),
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2315` → after: `L2331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2331) · [Before (L2315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2315)

```diff
-           return Wi ? (0, qR.b)(Ri, ei, ((ui, Ui, ei) => {
+           return GZ ? (0, Ws.e)(sZ, aZ, ((fZ, QZ, aZ) => {
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2318-L2320` → after: `L2334-L2336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2334-L2336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2334-L2336) · [Before (L2318-L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2318-L2320)

```diff
-           }), Ui) : `The chunk from ${Ri.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${Ui.map(Math.floor).join(" ")}.`
-         }(jR((0, mi.k)()), ii)),
-         worldCodeAiGameState: () => Promise.resolve(kR(jR((0, mi.k)())))
+           }), QZ) : `The chunk from ${sZ.join(" ")} isn't loaded: only chunks near the player are. The player's feet are at ${QZ.map(Math.floor).join(" ")}.`
+         }(Xs((0, pZ.h)()), ZZ)),
+         worldCodeAiGameState: () => Promise.resolve(Ms(Xs((0, pZ.h)())))
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2329` → after: `L2345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2345) · [Before (L2329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2329)

```diff
-             return null !== (ui = null === (Ui = ii.runtime()) || void 0 === Ui ? void 0 : Ui.currentViewer) && void 0 !== ui ? ui : null
+             return null !== (fZ = null === (QZ = ZZ.runtime()) || void 0 === QZ ? void 0 : QZ.currentViewer) && void 0 !== fZ ? fZ : null
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2351` → after: `L2367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2367) · [Before (L2351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2351)

```diff
-             ui && Ui && ui.seek(Math.max(0, Math.min(Ui.totalTicks - 1, Ui.xS + ii * ti._d)))
+             fZ && QZ && fZ.seek(Math.max(0, Math.min(QZ.totalTicks - 1, QZ.oC + ZZ * cZ.Ud)))
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2357-L2358` → after: `L2373-L2374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2373-L2374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2373-L2374) · [Before (L2357-L2358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2357-L2358)

```diff
-                 Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.view) && void 0 !== ii ? ii : null;
-               return null === ui || null === Ui || Ui.state === ti.Jd.None ? (li = null, null) : (li = (0, Pi.p)(li, {
+                 QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null;
+               return null === fZ || null === QZ || QZ.state === cZ.Hd.None ? (yZ = null, null) : (yZ = (0, CZ.o)(yZ, {
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2360` → after: `L2376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2376) · [Before (L2360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2360)

```diff
-                 xS: Ui.xS,
+                 oC: QZ.oC,
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2362-L2363` → after: `L2378-L2379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2378-L2379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2378-L2379) · [Before (L2362-L2363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2362-L2363)

```diff
-                 ZP: ti._d,
-                 playing: Ui.state === ti.Jd.Playing,
+                 YC: cZ.Ud,
+                 playing: QZ.state === cZ.Hd.Playing,
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2372-L2373` → after: `L2388-L2389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2388-L2389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2388-L2389) · [Before (L2372-L2373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2372-L2373)

```diff
-                 Ui = null !== (ii = null === ui || void 0 === ui ? void 0 : ui.view) && void 0 !== ii ? ii : null;
-               return null === ui || null === Ui || Ui.state === ti.Jd.None ? (Gi = null, null) : (Gi = (0, Pi.p)(Gi, {
+                 QZ = null !== (ZZ = null === fZ || void 0 === fZ ? void 0 : fZ.view) && void 0 !== ZZ ? ZZ : null;
+               return null === fZ || null === QZ || QZ.state === cZ.Hd.None ? (rZ = null, null) : (rZ = (0, CZ.o)(rZ, {
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2383` → after: `L2399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2399) · [Before (L2383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2383)

```diff
-               return null !== (ui = null === (Ui = ii.runtime()) || void 0 === Ui ? void 0 : Ui.recorder.current) && void 0 !== ui ? ui : nU.b.states.replayRecorder.current()
+               return null !== (fZ = null === (QZ = ZZ.runtime()) || void 0 === QZ ? void 0 : QZ.recorder.current) && void 0 !== fZ ? fZ : XQ.c.states.replayRecorder.current()
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2386-L2388` → after: `L2402-L2404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2402-L2404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2402-L2404) · [Before (L2386-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2386-L2388)

```diff
-               current: kU.c,
-               watch: ii => (0, Si.k)("replayViewer|videoExportChanged", (() => {
-                 ii((0, kU.c)())
+               current: eQ.d,
+               watch: ZZ => (0, IZ.p)("replayViewer|videoExportChanged", (() => {
+                 ZZ((0, eQ.d)())
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2401` → after: `L2417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2417) · [Before (L2401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2401)

```diff
-             !0 === (null === (ei = mi()) || void 0 === ei ? void 0 : ei.isOpen) && Promise.all([Ui.e(138), Ui.e(93)]).then((() => Ui(65224))).then((Ui => {
+             !0 === (null === (aZ = pZ()) || void 0 === aZ ? void 0 : aZ.isOpen) && Promise.all([QZ.e(138), QZ.e(93)]).then((() => QZ(65932))).then((QZ => {
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2409` → after: `L2425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2425) · [Before (L2409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2409)

```diff
-                   return null !== (ui = null === (Ui = ii.canvas) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : null
+                   return null !== (fZ = null === (QZ = ZZ.canvas) || void 0 === QZ ? void 0 : QZ.call(ZZ)) && void 0 !== fZ ? fZ : null
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2425` → after: `L2441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2441) · [Before (L2425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2425)

```diff
-               if ((0, kU.c)()) return;
+               if ((0, eQ.d)()) return;
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2444` → after: `L2460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2460) · [Before (L2444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2444)

```diff
-               (0, kU.c)() || (ii ? null === (ui = mi()) || void 0 === ui || ui.play() : null === (Ui = mi()) || void 0 === Ui || Ui.pause())
+               (0, eQ.d)() || (ZZ ? null === (fZ = pZ()) || void 0 === fZ || fZ.play() : null === (QZ = pZ()) || void 0 === QZ || QZ.pause())
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2449` → after: `L2465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2465) · [Before (L2449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2449)

```diff
-                 xS: Ui,
+                 oC: QZ,
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2493` → after: `L2509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2509) · [Before (L2493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2493)

```diff
-               return !(0, kU.c)() && (null !== (ui = null === (Ui = mi()) || void 0 === Ui ? void 0 : Ui.crop(ei, Ri)) && void 0 !== ui && ui)
+               return !(0, eQ.d)() && (null !== (fZ = null === (QZ = pZ()) || void 0 === QZ ? void 0 : QZ.crop(aZ, sZ)) && void 0 !== fZ && fZ)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2498` → after: `L2514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2514) · [Before (L2498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2498)

```diff
-                 Ui.e(166).then((() => Ui(42198))).then((ui => {
+                 QZ.e(165).then((() => QZ(42725))).then((fZ => {
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2535` → after: `L2551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2551) · [Before (L2535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2535)

```diff
-                 ER: Ri,
+                 lQ: sZ,
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2537` → after: `L2553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2553) · [Before (L2537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2537)

```diff
-                 fR: mi
+                 xQ: pZ
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2565` → after: `L2581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2581) · [Before (L2565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2565)

```diff
-               ei = null !== (ui = null === Ui || void 0 === Ui ? void 0 : Ui.view) && void 0 !== ui ? ui : null;
+               aZ = null !== (fZ = null === QZ || void 0 === QZ ? void 0 : QZ.view) && void 0 !== fZ ? fZ : null;
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2568` → after: `L2584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2584) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2584) · [Before (L2568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2568)

```diff
-             })(ii) : HU.has(ii) ? Yi.replayAction(ii) : "replayPlayPause" === ii ? Ui && ei && ei.state !== ti.Jd.None && Yi.setReplayPlaying(ei.state !== ti.Jd.Playing) : "replayChangeCameraMode" === ii ? null === Ui || void 0 === Ui || Ui.cycleCameraMode() : "replayExit" === ii … [truncated]
+             })(ZZ) : EQ.has(ZZ) ? hZ.replayAction(ZZ) : "replayPlayPause" === ZZ ? QZ && aZ && aZ.state !== cZ.Hd.None && hZ.setReplayPlaying(aZ.state !== cZ.Hd.Playing) : "replayChangeCameraMode" === ZZ ? null === QZ || void 0 === QZ || QZ.cycleCameraMode() : "replayExit" === ZZ … [truncated]
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2578` → after: `L2594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2594) · [Before (L2578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2578)

```diff
-               return !0 !== (null === (ui = mi()) || void 0 === ui ? void 0 : ui.isOpen) ? null : null !== (Ui = null === (ei = ii.cameraView) || void 0 === ei ? void 0 : ei.call(ii)) && void 0 !== Ui ? Ui : null
+               return !0 !== (null === (fZ = pZ()) || void 0 === fZ ? void 0 : fZ.isOpen) ? null : null !== (QZ = null === (aZ = ZZ.cameraView) || void 0 === aZ ? void 0 : aZ.call(ZZ)) && void 0 !== QZ ? QZ : null
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2589` → after: `L2605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2605) · [Before (L2589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2589)

```diff
-               Ui !== si && (si = Ui, Si.h.dS("connectedGameChanged")), ui.fire()
+               QZ !== nZ && (nZ = QZ, IZ.l.jI("connectedGameChanged")), fZ.fire()
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2598-L2599` → after: `L2614-L2615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2614-L2615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2614-L2615) · [Before (L2598-L2599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2598-L2599)

```diff
-                   return void((0, ku.e)() || Yi.saveClip())
-               }(0, kU.c)() || ("replayViewerOpen" !== ii ? ii.startsWith("replay") && ((0, ku.e)() || !0 === (null === (ui = mi()) || void 0 === ui ? void 0 : ui.inPlayback)) && di(ii) : Qi("toggle"))
+                   return void((0, Lf.d)() || hZ.saveClip())
+               }(0, eQ.d)() || ("replayViewerOpen" !== ZZ ? ZZ.startsWith("replay") && ((0, Lf.d)() || !0 === (null === (fZ = pZ()) || void 0 === fZ ? void 0 : fZ.inPlayback)) && oZ(ZZ) : qZ("toggle"))
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2604` → after: `L2620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2620) · [Before (L2604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2604)

```diff
-         runtime: Ri.p,
+         runtime: sZ.r,
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2607` → after: `L2623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2623) · [Before (L2607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2607)

```diff
-           const ui = null === (ii = (0, mi.k)()) || void 0 === ii ? void 0 : ii.renderFrame;
+           const fZ = null === (ZZ = (0, pZ.h)()) || void 0 === ZZ ? void 0 : ZZ.renderFrame;
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2617` → after: `L2633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2633) · [Before (L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2617)

```diff
-           return null !== (ii = null === (ui = (Ui = (0, Wi.N)()).canvas) || void 0 === ui ? void 0 : ui.call(Ui)) && void 0 !== ii ? ii : null
+           return null !== (ZZ = null === (fZ = (QZ = (0, GZ.N)()).canvas) || void 0 === fZ ? void 0 : fZ.call(QZ)) && void 0 !== ZZ ? ZZ : null
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2619` → after: `L2635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2635) · [Before (L2619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2619)

```diff
-         freecam: Ri.l
+         freecam: sZ.n
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2624` → after: `L2640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2640) · [Before (L2624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2624)

```diff
-           ...hu.j,
+           ...Af.i,
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2631-L2634` → after: `L2648-L2650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2648-L2650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2648-L2650) · [Before (L2631-L2634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2631-L2634)

```diff
-           ...ki,
-           ...hu.f,
-           ...ci.c,
-           ...ie.l,
+           ...Af.e,
+           ...UZ.e,
+           ...Za.g,
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2643` → after: `L2659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2659) · [Before (L2643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2643)

```diff
-           ...hu.d,
+           ...Af.b,
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2646` → after: `L2662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2662) · [Before (L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2646)

```diff
-           ...Ki.h,
+           ...PZ.f,
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2655` → after: `L2671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2671) · [Before (L2655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2655)

```diff
-           ...hu.i,
+           ...Af.g,
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2661` → after: `L2677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2677) · [Before (L2661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2661)

```diff
-           ...ie.o,
+           ...Za.i,
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2671-L2675` → after: `L2687-L2691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2687-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2687-L2691) · [Before (L2671-L2675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2671-L2675)

```diff
-       (0, li.i)(ri.n), (0, Ri.r)(VR.feed), (0, ci.f)(), OU(), wU || (wU = !0, (0, ri.l)(ai.r, (ii => {
-         const ui = (0, Mi.h)(ai.r, ii);
-         (0, Mi.e)(ui) && Si.h.dS("showShopFromServer", {
-           toggle: ui.kW,
-           jW: ui.jW
+       (0, yZ.f)(SZ.o), (0, sZ.u)(Es.feed), (0, UZ.f)(), JQ(), lQ || (lQ = !0, (0, SZ.n)(YZ.n, (ZZ => {
+         const fZ = (0, FZ.g)(YZ.n, ZZ);
+         (0, FZ.d)(fZ) && IZ.l.jI("showShopFromServer", {
+           toggle: fZ.yf,
+           rf: fZ.rf
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2677-L2682` → after: `L2693-L2698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2693) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2693-L2698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2693-L2698) · [Before (L2677-L2682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2677-L2682)

```diff
-       })), (0, ri.l)(Oi.Dc.OverShopInfo, (ii => {
-         const ui = (0, Mi.l)(ii);
-         (0, Mi.e)(ui) && Si.h.dS("overShopInfo", ui.info, !0)
-       })), (0, ri.l)(Oi.Dc.ShowShopTutorial, (() => {
-         Si.h.dS("showShopTutorial", null, !0)
-       }))), aU || (aU = !0, (0, ri.f)((() => {
+       })), (0, SZ.n)(JZ.Nc.OverShopInfo, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         (0, FZ.d)(fZ) && IZ.l.jI("overShopInfo", fZ.info, !0)
+       })), (0, SZ.n)(JZ.Nc.ShowShopTutorial, (() => {
+         IZ.l.jI("showShopTutorial", null, !0)
+       }))), OQ || (OQ = !0, (0, SZ.g)((() => {
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2684-L2691` → after: `L2700-L2707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2700-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2700-L2707) · [Before (L2684-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2684-L2691)

```diff
-         (0, cU.resetLeaveEvents)(), null === (ii = AU) || void 0 === ii || ii(), AU = (0, ri.c)() ? (0, FU.onVisitSessionGameServerConnected)(ri.c) : null, (0, ri.c)() || Si.h.wZ()
-       })), (0, ri.l)(Oi.Dc.SetCookie, (ii => {
-         const ui = (0, Mi.l)(ii),
-           Ui = (0, Bu.b)().gameNameWithVariation;
-         (0, Mi.e)(ui) && "string" === typeof ui.key && null !== Ui && (0, oU.setCookie)(Ui, ui.key, ui.value)
-       })), (0, ri.l)(Oi.Dc.LeaveValues, (ii => {
-         const ui = (0, Mi.l)(ii);
-         if ((0, Mi.e)(ui) && "string" === typeof ui.leaveEventType) {
+         (0, kQ.resetLeaveEvents)(), null === (ZZ = FQ) || void 0 === ZZ || ZZ(), FQ = (0, SZ.c)() ? (0, DQ.onVisitSessionGameServerConnected)(SZ.c) : null, (0, SZ.c)() || IZ.l.QJ()
+       })), (0, SZ.n)(JZ.Nc.SetCookie, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ),
+           QZ = (0, xf.e)().gameNameWithVariation;
+         (0, FZ.d)(fZ) && "string" === typeof fZ.key && null !== QZ && (0, VQ.setCookie)(QZ, fZ.key, fZ.value)
+       })), (0, SZ.n)(JZ.Nc.LeaveValues, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         if ((0, FZ.d)(fZ) && "string" === typeof fZ.leaveEventType) {
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2705-L2707` → after: `L2721-L2723`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2721-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2721-L2723) · [Before (L2705-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2705-L2707)

```diff
-       })), (0, ri.l)(Oi.Dc.CustomAnalyticsEvent, (ii => {
-         const ui = (0, Mi.l)(ii);
-         if ((0, Mi.e)(ui) && "string" === typeof ui.cat1) {
+       })), (0, SZ.n)(JZ.Nc.CustomAnalyticsEvent, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         if ((0, FZ.d)(fZ) && "string" === typeof fZ.cat1) {
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2721-L2723` → after: `L2737-L2739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2737-L2739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2737-L2739) · [Before (L2721-L2723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2721-L2723)

```diff
-       })), (0, ri.l)(Oi.Dc.ProgressionEvent, (ii => {
-         const ui = (0, Mi.l)(ii);
-         if ((0, Mi.e)(ui)) {
+       })), (0, SZ.n)(JZ.Nc.ProgressionEvent, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         if ((0, FZ.d)(fZ)) {
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2739-L2741` → after: `L2755-L2757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2755-L2757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2755-L2757) · [Before (L2739-L2741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2739-L2741)

```diff
-       })), (0, ri.l)(Oi.Dc.ResourceEvent, (ii => {
-         const ui = (0, Mi.l)(ii);
-         if ((0, Mi.e)(ui)) {
+       })), (0, SZ.n)(JZ.Nc.ResourceEvent, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         if ((0, FZ.d)(fZ)) {
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2757-L2759` → after: `L2773-L2775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2773-L2775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2773-L2775) · [Before (L2757-L2759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2757-L2759)

```diff
-       })), (0, ri.l)(Oi.Dc.LeaderboardResponse, (ii => {
-         const ui = (0, Mi.l)(ii);
-         if ((0, Mi.e)(ui)) {
+       })), (0, SZ.n)(JZ.Nc.LeaderboardResponse, (ZZ => {
+         const fZ = (0, FZ.i)(ZZ);
+         if ((0, FZ.d)(fZ)) {
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2766` → after: `L2782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2782) · [Before (L2766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2766)

```diff
-           Si.h.dS("leaderboardResponse", {
+           IZ.l.jI("leaderboardResponse", {
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2773-L2774` → after: `L2789-L2790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2789-L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2789-L2790) · [Before (L2773-L2774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2773-L2774)

```diff
-       })), (0, ri.l)(ai.x, (ii => {
-         const ui = (0, Mi.h)(ai.x, ii);
+       })), (0, SZ.n)(YZ.w, (ZZ => {
+         const fZ = (0, FZ.g)(YZ.w, ZZ);
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2776-L2782` → after: `L2792-L2798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2792-L2798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2792-L2798) · [Before (L2776-L2782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2776-L2782)

```diff
-       })), (0, ri.l)(ai.A, (ii => {
-         const ui = (0, Mi.h)(ai.A, ii);
-         "string" === typeof ui && console.error(`[logErrorToConsole]: ${ui}`)
-       }))), Bi(), (0, ie.d)(), Lu || (Lu = !0, (0, ri.l)(ai.h, (ii => {
-         const ui = (0, Mi.h)(ai.h, ii);
-         void 0 !== ui && (0, pu.q)(ui)
-       }))), GU(), Fu(), mu || (mu = !0, (0, Wi.w)(lu)), ei.gameBridge.attach(HR), tR()
+       })), (0, SZ.n)(YZ.z, (ZZ => {
+         const fZ = (0, FZ.g)(YZ.z, ZZ);
+         "string" === typeof fZ && console.error(`[logErrorToConsole]: ${fZ}`)
+       }))), lZ(), (0, Za.b)(), jf || (jf = !0, (0, SZ.n)(YZ.d, (ZZ => {
+         const fZ = (0, FZ.g)(YZ.d, ZZ);
+         void 0 !== fZ && (0, wf.v)(fZ)
+       }))), rQ(), Df(), sf || (sf = !0, (0, GZ.t)(Gf)), aZ.gameBridge.attach(ts), bs()
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2785` → after: `L2801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2801) · [Before (L2785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2785)

```diff
-   41744: (ii, ui, Ui) => {
+   42237: (ZZ, fZ, QZ) => {
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2787-L2788` → after: `L2803-L2804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2803-L2804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2803-L2804) · [Before (L2787-L2788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2787-L2788)

```diff
-       b: () => mi,
-       e: () => li
+       d: () => pZ,
+       f: () => yZ
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2790` → after: `L2806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2806) · [Before (L2790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2790)

```diff
-     var ei = Ui(41748);
+     var aZ = QZ(42244);
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2795` → after: `L2811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2811) · [Before (L2795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2795)

```diff
-       return Ri ??= Ui.e(86).then((() => Ui(44560))).catch((ii => {
+       return sZ ??= QZ.e(86).then((() => QZ(45146))).catch((ZZ => {
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2801` → after: `L2817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2817) · [Before (L2801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2801)

```diff
-       return Wi ??= Promise.all([mi(), (0, ei.g)()]).then((ii => {
+       return GZ ??= Promise.all([pZ(), (0, aZ.h)()]).then((ZZ => {
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2809` → after: `L2825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2825) · [Before (L2809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2809)

```diff
-   9990: (ii, ui, Ui) => {
+   10258: (ZZ, fZ, QZ) => {
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2821-L2822` → after: `L2837-L2838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2837-L2838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2837-L2838) · [Before (L2821-L2822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2821-L2822)

```diff
-       d: () => Wi,
-       f: () => ei
+       e: () => GZ,
+       i: () => aZ
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2850` → after: `L2866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2866) · [Before (L2850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2850)

```diff
-   42478: (ii, ui, Ui) => {
+   43037: (ZZ, fZ, QZ) => {
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2852` → after: `L2868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2868) · [Before (L2852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2852)

```diff
-       c: () => mi,
+       e: () => pZ,
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2856` → after: `L2872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2872) · [Before (L2856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2856)

```diff
-       m: () => Gi
+       l: () => rZ
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2858` → after: `L2874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2874) · [Before (L2858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2858)

```diff
-     var ei = Ui(780);
+     var aZ = QZ(764);
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2867` → after: `L2883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2883) · [Before (L2867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2867)

```diff
-       return (0, ei.G)(ui) ? {
+       return (0, aZ.B)(fZ) ? {
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2872` → after: `L2888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2888) · [Before (L2872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2872)

```diff
-   10161: (ii, ui, Ui) => {
+   10393: (ZZ, fZ, QZ) => {
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L2874` → after: `L2890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR2890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L2890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2890) · [Before (L2874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L2874)

```diff
-       d: () => ei
+       b: () => aZ
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3036` → after: `L3052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR3052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L3052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3052) · [Before (L3036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3036)

```diff
-   39341: (ii, ui, Ui) => {
+   39848: (ZZ, fZ, QZ) => {
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3038-L3039` → after: `L3054-L3055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR3054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L3054-L3055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3054-L3055) · [Before (L3038-L3039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3038-L3039)

```diff
-       e: () => ei,
-       g: () => Ri
+       d: () => aZ,
+       f: () => sZ
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3044` → after: `L3060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR3060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L3060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3060) · [Before (L3044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3044)

```diff
-   8158: (ii, ui, Ui) => {
+   8407: (ZZ, fZ, QZ) => {
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/playGameSources.js` (Changed code · before: `L3046` → after: `L3062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3dR3062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-8666e74c8c4a1fff2c39b66897aaea5d15967857de9d20164a0664364ddd8e3d) · [After (L3062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3062) · [Before (L3046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playGameSources.js#L3046)

```diff
-       d: () => ei
+       b: () => aZ
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec)

#### 1. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L4)

```diff
-   55540: (ii, ui, Ui) => {
+   55937: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L8-L9` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L8-L9) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L8-L9)

```diff
-     var ei = Ui(44279),
-       Ri = Ui(1653);
+     var aZ = QZ(44857),
+       sZ = QZ(2275);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L14` → after: `L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L14)

```diff
-       mi || (mi = !0, (0, ei.c)((ii => {
+       pZ || (pZ = !0, (0, aZ.b)((ZZ => {
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L21` → after: `L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L21) · [Before (L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L21)

```diff
-       0 !== ii && ii !== Wi && (Wi = ii, (0, Ri.m)("playercount", `players ${ii}`))
+       0 !== ZZ && ZZ !== GZ && (GZ = ZZ, (0, sZ.i)("playercount", `players ${ZZ}`))
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L24)

```diff
-   44279: (ii, ui, Ui) => {
+   44857: (ZZ, fZ, QZ) => {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L26` → after: `L26`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L26) · [Before (L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L26)

```diff
-       c: () => Pi,
+       b: () => CZ,
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L28)

```diff
-       i: () => vi
+       g: () => gZ
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L30-L34` → after: `L30-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L30-L34) · [Before (L30-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L30-L34)

```diff
-     var ei = Ui(2618),
-       Ri = Ui(1605),
-       Wi = Ui(43943),
-       mi = Ui(43950),
-       li = Ui(43964);
+     var aZ = QZ(2645),
+       sZ = QZ(1610),
+       GZ = QZ(44476),
+       pZ = QZ(44481),
+       yZ = QZ(44501);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L45-L46` → after: `L45-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L45-L46) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L45-L46)

```diff
-         for (const ei of ii.KR) {
-           let ii = this.members.get(ei.cR);
+         for (const aZ of ZZ.Ms) {
+           let ZZ = this.members.get(aZ.Xs);
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L50-L51` → after: `L50-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L50-L51) · [Before (L50-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L50-L51)

```diff
-             }, this.members.set(ei.cR, ii), ui.added.push(ei.cR)), null !== ei.oR && (ii.name = ei.oR), null !== ei.FR || ei.xR.length > 0) {
-             const Ui = null === ei.FR ? {} : JSON.parse(ei.FR);
+             }, this.members.set(aZ.Xs, ZZ), fZ.added.push(aZ.Xs)), null !== aZ.ds && (ZZ.name = aZ.ds), null !== aZ.Es || aZ.Hs.length > 0) {
+             const QZ = null === aZ.Es ? {} : JSON.parse(aZ.Es);
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L53` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L53) · [Before (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L53)

```diff
-             for (const ui of ei.xR) delete ii.settings[ui], Ui[ui] = void 0;
+             for (const fZ of aZ.Hs) delete ZZ.settings[fZ], QZ[fZ] = void 0;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L55` → after: `L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L55) · [Before (L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L55)

```diff
-               playerId: ei.cR,
+               playerId: aZ.Xs,
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L60)

```diff
-         for (const ei of ii.aR) {
+         for (const aZ of ZZ.Ps) {
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L65)

```diff
-             name: null !== (Ui = ii.name) && void 0 !== Ui ? Ui : void 0
+             name: null !== (QZ = ZZ.name) && void 0 !== QZ ? QZ : void 0
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L78` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L78) · [Before (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L78)

```diff
-         return null !== (ui = null === (Ui = this.members.get(ii)) || void 0 === Ui ? void 0 : Ui.name) && void 0 !== ui ? ui : void 0
+         return null !== (fZ = null === (QZ = this.members.get(ZZ)) || void 0 === QZ ? void 0 : QZ.name) && void 0 !== fZ ? fZ : void 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L105-L106` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L105-L106) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L105-L106)

```diff
-     }(0, li.l)(Wi._, (ii => {
-       const ui = (0, mi.h)(Wi._, ii);
+     }(0, yZ.n)(GZ.Z, (ZZ => {
+       const fZ = (0, pZ.g)(GZ.Z, ZZ);
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L108` → after: `L108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L108) · [Before (L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L108)

```diff
-       const Ui = ui.KR.some((ii => {
+       const QZ = fZ.Ms.some((ZZ => {
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L110-L111` → after: `L110-L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L110-L111) · [Before (L110-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L110-L111)

```diff
-             cR: ui,
-             oR: Ui
+             Xs: fZ,
+             ds: QZ
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L131)

```diff
-         ei.d.replaceAll(ii)
+         aZ.b.replaceAll(ZZ)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L137-L138` → after: `L137-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L137-L138) · [Before (L137-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L137-L138)

```diff
-     })), (0, li.l)(Wi.M, (ii => {
-       const ui = (0, mi.h)(Wi.M, ii);
+     })), (0, yZ.n)(GZ.L, (ZZ => {
+       const fZ = (0, pZ.g)(GZ.L, ZZ);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L141-L143` → after: `L141-L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L141-L143) · [Before (L141-L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L141-L143)

```diff
-             mU: ii,
-             lU: Ui,
-             GU: ei
+             nZ: ZZ,
+             JZ: QZ,
+             cZ: aZ
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L154-L155` → after: `L154-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L154-L155) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L154-L155)

```diff
-     })), (0, li.f)((() => {
-       Gi.clear(), Ii = {}, ei.d.clear(), Di({
+     })), (0, yZ.g)((() => {
+       rZ.clear(), NZ = {}, aZ.b.clear(), KZ({
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js` (Changed code · before: `L159` → after: `L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ecR159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-e76d27d8d4f704da9a03a01c976737988d63999a93530bab9a153d4efc2792ec) · [After (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L159) · [Before (L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/playerCountDebug.js#L159)

```diff
-     })), (0, li.j)((() => {
+     })), (0, yZ.k)((() => {
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (241 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf)

#### 1. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L4)

```diff
-   7839: (ii, ui, Ui) => {
+   8073: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L6)

```diff
-       c: () => vi
+       e: () => gZ
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L8-L11` → after: `L8-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L8-L11) · [Before (L8-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L8-L11)

```diff
-     var ei = Ui(22),
-       Ri = Ui(31),
-       Wi = Ui(1598),
-       mi = Ui(1653);
+     var aZ = QZ(20),
+       sZ = QZ(23),
+       GZ = QZ(1608),
+       pZ = QZ(2275);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L16` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L16) · [Before (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L16)

```diff
-       return "visible" === document.visibilityState && "inGame" === ei.c.get("gameState") && (0, Wi.E)()
+       return "visible" === document.visibilityState && "inGame" === aZ.e.get("gameState") && (0, GZ.v)()
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L20)

```diff
-       (0, mi.u)() || function(ii, ui, Ui) {
+       (0, pZ.m)() || function(ZZ, fZ, QZ) {
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L27)

```diff
-           ii(`saved for the player after ${li/1e3} s of play`), (0, mi.G)(), Ri.h.dS("chat", {
+           ZZ(`saved for the player after ${yZ/1e3} s of play`), (0, pZ.x)(), sZ.l.jI("chat", {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L39)

```diff
-   7835: (ii, ui, Ui) => {
+   8067: (ZZ, fZ, QZ) => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L46-L48` → after: `L46-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR46) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L46-L48) · [Before (L46-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L46-L48)

```diff
-     var ei = Ui(2487),
-       Ri = Ui(7839),
-       Wi = Ui(1653);
+     var aZ = QZ(2505),
+       sZ = QZ(8073),
+       GZ = QZ(2275);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L68-L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L68-L69)

```diff
-         return ui + (1 === (22 >>> ii & 1) ? 4 - Ui : Ui) & 3
-       }(Ri, Gi(ei), ui), mi = Ri >>> 1, [Di, Zi] = Ii(Ui), Xi = 1 === Wi || 2 === Wi ? Di : 0, Qi = Wi >= 2 ? Zi : 0, zi = [63 & Ui, Ui >>> 6 & 63, Ui >>> 12 & 63], Yi = [...zi];
+         return fZ + (1 === (22 >>> ZZ & 1) ? 4 - QZ : QZ) & 3
+       }(sZ, rZ(aZ), fZ), pZ = sZ >>> 1, [KZ, vZ] = NZ(QZ), uZ = 1 === GZ || 2 === GZ ? KZ : 0, qZ = GZ >= 2 ? vZ : 0, zZ = [63 & QZ, QZ >>> 6 & 63, QZ >>> 12 & 63], hZ = [...zZ];
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L83` → after: `L83`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L83) · [Before (L83)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L83)

```diff
-             ei[Gi] = Ui[Gi] + (ei[Gi] > Ui[Gi] ? li : mi)
+             aZ[rZ] = QZ[rZ] + (aZ[rZ] > QZ[rZ] ? yZ : pZ)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L85` → after: `L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L85) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L85)

```diff
-           if (ii >>> 22 & 1) ei[ui >>> 1] += 0 === (1 & ui) ? vi : -vi;
+           if (ZZ >>> 22 & 1) aZ[fZ >>> 1] += 0 === (1 & fZ) ? gZ : -gZ;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L88` → after: `L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L88) · [Before (L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L88)

```diff
-             ei[ui] = Ui[ui] + (ei[ui] > Ui[ui] ? Pi : Si)
+             aZ[fZ] = QZ[fZ] + (aZ[fZ] > QZ[fZ] ? CZ : IZ)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L112` → after: `L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L112) · [Before (L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L112)

```diff
-         Wi.push(mi === ui ? `[${Ui}]` : Ui)
+         GZ.push(pZ === fZ ? `[${QZ}]` : QZ)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L116` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L116) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L116)

```diff
-     var Yi = Ui(7845);
+     var hZ = QZ(8082);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L119` → after: `L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L119) · [Before (L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L119)

```diff
-         this.print = ii, this.now = ui, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.OS = [], this.dropped = 0
+         this.print = ZZ, this.now = fZ, this.shown = 0, this.held = 0, this.sections = 0, this.second = -1 / 0, this.inSecond = 0, this.ZC = [], this.dropped = 0
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L124` → after: `L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L124) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L124)

```diff
-         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ii} (the last line here: the rest go to bloxdDebug.save())` : ii)
+         this.shown++, this.inSecond++, this.print(400 === this.shown ? `${ZZ} (the last line here: the rest go to bloxdDebug.save())` : ZZ)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L130` → after: `L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L130) · [Before (L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L130)

```diff
-         this.OS.push(`${new Date(Date.now()).toISOString()} ${ii}`), this.OS.length > 2e4 && (this.OS.shift(), this.dropped++)
+         this.ZC.push(`${new Date(Date.now()).toISOString()} ${ZZ}`), this.ZC.length > 2e4 && (this.ZC.shift(), this.dropped++)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L133` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L133) · [Before (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L133)

```diff
-         return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.OS].join("\n")
+         return [`${this.shown} lines logged (above); kept here: ${this.held} lines past the console's budget, ${this.sections} sections; ${this.dropped} oldest dropped`, ...this.ZC].join("\n")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L141` → after: `L141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L141) · [Before (L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L141)

```diff
-           (0, Wi.m)("render", ii)
+           (0, GZ.i)("render", ZZ)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L143` → after: `L143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L143) · [Before (L143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L143)

```diff
-         (0, Wi.l)("render", (() => ii.dump())), si = ii
+         (0, GZ.g)("render", (() => ZZ.dump())), nZ = ZZ
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L158` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L158) · [Before (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L158)

```diff
-       return ii.length <= ui ? ii : `${ii.slice(0,ui)}... (${ii.length-ui} more characters)`
+       return ZZ.length <= fZ ? ZZ : `${ZZ.slice(0,fZ)}... (${ZZ.length-fZ} more characters)`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L162)

```diff
-       const mi = Yi.N.pendingCheck;
+       const pZ = hZ.Q.pendingCheck;
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L169` → after: `L169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L169) · [Before (L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L169)

```diff
-           IP: Ri,
+           PC: sZ,
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L180` → after: `L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L180) · [Before (L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L180)

```diff
-             ei = Math.min(16, ii.getParameter(Yi.l.MAX_VERTEX_ATTRIBS));
+             aZ = Math.min(16, ZZ.getParameter(hZ.n.MAX_VERTEX_ATTRIBS));
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L182-L189` → after: `L182-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L182-L189) · [Before (L182-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L182-L189)

```diff
-             if (!ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
-             const ei = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
-               Wi = ii.getVertexAttribOffset(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_POINTER),
-               mi = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_STRIDE),
-               li = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_SIZE),
-               Gi = ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_TYPE),
-               Ii = "VERTEX_ATTRIB_ARRAY_INTEGER" in ii && ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_INTEGER),
-               vi = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ii ? ii.getVertexAttrib(Ri, Yi.l.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
+             if (!ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_ENABLED)) continue;
+             const aZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_BUFFER_BINDING),
+               GZ = ZZ.getVertexAttribOffset(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_POINTER),
+               pZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_STRIDE),
+               yZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_SIZE),
+               rZ = ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_TYPE),
+               NZ = "VERTEX_ATTRIB_ARRAY_INTEGER" in ZZ && ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_INTEGER),
+               gZ = "VERTEX_ATTRIB_ARRAY_DIVISOR" in ZZ ? ZZ.getVertexAttrib(sZ, hZ.n.VERTEX_ATTRIB_ARRAY_DIVISOR) : 0;
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L194` → after: `L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L194) · [Before (L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L194)

```diff
-             }), ui.push(`@${Ri} buf#${(0,Yi.Q)(ei)} +${Wi} stride ${mi} ${li}x0x${Gi.toString(16)}${Ii?" int":""} div ${vi}`)
+             }), fZ.push(`@${sZ} buf#${(0,hZ.T)(aZ)} +${GZ} stride ${pZ} ${yZ}x0x${rZ.toString(16)}${NZ?" int":""} div ${gZ}`)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L206-L208` → after: `L206-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L206-L208) · [Before (L206-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L206-L208)

```diff
-             const ei = ui.get(Yi.b),
-               Ri = ii.getVertexAttrib(Yi.b, Yi.l.CURRENT_VERTEX_ATTRIB),
-               Wi = ei ? `+${ei.offset}` : Ri ? Array.from(Ri).slice(0, 3).join(",") : "?";
+             const aZ = fZ.get(hZ.e),
+               sZ = ZZ.getVertexAttrib(hZ.e, hZ.n.CURRENT_VERTEX_ATTRIB),
+               GZ = aZ ? `+${aZ.offset}` : sZ ? Array.from(sZ).slice(0, 3).join(",") : "?";
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L216` → after: `L216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L216) · [Before (L216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L216)

```diff
-           for (const ii of [Yi.F, Yi.o]) {
+           for (const ZZ of [hZ.G, hZ.q]) {
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L224` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L224) · [Before (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L224)

```diff
-             const li = ei.get(Yi.F),
+             const yZ = aZ.get(hZ.G),
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L226-L227` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L226-L227) · [Before (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L226-L227)

```diff
-             if (void 0 === Gi && mi.parts.size >= Yi.r) return;
-             const Ii = Math.min(Ri, Yi.z, Yi.u - (null !== Gi && void 0 !== Gi ? Gi : 0));
+             if (void 0 === rZ && pZ.parts.size >= hZ.t) return;
+             const NZ = Math.min(sZ, hZ.B, hZ.w - (null !== rZ && void 0 !== rZ ? rZ : 0));
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L238` → after: `L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L238) · [Before (L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L238)

```diff
-                     Yi.N.inProbe = !0;
+                     hZ.Q.inProbe = !0;
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L243` → after: `L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L243) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L243)

```diff
-                       Yi.N.inProbe = !1
+                       hZ.Q.inProbe = !1
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L248` → after: `L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L248) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L248)

```diff
-                     ii.drawArraysInstanced(Yi.l.POINTS, 0, 1, ui)
+                     ZZ.drawArraysInstanced(hZ.n.POINTS, 0, 1, fZ)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L254` → after: `L254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L254) · [Before (L254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L254)

```diff
-               ii.drawArraysInstanced(Yi.l.POINTS, 0, 4, Ii)
+               ZZ.drawArraysInstanced(hZ.n.POINTS, 0, 4, NZ)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L257` → after: `L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR257) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L257) · [Before (L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L257)

```diff
-             mi.parts.set(Wi, (null !== Gi && void 0 !== Gi ? Gi : 0) + Ii);
+             pZ.parts.set(GZ, (null !== rZ && void 0 !== rZ ? rZ : 0) + NZ);
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L262` → after: `L262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L262) · [Before (L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L262)

```diff
-               Zi && (mi.fed.records++, Ui.some(((ii, Ui) => ii !== ui[Ui])) && (mi.fed.differing++, mi.fed.first.length < 8 && mi.fed.first.push(`part ${Wi} instance ${Qi}: fed ${Ui.map(Fi).join(" ")} buffer ${ui.map(Fi).join(" ")}`)));
+               vZ && (pZ.fed.records++, QZ.some(((ZZ, QZ) => ZZ !== fZ[QZ])) && (pZ.fed.differing++, pZ.fed.first.length < 8 && pZ.fed.first.push(`part ${GZ} instance ${qZ}: fed ${QZ.map(VZ).join(" ")} buffer ${fZ.map(VZ).join(" ")}`)));
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L282` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L282) · [Before (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L282)

```diff
-             if (Wi.parts.size >= Yi.r) return;
+             if (GZ.parts.size >= hZ.t) return;
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L285` → after: `L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR285) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L285) · [Before (L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L285)

```diff
-             let li = 6 * Yi.u;
+             let yZ = 6 * hZ.w;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L288` → after: `L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR288) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L288) · [Before (L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L288)

```diff
-               const ii = Math.min(Zi, li, Math.max(6, 6 * Math.floor(Yi.u / Ri.length)));
+               const ZZ = Math.min(vZ, yZ, Math.max(6, 6 * Math.floor(hZ.w / sZ.length)));
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L296` → after: `L296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L296) · [Before (L296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L296)

```diff
-                 for (const [ui, Ui] of Gi) ii.drawArrays(Yi.l.POINTS, ui, Ui)
+                 for (const [fZ, QZ] of rZ) ZZ.drawArrays(hZ.n.POINTS, fZ, QZ)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L303` → after: `L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L303) · [Before (L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L303)

```diff
-                 Ri = Ki(ii, ei, Yi.h, ui, Ui);
+                 sZ = PZ(ZZ, aZ, hZ.k, fZ, QZ);
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L308` → after: `L308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L308) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L308)

```diff
-                 Wi.parts.set(Ri[Ui + 3], (null !== (Pi = Wi.parts.get(Ri[Ui + 3])) && void 0 !== Pi ? Pi : 0) + (ii % 6 === 0 ? 1 : 0)), Wi.vertices.push({
+                 GZ.parts.set(sZ[QZ + 3], (null !== (CZ = GZ.parts.get(sZ[QZ + 3])) && void 0 !== CZ ? CZ : 0) + (ZZ % 6 === 0 ? 1 : 0)), GZ.vertices.push({
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L310` → after: `L310`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR310) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L310) · [Before (L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L310)

```diff
-                   slot: Yi.e[ii % 6],
+                   slot: hZ.g[ZZ % 6],
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L319` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L319) · [Before (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L319)

```diff
-         ti(`decode probe failed on program ${(0,Yi.X)(Ui)}: ${String(vi)}`)
+         cZ(`decode probe failed on program ${(0,hZ.cb)(QZ)}: ${String(gZ)}`)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L325` → after: `L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L325) · [Before (L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L325)

```diff
-       Ui.probe = null, Yi.N.inProbe = !0;
+       QZ.probe = null, hZ.Q.inProbe = !0;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L328` → after: `L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L328) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L328)

```diff
-           return ki(ii, (0, Yi.U)(ui.vertex), ui.fragment, Yi.v, `program ${(0,Yi.X)(ui)}'s twin`)
+           return LZ(ZZ, (0, hZ._)(fZ.vertex), fZ.fragment, hZ.A, `program ${(0,hZ.cb)(fZ)}'s twin`)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L331)

```diff
-         Yi.N.inProbe = !1
+         hZ.Q.inProbe = !1
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L337` → after: `L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L337) · [Before (L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L337)

```diff
-       const Wi = [ii.createShader(Yi.l.VERTEX_SHADER), ii.createShader(Yi.l.FRAGMENT_SHADER)],
+       const GZ = [ZZ.createShader(hZ.n.VERTEX_SHADER), ZZ.createShader(hZ.n.FRAGMENT_SHADER)],
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L342` → after: `L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L342) · [Before (L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L342)

```diff
-       ii.transformFeedbackVaryings(mi, [ei], Yi.l.INTERLEAVED_ATTRIBS), ii.linkProgram(mi);
+       ZZ.transformFeedbackVaryings(pZ, [aZ], hZ.n.INTERLEAVED_ATTRIBS), ZZ.linkProgram(pZ);
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L345` → after: `L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L345) · [Before (L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L345)

```diff
-       return ii.getProgramParameter(mi, Yi.l.LINK_STATUS) ? mi : (ti(`decode probe: ${Ri} failed to link: ${qi(null!==(li=ii.getProgramInfoLog(mi))&&void 0!==li?li:"",300)}`), ii.deleteProgram(mi), null)
+       return ZZ.getProgramParameter(pZ, hZ.n.LINK_STATUS) ? pZ : (cZ(`decode probe: ${sZ} failed to link: ${AZ(null!==(yZ=ZZ.getProgramInfoLog(pZ))&&void 0!==yZ?yZ:"",300)}`), ZZ.deleteProgram(pZ), null)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L349` → after: `L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L349) · [Before (L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L349)

```diff
-       const ei = ii.getProgramParameter(ui, Yi.l.ACTIVE_UNIFORM_BLOCKS);
+       const aZ = ZZ.getProgramParameter(fZ, hZ.n.ACTIVE_UNIFORM_BLOCKS);
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L352-L353` → after: `L352-L353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR352) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L352-L353) · [Before (L352-L353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L352-L353)

```diff
-           Ri = null === ei ? Yi.l.INVALID_INDEX : ii.getUniformBlockIndex(Ui, ei);
-         Ri !== Yi.l.INVALID_INDEX && ii.uniformBlockBinding(Ui, Ri, ii.getActiveUniformBlockParameter(ui, li, Yi.l.UNIFORM_BLOCK_BINDING))
+           sZ = null === aZ ? hZ.n.INVALID_INDEX : ZZ.getUniformBlockIndex(QZ, aZ);
+         sZ !== hZ.n.INVALID_INDEX && ZZ.uniformBlockBinding(QZ, sZ, ZZ.getActiveUniformBlockParameter(fZ, yZ, hZ.n.UNIFORM_BLOCK_BINDING))
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L355` → after: `L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L355) · [Before (L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L355)

```diff
-       const Ri = ii.getParameter(Yi.l.CURRENT_PROGRAM);
+       const sZ = ZZ.getParameter(hZ.n.CURRENT_PROGRAM);
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L357-L358` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L357-L358) · [Before (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L357-L358)

```diff
-       const Wi = ii.getProgramParameter(ui, Yi.l.ACTIVE_UNIFORMS),
-         mi = ii.getActiveUniforms(ui, [...Array(Wi).keys()], Yi.l.UNIFORM_BLOCK_INDEX);
+       const GZ = ZZ.getProgramParameter(fZ, hZ.n.ACTIVE_UNIFORMS),
+         pZ = ZZ.getActiveUniforms(fZ, [...Array(GZ).keys()], hZ.n.UNIFORM_BLOCK_INDEX);
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L364` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L364) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L364)

```diff
-           const mi = ei.size > 1 ? `${Ri}[${Wi}]` : ei.name,
+           const pZ = aZ.size > 1 ? `${sZ}[${GZ}]` : aZ.name,
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L376` → after: `L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L376) · [Before (L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L376)

```diff
-         case Yi.l.FLOAT:
+         case hZ.n.FLOAT:
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L378` → after: `L378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L378) · [Before (L378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L378)

```diff
-         case Yi.l.FLOAT_VEC2:
+         case hZ.n.FLOAT_VEC2:
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L380) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L380)

```diff
-         case Yi.l.FLOAT_VEC3:
+         case hZ.n.FLOAT_VEC3:
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L382` → after: `L382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L382) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L382)

```diff
-         case Yi.l.FLOAT_VEC4:
+         case hZ.n.FLOAT_VEC4:
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L384` → after: `L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L384) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L384)

```diff
-         case Yi.l.FLOAT_MAT3:
+         case hZ.n.FLOAT_MAT3:
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L386` → after: `L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L386) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L386)

```diff
-         case Yi.l.FLOAT_MAT4:
+         case hZ.n.FLOAT_MAT4:
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L388)

```diff
-         case Yi.l.UNSIGNED_INT:
+         case hZ.n.UNSIGNED_INT:
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L390` → after: `L390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L390) · [Before (L390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L390)

```diff
-         case Yi.l.UNSIGNED_INT_VEC2:
+         case hZ.n.UNSIGNED_INT_VEC2:
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L392` → after: `L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L392) · [Before (L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L392)

```diff
-         case Yi.l.UNSIGNED_INT_VEC3:
+         case hZ.n.UNSIGNED_INT_VEC3:
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L394` → after: `L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L394) · [Before (L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L394)

```diff
-         case Yi.l.UNSIGNED_INT_VEC4:
+         case hZ.n.UNSIGNED_INT_VEC4:
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L396` → after: `L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L396) · [Before (L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L396)

```diff
-         case Yi.l.INT_VEC2:
+         case hZ.n.INT_VEC2:
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L398)

```diff
-         case Yi.l.INT_VEC3:
+         case hZ.n.INT_VEC3:
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L400` → after: `L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L400) · [Before (L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L400)

```diff
-         case Yi.l.INT_VEC4:
+         case hZ.n.INT_VEC4:
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L409-L413` → after: `L409-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L409-L413) · [Before (L409-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L409-L413)

```diff
-       const Wi = ii.getParameter(Yi.l.CURRENT_PROGRAM),
-         mi = ii.getParameter(Yi.l.TRANSFORM_FEEDBACK_BINDING),
-         li = ii.getParameter(Yi.l.TRANSFORM_FEEDBACK_BUFFER_BINDING),
-         Gi = ii.getParameter(Yi.l.COPY_READ_BUFFER_BINDING),
-         Ii = ii.isEnabled(Yi.l.RASTERIZER_DISCARD),
+       const GZ = ZZ.getParameter(hZ.n.CURRENT_PROGRAM),
+         pZ = ZZ.getParameter(hZ.n.TRANSFORM_FEEDBACK_BINDING),
+         yZ = ZZ.getParameter(hZ.n.TRANSFORM_FEEDBACK_BUFFER_BINDING),
+         rZ = ZZ.getParameter(hZ.n.COPY_READ_BUFFER_BINDING),
+         NZ = ZZ.isEnabled(hZ.n.RASTERIZER_DISCARD),
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L416` → after: `L416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L416) · [Before (L416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L416)

```diff
-       Yi.N.inProbe = !0;
+       hZ.Q.inProbe = !0;
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L419)

```diff
-         Wi !== Yi.l.NO_ERROR && ti(`GL error 0x${Wi.toString(16)} pending before the decode probe (the renderer's)`), ii.useProgram(ui), ii.bindTransformFeedback(Yi.l.TRANSFORM_FEEDBACK, vi), ii.bindBuffer(Yi.l.TRANSFORM_FEEDBACK_BUFFER, Si), ii.bufferData(Yi.l.TRANSFORM_FEEDBACK … [truncated]
+         GZ !== hZ.n.NO_ERROR && cZ(`GL error 0x${GZ.toString(16)} pending before the decode probe (the renderer's)`), ZZ.useProgram(fZ), ZZ.bindTransformFeedback(hZ.n.TRANSFORM_FEEDBACK, gZ), ZZ.bindBuffer(hZ.n.TRANSFORM_FEEDBACK_BUFFER, IZ), ZZ.bufferData(hZ.n.TRANSFORM_FEEDBACK … [truncated]
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L421` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L421) · [Before (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L421)

```diff
-         if (mi !== Yi.l.NO_ERROR) return ti(`${Ri}: GL error 0x${mi.toString(16)} on the feedback draw`), null;
+         if (pZ !== hZ.n.NO_ERROR) return cZ(`${sZ}: GL error 0x${pZ.toString(16)} on the feedback draw`), null;
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L423)

```diff
-         return ii.bindBuffer(Yi.l.COPY_READ_BUFFER, Si), ii.getBufferSubData(Yi.l.COPY_READ_BUFFER, 0, li), li
+         return ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, IZ), ZZ.getBufferSubData(hZ.n.COPY_READ_BUFFER, 0, yZ), yZ
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L425` → after: `L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L425) · [Before (L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L425)

```diff
-         Ii || ii.disable(Yi.l.RASTERIZER_DISCARD), ii.bindTransformFeedback(Yi.l.TRANSFORM_FEEDBACK, mi), ii.bindBuffer(Yi.l.TRANSFORM_FEEDBACK_BUFFER, li), ii.bindBuffer(Yi.l.COPY_READ_BUFFER, Gi), ii.deleteTransformFeedback(vi), ii.deleteBuffer(Si), ii.useProgram(Wi), Yi.N.inPr … [truncated]
+         NZ || ZZ.disable(hZ.n.RASTERIZER_DISCARD), ZZ.bindTransformFeedback(hZ.n.TRANSFORM_FEEDBACK, pZ), ZZ.bindBuffer(hZ.n.TRANSFORM_FEEDBACK_BUFFER, yZ), ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, rZ), ZZ.deleteTransformFeedback(gZ), ZZ.deleteBuffer(IZ), ZZ.useProgram(GZ), hZ.Q.inPr … [truncated]
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L430` → after: `L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L430) · [Before (L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L430)

```diff
-       const Ri = ii.getParameter(Yi.l.COPY_READ_BUFFER_BINDING),
+       const sZ = ZZ.getParameter(hZ.n.COPY_READ_BUFFER_BINDING),
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L432` → after: `L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L432) · [Before (L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L432)

```diff
-       return ii.bindBuffer(Yi.l.COPY_READ_BUFFER, ui), ii.getBufferSubData(Yi.l.COPY_READ_BUFFER, Ui, Wi), ii.bindBuffer(Yi.l.COPY_READ_BUFFER, Ri), Wi
+       return ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, fZ), ZZ.getBufferSubData(hZ.n.COPY_READ_BUFFER, QZ, GZ), ZZ.bindBuffer(hZ.n.COPY_READ_BUFFER, sZ), GZ
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L434)

```diff
-     const Ei = `#version 300 es\nlayout(location = ${Yi.F}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
+     const EZ = `#version 300 es\nlayout(location = ${hZ.G}) in uvec3 record;\nflat out uvec3 fed;\nvoid main() {\n\tfed = record;\n\tgl_Position = vec4(0.0);\n\tgl_PointSize = 1.0;\n}\n`,
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L439-L440` → after: `L439-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L439-L440) · [Before (L439-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L439-L440)

```diff
-       const ei = ii.getProgramParameter(ui, Yi.l.ACTIVE_UNIFORMS),
-         Ri = ii.getParameter(Yi.l.ACTIVE_TEXTURE);
+       const aZ = ZZ.getProgramParameter(fZ, hZ.n.ACTIVE_UNIFORMS),
+         sZ = ZZ.getParameter(hZ.n.ACTIVE_TEXTURE);
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L444` → after: `L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L444) · [Before (L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L444)

```diff
-           if ((null === ei || void 0 === ei ? void 0 : ei.type) !== Yi.l.UNSIGNED_INT_SAMPLER_2D) continue;
+           if ((null === aZ || void 0 === aZ ? void 0 : aZ.type) !== hZ.n.UNSIGNED_INT_SAMPLER_2D) continue;
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L448-L450` → after: `L448-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L448-L450) · [Before (L448-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L448-L450)

```diff
-           ii.activeTexture(Yi.l.TEXTURE0 + mi);
-           const li = ii.getParameter(Yi.l.TEXTURE_BINDING_2D);
-           if (li && Yi.K.get(li) === Ui) return li
+           ZZ.activeTexture(hZ.n.TEXTURE0 + pZ);
+           const yZ = ZZ.getParameter(hZ.n.TEXTURE_BINDING_2D);
+           if (yZ && hZ.M.get(yZ) === QZ) return yZ
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L460` → after: `L460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L460) · [Before (L460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L460)

```diff
-         mi = ii.getParameter(Yi.l.READ_FRAMEBUFFER_BINDING),
+         pZ = ZZ.getParameter(hZ.n.READ_FRAMEBUFFER_BINDING),
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L462` → after: `L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L462) · [Before (L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L462)

```diff
-       ii.bindFramebuffer(Yi.l.READ_FRAMEBUFFER, li), ii.framebufferTexture2D(Yi.l.READ_FRAMEBUFFER, Yi.l.COLOR_ATTACHMENT0, Yi.l.TEXTURE_2D, ui, 0);
+       ZZ.bindFramebuffer(hZ.n.READ_FRAMEBUFFER, yZ), ZZ.framebufferTexture2D(hZ.n.READ_FRAMEBUFFER, hZ.n.COLOR_ATTACHMENT0, hZ.n.TEXTURE_2D, fZ, 0);
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L469` → after: `L469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L469) · [Before (L469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L469)

```diff
-           ii.readPixels(li, Math.floor(mi / Ui), Gi, 1, Yi.l.RGBA_INTEGER, Yi.l.UNSIGNED_INT, Wi.subarray(4 * ui, 4 * (ui + Gi))), ui += Gi
+           ZZ.readPixels(yZ, Math.floor(pZ / QZ), rZ, 1, hZ.n.RGBA_INTEGER, hZ.n.UNSIGNED_INT, GZ.subarray(4 * fZ, 4 * (fZ + rZ))), fZ += rZ
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L472` → after: `L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L472) · [Before (L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L472)

```diff
-         ii.bindFramebuffer(Yi.l.READ_FRAMEBUFFER, mi), ii.deleteFramebuffer(li)
+         ZZ.bindFramebuffer(hZ.n.READ_FRAMEBUFFER, pZ), ZZ.deleteFramebuffer(yZ)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L480)

```diff
-       for (let Gi = 0; Gi < ui.bytes.length; Gi += Yi.m) {
+       for (let rZ = 0; rZ < fZ.bytes.length; rZ += hZ.p) {
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L482` → after: `L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L482) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L482)

```diff
-         const ii = Math.min(Gi + Yi.m, ui.bytes.length);
+         const ZZ = Math.min(rZ + hZ.p, fZ.bytes.length);
```

#### 87. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L485` → after: `L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L485) · [Before (L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L485)

```diff
-       const Wi = `${ii} ${ui.bytes.length} B cpu ${Qi(ui.bytes).toString(16)} gpu ${Qi(Ui).toString(16)}, ${Ri}/${ei} blocks differ${ui.missed?`, ${ui.missed} GPU-side writes uncopied`:""}`;
+       const GZ = `${ZZ} ${fZ.bytes.length} B cpu ${qZ(fZ.bytes).toString(16)} gpu ${qZ(QZ).toString(16)}, ${sZ}/${aZ} blocks differ${fZ.missed?`, ${fZ.missed} GPU-side writes uncopied`:""}`;
```

#### 88. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L501` → after: `L501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L501) · [Before (L501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L501)

```diff
-       return Ti([`${Wi}: ${mi} bytes differ`, ...li.map((ii => `  +${ii}: cpu ${zi(ui.bytes,ii)} | gpu ${zi(Ui,ii)}`))].join("\n")), `${Wi}: ${mi} bytes differ, first at ${li.join(", ")} (context in the saved file)`
+       return bZ([`${GZ}: ${pZ} bytes differ`, ...yZ.map((ZZ => `  +${ZZ}: cpu ${zZ(fZ.bytes,ZZ)} | gpu ${zZ(QZ,ZZ)}`))].join("\n")), `${GZ}: ${pZ} bytes differ, first at ${yZ.join(", ")} (context in the saved file)`
```

#### 89. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L505)

```diff
-       if (0 === ii.vertices.length) return void ti(`decode probe (${ii.reason}): no terrain draw probed (${ii.draws.length} seen)`);
+       if (0 === ZZ.vertices.length) return void cZ(`decode probe (${ZZ.reason}): no terrain draw probed (${ZZ.draws.length} seen)`);
```

#### 90. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L545` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L545) · [Before (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L545)

```diff
-               Ui.byBand[Ii] = (null !== (Ri = Ui.byBand[Ii]) && void 0 !== Ri ? Ri : 0) + 1, Ui.first.length < Xi && Ui.first.push({
+               QZ.byBand[NZ] = (null !== (sZ = QZ.byBand[NZ]) && void 0 !== sZ ? sZ : 0) + 1, QZ.first.length < uZ && QZ.first.push({
```

#### 91. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L553` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L553) · [Before (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L553)

```diff
-         Ui = ui.byDirection.map(((ii, ui) => ii ? `${mi[ui]} ${ii}` : "")).filter(Boolean).join(" "),
+         QZ = fZ.byDirection.map(((ZZ, fZ) => ZZ ? `${pZ[fZ]} ${ZZ}` : "")).filter(Boolean).join(" "),
```

#### 92. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L556` → after: `L556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L556) · [Before (L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L556)

```diff
-           return `${ui}: ${Ui}`
+           return `${fZ}: ${QZ}`
```

#### 93. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L558-L560` → after: `L558-L560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L558-L560) · [Before (L558-L560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L558-L560)

```diff
-       if (ti(`decode probe (${ii.reason}): ${ui.mismatches}/${ui.vertices} vertices differ from the CPU decode over ${ii.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (ui.mismatches ? ` by direction [${Ui}] diagonal [0: ${ui … [truncated]
-         ti(`decode probe input: ${ii.fed.differing}/${ii.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ii.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ii.fed.fa … [truncated]
-         for (const ui of ii.fed.first) ti(`  ${ui}`)
+       if (cZ(`decode probe (${ZZ.reason}): ${fZ.mismatches}/${fZ.vertices} vertices differ from the CPU decode over ${ZZ.parts.size} parts, in the probe's own transform feedback draw (the frame's draws can still differ)` + (fZ.mismatches ? ` by direction [${QZ}] diagonal [0: ${fZ … [truncated]
+         cZ(`decode probe input: ${ZZ.fed.differing}/${ZZ.fed.records} instanced records the vertex input fed differ from the buffer's readback` + (ZZ.fed.differing ? " (H2: the GPU's vertex copy differs, unless the feed's own integer pass-through is the fault)" : "") + (ZZ.fed.fa … [truncated]
+         for (const fZ of ZZ.fed.first) cZ(`  ${fZ}`)
```

#### 94. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L564` → after: `L564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L564) · [Before (L564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L564)

```diff
-         ti(`  mismatch part ${Ri.group} r0 ${ii.toString(16)} r1 ${ui.toString(16)} r2 ${Ui.toString(16)} slot ${Ri.slot} (${mi[li(Ui)]}): expected ${Ri.expected.map(xi).join(",")} gpu ${Ri.gpu.map(xi).join(",")}`)
+         cZ(`  mismatch part ${sZ.group} r0 ${ZZ.toString(16)} r1 ${fZ.toString(16)} r2 ${QZ.toString(16)} slot ${sZ.slot} (${pZ[yZ(QZ)]}): expected ${sZ.expected.map(DZ).join(",")} gpu ${sZ.gpu.map(DZ).join(",")}`)
```

#### 95. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L566` → after: `L566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L566) · [Before (L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L566)

```diff
-       Ti(`decode probe translations: ${[...ui.translations].map((ii=>{let[ui,Ui]=ii;return`${ui}: ${Ui.map(xi).join(",")}`})).join("; ")}`)
+       bZ(`decode probe translations: ${[...fZ.translations].map((ZZ=>{let[fZ,QZ]=ZZ;return`${fZ}: ${QZ.map(DZ).join(",")}`})).join("; ")}`)
```

#### 96. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L578` → after: `L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L578) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L578)

```diff
-       return null !== Yi.N.pendingCheck ? Promise.resolve() : new Promise((ui => {
+       return null !== hZ.Q.pendingCheck ? Promise.resolve() : new Promise((fZ => {
```

#### 97. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L594` → after: `L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L594) · [Before (L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L594)

```diff
-         Yi.N.pendingCheck = ei;
+         hZ.Q.pendingCheck = aZ;
```

#### 98. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L596` → after: `L596`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR596) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L596) · [Before (L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L596)

```diff
-             Yi.N.pendingCheck = null;
+             hZ.Q.pendingCheck = null;
```

#### 99. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L599` → after: `L599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L599) · [Before (L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L599)

```diff
-                 ti(`draw ranges (${ii.reason}): ${ii.terrainDraws} terrain draws in the frame, the first ${ii.draws.length} here`);
+                 cZ(`draw ranges (${ZZ.reason}): ${ZZ.terrainDraws} terrain draws in the frame, the first ${ZZ.draws.length} here`);
```

#### 100. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L601` → after: `L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L601) · [Before (L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L601)

```diff
-                   const ii = ui.IP.slice(0, 8).map((ii => {
+                   const ZZ = fZ.PC.slice(0, 8).map((ZZ => {
```

#### 101. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L603` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L603) · [Before (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L603)

```diff
-                       return `${ui}+${Ui}`
+                       return `${fZ}+${QZ}`
```

#### 102. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L605-L606` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L605-L606) · [Before (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L605-L606)

```diff
-                     Ui = ui.IP.length > 8 ? ` (+${ui.IP.length-8} ranges)` : "";
-                   ti(`  ${(0,Yi.X)(ui.program)} ${ui.program.terrain} ${ui.call} ${ii}${Ui} x${ui.instances}${ui.group>=0?` part ${ui.group} chunk ${ui.chunk}`:""} | ${ui.attributes.join(" | ")}`)
+                     QZ = fZ.PC.length > 8 ? ` (+${fZ.PC.length-8} ranges)` : "";
+                   cZ(`  ${(0,hZ.cb)(fZ.program)} ${fZ.program.terrain} ${fZ.call} ${ZZ}${QZ} x${fZ.instances}${fZ.group>=0?` part ${fZ.group} chunk ${fZ.chunk}`:""} | ${fZ.attributes.join(" | ")}`)
```

#### 103. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L622` → after: `L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L622) · [Before (L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L622)

```diff
-                   const ii = Yi._.get(ei);
+                   const ZZ = hZ.eb.get(aZ);
```

#### 104. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L624` → after: `L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L624) · [Before (L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L624)

```diff
-                     ui.push(`${Ri.kind}#${(0,Yi.Q)(ei)}: no CPU copy (${Yi.N.uncopied} pages over the copy budget)`);
+                     fZ.push(`${sZ.kind}#${(0,hZ.T)(aZ)}: no CPU copy (${hZ.Q.uncopied} pages over the copy budget)`);
```

#### 105. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L628` → after: `L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L628) · [Before (L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L628)

```diff
-                     ui.push(ci(`buf#${ii.id}`, ii, Hi(Wi, Ri.buffer, 0, ii.bytes.length)));
+                     fZ.push(UZ(`buf#${ZZ.id}`, ZZ, dZ(GZ, sZ.buffer, 0, ZZ.bytes.length)));
```

#### 106. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L633` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L633) · [Before (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L633)

```diff
-                   ui.push(ci(`tex#${ii.id} (${16===ii.texelBytes?"records":"light"})`, ii, mi))
+                   fZ.push(UZ(`tex#${ZZ.id} (${16===ZZ.texelBytes?"records":"light"})`, ZZ, pZ))
```

#### 107. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L635` → after: `L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L635) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L635)

```diff
-                 for (const ei of ui) ti(`page readback ${ei}`)
+                 for (const aZ of fZ) cZ(`page readback ${aZ}`)
```

#### 108. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L638` → after: `L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L638) · [Before (L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L638)

```diff
-               ti(`check failed: ${String(ii)}`)
+               cZ(`check failed: ${String(ZZ)}`)
```

#### 109. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L651` → after: `L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L651) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L651)

```diff
-     var Ai = Ui(7853);
+     var OZ = QZ(8090);
```

#### 110. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L687` → after: `L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L687) · [Before (L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L687)

```diff
-         Wi = Ui ? Ui * ei : ii.byteLength - ui * ei;
+         GZ = QZ ? QZ * aZ : ZZ.byteLength - fZ * aZ;
```

#### 111. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L694-L707` → after: `L694-L707`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L694-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L694-L707) · [Before (L694-L707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L694-L707)

```diff
-           case Yi.l.ARRAY_BUFFER:
-             return Yi.l.ARRAY_BUFFER_BINDING;
-           case Yi.l.ELEMENT_ARRAY_BUFFER:
-             return Yi.l.ELEMENT_ARRAY_BUFFER_BINDING;
-           case Yi.l.COPY_READ_BUFFER:
-             return Yi.l.COPY_READ_BUFFER_BINDING;
-           case Yi.l.COPY_WRITE_BUFFER:
-             return Yi.l.COPY_WRITE_BUFFER_BINDING;
-           case Yi.l.UNIFORM_BUFFER:
-             return Yi.l.UNIFORM_BUFFER_BINDING;
-           case Yi.l.PIXEL_UNPACK_BUFFER:
-             return Yi.l.PIXEL_UNPACK_BUFFER_BINDING;
-           case Yi.l.TRANSFORM_FEEDBACK_BUFFER:
-             return Yi.l.TRANSFORM_FEEDBACK_BUFFER_BINDING;
+           case hZ.n.ARRAY_BUFFER:
+             return hZ.n.ARRAY_BUFFER_BINDING;
+           case hZ.n.ELEMENT_ARRAY_BUFFER:
+             return hZ.n.ELEMENT_ARRAY_BUFFER_BINDING;
+           case hZ.n.COPY_READ_BUFFER:
+             return hZ.n.COPY_READ_BUFFER_BINDING;
+           case hZ.n.COPY_WRITE_BUFFER:
+             return hZ.n.COPY_WRITE_BUFFER_BINDING;
+           case hZ.n.UNIFORM_BUFFER:
+             return hZ.n.UNIFORM_BUFFER_BINDING;
+           case hZ.n.PIXEL_UNPACK_BUFFER:
+             return hZ.n.PIXEL_UNPACK_BUFFER_BINDING;
+           case hZ.n.TRANSFORM_FEEDBACK_BUFFER:
+             return hZ.n.TRANSFORM_FEEDBACK_BUFFER_BINDING;
```

#### 112. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L716-L717` → after: `L716-L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L716-L717) · [Before (L716-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L716-L717)

```diff
-       const ui = Yi._.get(ii);
-       ui && (Yi.N.shadowBytes -= ui.bytes.length, Yi._.delete(ii))
+       const fZ = hZ.eb.get(ZZ);
+       fZ && (hZ.Q.shadowBytes -= fZ.bytes.length, hZ.eb.delete(ZZ))
```

#### 113. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L724-L725` → after: `L724-L725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L724-L725) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L724-L725)

```diff
-       eu(ii), Yi.N.shadowBytes + ui > Yi.H ? Yi.N.uncopied++ : (Yi.N.shadowBytes += ui, Yi._.set(ii, {
-         id: (0, Yi.Q)(ii),
+       ff(ZZ), hZ.Q.shadowBytes + fZ > hZ.K ? hZ.Q.uncopied++ : (hZ.Q.shadowBytes += fZ, hZ.eb.set(ZZ, {
+         id: (0, hZ.T)(ZZ),
```

#### 114. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L735` → after: `L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L735) · [Before (L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L735)

```diff
-       for (const Ui of ["deleteBuffer", "deleteTexture"])(0, Ai.i)(ii, Ui, (ii => function() {
+       for (const QZ of ["deleteBuffer", "deleteTexture"])(0, OZ.h)(ZZ, QZ, (ZZ => function() {
```

#### 115. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L737` → after: `L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L737) · [Before (L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L737)

```diff
-         return Ui[0] && eu(Ui[0]), (0, Ai.f)(ii, this, Ui)
+         return QZ[0] && ff(QZ[0]), (0, OZ.e)(ZZ, this, QZ)
```

#### 116. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L739` → after: `L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L739) · [Before (L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L739)

```diff
-       (0, Ai.i)(ii, "shaderSource", (ii => function() {
+       (0, OZ.h)(ZZ, "shaderSource", (ZZ => function() {
```

#### 117. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L741-L742` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L741-L742) · [Before (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L741-L742)

```diff
-         return Ui[0] && "string" === typeof Ui[1] && bi.set(Ui[0], Ui[1]), (0, Ai.f)(ii, this, Ui)
-       })), (0, Ai.i)(ii, "attachShader", (ii => function() {
+         return QZ[0] && "string" === typeof QZ[1] && TZ.set(QZ[0], QZ[1]), (0, OZ.e)(ZZ, this, QZ)
+       })), (0, OZ.h)(ZZ, "attachShader", (ZZ => function() {
```

#### 118. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L745-L747` → after: `L745-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L745-L747) · [Before (L745-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L745-L747)

```diff
-           mi = null !== (ui = Ji.get(Wi)) && void 0 !== ui ? ui : [];
-         return mi.push(ei[1]), Ji.set(Wi, mi), (0, Ai.f)(ii, this, ei)
-       })), (0, Ai.i)(ii, "linkProgram", (ii => function() {
+           pZ = null !== (fZ = RZ.get(GZ)) && void 0 !== fZ ? fZ : [];
+         return pZ.push(aZ[1]), RZ.set(GZ, pZ), (0, OZ.e)(ZZ, this, aZ)
+       })), (0, OZ.h)(ZZ, "linkProgram", (ZZ => function() {
```

#### 119. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L749-L750` → after: `L749-L750`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L749-L750) · [Before (L749-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L749-L750)

```diff
-         const Ri = (0, Ai.f)(ii, this, Ui);
-         return Yi.N.inProbe || function(ii, ui) {
+         const sZ = (0, OZ.e)(ZZ, this, QZ);
+         return hZ.Q.inProbe || function(ZZ, fZ) {
```

#### 120. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L756` → after: `L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L756) · [Before (L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L756)

```diff
-               Bi.lost < Ai.d && (Bi.lost++, ti(`${ui}${"statusMessage"in ii?`: ${String(ii.statusMessage)}`:""}`))
+               lZ.lost < OZ.c && (lZ.lost++, cZ(`${fZ}${"statusMessage"in ZZ?`: ${String(ZZ.statusMessage)}`:""}`))
```

#### 121. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L759-L760` → after: `L759-L760`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L759-L760) · [Before (L759-L760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L759-L760)

```diff
-           Yi.N.context ??= ii;
-           const Wi = null !== (Ui = Ji.get(ui)) && void 0 !== Ui ? Ui : [];
+           hZ.Q.context ??= ZZ;
+           const GZ = null !== (QZ = RZ.get(fZ)) && void 0 !== QZ ? QZ : [];
```

#### 122. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L765-L766` → after: `L765-L766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L765-L766) · [Before (L765-L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L765-L766)

```diff
-             const ii = null !== (Gi = bi.get(vi)) && void 0 !== Gi ? Gi : "";
-             /\bgl_Position\b/.test(ii) ? mi = ii : li = ii
+             const ZZ = null !== (rZ = TZ.get(gZ)) && void 0 !== rZ ? rZ : "";
+             /\bgl_Position\b/.test(ZZ) ? pZ = ZZ : yZ = ZZ
```

#### 123. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L769-L770` → after: `L769-L770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L769-L770) · [Before (L769-L770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L769-L770)

```diff
-             id: (0, Yi.Q)(ui),
-             name: null !== (ei = null === (Ri = Yi.B.exec(mi)) || void 0 === Ri ? void 0 : Ri[1]) && void 0 !== ei ? ei : null,
+             id: (0, hZ.T)(fZ),
+             name: null !== (aZ = null === (sZ = hZ.D.exec(pZ)) || void 0 === sZ ? void 0 : sZ[1]) && void 0 !== aZ ? aZ : null,
```

#### 124. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L778` → after: `L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L778) · [Before (L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L778)

```diff
-           if (wi.set(ui, Ii), Yi.S.push([ui, Ii]), null !== Ii.terrain) {
+           if (mZ.set(fZ, NZ), hZ.X.push([fZ, NZ]), null !== NZ.terrain) {
```

#### 125. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L781)

```diff
-               return null !== (Ui = ii.getShaderInfoLog(ui)) && void 0 !== Ui ? Ui : ""
+               return null !== (QZ = ZZ.getShaderInfoLog(fZ)) && void 0 !== QZ ? QZ : ""
```

#### 126. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L783` → after: `L783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L783) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L783)

```diff
-             ui.length > 0 && Ti(`program ${(0,Yi.X)(Ii)} (${Ii.terrain}) shader logs:\n${qi(ui.join("\n"))}`)
+             fZ.length > 0 && bZ(`program ${(0,hZ.cb)(NZ)} (${NZ.terrain}) shader logs:\n${AZ(fZ.join("\n"))}`)
```

#### 127. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L786` → after: `L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L786) · [Before (L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L786)

```diff
-       })), (0, Ai.i)(ii, "bufferData", (ii => function() {
+       })), (0, OZ.h)(ZZ, "bufferData", (ZZ => function() {
```

#### 128. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L788-L789` → after: `L788-L789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L788-L789) · [Before (L788-L789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L788-L789)

```diff
-         const Ri = (0, Ai.f)(ii, this, Ui);
-         if (!Yi.N.inProbe) {
+         const sZ = (0, OZ.e)(ZZ, this, QZ);
+         if (!hZ.Q.inProbe) {
```

#### 129. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L793` → after: `L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L793) · [Before (L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L793)

```diff
-             const ui = "number" === typeof Ui[1] ? null : uu(Ui[1], null !== (Wi = Ui[3]) && void 0 !== Wi ? Wi : 0, null !== (mi = Ui[4]) && void 0 !== mi ? mi : 0);
+             const fZ = "number" === typeof QZ[1] ? null : BZ(QZ[1], null !== (GZ = QZ[3]) && void 0 !== GZ ? GZ : 0, null !== (pZ = QZ[4]) && void 0 !== pZ ? pZ : 0);
```

#### 130. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L795` → after: `L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR795) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L795) · [Before (L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L795)

```diff
-             if (Ru(ii, "number" === typeof Ui[1] ? Ui[1] : null !== (li = null === ui || void 0 === ui ? void 0 : ui.length) && void 0 !== li ? li : 0), ui) null === (Gi = Yi._.get(ii)) || void 0 === Gi || Gi.bytes.set(ui)
+             if (Qf(ZZ, "number" === typeof QZ[1] ? QZ[1] : null !== (yZ = null === fZ || void 0 === fZ ? void 0 : fZ.length) && void 0 !== yZ ? yZ : 0), fZ) null === (rZ = hZ.eb.get(ZZ)) || void 0 === rZ || rZ.bytes.set(fZ)
```

#### 131. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L799` → after: `L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L799) · [Before (L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L799)

```diff
-       })), (0, Ai.i)(ii, "bufferSubData", (ii => function() {
+       })), (0, OZ.h)(ZZ, "bufferSubData", (ZZ => function() {
```

#### 132. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L801-L802` → after: `L801-L802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L801-L802) · [Before (L801-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L801-L802)

```diff
-         const Ri = (0, Ai.f)(ii, this, Ui);
-         if (!Yi.N.inProbe) {
+         const sZ = (0, OZ.e)(ZZ, this, QZ);
+         if (!hZ.Q.inProbe) {
```

#### 133. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L805-L806` → after: `L805-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L805-L806) · [Before (L805-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L805-L806)

```diff
-             ui = ii ? Yi._.get(ii) : void 0,
-             ei = uu(Ui[2], null !== (Wi = Ui[3]) && void 0 !== Wi ? Wi : 0, null !== (mi = Ui[4]) && void 0 !== mi ? mi : 0);
+             fZ = ZZ ? hZ.eb.get(ZZ) : void 0,
+             aZ = BZ(QZ[2], null !== (GZ = QZ[3]) && void 0 !== GZ ? GZ : 0, null !== (pZ = QZ[4]) && void 0 !== pZ ? pZ : 0);
```

#### 134. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L813` → after: `L813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L813) · [Before (L813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L813)

```diff
-       })), ui && ((0, Ai.i)(ii, "copyBufferSubData", (ii => function() {
+       })), fZ && ((0, OZ.h)(ZZ, "copyBufferSubData", (ZZ => function() {
```

#### 135. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L815-L817` → after: `L815-L817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L815-L817) · [Before (L815-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L815-L817)

```diff
-         const Ri = (0, Ai.f)(ii, this, Ui);
-         if (!Yi.N.inProbe) {
-           const [ii, ui, ei, Ri, Wi] = Ui, mi = Uu(this, ii), li = Uu(this, ui), Gi = mi ? Yi._.get(mi) : void 0, Ii = li ? Yi._.get(li) : void 0;
+         const sZ = (0, OZ.e)(ZZ, this, QZ);
+         if (!hZ.Q.inProbe) {
+           const [ZZ, fZ, aZ, sZ, GZ] = QZ, pZ = Zf(this, ZZ), yZ = Zf(this, fZ), rZ = pZ ? hZ.eb.get(pZ) : void 0, NZ = yZ ? hZ.eb.get(yZ) : void 0;
```

#### 136. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L821` → after: `L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L821) · [Before (L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L821)

```diff
-       })), (0, Ai.i)(ii, "texStorage2D", (ii => function() {
+       })), (0, OZ.h)(ZZ, "texStorage2D", (ZZ => function() {
```

#### 137. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L823` → after: `L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L823) · [Before (L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L823)

```diff
-         const Ri = (0, Ai.f)(ii, this, Ui),
+         const sZ = (0, OZ.e)(ZZ, this, QZ),
```

#### 138. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L825-L828` → after: `L825-L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L825-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L825-L828) · [Before (L825-L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L825-L828)

```diff
-         if (!Yi.N.inProbe && (Wi === Yi.l.RGBA32UI || Wi === Yi.l.RGBA16UI)) {
-           const ii = this.getParameter(Yi.l.TEXTURE_BINDING_2D),
-             ui = Wi === Yi.l.RGBA32UI ? 16 : 8;
-           ii && (Yi.K.set(ii, ui), Ru(ii, mi * li * ui, mi, li, ui))
+         if (!hZ.Q.inProbe && (GZ === hZ.n.RGBA32UI || GZ === hZ.n.RGBA16UI)) {
+           const ZZ = this.getParameter(hZ.n.TEXTURE_BINDING_2D),
+             fZ = GZ === hZ.n.RGBA32UI ? 16 : 8;
+           ZZ && (hZ.M.set(ZZ, fZ), Qf(ZZ, pZ * yZ * fZ, pZ, yZ, fZ))
```

#### 139. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L831` → after: `L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L831) · [Before (L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L831)

```diff
-       })), (0, Ai.i)(ii, "texSubImage2D", (ii => function() {
+       })), (0, OZ.h)(ZZ, "texSubImage2D", (ZZ => function() {
```

#### 140. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L833-L834` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L833-L834) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L833-L834)

```diff
-         const Ri = (0, Ai.f)(ii, this, Ui);
-         return !Yi.N.inProbe && Ui.length >= 9 && Ui[0] === Yi.l.TEXTURE_2D && 0 === Ui[1] && function(ii, ui) {
+         const sZ = (0, OZ.e)(ZZ, this, QZ);
+         return !hZ.Q.inProbe && QZ.length >= 9 && QZ[0] === hZ.n.TEXTURE_2D && 0 === QZ[1] && function(ZZ, fZ) {
```

#### 141. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L836-L837` → after: `L836-L837`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L836-L837) · [Before (L836-L837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L836-L837)

```diff
-           const ei = ii.getParameter(Yi.l.TEXTURE_BINDING_2D),
-             Ri = ei ? Yi._.get(ei) : void 0;
+           const aZ = ZZ.getParameter(hZ.n.TEXTURE_BINDING_2D),
+             sZ = aZ ? hZ.eb.get(aZ) : void 0;
```

#### 142. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L840) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L840)

```diff
-           let Ii = uu(ui[8], null !== (Ui = ui[9]) && void 0 !== Ui ? Ui : 0);
+           let NZ = BZ(fZ[8], null !== (QZ = fZ[9]) && void 0 !== QZ ? QZ : 0);
```

#### 143. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L842-L843` → after: `L842-L843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L842-L843) · [Before (L842-L843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L842-L843)

```diff
-             const Ui = Uu(ii, Yi.l.PIXEL_UNPACK_BUFFER),
-               ei = Ui ? Yi._.get(Ui) : void 0;
+             const QZ = Zf(ZZ, hZ.n.PIXEL_UNPACK_BUFFER),
+               aZ = QZ ? hZ.eb.get(QZ) : void 0;
```

#### 144. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L847-L849` → after: `L847-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L847-L849) · [Before (L847-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L847-L849)

```diff
-           const vi = ii.getParameter(Yi.l.UNPACK_ROW_LENGTH) || li,
-             Si = ii.getParameter(Yi.l.UNPACK_SKIP_ROWS),
-             Pi = ii.getParameter(Yi.l.UNPACK_SKIP_PIXELS),
+           const gZ = ZZ.getParameter(hZ.n.UNPACK_ROW_LENGTH) || yZ,
+             IZ = ZZ.getParameter(hZ.n.UNPACK_SKIP_ROWS),
+             CZ = ZZ.getParameter(hZ.n.UNPACK_SKIP_PIXELS),
```

#### 145. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L858` → after: `L858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L858) · [Before (L858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L858)

```diff
-       })), (0, Ai.i)(ii, "copyTexSubImage2D", (ii => function() {
+       })), (0, OZ.h)(ZZ, "copyTexSubImage2D", (ZZ => function() {
```

#### 146. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L860-L862` → after: `L860-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L860-L862) · [Before (L860-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L860-L862)

```diff
-         const Ri = Ui[0] === Yi.l.TEXTURE_2D ? this.getParameter(Yi.l.TEXTURE_BINDING_2D) : null,
-           Wi = Ri ? Yi._.get(Ri) : void 0;
-         return Wi && Wi.missed++, (0, Ai.f)(ii, this, Ui)
+         const sZ = QZ[0] === hZ.n.TEXTURE_2D ? this.getParameter(hZ.n.TEXTURE_BINDING_2D) : null,
+           GZ = sZ ? hZ.eb.get(sZ) : void 0;
+         return GZ && GZ.missed++, (0, OZ.e)(ZZ, this, QZ)
```

#### 147. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L864` → after: `L864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L864) · [Before (L864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L864)

```diff
-       for (const Ui of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, Ai.i)(ii, Ui, (ii => function() {
+       for (const QZ of ["drawArrays", "drawElements", "drawArraysInstanced", "drawElementsInstanced"])(0, OZ.h)(ZZ, QZ, (ZZ => function() {
```

#### 148. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L866-L867` → after: `L866-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L866-L867) · [Before (L866-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L866-L867)

```diff
-         const Wi = (0, Ai.f)(ii, this, ei);
-         return Yi.N.inProbe || Iu(this, Ui, ei), Wi
+         const GZ = (0, OZ.e)(ZZ, this, aZ);
+         return hZ.Q.inProbe || yf(this, QZ, aZ), GZ
```

#### 149. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L869` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L869) · [Before (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L869)

```diff
-       (0, Ai.i)(ii, "getExtension", (ii => function() {
+       (0, OZ.h)(ZZ, "getExtension", (ZZ => function() {
```

#### 150. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L871` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L871) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L871)

```diff
-         const Ri = (0, Ai.f)(ii, this, Ui);
+         const sZ = (0, OZ.e)(ZZ, this, QZ);
```

#### 151. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L883-L884` → after: `L883-L884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L883-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L883-L884) · [Before (L883-L884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L883-L884)

```diff
-               const li = (0, Ai.f)(ui, Ui, Wi);
-               return Yi.N.inProbe || Iu(ii, Ri, Wi), li
+               const yZ = (0, OZ.e)(fZ, QZ, GZ);
+               return hZ.Q.inProbe || yf(ZZ, sZ, GZ), yZ
```

#### 152. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L892` → after: `L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L892) · [Before (L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L892)

```diff
-       Ci[ii] += ei, iu < 32 && ui.bytes.length >= 1 << 20 && (iu++, Ti(`upload ${ii} #${ui.id} +${Ui} ${ei} B`))
+       wZ[ZZ] += aZ, jZ < 32 && fZ.bytes.length >= 1 << 20 && (jZ++, bZ(`upload ${ZZ} #${fZ.id} +${QZ} ${aZ} B`))
```

#### 153. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L904-L905` → after: `L904-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L904-L905) · [Before (L904-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L904-L905)

```diff
-       const Ri = ii.getProgramParameter(ui, Yi.l.LINK_STATUS),
-         Wi = (null !== (ei = ii.getProgramInfoLog(ui)) && void 0 !== ei ? ei : "").trim();
+       const sZ = ZZ.getProgramParameter(fZ, hZ.n.LINK_STATUS),
+         GZ = (null !== (aZ = ZZ.getProgramInfoLog(fZ)) && void 0 !== aZ ? aZ : "").trim();
```

#### 154. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L907` → after: `L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L907) · [Before (L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L907)

```diff
-       null === Ui.terrain && Ri || (ti(`program ${(0,Yi.X)(Ui)} ${null!==(mi=Ui.terrain)&&void 0!==mi?mi:"other"} link ${Ri?"ok":"FAILED"}${Wi?`: ${qi(Wi,300)}`:""}`), Wi && Ti(`program ${(0,Yi.X)(Ui)} link log:\n${qi(Wi)}`))
+       null === QZ.terrain && sZ || (cZ(`program ${(0,hZ.cb)(QZ)} ${null!==(pZ=QZ.terrain)&&void 0!==pZ?pZ:"other"} link ${sZ?"ok":"FAILED"}${GZ?`: ${AZ(GZ,300)}`:""}`), GZ && bZ(`program ${(0,hZ.cb)(QZ)} link log:\n${AZ(GZ)}`))
```

#### 155. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L912` → after: `L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L912) · [Before (L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L912)

```diff
-       const Ri = ii.getParameter(Yi.l.CURRENT_PROGRAM),
+       const sZ = ZZ.getParameter(hZ.n.CURRENT_PROGRAM),
```

#### 156. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L915` → after: `L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L915) · [Before (L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L915)

```diff
-       const mi = null !== (ei = Wi.terrain) && void 0 !== ei ? ei : "other",
+       const pZ = null !== (aZ = GZ.terrain) && void 0 !== aZ ? aZ : "other",
```

#### 157. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L917` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L917) · [Before (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L917)

```diff
-           IP: li,
+           PC: yZ,
```

#### 158. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L923` → after: `L923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L923) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L923)

```diff
-                 IP: [
+                 PC: [
```

#### 159. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L930` → after: `L930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L930) · [Before (L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L930)

```diff
-                 IP: [
+                 PC: [
```

#### 160. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L936` → after: `L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L936) · [Before (L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L936)

```diff
-                 IP: [
+                 PC: [
```

#### 161. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L943` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L943) · [Before (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L943)

```diff
-                 IP: [
+                 PC: [
```

#### 162. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L955` → after: `L955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L955) · [Before (L955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L955)

```diff
-                 IP: Wi,
+                 PC: GZ,
```

#### 163. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L961` → after: `L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L961) · [Before (L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L961)

```diff
-                 IP: [], instances: 0
+                 PC: [], instances: 0
```

#### 164. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L965` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L965) · [Before (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L965)

```diff
-         Ii = "inst" === Wi.terrain ? Gi : li.reduce(((ii, ui) => {
+         NZ = "inst" === GZ.terrain ? rZ : yZ.reduce(((ZZ, fZ) => {
```

#### 165. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L970` → after: `L970`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L970) · [Before (L970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L970)

```diff
-       if (Yi.N.context = ii, !Wi.firstDraw) {
+       if (hZ.Q.context = ZZ, !GZ.firstDraw) {
```

#### 166. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L973` → after: `L973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L973) · [Before (L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L973)

```diff
-           const Ui = ii.getParameter(Yi.l.DEPTH_FUNC),
+           const QZ = ZZ.getParameter(hZ.n.DEPTH_FUNC),
```

#### 167. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L983` → after: `L983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L983) · [Before (L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L983)

```diff
-           if ("DRAW_FRAMEBUFFER" in ii && ii.getParameter(Yi.l.DRAW_FRAMEBUFFER_BINDING)) {
+           if ("DRAW_FRAMEBUFFER" in ZZ && ZZ.getParameter(hZ.n.DRAW_FRAMEBUFFER_BINDING)) {
```

#### 168. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L985` → after: `L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L985) · [Before (L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L985)

```diff
-             Ri = ui.getFramebufferAttachmentParameter(Yi.l.DRAW_FRAMEBUFFER, Yi.l.DEPTH_ATTACHMENT, Yi.l.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(ui.getFramebufferAttachmentParameter(Yi.l.DRAW_FRAMEBUFFER,Yi.l.DEPTH_ATTACHMENT,Yi.l.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
+             sZ = fZ.getFramebufferAttachmentParameter(hZ.n.DRAW_FRAMEBUFFER, hZ.n.DEPTH_ATTACHMENT, hZ.n.FRAMEBUFFER_ATTACHMENT_OBJECT_TYPE) ? `depth ${String(fZ.getFramebufferAttachmentParameter(hZ.n.DRAW_FRAMEBUFFER,hZ.n.DEPTH_ATTACHMENT,hZ.n.FRAMEBUFFER_ATTACHMENT_DEPTH_SIZE)) … [truncated]
```

#### 169. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L987-L988` → after: `L987-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L987-L988) · [Before (L987-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L987-L988)

```diff
-           const Wi = ii.getParameter(Yi.l.DEPTH_CLEAR_VALUE);
-           return `depth ${null!==(ui=ei[Ui])&&void 0!==ui?ui:`0x${Ui.toString(16)}`} clear ${Wi}${516===Ui||518===Ui?" (reverse-Z)":""}, samples ${String(ii.getParameter(Yi.l.SAMPLES))}, ${Ri}`
+           const GZ = ZZ.getParameter(hZ.n.DEPTH_CLEAR_VALUE);
+           return `depth ${null!==(fZ=aZ[QZ])&&void 0!==fZ?fZ:`0x${QZ.toString(16)}`} clear ${GZ}${516===QZ||518===QZ?" (reverse-Z)":""}, samples ${String(ZZ.getParameter(hZ.n.SAMPLES))}, ${sZ}`
```

#### 170. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L991` → after: `L991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L991) · [Before (L991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L991)

```diff
-         Ui !== Yi.l.NO_ERROR && Bi.gl < Ai.d && (Bi.gl++, ti(`GL error 0x${Ui.toString(16)} after program ${(0,Yi.X)(Wi)}'s first terrain draw (${ui})`))
+         QZ !== hZ.n.NO_ERROR && lZ.gl < OZ.c && (lZ.gl++, cZ(`GL error 0x${QZ.toString(16)} after program ${(0,hZ.cb)(GZ)}'s first terrain draw (${fZ})`))
```

#### 171. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L993-L994` → after: `L993-L994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L993-L994) · [Before (L993-L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L993-L994)

```diff
-       const vi = Yi.N.pendingCheck;
-       null !== vi && (vi.terrainDraws++, vi.draws.length < Ai.e && gi(ii, Ri, Wi, ui, li, Gi))
+       const gZ = hZ.Q.pendingCheck;
+       null !== gZ && (gZ.terrainDraws++, gZ.draws.length < OZ.d && WZ(ZZ, sZ, GZ, fZ, yZ, rZ))
```

#### 172. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L998-L999` → after: `L998-L999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L998-L999) · [Before (L998-L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L998-L999)

```diff
-     var Pu = Ui(7254),
-       Du = Ui(7863);
+     var gf = QZ(7422),
+       If = QZ(8105);
```

#### 173. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1011` → after: `L1011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1011) · [Before (L1011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1011)

```diff
-       Ou = !1,
+       of = !1,
```

#### 174. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1028-L1030` → after: `L1028-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1028-L1030) · [Before (L1028-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1028-L1030)

```diff
-       const Ui = null !== ii && void 0 !== ii ? ii : {},
-         ei = null !== ui && void 0 !== ui ? ui : Object.keys(Object.getPrototypeOf(Ui)).concat(Object.keys(Ui));
-       return [...new Set(ei)].filter((ii => "number" === typeof Ui[ii])).map((ii => `${ii} ${String(Ui[ii])}`)).join(", ")
+       const QZ = null !== ZZ && void 0 !== ZZ ? ZZ : {},
+         aZ = null !== fZ && void 0 !== fZ ? fZ : Object.keys(Object.getPrototypeOf(QZ)).concat(Object.keys(QZ));
+       return [...new Set(aZ)].filter((ZZ => "number" === typeof QZ[ZZ])).map((ZZ => `${ZZ} ${String(QZ[ZZ])}`)).join(", ")
```

#### 175. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1035` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1035) · [Before (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1035)

```diff
-       const ei = null !== (Ui = ui.vertex) && void 0 !== Ui ? Ui : {};
+       const aZ = null !== (QZ = fZ.vertex) && void 0 !== QZ ? QZ : {};
```

#### 176. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1038-L1039` → after: `L1038-L1039`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1038-L1039) · [Before (L1038-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1038-L1039)

```diff
-         const Ui = String(null !== (Ri = ei.entryPoint) && void 0 !== Ri ? Ri : "");
-         if (Ui.startsWith("vs_packed") && zu.set(ii, Ui), !Ou) {
+         const QZ = String(null !== (sZ = aZ.entryPoint) && void 0 !== sZ ? sZ : "");
+         if (QZ.startsWith("vs_packed") && uf.set(ZZ, QZ), !of) {
```

#### 177. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1041-L1045` → after: `L1041-L1045`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1041) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1041-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1041-L1045) · [Before (L1041-L1045)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1041-L1045)

```diff
-           Ou = !0;
-           const ii = null !== (Wi = ui.depthStencil) && void 0 !== Wi ? Wi : {},
-             ei = null !== (mi = ui.multisample) && void 0 !== mi ? mi : {},
-             Ri = String(null !== (li = ii.depthCompare) && void 0 !== li ? li : "");
-           ti(`WebGPU terrain pipeline ${Ui}: depth ${String(null!==(Gi=ii.format)&&void 0!==Gi?Gi:"none")} ${Ri}${Ri.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(Ii=ei.count)&&void 0!==Ii?Ii:1)}`)
+           of = !0;
+           const ZZ = null !== (GZ = fZ.depthStencil) && void 0 !== GZ ? GZ : {},
+             aZ = null !== (pZ = fZ.multisample) && void 0 !== pZ ? pZ : {},
+             sZ = String(null !== (yZ = ZZ.depthCompare) && void 0 !== yZ ? yZ : "");
+           cZ(`WebGPU terrain pipeline ${QZ}: depth ${String(null!==(rZ=ZZ.format)&&void 0!==rZ?rZ:"none")} ${sZ}${sZ.startsWith("greater")?" (reverse-Z)":""}, MSAA ${String(null!==(NZ=aZ.count)&&void 0!==NZ?NZ:1)}`)
```

#### 178. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1051` → after: `L1051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1051) · [Before (L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1051)

```diff
-       (0, Ai.i)(ii, "setPipeline", (ii => function() {
+       (0, OZ.h)(ZZ, "setPipeline", (ZZ => function() {
```

#### 179. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1053` → after: `L1053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1053) · [Before (L1053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1053)

```diff
-         return Yu.set(this, Ui[0]), (0, Ai.f)(ii, this, Ui)
+         return qf.set(this, QZ[0]), (0, OZ.e)(ZZ, this, QZ)
```

#### 180. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1055` → after: `L1055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1055) · [Before (L1055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1055)

```diff
-       for (const ui of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, Ai.i)(ii, ui, (ii => function() {
+       for (const fZ of ["draw", "drawIndexed", "drawIndirect", "drawIndexedIndirect"])(0, OZ.h)(ZZ, fZ, (ZZ => function() {
```

#### 181. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1059` → after: `L1059`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1059) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1059)

```diff
-         return void 0 !== ei && ju(ui, ei, Wi), (0, Ai.f)(ii, this, Wi)
+         return void 0 !== aZ && ef(fZ, aZ, GZ), (0, OZ.e)(ZZ, this, GZ)
```

#### 182. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1065-L1066` → after: `L1065-L1066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1065-L1066) · [Before (L1065-L1066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1065-L1066)

```diff
-       (Tu.draws++, "draw" === ii || "drawIndexed" === ii) && (Tu.faces += Ui[0] * (null !== (ei = Ui[1]) && void 0 !== ei ? ei : 1) / 6);
-       if (null !== tu && tu.length < Ai.e) {
+       (Jf.draws++, "draw" === ZZ || "drawIndexed" === ZZ) && (Jf.faces += QZ[0] * (null !== (aZ = QZ[1]) && void 0 !== aZ ? aZ : 1) / 6);
+       if (null !== nf && nf.length < OZ.d) {
```

#### 183. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1069` → after: `L1069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1069) · [Before (L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1069)

```diff
-           return `${ui} ${String(null!==Ri&&void 0!==Ri?Ri:"instances"===ui?1:0)}`
+           return `${fZ} ${String(null!==sZ&&void 0!==sZ?sZ:"instances"===fZ?1:0)}`
```

#### 184. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1071` → after: `L1071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1071) · [Before (L1071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1071)

```diff
-         tu.push(`  ${ui} ${ii} ${ei.join(" ")}`)
+         nf.push(`  ${fZ} ${ZZ} ${aZ.join(" ")}`)
```

#### 185. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1077` → after: `L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1077) · [Before (L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1077)

```diff
-       Xu = !0, (0, Ai.i)(qu("GPU"), "requestAdapter", (ii => function() {
+       Kf = !0, (0, OZ.h)(bf("GPU"), "requestAdapter", (ZZ => function() {
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1079` → after: `L1079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1079) · [Before (L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1079)

```diff
-         return (0, Ai.f)(ii, this, Ui).then((ii => {
+         return (0, OZ.e)(ZZ, this, QZ).then((ZZ => {
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1083-L1085` → after: `L1083-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1083-L1085) · [Before (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1083-L1085)

```diff
-             const Ui = null !== (ui = ii.info) && void 0 !== ui ? ui : {};
-             ti(`WebGPU adapter ${["vendor","architecture","device","description"].map((ii=>{var ui;return`${ii} "${String(null!==(ui=Ui[ii])&&void 0!==ui?ui:"")}"`})).join(" ")}${ii.isFallbackAdapter?" (fallback)":""}`), ti(`WebGPU adapter features ${hu(ii.features)}`), ti(`WebGP … [truncated]
-           }(ii) : ti(`WebGPU requestAdapter(${JSON.stringify(null!==(ui=Ui[0])&&void 0!==ui?ui:{})}) gave none`);
+             const QZ = null !== (fZ = ZZ.info) && void 0 !== fZ ? fZ : {};
+             cZ(`WebGPU adapter ${["vendor","architecture","device","description"].map((ZZ=>{var fZ;return`${ZZ} "${String(null!==(fZ=QZ[ZZ])&&void 0!==fZ?fZ:"")}"`})).join(" ")}${ZZ.isFallbackAdapter?" (fallback)":""}`), cZ(`WebGPU adapter features ${Af(ZZ.features)}`), cZ(`WebGP … [truncated]
+           }(ZZ) : cZ(`WebGPU requestAdapter(${JSON.stringify(null!==(fZ=QZ[0])&&void 0!==fZ?fZ:{})}) gave none`);
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1088` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1088) · [Before (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1088)

```diff
-       })), (0, Ai.i)(qu("GPUAdapter"), "requestDevice", (ii => function() {
+       })), (0, OZ.h)(bf("GPUAdapter"), "requestDevice", (ZZ => function() {
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1090-L1092` → after: `L1090-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1090) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1090-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1090-L1092) · [Before (L1090-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1090-L1092)

```diff
-         return (0, Ai.f)(ii, this, Ui).then((ii => (function(ii) {
-           ti(`WebGPU device features ${hu(ii.features)}`), ti(`WebGPU device limits ${gu(ii.limits,Zu)}`), ii.addEventListener("uncapturederror", (ii => {
-             if (du.uncaptured < Ai.d) {
+         return (0, OZ.e)(ZZ, this, QZ).then((ZZ => (function(ZZ) {
+           cZ(`WebGPU device features ${Af(ZZ.features)}`), cZ(`WebGPU device limits ${Wf(ZZ.limits,Cf)}`), ZZ.addEventListener("uncapturederror", (ZZ => {
+             if (zf.uncaptured < OZ.c) {
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1096` → after: `L1096`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1096) · [Before (L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1096)

```diff
-               ti(`WebGPU uncaptured ${null!==(ui=null===Ri||void 0===Ri||null===(Ui=Ri.constructor)||void 0===Ui?void 0:Ui.name)&&void 0!==ui?ui:"error"}: ${qi(String(null!==(ei=null===Ri||void 0===Ri?void 0:Ri.message)&&void 0!==ei?ei:""),600)}`)
+               cZ(`WebGPU uncaptured ${null!==(fZ=null===sZ||void 0===sZ||null===(QZ=sZ.constructor)||void 0===QZ?void 0:QZ.name)&&void 0!==fZ?fZ:"error"}: ${AZ(String(null!==(aZ=null===sZ||void 0===sZ?void 0:sZ.message)&&void 0!==aZ?aZ:""),600)}`)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1102` → after: `L1102`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1102) · [Before (L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1102)

```diff
-             ti(`WebGPU device lost (${String(ii.reason)}): ${qi(String(null!==(ui=ii.message)&&void 0!==ui?ui:""),600)}`)
+             cZ(`WebGPU device lost (${String(ZZ.reason)}): ${AZ(String(null!==(fZ=ZZ.message)&&void 0!==fZ?fZ:""),600)}`)
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1105` → after: `L1105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1105) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1105)

```diff
-           throw ti(`WebGPU requestDevice failed: ${String(ii)}`), ii
+           throw cZ(`WebGPU requestDevice failed: ${String(ZZ)}`), ZZ
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1109` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1109) · [Before (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1109)

```diff
-       (0, Ai.i)(ii, "createShaderModule", (ii => function() {
+       (0, OZ.h)(ZZ, "createShaderModule", (ZZ => function() {
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1111` → after: `L1111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1111) · [Before (L1111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1111)

```diff
-         const mi = (0, Ai.f)(ii, this, Ri);
+         const pZ = (0, OZ.e)(ZZ, this, sZ);
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1121` → after: `L1121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1121) · [Before (L1121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1121)

```diff
-               ui[String(Ui.type)] = (null !== (ei = ui[String(Ui.type)]) && void 0 !== ei ? ei : 0) + 1
+               fZ[String(QZ.type)] = (null !== (aZ = fZ[String(QZ.type)]) && void 0 !== aZ ? aZ : 0) + 1
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1123-L1124` → after: `L1123-L1124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1123-L1124) · [Before (L1123-L1124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1123-L1124)

```diff
-             const Ri = ii.messages.map((ii => `${String(ii.type)} ${String(ii.lineNum)}:${String(ii.linePos)} ${String(ii.message)}`)).join("\n");
-             du.compile < Ai.d && (du.compile++, ti(`WebGPU ${Ui?"terrain ":""}shader module compiled: ${JSON.stringify(ui)}${Ri?` first: ${qi(Ri.split("\n")[0],300)}`:""}`)), Ri && Ti(`WebGPU shader module messages:\n${qi(Ri)}`)
+             const sZ = ZZ.messages.map((ZZ => `${String(ZZ.type)} ${String(ZZ.lineNum)}:${String(ZZ.linePos)} ${String(ZZ.message)}`)).join("\n");
+             zf.compile < OZ.c && (zf.compile++, cZ(`WebGPU ${QZ?"terrain ":""}shader module compiled: ${JSON.stringify(fZ)}${sZ?` first: ${AZ(sZ.split("\n")[0],300)}`:""}`)), sZ && bZ(`WebGPU shader module messages:\n${AZ(sZ)}`)
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1126-L1127` → after: `L1126-L1127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1126-L1127) · [Before (L1126-L1127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1126-L1127)

```diff
-         }(mi, String(null !== (ui = (null !== (Ui = Ri[0]) && void 0 !== Ui ? Ui : {}).code) && void 0 !== ui ? ui : "")), mi
-       })), (0, Ai.i)(ii, "createRenderPipeline", (ii => function() {
+         }(pZ, String(null !== (fZ = (null !== (QZ = sZ[0]) && void 0 !== QZ ? QZ : {}).code) && void 0 !== fZ ? fZ : "")), pZ
+       })), (0, OZ.h)(ZZ, "createRenderPipeline", (ZZ => function() {
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1129-L1131` → after: `L1129-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1129-L1131) · [Before (L1129-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1129-L1131)

```diff
-         const Wi = (0, Ai.f)(ii, this, ei);
-         return ru(Wi, null !== (ui = ei[0]) && void 0 !== ui ? ui : {}), Wi
-       })), (0, Ai.i)(ii, "createRenderPipelineAsync", (ii => function() {
+         const GZ = (0, OZ.e)(ZZ, this, aZ);
+         return Sf(GZ, null !== (fZ = aZ[0]) && void 0 !== fZ ? fZ : {}), GZ
+       })), (0, OZ.h)(ZZ, "createRenderPipelineAsync", (ZZ => function() {
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1133` → after: `L1133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1133) · [Before (L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1133)

```diff
-         return (0, Ai.f)(ii, this, Ui).then((ii => {
+         return (0, OZ.e)(ZZ, this, QZ).then((ZZ => {
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1135` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1135) · [Before (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1135)

```diff
-           return ru(ii, null !== (ui = Ui[0]) && void 0 !== ui ? ui : {}), ii
+           return Sf(ZZ, null !== (fZ = QZ[0]) && void 0 !== fZ ? fZ : {}), ZZ
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1140` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1140) · [Before (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1140)

```diff
-             if (du.rejected >= Ai.d) return;
+             if (zf.rejected >= OZ.c) return;
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1145-L1147` → after: `L1145-L1147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1145-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1145-L1147) · [Before (L1145-L1147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1145-L1147)

```diff
-             } = null !== ui && void 0 !== ui ? ui : {}, li = String(null !== (Ui = (null !== (ei = ii.vertex) && void 0 !== ei ? ei : {}).entryPoint) && void 0 !== Ui ? Ui : "");
-             ti(`WebGPU pipeline "${String(null!==(Ri=ii.label)&&void 0!==Ri?Ri:"")}" ${li} rejected (${String(null!==Wi&&void 0!==Wi?Wi:"no reason")}): ${qi(String(null!==mi&&void 0!==mi?mi:ui),600)}`)
-           }(null !== (ui = Ui[0]) && void 0 !== ui ? ui : {}, ii), ii
+             } = null !== fZ && void 0 !== fZ ? fZ : {}, yZ = String(null !== (QZ = (null !== (aZ = ZZ.vertex) && void 0 !== aZ ? aZ : {}).entryPoint) && void 0 !== QZ ? QZ : "");
+             cZ(`WebGPU pipeline "${String(null!==(sZ=ZZ.label)&&void 0!==sZ?sZ:"")}" ${yZ} rejected (${String(null!==GZ&&void 0!==GZ?GZ:"no reason")}): ${AZ(String(null!==pZ&&void 0!==pZ?pZ:fZ),600)}`)
+           }(null !== (fZ = QZ[0]) && void 0 !== fZ ? fZ : {}, ZZ), ZZ
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1149` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1149) · [Before (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1149)

```diff
-       })), (0, Ai.i)(qu("GPUCanvasContext"), "configure", (ii => function() {
+       })), (0, OZ.h)(bf("GPUCanvasContext"), "configure", (ZZ => function() {
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1151` → after: `L1151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1151) · [Before (L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1151)

```diff
-         const Wi = null !== (ui = ei[0]) && void 0 !== ui ? ui : {};
+         const GZ = null !== (fZ = aZ[0]) && void 0 !== fZ ? fZ : {};
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1153-L1154` → after: `L1153-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1153-L1154) · [Before (L1153-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1153-L1154)

```diff
-         su++ < 3 && ti(`WebGPU canvas ${String(Wi.format)} ${String(null!==(mi=Wi.colorSpace)&&void 0!==mi?mi:"srgb")} alpha ${String(null!==(li=Wi.alphaMode)&&void 0!==li?li:"opaque")}`);
-         return (0, Ai.f)(ii, this, ei)
+         hf++ < 3 && cZ(`WebGPU canvas ${String(GZ.format)} ${String(null!==(pZ=GZ.colorSpace)&&void 0!==pZ?pZ:"srgb")} alpha ${String(null!==(yZ=GZ.alphaMode)&&void 0!==yZ?yZ:"opaque")}`);
+         return (0, OZ.e)(ZZ, this, aZ)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1165` → after: `L1165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1165) · [Before (L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1165)

```diff
-         ...Pu.e
+         ...gf.b
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1178` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1178) · [Before (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1178)

```diff
-         ...Pu.e
+         ...gf.b
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1180-L1182` → after: `L1180-L1182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1180-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1180-L1182) · [Before (L1180-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1180-L1182)

```diff
-         faceCull: "0" === (0, Wi.p)("faceCull") ? "0" : "1",
-         adrenoProbe: null !== (ii = (0, Wi.p)("adrenoProbe")) && void 0 !== ii ? ii : ""
-       }), ti("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), Mi || "undefined" === typeof window || (Mi = !0, "undefined" !== typeof WebGL2RenderingContext && Wu(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
+         faceCull: "0" === (0, GZ.k)("faceCull") ? "0" : "1",
+         adrenoProbe: null !== (ZZ = (0, GZ.k)("adrenoProbe")) && void 0 !== ZZ ? ZZ : ""
+       }), cZ("quality steps off while the topic is on (util/weakGpu.ts): no stepped MSAA or scale, no weak-GPU tier"), FZ || "undefined" === typeof window || (FZ = !0, "undefined" !== typeof WebGL2RenderingContext && af(WebGL2RenderingContext.prototype, !0), "undefined" !== typeo … [truncated]
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1189-L1191` → after: `L1189-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1189-L1191) · [Before (L1189-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1189-L1191)

```diff
-       Mu(), yu = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.backend) && void 0 !== ui ? ui : null;
-       const ei = `, renderer param ${null!==(Ui=(0,Wi.p)("renderer"))&&void 0!==Ui?Ui:"none"}, faceCull ${"0"===cu.faceCull?"off (whole parts)":"on"}, adrenoProbe ${cu.adrenoProbe||"none"}`;
-       ti(`${(0,Du.b)(ii)}${null===ii?"":ei}`)
+       Tf(), Pf = null !== (fZ = null === ZZ || void 0 === ZZ ? void 0 : ZZ.backend) && void 0 !== fZ ? fZ : null;
+       const aZ = `, renderer param ${null!==(QZ=(0,GZ.k)("renderer"))&&void 0!==QZ?QZ:"none"}, faceCull ${"0"===kf.faceCull?"off (whole parts)":"on"}, adrenoProbe ${kf.adrenoProbe||"none"}`;
+       cZ(`${(0,If.c)(ZZ)}${null===ZZ?"":aZ}`)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1196-L1197` → after: `L1196-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1196-L1197) · [Before (L1196-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1196-L1197)

```diff
-         ui = wu(Au, Vu, Hu).then((ui => Lu(`${Math.round((performance.now()-ii)/1e3)} s after playable${ui?"":", no terrain drawn yet"}`)));
-       (0, Ri.c)(ti, (async () => {
+         fZ = lf(Ff, Xf, df).then((fZ => jf(`${Math.round((performance.now()-ZZ)/1e3)} s after playable${fZ?"":", no terrain drawn yet"}`)));
+       (0, sZ.e)(cZ, (async () => {
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1202-L1203` → after: `L1202-L1203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1202-L1203) · [Before (L1202-L1203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1202-L1203)

```diff
-       const Ri = (0, ei.c)(Ui).then((() => !1));
-       return await (0, ei.c)(ui), Promise.race([ii.then((() => !0)), Ri])
+       const sZ = (0, aZ.d)(QZ).then((() => !1));
+       return await (0, aZ.d)(fZ), Promise.race([ZZ.then((() => !0)), sZ])
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1215-L1216` → after: `L1215-L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1215-L1216) · [Before (L1215-L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1215-L1216)

```diff
-       (ou = !0, ti(`renderer caps ${null!==(ii=cu.caps)&&void 0!==ii?ii:"(not noted)"}; terrain fetch ${null!==(ui=cu.fetch)&&void 0!==ui?ui:"(not noted)"}`), cu.adrenoProbe) && ti(`adrenoProbe ${cu.adrenoProbe} asked; in force (storage fetch only): ${null!==(Ui=cu.probe)&&void 0 … [truncated]
-       const ei = Yi.N.context;
+       (Vf = !0, cZ(`renderer caps ${null!==(ZZ=kf.caps)&&void 0!==ZZ?ZZ:"(not noted)"}; terrain fetch ${null!==(fZ=kf.fetch)&&void 0!==fZ?fZ:"(not noted)"}`), kf.adrenoProbe) && cZ(`adrenoProbe ${kf.adrenoProbe} asked; in force (storage fetch only): ${null!==(QZ=kf.probe)&&void 0 … [truncated]
+       const aZ = hZ.Q.context;
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1224` → after: `L1224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1224) · [Before (L1224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1224)

```diff
-             Ui.push(`GL ${String(ii.getParameter(ii.VERSION))} | ${String(ii.getParameter(ii.SHADING_LANGUAGE_VERSION))} | ${String(ii.getParameter(ii.VENDOR))} / ${String(ii.getParameter(ii.RENDERER))}`), Ui.push(`GL unmasked ${Ri} / ${Wi}`);
+             QZ.push(`GL ${String(ZZ.getParameter(ZZ.VERSION))} | ${String(ZZ.getParameter(ZZ.SHADING_LANGUAGE_VERSION))} | ${String(ZZ.getParameter(ZZ.VENDOR))} / ${String(ZZ.getParameter(ZZ.RENDERER))}`), QZ.push(`GL unmasked ${sZ} / ${GZ}`);
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1234` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1234) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1234)

```diff
-             "MAX_UNIFORM_BLOCK_SIZE" in ii && mi.push(["MAX_UNIFORM_BLOCK_SIZE", ii.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ii.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ii.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ii.MAX_TRANSFORM_FEEDBACK_I … [truncated]
+             "MAX_UNIFORM_BLOCK_SIZE" in ZZ && pZ.push(["MAX_UNIFORM_BLOCK_SIZE", ZZ.MAX_UNIFORM_BLOCK_SIZE], ["MAX_VERTEX_UNIFORM_BLOCKS", ZZ.MAX_VERTEX_UNIFORM_BLOCKS], ["MAX_SAMPLES", ZZ.MAX_SAMPLES], ["MAX_TRANSFORM_FEEDBACK_INTERLEAVED_COMPONENTS", ZZ.MAX_TRANSFORM_FEEDBACK_I … [truncated]
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1238` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1238) · [Before (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1238)

```diff
-               return `${Ui} highp float ${ei?`${ei.rangeMin}/${ei.rangeMax}/${ei.precision}`:"?"} int ${Ri?`${Ri.rangeMin}/${Ri.rangeMax}/${Ri.precision}`:"?"}`
+               return `${QZ} highp float ${aZ?`${aZ.rangeMin}/${aZ.rangeMax}/${aZ.precision}`:"?"} int ${sZ?`${sZ.rangeMin}/${sZ.rangeMax}/${sZ.precision}`:"?"}`
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1240` → after: `L1240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1240) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1240)

```diff
-             Ui.push(`GL precision ${li(ii.VERTEX_SHADER,"VS")}, ${li(ii.FRAGMENT_SHADER,"FS")}`);
+             QZ.push(`GL precision ${yZ(ZZ.VERTEX_SHADER,"VS")}, ${yZ(ZZ.FRAGMENT_SHADER,"FS")}`);
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1242` → after: `L1242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1242) · [Before (L1242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1242)

```diff
-             return Ui.push(`GL context ${JSON.stringify(Gi)} drawingBuffer ${ii.drawingBufferWidth}x${ii.drawingBufferHeight}${"drawingBufferFormat"in ii?` format 0x${Number(ii.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ii?` ${String(ii.drawingBufferColo … [truncated]
+             return QZ.push(`GL context ${JSON.stringify(rZ)} drawingBuffer ${ZZ.drawingBufferWidth}x${ZZ.drawingBufferHeight}${"drawingBufferFormat"in ZZ?` format 0x${Number(ZZ.drawingBufferFormat).toString(16)}`:""}${"drawingBufferColorSpace"in ZZ?` ${String(ZZ.drawingBufferColo … [truncated]
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1245` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1245) · [Before (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1245)

```diff
-           if (!Yi.N.context) return;
+           if (!hZ.Q.context) return;
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1248-L1249` → after: `L1248-L1249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1248-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1248-L1249) · [Before (L1248-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1248-L1249)

```diff
-           for (const [Ui, ei] of Yi.S) !ei.gl.isContextLost() && ei.gl.isProgram(Ui) && (ui++, Gu(ei.gl, Ui, ei), null !== ei.terrain && ii++);
-           ti(`programs: ${ui} live of ${Yi.S.length} linked, ${ii} packed terrain; CPU page copies ${Math.round(Yi.N.shadowBytes/1048576)} MiB (${Yi.N.uncopied} over budget)`)
+           for (const [QZ, aZ] of hZ.X) !aZ.gl.isContextLost() && aZ.gl.isProgram(QZ) && (fZ++, pf(aZ.gl, QZ, aZ), null !== aZ.terrain && ZZ++);
+           cZ(`programs: ${fZ} live of ${hZ.X.length} linked, ${ZZ} packed terrain; CPU page copies ${Math.round(hZ.Q.shadowBytes/1048576)} MiB (${hZ.Q.uncopied} over budget)`)
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1262` → after: `L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1262) · [Before (L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1262)

```diff
-                 tu = null, ti(`WebGPU draw ranges (${ii}): ${ui.length} terrain draws recorded in a second (first ${Ai.e}; bundles replay without new ones)`);
+                 nf = null, cZ(`WebGPU draw ranges (${ZZ}): ${fZ.length} terrain draws recorded in a second (first ${OZ.d}; bundles replay without new ones)`);
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1268` → after: `L1268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1268) · [Before (L1268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1268)

```diff
-             if (await (0, Pu.h)(cu, "slotCheck", ["1"], fu, Nu), "1" === cu.slotCheck) return void ti(`slot check: no answer in ${fu} ms (only the storage fetch has one; a later answer logs on its own)`);
+             if (await (0, gf.g)(kf, "slotCheck", ["1"], tf, Hf), "1" === kf.slotCheck) return void cZ(`slot check: no answer in ${tf} ms (only the storage fetch has one; a later answer logs on its own)`);
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1271` → after: `L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1271) · [Before (L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1271)

```diff
-         ti(`check (${ii}) done: bloxdDebug.save() downloads it all`)
+         cZ(`check (${ZZ}) done: bloxdDebug.save() downloads it all`)
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1273` → after: `L1273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1273) · [Before (L1273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1273)

```diff
-         ti(`check (${ii}) failed: ${String(ui)}`)
+         cZ(`check (${ZZ}) failed: ${String(fZ)}`)
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1317-L1318` → after: `L1317-L1318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1317) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1317-L1318) · [Before (L1317-L1318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1317-L1318)

```diff
-       const Ri = "webgpu" === yu ? [`terrain ${ii(ui.draws)} draws ${ii(ui.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ii => Ui[ii].draws > 0)).map((ui => `${ui} ${ii(Ui[ui].draws)} draws ${ii(Ui[ui].faces)} faces a frame`));
-       ti(`${xu} frames: ${Ri.join(", ")||"no draws"}; uploaded ${Math.round(ei.buffer/1024)} KiB to buffers, ${Math.round(ei.texture/1024)} KiB to data textures`), xu = 0
+       const sZ = "webgpu" === Pf ? [`terrain ${ZZ(fZ.draws)} draws ${ZZ(fZ.faces)} faces a frame (bundles' replays uncounted)`] : ["inst", "tex", "other"].filter((ZZ => QZ[ZZ].draws > 0)).map((fZ => `${fZ} ${ZZ(QZ[fZ].draws)} draws ${ZZ(QZ[fZ].faces)} faces a frame`));
+       cZ(`${Yf} frames: ${sZ.join(", ")||"no draws"}; uploaded ${Math.round(aZ.buffer/1024)} KiB to buffers, ${Math.round(aZ.texture/1024)} KiB to data textures`), Yf = 0
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1321` → after: `L1321`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1321) · [Before (L1321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1321)

```diff
-   7845: (ii, ui, Ui) => {
+   8082: (ZZ, fZ, QZ) => {
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1324-L1325` → after: `L1325-L1326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1325-L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1325-L1326) · [Before (L1324-L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1324-L1325)

```diff
-       F: () => mi,
-       H: () => Zi,
+       D: () => qZ,
+       G: () => pZ,
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1327` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1328) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1327)

```diff
-       N: () => Oi,
+       M: () => nZ,
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1329-L1330` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1330) · [Before (L1329-L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1329-L1330)

```diff
-       S: () => Yi,
-       U: () => Wi,
+       T: () => AZ,
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1333` → after: `L1333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1333) · [Before (L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1333)

```diff
-       b: () => Gi,
+       cb: () => zZ,
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1335-L1342` → after: `L1335-L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1335-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1335-L1342) · [Before (L1335-L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1335-L1342)

```diff
-       h: () => vi,
-       l: () => ei,
-       m: () => Xi,
-       o: () => li,
-       r: () => Si,
-       u: () => Pi,
-       v: () => Ri,
-       z: () => Di
+       eb: () => oZ,
+       g: () => NZ,
+       k: () => gZ,
+       n: () => aZ,
+       p: () => uZ,
+       q: () => yZ,
+       t: () => IZ,
+       w: () => CZ
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1427` → after: `L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1427) · [Before (L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1427)

```diff
-       return ii.replace(`\nvec3 ${Ri} = vec3(0);\n`, `\nout vec3 ${Ri};\n`)
+       return ZZ.replace(`\nvec3 ${sZ} = vec3(0);\n`, `\nout vec3 ${sZ};\n`)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1442` → after: `L1442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1442) · [Before (L1442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1442)

```diff
-       return null === ii.name ? `#${ii.id}` : `#${ii.id} ${ii.name}`
+       return null === ZZ.name ? `#${ZZ.id}` : `#${ZZ.id} ${ZZ.name}`
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1463` → after: `L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1463) · [Before (L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1463)

```diff
-   7853: (ii, ui, Ui) => {
+   8090: (ZZ, fZ, QZ) => {
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1467-L1468` → after: `L1468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1468) · [Before (L1467-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1467-L1468)

```diff
-       f: () => mi,
-       i: () => li
+       h: () => yZ
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1470` → after: `L1470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1470) · [Before (L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1470)

```diff
-     var ei = Ui(7858);
+     var aZ = QZ(8099);
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1480` → after: `L1480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1480) · [Before (L1480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1480)

```diff
-         ii[ui] = Wi, (0, ei.i)(Wi, Ri)
+         ZZ[fZ] = GZ, (0, aZ.l)(GZ, sZ)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1484` → after: `L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1484) · [Before (L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1484)

```diff
-   7863: (ii, ui, Ui) => {
+   8105: (ZZ, fZ, QZ) => {
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1486` → after: `L1486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1486) · [Before (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1486)

```diff
-       b: () => Ri
+       c: () => sZ
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1488` → after: `L1488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1488) · [Before (L1488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1488)

```diff
-     var ei = Ui(6235);
+     var aZ = QZ(6322);
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1492` → after: `L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1492) · [Before (L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1492)

```diff
-       let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, ei.f)();
+       let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, aZ.c)();
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/renderDebug.js` (Changed code · before: `L1494-L1497` → after: `L1494-L1497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecfR1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a57d90c57e28b30a407360ab2a1fe643a968c5dec2ef4b17d95bd92e994b6ecf) · [After (L1494-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1494-L1497) · [Before (L1494-L1497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderDebug.js#L1494-L1497)

```diff
-       const Ri = ii.adapter ? `${ii.adapter.vendor}/${ii.adapter.architecture}` : "none",
-         Wi = null !== (ui = ii.featureLevel) && void 0 !== ui ? ui : ii.adapter ? "core" : "none",
-         mi = null === Ui ? "" : `, android_compat_webgpu_v1 ${Ui}`;
-       return `backend ${ii.backend}: reason ${ii.reason}, source ${ii.source}, adapter ${Ri}, featureLevel ${Wi}${mi}`
+       const sZ = ZZ.adapter ? `${ZZ.adapter.vendor}/${ZZ.adapter.architecture}` : "none",
+         GZ = null !== (fZ = ZZ.featureLevel) && void 0 !== fZ ? fZ : ZZ.adapter ? "core" : "none",
+         pZ = null === QZ ? "" : `, android_compat_webgpu_v1 ${QZ}`;
+       return `backend ${ZZ.backend}: reason ${ZZ.reason}, source ${ZZ.source}, adapter ${sZ}, featureLevel ${GZ}${pZ}`
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (4rici8.5a649d89 → vulf6.a745cd61)

- **File**: `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (72 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7)

#### 1. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L4)

```diff
-   55517: (ii, ui, Ui) => {
+   55910: (ZZ, fZ, QZ) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L8-L21` → after: `L8-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L8-L21) · [Before (L8-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L8-L21)

```diff
-     var ei = Ui(3390),
-       Ri = Ui(2456),
-       Wi = Ui(6197),
-       mi = Ui(806),
-       li = Ui(8128),
-       Gi = Ui(44311),
-       Ii = Ui(8120),
-       vi = Ui(41759),
-       Si = Ui(41913),
-       Pi = Ui(41867),
-       Di = Ui(44184),
-       Zi = Ui(1653);
-     var Xi = Ui(7254),
-       Qi = Ui(55520);
+     var aZ = QZ(3416),
+       sZ = QZ(2464),
+       GZ = QZ(42420),
+       pZ = QZ(796),
+       yZ = QZ(8385),
+       rZ = QZ(44893),
+       NZ = QZ(8383),
+       gZ = QZ(42254),
+       IZ = QZ(42445),
+       CZ = QZ(42371),
+       KZ = QZ(44739),
+       vZ = QZ(2275);
+     var uZ = QZ(7422),
+       qZ = QZ(55919);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L32` → after: `L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L32) · [Before (L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L32)

```diff
-         return void 0 === ii || ii === this.noted || ui - this.atMs < Ui ? null : (this.noted = ii, this.lines++, this.atMs = ui, `${this.label}: ${ii}`)
+         return void 0 === ZZ || ZZ === this.noted || fZ - this.atMs < QZ ? null : (this.noted = ZZ, this.lines++, this.atMs = fZ, `${this.label}: ${ZZ}`)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L42)

```diff
-         return this.linkLinesLogged = ei + Ui.length, Ri > 0 ? [`gl link lines: ${Ri} not logged`, ...Wi] : Wi
+         return this.linkLinesLogged = aZ + QZ.length, sZ > 0 ? [`gl link lines: ${sZ} not logged`, ...GZ] : GZ
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L48-L49` → after: `L48-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L48-L49) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L48-L49)

```diff
-             const [Ui, ei] = ii.split(":"), Ri = null !== (ui = zi.get(Ui.slice(-1))) && void 0 !== ui ? ui : "";
-             return `gl link failed: program row ${parseInt(Ui)}${Ri}, read ${ei} ms after issue`
+             const [QZ, aZ] = ZZ.split(":"), sZ = null !== (fZ = zZ.get(QZ.slice(-1))) && void 0 !== fZ ? fZ : "";
+             return `gl link failed: program row ${parseInt(QZ)}${sZ}, read ${aZ} ms after issue`
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L54` → after: `L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L54) · [Before (L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L54)

```diff
-         return this.heldLogged || void 0 === ii ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ii}`)
+         return this.heldLogged || void 0 === ZZ ? null : (this.heldLogged = !0, `first view by the backstop, draws held for programs ${ZZ}`)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L58` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L58) · [Before (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L58)

```diff
-         return [Ri && `${Ri}; tab ${(0,Qi.h)(ei)}`, this.programUse.line(ui, Ui)].filter((ii => null !== ii))
+         return [sZ && `${sZ}; tab ${(0,qZ.g)(aZ)}`, this.programUse.line(fZ, QZ)].filter((ZZ => null !== ZZ))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L61-L62` → after: `L61-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L61-L62) · [Before (L61-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L61-L62)

```diff
-     var si = Ui(7863),
-       Oi = Ui(13335);
+     var nZ = QZ(8105),
+       JZ = QZ(13473);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L81` → after: `L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L81) · [Before (L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L81)

```diff
-       return "first" === ii ? "the first frame" : "visibility" === ii ? "the first frame since the tab was hidden or shown" : "nested" === ii ? "inside another frame's call" : `${(0,Oi.e)(ii)} ms since the last frame's call${ui>0?` (${ui} animation frames skipped)`:""}`
+       return "first" === ZZ ? "the first frame" : "visibility" === ZZ ? "the first frame since the tab was hidden or shown" : "nested" === ZZ ? "inside another frame's call" : `${(0,JZ.c)(ZZ)} ms since the last frame's call${fZ>0?` (${fZ} animation frames skipped)`:""}`
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L94)

```diff
-         return this.used++, this.used === this.max ? `${ii}; ${this.unlogged}` : ii
+         return this.used++, this.used === this.max ? `${ZZ}; ${this.unlogged}` : ZZ
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L125-L126` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L125-L126) · [Before (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L125-L126)

```diff
-         mi = null === Ui ? "" : `, view +${Math.round(Ui)}`;
-       return `slow frame +${Math.round(ii.enteredMs)} (${function(ii){switch(ii.caller){case"animationFrame":return ii.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(ii)}, … [truncated]
+         pZ = null === QZ ? "" : `, view +${Math.round(QZ)}`;
+       return `slow frame +${Math.round(ZZ.enteredMs)} (${function(ZZ){switch(ZZ.caller){case"animationFrame":return ZZ.nested?"event's frame":"animation frame";case"socket":return"socket's frame";case"starved":return"starved page's frame";case"other":return"event's frame"}}(ZZ)}, … [truncated]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L129)

```diff
-         return `; render split: sends ${(0,Oi.e)(ii.sendsUs/1e3)}, prep ${(0,Oi.e)(ii.prepUs/1e3)}, gl ${(0,Oi.e)(ii.drawUs/1e3)}, emit ${(0,Oi.e)(ii.emitUs/1e3)}, other ${(0,Oi.e)(ui/1e3)}`
+         return `; render split: sends ${(0,JZ.c)(ZZ.sendsUs/1e3)}, prep ${(0,JZ.c)(ZZ.prepUs/1e3)}, gl ${(0,JZ.c)(ZZ.drawUs/1e3)}, emit ${(0,JZ.c)(ZZ.emitUs/1e3)}, other ${(0,JZ.c)(fZ/1e3)}`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L134` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L134) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L134)

```diff
-         return `; events split: read ${(0,Oi.e)(Ui)}, walk ${(0,Oi.e)(ui-ii.eventsReadMs)}, after ${(0,Oi.e)(ii.coreEndMs-ui)}`
+         return `; events split: read ${(0,JZ.c)(QZ)}, walk ${(0,JZ.c)(fZ-ZZ.eventsReadMs)}, after ${(0,JZ.c)(ZZ.coreEndMs-fZ)}`
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L155` → after: `L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L155) · [Before (L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L155)

```diff
-       return `${Math.round(ii/1024)} KB`
+       return `${Math.round(ZZ/1024)} KB`
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L159-L160` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L159-L160) · [Before (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L159-L160)

```diff
-       const ui = null === ii.draws ? "draws unread" : `${ii.draws} draws`;
-       if (null === ii.gl) return `${ii.kind} ${ui}, GL counts unread`;
+       const fZ = null === ZZ.draws ? "draws unread" : `${ZZ.draws} draws`;
+       if (null === ZZ.gl) return `${ZZ.kind} ${fZ}, GL counts unread`;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L162` → after: `L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L162) · [Before (L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L162)

```diff
-       return 0 === Ui.glCalls && null !== ii.draws && ii.draws > 0 ? `${ii.kind} ${ui}` : `${ii.kind} ${ui}, ${Ui.glCalls} GL calls, ${Ui.glBufferWrites} buffer writes ${Vi(Ui.glBufferBytes)}, ${Ui.glTextureUploads} texture uploads ${Vi(Ui.glTextureBytes)}, ${Ui.glPrograms} progr … [truncated]
+       return 0 === QZ.glCalls && null !== ZZ.draws && ZZ.draws > 0 ? `${ZZ.kind} ${fZ}` : `${ZZ.kind} ${fZ}, ${QZ.glCalls} GL calls, ${QZ.glBufferWrites} buffer writes ${XZ(QZ.glBufferBytes)}, ${QZ.glTextureUploads} texture uploads ${XZ(QZ.glTextureBytes)}, ${QZ.glPrograms} progr … [truncated]
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L182` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L182) · [Before (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L182)

```diff
-           return `stalled frame +${Math.round(ii.enteredMs)} (${ii.kind}): ${Ri}, call ${(0,Oi.e)(ii.coreEndMs-ii.enteredMs)} ms; the ${Ui.length} frames before, oldest first: ${Wi}; itself: ${Hi(ei)}; ${function(ii){let ui=0,Ui=0;for(const ei of ii)ui+=ei.gpuTimed,Ui+=ei.gpuUs;r … [truncated]
+           return `stalled frame +${Math.round(ZZ.enteredMs)} (${ZZ.kind}): ${sZ}, call ${(0,JZ.c)(ZZ.coreEndMs-ZZ.enteredMs)} ms; the ${QZ.length} frames before, oldest first: ${GZ}; itself: ${dZ(aZ)}; ${function(ZZ){let fZ=0,QZ=0;for(const aZ of ZZ)fZ+=aZ.gpuTimed,QZ+=aZ.gpuUs;r … [truncated]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L241)

```diff
-       return Ui >= 10 ? `${Math.round(Ui)}` : Ui.toFixed(1).replace(/\.0$/, "")
+       return QZ >= 10 ? `${Math.round(QZ)}` : QZ.toFixed(1).replace(/\.0$/, "")
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L245` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L245) · [Before (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L245)

```diff
-       return `${(ii/ui/1024).toFixed(1)} KiB`
+       return `${(ZZ/fZ/1024).toFixed(1)} KiB`
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L262-L263` → after: `L262-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L262-L263) · [Before (L262-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L262-L263)

```diff
-         ei = [`${Math.round(Ui)}s: ${ii.drawn} drawn (${(ii.drawn/Ui).toFixed(1)}/s), ${ii.paced} paced, ${ii.frames-ii.drawn-ii.paced} skipped`, `gap max ${Math.round(ii.gapMaxMs)} ms, ${ii.longGaps} over 50 ms`, `render cpu ${ii.drawn?(ii.renderUs/ii.drawn/1e3).toFixed(2):"-"}  … [truncated]
-       null !== ui.gpu && ei.push(`gpu ${ui.gpu.timed?(ui.gpu.us/ui.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${ui.gpu.timed} timed`);
+         aZ = [`${Math.round(QZ)}s: ${ZZ.drawn} drawn (${(ZZ.drawn/QZ).toFixed(1)}/s), ${ZZ.paced} paced, ${ZZ.frames-ZZ.drawn-ZZ.paced} skipped`, `gap max ${Math.round(ZZ.gapMaxMs)} ms, ${ZZ.longGaps} over 50 ms`, `render cpu ${ZZ.drawn?(ZZ.renderUs/ZZ.drawn/1e3).toFixed(2):"-"}  … [truncated]
+       null !== fZ.gpu && aZ.push(`gpu ${fZ.gpu.timed?(fZ.gpu.us/fZ.gpu.timed/1e3).toFixed(2):"-"} ms mean of ${fZ.gpu.timed} timed`);
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L265` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L265) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L265)

```diff
-       ei.push(null === Ri ? "draws none yet" : `draws ${(0,Gi.c)(Ri)} (terrain ${Ri.terrainOpaque}+${Ri.terrainTransparent}, pack ${Ri.terrainPack}, meshes ${Ri.regular+Ri.thin+Ri.line+Ri.text} (${Ri.text} text, ${Ri.thin} thin, ${Ri.line} line), sky ${Ri.earthSky+Ri.skyMeshes},  … [truncated]
+       aZ.push(null === sZ ? "draws none yet" : `draws ${(0,rZ.c)(sZ)} (terrain ${sZ.terrainOpaque}+${sZ.terrainTransparent}, pack ${sZ.terrainPack}, meshes ${sZ.regular+sZ.thin+sZ.line+sZ.text} (${sZ.text} text, ${sZ.thin} thin, ${sZ.line} line), sky ${sZ.earthSky+sZ.skyMeshes},  … [truncated]
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L276` → after: `L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L276) · [Before (L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L276)

```diff
-           mi.push(`${Gi} ${yi(ii,Ui)}${void 0===Ii?"":` of ${Ki(ui,Ui)}`}`)
+           pZ.push(`${rZ} ${HZ(ZZ,QZ)}${void 0===NZ?"":` of ${PZ(fZ,QZ)}`}`)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L278)

```diff
-         return `gl calls ${yi(Ri,Ui)} a drawn frame (${mi.join(", ")}, other ${yi(Wi,Ui)})`
+         return `gl calls ${HZ(sZ,QZ)} a drawn frame (${pZ.join(", ")}, other ${HZ(GZ,QZ)})`
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L281-L282` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L281-L282) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L281-L282)

```diff
-       const mi = null === ui.gpuBytesBefore ? "" : ` (${ui.gpuBytes>=ui.gpuBytesBefore?"+":"-"}${Ni(Math.abs(ui.gpuBytes-ui.gpuBytesBefore))})`;
-       return ei.push(`gpu mem ${Ni(ui.gpuBytes)} MiB${mi}`), ei.push(`pending ${ui.pending}`, "terrain " + (ui.terrainDrawn ? "drawn" : "not drawn yet")), ui.eventsUnlogged > 0 && ei.push(`${ui.eventsUnlogged} events unlogged`), ei.join("; ")
+       const pZ = null === fZ.gpuBytesBefore ? "" : ` (${fZ.gpuBytes>=fZ.gpuBytesBefore?"+":"-"}${iZ(Math.abs(fZ.gpuBytes-fZ.gpuBytesBefore))})`;
+       return aZ.push(`gpu mem ${iZ(fZ.gpuBytes)} MiB${pZ}`), aZ.push(`pending ${fZ.pending}`, "terrain " + (fZ.terrainDrawn ? "drawn" : "not drawn yet")), fZ.eventsUnlogged > 0 && aZ.push(`${fZ.eventsUnlogged} events unlogged`), aZ.join("; ")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L289` → after: `L289`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L289) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L289)

```diff
-         return this.logged >= 20 || this.seen.has(ii) ? (this.unlogged++, null) : (this.seen.add(ii), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ii}` : ii)
+         return this.logged >= 20 || this.seen.has(ZZ) ? (this.unlogged++, null) : (this.seen.add(ZZ), this.logged++, 20 === this.logged ? `(the last event line: later ones are counted in the summaries) ${ZZ}` : ZZ)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L298` → after: `L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L298) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L298)

```diff
-       (0, Zi.m)("renderlite", ii)
+       (0, vZ.i)("renderlite", ZZ)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L302` → after: `L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L302) · [Before (L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L302)

```diff
-         this.frames = new fi, this.slowFrames = new gi, this.stalls = new Ei, this.decodeLines = 0, this.events = new xi, this.programLines = new di, this.compileSummary = new Yi("webgpu compiles"), this.hidden = new Qi.d, this.session = null, this.sampled = null, this.gpuTimed = … [truncated]
+         this.frames = new tZ, this.slowFrames = new WZ, this.stalls = new EZ, this.decodeLines = 0, this.events = new DZ, this.programLines = new oZ, this.compileSummary = new hZ("webgpu compiles"), this.hidden = new qZ.c, this.session = null, this.sampled = null, this.gpuTimed = … [truncated]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L306` → after: `L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L306) · [Before (L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L306)

```diff
-             return Ui < 20 && ii.width * ii.height * 4 < 1048576 ? null : `image decode ${null===ii.url?"bytes":null!==(ui=ii.url.split("?")[0].split("/").pop())&&void 0!==ui?ui:ii.url} ${ii.width}x${ii.height} (${Math.round(ii.bytes/1024)} KB PNG) +${Math.round(ii.startMs)}: cal … [truncated]
+             return QZ < 20 && ZZ.width * ZZ.height * 4 < 1048576 ? null : `image decode ${null===ZZ.url?"bytes":null!==(fZ=ZZ.url.split("?")[0].split("/").pop())&&void 0!==fZ?fZ:ZZ.url} ${ZZ.width}x${ZZ.height} (${Math.round(ZZ.bytes/1024)} KB PNG) +${Math.round(ZZ.startMs)}: cal … [truncated]
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L312` → after: `L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L312) · [Before (L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L312)

```diff
-         }, this.xS = () => {
+         }, this.oC = () => {
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L315` → after: `L315`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L315) · [Before (L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L315)

```diff
-             Ri = (0, Si.k)(),
+             sZ = (0, IZ.h)(),
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L325-L326` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L325-L326) · [Before (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L325-L326)

```diff
-           const Ii = Ui.headerWord(li._.GpuTimed),
-             Pi = Ui.headerWord(li._.GpuFrameUs),
+           const NZ = QZ.headerWord(yZ.fb.GpuTimed),
+             CZ = QZ.headerWord(yZ.fb.GpuFrameUs),
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L331` → after: `L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L331) · [Before (L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L331)

```diff
-             Zi = (0, Gi.d)(Ri.api),
+             vZ = (0, rZ.g)(sZ.api),
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L334` → after: `L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L334) · [Before (L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L334)

```diff
-           const Qi = null !== (ii = null === (ui = (0, vi.mb)((0, ei.y)())) || void 0 === ui ? void 0 : ui.Bx()) && void 0 !== ii ? ii : 0;
+           const qZ = null !== (ZZ = null === (fZ = (0, gZ.qb)((0, aZ.z)())) || void 0 === fZ ? void 0 : fZ.mY()) && void 0 !== ZZ ? ZZ : 0;
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L342-L343` → after: `L342-L343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L342-L343) · [Before (L342-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L342-L343)

```diff
-             pending: Ui.headerWord(li._.RenderPending),
-             terrainDrawn: 0 !== (Ui.headerWord(li._.LoadSteps) & li.mb.TerrainDrawn),
+             pending: QZ.headerWord(yZ.fb.RenderPending),
+             terrainDrawn: 0 !== (QZ.headerWord(yZ.fb.LoadSteps) & yZ.rb.TerrainDrawn),
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L347-L348` → after: `L347-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L347-L348) · [Before (L347-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L347-L348)

```diff
-           void 0 !== (null === zi || void 0 === zi ? void 0 : zi.meshMaterials) && (ai(`mesh materials ${zi.meshMaterials}`), delete zi.meshMaterials), this.gpuBytes = Qi, this.windowStart = Wi
-         }, this.webGpu = "webgpu" === (null === ii || void 0 === ii ? void 0 : ii.backend), ai(`${(0,si.b)(ii)}; client ${Ri.r.client} (${Ri.r.reason})`), setInterval(this.xS, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, Di.s)(this.decoded)
+           void 0 !== (null === zZ || void 0 === zZ ? void 0 : zZ.meshMaterials) && (YZ(`mesh materials ${zZ.meshMaterials}`), delete zZ.meshMaterials), this.gpuBytes = qZ, this.windowStart = GZ
+         }, this.webGpu = "webgpu" === (null === ZZ || void 0 === ZZ ? void 0 : ZZ.backend), YZ(`${(0,nZ.c)(ZZ)}; client ${sZ.q.client} (${sZ.q.reason})`), setInterval(this.oC, 5e3), document.addEventListener("visibilitychange", this.visibilityChanged), (0, KZ.r)(this.decoded)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L355-L356` → after: `L355-L356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L355-L356) · [Before (L355-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L355-L356)

```diff
-         const Wi = ii.headerWord(li._.RenderUs);
-         this.frames.frame(Ui.coreStartMs, ui, "drawn" === ui ? Wi : 0);
+         const GZ = ZZ.headerWord(yZ.fb.RenderUs);
+         this.frames.frame(QZ.coreStartMs, fZ, "drawn" === fZ ? GZ : 0);
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L365` → after: `L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L365) · [Before (L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L365)

```diff
-             tickUs: ii.headerWord(li._.TickUs),
+             tickUs: ZZ.headerWord(yZ.fb.TickUs),
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L367` → after: `L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L367) · [Before (L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L367)

```diff
-             ticks: ii.headerWord(li._.TicksRun),
+             ticks: ZZ.headerWord(yZ.fb.TicksRun),
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L369-L375` → after: `L369-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L369-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L369-L375) · [Before (L369-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L369-L375)

```diff
-             netUs: ii.headerWord(li._.NetDrainUs),
-             netKept: ii.headerWord(li._.NetInKept),
-             netStreak: ii.headerWord(li._.NetKeptStreak),
-             sendsUs: ii.headerWord(li._.RenderSendsUs),
-             prepUs: ii.headerWord(li._.RenderPrepUs),
-             drawUs: ii.headerWord(li._.RenderDrawUs),
-             emitUs: ii.headerWord(li._.RenderEmitUs),
+             netUs: ZZ.headerWord(yZ.fb.NetDrainUs),
+             netKept: ZZ.headerWord(yZ.fb.NetInKept),
+             netStreak: ZZ.headerWord(yZ.fb.NetKeptStreak),
+             sendsUs: ZZ.headerWord(yZ.fb.RenderSendsUs),
+             prepUs: ZZ.headerWord(yZ.fb.RenderPrepUs),
+             drawUs: ZZ.headerWord(yZ.fb.RenderDrawUs),
+             emitUs: ZZ.headerWord(yZ.fb.RenderEmitUs),
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L380` → after: `L380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L380) · [Before (L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L380)

```diff
-         const vi = (0, Si.k)(),
+         const gZ = (0, IZ.h)(),
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L385-L387` → after: `L385-L387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L385-L387) · [Before (L385-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L385-L387)

```diff
-             census: !0 === (null === vi || void 0 === vi ? void 0 : vi.isCoreRunning) ? (0, Gi.d)(vi.api) : null,
-             gpuTimed: ii.headerWord(li._.GpuTimed),
-             gpuUs: ii.headerWord(li._.GpuFrameUs)
+             census: !0 === (null === gZ || void 0 === gZ ? void 0 : gZ.isCoreRunning) ? (0, rZ.g)(gZ.api) : null,
+             gpuTimed: ZZ.headerWord(yZ.fb.GpuTimed),
+             gpuUs: ZZ.headerWord(yZ.fb.GpuFrameUs)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L398` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L398) · [Before (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L398)

```diff
-           if (ei >= li.z.RenderDeviceLost && ei <= li.z.RenderSerialLinks) this.event(`render error ${(0,Ii.Fe)(ei)}${null!==(ui=null===(Ui=(0,Pi.g)(ei,Ri))||void 0===Ui?void 0:Ui.words)&&void 0!==ui?ui:""} (detail ${Ri})`)
+           if (aZ >= yZ.H.RenderDeviceLost && aZ <= yZ.H.RenderSerialLinks) this.event(`render error ${(0,NZ.te)(aZ)}${null!==(fZ=null===(QZ=(0,CZ.i)(aZ,sZ))||void 0===QZ?void 0:QZ.words)&&void 0!==fZ?fZ:""} (detail ${sZ})`)
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L402` → after: `L402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L402) · [Before (L402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L402)

```diff
-         this.censusAtStart = null, this.event(`render reload: ${ii?"webgpu":"gl"} ${Ui}, losses ${ui}${void 0===ei?"":`: ${ei}`}`)
+         this.censusAtStart = null, this.event(`render reload: ${ZZ?"webgpu":"gl"} ${QZ}, losses ${fZ}${void 0===aZ?"":`: ${aZ}`}`)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L406-L407` → after: `L406-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L406-L407) · [Before (L406-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L406-L407)

```diff
-           Ri = 3 === (null === ei || void 0 === ei ? void 0 : ei.length) ? `vertex arrays ${ei[0]}, keyed draws peak ${ei[1]} (sweep floor ${ei[2]})` : "vertex arrays unnoted";
-         this.censusAtStart = null, this.event(`gl context lost ${ii?"in game":"at home"}: ${Ri}, render distance ${null!==Ui&&void 0!==Ui?Ui:"none"}`)
+           sZ = 3 === (null === aZ || void 0 === aZ ? void 0 : aZ.length) ? `vertex arrays ${aZ[0]}, keyed draws peak ${aZ[1]} (sweep floor ${aZ[2]})` : "vertex arrays unnoted";
+         this.censusAtStart = null, this.event(`gl context lost ${ZZ?"in game":"at home"}: ${sZ}, render distance ${null!==QZ&&void 0!==QZ?QZ:"none"}`)
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/renderLite.js` (Changed code · before: `L417` → after: `L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7R417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b...build/preprod.bloxd.io/vulf6.a745cd61#diff-a189a681abfc735390cf0c27aa2f4c520bccd6840bcbada9a442edc9bc54d7c7) · [After (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/vulf6.a745cd61/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L417) · [Before (L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/458a69a1c35d9507d12e99aa4c7d77c5b6a8836b/bundles/preprod.bloxd.io/chunks/js/renderLite.js#L417)

```diff
-           return `first view playable at ${ui} ms, ${null===Ui?"player never bound":`${Math.round(Ui)} ms since the player was bound`}, ${null!==Ri?`by the ${Ri.backstop} backstop, ${Ri.cause}`:ei?"drawn whole":"no renderer"}`
+           return `first view playable at ${fZ} ms, ${null===QZ?"player never bound":`${Math.round(QZ)} ms since the player was bound`}, ${null!==sZ?`by the ${sZ.backstop} backstop, ${sZ.cause}`:aZ?"drawn whole":"no renderer"}`
```
