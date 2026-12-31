# Changed — Bundle Modifications Report (Part 007 / 100)

- **Updated at**: `2027-01-01T01:01 JST`
- **Part**: `7 / 100` (**401** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 006](part-006.md) · [Part 008 →](part-008.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/120.js` (1snwdh.321deb68 → emduab.0f45d2ca · continued)

- **File**: `bundles/bloxd.io/chunks/js/120.js` (1902 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72)

#### 331. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4544-L4545` → after: `L4723-L4724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4723-L4724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L4723-L4724) · [Before (L4544-L4545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4544-L4545)

```diff
-           return TD.length > Ic.j || nD.length > Ic.e ? aD(ED("studioEventFlow:importTooLarge", {
-             maxNodes: Ic.j,
+           return dU.length > GE.i || sU.length > GE.e ? aU(pU("studioEventFlow:importTooLarge", {
+             maxNodes: GE.i,
```

#### 332. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4599-L4610` → after: `L4778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L4778) · [Before (L4599-L4610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4599-L4610)

```diff
-               return cD && mD ? function(DD, ED) {
-                 if (DD.game_category_id !== ED.game_category_id) return "none";
-                 const aD = Pm(DD),
-                   cD = Pm(ED);
-                 if (!aD || !cD || aD.start !== cD.start || aD.last === cD.last) return "none";
-                 const mD = /^\d+$/;
-                 if (!mD.test(aD.last) || !mD.test(cD.last)) return "similar";
-                 const kD = Number(aD.last),
-                   TD = Number(cD.last);
-                 if (TD === kD + 1) return "next";
-                 return TD > kD ? "similar" : "none"
-               }(cD, mD) : "none"
+               return EU && cU ? nX(EU, cU) : "none"
```

#### 333. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4663` → after: `L4843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L4843) · [Before (L4663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4663)

```diff
-           const ED = ("" === DD.event_value ? DD.event_type : `${DD.event_type}_${DD.event_value}`).toLowerCase().replace(/[\s-]+/g, "_"),
+           const pU = ("" === UU.event_value ? UU.event_type : `${UU.event_type}_${UU.event_value}`).toLowerCase().replace(/[\s-]+/g, "_"),
```

#### 334. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4686` → after: `L4866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L4866) · [Before (L4686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4686)

```diff
-           return Math.max(0, null !== (cD = null === (mD = DD[ED]) || void 0 === mD ? void 0 : mD[aD]) && void 0 !== cD ? cD : 0)
+           return Math.max(0, null !== (EU = null === (cU = UU[pU]) || void 0 === cU ? void 0 : cU[aU]) && void 0 !== EU ? EU : 0)
```

#### 335. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4703-L4710` → after: `L4894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L4894) · [Before (L4703-L4710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4703-L4710)

```diff
-           const cD = DD.map(((ED, aD) => function(DD, ED) {
-               const aD = new Set,
-                 cD = [ED];
-               for (; cD.length > 0;) DD[cD.pop()].forEach((DD => {
-                 aD.has(DD) || (aD.add(DD), cD.push(DD))
-               }));
-               return aD
-             }(DD, aD))),
+           const EU = UU.map(((pU, aU) => CX(UU, aU))),
```

#### 336. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4747` → after: `L4931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L4931) · [Before (L4747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4747)

```diff
-             TD = (0, Ic.n)(kD, mD.map((DD => ({
+             dU = (0, GE.m)(XU, cU.map((UU => ({
```

#### 337. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4760` → after: `L4944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L4944) · [Before (L4760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4760)

```diff
-             resultKeys: kD.map((DD => `${vD}|${TD.get(DD)}`))
+             resultKeys: XU.map((UU => `${HU}|${dU.get(UU)}`))
```

#### 338. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4784` → after: `L4975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R4975) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L4975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L4975) · [Before (L4784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4784)

```diff
-           return Array.from(ED.keys()).every((DD => aD.has(DD))) ? ED : new Map(Array.from(ED).filter((DD => {
+           return Array.from(pU.keys()).every((UU => aU.has(UU))) ? pU : new Map(Array.from(pU).filter((UU => {
```

#### 339. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4810` → after: `L5001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5001) · [Before (L4810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4810)

```diff
-             return ED.size > 1 ? `${DD.game_category_id} / ${aD}` : aD
+             return pU.size > 1 ? `${UU.game_category_id} / ${aU}` : aU
```

#### 340. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4824` → after: `L5015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5015) · [Before (L4824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4824)

```diff
-               edgeCounts: null !== (ED = null === (cD = aD(DD.to)) || void 0 === cD ? void 0 : cD.incomingEdges.get((0, Ic.k)(DD.from))) && void 0 !== ED ? ED : null
+               edgeCounts: null !== (pU = null === (EU = aU(UU.to)) || void 0 === EU ? void 0 : EU.incomingEdges.get((0, GE.k)(UU.from))) && void 0 !== pU ? pU : null
```

#### 341. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4831` → after: `L5021-L5035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5021-L5035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5021-L5035) · [Before (L4831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4831)

```diff
-           return "" === DD ? ED("general:default") : DD === Dc ? ED("studioBloxdCategory:label") : DD
+           const aU = RX(UU);
+           return [
+             ["starteventid", "endeventid", "time", "fraction_completed"], ...FX(UU, pU).map((UU => {
+               var pU, EU, cU;
+               let {
+                 edge: XU,
+                 fromCounts: dU,
+                 edgeCounts: HU
+               } = UU;
+               const sU = null !== (pU = null === HU || void 0 === HU ? void 0 : HU.playerCount) && void 0 !== pU ? pU : null,
+                 hU = null !== (EU = null === dU || void 0 === dU ? void 0 : dU.playerCount) && void 0 !== EU ? EU : null,
+                 DU = null === sU || null === hU || hU <= 0 ? null : Math.min(1, sU / hU);
+               return [aU(XU.from), aU(XU.to), null !== (cU = null === HU || void 0 === HU ? void 0 : HU.medianDeltaMs) && void 0 !== cU ? cU : null, DU]
+             }))
+           ]
```

#### 342. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4839-L4845` → after: `L5038-L5143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5038-L5143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5038-L5143) · [Before (L4839-L4845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4839-L4845)

```diff
-         function Lm(DD, ED) {
-           const aD = (DD, ED) => null !== ED && Object.hasOwn(DD, ED) ? ED : Object.keys(DD).sort()[0];
-           if (null === DD) return null;
-           const cD = aD(DD, ED.gameCategory);
-           if (void 0 === cD) return null;
-           const mD = aD(DD[cD], ED.eventType);
-           if (void 0 === mD) return null;
+         function IX(UU, pU, aU) {
+           const EU = UU => {
+             var aU;
+             return null !== (aU = pU.get((0, GE.k)(UU))) && void 0 !== aU ? aU : null
+           };
+           return {
+             nodes: UU.nodes.map((pU => {
+               const cU = EU(pU),
+                 XU = UU.edges.some((UU => yE(UU.to, pU)));
+               return {
+                 ...pU,
+                 valueText: aU.nodeValue(cU),
+                 tooltip: aU.nodeTooltip(cU, XU),
+                 isPending: null === cU || cU.isStale
+               }
+             })),
+ ... (90 more added lines; see GitHub link above)
```

#### 343. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4864` → after: `L5162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5162) · [Before (L4864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4864)

```diff
-           return void 0 !== kD ? kD : aD && null !== ED ? {
+           return void 0 !== XU ? XU : aU && null !== pU ? {
```

#### 344. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4867` → after: `L5165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5165) · [Before (L4867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4867)

```diff
-           } : null !== (mD = DD[0]) && void 0 !== mD ? mD : null
+           } : null !== (cU = UU[0]) && void 0 !== cU ? cU : null
```

#### 345. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4879` → after: `L5177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5177) · [Before (L4879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4879)

```diff
-             iK: ID,
+             uF: DU,
```

#### 346. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4886` → after: `L5184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5184) · [Before (L4886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4886)

```diff
-           } = (0, FD.H)(), jD = CD("general:default"), VD = (0, cD.useCallback)((DD => "" === DD ? jD : DD), [jD]), eD = (0, cD.useCallback)((DD => Xm(DD, CD)), [CD]);
+           } = (0, KU.J)(), VU = MU("general:default"), bU = (0, EU.useCallback)((UU => "" === UU ? VU : UU), [VU]), CU = (0, EU.useCallback)((UU => zX(UU, MU)), [MU]);
```

#### 347. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4899` → after: `L5197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5197) · [Before (L4899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4899)

```diff
-             PD = null === AD ? null : null !== (ED = null === mD || void 0 === mD ? void 0 : mD[AD.value]) && void 0 !== ED ? ED : null,
+             lU = null === qU ? null : null !== (pU = null === cU || void 0 === cU ? void 0 : cU[qU.value]) && void 0 !== pU ? pU : null,
```

#### 348. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4902` → after: `L5200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5200) · [Before (L4902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4902)

```diff
-             tD = null === GD ? null : null !== (aD = null === PD || void 0 === PD ? void 0 : PD[GD.value]) && void 0 !== aD ? aD : null,
+             PU = null === FU ? null : null !== (aU = null === lU || void 0 === lU ? void 0 : lU[FU.value]) && void 0 !== aU ? aU : null,
```

#### 349. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4918` → after: `L5216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5216) · [Before (L4918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4918)

```diff
-           const JD = DD => (0, QD.jsx)(zD.d, {
+           const YU = UU => (0, xU.jsx)(QU.g, {
```

#### 350. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4931` → after: `L5229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5229) · [Before (L4931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4931)

```diff
-             children: [JD((0, QD.jsx)(dD.c, {
+             children: [YU((0, xU.jsx)(Up.d, {
```

#### 351. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4945` → after: `L5243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5243) · [Before (L4945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4945)

```diff
-             })), BD(ND, bD.eventType, wD) && JD((0, QD.jsx)(dD.c, {
+             })), uU(RU, rU.eventType, fU) && YU((0, xU.jsx)(Up.d, {
```

#### 352. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4956` → after: `L5254`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5254) · [Before (L4956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4956)

```diff
-             })), BD(KD, bD.eventValue, vD) && (0, QD.jsx)(dD.c, {
+             })), uU(IU, rU.eventValue, HU) && (0, xU.jsx)(Up.d, {
```

#### 353. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4965` → after: `L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5263) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5263) · [Before (L4965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4965)

```diff
-             }), void 0 !== ID && (0, QD.jsx)(WD.Y, {
+             }), void 0 !== DU && (0, xU.jsx)(TU.V, {
```

#### 354. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L4971` → after: `L5269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5269) · [Before (L4971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L4971)

```diff
-             }), void 0 !== yD && (0, QD.jsx)(WD.Y, {
+             }), void 0 !== AU && (0, xU.jsx)(TU.V, {
```

#### 355. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5007` → after: `L5305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5305) · [Before (L5007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5007)

```diff
-             children: [(0, QD.jsx)(wD.e, {
+             children: [(0, xU.jsx)(fU.d, {
```

#### 356. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5029` → after: `L5327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5327) · [Before (L5029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5029)

```diff
-           } = (0, FD.H)(), {
+           } = (0, KU.J)(), {
```

#### 357. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5031-L5088` → after: `L5329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5329) · [Before (L5031-L5088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5031-L5088)

```diff
-           } = (0, jD.d)(), eD = function(DD) {
-             let {
-               gameAnalyticsId: ED,
-               shape: aD,
-               includesPlayersFromBeforeTracking: mD,
-               enabled: kD
-             } = DD;
-             const {
-               userContext: TD
-             } = (0, jD.d)(), vD = (0, cD.useMemo)((() => Hm(ED, aD, mD)), [ED, aD, mD]), [nD, sD] = (0, cD.useState)(new Map), [ID, uD] = (0, cD.useState)(null), [yD, SD] = (0, cD.useState)(!1), CD = (0, cD.useRef)(vD), FD = (0, cD.useRef)(null);
-             (0, cD.useEffect)((() => {
-               if (CD.current = vD, sD((DD => rm(vD, DD))), !kD || yD || ID === vD) return;
-               const DD = function(DD, ED) {
-                 const aD = [];
-                 return DD.resultKeys.forEach(((DD, cD) => {
-                   ED.has(DD) || aD.push(cD)
- ... (42 more removed lines; see GitHub link above)
+           } = (0, VU.d)(), CU = xX({
```

#### 358. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5121` → after: `L5362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5362) · [Before (L5121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5121)

```diff
-               iK: DD => {
+               uF: UU => {
```

#### 359. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5131` → after: `L5372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5372) · [Before (L5131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5131)

```diff
-             rD = nD.nodes.length >= Ic.j,
+             zU = sU.nodes.length >= GE.i,
```

#### 360. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5137` → after: `L5378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5378) · [Before (L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5137)

```diff
-                     maxNodes: Ic.j
+                     maxNodes: GE.i
```

#### 361. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5142` → after: `L5383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5383) · [Before (L5142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5142)

```diff
-                 }), (0, QD.jsx)(WD.Y, {
+                 }), (0, xU.jsx)(TU.V, {
```

#### 362. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5150` → after: `L5391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5391) · [Before (L5150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5150)

```diff
-                     }), iD.c.getGameEventPairCounts(VD, {
+                     }), eU.d.getGameEventPairCounts(bU, {
```

#### 363. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5172-L5177` → after: `L5413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5413) · [Before (L5172-L5177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5172-L5177)

```diff
-                       const kD = function(DD, ED) {
-                         return {
-                           ...DD,
-                           edges: ED.slice(0, Ic.e)
-                         }
-                       }(DD, mD.map((DD => {
+                       const XU = EX(UU, cU.map((UU => {
```

#### 364. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5198` → after: `L5434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5434) · [Before (L5198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5198)

```diff
-                 }), (0, QD.jsx)(WD.Y, {
+                 }), (0, xU.jsx)(TU.V, {
```

#### 365. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5219` → after: `L5455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5455) · [Before (L5219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5219)

```diff
-                 }), (0, QD.jsx)(WD.Y, {
+                 }), (0, xU.jsx)(TU.V, {
```

#### 366. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5240-L5242` → after: `L5476-L5483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5476-L5483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5476-L5483) · [Before (L5240-L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5240-L5242)

```diff
-               const DD = DD => ({
-                 players: Math.round(DD).toLocaleString()
-               });
+               const UU = (UU, pU) => `${pU>=iX?"~":""}${(0,hU.H)(UU)}`,
+                 pU = UU => ({
+                   players: Math.round(UU).toLocaleString()
+                 }),
+                 aU = (UU, aU) => {
+                   const EU = MU(aU >= iX ? "studioEventFlow:nodePlayersApproximate" : "studioEventFlow:nodePlayers", pU(UU));
+                   return aU < jX ? EU : `${EU} ${MU("studioEventFlow:uncertain",{error:eX(aU)})}`
+                 };
```

#### 367. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5247-L5248` → after: `L5488-L5489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5488-L5489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5488-L5489) · [Before (L5247-L5248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5247-L5248)

```diff
-                   const ED = ((DD, ED) => `${ED>=lm?"~":""}${(0,sD.I)(DD)}`)(DD.playerCount, DD.relativeError);
-                   return null === DD.medianFirstPlaytimeMs ? ED : `${ED} \xb7 ${(0,kE.w)(DD.medianFirstPlaytimeMs)}`
+                   const aU = UU(pU.playerCount, pU.relativeError);
+                   return null === pU.medianFirstPlaytimeMs ? aU : `${aU} \xb7 ${(0,dp.B)(pU.medianFirstPlaytimeMs)}`
```

#### 368. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5253` → after: `L5494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5494) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5253)

```diff
-                       time: (0, kE.w)(ED.medianFirstPlaytimeMs)
+                       time: (0, dp.B)(UU.medianFirstPlaytimeMs)
```

#### 369. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5255-L5259` → after: `L5496-L5497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5496-L5497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5496-L5497) · [Before (L5255-L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5255-L5259)

```diff
-                     mD = aD ? CD("studioEventFlow:nodePlayersAfter", DD(ED.playerCount)) : ((ED, aD) => {
-                       const cD = CD(aD >= lm ? "studioEventFlow:nodePlayersApproximate" : "studioEventFlow:nodePlayers", DD(ED));
-                       return aD < hm ? cD : `${cD} ${CD("studioEventFlow:uncertain",{error:Ym(aD)})}`
-                     })(ED.playerCount, ED.relativeError);
-                   return null === cD ? mD : `${mD} ${cD}`
+                     XU = EU ? MU("studioEventFlow:nodePlayersAfter", pU(UU.playerCount)) : aU(UU.playerCount, UU.relativeError);
+                   return null === cU ? XU : `${XU} ${cU}`
```

#### 370. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5261` → after: `L5499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5499) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5499) · [Before (L5261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5261)

```diff
-                 edgeLabel: DD => null === DD ? "\u2026" : null === DD.medianDeltaMs ? "\u2013" : (0, kE.w)(DD.medianDeltaMs),
+                 edgeLabel: UU => null === UU ? "\u2026" : null === UU.medianDeltaMs ? "\u2013" : (0, dp.B)(UU.medianDeltaMs),
```

#### 371. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5265` → after: `L5503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5503) · [Before (L5265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5265)

```diff
-                   return null !== aD && !aD.isStale && null !== aD.playerCount && aD.playerCount > 0 && (cD = `${cD} ${CD("studioEventFlow:edgeShare",{share:Ym(ED.playerCount/aD.playerCount)})}`), null === ED.medianDeltaMs ? cD : `${cD} ${CD("studioEventFlow:edgeTime",{time:(0,kE … [truncated]
+                   return null !== aU && !aU.isStale && null !== aU.playerCount && aU.playerCount > 0 && (EU = `${EU} ${MU("studioEventFlow:edgeShare",{share:eX(UU.playerCount/aU.playerCount)})}`), null === UU.medianDeltaMs ? EU : `${EU} ${MU("studioEventFlow:edgeTime",{time:(0,dp … [truncated]
```

#### 372. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5270-L5300` → after: `L5508-L5509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5508) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5508-L5509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5508-L5509) · [Before (L5270-L5300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5270-L5300)

```diff
-               const DD = function(DD, ED, aD) {
-                 const cD = DD => {
-                   var aD;
-                   return null !== (aD = ED.get((0, Ic.k)(DD))) && void 0 !== aD ? aD : null
-                 };
-                 return {
-                   nodes: DD.nodes.map((ED => {
-                     const mD = cD(ED),
-                       kD = DD.edges.some((DD => ec(DD.to, ED)));
-                     return {
-                       ...ED,
-                       valueText: aD.nodeValue(mD),
-                       tooltip: aD.nodeTooltip(mD, kD),
-                       isPending: null === mD || mD.isStale
-                     }
-                   })),
- ... (15 more removed lines; see GitHub link above)
+               const UU = IX(sU, CU.shown, YU);
+               return null === nU ? UU : {
```

#### 373. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5317` → after: `L5526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5526) · [Before (L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5317)

```diff
-                   children: [(0, QD.jsx)(yc.d, {
+                   children: [(0, xU.jsx)(iE.b, {
```

#### 374. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5337` → after: `L5546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5546) · [Before (L5337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5337)

```diff
-                 }), (0, QD.jsx)(WD.Y, {
+                 }), (0, xU.jsx)(TU.V, {
```

#### 375. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5350` → after: `L5559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5559) · [Before (L5350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5350)

```diff
-               }), `${ED} event flow.json`)
+               }), `${pU} event flow.json`)
```

#### 376. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5354-L5370` → after: `L5563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5563) · [Before (L5354-L5370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5354-L5370)

```diff
-               getTable: () => function(DD, ED) {
-                 const aD = Bm(DD);
-                 return [
-                   ["starteventid", "endeventid", "time", "fraction_completed"], ...Jm(DD, ED).map((DD => {
-                     var ED, cD, mD;
-                     let {
-                       edge: kD,
-                       fromCounts: TD,
-                       edgeCounts: vD
-                     } = DD;
-                     const nD = null !== (ED = null === vD || void 0 === vD ? void 0 : vD.playerCount) && void 0 !== ED ? ED : null,
-                       sD = null !== (cD = null === TD || void 0 === TD ? void 0 : TD.playerCount) && void 0 !== cD ? cD : null,
-                       ID = null === nD || null === sD || sD <= 0 ? null : Math.min(1, nD / sD);
-                     return [aD(kD.from), aD(kD.to), null !== (mD = null === vD || void 0 === vD ? void 0 : vD.medianDeltaMs) && void 0 !== mD ? mD : null, ID]
-                   }))
-                 ]
- ... (1 more removed lines; see GitHub link above)
+               getTable: () => PX(sU, CU.shown),
```

#### 377. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5378-L5386` → after: `L5571`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5571) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5571) · [Before (L5378-L5386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5378-L5386)

```diff
-               ID((aD => function(DD, ED, aD) {
-                 return DD.edges.length >= Ic.e ? DD : {
-                   ...DD,
-                   edges: [...DD.edges, {
-                     from: ED,
-                     to: aD
-                   }]
-                 }
-               }(aD, DD, ED)))
+               DU((aU => cX(aU, UU, pU)))
```

#### 378. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5389-L5394` → after: `L5574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5574) · [Before (L5389-L5394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5389-L5394)

```diff
-               ID((aD => function(DD, ED, aD) {
-                 return {
-                   ...DD,
-                   edges: DD.edges.filter((DD => !ec(DD.from, ED) || !ec(DD.to, aD)))
-                 }
-               }(aD, DD, ED)))
+               DU((aU => XX(aU, UU, pU)))
```

#### 379. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5397-L5402` → after: `L5577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5577) · [Before (L5397-L5402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5397-L5402)

```diff
-               ID((ED => function(DD, ED) {
-                 return {
-                   nodes: DD.nodes.filter((DD => !ec(DD, ED))),
-                   edges: DD.edges.filter((DD => !ec(DD.from, ED) && !ec(DD.to, ED)))
-                 }
-               }(ED, DD)))
+               DU((pU => dX(pU, UU)))
```

#### 380. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5431` → after: `L5622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5622) · [Before (L5431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5431)

```diff
-             if (Math.abs(ED) >= aD) return `${Number((ED/cD).toPrecision(3)).toLocaleString("en-GB")}${mD}`;
+             if (Math.abs(pU) >= aU) return `${Number((pU/EU).toPrecision(3)).toLocaleString("en-GB")}${cU}`;
```

#### 381. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5438` → after: `L5629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5629) · [Before (L5438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5438)

```diff
-           return ED >= 60 ? `${DD} min-${ED/60} h` : `${DD}-${ED} min`
+           return pU >= 60 ? `${UU} min-${pU/60} h` : `${UU}-${pU} min`
```

#### 382. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5447` → after: `L5638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5638) · [Before (L5447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5447)

```diff
-           return `${DD} / ${""===ED?aD:ED}`
+           return `${UU} / ${""===pU?aU:pU}`
```

#### 383. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5457` → after: `L5648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5648) · [Before (L5457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5457)

```diff
-           if (void 0 !== ED) return (0, kE.M)(ED, Ek);
+           if (void 0 !== pU) return (0, dp.K)(pU, OX);
```

#### 384. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5463` → after: `L5654`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5654) · [Before (L5463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5463)

```diff
-           return (0, kE.O)(cD, Ek, !0) + (aD ? vk : 0)
+           return (0, dp.L)(EU, OX, !0) + (aU ? dd : 0)
```

#### 385. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5500` → after: `L5691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5691) · [Before (L5500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5500)

```diff
-           return (0, QD.jsxs)(eE.c, {
+           return (0, xU.jsxs)(Tp.e, {
```

#### 386. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5517` → after: `L5708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5708) · [Before (L5517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5517)

```diff
-           } = (0, FD.H)();
+           } = (0, KU.J)(), aU = pU => pU === UU.length - 1;
```

#### 387. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5520` → after: `L5711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5711) · [Before (L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5520)

```diff
-             long: DD.map(((aD, cD) => (ED => ED === DD.length - 1)(cD) ? ED("Today, so far") : jE(aD, !0)))
+             long: UU.map(((UU, EU) => aU(EU) ? pU("Today, so far") : Cp(UU, !0)))
```

#### 388. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5523` → after: `L5714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5714) · [Before (L5523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5523)

```diff
-         var yk = aD(10017);
+         var vd = aU(10120);
```

#### 389. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5549` → after: `L5757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5757) · [Before (L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5549)

```diff
-           } = (0, FD.H)();
+           } = (0, KU.J)();
```

#### 390. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5564` → after: `L5772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5772) · [Before (L5564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5564)

```diff
-           return [null !== (ED = null === DD || void 0 === DD ? void 0 : DD.median) && void 0 !== ED ? ED : null, null !== (aD = null === DD || void 0 === DD ? void 0 : DD.p25) && void 0 !== aD ? aD : null, null !== (cD = null === DD || void 0 === DD ? void 0 : DD.p75) && void 0  … [truncated]
+           return [null !== (pU = null === UU || void 0 === UU ? void 0 : UU.median) && void 0 !== pU ? pU : null, null !== (aU = null === UU || void 0 === UU ? void 0 : UU.p25) && void 0 !== aU ? aU : null, null !== (EU = null === UU || void 0 === UU ? void 0 : UU.p75) && void 0  … [truncated]
```

#### 391. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5569-L5584` → after: `L5777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5777) · [Before (L5569-L5584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5569-L5584)

```diff
-           return function(DD, ED) {
-             var aD, cD;
-             const mD = Math.min(...ED),
-               kD = Math.max(...ED);
-             if (mD < 0 || Math.max(...DD) < 30 * Math.max(1, Math.min(...DD))) return Ck;
-             const TD = DD => Math.log10(1 + DD),
-               vD = null !== (aD = [...Fk].reverse().find((DD => DD <= mD))) && void 0 !== aD ? aD : 0,
-               nD = null !== (cD = Fk.find((DD => DD >= kD))) && void 0 !== cD ? cD : kD;
-             return {
-               toPlot: TD,
-               fromPlot: DD => Number((10 ** DD - 1).toPrecision(6)),
-               tickValues: Fk.filter((DD => DD >= vD && DD <= nD)),
-               domain: [TD(vD), TD(nD)],
-               isLog: !0
-             }
-           }(ED.map((DD => DD.median)), ED.flatMap((DD => [DD.p25, DD.p75])))
+           return Kd(pU.map((UU => UU.median)), pU.flatMap((UU => [UU.p25, UU.p75])))
```

#### 392. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5596` → after: `L5789`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5789) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5789) · [Before (L5596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5596)

```diff
-           } = (0, FD.H)(), TD = [{
+           } = (0, KU.J)(), dU = [{
```

#### 393. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5626` → after: `L5819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5819) · [Before (L5626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5626)

```diff
-           } = (0, FD.H)(), vD = aD.length - 1, nD = aD.map(((DD, ED) => {
+           } = (0, KU.J)(), HU = aU.length - 1, sU = aU.map(((UU, pU) => {
```

#### 394. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5639` → after: `L5832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5832) · [Before (L5639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5639)

```diff
-               partialWhisker: sD ? nD : null,
+               partialWhisker: hU ? sU : null,
```

#### 395. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5646` → after: `L5839`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5839) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5839)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5839) · [Before (L5646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5646)

```diff
-             children: (0, QD.jsxs)(lD.d, {
+             children: (0, xU.jsxs)(JU.b, {
```

#### 396. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5649` → after: `L5842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5842) · [Before (L5649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5649)

```diff
-               children: [(0, QD.jsx)(hD.b, {
+               children: [(0, xU.jsx)(yU.d, {
```

#### 397. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5654` → after: `L5847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5847) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5847) · [Before (L5654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5654)

```diff
-               }), (0, QD.jsx)(YD.b, {
+               }), (0, xU.jsx)(kU.c, {
```

#### 398. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5657` → after: `L5850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5850) · [Before (L5657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5657)

```diff
-                 My: {
+                 rA: {
```

#### 399. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5662` → after: `L5855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5855) · [Before (L5662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5662)

```diff
-               }), (0, QD.jsx)(UD.e, {
+               }), (0, xU.jsx)(oU.b, {
```

#### 400. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5664` → after: `L5857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5857) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5857) · [Before (L5664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5664)

```diff
-                 My: {
+                 rA: {
```

#### 401. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5671` → after: `L5864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5864) · [Before (L5671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5671)

```diff
-               }), (0, QD.jsx)(pD.e, {
+               }), (0, xU.jsx)(gU.c, {
```

#### 402. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5693` → after: `L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5886) · [Before (L5693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5693)

```diff
-               }), (0, QD.jsx)(gD.e, {
+               }), (0, xU.jsx)(mU.c, {
```

#### 403. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5701` → after: `L5894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5894) · [Before (L5701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5701)

```diff
-               }), (0, QD.jsx)(gD.e, {
+               }), (0, xU.jsx)(mU.c, {
```

#### 404. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5734` → after: `L5927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5927) · [Before (L5734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5734)

```diff
-                 children: (0, QD.jsx)(yk.c, {
+                 children: (0, xU.jsx)(vd.e, {
```

#### 405. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5757` → after: `L5950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5950) · [Before (L5757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5757)

```diff
-                 children: (0, QD.jsx)(yk.c, {
+                 children: (0, xU.jsx)(vd.e, {
```

#### 406. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5783` → after: `L5976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5976) · [Before (L5783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5783)

```diff
-           } = (0, FD.H)(), [nD, sD] = (0, cD.useState)("minute"), ID = Wk(mD), {
+           } = (0, KU.J)(), [sU, hU] = (0, EU.useState)("minute"), DU = Td(cU), {
```

#### 407. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5796-L5802` → after: `L5989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R5989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L5989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L5989) · [Before (L5796-L5802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5796-L5802)

```diff
-           }), bD = function(DD) {
-             const ED = DD.flatMap(((DD, ED) => null !== DD && DD.playerCount >= gm ? [ED] : []));
-             return ED.length < 2 ? null : {
-               first: ED[0],
-               last: ED[ED.length - 1]
-             }
-           }(yD);
+           }), rU = gX(AU);
```

#### 408. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5825` → after: `L6012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6012) · [Before (L5825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5825)

```diff
-               children: [(0, QD.jsx)(WD.Y, {
+               children: [(0, xU.jsx)(TU.V, {
```

#### 409. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5831` → after: `L6018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6018) · [Before (L5831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5831)

```diff
-               }), (0, QD.jsx)(WD.Y, {
+               }), (0, xU.jsx)(TU.V, {
```

#### 410. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5842` → after: `L6029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6029) · [Before (L5842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5842)

```diff
-                 children: [(0, QD.jsx)(yc.d, {
+                 children: [(0, xU.jsx)(iE.b, {
```

#### 411. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5880` → after: `L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6067) · [Before (L5880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5880)

```diff
-           return Hk(DD, 10 * DD).find((aD => ED ? aD >= DD : aD > DD))
+           return Zd(UU, 10 * UU).find((aU => pU ? aU >= UU : aU > UU))
```

#### 412. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5901` → after: `L6095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6095) · [Before (L5901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5901)

```diff
-           } = (0, FD.H)(), {
+           } = (0, KU.J)(), {
```

#### 413. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5904` → after: `L6098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6098) · [Before (L5904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5904)

```diff
-           } = (0, jD.d)(), sD = kD ? "latest" : "total", ID = (0, kc.d)((() => iD.c.getGameEventValueSpread(vD, {
+           } = (0, VU.d)(), hU = XU ? "latest" : "total", DU = (0, zE.e)((() => eU.d.getGameEventValueSpread(HU, {
```

#### 414. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5910-L5911` → after: `L6104-L6105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6104-L6105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6104-L6105) · [Before (L5910-L5911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5910-L5911)

```diff
-           })), [aD, cD.gameCategory, cD.eventType, cD.eventValue, sD], !nD, "Failed to load game event value spread"), uD = "loaded" === ID.status ? ID.data : null, yD = (null !== (ED = null === uD || void 0 === uD ? void 0 : uD.bins) && void 0 !== ED ? ED : []).map(((DD, ED) =>  … [truncated]
-             let aD = `${Ek(DD.from)} \u2013 ${Ek(DD.to)}`;
+           })), [aU, EU.gameCategory, EU.eventType, EU.eventValue, hU], !sU, "Failed to load game event value spread"), vU = "loaded" === DU.status ? DU.data : null, AU = (null !== (pU = null === vU || void 0 === vU ? void 0 : vU.bins) && void 0 !== pU ? pU : []).map(((UU, pU) =>  … [truncated]
+             let aU = `${OX(UU.from)} \u2013 ${OX(UU.to)}`;
```

#### 415. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5919-L5924` → after: `L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6113) · [Before (L5919-L5924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5919-L5924)

```diff
-           })), SD = yD.find((DD => DD.isTop)), CD = function(DD) {
-             const ED = DD <= 4 ? 1 : Qk(DD / 4);
-             return Array.from({
-               length: Math.ceil(DD / ED) + 1
-             }, ((DD, aD) => aD * ED))
-           }(Math.max(0, ...yD.map((DD => DD.players))));
+           })), nU = AU.find((UU => UU.isTop)), MU = Bd(Math.max(0, ...AU.map((UU => UU.players))));
```

#### 416. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5934` → after: `L6123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6123) · [Before (L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5934)

```diff
-           })), void 0 !== SD && (VD += ` ${TD("studioEventValues:spreadTop",{from:Ek(SD.from),to:Ek(SD.to)})}`);
+           })), void 0 !== nU && (bU += ` ${dU("studioEventValues:spreadTop",{from:OX(nU.from),to:OX(nU.to)})}`);
```

#### 417. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5955` → after: `L6144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6144) · [Before (L5955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5955)

```diff
-               children: (0, QD.jsxs)(DE.e, {
+               children: (0, xU.jsxs)(pp.d, {
```

#### 418. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5964` → after: `L6153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6153) · [Before (L5964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5964)

```diff
-                 children: [(0, QD.jsx)(hD.b, {
+                 children: [(0, xU.jsx)(yU.d, {
```

#### 419. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5969` → after: `L6158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6158) · [Before (L5969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5969)

```diff
-                 }), (0, QD.jsx)(YD.b, {
+                 }), (0, xU.jsx)(kU.c, {
```

#### 420. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5973` → after: `L6162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6162) · [Before (L5973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5973)

```diff
-                   My: {
+                   rA: {
```

#### 421. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5978` → after: `L6167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6167) · [Before (L5978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5978)

```diff
-                     return null !== (ED = null === (aD = yD[DD]) || void 0 === aD ? void 0 : aD.label) && void 0 !== ED ? ED : ""
+                     return null !== (pU = null === (aU = AU[UU]) || void 0 === aU ? void 0 : aU.label) && void 0 !== pU ? pU : ""
```

#### 422. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5981` → after: `L6170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6170) · [Before (L5981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5981)

```diff
-                 }), (0, QD.jsx)(UD.e, {
+                 }), (0, xU.jsx)(oU.b, {
```

#### 423. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5983` → after: `L6172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6172) · [Before (L5983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5983)

```diff
-                   My: {
+                   rA: {
```

#### 424. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L5990` → after: `L6179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6179) · [Before (L5990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L5990)

```diff
-                 }), (0, QD.jsx)(pD.e, {
+                 }), (0, xU.jsx)(gU.c, {
```

#### 425. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6014` → after: `L6203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6203) · [Before (L6014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6014)

```diff
-                 }), (0, QD.jsx)(EE.b, {
+                 }), (0, xU.jsx)(ap.e, {
```

#### 426. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6018` → after: `L6207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6207) · [Before (L6018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6018)

```diff
-                   children: yD.map((DD => (0, QD.jsx)(aE.e, {
+                   children: AU.map((UU => (0, xU.jsx)(Ep.c, {
```

#### 427. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6022` → after: `L6211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6211) · [Before (L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6022)

```diff
-                 }), yD.length > 0 && (0, QD.jsx)(OD.e, {
+                 }), AU.length > 0 && (0, xU.jsx)(OU.c, {
```

#### 428. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6076-L6085` → after: `L6298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6298) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6298) · [Before (L6076-L6085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6076-L6085)

```diff
-           } = (0, FD.H)(), nD = function(DD, ED) {
-             const aD = Object.values(DD).some((DD => Object.values(DD).some((DD => DD.summary.playerCount >= gm))));
-             return Object.keys(DD).sort().flatMap((cD => Object.keys(DD[cD]).sort().flatMap((mD => Jk(DD[cD][mD], ED).filter((DD => function(DD) {
-               return "averageLifted" !== DD.kind
-             }(DD) && ("fewPlayers" !== DD.kind || aD))).map((DD => ({
-               eventType: cD,
-               eventValue: mD,
-               flag: DD
-             })))))))
-           }(ED, aD);
+           } = (0, KU.J)(), sU = Gd(pU, aU);
```

#### 429. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6100` → after: `L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6313) · [Before (L6100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6100)

```diff
-                 ...(0, WD.cb)(),
+                 ...(0, TU.bb)(),
```

#### 430. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6112` → after: `L6325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6325) · [Before (L6112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6112)

```diff
-               }, (0, QD.jsx)(wD.e, {
+               }, (0, xU.jsx)(fU.d, {
```

#### 431. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6114-L6132` → after: `L6327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6327) · [Before (L6114-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6114-L6132)

```diff
-               }), function(DD, ED, aD) {
-                 switch (DD.kind) {
-                   case "fewPlayers":
-                     return 1 === DD.players ? aD("studioEventValues:flagOnePlayer", {
-                       event: ED
-                     }) : aD("studioEventValues:flagFewPlayers", {
-                       event: ED,
-                       players: mk(DD.players)
-                     });
-                   case "biggest":
-                     return aD("studioEventValues:flagBiggest", {
-                       event: ED
-                     });
-                   case "smallest":
-                     return aD("studioEventValues:flagSmallest", {
-                       event: ED
- ... (3 more removed lines; see GitHub link above)
+               }), Sd(sU, hU, HU))
```

#### 432. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6168` → after: `L6363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6363) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6363) · [Before (L6168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6168)

```diff
-           } = (0, FD.H)(), mD = Jk(ED, aD);
+           } = (0, KU.J)(), cU = Nd(pU, aU);
```

#### 433. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6173` → after: `L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6368) · [Before (L6173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6173)

```diff
-               children: [(0, QD.jsx)(wD.e, {
+               children: [(0, xU.jsx)(fU.d, {
```

#### 434. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6204` → after: `L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6399) · [Before (L6204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6204)

```diff
-             children: (0, QD.jsxs)(lD.d, {
+             children: (0, xU.jsxs)(JU.b, {
```

#### 435. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6207` → after: `L6402`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6402)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6402) · [Before (L6207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6207)

```diff
-               children: [(0, QD.jsx)(hD.b, {
+               children: [(0, xU.jsx)(yU.d, {
```

#### 436. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6212` → after: `L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6407) · [Before (L6212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6212)

```diff
-               }), (0, QD.jsx)(YD.b, {
+               }), (0, xU.jsx)(kU.c, {
```

#### 437. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6215` → after: `L6410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6410) · [Before (L6215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6215)

```diff
-                 My: {
+                 rA: {
```

#### 438. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6220` → after: `L6415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6415) · [Before (L6220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6220)

```diff
-               }), (0, QD.jsx)(UD.e, {
+               }), (0, xU.jsx)(oU.b, {
```

#### 439. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6222` → after: `L6417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6417) · [Before (L6222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6222)

```diff
-                 My: {
+                 rA: {
```

#### 440. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6227` → after: `L6422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6422) · [Before (L6227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6227)

```diff
-               }), (0, QD.jsx)(pD.e, {
+               }), (0, xU.jsx)(gU.c, {
```

#### 441. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6285` → after: `L6480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6480) · [Before (L6285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6285)

```diff
-           } = (0, FD.H)(), [sD, ID] = (0, cD.useState)(!1), uD = uk(mD), yD = Wk(vD), SD = aD.byDay.length - 1, CD = aD.byDay.map(((DD, ED) => ({
+           } = (0, KU.J)(), [hU, DU] = (0, EU.useState)(!1), vU = Dd(cU), AU = Td(HU), nU = aU.byDay.length - 1, MU = aU.byDay.map(((UU, pU) => ({
```

#### 442. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6309-L6315` → after: `L6504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6504) · [Before (L6309-L6315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6309-L6315)

```diff
-           }] : [], ND = aD.byDay.map((DD => null === DD ? null : DD.sum)), GD = function(DD, ED) {
-             const aD = DD.slice(0, -1),
-               cD = aD.findIndex((DD => null !== DD));
-             if (-1 === cD) return null;
-             const mD = aD.slice(cD).filter((DD => ED || null !== DD));
-             return mD.reduce(((DD, ED) => DD + (null !== ED && void 0 !== ED ? ED : 0)), 0) / mD.length
-           }(ND, !0);
+           }] : [], RU = aU.byDay.map((UU => null === UU ? null : UU.sum)), FU = mX(RU, !0);
```

#### 443. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6317` → after: `L6506`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6506) · [Before (L6317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6317)

```diff
-             value: Ek(null !== (ED = ND[SD]) && void 0 !== ED ? ED : 0)
+             value: OX(null !== (pU = RU[nU]) && void 0 !== pU ? pU : 0)
```

#### 444. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6336` → after: `L6525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6525) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6525) · [Before (L6336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6336)

```diff
-               return [nE(DD, "1d"), ...Mk(null !== (cD = aD.byDay[ED]) && void 0 !== cD ? cD : null)]
+               return [hp(UU, "1d"), ...Wd(null !== (EU = aU.byDay[pU]) && void 0 !== EU ? EU : null)]
```

#### 445. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6349` → after: `L6538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6538) · [Before (L6349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6349)

```diff
-               children: [(0, QD.jsx)(WD.Y, {
+               children: [(0, xU.jsx)(TU.V, {
```

#### 446. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6355` → after: `L6544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6544) · [Before (L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6355)

```diff
-               }), (0, QD.jsx)(WD.Y, {
+               }), (0, xU.jsx)(TU.V, {
```

#### 447. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6377-L6378` → after: `L6566-L6567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6566-L6567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6566-L6567) · [Before (L6377-L6378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6377-L6378)

```diff
-         var fk = aD(10271),
-           lk = aD(8662);
+         var kd = aU(10346),
+           od = aU(8745);
```

#### 448. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6381` → after: `L6570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6570) · [Before (L6381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6381)

```diff
-           for (const cD of Object.values(null !== ED && void 0 !== ED ? ED : {}))
+           for (const EU of Object.values(null !== pU && void 0 !== pU ? pU : {}))
```

#### 449. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6384` → after: `L6573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6573) · [Before (L6384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6384)

```diff
-               const cD = null !== (aD = DD.get(ED)) && void 0 !== aD ? aD : new Set;
+               const EU = null !== (aU = UU.get(pU)) && void 0 !== aU ? aU : new Set;
```

#### 450. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6398` → after: `L6587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6587) · [Before (L6398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6398)

```diff
-               const DD = null !== (aD = ED.get(cD.eventType)) && void 0 !== aD ? aD : new Set;
+               const UU = null !== (aU = pU.get(EU.eventType)) && void 0 !== aU ? aU : new Set;
```

#### 451. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6404` → after: `L6593`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6593) · [Before (L6404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6404)

```diff
-               const TD = null !== (aD = mD.get(cD)) && void 0 !== aD ? aD : new Set;
+               const dU = null !== (aU = cU.get(EU)) && void 0 !== aU ? aU : new Set;
```

#### 452. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6425` → after: `L6614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6614) · [Before (L6425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6425)

```diff
-           gk = new RegExp(`^${pk}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${pk}\\d|(?:and|or|,)\\s*${pk}\\d+${pk}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
+           UH = new RegExp(`^${Od}\\s*(?:(?:->|\u2192|\u2013|-|to)\\s*${Od}\\d|(?:and|or|,)\\s*${Od}\\d+${Od}(?=\\s*(?:,|and\\b|or\\b|[.;:!?)[]|$)))`, "i"),
```

#### 453. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6431` → after: `L6624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6624) · [Before (L6431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6431)

```diff
-           const mD = (0, fk.g)(aD),
+           const cU = (0, kd.j)(aU),
```

#### 454. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6435-L6437` → after: `L6628-L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6628-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6628-L6630) · [Before (L6435-L6437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6435-L6437)

```diff
-             nD = new RegExp(`${(0,fk.g)(ED)}${pk}${TD}${pk}${mD}${Uk}`, vD),
-             sD = (0, lk.j)("\\w-"),
-             ID = (0, lk.g)(DD, nD, sD),
+             sU = new RegExp(`${(0,kd.j)(pU)}${Od}${dU}${Od}${cU}${wd}`, HU),
+             hU = (0, od.l)("\\w-"),
+             DU = (0, od.e)(UU, sU, hU),
```

#### 455. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6439-L6442` → after: `L6632-L6638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6632-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6632-L6638) · [Before (L6439-L6442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6439-L6442)

```diff
-           return void 0 !== uD && uD !== kD && ID.push(...(0, lk.g)(DD, new RegExp(`${uD}s?${pk}\\s+${pk}${mD}${Uk}`, "gi"), sD)), /[A-Za-z]/.test(aD) && ID.push(...DD.matchAll(new RegExp(`[\`'"\u201c\u2018]${mD}[\`'"\u201d\u2019]`, "gi"))),
-             function(DD) {
-               return /[A-Za-z]/.test(DD) && (/_|[a-z][A-Z]/.test(DD) || /\d/.test(DD) && /\s/.test(DD))
-             }(aD) && ID.push(...(0, lk.g)(DD, new RegExp(`${mD}${Uk}`, "gi"), sD)), ID
+           return void 0 !== vU && vU !== XU && DU.push(...(0, od.e)(UU, new RegExp(`${vU}s?${Od}\\s+${Od}${cU}${wd}`, "gi"), hU)), /[A-Za-z]/.test(aU) && DU.push(...UU.matchAll(new RegExp(`[\`'"\u201c\u2018]${cU}[\`'"\u201d\u2019]`, "gi"))), aH(aU) && DU.push(...(0, od.e)(UU, new … [truncated]
+         }
+ 
+         function XH(UU, pU) {
+           var aU;
+           const EU = null !== (aU = pU.index) && void 0 !== aU ? aU : 0;
+           return UH.test(UU.slice(EU + pU[0].length)) || pH.test(UU.slice(0, EU))
```

#### 456. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6447` → after: `L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6643) · [Before (L6447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6447)

```diff
-           const kD = (null !== (cD = null === aD || void 0 === aD || null === (mD = aD.events.find((DD => DD.eventType === ED))) || void 0 === mD ? void 0 : mD.values) && void 0 !== cD ? cD : []).filter((aD => dk(DD, ED, aD).length > 0));
+           const XU = (null !== (EU = null === aU || void 0 === aU || null === (cU = aU.events.find((UU => UU.eventType === pU))) || void 0 === cU ? void 0 : cU.values) && void 0 !== EU ? EU : []).filter((aU => cH(UU, pU, aU).length > 0));
```

#### 457. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6449-L6453` → after: `L6645-L6650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6645-L6650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6645-L6650) · [Before (L6449-L6453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6449-L6453)

```diff
-           return dk(DD, ED, kD[0]).some((ED => function(DD, ED) {
-             var aD;
-             const cD = null !== (aD = ED.index) && void 0 !== aD ? aD : 0;
-             return gk.test(DD.slice(cD + ED[0].length)) || Zk.test(DD.slice(0, cD))
-           }(DD, ED))) ? null : kD[0]
+           return cH(UU, pU, XU[0]).some((pU => XH(UU, pU))) ? null : XU[0]
+         }
+ 
+         function HH(UU, pU, aU, EU) {
+           var cU;
+           return (null !== (cU = null === EU || void 0 === EU ? void 0 : EU.heatmaps) && void 0 !== cU ? cU : []).some((EU => EU.gameCategory === UU && EU.eventType === pU && EU.values.includes(aU)))
```

#### 458. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6462-L6466` → after: `L6659-L6660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6659-L6660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6659-L6660) · [Before (L6462-L6466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6462-L6466)

```diff
-           } = DD, kD = null !== aD && null !== cD && function(DD, ED, aD, cD) {
-             var mD;
-             return (null !== (mD = null === cD || void 0 === cD ? void 0 : cD.heatmaps) && void 0 !== mD ? mD : []).some((cD => cD.gameCategory === DD && cD.eventType === ED && cD.values.includes(aD)))
-           }(aD, cD, mD, ED);
-           return kD ? DD : {
+           } = UU;
+           return null !== aU && null !== EU && HH(aU, EU, cU, pU) ? UU : {
```

#### 459. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6476` → after: `L6670-L6697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6670-L6697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6670-L6697) · [Before (L6476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6476)

```diff
-           return null !== DD.gameCategory ? cD(DD.gameCategory) ? DD.gameCategory : null : null === DD.eventType ? null : cD(Ic.b) ? Ic.b : null !== (aD = Object.keys(ED).sort().find(cD)) && void 0 !== aD ? aD : null
+           return null !== UU.gameCategory ? EU(UU.gameCategory) ? UU.gameCategory : null : null === UU.eventType ? null : EU(GE.b) ? GE.b : null !== (aU = Object.keys(pU).sort().find(EU)) && void 0 !== aU ? aU : null
+         }
+ 
+         function vH(UU, pU) {
+           const aU = DH(UU, pU);
+           return null === aU ? null : [aU, UU.eventType]
+         }
+ 
+         function AH(UU, pU) {
+           const aU = DH(UU, pU);
+           if (null === aU || null === UU.eventType) return null;
+           const EU = null !== UU.eventValue && Object.hasOwn(pU[aU][UU.eventType], UU.eventValue) ? UU.eventValue : null;
+           return {
+             gameCategory: aU,
+             eventType: UU.eventType,
+             eventValue: EU
+ ... (12 more added lines; see GitHub link above)
```

#### 460. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6482` → after: `L6703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6703) · [Before (L6482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6482)

```diff
-             cD = (null !== ED && void 0 !== ED ? ED : []).filter((DD => null !== aD && DD.eventTypes.includes(aD)));
+             EU = (null !== pU && void 0 !== pU ? pU : []).filter((UU => null !== aU && UU.eventTypes.includes(aU)));
```

#### 461. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6492` → after: `L6724-L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6724-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6724-L6728) · [Before (L6492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6492)

```diff
-           return `${function(DD){let ED=0;for(const aD of DD.matchAll(kT))ED=aD.index+aD[0].length;return DD.slice(ED)}(DD.trimEnd())} ${aD?"":function(DD){const ED=DD.search(/[.!?](?=\s|$)|\n/);return-1===ED?DD:DD.slice(0,ED)}(ED)}`
+           return `${VH(UU.trimEnd())} ${aU?"":bH(pU)}`
+         }
+ 
+         function rH(UU) {
+           return /[_\d]|.[A-Z]/.test(UU)
```

#### 462. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6497` → after: `L6733-L6742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6733-L6742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6733-L6742) · [Before (L6497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6497)

```diff
-           return (0, lk.g)(DD, new RegExp(`${ED}(?![\\w-])${cD}`, aD), (0, lk.j)("\\w-")).length > 0
+           return (0, od.e)(UU, new RegExp(`${pU}(?![\\w-])${EU}`, aU), (0, od.l)("\\w-")).length > 0
+         }
+ 
+         function fH(UU, pU) {
+           const aU = (0, kd.j)(pU);
+           return !(![...UU.matchAll(/`([^`\n]+)`/g)].some((UU => new RegExp(`^\\s*${aU}(?::\\s*\\S.*| \\d+)?\\s*$`).test(UU[1]))) && !new RegExp(`["'\u201c\u2018]${aU}["'\u201d\u2019]`).test(UU)) || (!(!rH(pU) || !TH(UU, aU, "")) || (TH(UU, aU, "i", "(?:\\s+\\d|:\\s*\\w|\\s+event … [truncated]
+         }
+ 
+         function WH(UU, pU) {
+           return TH(UU, (0, kd.j)(pU), "i")
```

#### 463. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6501-L6503` → after: `L6746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6746) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6746) · [Before (L6501-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6501-L6503)

```diff
-           const aD = ED.filter((ED => function(DD, ED) {
-             return vT(DD, (0, fk.g)(ED), "i")
-           }(DD, ED)));
+           const aU = pU.filter((pU => WH(UU, pU)));
```

#### 464. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6505-L6510` → after: `L6748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6748) · [Before (L6505-L6510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6505-L6510)

```diff
-           const cD = aD.filter((ED => function(DD, ED) {
-             const aD = (0, fk.g)(ED);
-             return !(![...DD.matchAll(/`([^`\n]+)`/g)].some((DD => new RegExp(`^\\s*${aD}(?::\\s*\\S.*| \\d+)?\\s*$`).test(DD[1]))) && !new RegExp(`["'\u201c\u2018]${aD}["'\u201d\u2019]`).test(DD)) || !(! function(DD) {
-               return /[_\d]|.[A-Z]/.test(DD)
-             }(ED) || !vT(DD, aD, "")) || vT(DD, aD, "i", "(?:\\s+\\d|:\\s*\\w|\\s+events?\\b)") || new RegExp(`\\bevents?\\s+${aD}(?![\\w-])`, "i").test(DD)
-           }(DD, ED)));
+           const EU = aU.filter((pU => fH(UU, pU)));
```

#### 465. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6519` → after: `L6757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6757) · [Before (L6519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6519)

```diff
-             vD = `${DD.slice(DD.lastIndexOf("\n")+1)} ${ED.split("\n")[0]}`,
+             HU = `${UU.slice(UU.lastIndexOf("\n")+1)} ${pU.split("\n")[0]}`,
```

#### 466. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6521` → after: `L6759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6759) · [Before (L6521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6521)

```diff
-             sD = void 0 === nD ? null !== (mD = nT(vD, kD)) && void 0 !== mD ? mD : null : nD;
+             hU = void 0 === sU ? null !== (cU = qH(HU, XU)) && void 0 !== cU ? cU : null : sU;
```

#### 467. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6525` → after: `L6763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6763) · [Before (L6525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6525)

```diff
-             eventValue: DT(void 0 === nD ? vD : TD, sD, cD)
+             eventValue: dH(void 0 === sU ? HU : dU, hU, EU)
```

#### 468. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6528` → after: `L6766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6766) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6766) · [Before (L6528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6528)

```diff
-         var IT = aD(3836);
+         var RH = aU(3847);
```

#### 469. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6591` → after: `L6829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6829) · [Before (L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6591)

```diff
-               selection: null !== TD && void 0 !== TD ? TD : VT,
+               selection: null !== dU && void 0 !== dU ? dU : BH,
```

#### 470. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6615` → after: `L6853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6853) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6853) · [Before (L6615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6615)

```diff
-                 const ED = (0, IT.e)();
+                 const pU = (0, RH.b)();
```

#### 471. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6654` → after: `L6892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6892) · [Before (L6654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6654)

```diff
-           } = (0, FD.H)(), {
+           } = (0, KU.J)(), {
```

#### 472. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6657-L6658` → after: `L6895-L6896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6895-L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6895-L6896) · [Before (L6657-L6658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6657-L6658)

```diff
-           } = (0, jD.d)(), [eD, bD] = (0, cD.useState)(!1), wD = (0, kc.d)((() => iD.c.getGameEventValues(CD, TD)), [TD], !VD, "Failed to load game event values"), AD = (0, kc.d)((() => iD.c.getGamePlayerEventValues(CD, TD)), [TD], !VD, "Failed to load game player event values"), … [truncated]
-             events: null !== (ED = null === PD || void 0 === PD ? void 0 : PD.eventValues) && void 0 !== ED ? ED : null,
+           } = (0, VU.d)(), [CU, rU] = (0, EU.useState)(!1), fU = (0, zE.e)((() => eU.d.getGameEventValues(MU, dU)), [dU], !bU, "Failed to load game event values"), qU = (0, zE.e)((() => eU.d.getGamePlayerEventValues(MU, dU)), [dU], !bU, "Failed to load game player event values"), … [truncated]
+             events: null !== (pU = null === lU || void 0 === lU ? void 0 : lU.eventValues) && void 0 !== pU ? pU : null,
```

#### 473. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6662` → after: `L6900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6900) · [Before (L6662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6662)

```diff
-           }), KD = Lm(null !== (aD = null === PD || void 0 === PD ? void 0 : PD.eventValues) && void 0 !== aD ? aD : null, vD);
+           }), IU = YX(null !== (aU = null === lU || void 0 === lU ? void 0 : lU.eventValues) && void 0 !== aU ? aU : null, HU);
```

#### 474. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6665-L6674` → after: `L6903`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6903) · [Before (L6665-L6674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6665-L6674)

```diff
-             const ED = null === PD ? null : function(DD, ED) {
-               const aD = cT(DD, ED);
-               if (null === aD || null === DD.eventType) return null;
-               const cD = null !== DD.eventValue && Object.hasOwn(ED[aD][DD.eventType], DD.eventValue) ? DD.eventValue : null;
-               return {
-                 gameCategory: aD,
-                 eventType: DD.eventType,
-                 eventValue: cD
-               }
-             }(DD.selection, PD.eventValues);
+             const pU = null === lU ? null : AH(UU.selection, lU.eventValues);
```

#### 475. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6679` → after: `L6908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6908) · [Before (L6679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6679)

```diff
-               children: [(0, QD.jsx)(WD.Y, {
+               children: [(0, xU.jsx)(TU.V, {
```

#### 476. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6685` → after: `L6914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6914) · [Before (L6685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6685)

```diff
-               }), (0, QD.jsx)(WD.Y, {
+               }), (0, xU.jsx)(TU.V, {
```

#### 477. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6698` → after: `L6927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6927) · [Before (L6698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6698)

```diff
-               children: [null !== PD && null !== KD ? HD : (0, QD.jsx)("div", {}), tD]
+               children: [null !== lU && null !== IU ? ZU : (0, xU.jsx)("div", {}), PU]
```

#### 478. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6700` → after: `L6929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6929) · [Before (L6700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6700)

```diff
-             qD = DD => (0, QD.jsx)(eE.c, {
+             BU = UU => (0, xU.jsx)(Tp.e, {
```

#### 479. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6706` → after: `L6935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6935) · [Before (L6706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6706)

```diff
-             BD = (0, QD.jsx)(eE.c, {
+             uU = (0, xU.jsx)(Tp.e, {
```

#### 480. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6714` → after: `L6943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6943) · [Before (L6714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6714)

```diff
-             return "loading" === wD.status ? DD = BD : "error" === wD.status && (DD = qD(SD("studio:statsUnavailable"))), (0, QD.jsxs)("div", {
+             return "loading" === fU.status ? UU = uU : "error" === fU.status && (UU = BU(nU("studio:statsUnavailable"))), (0, xU.jsxs)("div", {
```

#### 481. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6719` → after: `L6948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6948) · [Before (L6719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6719)

```diff
-           const JD = null !== (mD = null === GD || void 0 === GD ? void 0 : GD.eventValues[KD.gameCategory]) && void 0 !== mD ? mD : null,
+           const YU = null !== (cU = null === FU || void 0 === FU ? void 0 : FU.eventValues[IU.gameCategory]) && void 0 !== cU ? cU : null,
```

#### 482. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6723` → after: `L6952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R6952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L6952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L6952) · [Before (L6723)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6723)

```diff
-             return "loading" === ND.status ? DD = BD : "error" === ND.status && (DD = qD(SD("studio:statsUnavailable"))), (0, QD.jsxs)("div", {
+             return "loading" === RU.status ? UU = uU : "error" === RU.status && (UU = BU(nU("studio:statsUnavailable"))), (0, xU.jsxs)("div", {
```

#### 483. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6781-L6783` → after: `L7014`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7014) · [Before (L6781-L6783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6781-L6783)

```diff
-           return function(DD, ED, aD) {
-             return `#${[1,3,5].map((cD=>{const mD=parseInt(DD.slice(cD,cD+2),16),kD=parseInt(ED.slice(cD,cD+2),16);return Math.round(mD+(kD-mD)*aD).toString(16).padStart(2,"0")})).join("")}`
-           }(cD, mD % 2 === 1 ? "#ffffff" : "#000000", Math.min(.2 * Math.ceil(mD / 2), .8))
+           return SH(EU, cU % 2 === 1 ? "#ffffff" : "#000000", Math.min(.2 * Math.ceil(cU / 2), .8))
```

#### 484. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6788` → after: `L7019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7019) · [Before (L6788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6788)

```diff
-           return [Xm(DD.gameCategory, ED), ...[DD.eventType, DD.eventValue].map((DD => "" === DD ? aD : DD))].join(" / ")
+           return [zX(UU.gameCategory, pU), ...[UU.eventType, UU.eventValue].map((UU => "" === UU ? aU : UU))].join(" / ")
```

#### 485. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6792-L6795` → after: `L7023-L7024`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7023-L7024)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7023-L7024) · [Before (L6792-L6795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6792-L6795)

```diff
-           const aD = (0, cD.useMemo)((() => function(DD) {
-             return Lm(DD, om)
-           }(DD)), [DD]);
-           return (0, cD.useMemo)((() => null !== ED ? ED : null === aD ? [] : [{
+           const aU = (0, EU.useMemo)((() => uX(UU)), [UU]);
+           return (0, EU.useMemo)((() => null !== pU ? pU : null === aU ? [] : [{
```

#### 486. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6821` → after: `L7050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7050) · [Before (L6821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6821)

```diff
-         var HT = aD(10278);
+         var yH = aU(10348);
```

#### 487. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6826` → after: `L7055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7055) · [Before (L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6826)

```diff
-           return null === DD ? rT : JSON.stringify([DD.eventType, DD.eventValue])
+           return null === UU ? oH : JSON.stringify([UU.eventType, UU.eventValue])
```

#### 488. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6830-L6846` → after: `L7059-L7183`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7059) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7059-L7183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7059-L7183) · [Before (L6830-L6846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6830-L6846)

```diff
-           var ED;
-           if (DD.length <= 1) return null !== (ED = DD[0]) && void 0 !== ED ? ED : null;
-           const aD = {},
-             cD = [1 / 0, 1 / 0, 1 / 0],
-             mD = [-1 / 0, -1 / 0, -1 / 0];
-           let kD = 0,
-             TD = 0;
-           for (const nD of DD) {
-             for (const [DD, ED] of Object.entries(nD.frequencies)) {
-               const cD = aD[Number(DD)] ??= {};
-               for (const [DD, aD] of Object.entries(ED)) {
-                 const ED = cD[Number(DD)] ??= {};
-                 for (const [DD, cD] of Object.entries(aD)) {
-                   var vD;
-                   const aD = (null !== (vD = ED[Number(DD)]) && void 0 !== vD ? vD : 0) + cD;
-                   ED[Number(DD)] = aD, TD = Math.max(TD, aD)
- ... (1 more removed lines; see GitHub link above)
+           if (UU === oH) return null;
+           const [pU, aU] = JSON.parse(UU);
+           return {
+             eventType: pU,
+             eventValue: aU
+           }
+         }
+ 
+         function wH(UU, pU) {
+           let aU = UU,
+             EU = [];
+           if (UU.length > kH) {
+             const cU = UU.slice(0, kH - 1),
+               XU = UU.slice(kH - 1),
+               dU = XU.find((UU => UU.eventType === (null === pU || void 0 === pU ? void 0 : pU.eventType)));
+             aU = void 0 === dU ? cU : [...cU, dU], EU = XU.filter((UU => UU !== dU))
+ ... (109 more added lines; see GitHub link above)
```

#### 489. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6933` → after: `L7327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7327) · [Before (L6933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6933)

```diff
-                 sD = null !== (mD = null === (kD = ED.values[DD]) || void 0 === kD ? void 0 : kD[vD]) && void 0 !== mD ? mD : 0;
+                 hU = null !== (cU = null === (XU = pU.values[UU]) || void 0 === XU ? void 0 : XU[HU]) && void 0 !== cU ? cU : 0;
```

#### 490. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6960` → after: `L7354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7354) · [Before (L6960)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6960)

```diff
-             position: (0, HT.L)(ED, DD)
+             position: (0, yH.A)(pU, UU)
```

#### 491. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6970` → after: `L7370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7370) · [Before (L6970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6970)

```diff
-           return (0, QD.jsxs)(WD.Y, {
+           return (0, xU.jsxs)(TU.V, {
```

#### 492. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6984` → after: `L7384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7384) · [Before (L6984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6984)

```diff
-               children: (0, sD.I)(ED.count)
+               children: (0, hU.H)(pU.count)
```

#### 493. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L6997` → after: `L7397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7397) · [Before (L6997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L6997)

```diff
-           } = (0, FD.H)(), TD = (0, cD.useRef)(null), {
+           } = (0, KU.J)(), dU = (0, EU.useRef)(null), {
```

#### 494. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7000-L7021` → after: `L7400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7400) · [Before (L7000-L7021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7000-L7021)

```diff
-           } = function(DD, ED) {
-             let aD = DD,
-               cD = [];
-             if (DD.length > QT) {
-               const mD = DD.slice(0, QT - 1),
-                 kD = DD.slice(QT - 1),
-                 TD = kD.find((DD => DD.eventType === (null === ED || void 0 === ED ? void 0 : ED.eventType)));
-               aD = void 0 === TD ? mD : [...mD, TD], cD = kD.filter((DD => DD !== TD))
-             }
-             return {
-               chips: aD.map((DD => ({
-                 selection: {
-                   eventType: DD.eventType,
-                   eventValue: null
-                 },
-                 label: DD.name,
- ... (6 more removed lines; see GitHub link above)
+           } = wH(pU, aU);
```

#### 495. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7039` → after: `L7418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7418) · [Before (L7039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7039)

```diff
-               children: (0, QD.jsxs)(eE.c, {
+               children: (0, xU.jsxs)(Tp.e, {
```

#### 496. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7047-L7051` → after: `L7426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7426) · [Before (L7047-L7051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7047-L7051)

```diff
-                   "ArrowDown" !== DD.key && "ArrowUp" !== DD.key || DD.altKey || function(DD, ED) {
-                     try {
-                       DD.showPicker(), ED.preventDefault()
-                     } catch {}
-                   }(DD.currentTarget, DD)
+                   "ArrowDown" !== UU.key && "ArrowUp" !== UU.key || UU.altKey || Ks(UU.currentTarget, UU)
```

#### 497. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7054-L7061` → after: `L7429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7429) · [Before (L7054-L7061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7054-L7061)

```diff
-                   TD.current = DD.target.value, mD(function(DD) {
-                     if (DD === rT) return null;
-                     const [ED, aD] = JSON.parse(DD);
-                     return {
-                       eventType: ED,
-                       eventValue: aD
-                     }
-                   }(DD.target.value))
+                   dU.current = UU.target.value, cU(mH(UU.target.value))
```

#### 498. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7077` → after: `L7445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7445) · [Before (L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7077)

```diff
-                     children: `${DD.name} \xb7 ${(0,sD.I)(DD.count)}`
+                     children: `${UU.name} \xb7 ${(0,hU.H)(UU.count)}`
```

#### 499. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7093-L7111` → after: `L7461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7461) · [Before (L7093-L7111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7093-L7111)

```diff
-           } = (0, FD.H)(), kD = function(DD, ED, aD) {
-             return 0 === DD.values.length ? [] : [{
-               selection: {
-                 eventType: DD.eventType,
-                 eventValue: null
-               },
-               label: aD,
-               count: null,
-               isPicked: null === ED.eventValue
-             }, ...DD.values.map((aD => ({
-               selection: {
-                 eventType: DD.eventType,
-                 eventValue: aD.eventValue
-               },
-               label: aD.label,
-               count: aD.count,
- ... (3 more removed lines; see GitHub link above)
+           } = (0, KU.J)(), XU = OH(pU, aU, cU("All"));
```

#### 500. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7137` → after: `L7487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7487) · [Before (L7137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7137)

```diff
-           } = (0, FD.H)(), TD = null !== (ED = aD.find((DD => DD.eventType === (null === cD || void 0 === cD ? void 0 : cD.eventType)))) && void 0 !== ED ? ED : null;
+           } = (0, KU.J)(), dU = null !== (pU = aU.find((UU => UU.eventType === (null === EU || void 0 === EU ? void 0 : EU.eventType)))) && void 0 !== pU ? pU : null;
```

#### 501. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7145` → after: `L7495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7495) · [Before (L7145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7145)

```diff
-               }), null !== cD && (0, QD.jsx)(WD.Y, {
+               }), null !== EU && (0, xU.jsx)(TU.V, {
```

#### 502. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7166-L7167` → after: `L7516-L7517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7516-L7517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7516-L7517) · [Before (L7166-L7167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7166-L7167)

```diff
-         aD(10282);
-         var YT = aD(6387);
+         aU(10354);
+         var Ts = aU(6508);
```

#### 503. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7200` → after: `L7620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7620) · [Before (L7200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7200)

```diff
-             fullyOpaqueFrom: ID = HT.b,
+             fullyOpaqueFrom: DU = yH.d,
```

#### 504. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7210` → after: `L7630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7630) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7630) · [Before (L7210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7210)

```diff
-           } = (0, FD.H)(), bD = (0, cD.useRef)(null), MD = (0, cD.useRef)(null), AD = (0, YT.b)(bD), [PD, ND] = (0, cD.useState)(null), [GD, tD] = (0, cD.useState)({
+           } = (0, KU.J)(), rU = (0, EU.useRef)(null), WU = (0, EU.useRef)(null), qU = (0, Ts.e)(rU), [lU, RU] = (0, EU.useState)(null), [FU, PU] = (0, EU.useState)({
```

#### 505. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7222-L7239` → after: `L7642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7642) · [Before (L7222-L7239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7222-L7239)

```diff
-           const [KD, HD] = (0, cD.useState)(null), rD = jD || VD, [qD, BD] = (0, cD.useState)(null), JD = (0, cD.useRef)(null), RD = (0, cD.useMemo)((() => function(DD, ED) {
-             const aD = {
-               region: DD,
-               blocksPerPixel: Cv(DD)
-             };
-             if (1 === aD.blocksPerPixel) return {
-               whole: aD,
-               fitted: null
-             };
-             const cD = Sv(ED, Math.max(dT, Math.ceil(Tv(ED) * OT)), Math.max(dT, Math.ceil(vv(ED) * OT)), DD);
-             return {
-               whole: aD,
-               fitted: {
-                 region: cD,
-                 blocksPerPixel: Cv(cD)
-               }
- ... (2 more removed lines; see GitHub link above)
+           const [IU, ZU] = (0, EU.useState)(null), zU = VU || bU, [BU, uU] = (0, EU.useState)(null), YU = (0, EU.useRef)(null), NU = (0, EU.useMemo)((() => gs(XU, HU)), [XU, HU]), LU = (0, EU.useMemo)((() => {
```

#### 506. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7242-L7258` → after: `L7645-L7646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7645-L7646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7645-L7646) · [Before (L7242-L7258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7242-L7258)

```diff
-               grid: xT(uD, mD, (DD => (0, HT.y)(DD, nD, ID) > 0)),
-               scale: (0, HT.C)((0, HT.f)(uD))
-             }
-           }), [uD, mD, nD, ID]), oD = Iv(kD, vD, AD, rD), LD = null !== PD && void 0 !== PD ? PD : oD, xD = 0 === AD.width || 0 === AD.height ? null : function(DD, ED) {
-             const aD = {
-               minX: Math.max(DD.minX, ED.minX),
-               maxX: Math.min(DD.maxX, ED.maxX),
-               minZ: Math.max(DD.minZ, ED.minZ),
-               maxZ: Math.min(DD.maxZ, ED.maxZ)
-             };
-             return aD.minX > aD.maxX || aD.minZ > aD.maxZ ? null : aD
-           }(function(DD, ED, aD) {
-             return {
-               minX: DD.maxX - Math.ceil((aD.width - ED.x) / ED.scale) + 1,
-               maxX: DD.maxX - Math.floor(-ED.x / ED.scale),
-               minZ: DD.minZ + Math.floor(-ED.y / ED.scale),
- ... (1 more removed lines; see GitHub link above)
+               grid: ns(vU, cU, (UU => (0, yH.t)(UU, sU, DU) > 0)),
+               scale: (0, yH.u)((0, yH.i)(vU))
```

#### 507. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7260` → after: `L7648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7648) · [Before (L7260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7260)

```diff
-           }(kD, LD, AD), kD);
+           }), [vU, cU, sU, DU]), GU = Ss(XU, HU, qU, zU), SU = null !== lU && void 0 !== lU ? lU : GU, iU = 0 === qU.width || 0 === qU.height ? null : Qs(ys(XU, SU, qU), XU);
```

#### 508. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7264-L7276` → after: `L7652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7652) · [Before (L7264-L7276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7264-L7276)

```diff
-             iD = function(DD, ED, aD) {
-               let cD = null;
-               for (const mD of DD) null === mD || mD.blocksPerPixel > aD || !yv(mD.region, ED) || (null === cD || Tv(mD.region) * vv(mD.region) < Tv(cD.region) * vv(cD.region)) && (cD = mD);
-               return cD
-             }([qD, RD.fitted, RD.whole], xD, DD), null === iD && (iD = function(DD, ED, aD) {
-               let cD = DD;
-               for (const mD of Dv)
-                 if (cD = Sv(DD, Math.ceil(Tv(DD) * mD), Math.ceil(vv(DD) * mD), ED), Cv(cD) <= aD) break;
-               return {
-                 region: cD,
-                 blocksPerPixel: aD
-               }
-             }(xD, kD, DD), BD(iD))
+             jU = ms([BU, NU.fitted, NU.whole], iU, UU), null === jU && (jU = os(iU, XU, UU), uU(jU))
```

#### 509. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7296-L7297` → after: `L7672-L7673`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7672-L7673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7672-L7673) · [Before (L7296-L7297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7296-L7297)

```diff
-                   const ED = (0, HT.y)(DD, nD, ID);
-                   return ED <= 0 ? null : [...(0, HT.n)((0, HT.L)(DD, nD)), ED]
+                   const pU = (0, yH.t)(UU, sU, DU);
+                   return pU <= 0 ? null : [...(0, yH.m)((0, yH.A)(UU, sU)), pU]
```

#### 510. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7300-L7301` → after: `L7676-L7677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7676-L7677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7676-L7677) · [Before (L7300-L7301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7300-L7301)

```diff
-                   const ED = (0, HT.j)(DD, XD.scale);
-                   return ED <= 0 ? null : [...HT.P, ED]
+                   const pU = (0, yH.k)(UU, LU.scale);
+                   return pU <= 0 ? null : [...yH.E, pU]
```

#### 511. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7311-L7379` → after: `L7691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7691) · [Before (L7311-L7379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7311-L7379)

```diff
-             } = function(DD, ED) {
-               const aD = (0, cD.useRef)(ED);
-               aD.current = ED;
-               const mD = (0, cD.useRef)(new Map),
-                 [kD, TD] = (0, cD.useState)(!1),
-                 vD = null !== ED.onDrag || null !== ED.onZoom;
-               (0, cD.useEffect)((() => {
-                 const ED = DD.current;
-                 if (!ED) return;
-                 const cD = DD => {
-                   const cD = aD.current.onZoom;
-                   if (null === cD || !DD.ctrlKey && !DD.metaKey) return;
-                   DD.preventDefault();
-                   const mD = ED.getBoundingClientRect();
-                   cD(Math.exp(-DD.deltaY * UT), {
-                     x: DD.clientX - mD.left,
- ... (53 more removed lines; see GitHub link above)
+             } = Ws(WU, {
```

#### 512. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7382` → after: `L7694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7694) · [Before (L7382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7382)

```diff
-                   const cD = null !== aD && void 0 !== aD ? aD : oD;
+                   const EU = null !== aU && void 0 !== aU ? aU : GU;
```

#### 513. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7391` → after: `L7703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7703) · [Before (L7391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7391)

```diff
-                 ND((aD => uv(null !== aD && void 0 !== aD ? aD : oD, DD, ED, lD, hD)))
+                 RU((aU => es(null !== aU && void 0 !== aU ? aU : GU, UU, pU, tU, JU)))
```

#### 514. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7394-L7397` → after: `L7706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7706) · [Before (L7394-L7397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7394-L7397)

```diff
-                 HD(null === DD ? null : (DD => ({
-                   x: kD.maxX - Math.floor((DD.x - LD.x) / LD.scale),
-                   z: kD.minZ + Math.floor((DD.y - LD.y) / LD.scale)
-                 }))(DD))
+                 ZU(null === UU ? null : yU(UU))
```

#### 515. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7403-L7445` → after: `L7712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7712) · [Before (L7403-L7445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7403-L7445)

```diff
-             DD && ED && 0 !== AD.width && 0 !== AD.height && function(DD, ED, aD, cD, mD, kD, TD, vD, nD) {
-               const sD = window.devicePixelRatio || 1;
-               DD.width = Math.round(aD.width * sD), DD.height = Math.round(aD.height * sD), DD.style.width = `${aD.width}px`, DD.style.height = `${aD.height}px`;
-               const ID = DD.getContext("2d");
-               if (!ID) return;
-               ID.setTransform(sD, 0, 0, sD, 0, 0), ID.clearRect(0, 0, aD.width, aD.height), ID.imageSmoothingEnabled = !1, ID.fillStyle = HT.Q, ID.fillRect(0, 0, aD.width, aD.height), null !== mD && ID.drawImage(mD.canvas, nv(kD, TD, mD.maxX), TD.y + (mD.minZ - kD.minZ) * TD.scal … [truncated]
-               for (const uD of null === cD ? [] : [cD.backdropImage, cD.image])
-                 if (null !== uD) {
-                   const DD = uD.blocksPerPixel * TD.scale;
-                   ID.drawImage(uD.canvas, nv(kD, TD, uD.region.maxX), TD.y + (uD.region.minZ - kD.minZ) * TD.scale, uD.canvas.width * DD, uD.canvas.height * DD)
-                 } if (TD.scale >= cv) {
-                 ID.strokeStyle = "rgba(0, 40, 80, 0.1)", ID.lineWidth = 1, ID.beginPath();
-                 for (let DD = Math.floor(-TD.x / TD.scale); DD <= Math.ceil((aD.width - TD.x) / TD.scale); DD++) {
-                   const ED = Math.round(TD.x + DD * TD.scale) + .5;
-                   ID.moveTo(ED, 0), ID.lineTo(ED, aD.height)
-                 }
- ... (27 more removed lines; see GitHub link above)
+             UU && pU && 0 !== qU.width && 0 !== qU.height && Uh(UU, getComputedStyle(pU), qU, QU, AU, XU, SU, IU, zU)
```

#### 516. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7447` → after: `L7714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7714) · [Before (L7447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7447)

```diff
-           const pD = null === KD ? 0 : null !== (ED = null === (aD = mD.values[KD.x]) || void 0 === aD ? void 0 : aD[KD.z]) && void 0 !== ED ? ED : 0,
+           const gU = null === IU ? 0 : null !== (pU = null === (aU = cU.values[IU.x]) || void 0 === aU ? void 0 : aU[IU.z]) && void 0 !== pU ? pU : 0,
```

#### 517. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7467` → after: `L7734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7734) · [Before (L7467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7467)

```diff
-                 left: `calc(${kv}px + 0.5rem)`
+                 left: `calc(${us}px + 0.5rem)`
```

#### 518. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7472` → after: `L7739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7739) · [Before (L7472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7472)

```diff
-                 count: (0, sD.I)(pD)
+                 count: (0, hU.H)(gU)
```

#### 519. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7477` → after: `L7744`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7744)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7744) · [Before (L7477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7477)

```diff
-                 children: [(0, QD.jsx)(WD.Y, {
+                 children: [(0, xU.jsx)(TU.V, {
```

#### 520. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7481` → after: `L7748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7748) · [Before (L7481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7481)

```diff
-                   children: (0, QD.jsx)(wD.e, {
+                   children: (0, xU.jsx)(fU.d, {
```

#### 521. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7484` → after: `L7751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7751) · [Before (L7484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7484)

```diff
-                 }), (0, QD.jsx)(WD.Y, {
+                 }), (0, xU.jsx)(TU.V, {
```

#### 522. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7488` → after: `L7755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7755) · [Before (L7488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7488)

```diff
-                   children: (0, QD.jsx)(wD.e, {
+                   children: (0, xU.jsx)(fU.d, {
```

#### 523. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7492` → after: `L7759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7759) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7759) · [Before (L7492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7492)

```diff
-               }), rD && (0, QD.jsx)(WD.Y, {
+               }), zU && (0, xU.jsx)(TU.V, {
```

#### 524. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7497` → after: `L7764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7764) · [Before (L7497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7497)

```diff
-                 children: (0, QD.jsx)(wD.e, {
+                 children: (0, xU.jsx)(fU.d, {
```

#### 525. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7506-L7508` → after: `L7773-L7775`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7773-L7775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7773-L7775) · [Before (L7506-L7508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7506-L7508)

```diff
-           const mD = cD ? kv : 0,
-             kD = cD ? mv : 0,
-             TD = Math.max(1, aD.width - mD - (cD ? mv : 0)),
+           const cU = EU ? us : 0,
+             XU = EU ? Bs : 0,
+             dU = Math.max(1, aU.width - cU - (EU ? Bs : 0)),
```

#### 526. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7529` → after: `L7796-L7802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7796-L7802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7796-L7802) · [Before (L7529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7529)

```diff
-           return DD.minX <= ED.minX && DD.maxX >= ED.maxX && DD.minZ <= ED.minZ && DD.maxZ >= ED.maxZ
+           const aU = {
+             minX: Math.max(UU.minX, pU.minX),
+             maxX: Math.min(UU.maxX, pU.maxX),
+             minZ: Math.max(UU.minZ, pU.minZ),
+             maxZ: Math.min(UU.maxZ, pU.maxZ)
+           };
+           return aU.minX > aU.maxX || aU.minZ > aU.maxZ ? null : aU
```

#### 527. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7547-L7548` → after: `L7829-L7866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7829-L7866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7829-L7866) · [Before (L7547-L7548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7547-L7548)

```diff
-         function Fv(DD) {
-           let {
+         function os(UU, pU, aU) {
+           let EU = UU;
+           for (const cU of Is)
+             if (EU = ts(UU, Math.ceil(Ys(UU) * cU), Math.ceil(Ns(UU) * cU), pU), ks(EU) <= aU) break;
+           return {
+             region: EU,
+             blocksPerPixel: aU
+           }
+         }
+ 
+         function gs(UU, pU) {
+           const aU = {
+             region: UU,
+             blocksPerPixel: ks(UU)
+           };
+           if (1 === aU.blocksPerPixel) return {
+ ... (22 more added lines; see GitHub link above)
```

#### 528. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7552` → after: `L7870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7870) · [Before (L7552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7552)

```diff
-           return `${ED.minX},${ED.maxX},${ED.minZ},${ED.maxZ},${aD}`
+           return `${pU.minX},${pU.maxX},${pU.minZ},${pU.maxZ},${aU}`
```

#### 529. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7613` → after: `L7977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7977) · [Before (L7613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7613)

```diff
-           const kD = (0, cD.useMemo)((() => (0, HT.Y)(ED.heatmap)), [ED.heatmap]),
+           const XU = (0, EU.useMemo)((() => (0, yH.J)(pU.heatmap)), [pU.heatmap]),
```

#### 530. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7615-L7616` → after: `L7979-L7980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R7979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L7979-L7980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L7979-L7980) · [Before (L7615-L7616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7615-L7616)

```diff
-             vD = (0, cD.useMemo)((() => (0, HT.d)(kD)), [kD]),
-             nD = (0, cD.useMemo)((() => (0, HT.C)((0, HT.f)(kD))), [kD]);
+             HU = (0, EU.useMemo)((() => (0, yH.h)(XU)), [XU]),
+             sU = (0, EU.useMemo)((() => (0, yH.u)((0, yH.i)(XU))), [XU]);
```

#### 531. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7643` → after: `L8007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8007) · [Before (L7643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7643)

```diff
-             RH: kD
+             zI: XU
```

#### 532. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7647` → after: `L8011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8011) · [Before (L7647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7647)

```diff
-           } = (0, FD.H)(), vD = (0, cD.useRef)(null);
+           } = (0, KU.J)(), HU = (0, EU.useRef)(null);
```

#### 533. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7663` → after: `L8027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8027) · [Before (L7663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7663)

```diff
-             }), ED && (0, QD.jsxs)(WD.Y, {
+             }), pU && (0, xU.jsxs)(TU.V, {
```

#### 534. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7665` → after: `L8029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8029) · [Before (L7665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7665)

```diff
-               children: [(0, QD.jsx)(wD.e, {
+               children: [(0, xU.jsx)(fU.d, {
```

#### 535. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7668` → after: `L8032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8032) · [Before (L7668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7668)

```diff
-             }), (0, QD.jsxs)(WD.Y, {
+             }), (0, xU.jsxs)(TU.V, {
```

#### 536. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7670` → after: `L8034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8034) · [Before (L7670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7670)

```diff
-                 (0, Cc.f)(vD.current)
+                 (0, eE.g)(HU.current)
```

#### 537. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7672` → after: `L8036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8036) · [Before (L7672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7672)

```diff
-               children: [(0, QD.jsx)(wD.e, {
+               children: [(0, xU.jsx)(fU.d, {
```

#### 538. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7683` → after: `L8047-L8068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8047-L8068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8047-L8068) · [Before (L7683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7683)

```diff
-           return ED > 0 ? `${ED}:${String(aD).padStart(2,"0")}:${cD}` : `${aD}:${cD}`
+           return pU > 0 ? `${pU}:${String(aU).padStart(2,"0")}:${EU}` : `${aU}:${EU}`
+         }
+ 
+         function dh(UU) {
+           const pU = [];
+           for (let cU = 0; cU <= UU.lastInterval; cU++) {
+             var aU, EU;
+             pU.push(null !== (aU = null === (EU = UU.heatmapsByInterval[cU]) || void 0 === EU ? void 0 : EU.totalCount) && void 0 !== aU ? aU : 0)
+           }
+           return pU
+         }
+ 
+         function Hh(UU, pU) {
+           return 1 === pU ? UU("studio:heatmapEventCountOne") : UU("studio:heatmapEventCount", {
+             count: (0, hU.H)(pU)
+           })
+ ... (6 more added lines; see GitHub link above)
```

#### 539. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7687-L7695` → after: `L8072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8072) · [Before (L7687-L7695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7687-L7695)

```diff
-           return null === aD ? function(DD, ED) {
-             return 1 === ED ? DD("studio:heatmapPositionCountOne") : DD("studio:heatmapPositionCount", {
-               count: (0, sD.I)(ED)
-             })
-           }(DD, ED) : function(DD, ED) {
-             return 1 === ED ? DD("studio:heatmapEventCountOne") : DD("studio:heatmapEventCount", {
-               count: (0, sD.I)(ED)
-             })
-           }(DD, ED)
+           return null === aU ? sh(UU, pU) : Hh(UU, pU)
```

#### 540. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7708` → after: `L8085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8085) · [Before (L7708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7708)

```diff
-               count: (0, sD.I)(mD)
+               count: (0, hU.H)(cU)
```

#### 541. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7710` → after: `L8087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8087) · [Before (L7710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7710)

```diff
-             const vD = null !== (kD = null === (TD = ED.values[aD]) || void 0 === TD ? void 0 : TD[cD]) && void 0 !== kD ? kD : 0;
+             const HU = null !== (XU = null === (dU = pU.values[aU]) || void 0 === dU ? void 0 : dU[EU]) && void 0 !== XU ? XU : 0;
```

#### 542. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7714-L7715` → after: `L8091-L8092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8091-L8092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8091-L8092) · [Before (L7714-L7715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7714-L7715)

```diff
-               count: (0, sD.I)(mD),
-               players: (0, sD.I)(vD)
+               count: (0, hU.H)(cU),
+               players: (0, hU.H)(HU)
```

#### 543. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7727` → after: `L8104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8104) · [Before (L7727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7727)

```diff
-               count: (0, sD.I)(kD)
+               count: (0, hU.H)(XU)
```

#### 544. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7729` → after: `L8106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8106) · [Before (L7729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7729)

```diff
-             const ID = null !== (TD = null === (vD = ED.frequencies[aD]) || void 0 === vD || null === (nD = vD[cD]) || void 0 === nD ? void 0 : nD[mD]) && void 0 !== TD ? TD : 0;
+             const DU = null !== (dU = null === (HU = pU.frequencies[aU]) || void 0 === HU || null === (sU = HU[EU]) || void 0 === sU ? void 0 : sU[cU]) && void 0 !== dU ? dU : 0;
```

#### 545. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7734-L7735` → after: `L8111-L8112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8111-L8112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8111-L8112) · [Before (L7734-L7735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7734-L7735)

```diff
-               count: (0, sD.I)(kD),
-               players: (0, sD.I)(ID)
+               count: (0, hU.H)(XU),
+               players: (0, hU.H)(DU)
```

#### 546. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7747-L7748` → after: `L8124-L8125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8124-L8125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8124-L8125) · [Before (L7747-L7748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7747-L7748)

```diff
-               count: (0, sD.I)(null !== (TD = null === (vD = ED.values[cD]) || void 0 === vD ? void 0 : vD[mD]) && void 0 !== TD ? TD : 0),
-               players: (0, sD.I)(null !== (nD = null === (ID = aD.values[cD]) || void 0 === ID ? void 0 : ID[mD]) && void 0 !== nD ? nD : 0)
+               count: (0, hU.H)(null !== (dU = null === (HU = pU.values[EU]) || void 0 === HU ? void 0 : HU[cU]) && void 0 !== dU ? dU : 0),
+               players: (0, hU.H)(null !== (sU = null === (DU = aU.values[EU]) || void 0 === DU ? void 0 : DU[cU]) && void 0 !== sU ? sU : 0)
```

#### 547. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7761-L7762` → after: `L8138-L8139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8138-L8139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8138-L8139) · [Before (L7761-L7762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7761-L7762)

```diff
-               count: (0, sD.I)(null !== (vD = null === (nD = ED.frequencies[cD]) || void 0 === nD || null === (ID = nD[mD]) || void 0 === ID ? void 0 : ID[kD]) && void 0 !== vD ? vD : 0),
-               players: (0, sD.I)(null !== (uD = null === (yD = aD.frequencies[cD]) || void 0 === yD || null === (SD = yD[mD]) || void 0 === SD ? void 0 : SD[kD]) && void 0 !== uD ? uD : 0)
+               count: (0, hU.H)(null !== (HU = null === (sU = pU.frequencies[EU]) || void 0 === sU || null === (DU = sU[cU]) || void 0 === DU ? void 0 : DU[XU]) && void 0 !== HU ? HU : 0),
+               players: (0, hU.H)(null !== (vU = null === (AU = aU.frequencies[EU]) || void 0 === AU || null === (nU = AU[cU]) || void 0 === nU ? void 0 : nU[XU]) && void 0 !== vU ? vU : 0)
```

#### 548. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7768` → after: `L8145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8145) · [Before (L7768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7768)

```diff
-           return null !== ED && void 0 !== ED ? ED : DD("Positions per Block")
+           return null !== pU && void 0 !== pU ? pU : UU("Positions per Block")
```

#### 549. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7792` → after: `L8169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8169) · [Before (L7792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7792)

```diff
-                 background: (0, HT.u)()
+                 background: (0, yH.r)()
```

#### 550. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7801` → after: `L8178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8178) · [Before (L7801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7801)

```diff
-                     transform: `translateX(-${ED})`
+                     transform: `translateX(-${pU})`
```

#### 551. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7803` → after: `L8180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8180) · [Before (L7803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7803)

```diff
-                   children: "perPosition" === cD ? Mv(DD.count) : (0, sD.I)(DD.count)
+                   children: "perPosition" === EU ? Dh(UU.count) : (0, hU.H)(UU.count)
```

#### 552. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7813` → after: `L8190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8190) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8190) · [Before (L7813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7813)

```diff
-           } = (0, FD.H)();
+           } = (0, KU.J)();
```

#### 553. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7822` → after: `L8199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8199) · [Before (L7822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7822)

```diff
-                 background: (0, HT.g)()
+                 background: (0, yH.j)()
```

#### 554. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7831` → after: `L8208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8208) · [Before (L7831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7831)

```diff
-           } = (0, FD.H)();
+           } = (0, KU.J)();
```

#### 555. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7848` → after: `L8225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8225) · [Before (L7848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7848)

```diff
-           const cD = null !== DD && void 0 !== DD ? DD : ED > 0 ? -1 : aD + 1;
+           const EU = null !== UU && void 0 !== UU ? UU : pU > 0 ? -1 : aU + 1;
```

#### 556. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7862` → after: `L8239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8239) · [Before (L7862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7862)

```diff
-           } = (0, FD.H)(), ID = (0, cD.useRef)(null), uD = (0, YT.b)(ID), yD = (0, cD.useRef)(!1), {
+           } = (0, KU.J)(), DU = (0, EU.useRef)(null), vU = (0, Ts.e)(DU), AU = (0, EU.useRef)(!1), {
```

#### 557. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7865-L7872` → after: `L8242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8242) · [Before (L7865-L7872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7865-L7872)

```diff
-           } = mD, jD = CD + 1, VD = jD * SD, eD = (0, cD.useMemo)((() => function(DD) {
-             const ED = [];
-             for (let mD = 0; mD <= DD.lastInterval; mD++) {
-               var aD, cD;
-               ED.push(null !== (aD = null === (cD = DD.heatmapsByInterval[mD]) || void 0 === cD ? void 0 : cD.totalCount) && void 0 !== aD ? aD : 0)
-             }
-             return ED
-           }(mD)), [mD]), bD = null === vD ? 0 : null !== (ED = eD[vD]) && void 0 !== ED ? ED : 0, WD = DD => {
+           } = cU, VU = MU + 1, bU = VU * nU, CU = (0, EU.useMemo)((() => dh(cU)), [cU]), rU = null === HU ? 0 : null !== (pU = CU[HU]) && void 0 !== pU ? pU : 0, TU = UU => {
```

#### 558. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7876` → after: `L8246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8246) · [Before (L7876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7876)

```diff
-           }, wD = uD.width / VD, MD = null !== (aD = Bv.find((DD => DD * wD >= qv))) && void 0 !== aD ? aD : 3600 * Math.ceil(qv / wD / 3600), AD = [];
+           }, fU = vU.width / bU, WU = null !== (aU = fh.find((UU => UU * fU >= Th))) && void 0 !== aU ? aU : 3600 * Math.ceil(Th / fU / 3600), qU = [];
```

#### 559. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7946-L7947` → after: `L8316-L8317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8316-L8317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8316-L8317) · [Before (L7946-L7947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7946-L7947)

```diff
-         var Xv = aD(1618),
-           ov = aD(10288);
+         var lh = aU(1685),
+           Rh = aU(10363);
```

#### 560. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7949` → after: `L8319-L8354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8319-L8354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8319-L8354) · [Before (L7949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7949)

```diff
-         const xv = (0, cD.lazy)((() => Promise.all([aD.e(340), aD.e(332)]).then((() => aD(44057)))));
+ 
+         function Ph(UU) {
+           let {
+             pickedInterval: pU,
+             lastInterval: aU,
+             progress: cU,
+             onPickInterval: XU
+           } = UU;
+           const [dU, HU] = (0, EU.useState)(!1), sU = null !== aU, hU = () => {
+             !dU && sU ? ((null === pU || pU >= aU && "complete" === cU) && XU(0), HU(!0)) : HU(!1)
+           }, DU = null !== aU, vU = null !== aU && null !== pU && pU < aU, AU = "complete" === cU;
+           (0, EU.useEffect)((() => {
+             if (!dU) return;
+             if (!DU || null === pU) return void HU(!1);
+             if (!vU) return void(AU && HU(!1));
+             const UU = setTimeout((() => {
+ ... (20 more added lines; see GitHub link above)
```

#### 561. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7977` → after: `L8382`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8382) · [Before (L7977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7977)

```diff
-           } = (0, FD.H)(), {
+           } = (0, KU.J)(), {
```

#### 562. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L7983-L8016` → after: `L8388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8388) · [Before (L7983-L8016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L7983-L8016)

```diff
-           } = function(DD) {
-             let {
-               pickedInterval: ED,
-               lastInterval: aD,
-               progress: mD,
-               onPickInterval: kD
-             } = DD;
-             const [TD, vD] = (0, cD.useState)(!1), nD = null !== aD, sD = () => {
-               !TD && nD ? ((null === ED || ED >= aD && "complete" === mD) && kD(0), vD(!0)) : vD(!1)
-             }, ID = null !== aD, uD = null !== aD && null !== ED && ED < aD, yD = "complete" === mD;
-             (0, cD.useEffect)((() => {
-               if (!TD) return;
-               if (!ID || null === ED) return void vD(!1);
-               if (!uD) return void(yD && vD(!1));
-               const DD = setTimeout((() => {
-                 kD(ED + 1)
- ... (18 more removed lines; see GitHub link above)
+           } = Ph({
```

#### 563. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8018` → after: `L8390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8390) · [Before (L8018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8018)

```diff
-             lastInterval: null !== (ED = null === qD || void 0 === qD ? void 0 : qD.lastInterval) && void 0 !== ED ? ED : null,
+             lastInterval: null !== (pU = null === BU || void 0 === BU ? void 0 : BU.lastInterval) && void 0 !== pU ? pU : null,
```

#### 564. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8023` → after: `L8395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8395) · [Before (L8023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8023)

```diff
-           }, XD = null !== rD && void 0 !== rD ? rD : HD, oD = (0, cD.useMemo)((() => (0, HT.Y)(HD)), [HD]), LD = (0, cD.useMemo)((() => null === rD ? oD : (0, HT.Y)(rD)), [rD, oD]), xD = (0, cD.useMemo)((() => {
+           }, LU = null !== zU && void 0 !== zU ? zU : ZU, GU = (0, EU.useMemo)((() => (0, yH.J)(ZU)), [ZU]), SU = (0, EU.useMemo)((() => null === zU ? GU : (0, yH.J)(zU)), [zU, GU]), iU = (0, EU.useMemo)((() => {
```

#### 565. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8025` → after: `L8397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8397) · [Before (L8025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8025)

```diff
-             return null === sD ? DD : RT(DD, sD.area)
+             return null === hU ? UU : Hs(UU, hU.area)
```

#### 566. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8028-L8029` → after: `L8400-L8401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8400-L8401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8400-L8401) · [Before (L8028-L8029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8028-L8029)

```diff
-             const aD = Math.min(XD.min[1], null !== (DD = null === sD || void 0 === sD ? void 0 : sD.jE) && void 0 !== DD ? DD : 1 / 0),
-               cD = Math.max(XD.max[1], null !== (ED = null === sD || void 0 === sD ? void 0 : sD.VE) && void 0 !== ED ? ED : -1 / 0);
+             const aU = Math.min(LU.min[1], null !== (UU = null === hU || void 0 === hU ? void 0 : hU.xc) && void 0 !== UU ? UU : 1 / 0),
+               EU = Math.max(LU.max[1], null !== (pU = null === hU || void 0 === hU ? void 0 : hU.zc) && void 0 !== pU ? pU : -1 / 0);
```

#### 567. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8036` → after: `L8408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8408) · [Before (L8036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8036)

```diff
-             return XT(null === ID || null === qD ? oD : null !== (DD = qD.allHeightsGrids[ID]) && void 0 !== DD ? DD : {
+             return ss(null === DU || null === BU ? GU : null !== (UU = BU.allHeightsGrids[DU]) && void 0 !== UU ? UU : {
```

#### 568. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8043` → after: `L8415`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8415) · [Before (L8043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8043)

```diff
-             return oT(null !== (DD = qD.heatmapsByInterval[ID]) && void 0 !== DD ? DD : {
+             return hs(null !== (UU = BU.heatmapsByInterval[DU]) && void 0 !== UU ? UU : {
```

#### 569. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8052` → after: `L8424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8424) · [Before (L8052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8052)

```diff
-             return null === ID ? LD : null !== (DD = null === sD || void 0 === sD ? void 0 : sD.allHeightsGrids[ID]) && void 0 !== DD ? DD : {
+             return null === DU ? SU : null !== (UU = null === hU || void 0 === hU ? void 0 : hU.allHeightsGrids[DU]) && void 0 !== UU ? UU : {
```

#### 570. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8058` → after: `L8430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8430) · [Before (L8058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8058)

```diff
-             return null === ID ? XD : null !== (DD = null === sD || void 0 === sD ? void 0 : sD.heatmapsByInterval[ID]) && void 0 !== DD ? DD : {
+             return null === DU ? LU : null !== (UU = null === hU || void 0 === hU ? void 0 : hU.heatmapsByInterval[DU]) && void 0 !== UU ? UU : {
```

#### 571. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8065-L8103` → after: `L8437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8437) · [Before (L8065-L8103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8065-L8103)

```diff
-           }), [XD, sD, ID]), pD = (0, cD.useMemo)((() => hD ? function(DD, ED) {
-             const aD = {};
-             for (const [kD, TD] of Object.entries(DD.values)) {
-               const DD = Number(kD),
-                 vD = {};
-               for (const [aD, kD] of Object.entries(TD)) {
-                 var cD, mD;
-                 const TD = Number(aD);
-                 vD[TD] = LT(kD, null !== (cD = null === (mD = ED.values[DD]) || void 0 === mD ? void 0 : mD[TD]) && void 0 !== cD ? cD : 0)
-               }
-               aD[DD] = vD
-             }
-             return {
-               ...DD,
-               values: aD
-             }
- ... (23 more removed lines; see GitHub link above)
+           }), [LU, hU, DU]), oU = (0, EU.useMemo)((() => JU ? vs(eU, yU) : eU), [JU, eU, yU]), gU = (0, EU.useMemo)((() => JU ? As(tU, kU) : tU), [JU, tU, kU]), mU = (0, EU.useMemo)((() => (0, yH.u)(AU ? (0, yH.x)(gU) : (0, yH.i)(oU))), [AU, gU, oU]), wU = (0, jE.C)(), OU = (0, E … [truncated]
```

#### 572. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8107-L8108` → after: `L8441-L8442`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8441-L8442)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8441-L8442) · [Before (L8107-L8108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8107-L8108)

```diff
-             RH: PD
-           }), cE = KD("Drag to move, Ctrl + scroll to zoom. Drag along the bottom to pick a time into the game."), mE = yD ? KD("Click the view to look around with the mouse and fly with your game movement keys, as in first person. Esc or G lets go of the mouse, F4 shows or hides … [truncated]
+             zI: lU
+           }), Ep = IU("Drag to move, Ctrl + scroll to zoom. Drag along the bottom to pick a time into the game."), cp = AU ? IU("Click the view to look around with the mouse and fly with your game movement keys, as in first person. Esc or G lets go of the mouse, F4 shows or hides … [truncated]
```

#### 573. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8116` → after: `L8450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8450) · [Before (L8116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8116)

```diff
-               children: [(0, QD.jsx)(WD.Y, {
+               children: [(0, xU.jsx)(TU.V, {
```

#### 574. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8122` → after: `L8456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8456) · [Before (L8122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8122)

```diff
-                   hoverInfo: null === kD ? mE : `${KD("Counts only include events recorded with a position.")} ${mE}`,
+                   hoverInfo: null === XU ? cp : `${IU("Counts only include events recorded with a position.")} ${cp}`,
```

#### 575. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8127` → after: `L8461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8461) · [Before (L8127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8127)

```diff
-                 children: [(0, QD.jsx)(WD.Y, {
+                 children: [(0, xU.jsx)(TU.V, {
```

#### 576. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8133` → after: `L8467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8467) · [Before (L8133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8133)

```diff
-                 }), (0, QD.jsx)(WD.Y, {
+                 }), (0, xU.jsx)(TU.V, {
```

#### 577. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8151` → after: `L8485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8485) · [Before (L8151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8151)

```diff
-                 background: null !== (aD = null === bD || void 0 === bD ? void 0 : bD.topDown) && void 0 !== aD ? aD : null,
+                 background: null !== (aU = null === rU || void 0 === rU ? void 0 : rU.topDown) && void 0 !== aU ? aU : null,
```

#### 578. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8153` → after: `L8487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8487) · [Before (L8153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8153)

```diff
-                 getReadout: null === kD ? null : hD ? Nv(KD, fD, YD) : Av(KD, null === ID ? LD : null),
+                 getReadout: null === XU ? null : JU ? nh(IU, eU, yU) : vh(IU, null === DU ? SU : null),
```

#### 579. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8173` → after: `L8507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8507) · [Before (L8173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8173)

```diff
-                   getReadout: null === kD ? null : hD ? Gv(KD, lD, UD) : Pv(KD, null === ID ? rD : null)
+                   getReadout: null === XU ? null : JU ? Mh(IU, tU, kU) : Ah(IU, null === DU ? zU : null)
```

#### 580. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8186` → after: `L8520`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8520) · [Before (L8186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8186)

```diff
-                   left: `calc(${kv}px + 0.5rem)`
+                   left: `calc(${us}px + 0.5rem)`
```

#### 581. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8199-L8200` → after: `L8533-L8534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8533-L8534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8533-L8534) · [Before (L8199-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8199-L8200)

```diff
-                     max: HT.X,
-                     step: HT.X / 20,
+                     max: yH.I,
+                     step: yH.I / 20,
```

#### 582. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8208` → after: `L8542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8542) · [Before (L8208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8208)

```diff
-                   children: [(0, QD.jsx)(yc.d, {
+                   children: [(0, xU.jsx)(iE.b, {
```

#### 583. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8220` → after: `L8554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8554) · [Before (L8220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8220)

```diff
-               children: [(0, QD.jsx)(WD.Y, {
+               children: [(0, xU.jsx)(TU.V, {
```

#### 584. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8225` → after: `L8559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8559) · [Before (L8225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8225)

```diff
-                 children: [(0, QD.jsx)(WD.Y, {
+                 children: [(0, xU.jsx)(TU.V, {
```

#### 585. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8229` → after: `L8563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8563) · [Before (L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8229)

```diff
-                   children: (0, QD.jsx)(wD.e, {
+                   children: (0, xU.jsx)(fU.d, {
```

#### 586. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8239` → after: `L8573`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8573) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8573) · [Before (L8239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8239)

```diff
-                   children: [null === ID ? KD("Whole game") : (kE = ID, TE = qD.intervalSeconds, `${Wv(kE*TE)}\u2013${Wv((kE+1)*TE)}`), null !== ID && (0, QD.jsx)("span", {
+                   children: [null === DU ? IU("Whole game") : (Xp = DU, dp = BU.intervalSeconds, `${Xh(Xp*dp)}\u2013${Xh((Xp+1)*dp)}`), null !== DU && (0, xU.jsx)("span", {
```

#### 587. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8264-L8267` → after: `L8602-L8605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8602-L8605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8602-L8605) · [Before (L8264-L8267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8264-L8267)

```diff
-           let sD = null !== (cD = null === DD || void 0 === DD ? void 0 : DD.lastInterval) && void 0 !== cD ? cD : -1,
-             ID = null !== (mD = null === DD || void 0 === DD ? void 0 : DD.area) && void 0 !== mD ? mD : null,
-             uD = null !== (kD = null === DD || void 0 === DD ? void 0 : DD.jE) && void 0 !== kD ? kD : 1 / 0,
-             yD = null !== (TD = null === DD || void 0 === DD ? void 0 : DD.VE) && void 0 !== TD ? TD : -1 / 0;
+           let hU = null !== (EU = null === UU || void 0 === UU ? void 0 : UU.lastInterval) && void 0 !== EU ? EU : -1,
+             DU = null !== (cU = null === UU || void 0 === UU ? void 0 : UU.area) && void 0 !== cU ? cU : null,
+             vU = null !== (XU = null === UU || void 0 === UU ? void 0 : UU.xc) && void 0 !== XU ? XU : 1 / 0,
+             AU = null !== (dU = null === UU || void 0 === UU ? void 0 : UU.zc) && void 0 !== dU ? dU : -1 / 0;
```

#### 588. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8271` → after: `L8609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8609) · [Before (L8271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8271)

```diff
-               ED = (0, HT.Y)(CD);
+               pU = (0, yH.J)(MU);
```

#### 589. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8274` → after: `L8612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8612) · [Before (L8274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8274)

```diff
-             ID = null === ID ? aD : RT(ID, aD), uD = Math.min(uD, CD.min[1]), yD = Math.max(yD, CD.max[1])
+             DU = null === DU ? aU : Hs(DU, aU), vU = Math.min(vU, MU.min[1]), AU = Math.max(AU, MU.max[1])
```

#### 590. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8282-L8283` → after: `L8620-L8621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8620-L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8620-L8621) · [Before (L8282-L8283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8282-L8283)

```diff
-             jE: uD,
-             VE: yD
+             xc: vU,
+             zc: AU
```

#### 591. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8288-L8290` → after: `L8626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8626) · [Before (L8288-L8290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8288-L8290)

```diff
-           const mD = function(DD, ED) {
-             return zv(null, DD, ED)
-           }(DD, ED);
+           const cU = xh(UU, pU);
```

#### 592. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8300` → after: `L8636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8636) · [Before (L8300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8300)

```diff
-             lastInterval: null === cD ? kD : Math.min(kD, cD - 1),
+             lastInterval: null === EU ? XU : Math.min(XU, EU - 1),
```

#### 593. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8302-L8303` → after: `L8638-L8639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8638-L8639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8638-L8639) · [Before (L8302-L8303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8302-L8303)

```diff
-             jE: Math.min(mD.jE, aD.jE),
-             VE: Math.max(mD.VE, aD.VE)
+             xc: Math.min(cU.xc, aU.xc),
+             zc: Math.max(cU.zc, aU.zc)
```

#### 594. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8323` → after: `L8753`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8753) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8753)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8753) · [Before (L8323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8323)

```diff
-           } = (0, FD.H)(), {
+           } = (0, KU.J)(), {
```

#### 595. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8326` → after: `L8756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8756) · [Before (L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8326)

```diff
-           } = (0, jD.d)(), [uD, yD] = (0, cD.useState)(null), [SD, CD] = (0, cD.useState)(null), VD = (0, kc.d)((() => iD.c.getGamePlayerHeatmap(sD, mD.gameAnalyticsId).then((DD => DD.heatmapsByCategory))), [sD, mD.gameAnalyticsId], !ID, "Failed to load player heatmaps"), eD = (0 … [truncated]
+           } = (0, VU.d)(), [vU, AU] = (0, EU.useState)(null), [nU, MU] = (0, EU.useState)(null), bU = (0, zE.e)((() => eU.d.getGamePlayerHeatmap(hU, cU.gameAnalyticsId).then((UU => UU.heatmapsByCategory))), [hU, cU.gameAnalyticsId], !DU, "Failed to load player heatmaps"), CU = (0 … [truncated]
```

#### 596. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8333-L8483` → after: `L8763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8763) · [Before (L8333-L8483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8333-L8483)

```diff
-           } = function(DD, ED) {
-             const {
-               userContext: aD,
-               isUserContextUpdating: mD
-             } = (0, jD.d)(), [kD, TD] = (0, cD.useState)({
-               gameCategoryId: null,
-               timeline: null,
-               progress: "loading",
-               loadedUntil: 0
-             });
-             return (0, cD.useEffect)((() => {
-               if (mD) return;
-               if (null === ED) return void TD({
-                 gameCategoryId: null,
-                 timeline: null,
-                 progress: "loading",
- ... (135 more removed lines; see GitHub link above)
+           } = Yh(cU.gameAnalyticsId, vU), qU = (0, zE.c)(bU), lU = (0, EU.useMemo)((() => "loaded" === bU.status ? as(bU.data) : []), [bU]), RU = (0, EU.useMemo)((() => {
```

#### 597. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8485-L8488` → after: `L8765-L8766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8765-L8766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8765-L8766) · [Before (L8485-L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8485-L8488)

```diff
-             if (void 0 === aD || null === ED.eventValue) return null !== (cD = null === aD || void 0 === aD ? void 0 : aD.name) && void 0 !== cD ? cD : null;
-             const mD = aD.values.find((DD => DD.eventValue === ED.eventValue));
-             return void 0 === mD ? null : `${aD.eventType}: ${mD.label}`
-           }(ND, SD), KD = (0, cD.useMemo)((() => {
+             return Us(null !== (UU = null === rU || void 0 === rU ? void 0 : rU.events) && void 0 !== UU ? UU : [], sU("general:default"))
+           }), [rU, sU]), FU = (0, EU.useMemo)((() => null === rU || null === nU ? null : Xs(rU.events, nU)), [rU, nU]), PU = null === nU || null === FU ? null : ps(RU, nU), IU = (0, EU.useMemo)((() => {
```

#### 598. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8496` → after: `L8774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8774) · [Before (L8496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8496)

```diff
-           }), [tD, GD, bD, WD, MD]), HD = KD !== WD && "error" === WD.status, [rD, qD] = (0, cD.useState)(null), [BD, JD] = (0, cD.useState)(!1), [RD, XD] = (0, cD.useState)(!1), [oD, LD] = (0, cD.useState)(HT.b), [xD, zD] = (0, cD.useState)({
+           }), [PU, FU, rU, TU, WU]), ZU = IU !== TU && "error" === TU.status, [zU, BU] = (0, EU.useState)(null), [uU, YU] = (0, EU.useState)(!1), [NU, LU] = (0, EU.useState)(!1), [GU, SU] = (0, EU.useState)(yH.d), [iU, jU] = (0, EU.useState)({
```

#### 599. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8523-L8533` → after: `L8801-L8802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8801-L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8801-L8802) · [Before (L8523-L8533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8523-L8533)

```diff
-             const aD = function(DD, ED) {
-                 const aD = DD.gameCategory;
-                 return null !== aD && ED.includes(aD) ? {
-                   gameCategoryId: aD,
-                   event: null === DD.eventType ? null : {
-                     eventType: DD.eventType,
-                     eventValue: DD.eventValue
-                   }
-                 } : null
-               }(DD.selection, PD.map((DD => DD.gameCategoryId))),
-               cD = null !== (ED = null === aD || void 0 === aD ? void 0 : aD.event) && void 0 !== ED ? ED : null;
+             const aU = nH(UU.selection, lU.map((UU => UU.gameCategoryId))),
+               EU = null !== (pU = null === aU || void 0 === aU ? void 0 : aU.event) && void 0 !== pU ? pU : null;
```

#### 600. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8537-L8538` → after: `L8806-L8807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8806-L8807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8806-L8807) · [Before (L8537-L8538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8537-L8538)

```diff
-             dD = null !== (ED = PD.find((DD => DD.gameCategoryId === uD))) && void 0 !== ED ? ED : null,
-             DE = (0, cD.useMemo)((() => null === dD || null === tD || null === GD ? dD : {
+             OU = null !== (pU = lU.find((UU => UU.gameCategoryId === vU))) && void 0 !== pU ? pU : null,
+             Up = (0, EU.useMemo)((() => null === OU || null === PU || null === FU ? OU : {
```

#### 601. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8585` → after: `L8854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8854) · [Before (L8585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8585)

```diff
-                 }), Promise.all([aD.e(103), aD.e(102), aD.e(178)]).then((() => aD(44027))).then((ED => {
+                 }), Promise.all([aU.e(103), aU.e(102), aU.e(178)]).then((() => aU(44258))).then((pU => {
```

#### 602. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8611` → after: `L8880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8880) · [Before (L8611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8611)

```diff
-         var Uv = aD(44);
+         var Gh = aU(43);
```

#### 603. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8614` → after: `L8883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8883) · [Before (L8614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8614)

```diff
-           return `studioEventFlow:${DD}`
+           return `studioEventFlow:${UU}`
```

#### 604. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8619` → after: `L8888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8888) · [Before (L8619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8619)

```diff
-           const aD = Uv.h.getItem(pv(DD));
+           const aU = Gh.g.getItem(Sh(UU));
```

#### 605. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8621` → after: `L8890-L8894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8890-L8894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8890-L8894) · [Before (L8621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8621)

```diff
-           return null !== (ED = wm(JSON.stringify(aD), (DD => DD)).shape) && void 0 !== ED ? ED : Cm
+           return null !== (pU = DX(JSON.stringify(aU), (UU => UU)).shape) && void 0 !== pU ? pU : Oc
+         }
+ 
+         function jh(UU, pU) {
+           0 !== pU.nodes.length ? Gh.g.setItem(Sh(UU), pU) : Gh.g.removeItem(Sh(UU))
```

#### 606. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8634-L8636` → after: `L8907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8907) · [Before (L8634-L8636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8634-L8636)

```diff
-             ! function(DD, ED) {
-               0 !== ED.nodes.length ? Uv.h.setItem(pv(DD), ED) : Uv.h.removeItem(pv(DD))
-             }(ED.gameAnalyticsId, ED.shape)
+             jh(pU.gameAnalyticsId, pU.shape)
```

#### 607. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8641` → after: `L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8912) · [Before (L8641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8641)

```diff
-               return aD === ED.shape ? ED : {
+               return aU === pU.shape ? pU : {
```

#### 608. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8667` → after: `L8938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8938) · [Before (L8667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8667)

```diff
-           } = (0, FD.H)(), yD = (0, cD.useCallback)((DD => Xm(DD, uD)), [uD]), {
+           } = (0, KU.J)(), AU = (0, EU.useCallback)((UU => zX(UU, vU)), [vU]), {
```

#### 609. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8670` → after: `L8941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8941) · [Before (L8670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8670)

```diff
-           } = (0, jD.d)(), VD = !CD, [eD, bD] = (0, cD.useState)(Ov), [wD, MD] = (0, cD.useState)(om), [AD, PD] = (0, cD.useState)(om), [ND, GD] = (0, cD.useState)(null), [tD, KD] = (0, cD.useState)(null), [HD, rD] = Zv(TD.gameAnalyticsId), [qD, BD] = (0, cD.useState)(om), [JD, X … [truncated]
+           } = (0, VU.d)(), bU = !MU, [CU, rU] = (0, EU.useState)(Qh), [fU, WU] = (0, EU.useState)(BX), [qU, lU] = (0, EU.useState)(BX), [RU, FU] = (0, EU.useState)(null), [PU, IU] = (0, EU.useState)(null), [ZU, zU] = eh(dU.gameAnalyticsId), [BU, uU] = (0, EU.useState)(BX), [YU, N … [truncated]
```

#### 610. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8673` → after: `L8944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8944) · [Before (L8673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8673)

```diff
-           })))), [TD.gameAnalyticsId, eD], VD, "Failed to load absolute game event timings"), EE = (0, kc.d)((() => iD.c.getGameEventTimingsRelative(SD, TD.gameAnalyticsId).then((DD => DD.eventTimings))), [TD.gameAnalyticsId], VD, "Failed to load relative game event timings"), aE … [truncated]
+           })))), [dU.gameAnalyticsId, CU], bU, "Failed to load absolute game event timings"), pp = (0, zE.e)((() => eU.d.getGameEventTimingsRelative(nU, dU.gameAnalyticsId).then((UU => UU.eventTimings))), [dU.gameAnalyticsId], bU, "Failed to load relative game event timings"), ap … [truncated]
```

#### 611. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8717-L8720` → after: `L8988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R8988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L8988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L8988) · [Before (L8717-L8720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8717-L8720)

```diff
-               cD = null === ED.bars || aD ? null : function(DD, ED) {
-                 const aD = cT(DD, ED);
-                 return null === aD ? null : [aD, DD.eventType]
-               }(DD.selection, ED.bars.data);
+               EU = null === pU.bars || aU ? null : vH(UU.selection, pU.bars.data);
```

#### 612. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8745` → after: `L9013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9013) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9013) · [Before (L8745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8745)

```diff
-             vE = null !== hD && hD.answerId === ID ? hD : null,
+             Hp = null !== JU && JU.answerId === DU ? JU : null,
```

#### 613. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8747` → after: `L9015`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9015) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9015) · [Before (L8747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8747)

```diff
-             sE = NT(null !== (ED = null === nE || void 0 === nE ? void 0 : nE.absolute) && void 0 !== ED ? ED : null, ND),
+             hp = eH(null !== (pU = null === sp || void 0 === sp ? void 0 : sp.absolute) && void 0 !== pU ? pU : null, RU),
```

#### 614. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8749` → after: `L9017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9017) · [Before (L8749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8749)

```diff
-               events: null !== (aD = null === nE || void 0 === nE ? void 0 : nE.absolute) && void 0 !== aD ? aD : null,
+               events: null !== (aU = null === sp || void 0 === sp ? void 0 : sp.absolute) && void 0 !== aU ? aU : null,
```

#### 615. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8755` → after: `L9023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9023) · [Before (L8755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8755)

```diff
-               iK: DD => {
+               uF: UU => {
```

#### 616. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8770` → after: `L9038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9038) · [Before (L8770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8770)

```diff
-               const mD = null !== (ED = null === (aD = nE.absolute[DD.gameCategory]) || void 0 === aD || null === (cD = aD[DD.eventType]) || void 0 === cD ? void 0 : cD[DD.eventValue]) && void 0 !== ED ? ED : [],
+               const cU = null !== (pU = null === (aU = sp.absolute[UU.gameCategory]) || void 0 === aU || null === (EU = aU[UU.eventType]) || void 0 === EU ? void 0 : EU[UU.eventValue]) && void 0 !== pU ? pU : [],
```

#### 617. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8786` → after: `L9054`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9054) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9054) · [Before (L8786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8786)

```diff
-                   return null !== (ED = kD.get(aD)) && void 0 !== ED ? ED : 0
+                   return null !== (pU = XU.get(aU)) && void 0 !== pU ? pU : 0
```

#### 618. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8788` → after: `L9056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9056) · [Before (L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8788)

```diff
-                 RH: () => {
+                 zI: () => {
```

#### 619. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8802` → after: `L9070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9070) · [Before (L8802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8802)

```diff
-               iK: DD => {
+               uF: UU => {
```

#### 620. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8808` → after: `L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9076) · [Before (L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8808)

```diff
-               const mD = null !== (ED = null === SE || void 0 === SE || null === (aD = SE[DD.gameCategory]) || void 0 === aD || null === (cD = aD[DD.eventType]) || void 0 === cD ? void 0 : cD[DD.eventValue]) && void 0 !== ED ? ED : null;
+               const cU = null !== (pU = null === np || void 0 === np || null === (aU = np[UU.gameCategory]) || void 0 === aU || null === (EU = aU[UU.eventType]) || void 0 === EU ? void 0 : EU[UU.eventValue]) && void 0 !== pU ? pU : null;
```

#### 621. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8812-L8813` → after: `L9080-L9081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9080-L9081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9080-L9081) · [Before (L8812-L8813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8812-L8813)

```diff
-                 curve: null === mD ? null : (0, kE.cb)(mD.eventCounts, mD.maxBucketMinute),
-                 RH: () => {
+                 curve: null === cU ? null : (0, dp.U)(cU.eventCounts, cU.maxBucketMinute),
+                 zI: () => {
```

#### 622. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8841` → after: `L9109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9109) · [Before (L8841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8841)

```diff
-                       formatValue: sD.I,
+                       formatValue: hU.H,
```

#### 623. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8845` → after: `L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9113) · [Before (L8845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8845)

```diff
-                       openedId: null !== (mD = null === fD || void 0 === fD ? void 0 : fD.id) && void 0 !== mD ? mD : 0
+                       openedId: null !== (cU = null === QU || void 0 === QU ? void 0 : QU.id) && void 0 !== cU ? cU : 0
```

#### 624. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8857` → after: `L9125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9125) · [Before (L8857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8857)

```diff
-                       formatValue: sD.I,
+                       formatValue: hU.H,
```

#### 625. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8861` → after: `L9129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9129) · [Before (L8861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8861)

```diff
-                       openedId: null !== (kD = null === fD || void 0 === fD ? void 0 : fD.id) && void 0 !== kD ? kD : 0
+                       openedId: null !== (XU = null === QU || void 0 === QU ? void 0 : QU.id) && void 0 !== XU ? XU : 0
```

#### 626. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8876` → after: `L9144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9144) · [Before (L8876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8876)

```diff
-                       formatValue: sD.I,
+                       formatValue: hU.H,
```

#### 627. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8878` → after: `L9146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9146) · [Before (L8878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8878)

```diff
-                       headerActions: RD.map((DD => (0, QD.jsx)(WD.Y, {
+                       headerActions: LU.map((UU => (0, xU.jsx)(TU.V, {
```

#### 628. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8939-L8940` → after: `L9207-L9208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9207-L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9207-L9208) · [Before (L8939-L8940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8939-L8940)

```diff
-         var En = aD(1546),
-           an = aD(5024);
+         var yh = aU(1572),
+           kh = aU(5157);
```

#### 629. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L8990` → after: `L9258`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9258) · [Before (L8990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L8990)

```diff
-               return -1 === ED ? DD : {
+               return -1 === pU ? UU : {
```

#### 630. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9004` → after: `L9272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9272) · [Before (L9004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9004)

```diff
-             text: In(null !== (cD = aD[2]) && void 0 !== cD ? cD : ""),
+             text: aD(null !== (EU = aU[2]) && void 0 !== EU ? EU : ""),
```

#### 631. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9019` → after: `L9287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9287) · [Before (L9019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9019)

```diff
-           return ED === DD.length || ED > 0 && !/\s/.test(DD[ED - 1]) ? DD : DD.slice(0, ED).trimEnd()
+           return pU === UU.length || pU > 0 && !/\s/.test(UU[pU - 1]) ? UU : UU.slice(0, pU).trimEnd()
```

#### 632. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9037` → after: `L9305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9305) · [Before (L9037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9037)

```diff
-           return null !== (ED = null === (aD = cn.find((DD => DD.matches.test(cD)))) || void 0 === aD ? void 0 : aD.key) && void 0 !== ED ? ED : null
+           return null !== (pU = null === (aU = oh.find((UU => UU.matches.test(EU)))) || void 0 === aU ? void 0 : aU.key) && void 0 !== pU ? pU : null
```

#### 633. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9046` → after: `L9314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9314) · [Before (L9046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9046)

```diff
-             const mD = null !== (cD = DD[aD - 1]) && void 0 !== cD ? cD : "",
+             const cU = null !== (EU = UU[aU - 1]) && void 0 !== EU ? EU : "",
```

#### 634. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9051-L9052` → after: `L9319-L9356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9319-L9356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9319-L9356) · [Before (L9051-L9052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9051-L9052)

```diff
-         var bn = aD(10296),
-           Wn = aD(10312);
+ 
+         function vD(UU) {
+           const pU = [],
+             aU = new Map,
+             EU = new Set;
+           let cU = null,
+             XU = null,
+             dU = !1;
+           const HU = UU.split(/\r?\n/);
+           for (const [DU, vU] of HU.entries()) {
+             ED.test(vU) && (dU = !dU && cD(HU, DU, HU.length));
+             const UU = dU ? null : pD(vU),
+               AU = null !== UU && (null === XU || UU.style === XU || dD.has(XD(UU.text))),
+               nU = null !== UU && AU ? HD(UU.text) : null;
+             var sU;
+             if (null !== UU && mh(UU.text)) cU = null !== (sU = aU.get("fixFirst")) && void 0 !== sU ? sU : [], aU.set("fixFirst", cU), cU.push(vU);
+ ... (22 more added lines; see GitHub link above)
```

#### 635. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9074` → after: `L9378`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9378) · [Before (L9074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9074)

```diff
-           return null === DD || void 0 === DD ? Nn : Hn(DD / Pn, 1)
+           return null === UU || void 0 === UU ? CD : WD(UU / bD, 1)
```

#### 636. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9079` → after: `L9383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9383) · [Before (L9079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9079)

```diff
-           return null !== DD && void 0 !== DD && Number.isFinite(DD) ? `${Hn(DD,ED)}%` : Nn
+           return null !== UU && void 0 !== UU && Number.isFinite(UU) ? `${WD(UU,pU)}%` : CD
```

#### 637. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9085` → after: `L9389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9389) · [Before (L9085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9085)

```diff
-           return `${aD>0?"+":""}${aD}%`
+           return `${aU>0?"+":""}${aU}%`
```

#### 638. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9117-L9118` → after: `L9421-L9422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9421-L9422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9421-L9422) · [Before (L9117-L9118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9117-L9118)

```diff
-           const mD = void 0 === aD.note ? "" : ` (${aD.note})`;
-           if (cD >= tn) return `better, ${Hn(cD,cD<10?1:0)} times the median${mD}`;
+           const cU = void 0 === aU.note ? "" : ` (${aU.note})`;
+           if (EU >= TD) return `better, ${WD(EU,EU<10?1:0)} times the median${cU}`;
```

#### 639. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9120` → after: `L9424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9424) · [Before (L9120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9120)

```diff
-           return cD > 1 ? `better, ${kD}% ${aD.more}${mD}` : `worse, ${kD}% ${aD.less}${mD}`
+           return EU > 1 ? `better, ${XU}% ${aU.more}${cU}` : `worse, ${XU}% ${aU.less}${cU}`
```

#### 640. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9135` → after: `L9439`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9439) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9439) · [Before (L9135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9135)

```diff
-           return ED === Nn ? `median custom game: ${DD}` : `median custom game: ${DD}; this game is ${ED}`
+           return pU === CD ? `median custom game: ${UU}` : `median custom game: ${UU}; this game is ${pU}`
```

#### 641. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9141` → after: `L9445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9445) · [Before (L9141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9141)

```diff
-           return DD.length <= 1 ? null !== (ED = DD[0]) && void 0 !== ED ? ED : "" : `${DD.slice(0,-1).join(", ")} ${aD} ${DD[DD.length-1]}`
+           return UU.length <= 1 ? null !== (pU = UU[0]) && void 0 !== pU ? pU : "" : `${UU.slice(0,-1).join(", ")} ${aU} ${UU[UU.length-1]}`
```

#### 642. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9145` → after: `L9449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9449) · [Before (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9145)

```diff
-           return ED ? `(${DD})` : `[[${DD}]]`
+           return pU ? `(${UU})` : `[[${UU}]]`
```

#### 643. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9149` → after: `L9453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9453) · [Before (L9149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9149)

```diff
-           return 1 === DD ? "day" : `${DD} days`
+           return 1 === UU ? "day" : `${UU} days`
```

#### 644. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9161` → after: `L9465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9465) · [Before (L9161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9161)

```diff
-           return "" === ED ? DD : `${DD}: ${ED}`
+           return "" === pU ? UU : `${UU}: ${pU}`
```

#### 645. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9165` → after: `L9469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9469) · [Before (L9165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9165)

```diff
-           const aD = DD => `| ${DD.map((DD=>DD.replace(/\|/g,"\\|").replace(/[\r\n]+/g," "))).join(" | ")} |`;
+           const aU = UU => `| ${UU.map((UU=>UU.replace(/\|/g,"\\|").replace(/[\r\n]+/g," "))).join(" | ")} |`;
```

#### 646. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9190` → after: `L9494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9494) · [Before (L9190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9190)

```diff
-           return (ED ? On : Zn)[DD]
+           return (pU ? jD : iD)[UU]
```

#### 647. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9194` → after: `L9498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9498) · [Before (L9194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9194)

```diff
-           as = {
+           JD = {
```

#### 648. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9201` → after: `L9505-L9509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9505-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9505-L9509) · [Before (L9201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9201)

```diff
-           return 100 === ED ? null : as[Kn((100 - DD) / (100 - ED), !1)]
+           return 0 === pU ? null : JD[fD(UU / pU)]
+         }
+ 
+         function kD(UU, pU) {
+           return 100 === pU ? null : JD[fD((100 - UU) / (100 - pU), !1)]
```

#### 649. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9208` → after: `L9516`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9516) · [Before (L9208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9208)

```diff
-           return 0 === ED ? "under 1 in 10" : `${Math.min(ED,9)} in 10`
+           return 0 === pU ? "under 1 in 10" : `${Math.min(pU,9)} in 10`
```

#### 650. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9216-L9218` → after: `L9524-L9526`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9524-L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9524-L9526) · [Before (L9216-L9218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9216-L9218)

```diff
-           return cD.value === cD.median === ("okay" === aD) ? cD : {
-             value: `${Math.round(DD)}%`,
-             median: `${Math.round(ED)}%`
+           return EU.value === EU.median === ("okay" === aU) ? EU : {
+             value: `${Math.round(UU)}%`,
+             median: `${Math.round(pU)}%`
```

#### 651. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9223-L9234` → after: `L9530-L9550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9530-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9530-L9550) · [Before (L9223-L9234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9223-L9234)

```diff
-         function vs(DD) {
-           var ED, aD, cD, mD, kD, TD, vD, nD, sD, ID, uD, yD, SD;
-           const CD = null !== (ED = null === (aD = DD.stats) || void 0 === aD ? void 0 : aD.sessionDurationHistogram) && void 0 !== ED ? ED : null,
-             FD = null === CD ? null : (0, kE.cb)(CD.sessionCounts, CD.maxBucketMinute),
-             jD = null === FD ? null : (0, kE.i)(FD),
-             VD = null !== (cD = null === (mD = DD.baseline) || void 0 === mD ? void 0 : mD.dropoffCurve) && void 0 !== cD ? cD : null,
-             eD = null === VD ? null : Wa(VD),
-             bD = null !== (kD = null === jD || void 0 === jD ? void 0 : jD.percentStayedSessions) && void 0 !== kD ? kD : null,
-             WD = null !== (TD = null === eD || void 0 === eD ? void 0 : eD.percentStayedSessions.p50) && void 0 !== TD ? TD : null,
-             wD = null !== (vD = null === jD || void 0 === jD ? void 0 : jD.percentLongSessions) && void 0 !== vD ? vD : null,
-             MD = null !== (nD = null === eD || void 0 === eD ? void 0 : eD.percentLongSessions.p50) && void 0 !== nD ? nD : null,
-             AD = null !== (sD = null === FD || void 0 === FD ? void 0 : FD.totalSessions) && void 0 !== sD ? sD : 0,
+         function mD(UU, pU, aU) {
+           const EU = UU.toFixed(1) === pU.toFixed(1) === ("okay" === aU) ? 1 : 2;
+           return {
+             value: String(Number(UU.toFixed(EU))),
+             median: String(Number(pU.toFixed(EU)))
+           }
+         }
+         const wD = "Typical Bloxd game";
+ 
+         function OD(UU) {
+           var pU, aU, EU, cU, XU, dU, HU, sU, hU, DU, vU, AU, nU;
+           const MU = null !== (pU = null === (aU = UU.stats) || void 0 === aU ? void 0 : aU.sessionDurationHistogram) && void 0 !== pU ? pU : null,
+             KU = null === MU ? null : (0, dp.U)(MU.sessionCounts, MU.maxBucketMinute),
+             VU = null === KU ? null : (0, dp.k)(KU),
+             bU = null !== (EU = null === (cU = UU.baseline) || void 0 === cU ? void 0 : cU.dropoffCurve) && void 0 !== EU ? EU : null,
+             CU = null === bU ? null : Sa(bU),
+ ... (5 more added lines; see GitHub link above)
```

#### 652. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9243` → after: `L9559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9559) · [Before (L9243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9243)

```diff
-                 reason: `${(0,fk.d)(ED.value)} still playing after ${kE.m} min`,
+                 reason: `${(0,kd.e)(pU.value)} still playing after ${dp.n} min`,
```

#### 653. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9259` → after: `L9575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9575) · [Before (L9259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9259)

```diff
-                 reason: `${(0,fk.d)(mD.value)} who passed ${kE.m} min reached ${kE.h} min`,
+                 reason: `${(0,kd.e)(cU.value)} who passed ${dp.n} min reached ${dp.g} min`,
```

#### 654. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9261` → after: `L9577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9577) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9577) · [Before (L9261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9261)

```diff
-                 statKeys: (null !== (ND = null === (GD = DD.flow) || void 0 === GD ? void 0 : GD.edges.length) && void 0 !== ND ? ND : 0) > 0 ? ["playersStillPlaying", "eventFlow"] : ["playersStillPlaying"]
+                 statKeys: (null !== (RU = null === (FU = UU.flow) || void 0 === FU ? void 0 : FU.edges.length) && void 0 !== RU ? RU : 0) > 0 ? ["playersStillPlaying", "eventFlow"] : ["playersStillPlaying"]
```

#### 655. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9265-L9270` → after: `L9581-L9584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9581-L9584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9581-L9584) · [Before (L9265-L9270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9265-L9270)

```diff
-           const tD = null === DD.stats ? null : (0, kE.S)(DD.stats.rankingWindow).sessionsPerPlayer,
-             KD = null !== (ID = null === (uD = DD.baseline) || void 0 === uD ? void 0 : uD.rankingWindow.sessionsPerPlayer.p50) && void 0 !== ID ? ID : null;
-           if (null !== tD && null !== KD && (null !== (yD = null === (SD = DD.stats) || void 0 === SD ? void 0 : SD.rankingWindow.uniquePlayers) && void 0 !== yD ? yD : 0) >= Ds) {
-             const DD = function(DD, ED) {
-               return 0 === ED ? null : as[Kn(DD / ED)]
-             }(tD, KD);
+           const PU = null === UU.stats ? null : (0, dp.N)(UU.stats.rankingWindow).sessionsPerPlayer,
+             IU = null !== (DU = null === (vU = UU.baseline) || void 0 === vU ? void 0 : vU.rankingWindow.sessionsPerPlayer.p50) && void 0 !== DU ? DU : null;
+           if (null !== PU && null !== IU && (null !== (AU = null === (nU = UU.stats) || void 0 === nU ? void 0 : nU.rankingWindow.uniquePlayers) && void 0 !== AU ? AU : 0) >= QD) {
+             const UU = yD(PU, IU);
```

#### 656. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9272-L9278` → after: `L9586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9586) · [Before (L9272-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9272-L9278)

```diff
-               const ED = function(DD, ED, aD) {
-                 const cD = DD.toFixed(1) === ED.toFixed(1) === ("okay" === aD) ? 1 : 2;
-                 return {
-                   value: String(Number(DD.toFixed(cD))),
-                   median: String(Number(ED.toFixed(cD)))
-                 }
-               }(tD, KD, DD);
+               const pU = mD(PU, IU, UU);
```

#### 657. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9282` → after: `L9590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9590) · [Before (L9282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9282)

```diff
-                 reason: `Each player played ${ED.value} ${"1"===ED.value?"time":"times"}`,
+                 reason: `Each player played ${pU.value} ${"1"===pU.value?"time":"times"}`,
```

#### 658. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9294` → after: `L9602-L9608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9602-L9608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9602-L9608) · [Before (L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9294)

```diff
-         var ss = aD(10298);
+ 
+         function pv(UU) {
+           let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+           if (0 === UU.length) return null;
+           return `Above your answer, Studio shows me its own rating of each stage of my game against a typical Bloxd game: ${UU.map((UU=>`${Uv(UU.key)}: ${eD(UU.verdict,pU)} (${UU.reason}; typical Bloxd game: ${UU.typical})`)).join("; ")}. Your answer must agree with them: a stag … [truncated]
+         }
+         var av = aU(10379);
```

#### 659. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9330-L9331` → after: `L9644-L9645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9644-L9645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9644-L9645) · [Before (L9330-L9331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9330-L9331)

```diff
-           Fs = `(?:(?!\\b(?:${ys})\\b|\\.\\s|[!?;\\n]).)`,
-           Vs = new RegExp(`\\b(${ys})\\b(${Fs}{0,79}?(?![\\w.-]\`?-?\\d[\\d,]*(?:\\.\\d+)?\`?(?:\\s?%|\\s*[a-z]+)?\\s*(?:\u2192|->))${Fs})(\\bfrom\\s+${Ss}${Cs}\\s+to\\s+|${Ss}${Cs}\\s*(?:\u2192|->)\\s*)${Ss}(?=${Cs})`, "gi"),
+           sv = `(?:(?!\\b(?:${Xv})\\b|\\.\\s|[!?;\\n]).)`,
+           hv = new RegExp(`\\b(${Xv})\\b(${sv}{0,79}?(?![\\w.-]\`?-?\\d[\\d,]*(?:\\.\\d+)?\`?(?:\\s?%|\\s*[a-z]+)?\\s*(?:\u2192|->))${sv})(\\bfrom\\s+${dv}${Hv}\\s+to\\s+|${dv}${Hv}\\s*(?:\u2192|->)\\s*)${dv}(?=${Hv})`, "gi"),
```

#### 660. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9425` → after: `L9739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9739) · [Before (L9425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9425)

```diff
-           const ED = (null !== DD && void 0 !== DD ? DD : "").trim().toLowerCase();
+           const pU = (null !== UU && void 0 !== UU ? UU : "").trim().toLowerCase();
```

#### 661. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9451` → after: `L9769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9769) · [Before (L9451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9451)

```diff
-           return Object.hasOwn(Is, aD) ? ED ? Ns(Is[aD], DD) : DD : Object.hasOwn(us, aD) ? ED ? DD : Ns(us[aD], DD) : null
+           return Object.hasOwn(Ev, aU) ? pU ? Cv(Ev[aU], UU) : UU : Object.hasOwn(cv, aU) ? pU ? UU : Cv(cv[aU], UU) : null
```

#### 662. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9453` → after: `L9771`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9771) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9771) · [Before (L9453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9453)

```diff
-         var ts = aD(10310);
+         var Tv = aU(10399);
```

#### 663. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9456-L9458` → after: `L9774-L9776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9774-L9776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9774-L9776) · [Before (L9456-L9458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9456-L9458)

```diff
-           Qs = new RegExp(`^((?:(?![.!?;\\n]\\s|[.!?;\\n]$)[^\\d\\n]){0,60}?)(?:\\bfrom\\s+${Ks}${Hs}\\s+to\\s+|${Ks}${Hs}\\s*(?:\u2192|->)\\s*)${Ks}${Hs}`, "i"),
-           rs = new RegExp(`^((?:(?![.!?;\\n]\\s|[.!?;\\n]$)[^\\d\\n]){0,40}?)\\bto\\s+${Ks}${Hs}`, "i"),
-           qs = new RegExp(`^[*_\`]*\\s*[=:]\\s*${Ks}`),
+           qv = new RegExp(`^((?:(?![.!?;\\n]\\s|[.!?;\\n]$)[^\\d\\n]){0,60}?)(?:\\bfrom\\s+${fv}${Wv}\\s+to\\s+|${fv}${Wv}\\s*(?:\u2192|->)\\s*)${fv}${Wv}`, "i"),
+           lv = new RegExp(`^((?:(?![.!?;\\n]\\s|[.!?;\\n]$)[^\\d\\n]){0,40}?)\\bto\\s+${fv}${Wv}`, "i"),
+           Rv = new RegExp(`^[*_\`]*\\s*[=:]\\s*${fv}`),
```

#### 664. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9462` → after: `L9780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9780) · [Before (L9462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9462)

```diff
-           return (0, lk.g)(DD, /(?:[A-Z][A-Z0-9]*_[A-Z0-9_]+|[a-z]+[A-Z]\w*)(?![\w$])/, (0, lk.j)("\\w$")).length > 0
+           return (0, od.e)(UU, /(?:[A-Z][A-Z0-9]*_[A-Z0-9_]+|[a-z]+[A-Z]\w*)(?![\w$])/, (0, od.l)("\\w$")).length > 0
```

#### 665. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9470` → after: `L9788`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9788) · [Before (L9470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9470)

```diff
-           return Number.isFinite(ED) ? ED : null
+           return Number.isFinite(pU) ? pU : null
```

#### 666. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9476` → after: `L9794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9794) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9794) · [Before (L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9476)

```diff
-             aD = (0, ts.d)(DD.constants);
+             aU = (0, Tv.c)(UU.constants);
```

#### 667. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9478` → after: `L9796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9796) · [Before (L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9478)

```diff
-             const DD = void 0 === cD.usedIn ? null : (0, ss.b)(cD.name, cD.usedIn, cD.value);
+             const UU = void 0 === EU.usedIn ? null : (0, av.e)(EU.name, EU.usedIn, EU.value);
```

#### 668. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9480` → after: `L9798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9798) · [Before (L9480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9480)

```diff
-             const mD = (0, ts.t)(cD.value),
+             const cU = (0, Tv.y)(EU.value),
```

#### 669. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9487` → after: `L9805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9805) · [Before (L9487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9487)

```diff
-             const TD = (0, ts.w)(cD.name, aD);
+             const dU = (0, Tv.F)(EU.name, aU);
```

#### 670. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9514` → after: `L9832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9832) · [Before (L9514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9514)

```diff
-             const [ED, , aD, mD, vD, nD, sD, ID] = kD, uD = [null !== mD && void 0 !== mD ? mD : nD, ID].join(" ");
+             const [pU, , aU, cU, HU, sU, hU, DU] = XU, vU = [null !== cU && void 0 !== cU ? cU : sU, DU].join(" ");
```

#### 671. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9516-L9519` → after: `L9834-L9835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9834-L9835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9834-L9835) · [Before (L9516-L9519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9516-L9519)

```diff
-             const yD = function(DD, ED, aD, cD) {
-                 return null === DD || null === aD ? null : As(DD, ED, aD, cD)
-               }(xs(null !== (TD = null !== aD && void 0 !== aD ? aD : vD) && void 0 !== TD ? TD : ""), null !== mD && void 0 !== mD ? mD : nD, xs(sD), ID),
-               SD = cD + ED.length - (Ps(ID) ? 0 : (null !== ID && void 0 !== ID ? ID : "").length);
+             const AU = Vv(zv(null !== (dU = null !== aU && void 0 !== aU ? aU : HU) && void 0 !== dU ? dU : ""), null !== cU && void 0 !== cU ? cU : sU, zv(hU), DU),
+               nU = EU + pU.length - (bv(DU) ? 0 : (null !== DU && void 0 !== DU ? DU : "").length);
```

#### 672. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9526` → after: `L9842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9842) · [Before (L9526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9526)

```diff
-             ID = Bs.test(aD.slice(sD + 1)) || Bs.test(null !== (mD = null === nD || void 0 === nD ? void 0 : nD[1]) && void 0 !== mD ? mD : "");
+             DU = Fv.test(aU.slice(hU + 1)) || Fv.test(null !== (cU = null === sU || void 0 === sU ? void 0 : sU[1]) && void 0 !== cU ? cU : "");
```

#### 673. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9528` → after: `L9844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9844) · [Before (L9528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9528)

```diff
-           return null === nD || !ID || Ps(nD[3]) || Rs(nD[1]) ? null : ls(DD.value, xs(nD[2]), cD + nD[0].length - (null !== (uD = nD[3]) && void 0 !== uD ? uD : "").length)
+           return null === sU || !DU || bv(sU[3]) || Pv(sU[1]) ? null : Yv(UU.value, zv(sU[2]), EU + sU[0].length - (null !== (vU = sU[3]) && void 0 !== vU ? vU : "").length)
```

#### 674. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9536-L9537` → after: `L9852-L9853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9852-L9853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9852-L9853) · [Before (L9536-L9537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9536-L9537)

```diff
-             mD = new RegExp(`(?:${cD.map((DD=>(0,fk.g)(DD))).join("|")})(?![\\w$])`, "g");
-           for (const kD of (0, lk.g)(DD, mD, lk.l)) {
+             cU = new RegExp(`(?:${EU.map((UU=>(0,kd.j)(UU))).join("|")})(?![\\w$])`, "g");
+           for (const XU of (0, od.e)(UU, cU, od.n)) {
```

#### 675. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9569` → after: `L9911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9911) · [Before (L9569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9569)

```diff
-             test: DD => /\b(?:alive|around) longer\b|\bslower\b|\blonger (?:break|window|wait|countdown|round)s?\b/i.test(DD) || (0, lk.g)(DD, /\blasts? longer\b/i, (0, lk.i)(/\b(?:sessions?|players?|games?|play|they|you)\s$/i)).length > 0
+             test: UU => /\b(?:alive|around) longer\b|\bslower\b|\blonger (?:break|window|wait|countdown|round)s?\b/i.test(UU) || (0, od.e)(UU, /\blasts? longer\b/i, (0, od.i)(/\b(?:sessions?|players?|games?|play|they|you)\s$/i)).length > 0
```

#### 676. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9588` → after: `L9930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9930) · [Before (L9588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9588)

```diff
-                 test: DD => /\bcheaper\b|\bmore affordable\b|\b(?:easier|quicker|faster) to (?:afford|buy)\b|\bcosts? less\b/i.test(DD) || (0, lk.g)(DD, /\bafford\b/i, (0, lk.i)(/\b(?:not|n't|cannot|never)\s(?:\w+\s)?$/i)).length > 0
+                 test: UU => /\bcheaper\b|\bmore affordable\b|\b(?:easier|quicker|faster) to (?:afford|buy)\b|\bcosts? less\b/i.test(UU) || (0, od.e)(UU, /\bafford\b/i, (0, od.i)(/\b(?:not|n't|cannot|never)\s(?:\w+\s)?$/i)).length > 0
```

#### 677. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9605-L9606` → after: `L9947-L9948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9947) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9947-L9948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9947-L9948) · [Before (L9605-L9606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9605-L9606)

```diff
-             kD = -1 === mD ? cD : cD.slice(0, mD);
-           if ((0, lk.g)(kD, mI, (0, lk.j)("\\w$")).length > 0 || /\b(?:not|never|cannot|no longer|cant|dont|wont|doesnt|isnt|arent)\b|n['\u2019]t\b/i.test(kD)) return null;
+             XU = -1 === cU ? EU : EU.slice(0, cU);
+           if ((0, od.e)(XU, mv, (0, od.l)("\\w$")).length > 0 || /\b(?:not|never|cannot|no longer|cant|dont|wont|doesnt|isnt|arent)\b|n['\u2019]t\b/i.test(XU)) return null;
```

#### 678. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9626-L9630` → after: `L9973-L9974`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9973-L9974)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9973-L9974) · [Before (L9626-L9630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9626-L9630)

```diff
-             TD = function(DD) {
-               const ED = /^\s*if\s*\(.*\)\s*\{?\s*((?:api\.)?[A-Za-z_$][\w$]*)\s*\(/.exec(DD);
-               return null === ED || ED[1].length > 30 ? null : ED[1]
-             }(cD),
-             vD = `\`${ED}\``;
+             dU = UA(EU),
+             HU = `\`${pU}\``;
```

#### 679. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9634` → after: `L9978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9978) · [Before (L9634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9634)

```diff
-               return `a ${mD?"higher":"lower"} ${vD} catches players ${mD===("caughtSooner"===DD)?"sooner":"later"}`;
+               return `a ${cU?"higher":"lower"} ${HU} catches players ${cU===("caughtSooner"===UU)?"sooner":"later"}`;
```

#### 680. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9636` → after: `L9980`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9980) · [Before (L9636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9636)

```diff
-               return null !== TD ? `a ${kD} ${vD} runs \`${TD}\` ${mD?"later":"sooner"}` : `a ${kD} ${vD} makes it ${mD?"last longer":"end sooner"}`;
+               return null !== dU ? `a ${XU} ${HU} runs \`${dU}\` ${cU?"later":"sooner"}` : `a ${XU} ${HU} makes it ${cU?"last longer":"end sooner"}`;
```

#### 681. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9638` → after: `L9982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9982) · [Before (L9638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9638)

```diff
-               return `a ${kD} ${vD} makes the wait ${mD?"longer":"shorter"}`;
+               return `a ${XU} ${HU} makes the wait ${cU?"longer":"shorter"}`;
```

#### 682. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9640` → after: `L9984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9984) · [Before (L9640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9640)

```diff
-               return `a ${kD} ${vD} makes it happen ${mD?"more":"less"} often`;
+               return `a ${XU} ${HU} makes it happen ${cU?"more":"less"} often`;
```

#### 683. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9642` → after: `L9986`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9986) · [Before (L9642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9642)

```diff
-               return `a ${kD} ${vD} costs ${mD?"more":"less"}`;
+               return `a ${XU} ${HU} costs ${cU?"more":"less"}`;
```

#### 684. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9644` → after: `L9988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9988) · [Before (L9644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9644)

```diff
-               return `a ${kD} ${vD} means players need ${mD?"more":"less"}`
+               return `a ${XU} ${HU} means players need ${cU?"more":"less"}`
```

#### 685. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9649` → after: `L9993-L10009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R9993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L9993-L10009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L9993-L10009) · [Before (L9649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9649)

```diff
-           const aD = (0, fk.J)(DD, ED);
+           const aU = Gv(UU, pU);
+           return aU.flatMap((pU => {
+             var EU;
+             const cU = ev[pU.constant.effect.bigger],
+               XU = pU.to > pU.from ? "bigger" : "smaller",
+               dU = aU.find((UU => UU.start >= pU.end)),
+               HU = void 0 === cU ? null : wv(cU, UU.slice(pU.end, null !== (EU = null === dU || void 0 === dU ? void 0 : dU.start) && void 0 !== EU ? EU : UU.length));
+             return void 0 === cU || null === HU || HU === XU ? [] : [{
+               change: pU,
+               kind: cU,
+               way: XU
+             }]
+           }))
+         }
+ 
+         function EA(UU, pU) {
+ ... (1 more added lines; see GitHub link above)
```

#### 686. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9671-L9685` → after: `L10031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10031) · [Before (L9671-L9685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9671-L9685)

```diff
-             of null === ED ? [] : function(DD, ED) {
-               const aD = Us(DD, ED);
-               return aD.flatMap((ED => {
-                 var cD;
-                 const mD = gs[ED.constant.effect.bigger],
-                   kD = ED.to > ED.from ? "bigger" : "smaller",
-                   TD = aD.find((DD => DD.start >= ED.end)),
-                   vD = void 0 === mD ? null : kI(mD, DD.slice(ED.end, null !== (cD = null === TD || void 0 === TD ? void 0 : TD.start) && void 0 !== cD ? cD : DD.length));
-                 return void 0 === mD || null === vD || vD === kD ? [] : [{
-                   change: ED,
-                   kind: mD,
-                   way: kD
-                 }]
-               }))
-             }(DD, ED)) {
+             of null === pU ? [] : aA(UU, pU)) {
```

#### 687. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9687` → after: `L10033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10033) · [Before (L9687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9687)

```diff
-             const DD = null !== (TD = null === aD || void 0 === aD || null === (vD = aD.get(nD.constant.name)) || void 0 === vD ? void 0 : vD.usedIn) && void 0 !== TD ? TD : "",
+             const UU = null !== (dU = null === aU || void 0 === aU || null === (HU = aU.get(sU.constant.name)) || void 0 === HU ? void 0 : HU.usedIn) && void 0 !== dU ? dU : "",
```

#### 688. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9689` → after: `L10035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10035) · [Before (L9689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9689)

```diff
-             kD(nD.end, "direction", nD.constant.name, `${cD?"Careful":"Check the direction"}: in your code ${ED}.`, DD)
+             XU(sU.end, "direction", sU.constant.name, `${EU?"Careful":"Check the direction"}: in your code ${pU}.`, UU)
```

#### 689. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9699-L9700` → after: `L10045-L10046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10045) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10045-L10046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10045-L10046) · [Before (L9699-L9700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9699-L9700)

```diff
-               if (sI.test(TD.replace(new RegExp(`\`?${aD.replace(/[.$]/g,"\\$&")}\`?`, "g"), " "))) {
-                 const DD = cD ? `\`${aD}\` only ${ED.unrelated}, so Studio can't tell if it helps players stay.` : `\`${aD}\` only ${ED.unrelated}; Studio can't link it to players leaving.`;
+               if (cA.test(dU.replace(new RegExp(`\`?${aU.replace(/[.$]/g,"\\$&")}\`?`, "g"), " "))) {
+                 const UU = EU ? `\`${aU}\` only ${pU.unrelated}, so Studio can't tell if it helps players stay.` : `\`${aU}\` only ${pU.unrelated}; Studio can't link it to players leaving.`;
```

#### 690. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9704` → after: `L10050`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10050) · [Before (L9704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9704)

```diff
-             null !== ED.sideEffect && kD(mD, "sideEffect", ED.name, `Also changes your leaderboard: ${ED.sideEffect}.`, ED.usedIn)
+             null !== pU.sideEffect && XU(cU, "sideEffect", pU.name, `Also changes your leaderboard: ${pU.sideEffect}.`, pU.usedIn)
```

#### 691. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9730-L9732` → after: `L10076-L10078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10076-L10078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10076-L10078) · [Before (L9730-L9732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9730-L9732)

```diff
-             cD = `${(0,fk.g)(DD)}(?![\\w$])`,
-             mD = new RegExp(`([\\w$.]+|JSON\\.stringify\\([^()]*\\))\\.length\\s*<=?\\s*${cD}`).exec(ED);
-           if (null !== mD && CI.test(aD) && new RegExp(`${(0,fk.g)(mD[1])}\\.push\\(`).test(ED)) return "caps how long a queue in your code gets";
+             EU = `${(0,kd.j)(UU)}(?![\\w$])`,
+             cU = new RegExp(`([\\w$.]+|JSON\\.stringify\\([^()]*\\))\\.length\\s*<=?\\s*${EU}`).exec(pU);
+           if (null !== cU && hA.test(aU) && new RegExp(`${(0,kd.j)(cU[1])}\\.push\\(`).test(pU)) return "caps how long a queue in your code gets";
```

#### 692. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9734` → after: `L10080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10080) · [Before (L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9734)

```diff
-           const kD = new RegExp(`^\\s*(?:(?:while|for)\\s*\\((?:[^;()]*;)?\\s*)?${uI}\\s*<=?\\s*${cD}`).test(ED);
+           const XU = new RegExp(`^\\s*(?:(?:while|for)\\s*\\((?:[^;()]*;)?\\s*)?${dA}\\s*<=?\\s*${EU}`).test(pU);
```

#### 693. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9737-L9738` → after: `L10083-L10084`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10083-L10084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10083-L10084) · [Before (L9737-L9738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9737-L9738)

```diff
-             const ED = (0, fk.t)(DD).filter((DD => !/^(?:max|min|num|number|to|scan|of|count)$/.test(DD)));
-             return `sets how many ${0===ED.length?"slots":ED.join(" ")} your code checks`
+             const pU = (0, kd.z)(UU).filter((UU => !/^(?:max|min|num|number|to|scan|of|count)$/.test(UU)));
+             return `sets how many ${0===pU.length?"slots":pU.join(" ")} your code checks`
```

#### 694. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9744-L9746` → after: `L10095-L10097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10095-L10097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10095-L10097) · [Before (L9744-L9746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9744-L9746)

```diff
-           const cD = `${(0,fk.g)(DD)}(?![\\w$])`,
-             mD = new RegExp(`(?:parseInt|parseFloat|Number)\\([^()]*\\)\\s*:\\s*${cD}|(?:\\?\\?|\\|\\|)\\s*${cD}`).test(ED),
-             kD = (0, fk.t)(DD),
+           const EU = `${(0,kd.j)(UU)}(?![\\w$])`,
+             cU = new RegExp(`(?:parseInt|parseFloat|Number)\\([^()]*\\)\\s*:\\s*${EU}|(?:\\?\\?|\\|\\|)\\s*${EU}`).test(pU),
+             XU = (0, kd.z)(UU),
```

#### 695. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9748-L9749` → after: `L10099-L10100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10099-L10100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10099-L10100) · [Before (L9748-L9749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9748-L9749)

```diff
-           if (!mD || void 0 === TD || !/leaderboard/i.test(aD) || !new RegExp(`\\b${TD}\\b`, "i").test(aD)) return null;
-           return `it is the ${kD.filter((DD=>!VI.has(DD))).map((DD=>Object.hasOwn(jI,DD)?jI[DD]:DD)).join(" ")} every new player starts with`
+           if (!cU || void 0 === dU || !/leaderboard/i.test(aU) || !new RegExp(`\\b${dU}\\b`, "i").test(aU)) return null;
+           return `it is the ${XU.filter((UU=>!AA.has(UU))).map((UU=>Object.hasOwn(vA,UU)?vA[UU]:UU)).join(" ")} every new player starts with`
```

#### 696. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9754-L9757` → after: `L10105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10105) · [Before (L9754-L9757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9754-L9757)

```diff
-           const ED = function(DD) {
-               var ED, aD, cD, mD;
-               return [...DD.playerText, ...(null !== (ED = DD.messages) && void 0 !== ED ? ED : []).map((DD => DD.text)), ...(null !== (aD = DD.calls) && void 0 !== aD ? aD : []).flatMap((DD => DD.strings)), ...(null !== (cD = DD.functions) && void 0 !== cD ? cD : []).map((DD =>  … [truncated]
-             }(DD),
+           const pU = MA(UU),
```

#### 697. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9759` → after: `L10107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10107) · [Before (L9759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9759)

```diff
-             cD = (0, ts.d)(DD.constants);
+             EU = (0, Tv.c)(UU.constants);
```

#### 698. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9765` → after: `L10113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10113) · [Before (L9765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9765)

```diff
-               vD = (0, ts.t)(mD.value),
+               HU = (0, Tv.y)(cU.value),
```

#### 699. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9774` → after: `L10122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10122) · [Before (L9774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9774)

```diff
-             const sD = (0, ts.w)(mD.name, cD);
+             const hU = (0, Tv.F)(cU.name, EU);
```

#### 700. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9790` → after: `L10138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10138) · [Before (L9790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9790)

```diff
-           return null !== (ED = null === (aD = DD.split(".")[1]) || void 0 === aD ? void 0 : aD.length) && void 0 !== ED ? ED : 0
+           return null !== (pU = null === (aU = UU.split(".")[1]) || void 0 === aU ? void 0 : aU.length) && void 0 !== pU ? pU : 0
```

#### 701. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9793` → after: `L10141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10141) · [Before (L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9793)

```diff
-           const ED = [DD, `${DD}s`];
+           const pU = [UU, `${UU}s`];
```

#### 702. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9796` → after: `L10144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10144) · [Before (L9796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9796)

```diff
-             [`${DD}s`, ED]
+             [`${UU}s`, pU]
```

#### 703. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9813` → after: `L10161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10161) · [Before (L9813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9813)

```diff
-             unit: `${kD[0].slice(0,kD[0].length-kD[1].length)}${1===Math.abs(mD)?TD[0]:TD[1]}`,
+             unit: `${XU[0].slice(0,XU[0].length-XU[1].length)}${1===Math.abs(cU)?dU[0]:dU[1]}`,
```

#### 704. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9821` → after: `L10169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10169) · [Before (L9821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9821)

```diff
-           return void 0 === cD ? DD : `${DD.slice(0,DD.length-aD.length)}${1===Math.abs(ED)?cD[0]:cD[1]}`
+           return void 0 === EU ? UU : `${UU.slice(0,UU.length-aU.length)}${1===Math.abs(pU)?EU[0]:EU[1]}`
```

#### 705. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9894` → after: `L10242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10242) · [Before (L9894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9894)

```diff
-                 text: `${WD}${NI(yD.unit,eD(WD))}`
+                 text: `${TU}${fA(AU.unit,CU(TU))}`
```

#### 706. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9904` → after: `L10252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10252) · [Before (L9904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9904)

```diff
-               if (void 0 === PD || (0, lk.g)(AD.slice(PD.index + PD[0].length), KI, HI).length > 0) continue;
+               if (void 0 === lU || (0, od.e)(qU.slice(lU.index + lU[0].length), lA, RA).length > 0) continue;
```

#### 707. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9924` → after: `L10272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10272) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10272) · [Before (L9924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9924)

```diff
-               void 0 !== aD && DD.at + DD.length > aD.at && (TD = !1), nD = `${nD.slice(0,DD.at)}${DD.text}${nD.slice(DD.at+DD.length)}`
+               void 0 !== aU && UU.at + UU.length > aU.at && (dU = !1), sU = `${sU.slice(0,UU.at)}${UU.text}${sU.slice(UU.at+UU.length)}`
```

#### 708. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9938-L9944` → after: `L10286-L10292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10286-L10292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10286-L10292) · [Before (L9938-L9944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9938-L9944)

```diff
-           const mD = (null !== (aD = null === (cD = (0, ts.k)(DD)) || void 0 === cD ? void 0 : cD.key) && void 0 !== aD ? aD : DD).replace(/([a-z\d])([A-Z])/g, "$1_$2").toUpperCase(),
-             kD = `${(0,fk.g)(DD)}(?![\\w$])`;
-           if (/BUDGET/.test(mD) && new RegExp(`Date\\.now\\(\\)\\s*-\\s*[\\w$.]+\\s*>=?\\s*${kD}`).test(ED)) return !0;
-           if (/(?:^|_)ERRORS?(?:_|$)|(?:^|_)ERR(?:_|$)/.test(mD) && new RegExp(`\\berr\\w*\\s*>=?\\s*${kD}`, "i").test(ED)) return !0;
-           if (/(?:^|_)(?:EXECS?|EXECUTIONS?|LOADS?|OPS|CALLS)(?:_|$)|(?:^|_)PER_TICK$/.test(mD) && new RegExp(`(?:^|[(;\\s])(?:i|j|k|n|count|ops|done|calls|runs)\\s*<=?\\s*${kD}`).test(ED)) return !0;
-           if (/INTERVAL|EVERY|TICKS/.test(mD) && new RegExp(`>=?\\s*${kD}\\s*\\)\\s*\\{?\\s*(?:optimi[sz]e|cleanup|cleanUp|gc|compact|flush|prune|purge)\\w*\\(`).test(ED)) return !0;
-           const TD = new RegExp(`([\\w$.]+)\\.size\\s*>=?\\s*${kD}\\s*\\)\\s*\\{?\\s*([\\w$.]+)\\.delete\\(`).exec(ED);
+           const cU = (null !== (aU = null === (EU = (0, Tv.k)(UU)) || void 0 === EU ? void 0 : EU.key) && void 0 !== aU ? aU : UU).replace(/([a-z\d])([A-Z])/g, "$1_$2").toUpperCase(),
+             XU = `${(0,kd.j)(UU)}(?![\\w$])`;
+           if (/BUDGET/.test(cU) && new RegExp(`Date\\.now\\(\\)\\s*-\\s*[\\w$.]+\\s*>=?\\s*${XU}`).test(pU)) return !0;
+           if (/(?:^|_)ERRORS?(?:_|$)|(?:^|_)ERR(?:_|$)/.test(cU) && new RegExp(`\\berr\\w*\\s*>=?\\s*${XU}`, "i").test(pU)) return !0;
+           if (/(?:^|_)(?:EXECS?|EXECUTIONS?|LOADS?|OPS|CALLS)(?:_|$)|(?:^|_)PER_TICK$/.test(cU) && new RegExp(`(?:^|[(;\\s])(?:i|j|k|n|count|ops|done|calls|runs)\\s*<=?\\s*${XU}`).test(pU)) return !0;
+           if (/INTERVAL|EVERY|TICKS/.test(cU) && new RegExp(`>=?\\s*${XU}\\s*\\)\\s*\\{?\\s*(?:optimi[sz]e|cleanup|cleanUp|gc|compact|flush|prune|purge)\\w*\\(`).test(pU)) return !0;
+           const dU = new RegExp(`([\\w$.]+)\\.size\\s*>=?\\s*${XU}\\s*\\)\\s*\\{?\\s*([\\w$.]+)\\.delete\\(`).exec(pU);
```

#### 709. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9958` → after: `L10306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10306) · [Before (L9958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9958)

```diff
-             void 0 === ID || null === (null !== (mD = null === cD || void 0 === cD || null === (kD = cD.get(sD)) || void 0 === kD ? void 0 : kD.unrelated) && void 0 !== mD ? mD : null) && !JI(sD, ID) || aD.add(sD)
+             void 0 === DU || null === (null !== (cU = null === EU || void 0 === EU || null === (XU = EU.get(hU)) || void 0 === XU ? void 0 : XU.unrelated) && void 0 !== cU ? cU : null) && !xA(hU, DU) || aU.add(hU)
```

#### 710. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9971-L9972` → after: `L10319-L10320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10319-L10320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10319-L10320) · [Before (L9971-L9972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9971-L9972)

```diff
-               const ED = `${uD}\n${DD}`;
-               TD.set(ED, [...null !== (nD = TD.get(ED)) && void 0 !== nD ? nD : [], sD])
+               const pU = `${vU}\n${UU}`;
+               dU.set(pU, [...null !== (sU = dU.get(pU)) && void 0 !== sU ? sU : [], hU])
```

#### 711. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9989` → after: `L10337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10337) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10337) · [Before (L9989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9989)

```diff
-           return aD.length === DD.size ? DD : new Map(aD)
+           return aU.length === UU.size ? UU : new Map(aU)
```

#### 712. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L9992` → after: `L10340-L10361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10340-L10361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10340-L10361) · [Before (L9992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L9992)

```diff
-         var LI = aD(10317);
+ 
+         function YA(UU, pU, aU) {
+           if (0 === aU.size || uA.test(UU)) return !1;
+           const EU = new Map,
+             cU = (0, Tv.c)(pU.constants);
+           for (const {
+               name: XU,
+               value: dU
+             }
+             of pU.constants) {
+             if (!aU.has(XU)) continue;
+             const UU = {
+               name: XU,
+               value: (0, Tv.y)(dU)
+             };
+             EU.set(XU, UU);
+ ... (6 more added lines; see GitHub link above)
```

#### 713. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10025-L10026` → after: `L10413-L10414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10413-L10414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10413-L10414) · [Before (L10025-L10026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10025-L10026)

```diff
-           const cD = null !== (aD = null === ED || void 0 === ED ? void 0 : ED.logged) && void 0 !== aD ? aD : null,
-             mD = null === cD ? "" : `, in ${cD} where it is logged`,
+           const EU = null !== (aU = null === pU || void 0 === pU ? void 0 : pU.logged) && void 0 !== aU ? aU : null,
+             cU = null === EU ? "" : `, in ${EU} where it is logged`,
```

#### 714. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10031-L10032` → after: `L10419-L10420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10419-L10420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10419-L10420) · [Before (L10031-L10032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10031-L10032)

```diff
-               const DD = null !== (TD = null === ED || void 0 === ED ? void 0 : ED.from) && void 0 !== TD ? TD : "the hardest wave",
-                 aD = null !== (vD = null === ED || void 0 === ED ? void 0 : ED.to) && void 0 !== vD ? vD : "the hardest wave";
+               const UU = null !== (dU = null === pU || void 0 === pU ? void 0 : pU.from) && void 0 !== dU ? dU : "the hardest wave",
+                 aU = null !== (HU = null === pU || void 0 === pU ? void 0 : pU.to) && void 0 !== HU ? HU : "the hardest wave";
```

#### 715. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10034` → after: `L10422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10422) · [Before (L10034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10034)

```diff
-                 text: `Weaker enemies once players reach ${DD}`,
+                 text: `Weaker enemies once players reach ${UU}`,
```

#### 716. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10038` → after: `L10426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10426) · [Before (L10038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10038)

```diff
-                 text: `A longer break before ${aD}`,
+                 text: `A longer break before ${aU}`,
```

#### 717. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10050` → after: `L10438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10438) · [Before (L10050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10050)

```diff
-                 text: `A message at ${DD} saying what comes next and how to get ready${mD}`,
+                 text: `A message at ${UU} saying what comes next and how to get ready${cU}`,
```

#### 718. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10053` → after: `L10441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10441) · [Before (L10053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10053)

```diff
-                 text: `A new tower, weapon or upgrade to unlock just before ${aD}`,
+                 text: `A new tower, weapon or upgrade to unlock just before ${aU}`,
```

#### 719. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10058` → after: `L10446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10446) · [Before (L10058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10058)

```diff
-               const DD = null === ED ? "the hardest jump" : `the hardest jump after ${ED.from}`;
+               const UU = null === pU ? "the hardest jump" : `the hardest jump after ${pU.from}`;
```

#### 720. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10060` → after: `L10448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10448) · [Before (L10060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10060)

```diff
-                 text: `More time or room at ${DD}`,
+                 text: `More time or room at ${UU}`,
```

#### 721. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10064` → after: `L10452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10452) · [Before (L10064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10064)

```diff
-                 text: `A sign or message with a tip just before ${DD}${mD}`,
+                 text: `A sign or message with a tip just before ${UU}${cU}`,
```

#### 722. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10067` → after: `L10455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10455) · [Before (L10067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10067)

```diff
-                 text: `A checkpoint block just before ${DD}`,
+                 text: `A checkpoint block just before ${UU}`,
```

#### 723. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10070` → after: `L10458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10458) · [Before (L10070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10070)

```diff
-                 text: `A shorter gap or a lower block to jump at ${DD}`,
+                 text: `A shorter gap or a lower block to jump at ${UU}`,
```

#### 724. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10073` → after: `L10461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10461) · [Before (L10073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10073)

```diff
-                 text: `An easier side route round ${DD}`,
+                 text: `An easier side route round ${UU}`,
```

#### 725. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10083` → after: `L10471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10471) · [Before (L10083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10083)

```diff
-                 text: `Less needed to reach ${aD}`,
+                 text: `Less needed to reach ${aU}`,
```

#### 726. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10087` → after: `L10475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10475) · [Before (L10087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10087)

```diff
-                 text: `A message at ${DD} saying exactly what to do to reach ${aD}${mD}`,
+                 text: `A message at ${UU} saying exactly what to do to reach ${aU}${cU}`,
```

#### 727. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10090` → after: `L10478`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10478) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10478) · [Before (L10090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10090)

```diff
-                 text: `A small reward at ${DD}, so players want the next one`,
+                 text: `A small reward at ${UU}, so players want the next one`,
```

#### 728. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10093` → after: `L10481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10481) · [Before (L10093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10093)

```diff
-                 text: `Signs, arrows or a lit path from ${DD} to ${aD}`,
+                 text: `Signs, arrows or a lit path from ${UU} to ${aU}`,
```

#### 729. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10096` → after: `L10484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10484) · [Before (L10096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10096)

```diff
-                 text: `A shortcut or helper item for the part before ${aD}`,
+                 text: `A shortcut or helper item for the part before ${aU}`,
```

#### 730. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10110-L10113` → after: `L10543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10543) · [Before (L10110-L10113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10110-L10113)

```diff
-           const kD = function(DD, ED) {
-             const aD = "step" === DD.kind ? (0, fk.y)(DD.names).join(" ") : "";
-             return fI.test(aD) ? "waves" : lI.test(aD) ? "parkour" : null !== ED && /tower defen[cs]e/i.test(ED) ? "waves" : null !== ED && YI.test(ED) ? "parkour" : "step" === DD.kind ? null !== ED && hI.test(ED) ? "waves" : "steps" : null
-           }(ED, aD);
+           const XU = cn(pU, aU);
```

#### 731. `bundles/bloxd.io/chunks/js/120.js` (Changed code · before: `L10123` → after: `L10553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72R10553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/90957f8ddfdfcf784003a64e773234ef83ddf871...build/bloxd.io/emduab.0f45d2ca#diff-c887d043d207b891eaa44ac460d82fe42cc36fae5bfc750e753b656cbfeaaf72) · [After (L10553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/emduab.0f45d2ca/bundles/bloxd.io/chunks/js/120.js#L10553) · [Before (L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/90957f8ddfdfcf784003a64e773234ef83ddf871/bundles/bloxd.io/chunks/js/120.js#L10123)

```diff
-               const DD = (null !== (TD = null === cD || void 0 === cD ? void 0 : cD.callbacks) && void 0 !== TD ? TD : []).some((DD => {
+               const UU = (null !== (dU = null === EU || void 0 === EU ? void 0 : EU.callbacks) && void 0 !== dU ? dU : []).some((UU => {
```
