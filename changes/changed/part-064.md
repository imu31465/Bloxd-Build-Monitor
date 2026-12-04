# Changed — Bundle Modifications Report (Part 064 / 167)

- **Updated at**: `2026-12-05T00:18 JST`
- **Part**: `64 / 167` (**438** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 063](part-063.md) · [Part 065 →](part-065.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/277.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb · continued)

- **File**: `bundles/bloxd.io/chunks/js/277.js` (69 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410)

#### 43. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L625-L626` → after: `L864-L865`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L864-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L864-L865) · [Before (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L625-L626)

```diff
-         if (this.setByScope.has(UU.scope) || (0, tU.h)(UU.scope)) throw new Error(`Achievement set scope ${UU.scope} is taken by another set or reads as a custom game's`);
-         if (this.setByScope.set(UU.scope, UU), UU.games !== aU.x)
+         if (this.setByScope.has(ss.scope) || (0, fs.g)(ss.scope)) throw new Error(`Achievement set scope ${ss.scope} is taken by another set or reads as a custom game's`);
+         if (this.setByScope.set(ss.scope, ss), ss.games !== Bs.z)
```

#### 44. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L629` → after: `L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L868) · [Before (L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L629)

```diff
-             const tU = null !== (uU = this.setsByGame.get(FU)) && void 0 !== uU ? uU : [];
+             const fs = null !== (ds = this.setsByGame.get(xs)) && void 0 !== ds ? ds : [];
```

#### 45. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L635` → after: `L874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L874) · [Before (L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L635)

```diff
-         return null !== (uU = this.setByScope.get(UU)) && void 0 !== uU ? uU : null
+         return null !== (ds = this.setByScope.get(ss)) && void 0 !== ds ? ds : null
```

#### 46. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L639` → after: `L878`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R878) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L878) · [Before (L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L639)

```diff
-         return null !== (uU = this.setsByGame.get(UU)) && void 0 !== uU ? uU : []
+         return null !== (ds = this.setsByGame.get(ss)) && void 0 !== ds ? ds : []
```

#### 47. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L643` → after: `L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R882) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L882) · [Before (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L643)

```diff
-         return null !== (uU = null === (FU = this.getAchievementSetsForGame(UU)[0]) || void 0 === FU ? void 0 : FU.scope) && void 0 !== uU ? uU : UU
+         return null !== (ds = null === (xs = this.getAchievementSetsForGame(ss)[0]) || void 0 === xs ? void 0 : xs.scope) && void 0 !== ds ? ds : ss
```

#### 48. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L646` → after: `L885`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L885) · [Before (L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L646)

```diff
-         const uU = (0, tU.i)(UU),
+         const ds = (0, fs.k)(ss),
```

#### 49. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L651` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L890) · [Before (L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L651)

```diff
-         const uU = (0, tU.i)(UU),
+         const ds = (0, fs.k)(ss),
```

#### 50. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L658` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L897) · [Before (L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L658)

```diff
-         const aU = null === (FU = (0, tU.i)(UU)) || void 0 === FU ? void 0 : FU.scope;
+         const Bs = null === (xs = (0, fs.k)(ss)) || void 0 === xs ? void 0 : xs.scope;
```

#### 51. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L665` → after: `L904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L904) · [Before (L665)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L665)

```diff
-     const nU = new pU(gU.b.map((UU => {
+     const Xs = new Ys(Gs.d.map((ss => {
```

#### 52. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L670` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L909) · [Before (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L670)

```diff
-     })).sort(((UU, uU) => Number(uU.games === aU.x) - Number(UU.games === aU.x) || (UU.scope < uU.scope ? -1 : UU.scope > uU.scope ? 1 : 0))))
+     })).sort(((ss, ds) => Number(ds.games === Bs.z) - Number(ss.games === Bs.z) || (ss.scope < ds.scope ? -1 : ss.scope > ds.scope ? 1 : 0))))
```

#### 53. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L672` → after: `L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L911) · [Before (L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L672)

```diff
-   39540: (UU, uU, FU) => {
+   39369: (ss, ds, xs) => {
```

#### 54. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L677-L678` → after: `L917`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L917) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L677-L678)

```diff
-       G: () => hU,
-       K: () => JU,
+       J: () => Ts,
```

#### 55. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L681` → after: `L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L920) · [Before (L681)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L681)

```diff
-       P: () => SU,
+       O: () => ys,
```

#### 56. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L683-L685` → after: `L922-L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L922-L924) · [Before (L683-L685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L683-L685)

```diff
-       U: () => EU,
-       Y: () => zU,
-       ab: () => oU,
+       V: () => Ws,
+       W: () => Us,
+       _: () => Ns,
```

#### 57. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L693` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L933) · [Before (L693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L693)

```diff
-       m: () => WU,
+       lb: () => Rs,
```

#### 58. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L695-L698` → after: `L935-L938`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L935-L938)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L935-L938) · [Before (L695-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L695-L698)

```diff
-       q: () => NU,
-       u: () => nU,
-       w: () => pU,
-       x: () => AU
+       r: () => rs,
+       t: () => Xs,
+       x: () => Ys,
+       z: () => qs
```

#### 59. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L700` → after: `L940`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R940) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L940) · [Before (L700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L700)

```diff
-     var tU = FU(229);
+     var fs = xs(139);
```

#### 60. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L719` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L959) · [Before (L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L719)

```diff
-       return LU.test(UU) && !(0, tU.e)(UU)
+       return Vs.test(ss) && !(0, fs.d)(ss)
```

#### 61. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L738` → after: `L978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R978) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L978) · [Before (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L738)

```diff
-       return (0 === UU.title.trim().length || UU.title.length > bU) && uU.push(`title must be 1-${bU} characters`), (0 === UU.description.trim().length || UU.description.length > qU) && uU.push(`description must be 1-${qU} characters`), void 0 !== UU.hint && (0 === UU.hint.trim() … [truncated]
+       return (0 === ss.title.trim().length || ss.title.length > is) && ds.push(`title must be 1-${is} characters`), (0 === ss.description.trim().length || ss.description.length > Os) && ds.push(`description must be 1-${Os} characters`), void 0 !== ss.hint && (0 === ss.hint.trim() … [truncated]
```

#### 62. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L747` → after: `L987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L987) · [Before (L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L747)

```diff
-       return null !== (uU = UU.difficulty) && void 0 !== uU ? uU : "easy"
+       return null !== (ds = ss.difficulty) && void 0 !== ds ? ds : "easy"
```

#### 63. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L752` → after: `L992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L992) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L752)

```diff
-       return null !== (uU = UU.xp) && void 0 !== uU ? uU : gU[hU(UU)]
+       return null !== (ds = ss.xp) && void 0 !== ds ? ds : Gs[bs(ss)]
```

#### 64. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L761` → after: `L1001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L1001) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L761)

```diff
-         amount: null !== (FU = tU.reward) && void 0 !== FU ? FU : UU.reward.byDifficulty[hU(tU)]
+         amount: null !== (xs = fs.reward) && void 0 !== xs ? xs : ss.reward.byDifficulty[bs(fs)]
```

#### 65. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L767` → after: `L1007-L1012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1007-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L1007-L1012) · [Before (L767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L767)

```diff
-       return null !== (FU = UU.counters[uU].kind) && void 0 !== FU ? FU : "sum"
+       return null !== (xs = ss.counters[ds].kind) && void 0 !== xs ? xs : "sum"
+     }
+ 
+     function vs(ss) {
+       let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       return !0 === ss.retired || void 0 !== ss.retiresAt && ds >= Date.parse(ss.retiresAt)
```

#### 66. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L771` → after: `L1016-L1017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1016-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L1016-L1017) · [Before (L771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L771)

```diff
-       return Object.keys(UU.achievements).filter((uU => !UU.achievements[uU].retired))
+       let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
+       return Object.keys(ss.achievements).filter((xs => !vs(ss.achievements[xs], ds)))
```

#### 67. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L782` → after: `L1028`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1028)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L1028) · [Before (L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L782)

```diff
-       return JU(UU, uU).filter((uU => !UU.achievements[uU].retired))
+       return Ts(ss, ds).filter((ds => !vs(ss.achievements[ds])))
```

#### 68. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L797` → after: `L1043`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1043) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L1043) · [Before (L797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L797)

```diff
-   39591: (UU, uU, FU) => {
+   39416: (ss, ds, xs) => {
```

#### 69. `bundles/bloxd.io/chunks/js/277.js` (Changed code · before: `L801-L803` → after: `L1047-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410R1047) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-763250d94890c4ff339e1aa56070fc71e035e098cdcf0b5fbb8b04c80a295410) · [After (L1047-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/277.js#L1047-L1049) · [Before (L801-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/277.js#L801-L803)

```diff
-     var tU = FU(39566),
-       aU = FU(39540);
-     const gU = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((UU => (0, tU.f)(aU.ab, UU)))
+     var fs = xs(39395),
+       Bs = xs(39369);
+     const Gs = ["create_party", "add_friend", "publish_game", "own_world", "youtube_visit", "discord_visit"].map((ss => (0, fs.c)(Bs._, ss)))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/278.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/278.js` (20 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0)

#### 1. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L4)

```diff
-   39548: (UU, uU, FU) => {
+   39378: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L6-L7` → after: `L6-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L6-L7) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L6-L7)

```diff
-       d: () => dU,
-       e: () => NU
+       e: () => Es,
+       f: () => rs
```

#### 3. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L9` → after: `L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L9) · [Before (L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L9)

```diff
-     var tU = FU(39540);
+     var fs = xs(39369);
```

#### 4. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L20` → after: `L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R20) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L20) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L20)

```diff
-       if (UU.grid.length !== pU || UU.grid.some((UU => UU.length !== pU))) throw new Error(`Item-style achievement icons are ${pU}\xd7${pU}`);
+       if (ss.grid.length !== Ys || ss.grid.some((ss => ss.length !== Ys))) throw new Error(`Item-style achievement icons are ${Ys}\xd7${Ys}`);
```

#### 5. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L34)

```diff
-           if (void 0 === nU) throw new Error(`Palette has no colour for "${pU}"`);
+           if (void 0 === Xs) throw new Error(`Palette has no colour for "${Ys}"`);
```

#### 6. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L56` → after: `L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L56) · [Before (L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L56)

```diff
-   54473: (UU, uU, FU) => {
+   54266: (ss, ds, xs) => {
```

#### 7. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L60` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L60) · [Before (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L60)

```diff
-     var tU = FU(39548);
+     var fs = xs(39378);
```

#### 8. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L82)

```diff
-       return (0, tU.e)({
+       return (0, fs.f)({
```

#### 9. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L94` → after: `L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R94) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L94) · [Before (L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L94)

```diff
-       return (0, tU.e)({
+       return (0, fs.f)({
```

#### 10. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L106` → after: `L106-L122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L106-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L106-L122) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L106)

```diff
-       return (0, tU.e)({
+       return (0, fs.f)({
+         palette: {
+           L: ss.light,
+           M: ss.mid,
+           ...Xs
+         },
+         grid: ["L....M", ".L..M.", "..LM..", "..ML..", ".w..w.", "g....g"]
+       })
+     }
+     const Ns = {
+       light: "#f3c9a0",
+       mid: "#cd7f32",
+       dark: "#8a5222"
+     };
+ 
+     function Ks(ss) {
+ ... (1 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L117` → after: `L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L133) · [Before (L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L117)

```diff
-       return (0, tU.e)({
+       return (0, fs.f)({
```

#### 12. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L128` → after: `L144-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L144-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L144-L155) · [Before (L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L128)

```diff
-       return (0, tU.e)({
+       return (0, fs.f)({
+         palette: {
+           L: ss.light,
+           M: ss.mid,
+           D: ss.dark
+         },
+         grid: ["..LM..", ".LLMM.", "LLLMMD", "..LM..", "..LM..", "..LD.."]
+       })
+     }
+ 
+     function Vs(ss) {
+       return (0, fs.f)({
```

#### 13. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L137-L155` → after: `L164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L164) · [Before (L137-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L137-L155)

```diff
-     const KU = {
-       welcome: (0, tU.e)({
-         palette: {
-           d: "#6b4a38",
-           Y: "#ffe27a",
-           D: "#a87a45",
-           g: "#6fa53c"
-         },
-         grid: [".dddd.", ".dYYDd", ".dYYDd", ".dYYDd", ".dYYDd", "gggggg"]
-       }),
-       games_10: AU(aU),
-       games_100: AU(gU),
-       games_1000: AU(pU),
-       play_hour: oU(aU),
-       play_10_hours: oU(gU),
-       first_win: NU(aU),
- ... (3 more removed lines; see GitHub link above)
+     const Fs = (0, fs.f)({
```

#### 14. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L164-L173` → after: `L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L173) · [Before (L164-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L164-L173)

```diff
-       blocks_placed_100: (0, tU.e)({
-         palette: {
-           G: "#6fa53c",
-           g: "#4f7f2a",
-           d: "#85624d",
-           D: "#6b4a38"
-         },
-         grid: ["GgGGgG", "gGgGGg", "dgdgdg", "ddDddd", "dDdddD", "ddddDd"]
-       }),
-       blocks_placed_10000: (0, tU.e)({
+       is = (0, fs.f)({
```

#### 15. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L182-L184` → after: `L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L182) · [Before (L182-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L182-L184)

```diff
-       blocks_broken_100: WU(aU),
-       blocks_broken_10000: WU(gU),
-       items_crafted_50: (0, tU.e)({
+       Os = (0, fs.f)({
```

#### 16. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L193-L203` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L191) · [Before (L193-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L193-L203)

```diff
-       first_player_kill: dU(aU),
-       player_kills_500: (xU = pU, (0, tU.e)({
-         palette: {
-           L: xU.light,
-           M: xU.mid,
-           ...nU
-         },
-         grid: ["L....M", ".L..M.", "..LM..", "..ML..", ".w..w.", "g....g"]
-       })),
-       mob_kills_100: dU(gU),
-       fish_10: (0, tU.e)({
+       ps = (0, fs.f)({
```

#### 17. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L212` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L200) · [Before (L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L212)

```diff
-       chests_100: (0, tU.e)({
+       us = (0, fs.f)({
```

#### 18. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L221-L235` → after: `L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L209) · [Before (L221-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L221-L235)

```diff
-       jumps_1000: function(UU) {
-         return (0, tU.e)({
-           palette: {
-             L: UU.light,
-             M: UU.mid,
-             D: UU.dark
-           },
-           grid: ["..LM..", ".LLMM.", "LLLMMD", "..LM..", "..LM..", "..LD.."]
-         })
-       }({
-         light: "#a8f08a",
-         mid: "#4fc24a",
-         dark: "#2f8f3a"
-       }),
-       first_emote: (0, tU.e)({
+       gs = (0, fs.f)({
```

#### 19. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L243` → after: `L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L217) · [Before (L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L243)

```diff
-       explorer: (0, tU.e)({
+       es = (0, fs.f)({
```

#### 20. `bundles/bloxd.io/chunks/js/278.js` (Changed code · before: `L252-L360` → after: `L226-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-1b7cf5d8a52c003b84e328e8f53f302d59c4d14ab9cb96036b2551928e955db0) · [After (L226-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/278.js#L226-L406) · [Before (L252-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/278.js#L252-L360)

```diff
-       globetrotter: (0, tU.e)({
-         palette: {
-           b: "#3d8fe0",
-           B: "#8cc8ff",
-           g: "#5d9e3a"
-         },
-         grid: [".bbbb.", "bBbbgb", "ggbggb", "bggbbb", "bbbggb", ".bbbb."]
-       }),
-       logged_in: (0, tU.e)({
-         palette: {
-           s: aU.mid,
-           Y: pU.mid,
-           y: pU.light,
-           d: pU.dark
-         },
-         grid: ["..ss..", ".s..s.", ".s....", "YYYYYY", "YyddyY", "YYYYYd"]
- ... (93 more removed lines; see GitHub link above)
+       Rs = {
+         welcome: (0, fs.f)({
+           palette: {
+             d: "#6b4a38",
+             Y: "#ffe27a",
+             D: "#a87a45",
+             g: "#6fa53c"
+           },
+           grid: [".dddd.", ".dYYDd", ".dYYDd", ".dYYDd", ".dYYDd", "gggggg"]
+         }),
+         games_10: Ks(Bs),
+         games_25: Ks(Ns),
+         games_100: Ks(Gs),
+         games_1000: Ks(Ys),
+         play_hour: ws(Bs),
+         play_3_hours: ws(Ns),
+ ... (165 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/279.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/279.js` (55 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae)

#### 1. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L4-L6)

```diff
-   44756: (UU, uU, FU) => {
-     FU.d(uU, {
-       d: () => NU,
+   44706: (ss, ds, xs) => {
+     xs.d(ds, {
+       e: () => rs,
```

#### 2. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L9-L15` → after: `L9-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L9-L15) · [Before (L9-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L9-L15)

```diff
-     var tU = FU(39540),
-       aU = FU(1424),
-       gU = FU(39573),
-       pU = FU(1548);
- 
-     function nU(UU) {
-       return `AchievementDifficulty-${UU}`
+     var fs = xs(39369),
+       Bs = xs(1418),
+       Gs = xs(39398),
+       Ys = xs(1518);
+ 
+     function Xs(ss) {
+       return `AchievementDifficulty-${ss}`
```

#### 3. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L25` → after: `L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L25)

```diff
-       } = (0, aU.C)(), dU = tU.d.indexOf(uU) + 1;
+       } = (0, Bs.I)(), Es = fs.d.indexOf(ds) + 1;
```

#### 4. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L27)

```diff
-         className: `AchievementDifficultyPips ${nU(uU)}`,
+         className: `AchievementDifficultyPips ${Xs(ds)}`,
```

#### 5. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L36` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L36) · [Before (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L36)

```diff
-           children: (0, gU.g)(NU, uU)
+           children: (0, Gs.j)(rs, ds)
```

#### 6. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L41-L45` → after: `L41-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L41-L45) · [Before (L41-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L41-L45)

```diff
-   44768: (UU, uU, FU) => {
-     FU.d(uU, {
-       c: () => nU
-     });
-     var tU = FU(1331),
+   44725: (ss, ds, xs) => {
+     xs.d(ds, {
+       d: () => Xs
+     });
+     var fs = xs(1311),
```

#### 7. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L47-L48` → after: `L47-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L47-L48) · [Before (L47-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L47-L48)

```diff
-       gU = FU(1424),
-       pU = FU(1548);
+       Gs = xs(1418),
+       Ys = xs(1518);
```

#### 8. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L59` → after: `L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR59) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L59) · [Before (L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L59)

```diff
-       } = (0, gU.C)(), dU = nU("achievements:progress", {
+       } = (0, Gs.I)(), Es = Xs("achievements:progress", {
```

#### 9. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L77)

```diff
-               width: `${Math.min(100,100*uU/FU)}%`
+               width: `${Math.min(100,100*ds/xs)}%`
```

#### 10. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L87` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L87) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L87)

```diff
-   44773: (UU, uU, FU) => {
+   44735: (ss, ds, xs) => {
```

#### 11. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L91` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L91) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L91)

```diff
-     var tU = FU(1331),
+     var fs = xs(1311),
```

#### 12. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L93-L95` → after: `L93-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR93) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L93-L95) · [Before (L93-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L93-L95)

```diff
-       gU = FU(1424),
-       pU = FU(39573),
-       nU = FU(1548);
+       Gs = xs(1418),
+       Ys = xs(39398),
+       Xs = xs(1518);
```

#### 13. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L104)

```diff
-       } = (0, gU.C)(), NU = (0, pU.i)(tU, uU);
+       } = (0, Gs.I)(), rs = (0, Ys.p)(fs, ds);
```

#### 14. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L112-L116` → after: `L112-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L112-L116) · [Before (L112-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L112-L116)

```diff
-   44771: (UU, uU, FU) => {
-     FU.d(uU, {
-       b: () => dU
-     });
-     var tU = FU(1331),
+   44727: (ss, ds, xs) => {
+     xs.d(ds, {
+       c: () => Es
+     });
+     var fs = xs(1311),
```

#### 15. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L118-L121` → after: `L118-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L118-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L118-L121) · [Before (L118-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L118-L121)

```diff
-       gU = FU(1424),
-       pU = FU(1712),
-       nU = FU(39573),
-       NU = FU(1548);
+       Gs = xs(1418),
+       Ys = xs(1676),
+       Xs = xs(39398),
+       rs = xs(1518);
```

#### 16. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L131` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L131) · [Before (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L131)

```diff
-       } = (0, gU.C)();
+       } = (0, Gs.I)();
```

#### 17. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L133-L134` → after: `L133-L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L133-L134) · [Before (L133-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L133-L134)

```diff
-         className: aU()("AchievementRarityLabel", `AchievementRarity-${uU.tier}`, FU),
-         children: [(0, NU.jsx)(pU.c, {
+         className: Bs()("AchievementRarityLabel", `AchievementRarity-${ds.tier}`, xs),
+         children: [(0, rs.jsx)(Ys.e, {
```

#### 18. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L136` → after: `L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L136) · [Before (L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L136)

```diff
-         }), (0, nU.k)(tU, dU.code, uU)]
+         }), (0, Xs.s)(fs, Es.code, ds)]
```

#### 19. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L140-L147` → after: `L140-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L140-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L140-L304) · [Before (L140-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L140-L147)

```diff
-   44732: (UU, uU, FU) => {
-     FU.d(uU, {
-       d: () => oU,
-       e: () => dU,
-       g: () => KU
-     });
-     var tU = FU(55),
-       aU = FU(44698);
+   44686: (ss, ds, xs) => {
+     xs.d(ds, {
+       A: () => Ls,
+       C: () => qs,
+       c: () => ws,
+       g: () => Ns,
+       j: () => Fs,
+       l: () => Xs,
+       p: () => Ks,
+       q: () => is,
+       s: () => Os,
+       v: () => Vs,
+       z: () => Es
+     });
+     var fs = xs(39369),
+       Bs = xs(44650),
+ ... (149 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L164-L166` → after: `L321-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L321-L323) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L164-L166)

```diff
-     var pU = FU(1849),
-       nU = FU(1345),
-       NU = FU(22);
+     var Ys = xs(1831),
+       Xs = xs(1339),
+       rs = xs(16);
```

#### 21. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L204` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L361) · [Before (L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L204)

```diff
-     }((async () => pU.e.makeSocialApiRequest("/social/get-achievement-rarity", await nU.userContextManager.getCurrentUserContext())));
+     }((async () => Ys.b.makeSocialApiRequest("/social/get-achievement-rarity", await Xs.userContextManager.getCurrentUserContext())));
```

#### 22. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L218` → after: `L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L375) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L218)

```diff
-         } = (0, NU.m)(["gameState"]),
+         } = (0, rs.o)(["gameState"]),
```

#### 23. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L222-L227` → after: `L379-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L379-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L379-L384) · [Before (L222-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L222-L227)

```diff
-       return null !== UU && void 0 !== UU ? UU : "inGame" === uU && FU
-     }
-   },
-   44751: (UU, uU, FU) => {
-     FU.d(uU, {
-       d: () => KU,
+       return null !== ss && void 0 !== ss ? ss : "inGame" === ds && xs
+     }
+   },
+   44710: (ss, ds, xs) => {
+     xs.d(ds, {
+       e: () => Ns,
```

#### 24. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L233` → after: `L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L511) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L233)

```diff
-       v: () => vU,
+       t: () => Ls,
```

#### 25. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L237-L242` → after: `L516-L521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L516-L521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L516-L521) · [Before (L237-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L237-L242)

```diff
-     var tU = FU(229),
-       aU = FU(39540),
-       gU = FU(39566),
-       pU = FU(39564),
-       nU = FU(44714),
-       NU = FU(39610);
+     var fs = xs(139),
+       Bs = xs(39369),
+       Gs = xs(39395),
+       Ys = xs(39389),
+       Xs = xs(44661),
+       rs = xs(39431);
```

#### 26. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L263` → after: `L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L542) · [Before (L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L263)

```diff
-       return UU.scope === aU.ab && void 0 !== tU && aU.A.includes(tU)
+       return ss.scope === Bs._ && void 0 !== fs && Bs.A.includes(fs)
```

#### 27. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L269` → after: `L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L548) · [Before (L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L269)

```diff
-         xU = (0, gU.f)(uU.scope, FU),
+         Ls = (0, Gs.c)(ds.scope, xs),
```

#### 28. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L272-L273` → after: `L551-L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L551-L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L551-L552) · [Before (L272-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L272-L273)

```diff
-         bU = null !== (nU = null === (NU = KU.progress) || void 0 === NU ? void 0 : NU.target) && void 0 !== nU ? nU : 0,
-         qU = KU.progress && (0, gU.f)(uU.scope, KU.progress.counter),
+         is = null !== (Xs = null === (rs = ws.progress) || void 0 === rs ? void 0 : rs.target) && void 0 !== Xs ? Xs : 0,
+         Os = ws.progress && (0, Gs.c)(ds.scope, ws.progress.counter),
```

#### 29. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L282-L283` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L561-L562) · [Before (L282-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L282-L283)

```diff
-         difficulty: (0, aU.G)(KU),
-         xp: (0, aU.U)(KU),
+         difficulty: (0, Bs.F)(ws),
+         xp: (0, Bs.V)(ws),
```

#### 30. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L287-L288` → after: `L566-L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR566) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L566-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L566-L567) · [Before (L287-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L287-L288)

```diff
-         claimableHere: eU && pU.h.isClaimableIn(xU, UU.rewardScopes),
-         reward: pU.h.getReward(xU),
+         claimableHere: Fs && Ys.f.isClaimableIn(Ls, ss.rewardScopes),
+         reward: Ys.f.getReward(Ls),
```

#### 31. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L293` → after: `L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L572) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L293)

```diff
-         tier: null !== (dU = AU(uU).get(FU)) && void 0 !== dU ? dU : null,
+         tier: null !== (Es = qs(ds).get(xs)) && void 0 !== Es ? Es : null,
```

#### 32. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L297` → after: `L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L576) · [Before (L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L297)

```diff
-         companion: null === LU ? null : null !== (WU = (0, tU.b)(UU.companions, xU)) && void 0 !== WU ? WU : null
+         companion: null === Vs ? null : null !== (Ks = (0, fs.b)(ss.companions, Ls)) && void 0 !== Ks ? Ks : null
```

#### 33. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L308` → after: `L587`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L587) · [Before (L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L308)

```diff
-         shown: (0, nU.b)(pU.h, FU).shown,
+         shown: (0, Xs.c)(Ys.f, xs).shown,
```

#### 34. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L314-L315` → after: `L593-L594`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L593-L594)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L593-L594) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L314-L315)

```diff
-         xp: null !== (aU = UU.achXp) && void 0 !== aU ? aU : 0,
-         level: (0, NU.e)(null !== (gU = UU.achXp) && void 0 !== gU ? gU : 0),
+         xp: null !== (Bs = ss.achXp) && void 0 !== Bs ? Bs : 0,
+         level: (0, rs.i)(null !== (Gs = ss.achXp) && void 0 !== Gs ? Gs : 0),
```

#### 35. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L330` → after: `L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L609) · [Before (L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L330)

```diff
-       return null !== (FU = (0, tU.b)(null !== (aU = null === (gU = UU.otherPlayer) || void 0 === gU ? void 0 : gU.secrets) && void 0 !== aU ? aU : {}, uU)) && void 0 !== FU ? FU : 0
+       return null !== (xs = (0, fs.b)(null !== (Bs = null === (Gs = ss.otherPlayer) || void 0 === Gs ? void 0 : Gs.secrets) && void 0 !== Bs ? Bs : {}, ds)) && void 0 !== xs ? xs : 0
```

#### 36. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L340` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L619) · [Before (L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L340)

```diff
-         if (tU.hint) uU.set(tU.hint, (null !== (FU = uU.get(tU.hint)) && void 0 !== FU ? FU : 0) + 1)
+         if (fs.hint) ds.set(fs.hint, (null !== (xs = ds.get(fs.hint)) && void 0 !== xs ? xs : 0) + 1)
```

#### 37. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L346` → after: `L625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L625) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L346)

```diff
-       const FU = (0, gU.i)(uU),
+       const xs = (0, Gs.k)(ds),
```

#### 38. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L352-L356` → after: `L631-L637`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L631-L637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L631-L637) · [Before (L352-L356)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L352-L356)

```diff
-       return Object.keys(uU.achievements).map((FU => WU(UU, uU, FU))).filter((UU => !UU.definition.retired || null !== UU.unlockedAt))
-     }
- 
-     function qU(UU, uU) {
-       let FU = 0,
+       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
+       return Object.keys(ds.achievements).map((xs => Ks(ss, ds, xs))).filter((ss => !(0, Bs.bb)(ss.definition, xs) || null !== ss.unlockedAt))
+     }
+ 
+     function Os(ss, ds) {
+       let xs = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now(),
+         fs = 0,
```

#### 39. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L359` → after: `L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR640) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L640) · [Before (L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L359)

```diff
-       const nU = (0, aU.Y)(uU);
+       const rs = (0, Bs.W)(ds, xs);
```

#### 40. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L361` → after: `L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L642) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L361)

```diff
-         const nU = (0, aU.U)(uU.achievements[NU]);
+         const xs = (0, Bs.V)(ds.achievements[Es]);
```

#### 41. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L363-L364` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L644-L645) · [Before (L363-L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L363-L364)

```diff
-         const dU = (0, gU.f)(uU.scope, NU);
-         Object.hasOwn(UU.unlocks, dU) && (FU++, tU += Object.hasOwn(UU.claims, dU) ? nU : 0)
+         const rs = (0, Gs.c)(ds.scope, Es);
+         Object.hasOwn(ss.unlocks, rs) && (fs++, Ys += Object.hasOwn(ss.claims, rs) ? xs : 0)
```

#### 42. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L371-L372` → after: `L652-L653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L652-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L652-L653) · [Before (L371-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L371-L372)

```diff
-           var FU;
-           return (null === (FU = (0, gU.i)(UU)) || void 0 === FU ? void 0 : FU.scope) === uU.scope
+           const xs = (0, Gs.k)(ss);
+           return (null === xs || void 0 === xs ? void 0 : xs.scope) === ds.scope && rs.includes(xs.name)
```

#### 43. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L386` → after: `L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR667) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L667) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L386)

```diff
-       return null === UU.unlockedAt && !UU.hidden && !UU.definition.retired && null !== UU.progress && UU.progress.value > 0
+       return null === ss.unlockedAt && !ss.hidden && !(0, Bs.bb)(ss.definition) && null !== ss.progress && ss.progress.value > 0
```

#### 44. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L408-L415` → after: `L689-L696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L689-L696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L689-L696) · [Before (L408-L415)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L408-L415)

```diff
-   39595: (UU, uU, FU) => {
-     FU.d(uU, {
-       e: () => bU,
-       f: () => KU,
-       h: () => qU
-     });
-     var tU = FU(55),
-       aU = FU(2013),
+   39424: (ss, ds, xs) => {
+     xs.d(ds, {
+       d: () => is,
+       g: () => ws,
+       i: () => Os
+     });
+     var fs = xs(66),
+       Bs = xs(1971),
```

#### 45. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L417-L421` → after: `L698-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L698-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L698-L702) · [Before (L417-L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L417-L421)

```diff
-       pU = FU(177),
-       nU = FU(2204),
-       NU = FU(1849),
-       dU = FU(2030),
-       AU = FU(1342);
+       Ys = xs(724),
+       Xs = xs(2156),
+       rs = xs(1831),
+       Es = xs(1981),
+       qs = xs(1331);
```

#### 46. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L435` → after: `L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L716) · [Before (L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L435)

```diff
-       return `${null!==(uU=UU.playerUrlId)&&void 0!==uU?uU:""}|${null!==(FU=UU.playerLowerCaseName)&&void 0!==FU?FU:""}|${null!==(tU=UU.achScope)&&void 0!==tU?tU:""}|${!0===UU.achAll}`
+       return `${null!==(ds=ss.playerUrlId)&&void 0!==ds?ds:""}|${null!==(xs=ss.playerLowerCaseName)&&void 0!==xs?xs:""}|${null!==(fs=ss.achScope)&&void 0!==fs?fs:""}|${!0===ss.achAll}`
```

#### 47. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L443` → after: `L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L724) · [Before (L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L443)

```diff
-       const aU = NU.e.makeSocialApiRequest("/social/get-player-achievements", UU, uU).then((UU => function(UU) {
+       const Bs = rs.b.makeSocialApiRequest("/social/get-player-achievements", ss, ds).then((ss => function(ss) {
```

#### 48. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L445` → after: `L726`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L726) · [Before (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L445)

```diff
-         return null === UU.achView ? UU : {
+         return null === ss.achView ? ss : {
```

#### 49. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L447-L448` → after: `L728-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR728) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L728-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L728-L729) · [Before (L447-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L447-L448)

```diff
-           achReleasedScopes: null !== (uU = UU.achReleasedScopes) && void 0 !== uU ? uU : [],
-           achOwnAll: null !== (FU = UU.achOwnAll) && void 0 !== FU ? FU : null
+           achReleasedScopes: null !== (ds = ss.achReleasedScopes) && void 0 !== ds ? ds : [],
+           achOwnAll: null !== (xs = ss.achOwnAll) && void 0 !== xs ? xs : null
```

#### 50. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L457` → after: `L738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L738) · [Before (L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L457)

```diff
-           UU instanceof pU.c && LU.has(UU.httpCode) || (0, nU.reportClientError)("uncaught", UU, `achievements_${(0,dU.i)(UU)}`)
+           ss instanceof Ys.e && Vs.has(ss.httpCode) || (0, Xs.reportClientError)("uncaught", ss, `achievements_${(0,Es.f)(ss)}`)
```

#### 51. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L474` → after: `L755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L755) · [Before (L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L474)

```diff
-       } = (0, AU.b)(), aU = null === UU || void 0 === UU ? void 0 : UU.playerUrlId, gU = null === UU || void 0 === UU ? void 0 : UU.playerLowerCaseName, pU = null === UU || void 0 === UU ? void 0 : UU.achScope, nU = null === UU || void 0 === UU ? void 0 : UU.achAll, NU = UU && xU … [truncated]
+       } = (0, qs.d)(), Bs = null === ss || void 0 === ss ? void 0 : ss.playerUrlId, Gs = null === ss || void 0 === ss ? void 0 : ss.playerLowerCaseName, Ys = null === ss || void 0 === ss ? void 0 : ss.achScope, Xs = null === ss || void 0 === ss ? void 0 : ss.achAll, rs = ss && Ls … [truncated]
```

#### 52. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L491` → after: `L772`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L772)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L772) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L491)

```diff
-         return oU((UU => UU.key === NU && UU.userContext === uU && "loaded" === UU.state.status ? UU : {
+         return Ns((ss => ss.key === rs && ss.userContext === ds && "loaded" === ss.state.status ? ss : {
```

#### 53. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L527` → after: `L808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR808) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L808) · [Before (L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L527)

```diff
-   40134: (UU, uU, FU) => {
+   40001: (ss, ds, xs) => {
```

#### 54. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L530` → after: `L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR811) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L811) · [Before (L530)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L530)

```diff
-       g: () => tU,
+       f: () => fs,
```

#### 55. `bundles/bloxd.io/chunks/js/279.js` (Changed code · before: `L542-L545` → after: `L823-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37aeR823) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-9fbab5469a37502661095c8805de74acd66d98f447a610ed10b228442a6a37ae) · [After (L823-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/279.js#L823-L826) · [Before (L542-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/279.js#L542-L545)

```diff
-       return pU(UU) && gU.includes(UU.achKind) ? UU : (console.warn("Ignored a malformed achievements message"), null)
-     }
-   },
-   44783: () => {}
+       return Ys(ss) && Gs.includes(ss.achKind) ? ss : (console.warn("Ignored a malformed achievements message"), null)
+     }
+   },
+   44745: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/280.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/280.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db)

#### 1. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/280.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/280.js#L4)

```diff
-   39635: (UU, uU, FU) => {
+   39466: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L8-L13` → after: `L8-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/280.js#L8-L13) · [Before (L8-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/280.js#L8-L13)

```diff
-     FU(6152);
-     var tU = FU(55),
-       aU = FU(1667),
-       gU = FU(6157),
-       pU = FU(5783),
-       nU = FU(1548);
+     xs(6055);
+     var fs = xs(66),
+       Bs = xs(1636),
+       Gs = xs(6057),
+       Ys = xs(5627),
+       Xs = xs(1518);
```

#### 3. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/280.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/280.js#L22)

```diff
-             UU.saved = !0, (0, pU.t)(FU), uU()
+             ss.saved = !0, (0, Ys.p)(xs), ds()
```

#### 4. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/280.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/280.js#L30)

```diff
-           UU.saved || (0, pU.w)("popup")
+           ss.saved || (0, Ys.s)("popup")
```

#### 5. `bundles/bloxd.io/chunks/js/280.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468dbR41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a2091ff5e6c9126971aede2ff76ac2a68362be0703890b8fe1b6995ebac468db) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/280.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/280.js#L41)

```diff
-         (0, pU.p)()
+         (0, Ys.l)()
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/281.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/281.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696)

#### 1. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L4)

```diff
-   39651: (UU, uU, FU) => {
+   39488: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L9-L10` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L9-L10) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L9-L10)

```diff
-       m: () => Au,
-       n: () => xu,
+       l: () => Nj,
+       o: () => Vj,
```

#### 3. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L14` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L13-L14) · [Before (L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L14)

```diff
-       u: () => eu
+       w: () => Kj,
+       z: () => ij
```

#### 4. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L19` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L19) · [Before (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L19)

```diff
-       pU = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
+       Ys = JSON.parse('{"sounds":{"cryptWhoosh":{"src":["/sounds/generatedSounds/customGame_horror/cryptWhoosh.844ce087ed.ogg","/sounds/generatedSounds/customGame_horror/cryptWhoosh.c75574f860.m4a"],"ms":1700},"doorKnock":{"src":["/sounds/generatedSounds/customGame_horror/doorKno … [truncated]
```

#### 5. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L30)

```diff
-       bU = JSON.parse('{"sounds":{"waterDive":{"src":["/sounds/generatedSounds/liquid/waterDive.e96062c1cb.ogg","/sounds/generatedSounds/liquid/waterDive.c1d5b0de6c.m4a"],"ms":1950.4761904761904},"waterEnter1":{"src":["/sounds/generatedSounds/liquid/waterEnter1.a1b530ff00.ogg","/ … [truncated]
+       is = JSON.parse('{"sounds":{"waterBubble1":{"src":["/sounds/generatedSounds/liquid/waterBubble1.b98fef77a5.ogg","/sounds/generatedSounds/liquid/waterBubble1.27831626a4.m4a"],"ms":500},"waterBubble2":{"src":["/sounds/generatedSounds/liquid/waterBubble2.7f830f35cb.ogg","/soun … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L50` → after: `L50`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R50) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L50) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L50)

```diff
-       kU = JSON.parse('{"sounds":{"ZombieGrunt1":{"src":["/sounds/generatedSounds/mobZombie/ZombieGrunt1.ddb8ec17c4.ogg","/sounds/generatedSounds/mobZombie/ZombieGrunt1.ba4cdfc218.m4a"],"ms":2089.795918367347},"ZombieGrunt2":{"src":["/sounds/generatedSounds/mobZombie/ZombieGrunt2 … [truncated]
+       as = JSON.parse('{"sounds":{"ZombieGrunt1":{"src":["/sounds/generatedSounds/mobZombie/ZombieGrunt1.ddb8ec17c4.ogg","/sounds/generatedSounds/mobZombie/ZombieGrunt1.ba4cdfc218.m4a"],"ms":2089.795918367347},"ZombieGrunt2":{"src":["/sounds/generatedSounds/mobZombie/ZombieGrunt2 … [truncated]
```

#### 7. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L68-L69` → after: `L68-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L68-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L68-L70) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L68-L69)

```diff
-       tu = JSON.parse('{"sounds":{"crowdMurmur":{"src":["/sounds/generatedSounds/town/crowdMurmur.495357485f.ogg","/sounds/generatedSounds/town/crowdMurmur.e41069480b.m4a"],"ms":15708.140589569162},"doorbell":{"src":["/sounds/generatedSounds/town/doorbell.5407c1978a.ogg","/sounds … [truncated]
-     var au = FU(1437);
+       Jj = JSON.parse('{"sounds":{"crowdMurmur":{"src":["/sounds/generatedSounds/town/crowdMurmur.495357485f.ogg","/sounds/generatedSounds/town/crowdMurmur.e41069480b.m4a"],"ms":15708.140589569162},"doorbell":{"src":["/sounds/generatedSounds/town/doorbell.5407c1978a.ogg","/sounds … [truncated]
+       Bj = JSON.parse('{"sounds":{"rainLoop":{"src":["/sounds/generatedSounds/weather/rainLoop.767ad3e096.ogg","/sounds/generatedSounds/weather/rainLoop.8e516a1ea2.m4a"],"ms":30000},"rainOnRoofLoop":{"src":["/sounds/generatedSounds/weather/rainOnRoofLoop.85a631f911.ogg","/sounds/ … [truncated]
+     var Gj = xs(1429);
```

#### 8. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L106` → after: `L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L107) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L106)

```diff
-         mobZombie: kU,
+         mobZombie: as,
```

#### 9. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L124` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L125-L126) · [Before (L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L124)

```diff
-         town: tu
+         town: Jj,
+         weather: Bj
```

#### 10. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L132` → after: `L134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L134) · [Before (L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L132)

```diff
-         if (void 0 !== FU) throw new Error(`duplicate sound name ${UU} in ${FU.group} and ${iu}`);
+         if (void 0 !== xs) throw new Error(`duplicate sound name ${ss} in ${xs.group} and ${ej}`);
```

#### 11. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L149` → after: `L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L151) · [Before (L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L149)

```diff
-       if (void 0 === uU) throw new Error(`Invalid sound name ${UU} (not in any sound group)`);
+       if (void 0 === ds) throw new Error(`Invalid sound name ${ss} (not in any sound group)`);
```

#### 12. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L170` → after: `L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L172) · [Before (L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L170)

```diff
-       if (!(UU in pu)) throw new Error(`Invalid sound group ${UU}`);
+       if (!(ss in Xj)) throw new Error(`Invalid sound group ${ss}`);
```

#### 13. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L187` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L189) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L187)

```diff
-           const FU = `${uU}\n${UU}`;
+           const xs = `${ds}\n${ss}`;
```

#### 14. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L200` → after: `L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L202) · [Before (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L200)

```diff
-   39653: (UU, uU, FU) => {
+   39493: (ss, ds, xs) => {
```

#### 15. `bundles/bloxd.io/chunks/js/281.js` (Changed code · before: `L202-L203` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-62204b015a51f5e04c224c9c9b3b8c32db87dd5860661840bebb94f5451c9696) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/281.js#L204-L205) · [Before (L202-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/281.js#L202-L203)

```diff
-       b: () => tU,
-       c: () => gU
+       d: () => fs,
+       e: () => Gs
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/282.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/282.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8)

#### 1. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L4)

```diff
-   39762: (UU, uU, FU) => {
+   39596: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L8-L17` → after: `L8-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L8-L17) · [Before (L8-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L8-L17)

```diff
-     var tU = FU(1409),
-       aU = FU(2325),
-       gU = FU(1583),
-       pU = FU(2264),
-       nU = FU(22),
-       NU = FU(2697),
-       dU = FU(1437),
-       AU = FU(884),
-       oU = FU(1345),
-       WU = FU(2718);
+     var fs = xs(1412),
+       Bs = xs(2284),
+       Gs = xs(1538),
+       Ys = xs(2218),
+       Xs = xs(16),
+       rs = xs(2675),
+       Es = xs(1429),
+       qs = xs(1168),
+       Ns = xs(1339),
+       Ks = xs(2693);
```

#### 3. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L22` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L22) · [Before (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L22)

```diff
-           FU = AU.c.heldConflict();
+           xs = qs.d.heldConflict();
```

#### 4. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L24` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L24) · [Before (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L24)

```diff
-         if (!xU(uU, FU)) return void LU("ld", FU);
+         if (!Ls(ds, xs)) return void Vs("er", xs);
```

#### 5. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L27` → after: `L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L27) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L27)

```diff
-           tU = await (0, oU.postJsonWithMetricsCookiesAndJsonResponse)(`${dU.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
+           fs = await (0, Ns.postJsonWithMetricsCookiesAndJsonResponse)(`${Es.clientSideServerUrls.indexUrl}/index/guest-backup/yield`, {
```

#### 6. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L34` → after: `L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L34) · [Before (L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L34)

```diff
-           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", UU), void LU("ld", FU)
+           return console.error("Couldn't ask whether the page's guest gives way to the app's guest backup's:", ss), void Vs("er", xs)
```

#### 7. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L39)

```diff
-             return "hasProgress" === uU.reason && (null === (FU = AU.c.heldConflict()) || void 0 === FU ? void 0 : FU.pageAccountId) !== UU.pageAccountId ? void LU("ld", UU) : (await AU.c.settle(), void LU("hasProgress" === uU.reason ? "oo" : uU.reason, UU))
+             return "hasProgress" === ds.reason && (null === (xs = qs.d.heldConflict()) || void 0 === xs ? void 0 : xs.pageAccountId) !== ss.pageAccountId ? void Vs("er", ss) : (await qs.d.settle(), void Vs("hasProgress" === ds.reason ? "KE" : ds.reason, ss))
```

#### 8. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L41` → after: `L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L41) · [Before (L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L41)

```diff
-           if (!xU(await oU.userContextManager.getCurrentUserContext(), UU)) return void LU("ld", UU);
+           if (!Ls(await Ns.userContextManager.getCurrentUserContext(), ss)) return void Vs("er", ss);
```

#### 9. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L48)

```diff
-           } = uU, gU = await (0, WU.f)(tU, {
+           } = ds, Gs = await (0, Ks.h)(fs, {
```

#### 10. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L52-L53` → after: `L52-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R52) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L52-L53) · [Before (L52-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L52-L53)

```diff
-           if (gU !== tU.accountId) return void console.error(`The app's guest backup gave the device ${tU.accountId}, but it signed in as ${gU}`);
-           (0, NU.i)(await oU.userContextManager.getCurrentUserContext(), "welcomeBack")
+           if (Gs !== fs.accountId) return void console.error(`The app's guest backup gave the device ${fs.accountId}, but it signed in as ${Gs}`);
+           (0, rs.g)(await Ns.userContextManager.getCurrentUserContext(), "welcomeBack")
```

#### 11. `bundles/bloxd.io/chunks/js/282.js` (Changed code · before: `L65` → after: `L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-faa42103e6c06b64997bde85cfadd3ea48a7c6c32637e9b4cf43867a115937b8) · [After (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/282.js#L65) · [Before (L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/282.js#L65)

```diff
-       return FU === uU.pageAccountId && null !== gU && (gU === tU.d.ANONYMOUS || (0, aU.e)(gU)) && !(0, nU.e)(nU.d.get("gameState"))
+       return xs === ds.pageAccountId && null !== Gs && (Gs === fs.c.ANONYMOUS || (0, Bs.e)(Gs)) && !(0, Xs.f)(Xs.c.get("gameState"))
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/283.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/283.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e)

#### 1. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L4)

```diff
-   42590: (UU, uU, FU) => {
+   42548: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L10-L17` → after: `L10-L17`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L10-L17) · [Before (L10-L17)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L10-L17)

```diff
-     var tU = FU(177),
-       aU = FU(209),
-       gU = FU(1841),
-       pU = FU(2204),
-       nU = FU(1849),
-       NU = FU(39794),
-       dU = FU(763),
-       AU = FU(4578);
+     var fs = xs(724),
+       Bs = xs(849),
+       Gs = xs(1820),
+       Ys = xs(2156),
+       Xs = xs(1831),
+       rs = xs(39642),
+       Es = xs(1034),
+       qs = xs(4495);
```

#### 3. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L28` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L28) · [Before (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L28)

```diff
-           } = await FU.e(157).then((() => FU(8318)));
+           } = await xs.e(157).then((() => xs(8421)));
```

#### 4. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L39` → after: `L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR39) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L39) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L39)

```diff
-       tU && null !== pU && await nU.e.reportShaderPackSession(UU, {
+       fs && null !== Ys && await Xs.b.reportShaderPackSession(ss, {
```

#### 5. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L42` → after: `L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L42) · [Before (L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L42)

```diff
-         game: (0, gU.d)(uU, aU.B, "other"),
+         game: (0, Gs.f)(ds, Bs.C, "other"),
```

#### 6. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L48` → after: `L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L48) · [Before (L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L48)

```diff
-   39794: (UU, uU, FU) => {
+   39642: (ss, ds, xs) => {
```

#### 7. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L51-L53` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L51-L53) · [Before (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L51-L53)

```diff
-       g: () => AU,
-       k: () => KU,
-       o: () => oU
+       e: () => qs,
+       f: () => ws,
+       g: () => Ns
```

#### 8. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L55-L58` → after: `L55-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L55-L58) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L55-L58)

```diff
-     var tU = FU(384),
-       aU = FU(761),
-       gU = FU(768),
-       pU = FU(34);
+     var fs = xs(456),
+       Bs = xs(1026),
+       Gs = xs(1037),
+       Ys = xs(31);
```

#### 9. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L68-L69` → after: `L68-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR68) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L68-L69) · [Before (L68-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L68-L69)

```diff
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
-       (0, gU.g)(UU, nU)
+       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m;
+       (0, Gs.k)(ss, Xs)
```

#### 10. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L73` → after: `L73`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L73) · [Before (L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L73)

```diff
-       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).setItem(dU, !0)
+       (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).setItem(Es, !0)
```

#### 11. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L77` → after: `L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L77) · [Before (L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L77)

```diff
-       let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i;
+       let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m;
```

#### 12. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L82` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L82) · [Before (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L82)

```diff
-       let uU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pU.i;
+       let ds = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ys.m;
```

#### 13. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L89` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L89) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L89)

```diff
-           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).getItem(dU)
+           return !0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).getItem(Es)
```

#### 14. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L92-L96` → after: `L92-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L92-L96) · [Before (L92-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L92-L96)

```diff
-       return WU = null !== FU && null !== AU && (0, gU.f)(uU, nU) && function(UU, uU, FU) {
-           const aU = (0, tU.Yb)(UU),
-             gU = (0, tU.Yb)(uU),
-             pU = (0, tU.Ub)(UU),
-             nU = (0, tU.Ub)(uU);
+       return Ks = null !== xs && null !== qs && (0, Gs.h)(ds, Xs) && function(ss, ds, xs) {
+           const Bs = (0, fs.rc)(ss),
+             Gs = (0, fs.rc)(ds),
+             Ys = (0, fs.mc)(ss),
+             Xs = (0, fs.mc)(ds);
```

#### 15. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L98` → after: `L98`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L98) · [Before (L98)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L98)

```diff
-         }(AU, UU, oU) ? FU : (0, aU.h)(), (0, gU.k)(uU, nU, WU), uU.setItem(NU, UU),
+         }(qs, ss, Ns) ? xs : (0, Bs.f)(), (0, Gs.m)(ds, Xs, Ks), ds.setItem(rs, ss),
```

#### 16. `bundles/bloxd.io/chunks/js/283.js` (Changed code · before: `L100` → after: `L100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72eR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-d63b0a2b6bd4681257f79b4ae2c30323858009b486a1055baddfd5abbb25f72e) · [After (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/283.js#L100) · [Before (L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/283.js#L100)

```diff
-           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pU.i).removeItem(dU)
+           (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ys.m).removeItem(Es)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/284.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/284.js` (235 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887)

#### 1. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L4)

```diff
-   44846: (UU, uU, FU) => {
+   44797: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L8-L14` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L8-L14) · [Before (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L8-L14)

```diff
-     var tU = FU(55),
-       aU = FU(1833),
-       gU = FU(40311),
-       pU = FU(3905),
-       nU = FU(3913),
-       NU = FU(3888),
-       dU = FU(39904);
+     var fs = xs(66),
+       Bs = xs(1807),
+       Gs = xs(40175),
+       Ys = xs(3863),
+       Xs = xs(3868),
+       rs = xs(3847),
+       Es = xs(39750);
```

#### 3. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L30` → after: `L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L30) · [Before (L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L30)

```diff
-     var oU = FU(1331),
+     var Ns = xs(1311),
```

#### 4. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L32-L45` → after: `L32-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L32-L45) · [Before (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L32-L45)

```diff
-       KU = FU(1424),
-       xU = FU(1712),
-       LU = FU(1811),
-       eU = FU(4277),
-       bU = FU(4961),
-       qU = FU(5441);
-     var CU = FU(2453),
-       vU = FU(1796),
-       iU = FU(39908),
-       sU = FU(4261),
-       GU = FU(4378),
-       PU = FU(40075),
-       hU = FU(5100),
-       EU = FU(384);
+       ws = xs(1418),
+       Ls = xs(1676),
+       Vs = xs(1787),
+       Fs = xs(4197),
+       is = xs(4846),
+       Os = xs(5313);
+     var ps = xs(2421),
+       us = xs(1774),
+       gs = xs(39756),
+       es = xs(4186),
+       Rs = xs(4286),
+       Ss = xs(39934),
+       bs = xs(5012),
+       Ws = xs(456);
```

#### 5. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L51)

```diff
-         return "string" === typeof tU ? tU : "entityName" in tU ? tU.entityName : "translationKey" in tU ? UU(tU.translationKey, (0, KU.r)(tU.params, FU)) : ""
+         return "string" === typeof fs ? fs : "entityName" in fs ? fs.entityName : "translationKey" in fs ? ss(fs.translationKey, (0, ws.t)(fs.params, xs)) : ""
```

#### 6. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L56-L57` → after: `L56-L57`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L56-L57) · [Before (L56-L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L56-L57)

```diff
-       return aU - tU < 6e4 ? UU(`${FU}JustNow`) : UU(FU, {
-         time: (0, EU.cb)((0, KU.o)(uU, FU), tU, aU)
+       return Bs - fs < 6e4 ? ss(`${xs}JustNow`) : ss(xs, {
+         time: (0, Ws.tb)((0, ws.q)(ds, xs), fs, Bs)
```

#### 7. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L60-L62` → after: `L60-L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L60-L62) · [Before (L60-L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L60-L62)

```diff
-     var zU = FU(2363),
-       JU = FU(2075),
-       SU = FU(1548);
+     var vs = xs(2307),
+       Us = xs(2030),
+       Ts = xs(1518);
```

#### 8. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L72)

```diff
-         children: (0, SU.jsx)(zU.c, {
+         children: (0, Ts.jsx)(vs.e, {
```

#### 9. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L89-L90` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L89-L90) · [Before (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L89-L90)

```diff
-       } = (0, KU.C)(), [dU, AU] = (0, tU.useState)(!1), [oU, WU] = (0, tU.useState)(""), LU = dU || null !== pU && uU.indexOf(pU) >= FU, bU = (LU || uU.length <= FU) && null !== aU && uU.length > aU, qU = oU.trim().toLowerCase();
-       let CU = LU ? uU : uU.slice(0, FU);
+       } = (0, ws.I)(), [Es, qs] = (0, fs.useState)(!1), [Ns, Ks] = (0, fs.useState)(""), Vs = Es || null !== Ys && ds.indexOf(Ys) >= xs, is = (Vs || ds.length <= xs) && null !== Bs && ds.length > Bs, Os = Ns.trim().toLowerCase();
+       let ps = Vs ? ds : ds.slice(0, xs);
```

#### 10. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L92)

```diff
-         children: [bU && (0, SU.jsx)(JU.c, {
+         children: [is && (0, Ts.jsx)(Us.e, {
```

#### 11. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L104` → after: `L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L104) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L104)

```diff
-           children: (0, SU.jsx)(eU.c, {
+           children: (0, Ts.jsx)(Fs.e, {
```

#### 12. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L106` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L106) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L106)

```diff
-               children: [gU, " ", (0, SU.jsx)(xU.c, {
+               children: [Gs, " ", (0, Ts.jsx)(Ls.e, {
```

#### 13. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L154` → after: `L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L154) · [Before (L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L154)

```diff
-         children: (0, SU.jsx)(JU.c, {
+         children: (0, Ts.jsx)(Us.e, {
```

#### 14. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L175` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L175) · [Before (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L175)

```diff
-     function kU(UU) {
+     function as(ss) {
```

#### 15. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L189` → after: `L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L189) · [Before (L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L189)

```diff
-       } = (0, KU.C)(), [qU, CU] = (0, tU.useState)(null), {
+       } = (0, ws.I)(), [Os, ps] = (0, fs.useState)(null), {
```

#### 16. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L191` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L191) · [Before (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L191)

```diff
-       } = oU, zU = `player:${pU}`, JU = (0, iU.h)(nU, null !== EU.gamemodes), jU = oU.statusOf(zU), QU = oU.isPending(zU), kU = AU(), BU = Date.now(), MU = UU => {
+       } = Ns, vs = `player:${Ys}`, Us = (0, gs.g)(Xs, null !== Ws.gamemodes), Zs = Ns.statusOf(vs), Cs = Ns.isPending(vs), as = qs(), ls = Date.now(), os = ss => {
```

#### 17. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L193` → after: `L193`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L193) · [Before (L193)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L193)

```diff
-         return null !== (uU = null === (FU = (UU => EU.roles.find((uU => uU.role === UU)))(UU)) || void 0 === FU ? void 0 : FU.label) && void 0 !== uU ? uU : UU
+         return null !== (ds = null === (xs = (ss => Ws.roles.find((ds => ds.role === ss)))(ss)) || void 0 === xs ? void 0 : xs.label) && void 0 !== ds ? ds : ss
```

#### 18. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L197` → after: `L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L197) · [Before (L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L197)

```diff
-       }, RU = "here" === nU.section || "away" === nU.section ? nU.player : null, fU = null !== (uU = kU.get("role")) && void 0 !== uU ? uU : null === RU || void 0 === RU ? void 0 : RU.role, lU = "here" === nU.section ? nU.player.id : null, {
+       }, Is = "here" === Xs.section || "away" === Xs.section ? Xs.player : null, Qs = null !== (ds = as.get("role")) && void 0 !== ds ? ds : null === Is || void 0 === Is ? void 0 : Is.role, ks = "here" === Xs.section ? Xs.player.id : null, {
```

#### 19. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L203` → after: `L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L203) · [Before (L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L203)

```diff
-       } : (0, GU.g)(lU, pU), HU = function() {
+       } : (0, Rs.h)(ks, Ys), Ms = function() {
```

#### 20. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L206` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L206) · [Before (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L206)

```diff
-         kU.hold("role", UU, oU.send({
+         as.hold("role", ss, Ns.send({
```

#### 21. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L218` → after: `L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R218) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L218) · [Before (L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L218)

```diff
-         wU = `${eU("lobbyManage:roleConfirm",{playerName:pU,role:MU(qU.role)})} ${null!==(YU=XU(qU.role))&&void 0!==YU?YU:""}`
+         hs = `${Fs("lobbyManage:roleConfirm",{playerName:Ys,role:os(Os.role)})} ${null!==(Ds=ms(Os.role))&&void 0!==Ds?Ds:""}`
```

#### 22. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L233` → after: `L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R233) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L233) · [Before (L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L233)

```diff
-         children: (0, SU.jsxs)(sU.g, {
+         children: (0, Ts.jsxs)(es.e, {
```

#### 23. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L241` → after: `L241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L241) · [Before (L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L241)

```diff
-             children: ["ban" === qU.kind && (0, SU.jsxs)(vU.W, {
+             children: ["ban" === Os.kind && (0, Ts.jsxs)(us.Q, {
```

#### 24. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L253` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L253) · [Before (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L253)

```diff
-               children: [(0, SU.jsx)(xU.c, {
+               children: [(0, Ts.jsx)(Ls.e, {
```

#### 25. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L259` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L259) · [Before (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L259)

```diff
-             }), "role" === qU.kind && (0, SU.jsx)(vU.f, {
+             }), "role" === Os.kind && (0, Ts.jsx)(us.e, {
```

#### 26. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L271` → after: `L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L271) · [Before (L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L271)

```diff
-             }), (0, SU.jsx)(vU.j, {
+             }), (0, Ts.jsx)(us.g, {
```

#### 27. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L281-L282` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L281-L282) · [Before (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L281-L282)

```diff
-               children: [JU.gamemode && null !== RU && (0, SU.jsx)(hU.c, {
-                 options: (null !== (FU = EU.gamemodes) && void 0 !== FU ? FU : []).map((UU => ({
+               children: [Us.gamemode && null !== Is && (0, Ts.jsx)(bs.d, {
+                 options: (null !== (xs = Ws.gamemodes) && void 0 !== xs ? xs : []).map((ss => ({
```

#### 28. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L286)

```diff
-                 value: null !== (gU = kU.get("gamemode")) && void 0 !== gU ? gU : RU.gamemode,
+                 value: null !== (Gs = as.get("gamemode")) && void 0 !== Gs ? Gs : Is.gamemode,
```

#### 29. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L293` → after: `L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L293) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L293)

```diff
-                   }), kU.hold("gamemode", UU.value, oU.send({
+                   }), as.hold("gamemode", ss.value, Ns.send({
```

#### 30. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L299` → after: `L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L299) · [Before (L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L299)

```diff
-               }), JU.roles.length > 0 && null !== RU && (0, SU.jsx)(hU.c, {
+               }), Us.roles.length > 0 && null !== Is && (0, Ts.jsx)(bs.d, {
```

#### 31. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L324` → after: `L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L324) · [Before (L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L324)

```diff
-               children: [JU.kick && (0, SU.jsxs)(vU.j, {
+               children: [Us.kick && (0, Ts.jsxs)(us.g, {
```

#### 32. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L326` → after: `L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L326) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L326)

```diff
-                 ariaLabel: `${eU("lobbyManageEntry:kick")} ${pU}`,
+                 ariaLabel: `${Fs("lobbyManageEntry:kick")} ${Ys}`,
```

#### 33. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L338` → after: `L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L338) · [Before (L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L338)

```diff
-                 children: [(0, SU.jsx)(xU.c, {
+                 children: [(0, Ts.jsx)(Ls.e, {
```

#### 34. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L344` → after: `L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L344) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L344)

```diff
-               }), JU.ban && (0, SU.jsxs)(vU.Y, {
+               }), Us.ban && (0, Ts.jsxs)(us.S, {
```

#### 35. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L346` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L346) · [Before (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L346)

```diff
-                 ariaLabel: `${eU("lobbyManageEntry:ban")} ${pU}`,
+                 ariaLabel: `${Fs("lobbyManageEntry:ban")} ${Ys}`,
```

#### 36. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L354` → after: `L354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L354) · [Before (L354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L354)

```diff
-                 children: [(0, SU.jsx)(xU.c, {
+                 children: [(0, Ts.jsx)(Ls.e, {
```

#### 37. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L360` → after: `L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L360) · [Before (L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L360)

```diff
-               }), JU.unban && (0, SU.jsxs)(vU.j, {
+               }), Us.unban && (0, Ts.jsxs)(us.g, {
```

#### 38. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L362` → after: `L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L362) · [Before (L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L362)

```diff
-                 ariaLabel: `${eU("lobbyManageEntry:unban")} ${pU}`,
+                 ariaLabel: `${Fs("lobbyManageEntry:unban")} ${Ys}`,
```

#### 39. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L373` → after: `L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L373) · [Before (L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L373)

```diff
-                 children: [(0, SU.jsx)(xU.c, {
+                 children: [(0, Ts.jsx)(Ls.e, {
```

#### 40. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L395` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L395) · [Before (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L395)

```diff
-       } = (0, KU.C)(), AU = (0, CU.h)("players"), oU = (0, CU.h)("hiddenPlayerNames"), WU = (0, tU.useRef)(null), {
+       } = (0, ws.I)(), qs = (0, ps.j)("players"), Ns = (0, ps.j)("hiddenPlayerNames"), Ks = (0, fs.useRef)(null), {
```

#### 41. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L397` → after: `L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L397) · [Before (L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L397)

```diff
-       } = pU, bU = null === AU.localId ? null : null !== (uU = null === (FU = AU.byId[AU.localId]) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : null, [qU] = (0, tU.useState)((() => (0, iU.p)(LU, bU))), sU = (0, iU.l)(qU, LU, bU), [GU, PU] = (0, tU.useState)(!1), h … [truncated]
+       } = Ys, is = null === qs.localId ? null : null !== (ds = null === (xs = qs.byId[qs.localId]) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : null, [Os] = (0, fs.useState)((() => (0, gs.r)(Vs, is))), es = (0, gs.m)(Os, Vs, is), [Rs, Ss] = (0, fs.useState)(!1), b … [truncated]
```

#### 42. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L401` → after: `L401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L401) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L401)

```diff
-         const FU = null === (UU = WU.current) || void 0 === UU ? void 0 : UU.querySelector(`[data-lobby-manage-row="${CSS.escape(nU.name)}"]`);
+         const xs = null === (ss = Ks.current) || void 0 === ss ? void 0 : ss.querySelector(`[data-lobby-manage-row="${CSS.escape(Xs.name)}"]`);
```

#### 43. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L408` → after: `L408`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L408) · [Before (L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L408)

```diff
-       const yU = UU => (uU, FU) => (0, SU.jsx)(kU, {
+       const cs = ss => (ds, xs) => (0, Ts.jsx)(as, {
```

#### 44. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L410` → after: `L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L410) · [Before (L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L410)

```diff
-         place: (0, iU.b)(LU, uU),
+         place: (0, gs.c)(Vs, ds),
```

#### 45. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L424` → after: `L424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L424) · [Before (L424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L424)

```diff
-             children: [(0, SU.jsx)(eU.c, {
+             children: [(0, Ts.jsx)(Fs.e, {
```

#### 46. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L427` → after: `L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L427) · [Before (L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L427)

```diff
-             }), hU >= iU.n && !GU && (0, SU.jsxs)(vU.Y, {
+             }), bs >= gs.o && !Rs && (0, Ts.jsxs)(us.S, {
```

#### 47. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L434)

```diff
-               children: [(0, SU.jsx)(xU.c, {
+               children: [(0, Ts.jsx)(Ls.e, {
```

#### 48. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L438` → after: `L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L438) · [Before (L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L438)

```diff
-           }), GU && hU >= iU.n && (0, SU.jsxs)("div", {
+           }), Rs && bs >= gs.o && (0, Ts.jsxs)("div", {
```

#### 49. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L447` → after: `L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L447) · [Before (L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L447)

```diff
-               children: [(0, SU.jsx)(vU.W, {
+               children: [(0, Ts.jsx)(us.Q, {
```

#### 50. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L458)

```diff
-               }), (0, SU.jsx)(vU.j, {
+               }), (0, Ts.jsx)(us.g, {
```

#### 51. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L480` → after: `L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L480) · [Before (L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L480)

```diff
-           children: [(0, SU.jsx)(eU.c, {
+           children: [(0, Ts.jsx)(Fs.e, {
```

#### 52. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L490` → after: `L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L490) · [Before (L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L490)

```diff
-             reveal: null !== (aU = null === nU || void 0 === nU ? void 0 : nU.name) && void 0 !== aU ? aU : null,
+             reveal: null !== (Bs = null === Xs || void 0 === Xs ? void 0 : Xs.name) && void 0 !== Bs ? Bs : null,
```

#### 53. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L495` → after: `L495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L495) · [Before (L495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L495)

```diff
-           children: [(0, SU.jsx)(eU.c, {
+           children: [(0, Ts.jsx)(Fs.e, {
```

#### 54. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L505` → after: `L505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L505) · [Before (L505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L505)

```diff
-             reveal: null !== (gU = null === nU || void 0 === nU ? void 0 : nU.name) && void 0 !== gU ? gU : null,
+             reveal: null !== (Gs = null === Xs || void 0 === Xs ? void 0 : Xs.name) && void 0 !== Gs ? Gs : null,
```

#### 55. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L511-L519` → after: `L511-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L511-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L511-L519) · [Before (L511-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L511-L519)

```diff
-     var MU = FU(6136),
-       XU = FU(2004),
-       RU = FU(40052),
-       fU = FU(40068),
-       lU = FU(40066),
-       OU = FU(40057),
-       TU = FU(40096),
-       HU = FU(40084),
-       mU = FU(40093);
+     var os = xs(6034),
+       ms = xs(1963),
+       Is = xs(39901),
+       Qs = xs(39926),
+       ks = xs(39918),
+       Ps = xs(39910),
+       ns = xs(39944),
+       Ms = xs(39936),
+       ts = xs(39938);
```

#### 56. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L534-L535` → after: `L534-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L534-L535) · [Before (L534-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L534-L535)

```diff
-         rC: NU,
-         vy: dU,
+         jR: rs,
+         pH: Es,
```

#### 57. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L541` → after: `L541`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L541) · [Before (L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L541)

```diff
-       } = (0, KU.C)(), xU = (0, XU.k)(), LU = (0, CU.h)("players"), bU = null === LU.localId ? null : null !== (uU = null === (FU = LU.byId[LU.localId]) || void 0 === FU ? void 0 : FU.name) && void 0 !== uU ? uU : null, qU = (0, tU.useMemo)((() => (0, OU.f)(xU.friends, gU, aU.her … [truncated]
+       } = (0, ws.I)(), Ls = (0, ms.l)(), Vs = (0, ps.j)("players"), is = null === Vs.localId ? null : null !== (ds = null === (xs = Vs.byId[Vs.localId]) || void 0 === xs ? void 0 : xs.name) && void 0 !== ds ? ds : null, Os = (0, fs.useMemo)((() => (0, Ps.h)(Ls.friends, Gs, Bs.her … [truncated]
```

#### 58. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L565` → after: `L565`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R565) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L565) · [Before (L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L565)

```diff
-         excluded: [...null === bU ? [] : [bU], ...[...aU.here, ...aU.away].flatMap((UU => "none" === UU.role || (0, OU.i)(pU, UU.name) ? [] : [UU.name]))]
+         excluded: [...null === is ? [] : [is], ...[...Bs.here, ...Bs.away].flatMap((ss => "none" === ss.role || (0, Ps.l)(Ys, ss.name) ? [] : [ss.name]))]
```

#### 59. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L585` → after: `L585`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L585) · [Before (L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L585)

```diff
-           xU = null !== (FU = null === AU || void 0 === AU ? void 0 : AU(UU)) && void 0 !== FU ? FU : null;
+           Ls = null !== (xs = null === qs || void 0 === qs ? void 0 : qs(ss)) && void 0 !== xs ? xs : null;
```

#### 60. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L590-L591` → after: `L590-L591`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L590-L591) · [Before (L590-L591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L590-L591)

```diff
-         let eU = null !== (tU = null === pU || void 0 === pU ? void 0 : pU.friend) && void 0 !== tU ? tU : (0, PU.h)(UU, null);
-         return !pU && null !== dU && void 0 !== dU && dU.id && (eU = (0, GU.g)(dU.id, dU.name).playerSocialPreview), (0, SU.jsx)(HU.d, {
+         let Fs = null !== (fs = null === Ys || void 0 === Ys ? void 0 : Ys.friend) && void 0 !== fs ? fs : (0, Ss.h)(ss, null);
+         return !Ys && null !== Es && void 0 !== Es && Es.id && (Fs = (0, Rs.h)(Es.id, Es.name).playerSocialPreview), (0, Ts.jsx)(Ms.e, {
```

#### 61. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L597` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L597) · [Before (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L597)

```diff
-           Bo: {
+           zE: {
```

#### 62. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L607` → after: `L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L607) · [Before (L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L607)

```diff
-         children: [(0, SU.jsx)(eU.c, {
+         children: [(0, Ts.jsx)(Fs.e, {
```

#### 63. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L648` → after: `L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L648) · [Before (L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L648)

```diff
-       } = (0, KU.C)(), gU = (UU, FU) => ((0, aU.reportAnalyticsClick)({
+       } = (0, ws.I)(), Gs = (ss, xs) => ((0, Bs.reportAnalyticsClick)({
```

#### 64. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L655-L656` → after: `L655-L656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L655-L656) · [Before (L655-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L655-L656)

```diff
-       }, `listing:${UU}`)), pU = UU => {
-         const FU = uU.statusOf(`listing:${UU}`);
+       }, `listing:${ss}`)), Ys = ss => {
+         const xs = ds.statusOf(`listing:${ss}`);
```

#### 65. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L666` → after: `L666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L666) · [Before (L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L666)

```diff
-         children: [(0, SU.jsx)(eU.c, {
+         children: [(0, Ts.jsx)(Fs.e, {
```

#### 66. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L757` → after: `L757`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L757) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L757)

```diff
-       } = (0, CU.h)("connectedGame");
+       } = (0, ps.j)("connectedGame");
```

#### 67. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L761` → after: `L761`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L761) · [Before (L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L761)

```diff
-         worldCode: null !== tU && void 0 !== tU ? tU : FU
+         worldCode: null !== fs && void 0 !== fs ? fs : xs
```

#### 68. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L764` → after: `L764`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L764) · [Before (L764)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L764)

```diff
-         lobbyName: null !== FU && void 0 !== FU ? FU : ""
+         lobbyName: null !== xs && void 0 !== xs ? xs : ""
```

#### 69. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L781` → after: `L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R781) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L781) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L781)

```diff
-       } = (0, KU.C)(), {
+       } = (0, ws.I)(), {
```

#### 70. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L787` → after: `L787`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R787) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L787) · [Before (L787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L787)

```diff
-       } = (0, RU.l)(gU), xU = (0, XU.k)(), {
+       } = (0, Is.g)(Gs), Ls = (0, ms.l)(), {
```

#### 71. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L791` → after: `L791`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R791) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L791) · [Before (L791)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L791)

```diff
-       const CU = uu(null !== (uU = bU.whitelist) && void 0 !== uU ? uU : []),
+       const ps = xj(null !== (ds = is.whitelist) && void 0 !== ds ? ds : []),
```

#### 72. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L816` → after: `L816`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L816) · [Before (L816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L816)

```diff
-         const uU = "whitelist" === UU ? (0, OU.d)((0, OU.f)(xU.friends, gU, bU.here.map((UU => UU.name))), (0, TU.d)(gU), NU.whitelist) : [],
+         const ds = "whitelist" === ss ? (0, Ps.f)((0, Ps.h)(Ls.friends, Gs, is.here.map((ss => ss.name))), (0, ns.e)(Gs), rs.whitelist) : [],
```

#### 73. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L824` → after: `L824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L824) · [Before (L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L824)

```diff
-           for (const uU of (0, OU.k)(UU, MU.F))
+           for (const ds of (0, Ps.p)(ss, os.B))
```

#### 74. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L827` → after: `L827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L827) · [Before (L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L827)

```diff
-               }, (UU => (0, OU.r)(UU, uU, !0)))) return !1;
+               }, (ss => (0, Ps.u)(ss, ds, !0)))) return !1;
```

#### 75. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L833-L834` → after: `L833-L834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L833-L834) · [Before (L833-L834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L833-L834)

```diff
-         const uU = null !== (UU = bU.whitelist) && void 0 !== UU ? UU : [];
-         return [...uU.filter((UU => (0, OU.i)(NU.whitelist, UU))), ...NU.whitelist.filter((UU => !(0, OU.i)(uU, UU)))]
+         const ds = null !== (ss = is.whitelist) && void 0 !== ss ? ss : [];
+         return [...ds.filter((ss => (0, Ps.l)(rs.whitelist, ss))), ...rs.whitelist.filter((ss => !(0, Ps.l)(ds, ss)))]
```

#### 76. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L840` → after: `L840`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L840) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L840)

```diff
-           children: [(0, SU.jsx)(eU.c, {
+           children: [(0, Ts.jsx)(Fs.e, {
```

#### 77. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L845` → after: `L845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R845) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L845) · [Before (L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L845)

```diff
-           }), null === NU && !dU && (0, SU.jsx)(vU.j, {
+           }), null === rs && !Es && (0, Ts.jsx)(us.g, {
```

#### 78. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L849` → after: `L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L849) · [Before (L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L849)

```diff
-           }), null !== NU && (0, SU.jsx)(fU.e, {
+           }), null !== rs && (0, Ts.jsx)(Qs.c, {
```

#### 79. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L859` → after: `L859`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L859) · [Before (L859)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L859)

```diff
-           }), null !== NU && "private" !== NU.visibility && (0, SU.jsx)(lU.b, {
+           }), null !== rs && "private" !== rs.visibility && (0, Ts.jsx)(ks.d, {
```

#### 80. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L861` → after: `L861-L862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R861) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L861-L862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L861-L862) · [Before (L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L861)

```diff
-             message: null
+             message: null,
+             discordInvite: !1
```

#### 81. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L867-L868` → after: `L868-L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L868-L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L868-L869) · [Before (L867-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L867-L868)

```diff
-           isListed: UU => (0, OU.i)(NU.whitelist, UU),
-           rC: (UU, uU) => {
+           isListed: ss => (0, Ps.l)(rs.whitelist, ss),
+           jR: (ss, ds) => {
```

#### 82. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L871` → after: `L872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R872) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L872) · [Before (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L871)

```diff
-               value: "Bo"
+               value: "zE"
```

#### 83. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L878-L879` → after: `L879-L880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L879-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L879-L880) · [Before (L878-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L878-L879)

```diff
-             }, (FU => (0, OU.r)(FU, [UU], uU))).then((uU => {
-               GU(`whitelist:${UU.toLowerCase()}`, uU)
+             }, (xs => (0, Ps.u)(xs, [ss], ds))).then((ds => {
+               Rs(`whitelist:${ss.toLowerCase()}`, ds)
```

#### 84. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L882` → after: `L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L883) · [Before (L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L882)

```diff
-           vy: async UU => {
+           pH: async ss => {
```

#### 85. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L889` → after: `L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L890) · [Before (L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L889)

```diff
-             }, (uU => (0, OU.r)(uU, [UU], !0)));
+             }, (ds => (0, Ps.u)(ds, [ss], !0)));
```

#### 86. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L896` → after: `L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L897) · [Before (L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L896)

```diff
-             } : (0, OU.i)(uU.notFound, UU) ? {
+             } : (0, Ps.l)(ds.notFound, ss) ? {
```

#### 87. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L905` → after: `L906`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L906) · [Before (L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L905)

```diff
-           statusOf: UU => FU.statusOf(`whitelist:${UU.toLowerCase()}`)
+           statusOf: ss => xs.statusOf(`whitelist:${ss.toLowerCase()}`)
```

#### 88. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L921` → after: `L922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L922) · [Before (L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L921)

```diff
-       } = (0, KU.C)(), {
+       } = (0, ws.I)(), {
```

#### 89. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L923` → after: `L924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L924) · [Before (L923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L923)

```diff
-       } = FU, nU = AU(), NU = null !== (uU = pU.whitelist) && void 0 !== uU ? uU : [];
+       } = xs, Xs = qs(), rs = null !== (ds = Ys.whitelist) && void 0 !== ds ? ds : [];
```

#### 90. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L928` → after: `L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L929) · [Before (L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L928)

```diff
-           children: [(0, SU.jsx)(eU.c, {
+           children: [(0, Ts.jsx)(Fs.e, {
```

#### 91. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L932` → after: `L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L933) · [Before (L932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L932)

```diff
-             children: gU(`worldSocial:${pU.visibility}`)
+             children: Gs(`worldSocial:${Ys.visibility}`)
```

#### 92. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L940` → after: `L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R941) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L941) · [Before (L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L940)

```diff
-             return null !== (uU = nU.get(UU.toLowerCase())) && void 0 !== uU ? uU : (0, OU.i)(NU, UU)
+             return null !== (ds = Xs.get(ss.toLowerCase())) && void 0 !== ds ? ds : (0, Ps.l)(rs, ss)
```

#### 93. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L942` → after: `L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L943) · [Before (L942)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L942)

```diff
-           rC: (UU, uU) => {
+           jR: (ss, ds) => {
```

#### 94. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L945` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L946) · [Before (L945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L945)

```diff
-               value: "Bo"
+               value: "zE"
```

#### 95. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L956` → after: `L957`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L957)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L957) · [Before (L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L956)

```diff
-             }, `whitelist:${tU}`))
+             }, `whitelist:${fs}`))
```

#### 96. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L958` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L959) · [Before (L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L958)

```diff
-           vy: async UU => {
+           pH: async ss => {
```

#### 97. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L971` → after: `L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R972) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L972) · [Before (L971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L971)

```diff
-               error: (0, SU.jsx)(zU.c, {
+               error: (0, Ts.jsx)(vs.e, {
```

#### 98. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L976` → after: `L977`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L977) · [Before (L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L976)

```diff
-           statusOf: UU => FU.statusOf(`whitelist:${UU.toLowerCase()}`)
+           statusOf: ss => xs.statusOf(`whitelist:${ss.toLowerCase()}`)
```

#### 99. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L983-L984` → after: `L984-L985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R984) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L984-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L984-L985) · [Before (L983-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L983-L984)

```diff
-     var au = FU(6617),
-       gu = FU(1679);
+     var Bj = xs(6799),
+       Gj = xs(1646);
```

#### 100. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L994` → after: `L995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L995) · [Before (L994)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L994)

```diff
-         zk: nU,
+         rC: Xs,
```

#### 101. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L999` → after: `L1000`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1000)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1000) · [Before (L999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L999)

```diff
-       } = (0, KU.C)(), AU = UU => nU(FU, UU), oU = (UU, uU) => {
+       } = (0, ws.I)(), qs = ss => Xs(xs, ss), Ns = (ss, ds) => {
```

#### 102. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1001` → after: `L1002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1002) · [Before (L1001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1001)

```diff
-       }, WU = yU(dU, FU.label, pU), xU = FU.info ? yU(dU, FU.info, pU) : void 0, LU = FU.placeholder ? yU(dU, FU.placeholder, pU) : void 0, eU = (null !== (uU = FU.options) && void 0 !== uU ? uU : []).map((UU => ({
+       }, Ks = cs(Es, xs.label, Ys), Ls = xs.info ? cs(Es, xs.info, Ys) : void 0, Vs = xs.placeholder ? cs(Es, xs.placeholder, Ys) : void 0, Fs = (null !== (ds = xs.options) && void 0 !== ds ? ds : []).map((ss => ({
```

#### 103. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1021` → after: `L1022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1022) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1022) · [Before (L1021)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1021)

```diff
-         children: [(0, SU.jsx)(au.c, {
+         children: [(0, Ts.jsx)(Bj.e, {
```

#### 104. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1029` → after: `L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1030) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1030) · [Before (L1029)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1029)

```diff
-         children: [(0, SU.jsx)(au.d, {
+         children: [(0, Ts.jsx)(Bj.i, {
```

#### 105. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1043` → after: `L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1044) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1044) · [Before (L1043)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1043)

```diff
-           children: (0, SU.jsx)(hU.c, {
+           children: (0, Ts.jsx)(bs.d, {
```

#### 106. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1059` → after: `L1060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1060) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1060) · [Before (L1059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1059)

```diff
-             return AU("number" === FU.kind && "" !== uU && Number.isFinite(tU) ? tU : uU)
+             return qs("number" === xs.kind && "" !== ds && Number.isFinite(fs) ? fs : ds)
```

#### 107. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1063` → after: `L1064`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1064) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1064) · [Before (L1063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1063)

```diff
-           children: [eU.length > 3 && (0, SU.jsx)(hU.c, {
+           children: [Fs.length > 3 && (0, Ts.jsx)(bs.d, {
```

#### 108. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1067` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1068) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1067)

```diff
-               label: null !== LU && void 0 !== LU ? LU : WU
+               label: null !== Vs && void 0 !== Vs ? Vs : Ks
```

#### 109. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1074` → after: `L1075`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1075)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1075) · [Before (L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1074)

```diff
-           }), eU.length > 0 && eU.length <= 3 && eU.map((UU => (0, SU.jsx)(vU.j, {
+           }), Fs.length > 0 && Fs.length <= 3 && Fs.map((ss => (0, Ts.jsx)(us.g, {
```

#### 110. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1081` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1082) · [Before (L1081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1081)

```diff
-           }, UU.value))), 0 === eU.length && (0, SU.jsx)(vU.j, {
+           }, ss.value))), 0 === Fs.length && (0, Ts.jsx)(us.g, {
```

#### 111. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1087` → after: `L1088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1088) · [Before (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1087)

```diff
-             children: null !== LU && void 0 !== LU ? LU : WU
+             children: null !== Vs && void 0 !== Vs ? Vs : Ks
```

#### 112. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1090` → after: `L1091`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1091)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1091) · [Before (L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1090)

```diff
-           names: Array.isArray(tU) ? tU : [],
+           names: Array.isArray(fs) ? fs : [],
```

#### 113. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1105` → after: `L1106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1106) · [Before (L1105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1105)

```diff
-       } = (0, KU.C)(), pU = (0, tU.useRef)(null), [nU, NU] = (0, tU.useState)(""), dU = () => {
+       } = (0, ws.I)(), Ys = (0, fs.useRef)(null), [Xs, rs] = (0, fs.useState)(""), Es = () => {
```

#### 114. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1116` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1117) · [Before (L1116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1116)

```diff
-           }), (0, SU.jsx)(vU.j, {
+           }), (0, Ts.jsx)(us.g, {
```

#### 115. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1125` → after: `L1126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1126) · [Before (L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1125)

```diff
-             children: (0, SU.jsx)(xU.c, {
+             children: (0, Ts.jsx)(Ls.e, {
```

#### 116. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1131` → after: `L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1132) · [Before (L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1131)

```diff
-           children: [(0, SU.jsx)(JU.c, {
+           children: [(0, Ts.jsx)(Us.e, {
```

#### 117. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1140` → after: `L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1141) · [Before (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1140)

```diff
-           }), (0, SU.jsx)(vU.j, {
+           }), (0, Ts.jsx)(us.g, {
```

#### 118. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1200` → after: `L1201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1201) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1200)

```diff
-       } = (0, KU.C)(), pU = (0, CU.h)("hiddenPlayerNames"), {
+       } = (0, ws.I)(), Ys = (0, ps.j)("hiddenPlayerNames"), {
```

#### 119. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1216` → after: `L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1217) · [Before (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1216)

```diff
-         }, `rule:${UU.key}`);
+         }, `rule:${ss.key}`);
```

#### 120. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1231` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1232) · [Before (L1231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1231)

```diff
-         }, `rule:${UU.key}`, void 0 === tU ? gU("lobbyManage:setJustNow") : void 0)
+         }, `rule:${ss.key}`, void 0 === fs ? Gs("lobbyManage:setJustNow") : void 0)
```

#### 121. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1233` → after: `L1234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1234) · [Before (L1233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1233)

```diff
-         const FU = `rule:${UU.key}`;
+         const xs = `rule:${ss.key}`;
```

#### 122. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1240` → after: `L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1241) · [Before (L1240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1240)

```diff
-           zk: qU,
+           rC: Os,
```

#### 123. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1259` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1260) · [Before (L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1259)

```diff
-             children: [(0, SU.jsx)(eU.c, {
+             children: [(0, Ts.jsx)(Fs.e, {
```

#### 124. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1327` → after: `L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1328) · [Before (L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1327)

```diff
-       } = (0, KU.C)(), tU = Ku[uU];
+       } = (0, ws.I)(), fs = wj[ds];
```

#### 125. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1329` → after: `L1330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1330) · [Before (L1329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1329)

```diff
-         children: [(0, SU.jsx)(xU.c, {
+         children: [(0, Ts.jsx)(Ls.e, {
```

#### 126. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1342` → after: `L1343`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1343) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1342)

```diff
-       } = (0, KU.C)(), {
+       } = (0, ws.I)(), {
```

#### 127. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1345` → after: `L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1346) · [Before (L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1345)

```diff
-       } = UU, NU = (0, tU.useRef)(null), dU = (0, tU.useRef)(null), AU = (0, tU.useRef)(null), oU = (0, tU.useRef)(new Map), [xU, LU] = (0, tU.useState)(null), CU = (0, tU.useRef)(xU), vU = (0, tU.useRef)(0), [iU, sU] = (0, tU.useState)(gU[0]), GU = null !== xU && void 0 !== xU ? … [truncated]
+       } = ss, rs = (0, fs.useRef)(null), Es = (0, fs.useRef)(null), qs = (0, fs.useRef)(null), Ns = (0, fs.useRef)(new Map), [Ls, Vs] = (0, fs.useState)(null), ps = (0, fs.useRef)(Ls), us = (0, fs.useRef)(0), [gs, es] = (0, fs.useState)(Gs[0]), Rs = null !== Ls && void 0 !== Ls ? … [truncated]
```

#### 128. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1353` → after: `L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1354) · [Before (L1353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1353)

```diff
-           return (0, qU.d)().then((() => {
+           return (0, Os.g)().then((() => {
```

#### 129. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1359` → after: `L1360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1360) · [Before (L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1359)

```diff
-       }(1, yU.length), zU = yU.slice(0, cU), JU = new Set(zU), ZU = cU < yU.length, jU = ZU ? zU.filter((UU => "rules" === UU)).length * xu : 1 / 0, QU = (0, tU.useRef)(UU.focusRequest);
+       }(1, cs.length), vs = cs.slice(0, Hs), Us = new Set(vs), ys = Hs < cs.length, Zs = ys ? vs.filter((ss => "rules" === ss)).length * Lj : 1 / 0, Cs = (0, fs.useRef)(ss.focusRequest);
```

#### 130. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1366` → after: `L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1367) · [Before (L1366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1366)

```diff
-           NU.current.style.scrollPaddingTop = `${null!==(UU=null===(uU=AU.current)||void 0===uU?void 0:uU.offsetHeight)&&void 0!==UU?UU:0}px`
+           rs.current.style.scrollPaddingTop = `${null!==(ss=null===(ds=qs.current)||void 0===ds?void 0:ds.offsetHeight)&&void 0!==ss?ss:0}px`
```

#### 131. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1368` → after: `L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1369) · [Before (L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1368)

```diff
-         kU = UU => {
+         as = ss => {
```

#### 132. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1374` → after: `L1375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1375) · [Before (L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1374)

```diff
-             gU = null === aU ? null : FU.querySelector(`[data-lobby-manage-row="${CSS.escape(aU.name)}"]`);
+             Gs = null === Bs ? null : xs.querySelector(`[data-lobby-manage-row="${CSS.escape(Bs.name)}"]`);
```

#### 133. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1385` → after: `L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1386) · [Before (L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1385)

```diff
-           }), rU(UU), kU(UU)
+           }), As(ss), as(ss)
```

#### 134. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1390` → after: `L1391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1391) · [Before (L1390)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1390)

```diff
-             tU = FU.getBoundingClientRect().top + (null !== (UU = null === (uU = AU.current) || void 0 === uU ? void 0 : uU.offsetHeight) && void 0 !== UU ? UU : 0),
+             fs = xs.getBoundingClientRect().top + (null !== (ss = null === (ds = qs.current) || void 0 === ds ? void 0 : ds.offsetHeight) && void 0 !== ss ? ss : 0),
```

#### 135. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1393` → after: `L1394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1394) · [Before (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1393)

```diff
-               return (null !== (uU = null === (FU = oU.current.get(UU)) || void 0 === FU ? void 0 : FU.getBoundingClientRect().top) && void 0 !== uU ? uU : 1 / 0) - tU
+               return (null !== (ds = null === (xs = Ns.current.get(ss)) || void 0 === xs ? void 0 : xs.getBoundingClientRect().top) && void 0 !== ds ? ds : 1 / 0) - fs
```

#### 136. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1396` → after: `L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1397) · [Before (L1396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1396)

```diff
-           sU(gU[(0, nU.i)(aU, pU)])
+           es(Gs[(0, Xs.f)(Bs, Ys)])
```

#### 137. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1409` → after: `L1410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1410) · [Before (L1409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1409)

```diff
-         null !== CU.current && kU(CU.current), RU(UU)
+         null !== ps.current && as(ps.current), Is(ss)
```

#### 138. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1413` → after: `L1414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1414) · [Before (L1413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1413)

```diff
-         null !== UU && (!ZU || gU.indexOf(yU[cU - 1]) < gU.indexOf(UU)) && kU(UU)
+         null !== ss && (!ys || Gs.indexOf(cs[Hs - 1]) < Gs.indexOf(ss)) && as(ss)
```

#### 139. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1416` → after: `L1417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1417) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1417) · [Before (L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1416)

```diff
-           null !== CU.current ? kU(CU.current) : IU()
+           null !== ps.current ? as(ps.current) : zs()
```

#### 140. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1444` → after: `L1445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1445) · [Before (L1444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1444)

```diff
-           children: (0, SU.jsx)(bU.b, {
+           children: (0, Ts.jsx)(is.d, {
```

#### 141. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1475` → after: `L1476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1476) · [Before (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1475)

```diff
-                 children: (0, SU.jsx)(eU.c, {
+                 children: (0, Ts.jsx)(Fs.e, {
```

#### 142. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1486` → after: `L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1487) · [Before (L1486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1486)

```diff
-                 ruleRowsShown: "rules" === uU ? jU : 1 / 0
+                 ruleRowsShown: "rules" === ds ? Zs : 1 / 0
```

#### 143. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1506` → after: `L1507`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1507) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1507) · [Before (L1506)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1506)

```diff
-           const UU = (0, NU.i)("lobbyManage"),
+           const ss = (0, rs.g)("lobbyManage"),
```

#### 144. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1508` → after: `L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1509) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1509) · [Before (L1508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1508)

```diff
-             [aU] = (0, tU.useState)((() => new dU.e(FU)));
+             [Bs] = (0, fs.useState)((() => new Es.b(xs)));
```

#### 145. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1521` → after: `L1522`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1522) · [Before (L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1521)

```diff
-               const gU = aU.send(UU, uU, null !== tU && void 0 !== tU ? tU : null);
+               const Gs = Bs.send(ss, ds, null !== fs && void 0 !== fs ? fs : null);
```

#### 146. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1531-L1532` → after: `L1532-L1533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1532) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1532-L1533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1532-L1533) · [Before (L1531-L1532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1531-L1532)

```diff
-         AU = (0, nU.l)((0, gU.c)()),
-         oU = (0, pU.l)(),
+         qs = (0, Xs.g)((0, Gs.d)()),
+         Ns = (0, Ys.k)(),
```

#### 147. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1541` → after: `L1542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1542) · [Before (L1541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1541)

```diff
-         null !== oU && (KU((UU => (null === UU || void 0 === UU ? void 0 : UU.seq) === oU.seq ? UU : qu(oU))), void 0 !== oU.focusName && "players" === oU.page ? LU({
+         null !== Ns && (ws((ss => (null === ss || void 0 === ss ? void 0 : ss.seq) === Ns.seq ? ss : Oj(Ns))), void 0 !== Ns.focusName && "players" === Ns.page ? Vs({
```

#### 148. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1544` → after: `L1545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1545) · [Before (L1544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1544)

```diff
-         }) : (0, pU.j)(oU.seq))
+         }) : (0, Ys.i)(Ns.seq))
```

#### 149. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1548` → after: `L1549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1549) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1549) · [Before (L1548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1548)

```diff
-           pages: (0, nU.f)(FU.state, AU),
+           pages: (0, Xs.e)(xs.state, qs),
```

#### 150. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1552` → after: `L1553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1553) · [Before (L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1552)

```diff
-           onFocused: pU.j,
+           onFocused: Ys.i,
```

#### 151. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1558` → after: `L1559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1559) · [Before (L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1558)

```diff
-   39904: (UU, uU, FU) => {
+   39750: (ss, ds, xs) => {
```

#### 152. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1560-L1561` → after: `L1561-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1561-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1561-L1562) · [Before (L1560-L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1560-L1561)

```diff
-       e: () => AU,
-       i: () => NU
+       b: () => qs,
+       f: () => rs
```

#### 153. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1563-L1565` → after: `L1564-L1566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1564-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1564-L1566) · [Before (L1563-L1565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1563-L1565)

```diff
-     var tU = FU(1833),
-       aU = FU(2430),
-       gU = FU(2400);
+     var fs = xs(1807),
+       Bs = xs(2396),
+       Gs = xs(2367);
```

#### 154. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1578` → after: `L1579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1579) · [Before (L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1578)

```diff
-           NU = aU.d.subscribe("lobbyManage", (UU => {
+           rs = Bs.c.subscribe("lobbyManage", (ss => {
```

#### 155. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1581` → after: `L1582`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1582) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1582) · [Before (L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1581)

```diff
-               return null !== (FU = null === UU || void 0 === UU ? void 0 : UU.results.find((UU => UU.requestId === uU))) && void 0 !== FU ? FU : null
+               return null !== (xs = null === ss || void 0 === ss ? void 0 : ss.results.find((ss => ss.requestId === ds))) && void 0 !== xs ? xs : null
```

#### 156. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1604` → after: `L1605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1605) · [Before (L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1604)

```diff
-         return this.statuses.delete(uU), this.pending.set(uU, (null !== (tU = this.pending.get(uU)) && void 0 !== tU ? tU : 0) + 1), this.sendAction(UU).then((UU => {
+         return this.statuses.delete(ds), this.pending.set(ds, (null !== (fs = this.pending.get(ds)) && void 0 !== fs ? fs : 0) + 1), this.sendAction(ss).then((ss => {
```

#### 157. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1606` → after: `L1607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1607) · [Before (L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1606)

```diff
-           const aU = null !== UU && void 0 !== UU ? UU : {
+           const Bs = null !== ss && void 0 !== ss ? ss : {
```

#### 158. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1611` → after: `L1612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1612) · [Before (L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1611)

```diff
-             gU = (null !== (tU = this.pending.get(uU)) && void 0 !== tU ? tU : 1) - 1;
+             Gs = (null !== (fs = this.pending.get(ds)) && void 0 !== fs ? fs : 1) - 1;
```

#### 159. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1634` → after: `L1635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1635) · [Before (L1634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1634)

```diff
-           UU = Math.min(null !== (uU = UU) && void 0 !== uU ? uU : 1 / 0, FU.until)
+           ss = Math.min(null !== (ds = ss) && void 0 !== ds ? ds : 1 / 0, xs.until)
```

#### 160. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1650` → after: `L1651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1651) · [Before (L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1650)

```diff
-   39908: (UU, uU, FU) => {
+   39756: (ss, ds, xs) => {
```

#### 161. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1652` → after: `L1653`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1653) · [Before (L1652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1652)

```diff
-       b: () => nU,
+       c: () => Xs,
```

#### 162. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1654` → after: `L1655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1655) · [Before (L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1654)

```diff
-       h: () => AU,
+       g: () => qs,
```

#### 163. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1656-L1658` → after: `L1657-L1659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1657-L1659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1657-L1659) · [Before (L1656-L1658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1656-L1658)

```diff
-       l: () => pU,
-       n: () => tU,
-       p: () => gU
+       m: () => Ys,
+       o: () => fs,
+       r: () => Gs
```

#### 164. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1724` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1725) · [Before (L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1724)

```diff
-       return uU.some((uU => uU !== UU.role)) ? uU : []
+       return ds.some((ds => ds !== ss.role)) ? ds : []
```

#### 165. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1750` → after: `L1751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1751) · [Before (L1750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1750)

```diff
-   40093: (UU, uU, FU) => {
+   39938: (ss, ds, xs) => {
```

#### 166. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1754-L1755` → after: `L1755-L1756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1755-L1756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1755-L1756) · [Before (L1754-L1755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1754-L1755)

```diff
-     var tU = FU(55),
-       aU = FU(1331),
+     var fs = xs(66),
+       Bs = xs(1311),
```

#### 167. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1757-L1761` → after: `L1758-L1762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1758) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1758-L1762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1758-L1762) · [Before (L1757-L1761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1757-L1761)

```diff
-       pU = FU(2075),
-       nU = FU(1796),
-       NU = FU(1811),
-       dU = FU(1712),
-       AU = FU(1548);
+       Ys = xs(2030),
+       Xs = xs(1774),
+       rs = xs(1787),
+       Es = xs(1676),
+       qs = xs(1518);
```

#### 168. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1795-L1796` → after: `L1796-L1797`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1796-L1797)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1796-L1797) · [Before (L1795-L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1795-L1796)

```diff
-           className: gU()("AddFriendBodyOverlay", `AddFriendBodyOverlay${LU}`),
-           children: ["Loading" === LU && (0, AU.jsx)(NU.d, {}), "Success" === LU && (0, AU.jsx)(dU.c, {
+           className: Gs()("AddFriendBodyOverlay", `AddFriendBodyOverlay${Vs}`),
+           children: ["Loading" === Vs && (0, qs.jsx)(rs.d, {}), "Success" === Vs && (0, qs.jsx)(Es.e, {
```

#### 169. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1801` → after: `L1802`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1802) · [Before (L1801)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1801)

```diff
-           children: [(0, AU.jsx)(pU.c, {
+           children: [(0, qs.jsx)(Ys.e, {
```

#### 170. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1812` → after: `L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1813) · [Before (L1812)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1812)

```diff
-           }), (0, AU.jsxs)(nU.f, {
+           }), (0, qs.jsxs)(Xs.e, {
```

#### 171. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1816` → after: `L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1817) · [Before (L1816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1816)

```diff
-             children: [(0, AU.jsx)(dU.c, {
+             children: [(0, qs.jsx)(Es.e, {
```

#### 172. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1824` → after: `L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1825) · [Before (L1824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1824)

```diff
-   40068: (UU, uU, FU) => {
+   39926: (ss, ds, xs) => {
```

#### 173. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1826` → after: `L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1827) · [Before (L1826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1826)

```diff
-       e: () => oU
+       c: () => Ns
```

#### 174. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1828-L1829` → after: `L1829-L1830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1829-L1830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1829-L1830) · [Before (L1828-L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1828-L1829)

```diff
-     var tU = FU(55),
-       aU = FU(1331),
+     var fs = xs(66),
+       Bs = xs(1311),
```

#### 175. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1831-L1833` → after: `L1832-L1834`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1832-L1834)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1832-L1834) · [Before (L1831-L1833)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1831-L1833)

```diff
-       pU = FU(1424),
-       nU = FU(1712),
-       NU = FU(1548);
+       Ys = xs(1418),
+       Xs = xs(1676),
+       rs = xs(1518);
```

#### 176. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1849` → after: `L1850`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1850) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1850)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1850) · [Before (L1849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1849)

```diff
-       } = (0, pU.C)(), oU = (0, tU.useRef)([]);
+       } = (0, Ys.I)(), Ns = (0, fs.useRef)([]);
```

#### 177. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1878` → after: `L1879`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1879) · [Before (L1878)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1878)

```diff
-               children: (0, NU.jsx)(nU.c, {
+               children: (0, rs.jsx)(Xs.e, {
```

#### 178. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1885` → after: `L1886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1886) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1886) · [Before (L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1885)

```diff
-                 children: aU(`worldSocial:${UU}`)
+                 children: Bs(`worldSocial:${ss}`)
```

#### 179. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1888` → after: `L1889`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1889) · [Before (L1888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1888)

```diff
-                 children: aU(`worldSocial:${UU}Description`)
+                 children: Bs(`worldSocial:${ss}Description`)
```

#### 180. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1896` → after: `L1897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1897) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1897) · [Before (L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1896)

```diff
-   40084: (UU, uU, FU) => {
+   39936: (ss, ds, xs) => {
```

#### 181. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1898` → after: `L1899`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1899) · [Before (L1898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1898)

```diff
-       d: () => nU
+       e: () => Xs
```

#### 182. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1900-L1903` → after: `L1901-L1904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1901-L1904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1901-L1904) · [Before (L1900-L1903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1900-L1903)

```diff
-     var tU = FU(1424),
-       aU = FU(4261),
-       gU = FU(5834),
-       pU = FU(1548);
+     var fs = xs(1418),
+       Bs = xs(4186),
+       Gs = xs(5695),
+       Ys = xs(1518);
```

#### 183. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1907` → after: `L1908`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1908) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1908) · [Before (L1907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1907)

```diff
-         Bo: uU,
+         zE: ds,
```

#### 184. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1913` → after: `L1914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1914) · [Before (L1913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1913)

```diff
-       } = (0, tU.C)();
+       } = (0, fs.I)();
```

#### 185. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1919` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1920) · [Before (L1919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1919)

```diff
-         children: (0, pU.jsx)(aU.g, {
+         children: (0, Ys.jsx)(Bs.e, {
```

#### 186. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1929` → after: `L1930`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1930) · [Before (L1929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1929)

```diff
-               children: (0, pU.jsx)(gU.d, {
+               children: (0, Ys.jsx)(Gs.e, {
```

#### 187. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1945` → after: `L1946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1946) · [Before (L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1945)

```diff
-   40066: (UU, uU, FU) => {
+   39918: (ss, ds, xs) => {
```

#### 188. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1947` → after: `L1948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1948) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1948) · [Before (L1947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1947)

```diff
-       b: () => xU
+       d: () => Vs
```

#### 189. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1949-L1959` → after: `L1950-L1961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1950-L1961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1950-L1961) · [Before (L1949-L1959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1949-L1959)

```diff
-     var tU = FU(55),
-       aU = FU(1424),
-       gU = FU(2305),
-       pU = FU(101),
-       nU = FU(22),
-       NU = FU(1833),
-       dU = FU(4308),
-       AU = FU(36621),
-       oU = FU(1796),
-       WU = FU(1712),
-       KU = FU(1548);
+     var fs = xs(66),
+       Bs = xs(1418),
+       Gs = xs(2268),
+       Ys = xs(117),
+       Xs = xs(16),
+       rs = xs(1807),
+       Es = xs(4228),
+       qs = xs(5609),
+       Ns = xs(36527),
+       Ks = xs(1774),
+       ws = xs(1676),
+       Ls = xs(1518);
```

#### 190. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1964` → after: `L1966-L1967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1966) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1966-L1967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1966-L1967) · [Before (L1964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1964)

```diff
-         message: FU
+         message: xs,
+         discordInvite: Vs
```

#### 191. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1968` → after: `L1971`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1971) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1971)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1971) · [Before (L1968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1968)

```diff
-       } = (0, aU.C)(), {
+       } = (0, Bs.I)(), {
```

#### 192. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1970` → after: `L1973`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1973) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1973) · [Before (L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1970)

```diff
-       } = (0, nU.m)(["isTouchScreen"]), eU = pU.featureFlags.canUseInviteLinks, bU = (0, AU.k)(eU && null === FU), [qU, CU] = (0, dU.h)(), vU = (0, tU.useRef)(null);
+       } = (0, Xs.o)(["isTouchScreen"]), Os = Ys.featureFlags.canUseInviteLinks, ps = (0, Ns.g)(Os && null === xs), [us, gs] = (0, Es.j)(), es = (0, fs.useRef)(null);
```

#### 193. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1973` → after: `L1976`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1976) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1976) · [Before (L1973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1973)

```diff
-         children: [(0, KU.jsx)(WU.c, {
+         children: [(0, Ls.jsx)(ws.e, {
```

#### 194. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1979` → after: `L1982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1982) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1982) · [Before (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1979)

```diff
-       const iU = eU ? bU : uU,
+       const Rs = Os ? ps : ds,
```

#### 195. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1990` → after: `L1993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1993) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1993) · [Before (L1990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1990)

```diff
-           value: null !== iU && void 0 !== iU ? iU : "",
+           value: null !== Rs && void 0 !== Rs ? Rs : "",
```

#### 196. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1995` → after: `L1998`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R1998) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L1998)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L1998) · [Before (L1995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1995)

```diff
-         }), (0, KU.jsxs)(oU.f, {
+         }), (0, Ls.jsxs)(Ks.e, {
```

#### 197. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L1999` → after: `L2002`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2002) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2002) · [Before (L1999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L1999)

```diff
-             null !== iU && (0, dU.e)(iU, {
+             null !== Rs && (0, Es.g)(Rs, {
```

#### 198. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2004` → after: `L2007`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2007) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2007)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2007) · [Before (L2004)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2004)

```diff
-                     value: "copied" !== UU || eU ? UU : "code"
+                     value: "copied" !== ss || Os ? ss : "code"
```

#### 199. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2008` → after: `L2011`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2011) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2011) · [Before (L2008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2008)

```diff
-                   null === (uU = vU.current) || void 0 === uU || uU.focus(), gU.i.showMessage({
+                   null === (ds = es.current) || void 0 === ds || ds.focus(), Gs.g.showMessage({
```

#### 200. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2015` → after: `L2018`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2018)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2018) · [Before (L2015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2015)

```diff
-           children: [(0, KU.jsx)(WU.c, {
+           children: [(0, Ls.jsx)(ws.e, {
```

#### 201. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2022` → after: `L2031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2031) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2031) · [Before (L2022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2022)

```diff
-   40075: (UU, uU, FU) => {
+   39934: (ss, ds, xs) => {
```

#### 202. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2025` → after: `L2034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2034) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2034) · [Before (L2025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2025)

```diff
-       e: () => WU,
+       f: () => Ks,
```

#### 203. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2028-L2035` → after: `L2037-L2044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2037) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2037-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2037-L2044) · [Before (L2028-L2035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2028-L2035)

```diff
-     var tU = FU(703),
-       aU = FU(1424),
-       gU = FU(2004),
-       pU = FU(4261),
-       nU = FU(4206),
-       NU = FU(1796),
-       dU = FU(40084),
-       AU = FU(1548);
+     var fs = xs(721),
+       Bs = xs(1418),
+       Gs = xs(1963),
+       Ys = xs(4186),
+       Xs = xs(4128),
+       rs = xs(1774),
+       Es = xs(39936),
+       qs = xs(1518);
```

#### 204. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2043-L2044` → after: `L2052-L2053`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2052) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2052-L2053)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2052-L2053) · [Before (L2043-L2044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2043-L2044)

```diff
-         cosmetics: null !== uU && void 0 !== uU ? uU : {},
-         nameColour: null !== (FU = null === uU || void 0 === uU ? void 0 : uU.nameColour) && void 0 !== FU ? FU : tU.b,
+         cosmetics: null !== ds && void 0 !== ds ? ds : {},
+         nameColour: null !== (xs = null === ds || void 0 === ds ? void 0 : ds.nameColour) && void 0 !== xs ? xs : fs.d,
```

#### 205. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2057` → after: `L2066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2066) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2066) · [Before (L2057)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2057)

```diff
-         Bo: oU,
+         zE: Ns,
```

#### 206. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2064` → after: `L2073`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2073)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2073) · [Before (L2064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2064)

```diff
-       } = (0, aU.C)();
+       } = (0, Bs.I)();
```

#### 207. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2067` → after: `L2076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2076) · [Before (L2067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2067)

```diff
-         children: [null !== tU && void 0 !== tU ? tU : (0, AU.jsx)(nU.b, {
+         children: [null !== fs && void 0 !== fs ? fs : (0, qs.jsx)(Xs.e, {
```

#### 208. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2079` → after: `L2088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2088) · [Before (L2079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2079)

```diff
-           gU.c.removeFriendFromState(UU)
+           Gs.b.removeFriendFromState(ss)
```

#### 209. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2086` → after: `L2095`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2095)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2095) · [Before (L2086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2086)

```diff
-       return oU ? (0, AU.jsx)(dU.d, {
+       return Ns ? (0, qs.jsx)(Es.e, {
```

#### 210. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2088` → after: `L2097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2097) · [Before (L2088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2088)

```diff
-         Bo: oU,
+         zE: Ns,
```

#### 211. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2090` → after: `L2099`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2099)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2099) · [Before (L2090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2090)

```diff
-       }) : (0, AU.jsx)(pU.g, {
+       }) : (0, qs.jsx)(Ys.e, {
```

#### 212. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2100` → after: `L2109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2109) · [Before (L2100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2100)

```diff
-         Bo: FU,
+         zE: xs,
```

#### 213. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2108` → after: `L2117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2117) · [Before (L2108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2108)

```diff
-       } = (0, aU.C)(), oU = "online" === uU.place ? NU.f : NU.j;
+       } = (0, Bs.I)(), Ns = "online" === ds.place ? rs.e : rs.g;
```

#### 214. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2114` → after: `L2123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2123) · [Before (L2114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2114)

```diff
-         Bo: FU,
+         zE: xs,
```

#### 215. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2120` → after: `L2129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2129) · [Before (L2120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2120)

```diff
-           ariaLabel: `${dU("worldSocial:invite")} ${uU.friend.name}`,
+           ariaLabel: `${Es("worldSocial:invite")} ${ds.friend.name}`,
```

#### 216. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2126` → after: `L2135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2135) · [Before (L2126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2126)

```diff
-   40052: (UU, uU, FU) => {
+   39901: (ss, ds, xs) => {
```

#### 217. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2129-L2130` → after: `L2138-L2139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2138-L2139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2138-L2139) · [Before (L2129-L2130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2129-L2130)

```diff
-       h: () => pU,
-       l: () => dU
+       e: () => Ys,
+       g: () => Es
```

#### 218. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2132-L2134` → after: `L2141-L2143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2141-L2143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2141-L2143) · [Before (L2132-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2132-L2134)

```diff
-     var tU = FU(55),
-       aU = FU(6102),
-       gU = FU(2305);
+     var fs = xs(66),
+       Bs = xs(5995),
+       Gs = xs(2268);
```

#### 219. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2140` → after: `L2149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2149) · [Before (L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2140)

```diff
-         response: aU.d.getSocialSettings(UU)
+         response: Bs.b.getSocialSettings(ss)
```

#### 220. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2155` → after: `L2164`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2164) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2164) · [Before (L2155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2155)

```diff
-         const FU = null !== (uU = nU.get(UU)) && void 0 !== uU ? uU : null;
+         const xs = null !== (ds = Xs.get(ss)) && void 0 !== ds ? ds : null;
```

#### 221. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2165` → after: `L2174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2174) · [Before (L2165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2165)

```diff
-             tU = await (null !== uU && void 0 !== uU ? uU : aU.d.getSocialSettings(UU));
+             fs = await (null !== ds && void 0 !== ds ? ds : Bs.b.getSocialSettings(ss));
```

#### 222. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2194` → after: `L2203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2203) · [Before (L2194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2194)

```diff
-           const NU = await aU.d.setSocialSettings(UU, uU);
+           const rs = await Bs.b.setSocialSettings(ss, ds);
```

#### 223. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2199` → after: `L2208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2208) · [Before (L2199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2199)

```diff
-           else if ("error" in NU) gU.i.showMessage({
+           else if ("error" in rs) Gs.g.showMessage({
```

#### 224. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2203` → after: `L2212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2212) · [Before (L2203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2203)

```diff
-             for (const UU of NU.notFound) gU.i.showMessage({
+             for (const ss of rs.notFound) Gs.g.showMessage({
```

#### 225. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2216` → after: `L2225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2225) · [Before (L2216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2216)

```diff
-   40096: (UU, uU, FU) => {
+   39944: (ss, ds, xs) => {
```

#### 226. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2218-L2219` → after: `L2227-L2228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2227-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2227-L2228) · [Before (L2218-L2219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2218-L2219)

```diff
-       d: () => pU,
-       e: () => gU
+       e: () => Ys,
+       g: () => Gs
```

#### 227. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2221` → after: `L2230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2230) · [Before (L2221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2221)

```diff
-     var tU = FU(177);
+     var fs = xs(724);
```

#### 228. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2226` → after: `L2235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2235) · [Before (L2226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2226)

```diff
-       const tU = null !== (FU = aU.get(UU)) && void 0 !== FU ? FU : new Map;
+       const fs = null !== (xs = Bs.get(ss)) && void 0 !== xs ? xs : new Map;
```

#### 229. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2238` → after: `L2247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2247) · [Before (L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2238)

```diff
-   40057: (UU, uU, FU) => {
+   39910: (ss, ds, xs) => {
```

#### 230. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2305-L2308` → after: `L2313-L2317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2313-L2317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2313-L2317) · [Before (L2305-L2308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2305-L2308)

```diff
-       i: () => tU,
-       k: () => dU,
-       n: () => pU,
-       r: () => NU
+       h: () => Bs,
+       l: () => fs,
+       p: () => Es,
+       r: () => Ys,
+       u: () => rs
```

#### 231. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2311` → after: `L2320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2320) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2320) · [Before (L2311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2311)

```diff
-   40311: (UU, uU, FU) => {
+   40175: (ss, ds, xs) => {
```

#### 232. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2313` → after: `L2322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2322) · [Before (L2313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2313)

```diff
-       c: () => gU
+       d: () => Gs
```

#### 233. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2315-L2316` → after: `L2324-L2325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2324-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2324-L2325) · [Before (L2315-L2316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2315-L2316)

```diff
-     var tU = FU(55),
-       aU = FU(3888);
+     var fs = xs(66),
+       Bs = xs(3847);
```

#### 234. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2319` → after: `L2328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2328) · [Before (L2319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2319)

```diff
-       const UU = (0, aU.i)("lobbyLeaderboardInfo");
+       const ss = (0, Bs.g)("lobbyLeaderboardInfo");
```

#### 235. `bundles/bloxd.io/chunks/js/284.js` (Changed code · before: `L2330` → after: `L2339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887R2339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-a802d6e20fc97587e269315f22b980cea3bad8b52c3418914eae804bf2c94887) · [After (L2339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/284.js#L2339) · [Before (L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/284.js#L2330)

```diff
-         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${aU.join(", ")}`), tU
+         return console.warn(`lobbyLeaderboardInfo left out its undefined columns: ${Bs.join(", ")}`), fs
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/285.js` (gn1nl.b9ab5dee → d74n7s.47e0d8cb)

- **File**: `bundles/bloxd.io/chunks/js/285.js` (109 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2)

#### 1. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L4)

```diff
-   40232: (UU, uU, FU) => {
+   40102: (ss, ds, xs) => {
```

#### 2. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L7)

```diff
-       e: () => vU
+       g: () => us
```

#### 3. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L9-L23` → after: `L9-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L9-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L9-L13) · [Before (L9-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L9-L23)

```diff
-     var tU = FU(3563),
-       aU = FU(1789),
-       gU = FU(55),
-       pU = FU(8141),
-       nU = FU(3438),
-       NU = FU(1565),
-       dU = FU(2400),
-       AU = FU(2363),
-       oU = FU(1796),
-       WU = FU(1424),
-       KU = FU(40237),
-       xU = FU(1331),
-       LU = FU.n(xU),
-       eU = FU(1640),
-       bU = FU(1712),
+     var fs = xs(3545),
+       Bs = xs(1765),
+       Gs = xs(66),
+       Ys = xs(8215),
+       Xs = xs(3413),
```

#### 4. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L25` → after: `L15-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L15-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L15-L25) · [Before (L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L25)

```diff
-       CU = FU(1548);
+       Es = xs(2367),
+       qs = xs(2307),
+       Ns = xs(1774),
+       Ks = xs(1418),
+       ws = xs(40106),
+       Ls = xs(1311),
+       Vs = xs.n(Ls),
+       Fs = xs(1607),
+       is = xs(1676),
+       Os = xs(1501),
+       ps = xs(1518);
```

#### 5. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L31` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L31) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L31)

```diff
-       } = (0, WU.C)(), [uU, FU] = (0, gU.useState)(!1), [xU, iU] = (0, gU.useState)(null), [GU, PU] = (0, gU.useState)(1), [hU, EU] = (0, gU.useState)(!1), [yU, cU] = (0, gU.useState)(!1), zU = (0, gU.useRef)(0), JU = (0, gU.useRef)(!1), SU = (0, gU.useRef)(!1), ZU = (0, gU.useRe … [truncated]
+       } = (0, Ks.I)(), [ds, xs] = (0, Gs.useState)(!1), [Ls, gs] = (0, Gs.useState)(null), [Rs, Ss] = (0, Gs.useState)(1), [bs, Ws] = (0, Gs.useState)(!1), [cs, Hs] = (0, Gs.useState)(!1), vs = (0, Gs.useRef)(0), Us = (0, Gs.useRef)(!1), Ts = (0, Gs.useRef)(!1), ys = (0, Gs.useRe … [truncated]
```

#### 6. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L34-L35` → after: `L34-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L34-L35) · [Before (L34-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L34-L35)

```diff
-         const UU = null !== xU && void 0 !== xU ? xU : "Rested Speed";
-         dU.gameBridge.send("wakeUp", yU ? UU : null), jU.current = null, FU(!1), iU(null), PU(1), EU(!1), cU(!1)
+         const ss = null !== Ls && void 0 !== Ls ? Ls : "Rested Speed";
+         Es.gameBridge.send("wakeUp", cs ? ss : null), Zs.current = null, xs(!1), gs(null), Ss(1), Ws(!1), Hs(!1)
```

#### 7. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L41-L42` → after: `L41-L42`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L41-L42) · [Before (L41-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L41-L42)

```diff
-       return (0, aU.d)("PlayerPhysicsTypeUpdate", (UU => {
-         UU !== jU.current && (jU.current = UU, UU === pU.o.SLEEPING ? (SU.current || (zU.current = dU.gameBridge.lookup("cameraZoom", null), SU.current = !0), JU.current = !0, dU.gameBridge.send("setCameraZoom", 3), FU(!0), PU(function() {
+       return (0, Bs.e)("PlayerPhysicsTypeUpdate", (ss => {
+         ss !== Zs.current && (Zs.current = ss, ss === Ys.p.SLEEPING ? (Ts.current || (vs.current = Es.gameBridge.lookup("cameraZoom", null), Ts.current = !0), Us.current = !0, Es.gameBridge.send("setCameraZoom", 3), xs(!0), Ss(function() {
```

#### 8. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L44-L46` → after: `L44-L46`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R44) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L44-L46) · [Before (L44-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L44-L46)

```diff
-             if (KU.d.leafBeds.includes(UU)) return console.log(`Found leaf bed: ${UU}`), 1;
-             if (KU.d.woolBeds.includes(UU)) return console.log(`Found woold bed: ${UU}`), 2;
-             if (KU.d.strongBeds.includes(UU)) return console.log(`Found strong bed ${UU}`), 3
+             if (ws.b.leafBeds.includes(ss)) return console.log(`Found leaf bed: ${ss}`), 1;
+             if (ws.b.woolBeds.includes(ss)) return console.log(`Found woold bed: ${ss}`), 2;
+             if (ws.b.strongBeds.includes(ss)) return console.log(`Found strong bed ${ss}`), 3
```

#### 9. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L51` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L51) · [Before (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L51)

```diff
-         (0, NU.w)(vU)
+         (0, rs.q)(us)
```

#### 10. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L53-L54` → after: `L53-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L53-L54) · [Before (L53-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L53-L54)

```diff
-         uU ? (0, NU.y)(vU) : ((0, NU.w)(vU), JU.current && (dU.gameBridge.send("setCameraZoom", zU.current), JU.current = !1))
-       }), [uU]), (0, qU.v)("overlay", ZU, rU, uU), (0, CU.jsx)(tU.c, {
+         ds ? (0, rs.r)(us) : ((0, rs.q)(us), Us.current && (Es.gameBridge.send("setCameraZoom", vs.current), Us.current = !1))
+       }), [ds]), (0, Os.s)("overlay", ys, As, ds), (0, ps.jsx)(fs.d, {
```

#### 11. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L70` → after: `L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L70) · [Before (L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L70)

```diff
-               children: nU.f.map((uU => (0, CU.jsxs)(sU, {
+               children: Xs.j.map((ds => (0, ps.jsxs)(es, {
```

#### 12. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L72` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L72) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L72)

```diff
-                 Uo: xU,
+                 bX: Ls,
```

#### 13. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L76` → after: `L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R76) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L76) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L76)

```diff
-                   children: [(0, CU.jsx)(AU.c, {
+                   children: [(0, ps.jsx)(qs.e, {
```

#### 14. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L80` → after: `L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L80) · [Before (L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L80)

```diff
-                   }), nU.e[uU].shortName]
+                   }), Xs.g[ds].shortName]
```

#### 15. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L83-L84` → after: `L83-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L83-L84) · [Before (L83-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L83-L84)

```diff
-                   children: UU(nU.e[uU].description, {
-                     time: nU.e[uU].effectLevelDurations[GU] / 6e4
+                   children: ss(Xs.g[ds].description, {
+                     time: Xs.g[ds].effectLevelDurations[Rs] / 6e4
```

#### 16. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L92` → after: `L92`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L92) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L92)

```diff
-               }), (0, CU.jsxs)(oU.f, {
+               }), (0, ps.jsxs)(Ns.e, {
```

#### 17. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L95` → after: `L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L95) · [Before (L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L95)

```diff
-                   yU ? QU() : (EU(!0), (0, eU.bb)((() => {
+                   cs ? Cs() : (Ws(!0), (0, Fs.gb)((() => {
```

#### 18. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L101` → after: `L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R101) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L101) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L101)

```diff
-                   children: [(0, CU.jsx)(bU.c, {
+                   children: [(0, ps.jsx)(is.e, {
```

#### 19. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L111` → after: `L111`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L111) · [Before (L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L111)

```diff
-                   children: (0, CU.jsx)(AU.c, {
+                   children: (0, ps.jsx)(qs.e, {
```

#### 20. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L120` → after: `L120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L120) · [Before (L120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L120)

```diff
-                   children: (0, CU.jsx)(AU.c, {
+                   children: (0, ps.jsx)(qs.e, {
```

#### 21. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L129` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L129) · [Before (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L129)

```diff
-                   children: (0, CU.jsx)(AU.c, {
+                   children: (0, ps.jsx)(qs.e, {
```

#### 22. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L145` → after: `L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L145) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L145)

```diff
-         Uo: tU,
+         bX: fs,
```

#### 23. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L148` → after: `L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L148) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L148)

```diff
-       return FU === tU ? (0, CU.jsx)(oU.r, {
+       return xs === fs ? (0, ps.jsx)(Ns.l, {
```

#### 24. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L153` → after: `L153`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L153) · [Before (L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L153)

```diff
-       }) : (0, CU.jsx)(oU.j, {
+       }) : (0, ps.jsx)(Ns.g, {
```

#### 25. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L161` → after: `L161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L161) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L161)

```diff
-   44361: (UU, uU, FU) => {
+   44327: (ss, ds, xs) => {
```

#### 26. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L163` → after: `L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L163) · [Before (L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L163)

```diff
-       d: () => VU
+       b: () => sj
```

#### 27. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L165-L187` → after: `L165-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L165-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L165-L187) · [Before (L165-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L165-L187)

```diff
-     var tU = FU(22),
-       aU = FU(25),
-       gU = FU(5677),
-       pU = FU(371),
-       nU = FU(1999),
-       NU = FU(10132),
-       dU = FU(5718),
-       AU = FU(10698),
-       oU = FU(10167),
-       WU = FU(10145),
-       KU = FU(10172),
-       xU = FU(1727),
-       LU = FU(2078),
-       eU = FU(10181),
-       bU = FU(10656),
-       qU = FU(10806),
- ... (7 more removed lines; see GitHub link above)
+     var fs = xs(16),
+       Bs = xs(19),
+       Gs = xs(5516),
+       Ys = xs(447),
+       Xs = xs(1956),
+       rs = xs(10209),
+       Es = xs(5544),
+       qs = xs(10766),
+       Ns = xs(10243),
+       Ks = xs(10216),
+       ws = xs(10250),
+       Ls = xs(1704),
+       Vs = xs(2034),
+       Fs = xs(10254),
+       is = xs(10716),
+       Os = xs(10865),
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L227` → after: `L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L227) · [Before (L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L227)

```diff
-         const FU = new hU.d,
+         const xs = new bs.c,
```

#### 29. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L270-L275` → after: `L270-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L270-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L270-L275) · [Before (L270-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L270-L275)

```diff
-             const KU = (0, GU.k)(UU.contextActionInputs()),
-               xU = null !== (WU = KU[0]) && void 0 !== WU ? WU : cU;
-             (0, PU.d)((0, GU.h)(xU) ? xU : null);
-             const LU = (0, GU.d)(KU);
-             (0, PU.g)(LU);
-             const eU = (0, NU.k)("actionButton");
+             const ws = (0, Rs.o)(ss.contextActionInputs()),
+               Ls = null !== (Ks = ws[0]) && void 0 !== Ks ? Ks : Hs;
+             (0, Ss.b)((0, Rs.i)(Ls) ? Ls : null);
+             const Vs = (0, Rs.e)(ws);
+             (0, Ss.e)(Vs);
+             const Fs = (0, rs.h)("actionButton");
```

#### 30. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L278` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L278) · [Before (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L278)

```diff
-               "tap" === UU ? gU(pU, xU, [eU], dU) : "hold" === UU && (oU.b.consumeButton(eU), aU.h.ao(vU.l, KU))
+               "tap" === ss ? Gs(Ys, Ls, [Fs], Es) : "hold" === ss && (Ns.d.consumeButton(Fs), Bs.k.EE(us.m, ws))
```

#### 31. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L280` → after: `L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L280) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L280)

```diff
-             uU && dU - uU.atMs >= 40 && !uU.heldBy.some((UU => (0, sU.O)(nU.frame.values, UU))) && tU()
+             ds && Es - ds.atMs >= 40 && !ds.heldBy.some((ss => (0, es.J)(Xs.frame.values, ss))) && fs()
```

#### 32. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L283` → after: `L283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L283) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L283)

```diff
-             gU(UU, uU, [(0, NU.k)("menuConfirm"), (0, NU.k)("actionButton")], performance.now())
+             Gs(ss, ds, [(0, rs.h)("menuConfirm"), (0, rs.h)("actionButton")], performance.now())
```

#### 33. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L286` → after: `L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L286) · [Before (L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L286)

```diff
-             FU.release(), tU(), (0, PU.d)(null), (0, PU.g)(!1)
+             xs.release(), fs(), (0, Ss.b)(null), (0, Ss.e)(!1)
```

#### 34. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L290-L302` → after: `L290-L302`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R290) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L290-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L290-L302) · [Before (L290-L302)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L290-L302)

```diff
-     var JU = FU(10113);
-     var SU = FU(44354),
-       ZU = FU(10754),
-       jU = FU(3919),
-       QU = FU(10161),
-       rU = FU(10837);
-     var IU = FU(44350),
-       kU = FU(10843),
-       BU = FU(44369),
-       MU = FU(10828),
-       XU = FU(10763),
-       RU = FU(10766),
-       fU = FU(10773);
+     var Us = xs(10192);
+     var Ts = xs(44323),
+       ys = xs(10805),
+       Zs = xs(3872),
+       Cs = xs(10237),
+       As = xs(10897);
+     var zs = xs(44319),
+       as = xs(10906),
+       ls = xs(44334),
+       os = xs(10880),
+       ms = xs(10807),
+       Is = xs(10815),
+       Qs = xs(10823);
```

#### 35. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L305` → after: `L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L305) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L305)

```diff
-         this.bodies = UU, this.gesture = new hU.d, this.zoomBodies = null
+         this.bodies = ss, this.gesture = new bs.c, this.zoomBodies = null
```

#### 36. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L321-L324` → after: `L321-L324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L321-L324) · [Before (L321-L324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L321-L324)

```diff
-     var OU = FU(10663),
-       TU = FU(10712);
-     const HU = () => OU.e[(0, WU.i)().tapHoldTime].wheelMs,
-       mU = () => ((0, AU.e)(), (0, TU.c)("controllerMenuKey")),
+     var Ps = xs(10722),
+       ns = xs(10790);
+     const Ms = () => Ps.c[(0, Ks.l)().tapHoldTime].wheelMs,
+       ts = () => ((0, qs.d)(), (0, ns.e)("controllerMenuKey")),
```

#### 37. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L354-L355` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L354-L355) · [Before (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L354-L355)

```diff
-         const AU = new BU.d,
-           iU = aU.h.subscribe("appManagerUpdated|activeInputDevice", (uU => {
+         const qs = new ls.e,
+           gs = Bs.k.subscribe("appManagerUpdated|activeInputDevice", (ds => {
```

#### 38. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L361` → after: `L361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L361) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L361)

```diff
-           GU = null, (0, XU.h)(null)
+           Rs = null, (0, ms.g)(null)
```

#### 39. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L366-L367` → after: `L366-L367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L366-L367) · [Before (L366-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L366-L367)

```diff
-           DU = new hU.d,
-           Uu = new hU.d,
+           jj = new bs.c,
+           dj = new bs.c,
```

#### 40. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L369` → after: `L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L369) · [Before (L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L369)

```diff
-           Fu = aU.h.subscribe(vU.n, (uU => {
+           fj = Bs.k.subscribe(us.q, (ds => {
```

#### 41. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L382-L384` → after: `L382-L384`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L382-L384) · [Before (L382-L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L382-L384)

```diff
-         const du = (0, bU.b)(sU.gb),
-           Au = (0, bU.b)(sU.gb),
-           ou = new hU.d;
+         const Ej = (0, is.d)(es._),
+           qj = (0, is.d)(es._),
+           Nj = new bs.c;
```

#### 42. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L388` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L388) · [Before (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L388)

```diff
-             du.reset(), Au.reset(), ou.release(), Ku.release(), (0, fU.e)(!1), VU.release(), tu.cancel(), (0, RU.g)(!1), au.cancel(), uu.release(), DU.release(), Uu.release(), yU()
+             Ej.reset(), qj.reset(), Nj.release(), wj.release(), (0, Qs.h)(!1), sj.release(), Jj.cancel(), (0, Is.h)(!1), Bj.cancel(), xj.release(), jj.release(), dj.release(), cs()
```

#### 43. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L406` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L406) · [Before (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L406)

```diff
-             if (!(0, xU.l)()) return void(eu || (eu = !0, gu = !1, UU.stopMoving()));
+             if (!(0, Ls.i)()) return void(Fj || (Fj = !0, Gj = !1, ss.stopMoving()));
```

#### 44. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L408-L411` → after: `L408-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L408-L411) · [Before (L408-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L408-L411)

```diff
-             const dU = (0, WU.i)(),
-               oU = (0, IU.c)(gU, dU.moveDeadzone),
-               KU = (0, NU.k)("sprint");
-             FU = (0, IU.q)(FU, {
+             const Es = (0, Ks.l)(),
+               Ns = (0, zs.e)(Gs, Es.moveDeadzone),
+               ws = (0, rs.h)("sprint");
+             xs = (0, zs.p)(xs, {
```

#### 45. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L416-L417` → after: `L416-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R416) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L416-L417) · [Before (L416-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L416-L417)

```diff
-             }), uU.running = FU.running, uU.sprintHeld = tU.isHeld(KU), uU.x = oU.x, uU.y = oU.y, uU.magnitude = oU.speed, uU.headingOffset = oU.headingOffset, oU.magnitude > 0 && (!gu || pU - pu >= 1e3) && (pu = pU, aU.h.ao("stickMoved")), gu = oU.magnitude > 0;
-             const LU = (0, NU.k)("jump");
+             }), ds.running = xs.running, ds.sprintHeld = fs.isHeld(ws), ds.x = Ns.x, ds.y = Ns.y, ds.magnitude = Ns.speed, ds.headingOffset = Ns.headingOffset, Ns.magnitude > 0 && (!Gj || Ys - Yj >= 1e3) && (Yj = Ys, Bs.k.EE("stickMoved")), Gj = Ns.magnitude > 0;
+             const Vs = (0, rs.h)("jump");
```

#### 46. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L419` → after: `L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L419) · [Before (L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L419)

```diff
-             const eU = (0, NU.k)("sneak"),
+             const Fs = (0, rs.h)("sneak"),
```

#### 47. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L423` → after: `L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L423) · [Before (L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L423)

```diff
-                 sneakTogglePressed: Ku.update(tU, (0, NU.k)("sneakToggle"), pU, HU(), UU.zoomAllowed())
+                 sneakTogglePressed: wj.update(fs, (0, rs.h)("sneakToggle"), Ys, Ms(), ss.zoomAllowed())
```

#### 48. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L431-L432` → after: `L431-L432`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L431-L432) · [Before (L431-L432)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L431-L432)

```diff
-             const FU = (0, NU.k)("chat");
-             if ("off" === (0, WU.i)().quickChat) return void(UU.wasPressed(FU) && (oU.b.consumeButton(FU), aU.h.ao(ZU.d)));
+             const xs = (0, rs.h)("chat");
+             if ("off" === (0, Ks.l)().quickChat) return void(ss.wasPressed(xs) && (Ns.d.consumeButton(xs), Bs.k.EE(ys.e)));
```

#### 49. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L434` → after: `L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R434) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L434) · [Before (L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L434)

```diff
-             "tap" === tU || "hold" === tU && null === (0, LU.d)() ? aU.h.ao(ZU.d) : "hold" === tU && (oU.b.consumeButton(FU), aU.h.ao(CU.p))
+             "tap" === fs || "hold" === fs && null === (0, Vs.e)() ? Bs.k.EE(ys.e) : "hold" === fs && (Ns.d.consumeButton(xs), Bs.k.EE(ps.l))
```

#### 50. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L438-L440` → after: `L438-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L438-L440) · [Before (L438-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L438-L440)

```diff
-               const FU = (0, qU.c)(),
-                 tU = (0, NU.k)("emoteWheel");
-               if ("wheel" === (0, WU.i)().emoteButton) return UU.wasPressed(tU) && (oU.b.consumeButton(tU), aU.h.ao("requestEmoteWheelPadOpen", !0)), (0, qU.c)() !== FU;
+               const xs = (0, Os.b)(),
+                 fs = (0, rs.h)("emoteWheel");
+               if ("wheel" === (0, Ks.l)().emoteButton) return ss.wasPressed(fs) && (Ns.d.consumeButton(fs), Bs.k.EE("requestEmoteWheelPadOpen", !0)), (0, Os.b)() !== xs;
```

#### 51. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L442-L445` → after: `L442-L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L442-L445) · [Before (L442-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L442-L445)

```diff
-               return "tap" === gU ? aU.h.ao("requestEmoteRepeatLast") : "hold" === gU && (oU.b.consumeButton(tU), aU.h.ao("requestEmoteWheelPadOpen", !1)), (0, qU.c)() !== FU
-             })(uU, FU) || qu(uU, FU), uU.wasPressed((0, NU.k)("inventory")) && (oU.b.consumeButton((0, NU.k)("inventory")), (0, nU.K)(mU(), "inventory", UU.hasFullInventory())), uU.wasPressed((0, NU.k)("pause")) && (oU.b.consumeButton((0, NU.k)("pause")), (0, dU.e)() === pU.q.SOC … [truncated]
-               if ("shop" === (0, QU.e)()) return aU.h.ao(rU.i), void(0, nU.J)(UU, pU.q.SHOP, !0);
-               (0, nU.L)(UU, uU, (0, jU.t)())
+               return "tap" === Gs ? Bs.k.EE("requestEmoteRepeatLast") : "hold" === Gs && (Ns.d.consumeButton(fs), Bs.k.EE("requestEmoteWheelPadOpen", !1)), (0, Os.b)() !== xs
+             })(ds, xs) || Oj(ds, xs), ds.wasPressed((0, rs.h)("inventory")) && (Ns.d.consumeButton((0, rs.h)("inventory")), (0, Xs.U)(ts(), "inventory", ss.hasFullInventory())), ds.wasPressed((0, rs.h)("pause")) && (Ns.d.consumeButton((0, rs.h)("pause")), (0, Es.b)() === Ys.u.SOC … [truncated]
+               if ("shop" === (0, Cs.d)()) return Bs.k.EE(As.k), void(0, Xs.T)(ss, Ys.u.SHOP, !0);
+               (0, Xs.W)(ss, ds, (0, Zs.t)())
```

#### 52. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L451` → after: `L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R451) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L451) · [Before (L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L451)

```diff
-               const tU = (0, NU.k)("attack"),
+               const fs = (0, rs.h)("attack"),
```

#### 53. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L453-L456` → after: `L453-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L453-L456) · [Before (L453-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L453-L456)

```diff
-               aU && !tu.isLatched() && (cU = UU.targetsBlock()), tu.update(aU, uU.isHeld(tU), FU, "toggle" === (0, WU.i)().attackMode), tu.isLatched() && cU ? TU.update(UU.targetsBlock(), FU) && tu.unlatch() : TU.reset(), (0, RU.g)(tu.isLatched())
-             })(uU, FU), au.update(uU.wasPressed((0, NU.k)("use")), uU.isHeld((0, NU.k)("use")), FU, !1), du.update(uU.isHeld((0, NU.k)("hotbarPrevious")), FU) && UU.scrollHotbar(-1), Au.update(uU.isHeld((0, NU.k)("hotbarNext")), FU) && UU.scrollHotbar(1), ((uU, FU, tU) => {
-               const aU = (0, NU.k)("perspective"),
-                 gU = (0, NU.k)("pickBlock"),
+               Bs && !Jj.isLatched() && (Hs = ss.targetsBlock()), Jj.update(Bs, ds.isHeld(fs), xs, "toggle" === (0, Ks.l)().attackMode), Jj.isLatched() && Hs ? ns.update(ss.targetsBlock(), xs) && Jj.unlatch() : ns.reset(), (0, Is.h)(Jj.isLatched())
+             })(ds, xs), Bj.update(ds.wasPressed((0, rs.h)("use")), ds.isHeld((0, rs.h)("use")), xs, !1), Ej.update(ds.isHeld((0, rs.h)("hotbarPrevious")), xs) && ss.scrollHotbar(-1), qj.update(ds.isHeld((0, rs.h)("hotbarNext")), xs) && ss.scrollHotbar(1), ((ds, xs, fs) => {
+               const Bs = (0, rs.h)("perspective"),
+                 Gs = (0, rs.h)("pickBlock"),
```

#### 54. `bundles/bloxd.io/chunks/js/285.js` (Changed code · before: `L458` → after: `L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/fa4752104108881439835fbc4360adf4b96b8341...build/bloxd.io/d74n7s.47e0d8cb#diff-00643f429063cf1a93e9056dc7466fd8219d361ab3c13bb0760352f3bdff2ac2) · [After (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/d74n7s.47e0d8cb/bundles/bloxd.io/chunks/js/285.js#L458) · [Before (L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/fa4752104108881439835fbc4360adf4b96b8341/bundles/bloxd.io/chunks/js/285.js#L458)

```diff
-               (0, fU.e)(pU && !Wu && UU.targetsBlock());
+               (0, Qs.h)(Ys && !Kj && ss.targetsBlock());
```
