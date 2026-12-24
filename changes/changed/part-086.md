# Changed — Bundle Modifications Report (Part 086 / 087)

- **Updated at**: `2026-12-24T23:15 JST`
- **Part**: `86 / 87` (**405** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 085](part-085.md) · [Part 087 →](part-087.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/main.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/preprod.bloxd.io/main.js` (2329 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78)

#### 1632. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26602` → after: `L26638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26638) · [Before (L26602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26602)

```diff
-               if (!("number" === typeof VV && VV >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${VV}\` (${typeof VV})`);
+               if (!("number" === typeof ii && ii >= 1)) throw new TypeError(`Expected \`concurrency\` to be a number from 1 and up, got \`${ii}\` (${typeof ii})`);
```

#### 1633. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26640` → after: `L26676`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26676) · [Before (L26640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26640)

```diff
-                         if ("number" !== typeof FV || 1 !== Math.sign(FV)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${FV}\``);
+                         if ("number" !== typeof Ui || 1 !== Math.sign(Ui)) throw new TypeError(`Expected \`milliseconds\` to be a positive number, got \`${Ui}\``);
```

#### 1634. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26656` → after: `L26692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26692) · [Before (L26656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26656)

```diff
-                           } else "function" === typeof VV.cancel && VV.cancel(), !1 === iV ? KV() : iV instanceof Error ? yV(iV) : (IV.message = iV ?? `Promise timed out after ${FV} milliseconds`, yV(IV))
+                           } else "function" === typeof ii.cancel && ii.cancel(), !1 === Ri ? li() : Ri instanceof Error ? Gi(Ri) : (Ii.message = Ri ?? `Promise timed out after ${Ui} milliseconds`, Gi(Ii))
```

#### 1635. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26726` → after: `L26762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26762) · [Before (L26726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26726)

```diff
-           var cV = FV(1493),
+           var ri = Ui(1407),
```

#### 1636. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26728-L26748` → after: `L26764-L26784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26764-L26784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26764-L26784) · [Before (L26728-L26748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26728-L26748)

```diff
-             aV = FV(36),
-             BV = (FV(1512), FV(1517)),
-             mV = FV(1540),
-             DV = FV(1533),
-             CV = FV(1549),
-             UV = FV(1558),
-             JV = FV(1789),
-             EV = FV(1799),
-             uV = FV(1832);
-           var rV = FV(2603),
-             ZV = FV(1863),
-             WV = FV(1572),
-             vV = FV(472),
-             SV = FV(1623),
-             PV = FV(2421),
-             HV = FV(1565),
- ... (5 more removed lines; see GitHub link above)
+             ji = Ui(45),
+             ni = (Ui(1429), Ui(1438)),
+             Vi = Ui(1449),
+             Hi = Ui(1445),
+             Ei = Ui(1458),
+             fi = Ui(1466),
+             Ni = Ui(1705),
+             yi = Ui(1718),
+             Ki = Ui(1755);
+           var ci = Ui(2573),
+             oi = Ui(1803),
+             Fi = Ui(1478),
+             xi = Ui(458),
+             ai = Ui(1521),
+             Ai = Ui(2363),
+             Mi = Ui(1470),
+ ... (5 more added lines; see GitHub link above)
```

#### 1637. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26763` → after: `L26799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26799) · [Before (L26763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26763)

```diff
-               return kV = !0 === FV.deleted ? this.deletedReplacement(VV) : null, null === kV ? FV : await GV(kV, (() => {}))
+               return ei = !0 === Ui.deleted ? this.deletedReplacement(ii) : null, null === ei ? Ui : await ui(ei, (() => {}))
```

#### 1638. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26766-L26767` → after: `L26802-L26803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26802-L26803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26802-L26803) · [Before (L26766-L26767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26766-L26767)

```diff
-               if (!(VV instanceof fV.e && 401 === VV.httpCode)) return null;
-               const FV = (0, NV.d)();
+               if (!(ii instanceof mi.d && 401 === ii.httpCode)) return null;
+               const Ui = (0, Bi.e)();
```

#### 1639. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26769` → after: `L26805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26805) · [Before (L26769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26769)

```diff
-               const kV = (0, NV.n)(GV),
+               const ei = (0, Bi.m)(ui),
```

#### 1640. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26771` → after: `L26807`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26807) · [Before (L26771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26771)

```diff
-               return null !== iV && (console.error(`guest_token_fallback: the index refused recovered guest ${kV}'s token, so the page plays as a fresh guest`), (0, zV.g)((0, NV.f)(iV))), iV
+               return null !== Ri && (console.error(`guest_token_fallback: the index refused recovered guest ${ei}'s token, so the page plays as a fresh guest`), (0, Li.g)((0, Bi.f)(Ri))), Ri
```

#### 1641. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26774` → after: `L26810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26810) · [Before (L26774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26774)

```diff
-               const GV = (0, NV.d)();
+               const ui = (0, Bi.e)();
```

#### 1642. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26776-L26777` → after: `L26812-L26813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26812-L26813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26812-L26813) · [Before (L26776-L26777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26776-L26777)

```diff
-               const FV = "none" === NV.c.state() ? null : this.freshGuest("deleted");
-               return null !== FV && console.warn(`guest_token_fallback: the page's guest ${(0,NV.f)(VV)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), FV
+               const Ui = "none" === Bi.b.state() ? null : this.freshGuest("deleted");
+               return null !== Ui && console.warn(`guest_token_fallback: the page's guest ${(0,Bi.f)(ii)} was deleted, which the app's backup keeps, so the page plays as a fresh guest`), Ui
```

#### 1643. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26783-L26784` → after: `L26819-L26820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26819-L26820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26819-L26820) · [Before (L26783-L26784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26783-L26784)

```diff
-           var hV = FV(2457),
-             QV = FV(1773);
+           var iu = Ui(2387),
+             uu = Ui(1688);
```

#### 1644. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26786-L26789` → after: `L26822-L26825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26822-L26825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26822-L26825) · [Before (L26786-L26789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26786-L26789)

```diff
-           var GG = FV(1634),
-             FG = FV(2307),
-             kG = FV(2459),
-             iG = FV(2284);
+           var eu = Ui(1545),
+             Ru = Ui(2270),
+             Wu = Ui(2392),
+             mu = Ui(2248);
```

#### 1645. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26793` → after: `L26829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26829) · [Before (L26793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26793)

```diff
-             return VV instanceof fV.e && 435 === VV.httpCode ? VV.responseBody : null
+             return ii instanceof mi.d && 435 === ii.httpCode ? ii.responseBody : null
```

#### 1646. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26824` → after: `L26860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26860) · [Before (L26824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26824)

```diff
-             const GV = (0, GG.d)(VV.name, !sV.featureFlags.canSeeRealPlayerNames),
+             const ui = (0, eu.e)(ii.name, !wi.featureFlags.canSeeRealPlayerNames),
```

#### 1647. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26858` → after: `L26894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26894) · [Before (L26858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26858)

```diff
-                   typedConfirm: (0, HV.A)(SV.f.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
+                   typedConfirm: (0, Mi.C)(ai.d.get().getCurrentLanguageCode(), "accountDeletion:deleteNowTypedConfirm", {
```

#### 1648. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26870` → after: `L26906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26906) · [Before (L26870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26870)

```diff
-                 const FV = await (0, FG.h)(`${WV.clientSideServerUrls.indexUrl}${VV}`, {
+                 const Ui = await (0, Ru.e)(`${Fi.clientSideServerUrls.indexUrl}${ii}`, {
```

#### 1649. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26873` → after: `L26909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26909) · [Before (L26873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26873)

```diff
-                 if (FV.status >= 500) throw new fV.e(FV.status, `${FV.status} ${VV}`, null, null, null, (0, iG.h)(FV));
+                 if (Ui.status >= 500) throw new mi.d(Ui.status, `${Ui.status} ${ii}`, null, null, null, (0, mu.f)(Ui));
```

#### 1650. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26879` → after: `L26915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26915) · [Before (L26879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26879)

```diff
-               console.error(`Failed to post ${VV}:`, kV), FV = "accountDeletion:failed"
+               console.error(`Failed to post ${ii}:`, ei), Ui = "accountDeletion:failed"
```

#### 1651. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26886-L26896` → after: `L26922-L26932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26922-L26932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26922-L26932) · [Before (L26886-L26896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26886-L26896)

```diff
-           var XG = FV(2366),
-             MG = FV(21),
-             LG = FV(906),
-             jG = FV(2371),
-             RG = FV(2394),
-             eG = FV(2461),
-             gG = FV(2490),
-             YG = FV(2512),
-             wG = FV(2517),
-             oG = FV(1591),
-             OG = FV(1795);
+           var Du = Ui(2319),
+             Zu = Ui(22),
+             Xu = Ui(879),
+             Qu = Ui(2324),
+             zu = Ui(2345),
+             Yu = Ui(2396),
+             du = Ui(2427),
+             su = Ui(2454),
+             Ou = Ui(2456),
+             tu = Ui(1495),
+             Tu = Ui(1708);
```

#### 1652. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26902-L26903` → after: `L26938-L26939`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26938-L26939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26938-L26939) · [Before (L26902-L26903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26902-L26903)

```diff
-               if (VV instanceof fV.e) return String(VV.httpCode);
-               if (VV instanceof RG.b && "timeout" === VV.code) return;
+               if (ii instanceof mi.d) return String(ii.httpCode);
+               if (ii instanceof zu.d && "timeout" === ii.code) return;
```

#### 1653. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26906` → after: `L26942`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26942) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26942) · [Before (L26906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26906)

```diff
-             (0, eG.reportClientError)("app_check", GV, void 0 === FV ? VV : `${VV}_${FV}`)
+             (0, Yu.reportClientError)("app_check", ui, void 0 === Ui ? ii : `${ii}_${Ui}`)
```

#### 1654. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26912` → after: `L26948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26948) · [Before (L26912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26912)

```diff
-               } = await (0, YG.b)(tG);
+               } = await (0, su.d)(qu);
```

#### 1655. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26919` → after: `L26955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26955) · [Before (L26919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26919)

```diff
-                 return VV instanceof RG.b && "failed" === VV.code ? "failed" : VV instanceof RG.b && "timeout" === VV.code ? "timeout" : "error"
+                 return ii instanceof zu.d && "failed" === ii.code ? "failed" : ii instanceof zu.d && "timeout" === ii.code ? "timeout" : "error"
```

#### 1656. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26947` → after: `L26983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26983) · [Before (L26947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26947)

```diff
-             return VV >= 0 && VV < 18e4 ? TG : null
+             return ii >= 0 && ii < 18e4 ? ru : null
```

#### 1657. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26951` → after: `L26987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26987) · [Before (L26951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26951)

```diff
-             const kV = () => (null === FV && ((0, QV.e)("appCheck_b"), FV = async function() {
+             const ei = () => (null === Ui && ((0, uu.k)("appCheck_b"), Ui = async function() {
```

#### 1658. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26955` → after: `L26991`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R26991) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L26991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L26991) · [Before (L26955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26955)

```diff
-                   token: await BV.c.getRecaptchaToken()
+                   token: await ni.d.getRecaptchaToken()
```

#### 1659. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26965` → after: `L27001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27001) · [Before (L26965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26965)

```diff
-                 const VV = await (0, OG.j)("app_check_ask_reuse_v1", {
+                 const ii = await (0, Tu.h)("app_check_ask_reuse_v1", {
```

#### 1660. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26970` → after: `L27006`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27006) · [Before (L26970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26970)

```diff
-               pG || null !== GV.ask || null === aG() || (iV = null !== await (0, oG.q)(VV, 1e3))
+               ju || null !== ui.ask || null === nu() || (Ri = null !== await (0, tu.m)(ii, 1e3))
```

#### 1661. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26976` → after: `L27012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27012) · [Before (L26976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26976)

```diff
-               if (null === GV.ask) GV.ask = null !== (KV = iV ? aG() : null) && void 0 !== KV ? KV : function() {
+               if (null === ui.ask) ui.ask = null !== (li = Ri ? nu() : null) && void 0 !== li ? li : function() {
```

#### 1662. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26983` → after: `L27019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27019) · [Before (L26983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26983)

```diff
-             const IV = fV.posted ? null : await Promise.race([fV.token, (0, vV.J)(2500).then((() => "tooSlow"))]),
+             const Ii = mi.posted ? null : await Promise.race([mi.token, (0, xi.I)(2500).then((() => "tooSlow"))]),
```

#### 1663. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L26998` → after: `L27034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27034) · [Before (L26998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L26998)

```diff
-                   } = await ek(`${WV.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
+                   } = await Ye(`${Fi.clientSideServerUrls.indexUrl}/index/app-traffic-code`, {
```

#### 1664. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27008` → after: `L27044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27044) · [Before (L27008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27008)

```diff
-               if (null !== FV) return (0, gG.v)("appCheck"), FV;
+               if (null !== Ui) return (0, du.n)("appCheck"), Ui;
```

#### 1665. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27011` → after: `L27047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27047) · [Before (L27011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27011)

```diff
-             const LV = "b" === (null === dV || void 0 === dV ? void 0 : dV.method) ? dV : await kV();
+             const Di = "b" === (null === vi || void 0 === vi ? void 0 : vi.method) ? vi : await ei();
```

#### 1666. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27016` → after: `L27052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27052) · [Before (L27016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27016)

```diff
-             return (0, gG.v)(`appCheck_b_${(lV?GV.refused:yV)?"refused":null!==MV&&void 0!==MV?MV:"late"}`), jV
+             return (0, du.n)(`appCheck_b_${(Wi?ui.refused:Gi)?"refused":null!==Pi&&void 0!==Pi?Pi:"late"}`), Zi
```

#### 1667. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27021` → after: `L27057`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27057) · [Before (L27021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27021)

```diff
-             } = await ek(`${WV.clientSideServerUrls.indexUrl}/index/traffic-code`, {
+             } = await Ye(`${Fi.clientSideServerUrls.indexUrl}/index/traffic-code`, {
```

#### 1668. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27026` → after: `L27062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27062) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27062) · [Before (L27026)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27026)

```diff
-               [fV.Q]: wG.p.client
+               [mi.X]: Ou.r.client
```

#### 1669. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27030-L27039` → after: `L27066-L27075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27066-L27075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27066-L27075) · [Before (L27030-L27039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27030-L27039)

```diff
-           var DG = FV(2524),
-             CG = FV(2228),
-             UG = FV(169),
-             JG = FV(2526),
-             EG = FV(1699),
-             uG = FV(940),
-             rG = FV(2005),
-             ZG = FV(2013),
-             WG = FV(2008),
-             vG = FV(1812);
+           var Eu = Ui(2473),
+             fu = Ui(2205),
+             Nu = Ui(171),
+             yu = Ui(2477),
+             Ku = Ui(1612),
+             cu = Ui(910),
+             ou = Ui(1978),
+             Fu = Ui(1991),
+             xu = Ui(1982),
+             au = Ui(1734);
```

#### 1670. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27041` → after: `L27077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27077) · [Before (L27041)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27041)

```diff
-             PG = vG.d;
+             Mu = au.e;
```

#### 1671. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27047` → after: `L27083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27083) · [Before (L27047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27047)

```diff
-               durationMs: (0, WG.e)(GV, uG.fb),
+               durationMs: (0, xu.b)(ui, cu.rb),
```

#### 1672. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27051` → after: `L27087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27087) · [Before (L27051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27051)

```diff
-           }(0, QV.B)((VV => {
+           }(0, uu.E)((ii => {
```

#### 1673. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27059` → after: `L27095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27095) · [Before (L27059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27059)

```diff
-             if (!vG.d || SG >= 3) return;
+             if (!au.e || Au >= 3) return;
```

#### 1674. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27062` → after: `L27098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27098) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27098) · [Before (L27062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27062)

```diff
-             HG(`${uG.Tb}:${GV}:${FV}:${fV}`, iV), null !== lV && (HG(`widget_blocked:${fV}`, lV.blockedMs), HG(`widget_longest:${fV}`, lV.longestMs), null !== lV.crossOriginTaskMs && HG(`widget_xorigin:${fV}`, lV.crossOriginTaskMs))
+             bu(`${cu.ic}:${ui}:${Ui}:${mi}`, Ri), null !== Wi && (bu(`widget_blocked:${mi}`, Wi.blockedMs), bu(`widget_longest:${mi}`, Wi.longestMs), null !== Wi.crossOriginTaskMs && bu(`widget_xorigin:${mi}`, Wi.crossOriginTaskMs))
```

#### 1675. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27064-L27069` → after: `L27100-L27105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27100-L27105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27100-L27105) · [Before (L27064-L27069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27064-L27069)

```diff
-           var nG = FV(2531),
-             xG = FV(2542),
-             sG = FV(2546),
-             NG = FV(2551),
-             zG = FV(1578),
-             bG = FV(2560);
+           var Ju = Ui(2480),
+             wu = Ui(2496),
+             Bu = Ui(2503),
+             pu = Ui(2510),
+             Lu = Ui(1482),
+             Cu = Ui(2519);
```

#### 1676. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27076` → after: `L27112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27112) · [Before (L27076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27076)

```diff
-               durationMs: (0, WG.e)(GV, uG.fb),
+               durationMs: (0, xu.b)(ui, cu.rb),
```

#### 1677. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27087` → after: `L27123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27123) · [Before (L27087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27087)

```diff
-                 switch ((0, bG.w)(VV)) {
+                 switch ((0, Cu.A)(ii)) {
```

#### 1678. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27114` → after: `L27150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27150) · [Before (L27114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27114)

```diff
-                     QG("discord_authorise", VV instanceof NG.e && null !== (GV = VV.code) && void 0 !== GV ? GV : 0, (0, NG.n)(VV) ? "authorise_cancelled" : "authorise_error"), (0, eG.reportClientError)("login_failed", VV, "discord_authorise")
+                     uU("discord_authorise", ii instanceof pu.b && null !== (ui = ii.code) && void 0 !== ui ? ui : 0, (0, pu.h)(ii) ? "authorise_cancelled" : "authorise_error"), (0, Yu.reportClientError)("login_failed", ii, "discord_authorise")
```

#### 1679. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27116` → after: `L27152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27152) · [Before (L27116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27116)

```diff
-                   const FV = (0, NG.n)(VV);
+                   const Ui = (0, pu.h)(ii);
```

#### 1680. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27126` → after: `L27162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27162) · [Before (L27126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27126)

```diff
-               return await ek(`${WV.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
+               return await Ye(`${Fi.clientSideServerUrls.indexUrl}/index/discord/log-event`, {
```

#### 1681. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27128` → after: `L27164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27164) · [Before (L27128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27128)

```diff
-                 bloxdClientEnvironment: zG.d.clientEnvironment,
+                 bloxdClientEnvironment: Lu.c.clientEnvironment,
```

#### 1682. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27132` → after: `L27168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27168) · [Before (L27132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27132)

```diff
-               }, lV.getMetricsCookies()).catch(sG.e)
+               }, Wi.getMetricsCookies()).catch(Bu.f)
```

#### 1683. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27137` → after: `L27173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27173) · [Before (L27137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27137)

```diff
-               throw new Vk(yV.d.DISCORD, (0, sG.c)(VV) ? yV.f : VV.message, {
+               throw new Ue(Gi.d.DISCORD, (0, Bu.c)(ii) ? Gi.h : ii.message, {
```

#### 1684. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27146` → after: `L27182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27182) · [Before (L27146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27146)

```diff
-                 confirmText: (0, GG.u)(lV),
+                 confirmText: (0, eu.s)(Wi),
```

#### 1685. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27162` → after: `L27198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27198) · [Before (L27162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27162)

```diff
-               if (!(0, NG.j)(GV) || !FV.isAuthenticatedWith(VV)) throw function(VV) {
+               if (!(0, pu.g)(ui) || !Ui.isAuthenticatedWith(ii)) throw function(ii) {
```

#### 1686. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27169-L27178` → after: `L27205-L27214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27205-L27214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27205-L27214) · [Before (L27169-L27178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27169-L27178)

```diff
-             null !== kV && SV.f.get().setCurrentLanguage(kV)
-           }
-           var kF = FV(1098),
-             iF = FV(2369),
-             lF = FV(2563),
-             fF = FV(2567),
-             KF = FV(2573),
-             yF = FV(2583),
-             IF = FV(2592),
-             dF = FV(2589);
+             null !== ei && ai.d.get().setCurrentLanguage(ei)
+           }
+           var WU = Ui(1070),
+             mU = Ui(2321),
+             lU = Ui(2527),
+             GU = Ui(2533),
+             IU = Ui(2544),
+             vU = Ui(2550),
+             SU = Ui(2566),
+             PU = Ui(2557);
```

#### 1687. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27182` → after: `L27218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27218) · [Before (L27182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27182)

```diff
-                 (0, dF.m)("gameCenter", GV), this.logInOnHomepage(new fF.d(VV, GV))
+                 (0, PU.j)("gameCenter", ui), this.logInOnHomepage(new GU.b(ii, ui))
```

#### 1688. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27186` → after: `L27222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27222) · [Before (L27186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27186)

```diff
-               if (await this.appVersionPolicySettled, (0, KF.g)()) return void await this.logIn(VV);
+               if (await this.appVersionPolicySettled, (0, IU.f)()) return void await this.logIn(ii);
```

#### 1689. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27191` → after: `L27227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27227) · [Before (L27191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27191)

```diff
-               this.held = GV, (0, KF.i)((() => {
+               this.held = ui, (0, IU.g)((() => {
```

#### 1690. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27204` → after: `L27240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27240) · [Before (L27204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27204)

```diff
-               } else console.log(`Dropping a late Game Center sign-in: ${GV}`)
+               } else console.log(`Dropping a late Game Center sign-in: ${ui}`)
```

#### 1691. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27207` → after: `L27243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27243) · [Before (L27207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27207)

```diff
-               return (0, lF.x)(this.bridge, yV.d.GAME_CENTER) ? null !== MG.e.get("appUpdateStoreUrl") ? "the app must update first" : (0, IF.h)(VV) ? "the player kept playing as a guest" : null !== MG.e.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
+               return (0, lU.p)(this.bridge, Gi.d.GAME_CENTER) ? null !== Zu.c.get("appUpdateStoreUrl") ? "the app must update first" : (0, SU.i)(ii) ? "the player kept playing as a guest" : null !== Zu.c.get("gameAccountSwitchPrompt") ? "the player is already asked to switch acco … [truncated]
```

#### 1692. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27216` → after: `L27252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27252) · [Before (L27216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27216)

```diff
-             return VV.currentType() === yV.d.ANONYMOUS && (0, KF.g)()
+             return ii.currentType() === Gi.d.ANONYMOUS && (0, IU.f)()
```

#### 1693. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27242-L27243` → after: `L27278-L27279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27278-L27279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27278-L27279) · [Before (L27242-L27243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27242-L27243)

```diff
-                 const FV = (0, lF.k)(this.bridge);
-                 if (null === FV || (0, lF.r)()) return !1;
+                 const Ui = (0, lU.e)(this.bridge);
+                 if (null === Ui || (0, lU.k)()) return !1;
```

#### 1694. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27247` → after: `L27283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27283) · [Before (L27247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27247)

```diff
-                 const kV = this.signInSilently(FV, (() => !GV || (0, KF.g)())).then((VV => {
+                 const ei = this.signInSilently(Ui, (() => !ui || (0, IU.f)())).then((ii => {
```

#### 1695. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27251` → after: `L27287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27287) · [Before (L27251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27251)

```diff
-                     return null !== GV && (0, IF.h)(GV.accountId) ? (console.log(`Not logging in with ${FV}: the player kept playing as a guest`), null) : GV
+                     return null !== ui && (0, SU.i)(ui.accountId) ? (console.log(`Not logging in with ${Ui}: the player kept playing as a guest`), null) : ui
```

#### 1696. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27258` → after: `L27294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27294) · [Before (L27258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27258)

```diff
-                 return "timedOut" === iV ? (console.warn(`No ${FV} sign-in within 6000ms, so starting as a guest`), kV.then((VV => null !== VV && this.logInLate(FV, VV))), !1) : null !== iV && await this.logInSilently(FV, iV, {
+                 return "timedOut" === Ri ? (console.warn(`No ${Ui} sign-in within 6000ms, so starting as a guest`), ei.then((ii => null !== ii && this.logInLate(Ui, ii))), !1) : null !== Ri && await this.logInSilently(Ui, Ri, {
```

#### 1697. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27268-L27269` → after: `L27304-L27305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27304) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27304-L27305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27304-L27305) · [Before (L27268-L27269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27268-L27269)

```diff
-               const FV = lF.g[VV];
-               if (await this.appVersionPolicySettled, !(0, lF.x)(this.bridge, VV)) throw new xG.f("unavailable");
+               const Ui = lU.d[ii];
+               if (await this.appVersionPolicySettled, !(0, lU.p)(this.bridge, ii)) throw new wu.l("unavailable");
```

#### 1698. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27271-L27273` → after: `L27307-L27309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27307-L27309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27307-L27309) · [Before (L27271-L27273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27271-L27273)

```diff
-                 const iV = await this.bridge.request(`${FV}.signIn`, {});
-                 if ((0, dF.m)(FV, iV), "reason" in iV) throw new xG.f(iV.reason);
-                 const lV = (0, fF.h)(this.bridge, iV);
+                 const Ri = await this.bridge.request(`${Ui}.signIn`, {});
+                 if ((0, PU.j)(Ui, Ri), "reason" in Ri) throw new wu.l(Ri.reason);
+                 const Wi = (0, GU.f)(this.bridge, Ri);
```

#### 1699. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27277` → after: `L27313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27313) · [Before (L27277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27277)

```diff
-                   throw "linkedElsewhere" === (0, bG.w)(KV) && (0, IF.i)(lV.accountId, !1), KV
+                   throw "linkedElsewhere" === (0, Cu.A)(li) && (0, SU.m)(Wi.accountId, !1), li
```

#### 1700. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27282` → after: `L27318`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27318) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27318) · [Before (L27282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27282)

```diff
-                 return (0, IF.i)(lV.accountId, !0), fV
+                 return (0, SU.m)(Wi.accountId, !0), mi
```

#### 1701. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27288-L27289` → after: `L27324-L27325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27324-L27325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27324-L27325) · [Before (L27288-L27289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27288-L27289)

```diff
-               (0, lF.k)(this.bridge) === VV && ((0, lF.v)(), this.bridge.request(`${lF.g[VV]}.signOut`, {}).catch((GV => {
-                 console.warn(`Failed to sign the app's ${VV} sign-in out:`, GV)
+               (0, lU.e)(this.bridge) === ii && ((0, lU.m)(), this.bridge.request(`${lU.d[ii]}.signOut`, {}).catch((ui => {
+                 console.warn(`Failed to sign the app's ${ii} sign-in out:`, ui)
```

#### 1702. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27293` → after: `L27329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27329) · [Before (L27293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27293)

```diff
-               const FV = lF.g[VV];
+               const Ui = lU.d[ii];
```

#### 1703. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27295-L27300` → after: `L27331-L27336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27331-L27336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27331-L27336) · [Before (L27295-L27300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27295-L27300)

```diff
-                 if (await this.appVersionPolicySettled, !(0, lF.x)(this.bridge, VV)) return console.log(`Not signing in with ${VV}: the app version policy switches ${FV} off`), MF;
-                 if (VV === yV.d.GAME_CENTER && (kV = this.bridge.appHello, iV = this.appIosMajor, "ios" === (null === kV || void 0 === kV ? void 0 : kV.platform) && (0, iF.i)(kV.appVersion, "1.6.0") >= 0 && (null === iV || iV < 26) && !(0, dF.e)())) return console.log(`Not signin … [truncated]
-                 if (null !== MG.e.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${VV}: the app must update first`), MF;
-                 if (!GV()) return console.log(`Not signing in with ${VV}: the player left the homepage or signed out while the app version policy loaded`), MF;
-                 const lV = await this.bridge.request(`${FV}.signInSilently`, {});
-                 return (0, dF.m)(FV, lV), "reason" in lV ? (console.log(`No silent ${VV} sign-in: ${lV.reason}`), "dismissed" === lV.reason && (0, lF.v)(), {
+                 if (await this.appVersionPolicySettled, !(0, lU.p)(this.bridge, ii)) return console.log(`Not signing in with ${ii}: the app version policy switches ${Ui} off`), ZU;
+                 if (ii === Gi.d.GAME_CENTER && (ei = this.bridge.appHello, Ri = this.appIosMajor, "ios" === (null === ei || void 0 === ei ? void 0 : ei.platform) && (0, mU.i)(ei.appVersion, "1.6.0") >= 0 && (null === Ri || Ri < 26) && !(0, PU.c)())) return console.log(`Not signin … [truncated]
+                 if (null !== Zu.c.get("appUpdateStoreUrl")) return console.log(`Not signing in with ${ii}: the app must update first`), ZU;
+                 if (!ui()) return console.log(`Not signing in with ${ii}: the player left the homepage or signed out while the app version policy loaded`), ZU;
+                 const Wi = await this.bridge.request(`${Ui}.signInSilently`, {});
+                 return (0, PU.j)(Ui, Wi), "reason" in Wi ? (console.log(`No silent ${ii} sign-in: ${Wi.reason}`), "dismissed" === Wi.reason && (0, lU.m)(), {
```

#### 1704. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27304` → after: `L27340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27340) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27340) · [Before (L27304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27304)

```diff
-                   credential: (0, fF.h)(this.bridge, lV),
+                   credential: (0, GU.f)(this.bridge, Wi),
```

#### 1705. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27308` → after: `L27344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27344) · [Before (L27308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27308)

```diff
-                 return console.warn(`The app's silent ${VV} sign-in failed:`, lV), MF
+                 return console.warn(`The app's silent ${ii} sign-in failed:`, Wi), ZU
```

#### 1706. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27333` → after: `L27369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27369) · [Before (L27333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27333)

```diff
-                 if (void 0 !== iV && yV.whamm !== iV) throw new xG.b(`The ${yV.type} login now goes to another account`);
+                 if (void 0 !== Ri && Gi.whamm !== Ri) throw new wu.d(`The ${Gi.type} login now goes to another account`);
```

#### 1707. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27339` → after: `L27375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27375) · [Before (L27339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27339)

```diff
-                 return (0, IF.f)(VV.accountId) ? {
+                 return (0, SU.g)(ii.accountId) ? {
```

#### 1708. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27346-L27347` → after: `L27382-L27383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27382-L27383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27382-L27383) · [Before (L27346-L27347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27346-L27347)

```diff
-                 const FV = (0, xG.s)(iV);
-                 return "switchNeedsConfirm" === (null === FV || void 0 === FV ? void 0 : FV.errorCode) ? this.offerSwitch(VV, GV, FV.name) : null !== FV ? console.log(`The index server refused the silent ${VV} login: ${FV.errorCode}`) : console.warn(`Failed to log in with ${VV} a … [truncated]
+                 const Ui = (0, wu.u)(Ri);
+                 return "switchNeedsConfirm" === (null === Ui || void 0 === Ui ? void 0 : Ui.errorCode) ? this.offerSwitch(ii, ui, Ui.name) : null !== Ui ? console.log(`The index server refused the silent ${ii} login: ${Ui.errorCode}`) : console.warn(`Failed to log in with ${ii} a … [truncated]
```

#### 1709. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27354-L27355` → after: `L27390-L27391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27390-L27391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27390-L27391) · [Before (L27354-L27355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27354-L27355)

```diff
-                   const FV = !(0, lF.r)() && LF(GV);
-                   return FV || console.log(`Dropping a late ${VV} sign-in`), FV
+                   const Ui = !(0, lU.k)() && XU(ui);
+                   return Ui || console.log(`Dropping a late ${ii} sign-in`), Ui
```

#### 1710. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27360` → after: `L27396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27396) · [Before (L27360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27360)

```diff
-               MG.e.set({
+               Zu.c.set({
```

#### 1711. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27365` → after: `L27401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27401) · [Before (L27365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27365)

```diff
-                     MG.e.set({
+                     Zu.c.set({
```

#### 1712. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27367` → after: `L27403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27403) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27403) · [Before (L27367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27367)

```diff
-                     }), (0, IF.i)(GV.accountId, !0);
+                     }), (0, SU.m)(ui.accountId, !0);
```

#### 1713. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27373` → after: `L27409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27409) · [Before (L27373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27373)

```diff
-                     }) || console.log(`Didn't switch to the ${VV} account: the player is no longer a guest on the homepage`)
+                     }) || console.log(`Didn't switch to the ${ii} account: the player is no longer a guest on the homepage`)
```

#### 1714. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27376` → after: `L27412`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27412) · [Before (L27376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27376)

```diff
-                     MG.e.set({
+                     Zu.c.set({
```

#### 1715. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27378` → after: `L27414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27414) · [Before (L27378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27378)

```diff
-                     }), (0, IF.i)(GV.accountId, !1)
+                     }), (0, SU.m)(ui.accountId, !1)
```

#### 1716. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27384-L27387` → after: `L27420-L27423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27420-L27423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27420-L27423) · [Before (L27384-L27387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27384-L27387)

```diff
-           var RF = FV(2600),
-             eF = FV(2571),
-             gF = FV(1996);
-           const YF = `${yV.d.CRAZY_GAMES}:login:cg_page`;
+           var zU = Ui(2570),
+             YU = Ui(2542),
+             dU = Ui(1970);
+           const sU = `${Gi.d.CRAZY_GAMES}:login:cg_page`;
```

#### 1717. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27407-L27408` → after: `L27443-L27444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27443-L27444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27443-L27444) · [Before (L27407-L27408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27407-L27408)

```diff
-               isOnHomepage: KF.g,
-               whenOnHomepage: KF.i,
+               isOnHomepage: IU.f,
+               whenOnHomepage: IU.g,
```

#### 1718. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27424` → after: `L27460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27460) · [Before (L27424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27424)

```diff
-             await Promise.race([GV, (0, OG.d)("recaptcha_at_join_v1", {
+             await Promise.race([ui, (0, Tu.e)("recaptcha_at_join_v1", {
```

#### 1719. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27426` → after: `L27462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27462) · [Before (L27426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27426)

```diff
-             }).then((VV => VV ? null !== FV && void 0 !== FV ? FV : void 0 : GV))])
+             }).then((ii => ii ? null !== Ui && void 0 !== Ui ? Ui : void 0 : ui))])
```

#### 1720. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27429` → after: `L27465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27465) · [Before (L27429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27429)

```diff
-             return BV.c.getRecaptchaToken().catch((VV => (console.error("Failed to get token via method B:", VV), null)))
+             return ni.d.getRecaptchaToken().catch((ii => (console.error("Failed to get token via method B:", ii), null)))
```

#### 1721. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27433` → after: `L27469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27469) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27469) · [Before (L27433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27433)

```diff
-             if ((0, QV.e)("pending"), await XG.appBridge.ready, SF && VV.usesAppCheck() && await (OF ??= new Promise((VV => {
+             if ((0, uu.k)("pending"), await Du.appBridge.ready, AU && ii.usesAppCheck() && await (TU ??= new Promise((ii => {
```

#### 1722. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27435` → after: `L27471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27471) · [Before (L27435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27435)

```diff
-                 nG.d.then((() => {
+                 Ju.c.then((() => {
```

#### 1723. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27438` → after: `L27474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27474) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27474) · [Before (L27438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27438)

```diff
-               })), OF), VV.usesAppCheck()) return (0, QV.e)("appCheck"), BG(kV, FV);
+               })), TU), ii.usesAppCheck()) return (0, uu.k)("appCheck"), Vu(ei, Ui);
```

#### 1724. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27446-L27447` → after: `L27482-L27483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27482-L27483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27482-L27483) · [Before (L27446-L27447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27446-L27447)

```diff
-               lV = (0, CV.k)();
-             lV && (0, mV.b)() || BV.c.preload();
+               Wi = (0, Ei.j)();
+             Wi && (0, Vi.c)() || ni.d.preload();
```

#### 1725. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27450` → after: `L27486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27486) · [Before (L27450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27450)

```diff
-               (0, QV.e)("a");
+               (0, uu.k)("a");
```

#### 1726. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27462-L27468` → after: `L27498-L27504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27498-L27504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27498-L27504) · [Before (L27462-L27468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27462-L27468)

```diff
-                 kV = (0, CV.t)(),
-                 lV = () => UV.h.whenTurnstileLoaded().then((() => kV ? UV.h.getTurnstileToken(VV.whamm, GV, void 0, JV.b) : UV.h.getTurnstileToken(VV.whamm, GV)));
-               iV.x.a = await (null !== FV && void 0 !== FV ? FV : lV()).catch((FV => {
-                 if (BV.c.preload(), !(0, JV.f)(FV)) throw FV;
-                 if ((0, CV.m)(), kV) throw FV;
-                 return console.error("Turnstile errored, checking with a new widget:", FV), KV = !0, UV.h.getTurnstileToken(VV.whamm, GV, void 0, JV.b)
-               })).catch((VV => (console.error("Failed to get token via method A:", VV), (0, UV.e)(VV) || (0, CV.p)(), null)))
+                 ei = (0, Ei.u)(),
+                 Wi = () => fi.h.whenTurnstileLoaded().then((() => ei ? fi.h.getTurnstileToken(ii.whamm, ui, void 0, Ni.e) : fi.h.getTurnstileToken(ii.whamm, ui)));
+               Ri.x.a = await (null !== Ui && void 0 !== Ui ? Ui : Wi()).catch((Ui => {
+                 if (ni.d.preload(), !(0, Ni.h)(Ui)) throw Ui;
+                 if ((0, Ei.l)(), ei) throw Ui;
+                 return console.error("Turnstile errored, checking with a new widget:", Ui), li = !0, fi.h.getTurnstileToken(ii.whamm, ui, void 0, Ni.e)
+               })).catch((ii => (console.error("Failed to get token via method A:", ii), (0, fi.e)(ii) || (0, Ei.m)(), null)))
```

#### 1727. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27471` → after: `L27507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27507) · [Before (L27471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27471)

```diff
-             null !== iV.x.a ? iV.x.w = null !== (yV = null === (IV = (0, EV.e)()) || void 0 === IV ? void 0 : IV.id) && void 0 !== yV ? yV : null : ((0, QV.e)(lV ? "a_b" : "b"), await tF(VV), iV.x.b = await qF());
+             null !== Ri.x.a ? Ri.x.w = null !== (Gi = null === (Ii = (0, yi.c)()) || void 0 === Ii ? void 0 : Ii.id) && void 0 !== Gi ? Gi : null : ((0, uu.k)(Wi ? "a_b" : "b"), await qU(ii), Ri.x.b = await hU());
```

#### 1728. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27473-L27474` → after: `L27509-L27510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27509-L27510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27509-L27510) · [Before (L27473-L27474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27473-L27474)

```diff
-               XV = null !== iV.x.a ? KV ? "a_retry_a" : "a" : lV ? dV : "b";
-             for (const fV in iV.x)(0, vV.E)(iV.x[fV]) && delete iV.x[fV];
+               Si = null !== Ri.x.a ? li ? "a_retry_a" : "a" : Wi ? vi : "b";
+             for (const mi in Ri.x)(0, xi.C)(Ri.x[mi]) && delete Ri.x[mi];
```

#### 1729. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27480-L27481` → after: `L27516-L27517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27516-L27517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27516-L27517) · [Before (L27480-L27481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27480-L27481)

```diff
-               if ((0, vV.E)(iV.x.w) || !(LV instanceof fV.e) || 400 !== LV.httpCode) throw LV;
-               console.error("The index refused a code for the page's extra Turnstile widget's token:", LV), (0, QV.e)("a_b"), await tF(VV);
+               if ((0, xi.C)(Ri.x.w) || !(Di instanceof mi.d) || 400 !== Di.httpCode) throw Di;
+               console.error("The index refused a code for the page's extra Turnstile widget's token:", Di), (0, uu.k)("a_b"), await qU(ii);
```

#### 1730. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27486` → after: `L27522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27522) · [Before (L27486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27486)

```diff
-               }, kV), (0, gG.v)(dV), MV
+               }, ei), (0, du.n)(vi), Pi
```

#### 1731. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27488` → after: `L27524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27524) · [Before (L27488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27488)

```diff
-             return (0, gG.v)(XV), MV
+             return (0, du.n)(Si), Pi
```

#### 1732. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27517` → after: `L27553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27553) · [Before (L27517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27517)

```diff
-               return this.prom.then((VV => (this.isStored && (0, gG.v)("cached"), VV.trafficCode)))
+               return this.prom.then((ii => (this.isStored && (0, du.n)("cached"), ii.trafficCode)))
```

#### 1733. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27527` → after: `L27563`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27563) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27563) · [Before (L27527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27527)

```diff
-               return !!(0, CV.h)(GV, Date.now()) && (VV(), this.hasDoneOneTimeCleanup = !0, !0)
+               return !!(0, Ei.i)(ui, Date.now()) && (ii(), this.hasDoneOneTimeCleanup = !0, !0)
```

#### 1734. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27536` → after: `L27572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27572) · [Before (L27536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27536)

```diff
-                 const FV = JSON.parse(null !== (GV = aV.j.getItem(this.storageKey)) && void 0 !== GV ? GV : "{}");
+                 const Ui = JSON.parse(null !== (ui = ji.i.getItem(this.storageKey)) && void 0 !== ui ? ui : "{}");
```

#### 1735. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27547` → after: `L27583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27583) · [Before (L27547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27547)

```diff
-               this.hadFreshCodeAtBoot = !(0, CV.e)(VV, Date.now()), this.hadAccountCodeAtBoot = (0, CV.b)(VV), LG.d || (0, CV.k)() && (this.hadFreshCodeAtBoot || (0, DV.e)()) || BV.c.preload()
+               this.hadFreshCodeAtBoot = !(0, Ei.g)(ii, Date.now()), this.hadAccountCodeAtBoot = (0, Ei.d)(ii), Xu.c || (0, Ei.j)() && (this.hadFreshCodeAtBoot || (0, Hi.h)()) || ni.d.preload()
```

#### 1736. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27552` → after: `L27588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27588) · [Before (L27552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27552)

```diff
-               let iV = null !== (FV = this.cache[kV]) && void 0 !== FV ? FV : null;
+               let Ri = null !== (Ui = this.cache[ei]) && void 0 !== Ui ? Ui : null;
```

#### 1737. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27591` → after: `L27627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27627) · [Before (L27591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27591)

```diff
-               return null === VV.whamm ? null : (0, CV.s)(VV.whamm, VV.type)
+               return null === ii.whamm ? null : (0, Ei.q)(ii.whamm, ii.type)
```

#### 1738. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27599` → after: `L27635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27635) · [Before (L27599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27599)

```diff
-               aV.j.setItem(this.storageKey, JSON.stringify(VV))
+               ji.i.setItem(this.storageKey, JSON.stringify(ii))
```

#### 1739. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27604` → after: `L27640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27640) · [Before (L27604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27604)

```diff
-               null !== (null !== (GV = this.cache[FV]) && void 0 !== GV ? GV : null) && (delete this.cache[FV], this.onCacheUpdated())
+               null !== (null !== (ui = this.cache[Ui]) && void 0 !== ui ? ui : null) && (delete this.cache[Ui], this.onCacheUpdated())
```

#### 1740. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27611` → after: `L27647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27647) · [Before (L27611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27611)

```diff
-             return null !== (VV = null === (GV = pF) || void 0 === GV ? void 0 : GV[1]) && void 0 !== VV ? VV : null
+             return null !== (ii = null === (ui = jU) || void 0 === ui ? void 0 : ui[1]) && void 0 !== ii ? ii : null
```

#### 1741. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27616` → after: `L27652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27652) · [Before (L27616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27616)

```diff
-             const GV = aV.j.getItem("pendingRecentlyPlayedJoin");
+             const ui = ji.i.getItem("pendingRecentlyPlayedJoin");
```

#### 1742. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27619-L27620` → after: `L27655-L27656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27655-L27656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27655-L27656) · [Before (L27619-L27620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27619-L27620)

```diff
-               kV = [GV[0], GV[1], GV[2], VV ? FV : null, FV];
-             aV.j.setItem("pendingRecentlyPlayedJoin", kV)
+               ei = [ui[0], ui[1], ui[2], ii ? Ui : null, Ui];
+             ji.i.setItem("pendingRecentlyPlayedJoin", ei)
```

#### 1743. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27624` → after: `L27660`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27660) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27660)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27660) · [Before (L27624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27624)

```diff
-           }), 6e4), YV.i.subscribe("leaveGame", (() => {
+           }), 6e4), Yi.h.subscribe("leaveGame", (() => {
```

#### 1744. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27634` → after: `L27670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27670) · [Before (L27634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27634)

```diff
-                 }, this._newPlayerDeal = wV, this._gifting = OV, this.whamm = null !== KV && void 0 !== KV ? KV : function(VV) {
+                 }, this._newPlayerDeal = di, this._gifting = Oi, this.whamm = null !== li && void 0 !== li ? li : function(ii) {
```

#### 1745. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27636` → after: `L27672`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27672) · [Before (L27636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27636)

```diff
-                   return VV["3PSIDMC"] ? null === (GV = (0, kV.e)(VV["3PSIDMC"])) || void 0 === GV ? void 0 : GV.x : null
+                   return ii["3PSIDMC"] ? null === (ui = (0, ei.c)(ii["3PSIDMC"])) || void 0 === ui ? void 0 : ui.x : null
```

#### 1746. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27641` → after: `L27677`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27677) · [Before (L27641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27641)

```diff
-                 XG.appBridge.ready.then(VV).then((() => nG.d)).then(VV)
+                 Du.appBridge.ready.then(ii).then((() => Ju.c)).then(ii)
```

#### 1747. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27666` → after: `L27702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27702) · [Before (L27666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27666)

```diff
-               this.recentlyPlayedGames = VV, aV.j.setItem("recentlyPlayedGames", VV), this.publishUpdateIfCurrent()
+               this.recentlyPlayedGames = ii, ji.i.setItem("recentlyPlayedGames", ii), this.publishUpdateIfCurrent()
```

#### 1748. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27669` → after: `L27705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27705) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27705) · [Before (L27669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27669)

```diff
-               pF = [this.playerName, VV, GV, null, Date.now()], aV.j.setItem("pendingRecentlyPlayedJoin", pF), this.setRecentlyPlayedGames(gV(this.recentlyPlayedGames, VV, GV))
+               jU = [this.playerName, ii, ui, null, Date.now()], ji.i.setItem("pendingRecentlyPlayedJoin", jU), this.setRecentlyPlayedGames(zi(this.recentlyPlayedGames, ii, ui))
```

#### 1749. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27672` → after: `L27708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27708) · [Before (L27672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27672)

```diff
-               const VV = aV.j.getItem("pendingRecentlyPlayedJoin");
+               const ii = ji.i.getItem("pendingRecentlyPlayedJoin");
```

#### 1750. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27675` → after: `L27711`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27711) · [Before (L27675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27675)

```diff
-               Date.now() - (null !== kV && void 0 !== kV ? kV : iV) >= 3e5 || lV()(fV, this.recentlyPlayedGames) ? aV.j.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = fV
+               Date.now() - (null !== ei && void 0 !== ei ? ei : Ri) >= 3e5 || Wi()(mi, this.recentlyPlayedGames) ? ji.i.removeItem("pendingRecentlyPlayedJoin") : this.recentlyPlayedGames = mi
```

#### 1751. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27679` → after: `L27715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27715) · [Before (L27679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27679)

```diff
-                 VV === this && YV.i.wX("userContextUpdated", VV)
+                 ii === this && Yi.h.dS("userContextUpdated", ii)
```

#### 1752. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27688` → after: `L27724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27724) · [Before (L27688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27688)

```diff
-               return this.isLoggedIn() && (0, CG.c)(VV), VV
+               return this.isLoggedIn() && (0, fu.e)(ii), ii
```

#### 1753. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27691` → after: `L27727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27727) · [Before (L27691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27691)

```diff
-               return LG.d && this.appTrafficCodeOn && XG.appBridge.supports("appCheck")
+               return Xu.c && this.appTrafficCodeOn && Du.appBridge.supports("appCheck")
```

#### 1754. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27765` → after: `L27801`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27801) · [Before (L27765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27765)

```diff
-               return (0, eV.r)(this.ranks, this.getPlayerName(), dV.e)
+               return (0, Qi.s)(this.ranks, this.getPlayerName(), vi.d)
```

#### 1755. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27777` → after: `L27813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27813) · [Before (L27777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27777)

```diff
-               return UV.h.showWidgetPopupWhile(VV), (0, gG.u)(VV),
+               return fi.h.showWidgetPopupWhile(ii), (0, du.l)(ii),
```

#### 1756. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27783` → after: `L27819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27819) · [Before (L27783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27783)

```diff
-                     HG(`${uG.Mb}:${(0,QV.J)()}`, performance.now() - GV)
+                     bu(`${cu.dc}:${(0,uu.K)()}`, performance.now() - ui)
```

#### 1757. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27790` → after: `L27826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27826) · [Before (L27790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27790)

```diff
-                 (0, kG.f)(VV) && cF.getTrafficCode(this, "refetch").catch((() => {}))
+                 (0, Wu.g)(ii) && kU.getTrafficCode(this, "refetch").catch((() => {}))
```

#### 1758. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27827` → after: `L27863`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27863) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27863)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27863) · [Before (L27827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27827)

```diff
-               console.error("Failed to sign out of Firebase:", VV), (0, EG.Mw)(new Error("Failed to sign out of Firebase"), {
+               console.error("Failed to sign out of Firebase:", ii), (0, Ku.rY)(new Error("Failed to sign out of Firebase"), {
```

#### 1759. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27876-L27877` → after: `L27912-L27913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27912) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27912-L27913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27912-L27913) · [Before (L27876-L27877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27876-L27877)

```diff
-                   const FV = null !== (VV = this.userContexts.get(this.currentUserContextType)) && void 0 !== VV ? VV : DF;
-                   cF.markPagePlayer(FV), FV.prefetchDeferredTrafficCode(), (0, ZG.setClientAnalyticsUserContext)(null !== (GV = this.userContexts.get(this.currentUserContextType)) && void 0 !== GV ? GV : null), YV.i.wX("userContextUpdated", FV), this.isCurrentUserContextUpdating  … [truncated]
+                   const Ui = null !== (ii = this.userContexts.get(this.currentUserContextType)) && void 0 !== ii ? ii : EU;
+                   kU.markPagePlayer(Ui), Ui.prefetchDeferredTrafficCode(), (0, Fu.setClientAnalyticsUserContext)(null !== (ui = this.userContexts.get(this.currentUserContextType)) && void 0 !== ui ? ui : null), Yi.h.dS("userContextUpdated", Ui), this.isCurrentUserContextUpdating  … [truncated]
```

#### 1760. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27887` → after: `L27923`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27923) · [Before (L27887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27887)

```diff
-                   return null !== (VV = this.userContexts.get(this.currentUserContextType)) && void 0 !== VV ? VV : null
+                   return null !== (ii = this.userContexts.get(this.currentUserContextType)) && void 0 !== ii ? ii : null
```

#### 1761. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27908` → after: `L27944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27944) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27944) · [Before (L27908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27908)

```diff
-                   this.userContexts.set(VV.type, VV), this.onFirstUserContext(VV), aV.j.setItem("recentlyPlayedGames", VV.getRecentlyPlayedGames()), this.updateCurrentUserContext(VV.type)
+                   this.userContexts.set(ii.type, ii), this.onFirstUserContext(ii), ji.i.setItem("recentlyPlayedGames", ii.getRecentlyPlayedGames()), this.updateCurrentUserContext(ii.type)
```

#### 1762. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27922` → after: `L27958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27958) · [Before (L27922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27922)

```diff
-               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, YV.i.wX("userContextIsUpdating"))
+               this.isCurrentUserContextUpdating || (this.isCurrentUserContextUpdating = !0, Yi.h.dS("userContextIsUpdating"))
```

#### 1763. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27947` → after: `L27983`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R27983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L27983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L27983) · [Before (L27947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27947)

```diff
-                 throw console.error(`Failed to set current user context to ${VV}:`, GV.message), FV !== oF.LINK && PV.i.reloadIfScheduled(), this.currentUserContextType === VV ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), GV
+                 throw console.error(`Failed to set current user context to ${ii}:`, ui.message), Ui !== tU.LINK && Ai.c.reloadIfScheduled(), this.currentUserContextType === ii ? this.updateCurrentUserContext(null) : this.updateCurrentUserContext(this.currentUserContextType), ui
```

#### 1764. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27966-L27967` → after: `L28002-L28003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28002-L28003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28002-L28003) · [Before (L27966-L27967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27966-L27967)

```diff
-                 if (kV && this.onCurrentUserContextIsUpdating(), GV || (0, xV.b)() !== VV || await (0, NV.o)(), !kV) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (iV = this.userContexts.get(yV.d.ANONYMO … [truncated]
-                 await this.setCurrentUserContextNow(yV.d.ANONYMOUS, !0, oF.LOGIN, !1), this.userContexts.get(yV.d.ANONYMOUS).hasLogin() && (await (0, NV.o)(), await this.setCurrentUserContextNow(yV.d.ANONYMOUS, !0, oF.LOGIN, !1))
+                 if (ei && this.onCurrentUserContextIsUpdating(), ui || (0, Ji.b)() !== ii || await (0, Bi.q)(), !ei) return console.log("Sign Out pressed on an account the page has since left: keeping the page where it is"), void((null === (Ri = this.userContexts.get(Gi.d.ANONYMO … [truncated]
+                 await this.setCurrentUserContextNow(Gi.d.ANONYMOUS, !0, tU.LOGIN, !1), this.userContexts.get(Gi.d.ANONYMOUS).hasLogin() && (await (0, Bi.q)(), await this.setCurrentUserContextNow(Gi.d.ANONYMOUS, !0, tU.LOGIN, !1))
```

#### 1765. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27976` → after: `L28012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28012) · [Before (L27976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27976)

```diff
-               return null !== (VV = null === (GV = this.userContexts.get(this.currentUserContextType)) || void 0 === GV ? void 0 : GV.whamm) && void 0 !== VV ? VV : null
+               return null !== (ii = null === (ui = this.userContexts.get(this.currentUserContextType)) || void 0 === ui ? void 0 : ui.whamm) && void 0 !== ii ? ii : null
```

#### 1766. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27982` → after: `L28018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28018) · [Before (L27982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27982)

```diff
-               null !== GV && (0, IV.d)(GV) && await vF().refresh.refreshIfDue(GV, this.userContexts.get(GV));
+               null !== ui && (0, Ii.b)(ui) && await aU().refresh.refreshIfDue(ui, this.userContexts.get(ui));
```

#### 1767. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27985` → after: `L28021`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28021) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28021) · [Before (L27985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27985)

```diff
-                 if ((0, IV.d)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
+                 if ((0, Ii.b)(this.currentUserContextType)) return this.userContexts.get(this.currentUserContextType);
```

#### 1768. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L27991` → after: `L28027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28027) · [Before (L27991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L27991)

```diff
-                   throw console.error("Failed to get current user context:", VV.message), PV.i.reloadIfScheduled(), this.updateCurrentUserContext(null), VV
+                   throw console.error("Failed to get current user context:", ii.message), Ai.c.reloadIfScheduled(), this.updateCurrentUserContext(null), ii
```

#### 1769. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28012` → after: `L28048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28048) · [Before (L28012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28012)

```diff
-               return null !== (VV = this.peekCurrentUserContext()) && void 0 !== VV ? VV : FV
+               return null !== (ii = this.peekCurrentUserContext()) && void 0 !== ii ? ii : Ui
```

#### 1770. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28019` → after: `L28055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28055) · [Before (L28019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28019)

```diff
-               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (VV = this.userContexts.get(this.currentUserContextType)) && void 0 !== VV ? VV : null
+               return this.isCurrentUserContextUpdating || null === this.currentUserContextType ? null : null !== (ii = this.userContexts.get(this.currentUserContextType)) && void 0 !== ii ? ii : null
```

#### 1771. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28031` → after: `L28067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28067) · [Before (L28031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28031)

```diff
-               return null !== (FV = this.tryGetUserContext(VV)) && void 0 !== FV ? FV : await this.createUserContext(VV, GV, kV)
+               return null !== (Ui = this.tryGetUserContext(ii)) && void 0 !== Ui ? Ui : await this.createUserContext(ii, ui, ei)
```

#### 1772. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28035` → after: `L28071`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28071) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28071)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28071) · [Before (L28035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28035)

```diff
-               return GV && !((0, IV.d)(VV) ? GV.isPastHardExpiry() : GV.hasExpired()) ? GV : null
+               return ui && !((0, Ii.b)(ii) ? ui.isPastHardExpiry() : ui.hasExpired()) ? ui : null
```

#### 1773. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28041-L28042` → after: `L28077-L28078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28077) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28077-L28078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28077-L28078) · [Before (L28041-L28042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28041-L28042)

```diff
-               if (GV === oF.LINK && VV === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${VV}`);
-               if ((0, IV.d)(VV)) throw new Error(`${VV} logs in only through GameAccountLogin`);
+               if (ui === tU.LINK && ii === this.currentUserContextType) throw new Error(`Cannot link to the same user context type: ${ii}`);
+               if ((0, Ii.b)(ii)) throw new Error(`${ii} logs in only through GameAccountLogin`);
```

#### 1774. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28082` → after: `L28118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28118) · [Before (L28082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28082)

```diff
-                           return kV ? "auth/popup-closed-by-user" === FV.code || "auth/cancelled-popup-request" === FV.code ? (fV = !1, iV = FV.code, KV = "sign_in_closed") : (iV = (0, UG.m)(FV.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === FV.code ? KV … [truncated]
+                           return ei ? "auth/popup-closed-by-user" === Ui.code || "auth/cancelled-popup-request" === Ui.code ? (mi = !1, Ri = Ui.code, li = "sign_in_closed") : (Ri = (0, Nu.m)(Ui.code.replace("auth/", "").replaceAll("-", " ")), "auth/popup-blocked" === Ui.code ? li … [truncated]
```

#### 1775. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28097` → after: `L28133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28133) · [Before (L28097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28097)

```diff
-                     return await lk(VV, new eF.b(KV), fV, GV)
+                     return await le(ii, new YU.d(li), mi, ui)
```

#### 1776. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28118` → after: `L28154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28154) · [Before (L28118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28118)

```diff
-                           if ((0, sG.c)(VV)) throw new Vk(yV.d.DISCORD, yV.f, {
+                           if ((0, Bu.c)(ii)) throw new Ue(Gi.d.DISCORD, Gi.h, {
```

#### 1777. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28136` → after: `L28172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28172) · [Before (L28136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28136)

```diff
-                         throw new Vk(yV.d.DISCORD, GV ? yV.f : null !== (lV = null === fV || void 0 === fV ? void 0 : fV.error) && void 0 !== lV ? lV : null === fV || void 0 === fV ? void 0 : fV.message, {
+                         throw new Ue(Gi.d.DISCORD, ui ? Gi.h : null !== (Wi = null === mi || void 0 === mi ? void 0 : mi.error) && void 0 !== Wi ? Wi : null === mi || void 0 === mi ? void 0 : mi.message, {
```

#### 1778. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28153` → after: `L28189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28189) · [Before (L28153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28153)

```diff
-                     if (null === FV) throw (0, bG.m)(null !== (fV = uV.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== fV ? fV : "unknown", !VV);
+                     if (null === Ui) throw (0, Cu.n)(null !== (mi = Ki.bloxdSdkManager.crazyGamesUnavailableReason()) && void 0 !== mi ? mi : "unknown", !ii);
```

#### 1779. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28161` → after: `L28197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28197) · [Before (L28161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28161)

```diff
-                     }(iV, KV), dV = IV.includes(yV.d.ANONYMOUS), XV = KV.availableUserContextTypes.includes(yV.d.CRAZY_GAMES), MV = kV ? null === (0, NV.d)() : await NV.j;
+                     }(Ri, li), vi = Ii.includes(Gi.d.ANONYMOUS), Si = li.availableUserContextTypes.includes(Gi.d.CRAZY_GAMES), Pi = ei ? null === (0, Bi.e)() : await Bi.h;
```

#### 1780. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28183` → after: `L28219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28219) · [Before (L28183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28183)

```diff
-                       preferMsnName: await NV.j && !fV,
+                       preferMsnName: await Bi.h && !mi,
```

#### 1781. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28188` → after: `L28224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28224) · [Before (L28188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28188)

```diff
-                     throw new Error(`Unknown user context type: ${VV}`)
+                     throw new Error(`Unknown user context type: ${ii}`)
```

#### 1782. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28192-L28193` → after: `L28228-L28229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28228-L28229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28228-L28229) · [Before (L28192-L28193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28192-L28193)

```diff
-               })).then((GV => (this.userContexts.set(VV, GV), aV.j.setItem("recentlyPlayedGames", GV.getRecentlyPlayedGames()), this.onFirstUserContext(GV), GV))).catch((GV => {
-                 throw this.userContexts.delete(VV), new Error(`Failed to create ${VV} user context: ${GV.message}`, {
+               })).then((ui => (this.userContexts.set(ii, ui), ji.i.setItem("recentlyPlayedGames", ui.getRecentlyPlayedGames()), this.onFirstUserContext(ui), ui))).catch((ui => {
+                 throw this.userContexts.delete(ii), new Error(`Failed to create ${ii} user context: ${ui.message}`, {
```

#### 1783. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28201` → after: `L28237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28237) · [Before (L28201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28201)

```diff
-             return ZF ??= new jF((VV => WF.runLoginJob(VV)), XG.appBridge, nG.d, (0, kF.c)(kF.k)), ZF
+             return FU ??= new QU((ii => xU.runLoginJob(ii)), Du.appBridge, Ju.c, (0, WU.b)(WU.p)), FU
```

#### 1784. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28206-L28207` → after: `L28242-L28243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28242-L28243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28242-L28243) · [Before (L28206-L28207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28206-L28207)

```diff
-             const VV = YV.i.subscribe("userContextUpdated", (GV => {
-               null !== GV.type && (YV.i.unsubscribe(VV), console.log(`Boot login: ${GV.type}, set ${Math.round(performance.now())} ms after page start`))
+             const ii = Yi.h.subscribe("userContextUpdated", (ui => {
+               null !== ui.type && (Yi.h.unsubscribe(ii), console.log(`Boot login: ${ui.type}, set ${Math.round(performance.now())} ms after page start`))
```

#### 1785. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28212-L28213` → after: `L28248-L28249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28248-L28249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28248-L28249) · [Before (L28212-L28213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28212-L28213)

```diff
-               if (null !== VG || VV || (0, sV.isMobileApp)() || (0, nV.isDiscordClient)() || !(0, CV.k)()) return;
-               const GV = (0, NV.f)((0, NV.l)());
+               if (null !== Uu || ii || (0, wi.isMobileApp)() || (0, bi.isDiscordClient)() || !(0, Ei.j)()) return;
+               const ui = (0, Bi.f)((0, Bi.k)());
```

#### 1786. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28219` → after: `L28255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28255) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28255) · [Before (L28219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28219)

```diff
-                   token: UV.h.whenTurnstileLoaded().then((() => (0, CV.t)() ? UV.h.getTurnstileToken(GV, "boot", FV.signal, JV.b) : UV.h.getTurnstileToken(GV, "boot", FV.signal))).then((VV => (kV.issuedAt = Date.now(), VV))),
+                   token: fi.h.whenTurnstileLoaded().then((() => (0, Ei.u)() ? fi.h.getTurnstileToken(ui, "boot", Ui.signal, Ni.e) : fi.h.getTurnstileToken(ui, "boot", Ui.signal))).then((ii => (ei.issuedAt = Date.now(), ii))),
```

#### 1787. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28225` → after: `L28261`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28261) · [Before (L28225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28225)

```diff
-               })), (0, QV.e)("a"), VG = kV
+               })), (0, uu.k)("a"), Uu = ei
```

#### 1788. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28233-L28235` → after: `L28269-L28271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28269-L28271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28269-L28271) · [Before (L28233-L28235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28233-L28235)

```diff
-             null !== (null !== (VV = await (null === fV || void 0 === fV ? void 0 : fV.getCurrentUser(yV.d.GOOGLE))) && void 0 !== VV ? VV : null) && lV.push(yV.d.GOOGLE);
-             null !== (null !== (GV = await (null === fV || void 0 === fV ? void 0 : fV.getCurrentUser(yV.d.APPLE))) && void 0 !== GV ? GV : null) && lV.push(yV.d.APPLE);
-             null !== (null !== (FV = await (null === fV || void 0 === fV ? void 0 : fV.getCurrentUser(yV.d.MICROSOFT))) && void 0 !== FV ? FV : null) && lV.push(yV.d.MICROSOFT);
+             null !== (null !== (ii = await (null === mi || void 0 === mi ? void 0 : mi.getCurrentUser(Gi.d.GOOGLE))) && void 0 !== ii ? ii : null) && Wi.push(Gi.d.GOOGLE);
+             null !== (null !== (ui = await (null === mi || void 0 === mi ? void 0 : mi.getCurrentUser(Gi.d.APPLE))) && void 0 !== ui ? ui : null) && Wi.push(Gi.d.APPLE);
+             null !== (null !== (Ui = await (null === mi || void 0 === mi ? void 0 : mi.getCurrentUser(Gi.d.MICROSOFT))) && void 0 !== Ui ? Ui : null) && Wi.push(Gi.d.MICROSOFT);
```

#### 1789. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28238` → after: `L28274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28274) · [Before (L28238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28238)

```diff
-             null !== (null !== (kV = await (null === KV || void 0 === KV ? void 0 : KV.getCurrentUser().catch((VV => (console.error("Failed to get the current CrazyGames user:", VV), null))))) && void 0 !== kV ? kV : null) && lV.push(yV.d.CRAZY_GAMES);
+             null !== (null !== (ei = await (null === li || void 0 === li ? void 0 : li.getCurrentUser().catch((ii => (console.error("Failed to get the current CrazyGames user:", ii), null))))) && void 0 !== ei ? ei : null) && Wi.push(Gi.d.CRAZY_GAMES);
```

#### 1790. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28245` → after: `L28281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28281) · [Before (L28245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28245)

```diff
-                 YV.i.subscribe("userContextUpdated", (FV => {
+                 Yi.h.subscribe("userContextUpdated", (Ui => {
```

#### 1791. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28247` → after: `L28283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28283) · [Before (L28247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28247)

```diff
-                     null !== VV && YV.i.wX("discordContextUpdated", VV)
+                     null !== ii && Yi.h.dS("discordContextUpdated", ii)
```

#### 1792. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28257` → after: `L28293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28293) · [Before (L28257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28257)

```diff
-             null !== (null !== (iV = await (null === dV || void 0 === dV ? void 0 : dV.getSignedInUser())) && void 0 !== iV ? iV : null) && lV.push(yV.d.MSN);
+             null !== (null !== (Ri = await (null === vi || void 0 === vi ? void 0 : vi.getSignedInUser())) && void 0 !== Ri ? Ri : null) && Wi.push(Gi.d.MSN);
```

#### 1793. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28264` → after: `L28300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28300) · [Before (L28264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28264)

```diff
-               console.error(`Failed to set initial user context to ${yV}:`, XV)
+               console.error(`Failed to set initial user context to ${Gi}:`, Si)
```

#### 1794. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28270` → after: `L28306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28306) · [Before (L28270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28270)

```diff
-           const HF = YV.i.jR("bloxdRequiresUpdate", (() => {
+           const bU = Yi.h.HZ("bloxdRequiresUpdate", (() => {
```

#### 1795. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28278` → after: `L28314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28314) · [Before (L28278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28278)

```diff
-               YV.i.jR("updateBloxd", (() => {
+               Yi.h.HZ("updateBloxd", (() => {
```

#### 1796. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28286` → after: `L28322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28322) · [Before (L28286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28286)

```diff
-               [fV.O]: nV.subsiteUsed
+               [mi.U]: bi.subsiteUsed
```

#### 1797. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28295` → after: `L28331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28331) · [Before (L28295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28295)

```diff
-             const lV = await (0, NV.q)(),
+             const Wi = await (0, Bi.r)(),
```

#### 1798. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28298-L28299` → after: `L28334-L28335`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28334-L28335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28334-L28335) · [Before (L28298-L28299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28298-L28299)

```diff
-                 const GV = aV.e.getItem(VV);
-                 return (0, aV.v)(GV) ? GV : fV[VV.replaceAll("_", "").replace("Secure-", "")]
+                 const ui = ji.c.getItem(ii);
+                 return (0, ji.q)(ui) ? ui : mi[ii.replaceAll("_", "").replace("Secure-", "")]
```

#### 1799. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28310` → after: `L28346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28346) · [Before (L28310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28310)

```diff
-             dV["3PSIDMCSP"] === fV["3PSIDMCSP"] && (dV["3PSIDMCSP"] = (0, kV.h)((0, rV.h)(KV.e))), (0, NV.u)(dV["3PSIDMC"], {
+             vi["3PSIDMCSP"] === mi["3PSIDMCSP"] && (vi["3PSIDMCSP"] = (0, ei.d)((0, ci.f)(li.b))), (0, Bi.v)(vi["3PSIDMC"], {
```

#### 1800. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28312-L28313` → after: `L28348-L28349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28348-L28349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28348-L28349) · [Before (L28312-L28313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28312-L28313)

```diff
-             }), GV || JG.c.markHomepageLoadEnd(), PF && (await xF, PF = !1), YV.i.unsubscribe(HF);
-             const MV = await KG((() => bV.post(dV["3PSIDMC"], ((VV, FV) => (dV["3PSIDMC"] = VV, ek(`${WV.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === sF ? {} : {
+             }), ui || yu.c.markHomepageLoadEnd(), MU && (await wU, MU = !1), Yi.h.unsubscribe(bU);
+             const Pi = await Iu((() => Ci.post(vi["3PSIDMC"], ((ii, Ui) => (vi["3PSIDMC"] = ii, Ye(`${Fi.clientSideServerUrls.indexUrl}/index/metrics/cookies`, null === BU ? {} : {
```

#### 1801. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28343` → after: `L28379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28379) · [Before (L28343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28343)

```diff
-             return dV["3PSIDMCPP"] = gV, (0, hV.f)(!0 === DV), new mF(yV.d.ANONYMOUS, null, LV, jV, RV, dV, null, eV, VV, wV, null !== OV && void 0 !== OV ? OV : [], null !== tV && void 0 !== tV ? tV : null, null !== TV && void 0 !== TV ? TV : null, null !== cV && void 0 !== cV ? … [truncated]
+             return vi["3PSIDMCPP"] = zi, (0, iu.c)(!0 === Hi), new HU(Gi.d.ANONYMOUS, null, Di, Zi, Xi, vi, null, Qi, ii, di, null !== Oi && void 0 !== Oi ? Oi : [], null !== ti && void 0 !== ti ? ti : null, null !== gi && void 0 !== gi ? gi : null, null !== ri && void 0 !== ri ? … [truncated]
```

#### 1802. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28354` → after: `L28390`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28390) · [Before (L28354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28354)

```diff
-           class Vk extends bG.h {
+           class Ue extends Cu.f {
```

#### 1803. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28360` → after: `L28396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28396) · [Before (L28360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28360)

```diff
-               super(`Failed to log in with ${VV}: ${GV}`, null !== (FV = kV.failure) && void 0 !== FV ? FV : "failed", GV, kV.providerCode), this.told = iV
+               super(`Failed to log in with ${ii}: ${ui}`, null !== (Ui = ei.failure) && void 0 !== Ui ? Ui : "failed", ui, ei.providerCode), this.told = Ri
```

#### 1804. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28366-L28367` → after: `L28402-L28403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28402-L28403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28402-L28403) · [Before (L28366-L28367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28366-L28367)

```diff
-             if (kV === oF.LINK && FV.type === yV.d.ANONYMOUS && "linkedElsewhere" === (null === (iV = (0, xG.s)(GV)) || void 0 === iV ? void 0 : iV.errorCode)) throw new Vk(VV, "its login is on another account", {
-               forceSignOut: !(0, IV.d)(VV),
+             if (ei === tU.LINK && Ui.type === Gi.d.ANONYMOUS && "linkedElsewhere" === (null === (Ri = (0, wu.u)(ui)) || void 0 === Ri ? void 0 : Ri.errorCode)) throw new Ue(ii, "its login is on another account", {
+               forceSignOut: !(0, Ii.b)(ii),
```

#### 1805. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28377` → after: `L28413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28413) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28413) · [Before (L28377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28377)

```diff
-             const FV = yV.h[VV];
+             const Ui = Gi.k[ii];
```

#### 1806. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28394` → after: `L28430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28430) · [Before (L28394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28394)

```diff
-             const lV = (0, IV.d)(VV);
+             const Wi = (0, Ii.b)(ii);
```

#### 1807. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28396` → after: `L28432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28432) · [Before (L28396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28396)

```diff
-             const KV = await KG((() => ek(`${WV.clientSideServerUrls.indexUrl}${rF[VV]}`, (async () => ({
+             const li = await Iu((() => Ye(`${Fi.clientSideServerUrls.indexUrl}${oU[ii]}`, (async () => ({
```

#### 1808. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28398` → after: `L28434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28434) · [Before (L28398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28398)

```diff
-                 throw fV = new(pV().AbortError)(VV instanceof Error ? VV : String(VV)), fV
+                 throw mi = new(ki().AbortError)(ii instanceof Error ? ii : String(ii)), mi
```

#### 1809. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28405` → after: `L28441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28441) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28441) · [Before (L28405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28405)

```diff
-                 if (VV === yV.d.GAME_CENTER && (0, xG.k)(GV)) throw GV
+                 if (ii === Gi.d.GAME_CENTER && (0, wu.q)(ui)) throw ui
```

#### 1810. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28408` → after: `L28444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28444) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28444) · [Before (L28408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28408)

```diff
-               if (VV !== yV.d.GAME_CENTER) throw uF[VV](), new bG.d(VV)
+               if (ii !== Gi.d.GAME_CENTER) throw cU[ii](), new Cu.b(ii)
```

#### 1811. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28411-L28413` → after: `L28447-L28449`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28447-L28449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28447-L28449) · [Before (L28411-L28413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28411-L28413)

```diff
-               if (Gk(VV, GV, FV, kV), lV || GV === (null === (iV = fV) || void 0 === iV ? void 0 : iV.originalError) || GV instanceof bG.h) throw GV;
-               return console.error(`Bad response from the server when trying to login with ${VV} Firebase:`, GV), {
-                 error: (0, xG.o)(GV, `An error occurred on ${VV} login! Please report on discord what steps you took to get this error message.`)
+               if (ee(ii, ui, Ui, ei), Wi || ui === (null === (Ri = mi) || void 0 === Ri ? void 0 : Ri.originalError) || ui instanceof Cu.f) throw ui;
+               return console.error(`Bad response from the server when trying to login with ${ii} Firebase:`, ui), {
+                 error: (0, wu.r)(ui, `An error occurred on ${ii} login! Please report on discord what steps you took to get this error message.`)
```

#### 1812. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28416` → after: `L28452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28452) · [Before (L28416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28416)

```diff
-             if (KV.error && lV) throw new xG.c(`The index server refused the ${VV} credential: ${KV.error}`);
+             if (li.error && Wi) throw new wu.h(`The index server refused the ${ii} credential: ${li.error}`);
```

#### 1813. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28446` → after: `L28482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28482) · [Before (L28446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28446)

```diff
-             console.log(`Successfully logged in with ${VV}:`, GV.accountId);
+             console.log(`Successfully logged in with ${ii}:`, ui.accountId);
```

#### 1814. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28449-L28450` → after: `L28485-L28486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28485-L28486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28485-L28486) · [Before (L28449-L28450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28449-L28450)

```diff
-               authProvider: yV.h[VV]
-             }, lV, fV, MV, TV, dV, KV, !0, LV, null !== RV && void 0 !== RV ? RV : [], null !== eV && void 0 !== eV ? eV : null, null !== oV && void 0 !== oV ? oV : null, null !== OV && void 0 !== OV ? OV : [], null !== tV && void 0 !== tV ? tV : 0, null !== qV && void 0 !== qV ? … [truncated]
+               authProvider: Gi.k[ii]
+             }, Wi, mi, Pi, gi, vi, li, !0, Di, null !== Xi && void 0 !== Xi ? Xi : [], null !== Qi && void 0 !== Qi ? Qi : null, null !== si && void 0 !== si ? si : null, null !== Oi && void 0 !== Oi ? Oi : [], null !== ti && void 0 !== ti ? ti : 0, null !== Ti && void 0 !== Ti ? … [truncated]
```

#### 1815. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28478` → after: `L28514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28514) · [Before (L28478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28478)

```diff
-             } = await KG((() => ek(`${WV.clientSideServerUrls.indexUrl}/index/discord/login`, {
+             } = await Iu((() => Ye(`${Fi.clientSideServerUrls.indexUrl}/index/discord/login`, {
```

#### 1816. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28487-L28488` → after: `L28523-L28524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28523-L28524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28523-L28524) · [Before (L28487-L28488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28487-L28488)

```diff
-               Gk(yV.d.DISCORD, VV, GV, kV), console.error("Bad response from the server when trying to login with Discord:", VV), KV = VV instanceof fV.e && 401 === VV.httpCode;
-               const iV = null === (FV = (0, xG.s)(VV)) || void 0 === FV ? void 0 : FV.errorCode;
+               ee(Gi.d.DISCORD, ii, ui, ei), console.error("Bad response from the server when trying to login with Discord:", ii), li = ii instanceof mi.d && 401 === ii.httpCode;
+               const Ri = null === (Ui = (0, wu.u)(ii)) || void 0 === Ui ? void 0 : Ui.errorCode;
```

#### 1817. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28492` → after: `L28528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28528) · [Before (L28492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28492)

```diff
-                 error: (0, xG.o)(VV, (0, nV.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
+                 error: (0, wu.r)(ii, (0, bi.isDiscordClient)() ? "auth:discordLoginFailedRetry" : "auth:gameAccountLoginFailed")
```

#### 1818. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28500-L28502` → after: `L28536-L28538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28536-L28538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28536-L28538) · [Before (L28500-L28502)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28500-L28502)

```diff
-             return (0, nV.isDiscordClient)() && (await FF(VV, RV), MG.e.holdWebGpuForAccountLoss(BV)), console.log("Successfully logged in with Discord!"), lV["3PSIDMCPP"] = eV, (0, RF.c)(gV, !0 === AV), new mF(yV.d.DISCORD, {
-               authProvider: yV.h.DISCORD
-             }, dV, MV, LV, lV, gV, jV, !(0, nV.isDiscordClient)(), wV, null !== OV && void 0 !== OV ? OV : [], null !== tV && void 0 !== tV ? tV : null, null !== cV && void 0 !== cV ? cV : null, null !== pV && void 0 !== pV ? pV : [], null !== aV && void 0 !== aV ? aV : 0, null ! … [truncated]
+             return (0, bi.isDiscordClient)() && (await RU(ii, Xi), Zu.c.holdWebGpuForAccountLoss(ni)), console.log("Successfully logged in with Discord!"), Wi["3PSIDMCPP"] = Qi, (0, zU.c)(zi, !0 === qi), new HU(Gi.d.DISCORD, {
+               authProvider: Gi.k.DISCORD
+             }, vi, Pi, Di, Wi, zi, Zi, !(0, bi.isDiscordClient)(), di, null !== Oi && void 0 !== Oi ? Oi : [], null !== ti && void 0 !== ti ? ti : null, null !== ri && void 0 !== ri ? ri : null, null !== ki && void 0 !== ki ? ki : [], null !== ji && void 0 !== ji ? ji : 0, null ! … [truncated]
```

#### 1819. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28507` → after: `L28543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28543) · [Before (L28507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28507)

```diff
-                 return new bG.h(String(null !== (FV = null === GV || void 0 === GV ? void 0 : GV.message) && void 0 !== FV ? FV : GV), "failed", void 0, (0, bG.k)(VV, GV), {
+                 return new Cu.f(String(null !== (Ui = null === ui || void 0 === ui ? void 0 : ui.message) && void 0 !== Ui ? Ui : ui), "failed", void 0, (0, Cu.k)(ii, ui), {
```

#### 1820. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28517-L28518` → after: `L28553-L28554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28553-L28554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28553-L28554) · [Before (L28517-L28518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28517-L28518)

```diff
-                   if ((0, bG.r)(GV)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
-                   const VV = (0, bG.E)(GV);
+                   if ((0, Cu.s)(ui)) return console.log("CrazyGames says the player is logged in already: asking for their token"), "already";
+                   const ii = (0, Cu.L)(ui);
```

#### 1821. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28522` → after: `L28558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28558) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28558) · [Before (L28522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28522)

```diff
-                     failure: null !== VV && void 0 !== VV ? VV : "failed",
+                     failure: null !== ii && void 0 !== ii ? ii : "failed",
```

#### 1822. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28533` → after: `L28569`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28569) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28569) · [Before (L28533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28533)

```diff
-                 code: bG.i
+                 code: Cu.h
```

#### 1823. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28549` → after: `L28585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28585) · [Before (L28549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28549)

```diff
-               throw new Vk(yV.d.MSN, VV ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (kV = null === iV || void 0 === iV ? void 0 : iV.message) && void 0 !== kV ? kV : iV), {
+               throw new Ue(Gi.d.MSN, ii ? "MSN Play couldn't sign you in. Please try again later." : String(null !== (ei = null === Ri || void 0 === Ri ? void 0 : Ri.message) && void 0 !== ei ? ei : Ri), {
```

#### 1824. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28556` → after: `L28592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28592) · [Before (L28556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28556)

```diff
-             const iV = yV.h[VV],
+             const Ri = Gi.k[ii],
```

#### 1825. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28561` → after: `L28597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28597) · [Before (L28561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28561)

```diff
-               } = await ek(`${WV.clientSideServerUrls.indexUrl}${GV}`, FV, {
+               } = await Ye(`${Fi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
```

#### 1826. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28563-L28564` → after: `L28599-L28600`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28599-L28600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28599-L28600) · [Before (L28563-L28564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28563-L28564)

```diff
-               }, lV).catch((VV => (console.error(`Bad response from the server when trying to get ${iV} context:`, VV), {
-                 error: `An error occurred when logging in with ${iV}! Please report on discord what steps you took to get this error message.`
+               }, Wi).catch((ii => (console.error(`Bad response from the server when trying to get ${Ri} context:`, ii), {
+                 error: `An error occurred when logging in with ${Ri}! Please report on discord what steps you took to get this error message.`
```

#### 1827. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28573` → after: `L28609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28609) · [Before (L28573)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28573)

```diff
-             const lV = yV.h[VV],
+             const Wi = Gi.k[ii],
```

#### 1828. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28595` → after: `L28631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28631) · [Before (L28595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28595)

```diff
-               } = await KG((() => ek(`${WV.clientSideServerUrls.indexUrl}${GV}`, FV, {
+               } = await Iu((() => Ye(`${Fi.clientSideServerUrls.indexUrl}${ui}`, Ui, {
```

#### 1829. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28597-L28598` → after: `L28633-L28634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28633-L28634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28633-L28634) · [Before (L28597-L28598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28597-L28598)

```diff
-               }, fV, NF()))).catch((GV => (Gk(VV, GV, kV, iV), console.error(`Bad response from the server when trying to login with ${lV}:`, GV), {
-                 error: (0, xG.o)(GV, `An error occurred when logging in with ${lV}! Please report on discord what steps you took to get this error message.`)
+               }, mi, pU()))).catch((ui => (ee(ii, ui, ei, Ri), console.error(`Bad response from the server when trying to login with ${Wi}:`, ui), {
+                 error: (0, wu.r)(ui, `An error occurred when logging in with ${Wi}! Please report on discord what steps you took to get this error message.`)
```

#### 1830. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28605` → after: `L28641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28641) · [Before (L28605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28605)

```diff
-             return console.log(`Successfully logged in with ${lV}!`), void 0 !== cV && MG.e.holdWebGpuForAccountLoss(cV), fV["3PSIDMCPP"] = LV, (0, RF.c)(jV, !0 === OV), new mF(VV, {
+             return console.log(`Successfully logged in with ${Wi}!`), void 0 !== ri && Zu.c.holdWebGpuForAccountLoss(ri), mi["3PSIDMCPP"] = Di, (0, zU.c)(Zi, !0 === Oi), new HU(ii, {
```

#### 1831. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28607` → after: `L28643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28643) · [Before (L28607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28607)

```diff
-             }, KV, IV, dV, fV, jV, MV, !0, eV, null !== YV && void 0 !== YV ? YV : [], null !== wV && void 0 !== wV ? wV : null, null !== qV && void 0 !== qV ? qV : null, null !== AV && void 0 !== AV ? AV : [], null !== TV && void 0 !== TV ? TV : 0, null !== pV && void 0 !== pV ? … [truncated]
+             }, li, Ii, vi, mi, Zi, Pi, !0, Qi, null !== Yi && void 0 !== Yi ? Yi : [], null !== di && void 0 !== di ? di : null, null !== Ti && void 0 !== Ti ? Ti : null, null !== qi && void 0 !== qi ? qi : [], null !== gi && void 0 !== gi ? gi : 0, null !== ki && void 0 !== ki ? … [truncated]
```

#### 1832. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28619` → after: `L28655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28655) · [Before (L28619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28619)

```diff
-               if (!GV || !(0, IV.d)(kV)) try {
+               if (!ui || !(0, Ii.b)(ei)) try {
```

#### 1833. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28627` → after: `L28663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28663) · [Before (L28627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28627)

```diff
-             console.error("Failed to set current user context to anonymous:", VV.message), PV.i.isReloading || YV.i.wX("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
+             console.error("Failed to set current user context to anonymous:", ii.message), Ai.c.isReloading || Yi.h.dS("unrecoverableError", "Can't connect to Bloxd!\n\nThis might be the server restarting.\n\nIf this happens repeatedly, please report on Discord what steps you too … [truncated]
```

#### 1834. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28647` → after: `L28683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28683) · [Before (L28647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28647)

```diff
-                     FV = (0, CG.f)(KV);
+                     Ui = (0, fu.g)(li);
```

#### 1835. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28656` → after: `L28692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28692) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28692) · [Before (L28656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28656)

```diff
-                 if (iV === jk.json) LV = async () => (0, FG.h)(VV, await IV(), yV, kV);
+                 if (Ri === Qe.json) Di = async () => (0, Ru.e)(ii, await Ii(), Gi, ei);
```

#### 1836. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28660-L28661` → after: `L28696-L28697`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28696) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28696-L28697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28696-L28697) · [Before (L28660-L28661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28660-L28661)

```diff
-                   } = await FV.e(210).then((() => FV(10470))), kV = GV(await IV()).toString("base64");
-                   LV = () => (0, FG.d)(VV, kV, yV)
+                   } = await Ui.e(212).then((() => Ui(10727))), ei = ui(await Ii()).toString("base64");
+                   Di = () => (0, Ru.b)(ii, ei, Gi)
```

#### 1837. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28671-L28673` → after: `L28707-L28709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28707-L28709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28707-L28709) · [Before (L28671-L28673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28671-L28673)

```diff
-                     PV.i.schedule();
-                     const VV = (0, HV.A)(SV.f.get().getCurrentLanguageCode(), "general:updatedReloading");
-                     return new fV.e(jV.status, VV, VV, null)
+                     Ai.c.schedule();
+                     const ii = (0, Mi.C)(ai.d.get().getCurrentLanguageCode(), "general:updatedReloading");
+                     return new mi.d(Zi.status, ii, ii, null)
```

#### 1838. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28678` → after: `L28714`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28714) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28714) · [Before (L28678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28678)

```diff
-                     return new fV.e(jV.status, jV.status.toString(), null !== (RV = VV.errorMessageForUser) && void 0 !== RV ? RV : null, null !== (eV = VV.errorMessageTranslationParams) && void 0 !== eV ? eV : null, VV)
+                     return new mi.d(Zi.status, Zi.status.toString(), null !== (Xi = ii.errorMessageForUser) && void 0 !== Xi ? Xi : null, null !== (Qi = ii.errorMessageTranslationParams) && void 0 !== Qi ? Qi : null, ii)
```

#### 1839. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28681` → after: `L28717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28717) · [Before (L28681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28681)

```diff
-                 throw new fV.e(jV.status, `${jV.status} ${new URL(VV,location.href).pathname}`, null, null, null, (0, iG.h)(jV))
+                 throw new mi.d(Zi.status, `${Zi.status} ${new URL(ii,location.href).pathname}`, null, null, null, (0, mu.f)(Zi))
```

#### 1840. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28683` → after: `L28719`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28719) · [Before (L28683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28683)

```diff
-             if (LV instanceof fV.e) throw LV;
+             if (Di instanceof mi.d) throw Di;
```

#### 1841. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28701` → after: `L28737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28737) · [Before (L28701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28701)

```diff
-         }, , , , , , , , , VV => {
+         }, , , ii => {
```

#### 1842. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28727` → after: `L28763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28763) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28763) · [Before (L28727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28727)

```diff
-         }, , , , VV => {
+         }, , , ii => {
```

#### 1843. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28734` → after: `L28770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28770) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28770) · [Before (L28734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28734)

```diff
-             this.cX = VV, this.context = GV, this.once = FV || !1
+             this.fn = ii, this.context = ui, this.once = Ui || !1
```

#### 1844. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28740-L28741` → after: `L28776-L28777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28776-L28777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28776-L28777) · [Before (L28740-L28741)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28740-L28741)

```diff
-               yV = FV ? FV + GV : GV;
-             return VV._events[yV] ? VV._events[yV].cX ? VV._events[yV] = [VV._events[yV], KV] : VV._events[yV].push(KV) : (VV._events[yV] = KV, VV._eventsCount++), VV
+               Gi = Ui ? Ui + ui : ui;
+             return ii._events[Gi] ? ii._events[Gi].fn ? ii._events[Gi] = [ii._events[Gi], li] : ii._events[Gi].push(li) : (ii._events[Gi] = li, ii._eventsCount++), ii
```

#### 1845. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28745` → after: `L28781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28781) · [Before (L28745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28745)

```diff
-             0 === --VV._eventsCount ? VV._events = new kV : delete VV._events[GV]
+             0 === --ii._eventsCount ? ii._events = new ei : delete ii._events[ui]
```

#### 1846. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28757` → after: `L28793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28793) · [Before (L28757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28757)

```diff
-             var GV = FV ? FV + VV : VV,
+             var ui = Ui ? Ui + ii : ii,
```

#### 1847. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28760-L28761` → after: `L28796-L28797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28796-L28797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28796-L28797) · [Before (L28760-L28761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28760-L28761)

```diff
-             if (kV.cX) return [kV.cX];
-             for (var iV = 0, lV = kV.length, fV = new Array(lV); iV < lV; iV++) fV[iV] = kV[iV].cX;
+             if (ei.fn) return [ei.fn];
+             for (var Ri = 0, Wi = ei.length, mi = new Array(Wi); Ri < Wi; Ri++) mi[Ri] = ei[Ri].fn;
```

#### 1848. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28764` → after: `L28800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28800) · [Before (L28764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28764)

```diff
-             var GV = FV ? FV + VV : VV,
+             var ui = Ui ? Ui + ii : ii,
```

#### 1849. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28766` → after: `L28802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28802) · [Before (L28766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28766)

```diff
-             return kV ? kV.cX ? 1 : kV.length : 0
+             return ei ? ei.fn ? 1 : ei.length : 0
```

#### 1850. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28768` → after: `L28804`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28804) · [Before (L28768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28768)

```diff
-             var KV = FV ? FV + VV : VV;
+             var li = Ui ? Ui + ii : ii;
```

#### 1851. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28772-L28773` → after: `L28808-L28809`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28808-L28809)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28808-L28809) · [Before (L28772-L28773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28772-L28773)

```diff
-             if (dV.cX) {
-               switch (dV.once && this.removeListener(VV, dV.cX, void 0, !0), XV) {
+             if (vi.fn) {
+               switch (vi.once && this.removeListener(ii, vi.fn, void 0, !0), Si) {
```

#### 1852. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28775` → after: `L28811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28811) · [Before (L28775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28775)

```diff
-                   return dV.cX.call(dV.context), !0;
+                   return vi.fn.call(vi.context), !0;
```

#### 1853. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28777` → after: `L28813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28813) · [Before (L28777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28777)

```diff
-                   return dV.cX.call(dV.context, GV), !0;
+                   return vi.fn.call(vi.context, ui), !0;
```

#### 1854. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28779` → after: `L28815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28815) · [Before (L28779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28779)

```diff
-                   return dV.cX.call(dV.context, GV, kV), !0;
+                   return vi.fn.call(vi.context, ui, ei), !0;
```

#### 1855. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28781` → after: `L28817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28817) · [Before (L28781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28781)

```diff
-                   return dV.cX.call(dV.context, GV, kV, iV), !0;
+                   return vi.fn.call(vi.context, ui, ei, Ri), !0;
```

#### 1856. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28783` → after: `L28819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28819) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28819) · [Before (L28783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28783)

```diff
-                   return dV.cX.call(dV.context, GV, kV, iV, lV), !0;
+                   return vi.fn.call(vi.context, ui, ei, Ri, Wi), !0;
```

#### 1857. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28785` → after: `L28821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28821) · [Before (L28785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28785)

```diff
-                   return dV.cX.call(dV.context, GV, kV, iV, lV, fV), !0
+                   return vi.fn.call(vi.context, ui, ei, Ri, Wi, mi), !0
```

#### 1858. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28788` → after: `L28824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28824) · [Before (L28788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28788)

```diff
-               dV.cX.apply(dV.context, yV)
+               vi.fn.apply(vi.context, Gi)
```

#### 1859. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28791` → after: `L28827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28827) · [Before (L28791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28791)

```diff
-               for (IV = 0; IV < LV; IV++) switch (dV[IV].once && this.removeListener(VV, dV[IV].cX, void 0, !0), XV) {
+               for (Ii = 0; Ii < Di; Ii++) switch (vi[Ii].once && this.removeListener(ii, vi[Ii].fn, void 0, !0), Si) {
```

#### 1860. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28793` → after: `L28829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28829) · [Before (L28793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28793)

```diff
-                   dV[IV].cX.call(dV[IV].context);
+                   vi[Ii].fn.call(vi[Ii].context);
```

#### 1861. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28796` → after: `L28832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28832) · [Before (L28796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28796)

```diff
-                   dV[IV].cX.call(dV[IV].context, GV);
+                   vi[Ii].fn.call(vi[Ii].context, ui);
```

#### 1862. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28799` → after: `L28835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28835) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28835) · [Before (L28799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28799)

```diff
-                   dV[IV].cX.call(dV[IV].context, GV, kV);
+                   vi[Ii].fn.call(vi[Ii].context, ui, ei);
```

#### 1863. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28802` → after: `L28838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28838) · [Before (L28802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28802)

```diff
-                   dV[IV].cX.call(dV[IV].context, GV, kV, iV);
+                   vi[Ii].fn.call(vi[Ii].context, ui, ei, Ri);
```

#### 1864. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28807` → after: `L28843`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28843) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28843) · [Before (L28807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28807)

```diff
-                   dV[IV].cX.apply(dV[IV].context, yV)
+                   vi[Ii].fn.apply(vi[Ii].context, Gi)
```

#### 1865. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28816` → after: `L28852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28852) · [Before (L28816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28816)

```diff
-             var lV = FV ? FV + VV : VV;
+             var Wi = Ui ? Ui + ii : ii;
```

#### 1866. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28820` → after: `L28856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28856) · [Before (L28820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28820)

```diff
-             if (KV.cX) KV.cX !== GV || iV && !KV.once || kV && KV.context !== kV || fV(this, lV);
+             if (li.fn) li.fn !== ui || Ri && !li.once || ei && li.context !== ei || mi(this, Wi);
```

#### 1867. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28822-L28823` → after: `L28858-L28859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28858-L28859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28858-L28859) · [Before (L28822-L28823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28822-L28823)

```diff
-               for (var yV = 0, IV = [], dV = KV.length; yV < dV; yV++)(KV[yV].cX !== GV || iV && !KV[yV].once || kV && KV[yV].context !== kV) && IV.push(KV[yV]);
-               IV.length ? this._events[lV] = 1 === IV.length ? IV[0] : IV : fV(this, lV)
+               for (var Gi = 0, Ii = [], vi = li.length; Gi < vi; Gi++)(li[Gi].fn !== ui || Ri && !li[Gi].once || ei && li[Gi].context !== ei) && Ii.push(li[Gi]);
+               Ii.length ? this._events[Wi] = 1 === Ii.length ? Ii[0] : Ii : mi(this, Wi)
```

#### 1868. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28826` → after: `L28862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28862) · [Before (L28826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28826)

```diff
-           }, KV.prototype.wM = function(VV) {
+           }, li.prototype.vP = function(ii) {
```

#### 1869. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28828` → after: `L28864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28864) · [Before (L28828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28828)

```diff
-             return VV ? (GV = FV ? FV + VV : VV, this._events[GV] && fV(this, GV)) : (this._events = new kV, this._eventsCount = 0), this
+             return ii ? (ui = Ui ? Ui + ii : ii, this._events[ui] && mi(this, ui)) : (this._events = new ei, this._eventsCount = 0), this
```

#### 1870. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28830-L28831` → after: `L28866-L28867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28866-L28867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28866-L28867) · [Before (L28830-L28831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28830-L28831)

```diff
-         }, , , , , (VV, GV, FV) => {
-           const kV = FV(1495),
+         }, , (ii, ui, Ui) => {
+           const ei = Ui(1410),
```

#### 1871. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28851` → after: `L28887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28887) · [Before (L28851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28851)

```diff
-                 if (!(IV instanceof Error)) return void fV(new TypeError(`Non-error was thrown: "${IV}". You should only throw errors.`));
+                 if (!(Ii instanceof Error)) return void mi(new TypeError(`Non-error was thrown: "${Ii}". You should only throw errors.`));
```

#### 1872. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28871-L28874` → after: `L28907-L28910`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28907) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28907-L28910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28907-L28910) · [Before (L28871-L28874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28871-L28874)

```diff
-         }, , (VV, GV, FV) => {
-           VV.exports = FV(1504)
-         }, , , , , , , , , (VV, GV, FV) => {
-           var kV = FV(1510);
+         }, , , (ii, ui, Ui) => {
+           ii.exports = Ui(1415)
+         }, , , , , (ii, ui, Ui) => {
+           var ei = Ui(1423);
```

#### 1873. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28919` → after: `L28955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R28955) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L28955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L28955) · [Before (L28919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28919)

```diff
-         }, , , , , , VV => {
+         }, , , , , , , , ii => {
```

#### 1874. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28969` → after: `L29005`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29005) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29005) · [Before (L28969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28969)

```diff
-         }, , (VV, GV, FV) => {
+         }, , , , , , (ii, ui, Ui) => {
```

#### 1875. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28973` → after: `L29009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29009) · [Before (L28973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28973)

```diff
-           var kV = FV(36);
+           var ei = Ui(45);
```

#### 1876. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28986` → after: `L29022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29022) · [Before (L28986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28986)

```diff
-                 fV - KV >= 1e3 && (KV = fV, yV = 0), (yV < 2 || 32 * (lV === FV.length && (GV(FV), lV = 0), FV[lV++] / 2 ** 32) * (yV / 2) ** 2 < 1) && ((0, kV.u)() && (iV = "2 "), yV += VV() - fV)
+                 mi - li >= 1e3 && (li = mi, Gi = 0), (Gi < 2 || 32 * (Wi === Ui.length && (ui(Ui), Wi = 0), Ui[Wi++] / 2 ** 32) * (Gi / 2) ** 2 < 1) && ((0, ei.o)() && (Ri = "2 "), Gi += ii() - mi)
```

#### 1877. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28991` → after: `L29027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29027) · [Before (L28991)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28991)

```diff
-         }, , , , , (VV, GV, FV) => {
+         }, , , , , , , , , (ii, ui, Ui) => {
```

#### 1878. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28993` → after: `L29029`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29029) · [Before (L28993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28993)

```diff
-             c: () => YV
+             d: () => Yi
```

#### 1879. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L28995-L28998` → after: `L29031-L29034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29031-L29034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29031-L29034) · [Before (L28995-L28998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L28995-L28998)

```diff
-           var kV = FV(116),
-             iV = FV(1526),
-             lV = FV(1533),
-             fV = FV(1540);
+           var ei = Ui(121),
+             Ri = Ui(1442),
+             Wi = Ui(1445),
+             mi = Ui(1449);
```

#### 1880. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29020` → after: `L29056`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29056) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29056) · [Before (L29020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29020)

```diff
-                   of VV.reverse()) FV.insertBefore(GV, null !== kV && kV.parentNode === FV ? kV : null);
+                   of ii.reverse()) Ui.insertBefore(ui, null !== ei && ei.parentNode === Ui ? ei : null);
```

#### 1881. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29031` → after: `L29067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29067) · [Before (L29031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29031)

```diff
-             const FV = null !== (VV = (new Error).stack) && void 0 !== VV ? VV : "";
+             const Ui = null !== (ii = (new Error).stack) && void 0 !== ii ? ii : "";
```

#### 1882. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29107` → after: `L29143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29143) · [Before (L29107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29107)

```diff
-                   }), 0)))), eV.call(this, VV, null !== (iV = lV) && void 0 !== iV ? iV : GV, FV)
+                   }), 0)))), Qi.call(this, ii, null !== (Ri = Wi) && void 0 !== Ri ? Ri : ui, Ui)
```

#### 1883. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29112` → after: `L29148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29148) · [Before (L29112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29112)

```diff
-                   }(VV, GV)) && void 0 !== kV ? kV : GV, FV)
+                   }(ii, ui)) && void 0 !== ei ? ei : ui, Ui)
```

#### 1884. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29183` → after: `L29219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29219) · [Before (L29183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29183)

```diff
-                 window.onRecaptchaLoaded = VV, (0, iV.e)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${MV}`, {}, !1).catch((VV => {
+                 window.onRecaptchaLoaded = ii, (0, Ri.b)(`https://www.recaptcha.net/recaptcha/api.js?onload=onRecaptchaLoaded&render=${Pi}`, {}, !1).catch((ii => {
```

#### 1885. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29196` → after: `L29232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29232) · [Before (L29196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29196)

```diff
-                 iV(new Error(`Recaptcha didn't ${FV} within ${GV} ms`))
+                 Ri(new Error(`Recaptcha didn't ${Ui} within ${ui} ms`))
```

#### 1886. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29211-L29213` → after: `L29247-L29249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29247-L29249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29247-L29249) · [Before (L29211-L29213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29211-L29213)

```diff
-                     const kV = null !== VV && VV > 0 ? VV : GV ? 16e3 : null;
-                     return null === kV ? FV : Math.max(FV, Math.ceil(37e7 / (.25 * kV)))
-                   }((0, lV.d)(), (0, fV.b)(), 15e3), "load"), await LV.whenReady(1e4), await eV(window.grecaptcha.execute(MV, {
+                     const ei = null !== ii && ii > 0 ? ii : ui ? 16e3 : null;
+                     return null === ei ? Ui : Math.max(Ui, Math.ceil(37e7 / (.25 * ei)))
+                   }((0, Wi.d)(), (0, mi.c)(), 15e3), "load"), await Di.whenReady(1e4), await Qi(window.grecaptcha.execute(Pi, {
```

#### 1887. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29224` → after: `L29260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29260) · [Before (L29224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29224)

```diff
-             YV = kV.featureFlags.useRecaptcha ? gV : {
+             Yi = ei.featureFlags.useRecaptcha ? zi : {
```

#### 1888. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29229` → after: `L29265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29265) · [Before (L29229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29229)

```diff
-         }, , , , , , , , , (VV, GV, FV) => {
+         }, , , , (ii, ui, Ui) => {
```

#### 1889. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29231` → after: `L29267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29267) · [Before (L29231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29231)

```diff
-             e: () => lV
+             b: () => Wi
```

#### 1890. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29233-L29234` → after: `L29269-L29270`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29269-L29270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29269-L29270) · [Before (L29233-L29234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29233-L29234)

```diff
-           var kV = FV(27),
-             iV = FV(21);
+           var ei = Ui(31),
+             Ri = Ui(22);
```

#### 1891. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29243` → after: `L29279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29279) · [Before (L29243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29243)

```diff
-                   fV(new Error(`Failed to load script ${VV}`, {
+                   mi(new Error(`Failed to load script ${ii}`, {
```

#### 1892. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29250` → after: `L29286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29286) · [Before (L29250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29250)

```diff
-               !FV || iV.e.get("requiredLibrariesLoaded") ? KV() : kV.i.subscribe("requiredLibrariesLoaded", (() => {
+               !Ui || Ri.c.get("requiredLibrariesLoaded") ? li() : ei.h.subscribe("requiredLibrariesLoaded", (() => {
```

#### 1893. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29255` → after: `L29291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29291) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29291) · [Before (L29255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29255)

```diff
-         }, , , , , , , (VV, GV, FV) => {
+         }, , , (ii, ui, Ui) => {
```

#### 1894. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29258` → after: `L29294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29294) · [Before (L29258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29258)

```diff
-             e: () => lV
+             h: () => Wi
```

#### 1895. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29260` → after: `L29296`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29296) · [Before (L29260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29260)

```diff
-           var kV = FV(1540);
+           var ei = Ui(1449);
```

#### 1896. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29264` → after: `L29300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29300) · [Before (L29264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29264)

```diff
-               return (0, kV.j)(performance.getEntriesByType("resource"))
+               return (0, ei.k)(performance.getEntriesByType("resource"))
```

#### 1897. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29271` → after: `L29307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29307) · [Before (L29271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29271)

```diff
-             return (0, kV.c)(iV(), navigator.connection)
+             return (0, ei.d)(Ri(), navigator.connection)
```

#### 1898. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29273` → after: `L29309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29309) · [Before (L29273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29273)

```diff
-         }, , , , , , , (VV, GV, FV) => {
+         }, , , , (ii, ui, Ui) => {
```

#### 1899. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29277` → after: `L29312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29312) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29312) · [Before (L29277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29277)

```diff
-             g: () => KV,
+             d: () => Si,
```

#### 1900. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29279-L29280` → after: `L29314-L29316`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29314) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29314-L29316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29314-L29316) · [Before (L29279-L29280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29279-L29280)

```diff
-             j: () => dV,
-             m: () => fV,
+             i: () => Pi,
+             k: () => vi,
+             l: () => mi,
```

#### 1901. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29344-L29347` → after: `L29380-L29384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29380-L29384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29380-L29384) · [Before (L29344-L29347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29344-L29347)

```diff
-             b: () => MV,
-             e: () => yV,
-             h: () => KV,
-             k: () => wV,
+             d: () => Pi,
+             g: () => Gi,
+             i: () => li,
+             j: () => di,
+             l: () => Yi,
```

#### 1902. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29349-L29351` → after: `L29386-L29387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29386-L29387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29386-L29387) · [Before (L29349-L29351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29349-L29351)

```diff
-             p: () => RV,
-             s: () => XV,
-             t: () => gV
+             q: () => Si,
+             u: () => zi
```

#### 1903. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29353-L29355` → after: `L29389-L29391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29389-L29391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29389-L29391) · [Before (L29353-L29355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29353-L29355)

```diff
-           var kV = FV(1227),
-             iV = FV(36),
-             lV = FV(116);
+           var ei = Ui(1182),
+             Ri = Ui(45),
+             Wi = Ui(121);
```

#### 1904. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29368` → after: `L29404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29404) · [Before (L29368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29368)

```diff
-             return `_${btoa(VV)}`
+             return `_${btoa(ii)}`
```

#### 1905. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29372` → after: `L29408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29408) · [Before (L29372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29372)

```diff
-             return `${IV}${btoa(VV)}${dV(GV)}`
+             return `${Ii}${btoa(ii)}${vi(ui)}`
```

#### 1906. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29384` → after: `L29420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29420) · [Before (L29384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29384)

```diff
-             iV.j.setItem(LV, (Date.now() + jV).toString())
+             Ri.i.setItem(Di, (Date.now() + Zi).toString())
```

#### 1907. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29390` → after: `L29426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29426) · [Before (L29390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29390)

```diff
-               GV = Number(iV.j.getItem(eV));
+               ui = Number(Ri.i.getItem(Qi));
```

#### 1908. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29395` → after: `L29431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29431) · [Before (L29395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29395)

```diff
-             iV.j.setItem(eV, Date.now().toString())
+             Ri.i.setItem(Qi, Date.now().toString())
```

#### 1909. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29400` → after: `L29436`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29436) · [Before (L29400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29400)

```diff
-             const VV = iV.j.getItem(LV);
+             const ii = Ri.i.getItem(Di);
```

#### 1910. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29407` → after: `L29443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29443) · [Before (L29407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29407)

```diff
-         }, , , , , , , , , (VV, GV, FV) => {
+         }, , , , , , , , (ii, ui, Ui) => {
```

#### 1911. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29412` → after: `L29448`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29448) · [Before (L29412)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29412)

```diff
-             g: () => aV
+             f: () => ji
```

#### 1912. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29414-L29423` → after: `L29450-L29462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29450) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29450-L29462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29450-L29462) · [Before (L29414-L29423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29414-L29423)

```diff
-           var kV = FV(76),
-             iV = FV(116),
-             lV = FV(1565),
-             fV = FV(1821),
-             KV = FV(1828),
-             yV = FV(1807),
-             IV = FV(1643),
-             dV = FV(1683),
-             XV = FV(1690),
-             MV = FV(1526),
+           var ei = Ui(80),
+             Ri = Ui(121),
+             Wi = Ui(1470),
+             mi = Ui(1737),
+             li = Ui(1746),
+             Gi = Ui(1725),
+             Ii = Ui(1554),
+             vi = Ui(1590),
+             Si = Ui(1598),
+             Pi = Ui(1442),
+             Di = Ui(1612),
+             Zi = Ui(1688),
+             Xi = Ui(1696),
```

#### 1913. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29425-L29433` → after: `L29464-L29469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29464-L29469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29464-L29469) · [Before (L29425-L29433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29425-L29433)

```diff
-             jV = FV(1773),
-             RV = FV(1779),
-             eV = FV(1786),
-             gV = FV(1549),
-             YV = FV(1789),
-             wV = FV(1795),
-             oV = FV(1799),
-             OV = FV(1771),
-             tV = FV(1812);
+             zi = Ui(1458),
+             Yi = Ui(1705),
+             di = Ui(1708),
+             si = Ui(1718),
+             Oi = Ui(1686),
+             ti = Ui(1734);
```

#### 1914. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29450` → after: `L29486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29486) · [Before (L29450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29450)

```diff
-                 const iV = null !== (GV = null === (FV = VV.attribution) || void 0 === FV || null === (kV = FV[0]) || void 0 === kV ? void 0 : kV.containerSrc) && void 0 !== GV ? GV : "";
+                 const Ri = null !== (ui = null === (Ui = ii.attribution) || void 0 === Ui || null === (ei = Ui[0]) || void 0 === ei ? void 0 : ei.containerSrc) && void 0 !== ui ? ui : "";
```

#### 1915. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29473` → after: `L29509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29509) · [Before (L29473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29473)

```diff
-           var pV = FV(1444);
+           var ki = Ui(1366);
```

#### 1916. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29538` → after: `L29574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29574) · [Before (L29538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29538)

```diff
-             return (0, wV.o)(KV.sb).then((kV => {
+             return (0, di.l)(li.rb).then((ei => {
```

#### 1917. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29547` → after: `L29583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29583) · [Before (L29547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29547)

```diff
-             }), LV.Mw), () => {
+             }), Di.rY), () => {
```

#### 1918. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29569` → after: `L29605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29605) · [Before (L29569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29569)

```diff
-                       return await (0, MV.e)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void VV()
+                       return await (0, Pi.b)("https://challenges.cloudflare.com/turnstile/v0/api.js?onload=onTurnstileLoaded", {}, !1), void ii()
```

#### 1919. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29579` → after: `L29615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29615) · [Before (L29579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29579)

```diff
-                     console.error(VV), (0, LV.Mw)(VV), FV && kV && (0, gV.p)(), iV(VV)
+                     console.error(ii), (0, Di.rY)(ii), Ui && ei && (0, zi.m)(), Ri(ii)
```

#### 1920. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29586` → after: `L29622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29622) · [Before (L29586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29586)

```diff
-                     console.error(GV), (0, LV.Mw)(GV), (0, jV.h)(VV), lV(GV)
+                     console.error(ui), (0, Di.rY)(ui), (0, Zi.l)(ii), Wi(ui)
```

#### 1921. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29596` → after: `L29632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29632) · [Before (L29596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29596)

```diff
-                 whenTurnstileLoaded: () => GV ? iV : (kV = !0, lV),
+                 whenTurnstileLoaded: () => ui ? Ri : (ei = !0, Wi),
```

#### 1922. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29599` → after: `L29635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29635) · [Before (L29599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29599)

```diff
-                   const fV = new BV(iV, lV, VV, GV, null !== kV && void 0 !== kV ? kV : null);
+                   const mi = new ni(Ri, Wi, ii, ui, null !== ei && void 0 !== ei ? ei : null);
```

#### 1923. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29619` → after: `L29655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29655) · [Before (L29619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29619)

```diff
-             DV ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === zV ? GV = "silent" : "shown" !== zV ? VV ? GV = JV ? "shown" : "silent" : "hidden" === zV && (0, eV.e)() && (GV = "silent") : !VV && WV && (GV = "silent") : GV = "hidden", GV !== zV && … [truncated]
+             Hi ? arguments.length > 0 && void 0 !== arguments[0] && arguments[0] && "shown" === Li ? ui = "silent" : "shown" !== Li ? ii ? ui = Ni ? "shown" : "silent" : "hidden" === Li && (0, Qi.f)() && (ui = "silent") : !ii && Fi && (ui = "silent") : ui = "hidden", ui !== Li && … [truncated]
```

#### 1924. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29631` → after: `L29667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29667) · [Before (L29631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29631)

```diff
-                   }(VV, (0, eV.e)());
+                   }(ii, (0, Qi.f)());
```

#### 1925. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29633` → after: `L29669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29669) · [Before (L29633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29633)

```diff
-                   "silent" === VV ? GV.setAttribute("inert", "") : GV.removeAttribute("inert"), "shown" === VV && (0, jV.d)()
+                   "silent" === ii ? ui.setAttribute("inert", "") : ui.removeAttribute("inert"), "shown" === ii && (0, Zi.h)()
```

#### 1926. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29635` → after: `L29671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29671) · [Before (L29635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29635)

```diff
-                 "shown" === VV ? (0, XV.w)(aV) : (0, XV.u)(aV)
+                 "shown" === ii ? (0, Si.C)(ji) : (0, Si.y)(ji)
```

#### 1927. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29639` → after: `L29675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29675) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29675) · [Before (L29639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29639)

```diff
-                 VV && (VV.style.visibility = "silent" === zV && (0, eV.e)() && !JV ? "visible" : "")
+                 ii && (ii.style.visibility = "silent" === Li && (0, Qi.f)() && !Ni ? "visible" : "")
```

#### 1928. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29658` → after: `L29694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29694) · [Before (L29658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29658)

```diff
-               } = (0, lV.D)(), GV = async () => {
+               } = (0, Wi.H)(), ui = async () => {
```

#### 1929. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29666` → after: `L29702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29702) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29702) · [Before (L29666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29666)

```diff
-                   sitekey: null !== (VV = null === (GV = (0, oV.e)()) || void 0 === GV ? void 0 : GV.siteKey) && void 0 !== VV ? VV : yV.d,
+                   sitekey: null !== (ii = null === (ui = (0, si.c)()) || void 0 === ui ? void 0 : ui.siteKey) && void 0 !== ii ? ii : Gi.f,
```

#### 1930. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29672` → after: `L29708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29708) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29708) · [Before (L29672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29672)

```diff
-                   ...(0, eV.e)() ? {
+                   ...(0, Qi.f)() ? {
```

#### 1931. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29679` → after: `L29715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29715) · [Before (L29679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29679)

```diff
-                     (0, jV.b)(), kV === QV && (JV = !0, bV())
+                     (0, Zi.e)(), ei === uu && (Ni = !0, Ci())
```

#### 1932. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29682` → after: `L29718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29718) · [Before (L29682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29682)

```diff
-                     (0, jV.j)(VV), FV.reject(new YV.c(String(VV), Math.round(performance.now() - iV)))
+                     (0, Zi.p)(ii), Ui.reject(new Yi.g(String(ii), Math.round(performance.now() - Ri)))
```

#### 1933. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29698` → after: `L29734`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29734) · [Before (L29698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29698)

```diff
-                     iV = tV.d ? cV("long-animation-frame", FV) : null,
+                     Ri = ti.e ? ri("long-animation-frame", Ui) : null,
```

#### 1934. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29706` → after: `L29742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29742) · [Before (L29706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29706)

```diff
-                       null === iV || void 0 === iV || iV.takeRecords().forEach(FV), null === iV || void 0 === iV || iV.disconnect(), null === lV || void 0 === lV || lV.takeRecords().forEach(kV), null === lV || void 0 === lV || lV.disconnect(), (0, jV.k)({
+                       null === Ri || void 0 === Ri || Ri.takeRecords().forEach(Ui), null === Ri || void 0 === Ri || Ri.disconnect(), null === Wi || void 0 === Wi || Wi.takeRecords().forEach(ei), null === Wi || void 0 === Wi || Wi.disconnect(), (0, Zi.q)({
```

#### 1935. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29711` → after: `L29747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29747) · [Before (L29711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29711)

```diff
-                         frames: null !== (yV = null === (XV = GV) || void 0 === XV ? void 0 : XV.read()) && void 0 !== yV ? yV : null
+                         frames: null !== (Gi = null === (Si = ui) || void 0 === Si ? void 0 : Si.read()) && void 0 !== Gi ? Gi : null
```

#### 1936. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29718` → after: `L29754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29754) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29754) · [Before (L29718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29718)

```diff
-                   iV = performance.now(), hV = window.turnstile.render(`#${NV}`, lV), (0, jV.n)(FV.trigger), null !== FV.deadlineMs && (KV = setTimeout((() => {
+                   Ri = performance.now(), iu = window.turnstile.render(`#${Bi}`, Wi), (0, Zi.r)(Ui.trigger), null !== Ui.deadlineMs && (li = setTimeout((() => {
```

#### 1937. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29722` → after: `L29758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29758) · [Before (L29722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29722)

```diff
-                   (0, LV.Mw)(IV), FV.reject(IV instanceof Error ? IV : new Error(String(IV)))
+                   (0, Di.rY)(Ii), Ui.reject(Ii instanceof Error ? Ii : new Error(String(Ii)))
```

#### 1938. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29745` → after: `L29781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29781) · [Before (L29745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29745)

```diff
-                   children: [(0, pV.jsx)(dV.d, {
+                   children: [(0, ki.jsx)(vi.c, {
```

#### 1939. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29757` → after: `L29793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29793) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29793) · [Before (L29757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29757)

```diff
-         }, , , , , , , (VV, GV, FV) => {
+         }, , , , (ii, ui, Ui) => {
```

#### 1940. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29763-L29766` → after: `L29799-L29802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29799-L29802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29799-L29802) · [Before (L29763-L29766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29763-L29766)

```diff
-             n: () => gV,
-             p: () => oV,
-             s: () => jV.h,
-             C: () => eV,
+             q: () => zi,
+             s: () => si,
+             t: () => Zi.m,
+             F: () => Qi,
```

#### 1941. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29768-L29770` → after: `L29804-L29806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29804) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29804-L29806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29804-L29806) · [Before (L29768-L29770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29768-L29770)

```diff
-             z: () => AV,
-             A: () => YV,
-             D: () => rV
+             y: () => qi,
+             C: () => Yi,
+             H: () => ci
```

#### 1942. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29772-L29775` → after: `L29808-L29811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29808-L29811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29808-L29811) · [Before (L29772-L29775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29772-L29775)

```diff
-           var kV = FV(76),
-             iV = FV(89);
-           const lV = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
-           var fV = FV(1570);
+           var ei = Ui(80),
+             Ri = Ui(96);
+           const Wi = JSON.parse('{"general":{"autoPickupInventoryFull":"Inventory full!","submit":"Submit","chooseFolder":"Choose Folder","chooseZip":"Choose .zip","resume":"Resume","create":"Create","play":"Play","copy":"Copy","copied":"Copied","playerJoined":"{{name}} joined"," … [truncated]
+           var mi = Ui(1476);
```

#### 1943. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29778-L29783` → after: `L29814-L29819`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29814) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29814-L29819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29814-L29819) · [Before (L29778-L29783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29778-L29783)

```diff
-           var IV = FV(1572),
-             dV = FV(1623),
-             XV = FV(472),
-             MV = FV(481),
-             LV = FV(169),
-             jV = FV(1628);
+           var Ii = Ui(1478),
+             vi = Ui(1521),
+             Si = Ui(458),
+             Pi = Ui(476),
+             Di = Ui(171),
+             Zi = Ui(1537);
```

#### 1944. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29785` → after: `L29821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29821) · [Before (L29785)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29785)

```diff
-             [dV.e.ARABIC]: {
+             [vi.b.ARABIC]: {
```

#### 1945. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29787` → after: `L29823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29823) · [Before (L29787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29787)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/ar.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ar.json`
```

#### 1946. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29789` → after: `L29825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29825) · [Before (L29789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29789)

```diff
-             [dV.e.GERMAN]: {
+             [vi.b.GERMAN]: {
```

#### 1947. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29791` → after: `L29827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29827) · [Before (L29791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29791)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/de.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/de.json`
```

#### 1948. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29793` → after: `L29829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29829) · [Before (L29793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29793)

```diff
-             [dV.e.ENGLISH]: {
+             [vi.b.ENGLISH]: {
```

#### 1949. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29800` → after: `L29836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29836) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29836) · [Before (L29800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29800)

```diff
-             [dV.e.SPANISH]: {
+             [vi.b.SPANISH]: {
```

#### 1950. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29802` → after: `L29838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29838) · [Before (L29802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29802)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/es.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/es.json`
```

#### 1951. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29804` → after: `L29840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29840) · [Before (L29804)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29804)

```diff
-             [dV.e.FRENCH]: {
+             [vi.b.FRENCH]: {
```

#### 1952. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29806` → after: `L29842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29842) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29842) · [Before (L29806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29806)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/fr.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/fr.json`
```

#### 1953. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29808` → after: `L29844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29844) · [Before (L29808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29808)

```diff
-             [dV.e.HINDI]: {
+             [vi.b.HINDI]: {
```

#### 1954. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29810` → after: `L29846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29846) · [Before (L29810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29810)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/hi.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/hi.json`
```

#### 1955. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29812` → after: `L29848`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29848) · [Before (L29812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29812)

```diff
-             [dV.e.INDONESIAN]: {
+             [vi.b.INDONESIAN]: {
```

#### 1956. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29814` → after: `L29850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29850) · [Before (L29814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29814)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/id.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/id.json`
```

#### 1957. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29816` → after: `L29852`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29852) · [Before (L29816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29816)

```diff
-             [dV.e.ITALIAN]: {
+             [vi.b.ITALIAN]: {
```

#### 1958. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29818` → after: `L29854`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29854) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29854) · [Before (L29818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29818)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/it.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/it.json`
```

#### 1959. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29820` → after: `L29856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29856) · [Before (L29820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29820)

```diff
-             [dV.e.JAPANESE]: {
+             [vi.b.JAPANESE]: {
```

#### 1960. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29822` → after: `L29858`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29858) · [Before (L29822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29822)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/ja.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ja.json`
```

#### 1961. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29824` → after: `L29860`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29860) · [Before (L29824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29824)

```diff
-             [dV.e.DUTCH]: {
+             [vi.b.DUTCH]: {
```

#### 1962. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29826` → after: `L29862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29862) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29862) · [Before (L29826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29826)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/nl.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/nl.json`
```

#### 1963. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29828` → after: `L29864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29864) · [Before (L29828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29828)

```diff
-             [dV.e.PORTUGUESE]: {
+             [vi.b.PORTUGUESE]: {
```

#### 1964. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29830` → after: `L29866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29866) · [Before (L29830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29830)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/pt.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/pt.json`
```

#### 1965. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29832` → after: `L29868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29868) · [Before (L29832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29832)

```diff
-             [dV.e.PORTUGUESE_BRAZILIAN]: {
+             [vi.b.PORTUGUESE_BRAZILIAN]: {
```

#### 1966. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29834` → after: `L29870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29870) · [Before (L29834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29834)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/pt-br.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/pt-br.json`
```

#### 1967. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29836` → after: `L29872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29872) · [Before (L29836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29836)

```diff
-             [dV.e.RUSSIAN]: {
+             [vi.b.RUSSIAN]: {
```

#### 1968. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29838` → after: `L29874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29874) · [Before (L29838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29838)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/ru.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ru.json`
```

#### 1969. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29840` → after: `L29876`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29876)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29876) · [Before (L29840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29840)

```diff
-             [dV.e.TAMIL]: {
+             [vi.b.TAMIL]: {
```

#### 1970. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29842` → after: `L29878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29878) · [Before (L29842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29842)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/ta.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/ta.json`
```

#### 1971. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29844` → after: `L29880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29880) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29880) · [Before (L29844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29844)

```diff
-             [dV.e.TURKISH]: {
+             [vi.b.TURKISH]: {
```

#### 1972. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29846` → after: `L29882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29882) · [Before (L29846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29846)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/tr.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/tr.json`
```

#### 1973. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29848` → after: `L29884`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29884) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29884)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29884) · [Before (L29848)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29848)

```diff
-             [dV.e.VIETNAMESE]: {
+             [vi.b.VIETNAMESE]: {
```

#### 1974. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29850` → after: `L29886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29886) · [Before (L29850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29850)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/vi.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/vi.json`
```

#### 1975. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29852` → after: `L29888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29888) · [Before (L29852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29852)

```diff
-             [dV.e.CHINESE_SIMPLIFIED]: {
+             [vi.b.CHINESE_SIMPLIFIED]: {
```

#### 1976. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29854` → after: `L29890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29890) · [Before (L29854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29854)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/zh-Hans.json`
```

#### 1977. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29856` → after: `L29892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29892) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29892) · [Before (L29856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29856)

```diff
-             [dV.e.CHINESE_TRADITIONAL]: {
+             [vi.b.CHINESE_TRADITIONAL]: {
```

#### 1978. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29858` → after: `L29894`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29894)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29894) · [Before (L29858)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29858)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/zh-Hant.json`
```

#### 1979. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29860` → after: `L29896`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29896) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29896) · [Before (L29860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29860)

```diff
-             [dV.e.POLISH]: {
+             [vi.b.POLISH]: {
```

#### 1980. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29862` → after: `L29898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29898) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29898) · [Before (L29862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29862)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/pl.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/pl.json`
```

#### 1981. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29864` → after: `L29900`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29900) · [Before (L29864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29864)

```diff
-             [dV.e.UKRAINIAN]: {
+             [vi.b.UKRAINIAN]: {
```

#### 1982. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29866` → after: `L29902`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29902) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29902) · [Before (L29866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29866)

```diff
-               translationsUrl: `${IV.clientSideServerUrls.staticUrl}/translations/uk.json`
+               translationsUrl: `${Ii.clientSideServerUrls.staticUrl}/translations/uk.json`
```

#### 1983. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29889` → after: `L29925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29925) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29925) · [Before (L29889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29889)

```diff
-             return wV(VV, GV) ? VV : dV.e.ENGLISH
+             return di(ii, ui) ? ii : vi.b.ENGLISH
```

#### 1984. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29895` → after: `L29931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29931) · [Before (L29895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29895)

```diff
-               lV = `${iV} ${JSON.stringify(kV)}`;
+               Wi = `${Ri} ${JSON.stringify(ei)}`;
```

#### 1985. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29901` → after: `L29937`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29937) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29937) · [Before (L29901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29901)

```diff
-             Object.assign(RV[dV.e.ENGLISH].translations, VV)
+             Object.assign(Xi[vi.b.ENGLISH].translations, ii)
```

#### 1986. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29917-L29918` → after: `L29953-L29954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29953-L29954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29953-L29954) · [Before (L29917-L29918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29917-L29918)

```diff
-             const FV = VV.map((VV => "string" === typeof VV ? VV : `[[${VV.icon}]]`)).join("");
-             return GV ? FV : (0, MV.Vb)(FV)
+             const Ui = ii.map((ii => "string" === typeof ii ? ii : `[[${ii.icon}]]`)).join("");
+             return ui ? Ui : (0, Pi.Yb)(Ui)
```

#### 1987. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29940` → after: `L29976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29976) · [Before (L29940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29940)

```diff
-                 const iV = RV[dV.e.ENGLISH];
+                 const Ri = Xi[vi.b.ENGLISH];
```

#### 1988. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29953` → after: `L29989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29989) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29989) · [Before (L29953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29953)

```diff
-             if (!fV) return console.error(`Missing translation key: ${GV}`), [GV];
+             if (!mi) return console.error(`Missing translation key: ${ui}`), [ui];
```

#### 1989. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29957-L29958` → after: `L29993-L29994`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29993-L29994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29993-L29994) · [Before (L29957-L29958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29957-L29958)

```diff
-               XV = FV => (0, LV.Z)(oV(VV, GV), Number(FV));
-             return (0, MV.Vc)(lV).map((VV => "string" === typeof VV ? (VV => {
+               Si = Ui => (0, Di.bb)(si(ii, ui), Number(Ui));
+             return (0, Pi.Qc)(Wi).map((ii => "string" === typeof ii ? (ii => {
```

#### 1990. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29963` → after: `L29999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R29999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L29999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L29999) · [Before (L29963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29963)

```diff
-                   fV = String(null !== (lV = null === FV || void 0 === FV ? void 0 : FV[VV]) && void 0 !== lV ? lV : ""),
+                   mi = String(null !== (Wi = null === Ui || void 0 === Ui ? void 0 : Ui[ii]) && void 0 !== Wi ? Wi : ""),
```

#### 1991. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29965` → after: `L30001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30001) · [Before (L29965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29965)

```diff
-                 let dV, MV = null === KV ? fV : XV(KV[1]);
+                 let vi, Pi = null === li ? mi : Si(li[1]);
```

#### 1992. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29971` → after: `L30007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30007) · [Before (L29971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29971)

```diff
-                   MV = MV.replace(`$t(${VV})`, GV)
+                   Pi = Pi.replace(`$t(${ii})`, ui)
```

#### 1993. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29973` → after: `L30009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30009) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30009) · [Before (L29973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29973)

```diff
-                 kV = kV.replace(`{{${VV}}}`, (() => MV))
+                 ei = ei.replace(`{{${ii}}}`, (() => Pi))
```

#### 1994. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29981` → after: `L30017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30017) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30017) · [Before (L29981)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29981)

```diff
-             return (0, XV.E)(VV.translations) && (0, XV.E)(VV.translationFetchInFlightPromise) ? (VV.translationFetchInFlightPromise = fetch(VV.translationsUrl).then((async GV => GV.ok ? GV.json() : (console.error(`Error fetching translations from ${VV.translationsUrl}`), {}))).c … [truncated]
+             return (0, Si.C)(ii.translations) && (0, Si.C)(ii.translationFetchInFlightPromise) ? (ii.translationFetchInFlightPromise = fetch(ii.translationsUrl).then((async ui => ui.ok ? ui.json() : (console.error(`Error fetching translations from ${ii.translationsUrl}`), {}))).c … [truncated]
```

#### 1995. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29983` → after: `L30019`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30019) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30019) · [Before (L29983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29983)

```diff
-             })), VV.translationFetchInFlightPromise) : null !== (GV = VV.translationFetchInFlightPromise) && void 0 !== GV ? GV : Promise.resolve()
+             })), ii.translationFetchInFlightPromise) : null !== (ui = ii.translationFetchInFlightPromise) && void 0 !== ui ? ui : Promise.resolve()
```

#### 1996. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L29998-L29999` → after: `L30034-L30035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30034-L30035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30034-L30035) · [Before (L29998-L29999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L29998-L29999)

```diff
-             const VV = dV.f.get().getCurrentLanguageCode();
-             return DV(RV[VV].translations ? VV : dV.e.ENGLISH)
+             const ii = vi.d.get().getCurrentLanguageCode();
+             return Hi(Xi[ii].translations ? ii : vi.b.ENGLISH)
```

#### 1997. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30013` → after: `L30049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30049) · [Before (L30013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30013)

```diff
-               dV.f.get().getCurrentLanguageCode() === VV && EV(VV)
+               vi.d.get().getCurrentLanguageCode() === ii && yi(ii)
```

#### 1998. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30019` → after: `L30055`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30055) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30055)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30055) · [Before (L30019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30019)

```diff
-             (0, kV.useEffect)((() => (null === CV && (CV = JV().code, (0, dV.g)(uV), uV(dV.f.get().getCurrentLanguageCode())), UV.add(GV), GV(JV()), () => {
+             (0, ei.useEffect)((() => (null === Ei && (Ei = Ni().code, (0, vi.g)(Ki), Ki(vi.d.get().getCurrentLanguageCode())), fi.add(ui), ui(Ni()), () => {
```

#### 1999. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30028-L30029` → after: `L30064-L30065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30064-L30065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30064-L30065) · [Before (L30028-L30029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30028-L30029)

```diff
-         }, , , , , VV => {
-           VV.exports = JSON.parse('{"savePrompt":{"toastTitle":"Save your progress","toastAction":"Save","popupTitle":"Save your progress","popupBody":"You\'ve played {{minutes}} min. Guest progress is kept only in this browser.","popupBodyNoMinutes":"Guest progress is kept only  … [truncated]
+         }, , , , , , ii => {
+           ii.exports = JSON.parse('{"inGameLogin":{"linked":"Logged in with {{authProvider}}","linkFailed":"Couldn\'t log in with {{authProvider}}. Try again.","portalLinkedElsewhere":"This {{authProvider}} account has its own Bloxd account. Leave this game to use it."},"saveProm … [truncated]
```

#### 2000. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30034-L30043` → after: `L30070-L30079`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30070-L30079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30070-L30079) · [Before (L30034-L30043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30034-L30043)

```diff
-           var kV = FV(1614),
-             iV = FV(153),
-             lV = FV(1584),
-             fV = FV(904),
-             KV = FV(1598),
-             yV = FV(862),
-             IV = FV(1578),
-             dV = FV(786),
-             XV = FV(36),
-             MV = FV(1591);
+           var ei = Ui(1515),
+             Ri = Ui(147),
+             Wi = Ui(1488),
+             mi = Ui(871),
+             li = Ui(1500),
+             Gi = Ui(829),
+             Ii = Ui(1482),
+             vi = Ui(764),
+             Si = Ui(45),
+             Pi = Ui(1495);
```

#### 2001. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30050` → after: `L30086`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30086) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30086) · [Before (L30050)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30050)

```diff
-               "number" === typeof kV && Number.isInteger(kV) && kV >= 1 && kV <= VV ? this.index = kV : (null !== kV && console.warn(`Stored static server ${String(kV)} is not one of 1-${VV}; picking again`), this.index = 1 + Math.floor(FV() * VV), GV.setItem(LV, this.index))
+               "number" === typeof ei && Number.isInteger(ei) && ei >= 1 && ei <= ii ? this.index = ei : (null !== ei && console.warn(`Stored static server ${String(ei)} is not one of 1-${ii}; picking again`), this.index = 1 + Math.floor(Ui() * ii), ui.setItem(Di, this.index))
```

#### 2002. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30061` → after: `L30097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30097) · [Before (L30061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30061)

```diff
-               null !== kV ? console.warn(`Static server ${this.index} failed its check twice (${kV}); static server ${FV} from the next page load`) : this.storage.setItem(LV, this.index)
+               null !== ei ? console.warn(`Static server ${this.index} failed its check twice (${ei}); static server ${Ui} from the next page load`) : this.storage.setItem(Di, this.index)
```

#### 2003. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30065` → after: `L30101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30101) · [Before (L30065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30065)

```diff
-             const GV = await (0, MV.p)(`${VV}/version`, {
+             const ui = await (0, Pi.l)(`${ii}/version`, {
```

#### 2004. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30068` → after: `L30104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30104) · [Before (L30068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30068)

```diff
-             return null === GV ? "no answer" : GV >= 200 && GV < 300 ? null : `HTTP ${GV}`
+             return null === ui ? "no answer" : ui >= 200 && ui < 300 ? null : `HTTP ${ui}`
```

#### 2005. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30070` → after: `L30106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30106) · [Before (L30070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30070)

```diff
-           var eV = FV(971);
+           var Qi = Ui(952);
```

#### 2006. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30073` → after: `L30109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30109) · [Before (L30073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30073)

```diff
-               this.indexUrl = IV.d.urls.index, this.staticUrl = (() => {
+               this.indexUrl = Ii.c.urls.index, this.staticUrl = (() => {
```

#### 2007. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30075` → after: `L30111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30111) · [Before (L30075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30075)

```diff
-                 const VV = new jV((0, iV.i)() ? 1 : 8, XV.j);
+                 const ii = new Zi((0, Ri.h)() ? 1 : 8, Si.i);
```

#### 2008. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30077-L30078` → after: `L30113-L30114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30113-L30114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30113-L30114) · [Before (L30077-L30078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30077-L30078)

```diff
-                 let GV = `https://static${VV.index}.bloxd.io`;
-                 return (0, yV.isThroughDiscordProxy)() ? GV = `https://${IV.d.discordDomain}/bloxd-static/${VV.index}` : (0, iV.i)() && (GV = `https://static${VV.index}.preprod.bloxd.io`), (0, eV.d)((() => {
+                 let ui = `https://static${ii.index}.bloxd.io`;
+                 return (0, Gi.isThroughDiscordProxy)() ? ui = `https://${Ii.c.discordDomain}/bloxd-static/${ii.index}` : (0, Ri.h)() && (ui = `https://static${ii.index}.preprod.bloxd.io`), (0, Qi.f)((() => {
```

#### 2009. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30081` → after: `L30117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30117) · [Before (L30081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30081)

```diff
-               })(), this.s3Url = IV.d.urls.s3, this.texturePackUrl = (0, yV.isThroughDiscordProxy)() ? `https://${IV.d.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, iV.n)() ? "ws://" : "wss://"
+               })(), this.s3Url = Ii.c.urls.s3, this.texturePackUrl = (0, Gi.isThroughDiscordProxy)() ? `https://${Ii.c.discordDomain}/texture-pack` : "https://raw.githubusercontent.com/Bloxdy/texturePacks/main/_json", this.wsUrlPrefix = (0, Ri.n)() ? "ws://" : "wss://"
```

#### 2010. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30084` → after: `L30120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30120) · [Before (L30084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30084)

```diff
-               return (0, yV.isThroughDiscordProxy)() ? `https://${IV.d.discordDomain}/social/${VV}` : (0, KV._)(VV)
+               return (0, Gi.isThroughDiscordProxy)() ? `https://${Ii.c.discordDomain}/social/${ii}` : (0, li.Z)(ii)
```

#### 2011. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30088` → after: `L30124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30124) · [Before (L30088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30088)

```diff
-               const FV = (0, lV.d)("game", !0);
+               const Ui = (0, Wi.e)("game", !0);
```

#### 2012. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30093` → after: `L30129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30129) · [Before (L30093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30093)

```diff
-                   const GV = (0, dV.X)(VV);
+                   const ui = (0, vi.Z)(ii);
```

#### 2013. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30099` → after: `L30135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30135) · [Before (L30099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30099)

```diff
-                   return `game/${kV}/${FV}`
+                   return `game/${ei}/${Ui}`
```

#### 2014. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30102-L30103` → after: `L30138-L30139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30138-L30139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30138-L30139) · [Before (L30102-L30103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30102-L30103)

```diff
-                 GV = `wss://${IV.d.discordDomain}/${FV}`
-               } else GV = `${gV.wsUrlPrefix}${(0,fV.u)(VV)}`;
+                 ui = `wss://${Ii.c.discordDomain}/${Ui}`
+               } else ui = `${zi.wsUrlPrefix}${(0,mi.v)(ii)}`;
```

#### 2015. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30110` → after: `L30146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30146) · [Before (L30110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30110)

```diff
-         }, , , , , , (VV, GV, FV) => {
+         }, , , , (ii, ui, Ui) => {
```

#### 2016. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30112` → after: `L30148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30148) · [Before (L30112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30112)

```diff
-             d: () => XV
+             c: () => Si
```

#### 2017. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30114-L30119` → after: `L30150-L30155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30150-L30155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30150-L30155) · [Before (L30114-L30119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30114-L30119)

```diff
-           var kV = FV(481),
-             iV = FV(948),
-             lV = FV(770),
-             fV = FV(904),
-             KV = FV(1584),
-             yV = FV(153);
+           var ei = Ui(476),
+             Ri = Ui(914),
+             Wi = Ui(752),
+             mi = Ui(871),
+             li = Ui(1488),
+             Gi = Ui(147);
```

#### 2018. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30121` → after: `L30157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30157) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30157) · [Before (L30121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30121)

```diff
-           var dV = FV(862);
+           var vi = Ui(829);
```

#### 2019. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30124` → after: `L30160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30160) · [Before (L30124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30124)

```diff
-               this.uX = VV, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
+               this.yS = ii, this.clientEnvironment = void 0, this.discordClientID = void 0, this.discordEmojiId = void 0, this.discordDomain = void 0, this.urls = void 0, this.discordRoutePrefix = ".proxy", this.clientEnvironment = this.getClientEnvironment(), this.discordClientI … [truncated]
```

#### 2020. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30133` → after: `L30169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30169) · [Before (L30133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30133)

```diff
-               return IV ? kV.b.LOCAL : this.uX.isPreprod ? kV.b.PREPROD : kV.b.PRODUCTION
+               return Ii ? ei.b.LOCAL : this.yS.isPreprod ? ei.b.PREPROD : ei.b.PRODUCTION
```

#### 2021. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30137-L30140` → after: `L30173-L30176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30173-L30176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30173-L30176) · [Before (L30137-L30140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30137-L30140)

```diff
-               if (null !== (VV = this.uX.client) && void 0 !== VV && VV.throughDiscordProxy) return `https://${this.discordDomain}/index`;
-               if (yV.e) return "https://bloxd.io";
-               const GV = (0, KV.d)("index");
-               return null !== GV ? GV : (0, yV.n)() ? `http://${(0,fV.r)()}:${yV.k.indexServerPort}` : this.uX.urls.productionIndexUrl()
+               if (null !== (ii = this.yS.client) && void 0 !== ii && ii.throughDiscordProxy) return `https://${this.discordDomain}/index`;
+               if (Gi.d) return "https://bloxd.io";
+               const ui = (0, li.e)("index");
+               return null !== ui ? ui : (0, Gi.n)() ? `http://${(0,mi.r)()}:${Gi.l.indexServerPort}` : this.yS.urls.productionIndexUrl()
```

#### 2022. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30144` → after: `L30180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30180) · [Before (L30144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30144)

```diff
-               return null !== (GV = this.uX.client) && void 0 !== GV && GV.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (IV || null !== (0, KV.b)()) && lV.c.useLocalDatabase ? `${VV}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
+               return null !== (ui = this.yS.client) && void 0 !== ui && ui.throughDiscordProxy ? `https://${this.discordDomain}/s3` : (Ii || null !== (0, li.b)()) && Wi.d.useLocalDatabase ? `${ii}/local-s3/bloxdhop` : "https://cdn.bloxd.io"
```

#### 2023. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30160-L30161` → after: `L30196-L30197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30196-L30197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30196-L30197) · [Before (L30160-L30161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30160-L30161)

```diff
-                   console.warn(`The ${VV} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
-                 } else console.warn(`The ${VV} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
+                   console.warn(`The ${ii} environment variable is improperly formatted in production mode. Any Discord integrations will break as a consequence.`)
+                 } else console.warn(`The ${ii} environment variable is missing in production mode. Any Discord integrations will break as a consequence.`);
```

#### 2024. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30164` → after: `L30200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30200) · [Before (L30164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30164)

```diff
-               return this.uX.isPreprod ? iV.h.discordPreprodId : iV.h.discordProductionId
+               return this.yS.isPreprod ? Ri.e.discordPreprodId : Ri.e.discordProductionId
```

#### 2025. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30170` → after: `L30206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30206) · [Before (L30170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30170)

```diff
-             isPreprod: (0, yV.i)(),
+             isPreprod: (0, Gi.h)(),
```

#### 2026. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30181` → after: `L30217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30217) · [Before (L30181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30181)

```diff
-             d: () => lV
+             e: () => Wi
```

#### 2027. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30201` → after: `L30237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30237) · [Before (L30201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30201)

```diff
-             return `${GV?FV.replace(/^http/,"ws"):FV}${kV}/${VV}`
+             return `${ui?Ui.replace(/^http/,"ws"):Ui}${ei}/${ii}`
```

#### 2028. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30205-L30206` → after: `L30241-L30244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30241-L30244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30241-L30244) · [Before (L30205-L30206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30205-L30206)

```diff
-             c: () => dV,
-             g: () => lV,
+             d: () => vi,
+             f: () => Wi,
+             h: () => Ii,
+             i: () => Ri,
```

#### 2029. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30210-L30213` → after: `L30248-L30249`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30248) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30248-L30249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30248-L30249) · [Before (L30210-L30213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30210-L30213)

```diff
-             p: () => XV,
-             q: () => MV,
-             t: () => fV,
-             w: () => KV
+             n: () => mi,
+             o: () => li
```

#### 2030. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30223` → after: `L30259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30259) · [Before (L30223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30223)

```diff
-             const FV = null !== (GV = null === VV || void 0 === VV ? void 0 : VV.reason) && void 0 !== GV ? GV : VV && kV.get(VV);
+             const Ui = null !== (ui = null === ii || void 0 === ii ? void 0 : ii.reason) && void 0 !== ui ? ui : ii && ei.get(ii);
```

#### 2031. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30314` → after: `L30350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30350) · [Before (L30314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30314)

```diff
-         }, , , , , , , (VV, GV, FV) => {
+         }, , , , , (ii, ui, Ui) => {
```

#### 2032. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30318-L30320` → after: `L30353-L30356`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30353-L30356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30353-L30356) · [Before (L30318-L30320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30318-L30320)

```diff
-             g: () => NV,
-             h: () => RV,
-             k: () => eV,
+             e: () => gi,
+             f: () => Bi,
+             j: () => Xi,
+             l: () => Qi,
```

#### 2033. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30322-L30327` → after: `L30358-L30363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30358) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30358-L30363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30358-L30363) · [Before (L30322-L30327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30322-L30327)

```diff
-             n: () => YV,
-             r: () => uV,
-             v: () => PV,
-             z: () => HV,
-             D: () => SV,
-             F: () => rV,
+             p: () => Yi,
+             t: () => Ki,
+             x: () => Ai,
+             B: () => Mi,
+             C: () => ai,
+             E: () => ci,
```

#### 2034. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30334-L30335` → after: `L30370-L30371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30370-L30371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30370-L30371) · [Before (L30334-L30335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30334-L30335)

```diff
-             Y: () => BV,
-             _: () => AV,
+             X: () => ni,
+             Z: () => qi,
```

#### 2035. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30338-L30341` → after: `L30374-L30377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30374-L30377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30374-L30377) · [Before (L30338-L30341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30338-L30341)

```diff
-             gb: () => mV,
-             kb: () => aV,
-             lb: () => UV,
-             mb: () => sV
+             eb: () => Vi,
+             fb: () => ji,
+             hb: () => fi,
+             kb: () => wi
```

#### 2036. `bundles/preprod.bloxd.io/main.js` (Changed code · before: `L30343-L30345` → after: `L30379-L30381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78R30379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/e9a93d196bda194df64455e0ab0339945a6b0e2c...build/preprod.bloxd.io/4rici8.5a649d89#diff-76e2bba4cbff0be229815d4936a5293e6eb0f0464069baeff32505b5caf3dd78) · [After (L30379-L30381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/4rici8.5a649d89/bundles/preprod.bloxd.io/main.js#L30379-L30381) · [Before (L30343-L30345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/e9a93d196bda194df64455e0ab0339945a6b0e2c/bundles/preprod.bloxd.io/main.js#L30343-L30345)

```diff
-           var kV = FV(1605),
-             iV = FV(153),
-             lV = FV(472);
+           var ei = Ui(1508),
+             Ri = Ui(147),
+             Wi = Ui(458);
```
