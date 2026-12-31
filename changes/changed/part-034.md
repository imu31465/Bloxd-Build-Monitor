# Changed — Bundle Modifications Report (Part 034 / 104)

- **Updated at**: `2027-01-01T00:49 JST`
- **Part**: `34 / 104` (**308** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 033](part-033.md) · [Part 035 →](part-035.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/281.js` (f61kqq.249dffbe → emduab.0f45d2ca · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/281.js` (58 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0)

#### 52. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1156-L1157` → after: `L668-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L668-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L668-L669) · [Before (L1156-L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/281.js#L1156-L1157)

```diff
-     function bm(mm, xm) {
-       return null === Km || (0, nm.C)(mm) !== Xm.r.CUSTOMISATION || Km.account !== xm ? null : Km
+     function AU(UU) {
+       return "outcome" in UU && "failed" === UU.outcome
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1161-L1182` → after: `L673-L675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R673) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L673-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L673-L675) · [Before (L1161-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/281.js#L1161-L1182)

```diff
-       const xm = bm(Om.e.get("menuStack"), mm.whamm);
-       if (null === xm) return null;
-       const Qm = function(mm, xm, Qm, am, Xm) {
-         const Om = {},
-           nm = {};
-         let gm = !1,
-           Ym = !1;
-         for (const Km of Object.keys(mm)) {
-           const cm = mm[Km];
-           if (void 0 === cm || Qm[Km] !== am[Km]) continue;
-           const ym = Xm(Km, cm);
-           xm[Km] !== cm || ym ? (Om[Km] = cm, nm[Km] = ym, gm ||= ym) : Ym = !0
-         }
-         if (!gm) return {};
-         if (!Ym) return Om;
-         const cm = {};
- ... (6 more removed lines; see GitHub link above)
+       return console.error("Error when trying to get with new name from DB", UU), {
+         outcome: "refused",
+         message: UU
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1185-L1191` → after: `L678-L683`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L678-L683)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L678-L683) · [Before (L1185-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/281.js#L1185-L1191)

```diff
- 
-     function Dm(mm) {
-       (0, am.useEffect)((() => {
-         ym()
-       }), []);
-       const [xm] = (0, am.useState)((() => Vm(mm)));
-       return xm
+     async function MU(UU) {
+       const pU = await vU(UU, "/index/name/random", {});
+       return AU(pU) ? pU : "err" in pU ? nU(pU.err) : (UU.setPlayerName(pU.name), {
+         outcome: "changed",
+         name: pU.name
+       })
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1193-L1198` → after: `L685-L687`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L685-L687)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L685-L687) · [Before (L1193-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/281.js#L1193-L1198)

```diff
- 
-     function um(mm, xm, Qm) {
-       const gm = (0, am.useRef)({
-         userContext: mm,
-         state: xm,
-         scrollTop: Qm
+     async function KU(UU, pU) {
+       const aU = await vU(UU, "/index/name/update", {
+         name: pU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1200-L1220` → after: `L689-L694`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R689) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L689-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L689-L694) · [Before (L1200-L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/281.js#L1200-L1220)

```diff
-       gm.current = {
-         userContext: mm,
-         state: xm,
-         scrollTop: Qm
-       }, (0, am.useEffect)((() => () => {
-         const mm = gm.current;
-         ! function(mm, xm) {
-           const Qm = (0, nm.o)(mm, Xm.r.CUSTOMISATION) && (0, nm.C)(mm) !== Xm.r.CUSTOMISATION;
-           Km = Qm ? xm : null
-         }(Om.e.get("menuStack"), function(mm, xm, Qm, am) {
-           return {
-             ...xm,
-             account: mm.whamm,
-             scrollTop: Qm,
-             worn: {
-               ...mm.getPlayerCosmetics()
- ... (5 more removed lines; see GitHub link above)
+       return AU(aU) ? aU : "err" in aU ? nU(aU.err) : aU.nameExists ? {
+         outcome: "taken"
+       } : (UU.setPlayerName(pU), {
+         outcome: "changed",
+         name: pU
+       })
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1240-L1282` → after: `L698-L710`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L698-L710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L698-L710) · [Before (L1240-L1282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/281.js#L1240-L1282)

```diff
-       return 0 !== xm.seq && mm.includes(xm.tab) ? xm.tab : mm[0]
-     }
- 
-     function cm(mm, xm, Qm) {
-       let cm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
-       const Km = (0, am.useRef)(null),
-         ym = (0, am.useRef)(null !== cm && void 0 !== cm ? cm : 0),
-         em = (0, am.useRef)(cm),
-         Fm = (0, am.useRef)(new Map),
-         bm = (0, am.useRef)(null),
-         Vm = (0, am.useRef)(null),
-         [Dm, um] = (0, am.useState)(new Set);
- 
-       function Pm() {
-         null !== Vm.current && (cancelAnimationFrame(Vm.current), Vm.current = null)
-       }
- ... (27 more removed lines; see GitHub link above)
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
+       const EU = 1 === pU ? 1 : 10 ** (pU - 1),
+         XU = String(EU + Math.floor(aU() * (10 ** pU - EU)));
+       return `${UU.slice(0,cU.g-pU)}${XU}`
+     }
+     const bU = [1, 2, 3, 4];
+     async function CU(UU, pU) {
+       const aU = await KU(UU, pU);
+       if ("taken" !== aU.outcome) return aU;
+       for (const EU of bU) {
+         const aU = VU(pU, EU),
+           cU = await KU(UU, aU);
+         if ("taken" !== cU.outcome) return cU
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/281.js` (Changed code · before: `L1284-L1327` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0R712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-cc53c2bb2cfe62bcd36603f2f56b720a58036f972166bbfdd8c00ae89f7ca0d0) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/281.js#L712-L713) · [Before (L1284-L1327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/281.js#L1284-L1327)

```diff
-       return (0, am.useEffect)((() => {
-         if (gm) return;
-         const mm = new Map;
-         for (const [Qm, am] of Fm.current) mm.set(am, Qm);
-         const xm = new IntersectionObserver((xm => {
-           const Qm = xm.filter((mm => mm.isIntersecting));
-           Qm.length > 0 && um((xm => {
-             const am = new Set(xm);
-             for (const Xm of Qm) am.add(mm.get(Xm.target));
-             return am
-           }))
-         }), {
-           root: Km.current,
-           rootMargin: "100% 0px"
-         });
-         for (const Qm of mm.keys()) xm.observe(Qm);
- ... (28 more removed lines; see GitHub link above)
+       return {
+         outcome: "taken"
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/282.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/282.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70)

#### 1. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L4-L8)

```diff
-   39926: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Jm,
-       g: () => Am,
-       j: () => tm
+   55616: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       CharacterCustomisationUI: () => lp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L10` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L8-L12) · [Before (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L10)

```diff
-     var am = Qm(1349),
+     var EU = aU(76),
+       cU = aU(4831),
+       XU = aU(1482),
+       dU = aU(1484),
+       HU = aU(1423),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L12-L25` → after: `L14-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L14-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L14-L35) · [Before (L12-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L12-L25)

```diff
-       Om = Qm(2062),
-       nm = Qm(414),
-       gm = Qm(4953),
-       Ym = Qm(1469),
-       cm = Qm(2798),
-       Km = Qm(1934),
-       ym = Qm(2895),
-       em = Qm(4068),
-       Fm = Qm(4131),
-       bm = Qm(5557),
-       Vm = Qm(4841),
-       Dm = Qm(5799),
-       um = Qm(6176),
-       Pm = Qm(1375);
+       hU = aU(789),
+       DU = aU(428),
+       vU = aU(419),
+       AU = aU(467),
+       nU = aU(1609),
+       MU = aU(3791),
+       KU = aU(2125),
+       VU = aU(5509),
+       bU = aU(7992),
+       CU = aU(5883),
+       rU = aU(2820),
+       TU = aU(2018),
+       fU = aU(4987),
+       WU = aU(28),
+       qU = aU(55623),
+       lU = aU(2116),
+ ... (6 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L28-L30` → after: `L38-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L38-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L38-L133) · [Before (L28-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L28-L30)

```diff
-       (0, cm.usePurchasesAllowed)(), (0, Dm.h)();
-       const Qm = xm && (0, Om.d)(nm.g.id, Date.now());
-       return (0, Vm.m)() && (!mm || Qm)
+       for (const aU of hU.o) {
+         if (!(0, KU.f)(aU)) continue;
+         UU(aU, "skin" === aU ? "skin_preview" : `${aU}_none`, !1)
+       }
+       pU()
+     }
+     aU(6117);
+     var xU = aU(2865),
+       zU = aU(5924),
+       BU = aU(3787),
+       uU = aU(3436),
+       YU = aU(2056),
+       NU = aU(2265);
+     class LU {
+       constructor() {
+         this.slots = new Map, this.before = new Map, this.accountId = null
+ ... (80 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L35-L37` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L141-L142) · [Before (L35-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L35-L37)

```diff
-         waitingCount: xm,
-         hasHyperRank: Qm,
-         accruing: am
+         wornOutfit: pU,
+         onApply: aU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L41-L94` → after: `L146-L228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R146) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L146-L228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L146-L228) · [Before (L41-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L41-L94)

```diff
-       } = (0, Ym.A)(), em = tm(Qm, am), Vm = am && (0, Om.d)(nm.g.id, Date.now()), Dm = (0, um.f)(em && Vm);
-       if (!em) return null;
-       const Jm = () => {
-           (0, bm.e)({
-             productId: gm.i.id,
-             start: "ask",
-             source: "seasonPassGift"
-           })
-         },
-         Zm = Xm()("SeasonPassHyperUpsell", {
-           SeasonPassHyperUpsellWithTierGift: Dm
-         });
-       return Qm ? (0, Pm.jsxs)("div", {
-         className: Zm,
-         children: [(0, Pm.jsxs)(Km.v, {
-           className: "SeasonPassHyperUpsellButton",
- ... (38 more removed lines; see GitHub link above)
+       } = (0, nU.J)(), {
+         accountId: dU,
+         data: HU
+       } = (0, uU.f)(SU, !1), {
+         userContext: hU
+       } = (0, XU.d)();
+ 
+       function DU(UU) {
+         var aU;
+         (0, bU.d)(null !== (aU = SU.getState().data) && void 0 !== aU ? aU : [], pU, UU) ? NU.k.showMessage({
+           translationKey: "homePage:outfitAlreadySaved"
+         }): SU.save(UU, pU)
+       }
+       async function vU(UU, pU) {
+         const aU = await iU.NotificationProvider.showPromptPopup({
+             title: "homePage:deleteOutfitConfirm",
+ ... (67 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L96-L103` → after: `L230-L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L230-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L230-L231) · [Before (L96-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L96-L103)

```diff
-             }) : (0, Pm.jsxs)("span", {
-               className: "SeasonPassHyperUpsellGiftText",
-               children: [" ", cm("general:gift")]
-             })]
-           }), Dm && (0, Pm.jsx)(um.d, {
-             className: "SeasonPassHyperUpsellTierGift",
-             source: "seasonPassTierGift"
-           })]
+             }, EU)
+           }))
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L108-L113` → after: `L239-L251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L239-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L239-L251) · [Before (L108-L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L108-L113)

```diff
-     function Am(mm) {
-       (0, Om.d)(nm.g.id, Date.now()) ? (0, bm.e)({
-         productId: gm.i.id,
-         start: "me",
-         source: mm
-       }) : (0, em.t)({
+     function yU(UU, pU, aU) {
+       if ("cape" === UU) {
+         const {
+           needsSuperRankPerks: UU,
+           rank: EU
+         } = DU.d[pU];
+         return [...UU && !(0, vU.d)(aU) ? [vU.t.rank] : [], ...void 0 === EU || aU.includes(EU) ? [] : [EU]]
+       }
+       return "nameColour" !== UU || (0, QU.id)(aU, pU) ? [] : [vU.t.rank]
+     }
+ 
+     function kU() {
+       (0, JU.v)({
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L115` → after: `L253`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L253) · [Before (L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L115)

```diff
-         source: mm,
+         source: "characterCustomisation",
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L748-L749` → after: `L258-L288`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L258-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L258-L288) · [Before (L748-L749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L748-L749)

```diff
-     function Em(mm) {
-       return mm > 0 && mm < .001 ? `<${Im.format(.001)}` : Im.format(mm)
+     function oU(UU, pU, aU, EU) {
+       const cU = UU.find((UU => !(0, vU.i)(vU.p, UU)));
+       if (void 0 === cU) return {
+         title: aU.unlockWithKey,
+         soldRankUnlocks: !0
+       };
+       if ("youtuber" === cU) return {
+         title: "homePage:youtuberCape",
+         subtitle: "homePage:youtuberCapeHow",
+         textOpts: {
+           subtitle: {
+             tierRank: EU
+           }
+         },
+         soldRankUnlocks: !1
+       };
+ ... (15 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L754-L755` → after: `L293-L298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R293) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L293-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L293-L298) · [Before (L754-L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L754-L755)

```diff
-         open: xm,
-         onToggle: Qm
+         rX: pU,
+         TX: aU,
+         missingRanks: EU,
+         playerRanks: cU,
+         canBuy: XU,
+         closePopup: dU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L759-L763` → after: `L302-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L302-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L302-L332) · [Before (L759-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L759-L763)

```diff
-       } = (0, cm.A)();
-       return (0, wm.jsx)(Nm.e, {
-         className: "ItemOddsToggle",
-         onClick: Qm,
-         children: am(xm ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
+       } = (0, nU.J)(), sU = (0, fU.q)(Date.now()), hU = vU.p.find((UU => cU.includes(UU.rank))), DU = HU((void 0 === hU ? sU : (0, fU.k)(hU.id)).nameKey), {
+         title: AU,
+         subtitle: MU,
+         textOpts: KU,
+         soldRankUnlocks: VU
+       } = oU(EU, cU, sU, DU), bU = XU && VU;
+       return (0, jU.jsx)(tU.i, {
+         className: "RankLockedCosmeticPopup",
+         title: AU,
+         subtitle: MU,
+         textOpts: KU,
+         confirm: bU ? {
+           text: "general:getItNow",
+           onClick: () => {
+             dU(), kU()
+           }
+ ... (15 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L766` → after: `L335-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L335-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L335-L404) · [Before (L766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L766)

```diff
-     const pm = (0, am.memo)((function(mm) {
+     var mU = aU(40021),
+       wU = aU(5483);
+ 
+     function OU(UU, pU) {
+       const aU = (0, MU.k)(UU, pU);
+       return void 0 === (null === aU || void 0 === aU ? void 0 : aU.colourGroup) ? null : `${aU.cosmeticPack}_${UU}_${aU.colourGroup}`
+     }
+ 
+     function Up(UU, pU) {
+       const aU = new Set,
+         EU = new Set,
+         cU = new Set;
+       for (const XU of Object.keys(MU.e[UU])) {
+         const dU = OU(UU, XU);
+         null !== dU && ((0, wU.u)(UU, XU, pU) ? (EU.add(dU), (0, wU.z)((0, MU.k)(UU, XU).cosmeticPack, pU) || cU.add(dU)) : aU.add(dU))
+       }
+ ... (54 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L768-L769` → after: `L406-L411`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L406-L411)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L406-L411) · [Before (L768-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L768-L769)

```diff
-         note: xm,
-         groups: Qm
+         emotes: pU,
+         equippedEmoteIds: aU,
+         ownedPacks: EU,
+         onUpdateLoadout: cU,
+         onEmoteSelected: XU,
+         onEquipPreviewSkin: dU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L773-L786` → after: `L415-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L415-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L415-L427) · [Before (L773-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L773-L786)

```diff
-       } = (0, cm.A)(), Xm = (0, Um.e)();
-       return (0, wm.jsxs)("div", {
-         className: "ItemOdds",
-         role: "region",
-         "aria-label": am("itemOdds:title"),
-         tabIndex: 0,
-         children: [(0, wm.jsx)("p", {
-           className: "ItemOddsNote",
-           children: xm
-         }), (Xm ? Qm : Qm.slice(0, 1)).map((mm => (0, wm.jsxs)("section", {
-           children: [(0, wm.jsx)("h3", {
-             className: "ItemOddsRarity",
-             children: (0, wm.jsx)(fm.c, {
-               tier: mm.rarity
+       } = (0, nU.J)(), DU = new Set(aU), vU = aU.length >= hU.j;
+ 
+       function AU(UU) {
+         DU.has(UU) ? cU(aU.filter((pU => pU !== UU))) : vU || cU([...aU, UU])
+       }
+       return (0, jU.jsxs)(jU.Fragment, {
+         children: [!1, (0, jU.jsxs)("div", {
+           className: "EmoteLoadoutSummary",
+           children: [(0, jU.jsx)("span", {
+             className: "EmoteLoadoutSummaryText SmallTextBold",
+             children: HU("emotes:equippedCount", {
+               count: aU.length,
+               max: hU.j
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L788-L806` → after: `L429-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L429-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L429-L431) · [Before (L788-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L788-L806)

```diff
-           }), void 0 !== mm.note && (0, wm.jsx)("p", {
-             className: "ItemOddsNote",
-             children: mm.note
-           }), (0, wm.jsx)("ul", {
-             className: "ItemOddsItems",
-             children: mm.items.map(((mm, xm) => {
-               let {
-                 name: Qm,
-                 probability: am
-               } = mm;
-               return (0, wm.jsxs)("li", {
-                 children: [(0, wm.jsx)("span", {
-                   children: Qm
-                 }), (0, wm.jsx)("span", {
-                   className: "ItemOddsChance",
-                   children: Em(am)
- ... (3 more removed lines; see GitHub link above)
+           }), (0, jU.jsx)("span", {
+             className: "EmoteLoadoutSummaryHint SmallTextLight",
+             children: HU("emotes:loadoutHint")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L808-L821` → after: `L433-L434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L433-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L433-L434) · [Before (L808-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L808-L821)

```diff
-         }, mm.rarity)))]
-       })
-     }));
- 
-     function lm(mm) {
-       let {
-         tickets: xm,
-         oddsOpen: Qm,
-         onToggleOdds: am
-       } = mm;
-       return (0, wm.jsxs)("div", {
-         className: "SeasonPassLotteryTickets",
-         children: [(0, wm.jsx)("div", {
-           className: "SeasonPassLotteryTicketCounts",
+         }), (0, jU.jsx)("div", {
+           className: "CharCustomisationSectionItems",
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L823-L827` → after: `L436-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L436-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L436-L493) · [Before (L823-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L823-L827)

```diff
-             let [xm, Qm] = mm;
-             return (0, wm.jsxs)("span", {
-               className: "SeasonPassLotteryTicketCount SmallTextBold",
-               children: [Qm, " ", (0, wm.jsx)(fm.c, {
-                 tier: xm
+             var pU, cU;
+             let {
+               TX: dU
+             } = UU;
+             const hU = dU,
+               DU = aU.indexOf(hU),
+               nU = -1 !== DU,
+               MU = (0, wU.u)("emote", hU, EU),
+               KU = MU || !nU && vU;
+             return (0, jU.jsxs)("div", {
+               className: sU()("CharCustomPartWrapper", "EmoteCustomPartWrapper", {
+                 SelectedCharCustomPartWrapper: nU
+               }),
+               "data-click-sound": "on",
+               onClick: () => {
+                 XU(hU)
+ ... (42 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L840` → after: `L505-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L505-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L505-L508) · [Before (L840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L840)

```diff
-         tickets: xm
+         rX: aU,
+         TX: EU,
+         colourGroup: cU,
+         onPickColour: XU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L842-L872` → after: `L510-L525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R510) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L510-L525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L510-L525) · [Before (L842-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L842-L872)

```diff
-       const {
-         t: Qm
-       } = (0, cm.A)(), Xm = (0, am.useMemo)((() => xm.map((mm => {
-         let [xm] = mm;
-         const am = function(mm) {
-           const {
-             enchantAtLevel: xm
-           } = sm[mm].find((mm => void 0 !== mm.enchantAtLevel));
-           return (0, km.g)(xm).flatMap((mm => {
-             let {
-               item: xm,
-               weight: Qm
-             } = mm;
-             return Qm > 0 ? [{
-               levels: Zm[xm],
-               probability: Qm
- ... (15 more removed lines; see GitHub link above)
+       const dU = null === (pU = (0, MU.g)(EU)) || void 0 === pU ? void 0 : pU[1].toString(),
+         HU = cU.colours.map(((UU, pU) => ({
+           colour: UU,
+           index: pU
+         }))).sort(((UU, pU) => UU.colour.order - pU.colour.order));
+       return (0, jU.jsxs)(Dp.e, {
+         level: 3,
+         size: "medium",
+         surface: "panel",
+         className: "CharCustomisationPiecePanel",
+         children: [(0, jU.jsx)(IU.d, {
+           className: "CharCustomisationPiecePanelIcon",
+           name: AU.Q[aU]
+         }), (0, jU.jsx)("div", {
+           className: "CharCustomisationPiecePanelColours",
+           children: HU.map((UU => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L874-L879` → after: `L527-L528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R527) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L527-L528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L527-L528) · [Before (L874-L879)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L874-L879)

```diff
-               loot: {
-                 item: xm,
-                 amount: am,
-                 enchantAtLevel: Xm
-               },
-               probability: Om
+               colour: pU,
+               index: aU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L881-L887` → after: `L530-L535`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R530) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L530-L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L530-L535) · [Before (L881-L887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L881-L887)

```diff
-             const nm = void 0 === Xm ? xm : Qm("seasonPassCurrencies:smpLotteryEnchantedItem", {
-               item: xm
-             });
-             return {
-               name: 1 === am ? nm : Qm("seasonPassCurrencies:smpLotteryItemAmount", {
-                 item: nm,
-                 amount: am
+             return (0, jU.jsx)("button", {
+               type: "button",
+               "data-pad-focusable": !0,
+               "aria-label": `${aU+1}`,
+               className: sU()("CosmeticColorOption", {
+                 CosmeticColorOptionSelected: dU === aU.toString()
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L889-L890` → after: `L537-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R537) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L537-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L537-L543) · [Before (L889-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L889-L890)

```diff
-               probability: Om
-             }
+               style: {
+                 backgroundColor: `rgb(${pU.rbg.join(",")})`
+               },
+               onClick: () => {
+                 XU(aU)
+               }
+             }, pU.rbg.join())
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L892-L896` → after: `L545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R545) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L545) · [Before (L892-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L892-L896)

```diff
-         }
-       }))), [xm, Qm]);
-       return (0, wm.jsx)(pm, {
-         note: Qm("seasonPassCurrencies:smpLotteryOddsNote"),
-         groups: Xm
+         })]
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L899-L907` → after: `L548-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R548) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L548-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L548-L549) · [Before (L899-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L899-L907)

```diff
-     var im = Qm(6041),
-       Wm = Qm(2798),
-       jm = Qm(2196),
-       qm = Qm(4998),
-       zm = Qm(1934),
-       Lm = Qm(7333),
-       Cm = Qm(39441),
-       Rm = Qm(5440),
-       Hm = Qm(4813);
+     var Ap = aU(46355),
+       np = aU(7609);
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L911` → after: `L553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R553) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L553) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L911)

```diff
-         reward: xm
+         name: pU
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L915-L935` → after: `L557-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L557-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L557-L572) · [Before (L915-L935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L915-L935)

```diff
-       } = (0, cm.A)(), {
-         userContext: am
-       } = (0, tm.d)(), Xm = (0, Hm.d)(), Om = am.getOwnedCosmeticPacks(), nm = (0, ym.u)(xm);
-       if ("cosmetic" !== xm.kind || null === xm.pack || !Om.includes(xm.pack) || null === nm) return null;
-       const gm = function(mm, xm, Qm) {
-         if (0 === Object.keys(Qm.cosmetics).length) return null === Qm.emote ? null : (0, Rm.v)(mm).includes(Qm.emote) ? [] : [
-           ["emote", (0, Rm.f)(mm, Qm.emote)]
-         ];
-         return (0, Rm.r)(mm, Qm.cosmetics, xm)
-       }(am, Om, nm);
-       if (null === gm) return null;
-       const Ym = 0 === gm.length;
-       return (0, wm.jsxs)(zm.f, {
-         className: "SeasonPassRewardPreviewEquip",
-         disabled: Ym,
-         onClick: () => {
- ... (5 more removed lines; see GitHub link above)
+       } = (0, nU.J)(), {
+         clientEscMenuOptions: EU
+       } = (0, WU.o)(["clientEscMenuOptions"]), cU = EU.ownCosmeticsInFirstPerson;
+       return (0, jU.jsxs)("label", {
+         className: "CharCustomisationFirstPersonToggle",
+         children: [aU("general:showInFirstPerson"), (0, jU.jsx)(np.b, {
+           checked: (0, Ap.d)(cU, pU),
+           onChange: UU => {
+             WU.e.setClientEscMenuOptions({
+               ownCosmeticsInFirstPerson: {
+                 ...cU,
+                 [pU]: UU.target.checked
+               }
+             })
+           }
+         })]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L938-L940` → after: `L575-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L575-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L575-L595) · [Before (L938-L940)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L938-L940)

```diff
-     var xx = Qm(39924),
-       Qx = Qm(39926),
-       ax = Qm(6049);
+     var Kp = aU(5847),
+       Vp = aU(4937);
+     const bp = {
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
+ ... (5 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L944-L954` → after: `L599-L602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L599-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L599-L602) · [Before (L944-L954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L944-L954)

```diff
-         reward: xm,
-         rewardKey: Qm,
-         tileState: Xm,
-         claiming: Om,
-         hasHyperRank: nm,
-         skipPrice: gm,
-         confirmedSkipPrice: Ym,
-         boostChoice: Km,
-         onClaim: ym,
-         closePreview: em,
-         reopenPreview: Fm
+         get: {
+           kind: pU,
+           pack: aU
+         }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L957-L1037` → after: `L605-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L605-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L605-L616) · [Before (L957-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L957-L1037)

```diff
-         t: bm,
-         selectedLanguage: Dm
-       } = (0, cm.A)(), um = (0, Wm.usePurchasesAllowed)(), [Pm, tm] = (0, am.useState)(!1), [Jm, Zm] = (0, am.useState)(null), km = (0, am.useRef)(!1), om = (0, am.useRef)(!0), Sm = (0, am.useRef)(Qm);
-       Sm.current = Qm;
-       const {
-         tier: Tm
-       } = Qm, rm = (0, ax.e)(xm);
-       (0, am.useEffect)((() => (om.current = !0, () => {
-         om.current = !1
-       })), []), (0, am.useEffect)((() => {
-         null === Ym || km.current || (km.current = !0, tm(!0), (0, xx.e)(Tm, Ym).then((mm => {
-           om.current ? (tm(!1), Zm(mm)) : null !== mm && jm.i.showMessage({
-             translationKey: mm
-           })
-         })))
-       }), [Ym, Tm]);
- ... (65 more removed lines; see GitHub link above)
+         t: EU
+       } = (0, nU.J)();
+       return (0, jU.jsxs)(TU.J, {
+         className: "CharCustomisationGet",
+         onClick: () => {
+           (0, Kp.g)(aU, "triedOnGet")
+         },
+         children: [(0, jU.jsx)(IU.d, {
+           name: "store"
+         }), "characters" === pU ? EU("homePage:getPack", {
+           name: (0, Vp.h)(aU)
+         }) : EU(bp[pU])]
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1040-L1042` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L619) · [Before (L1040-L1042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1040-L1042)

```diff
-     var Ox = Qm(5425),
-       nx = Qm(5778);
-     let gx = null;
+     var rp = aU(5489);
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1045-L1049` → after: `L622-L624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R622) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L622-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L622-L624) · [Before (L1045-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1045-L1049)

```diff
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       vx((0, wm.jsx)(yx, {
-         reward: mm,
-         rewardKey: xm,
-         confirmedSkipPrice: Qm
+       return Object.entries(pU).some((pU => {
+         let [aU, EU] = pU;
+         return (0, rp.d)(UU, aU, EU)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1054-L1064` → after: `L629-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L629-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L629-L635) · [Before (L1054-L1064)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1054-L1064)

```diff
-       const xm = Km.NotificationProvider.showCustomPopup({
-         body: mm
-       });
-       gx = xm, xm.getResult().finally((() => {
-         gx === xm && (gx = null)
-       }))
-     }
- 
-     function cx() {
-       var mm;
-       null === (mm = gx) || void 0 === mm || mm.tearDownNotification()
+       let {
+         locked: pU,
+         children: aU
+       } = UU;
+       return pU ? (0, jU.jsx)(Wp, {
+         children: aU
+       }) : aU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1077-L1079` → after: `L641`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R641) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L641) · [Before (L1077-L1079)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1077-L1079)

```diff
-         reward: Qm,
-         rewardKey: Xm,
-         confirmedSkipPrice: gm
+         children: aU
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1082-L1084` → after: `L644-L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L644-L645) · [Before (L1082-L1084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1082-L1084)

```diff
-         t: Ym,
-         selectedLanguage: Km
-       } = (0, cm.A)(), {
+         t: EU
+       } = (0, nU.J)(), {
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1086-L1096` → after: `L647-L650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L647-L650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L647-L650) · [Before (L1086-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1086-L1096)

```diff
-       } = (0, tm.d)(), Jm = (0, Fm.i)("listen"), Zm = "loaded" === Jm.status ? Jm.view : null, km = (0, ym.y)(Qm), om = (0, am.useMemo)((() => null === km ? (0, ym.u)(Qm) : null), [Qm, km]), {
-         tier: Sm,
-         track: Tm
-       } = Xm, rm = null !== Zm && Sm === Zm.config.tierCount, dm = null !== (xm = null === Zm || void 0 === Zm ? void 0 : Zm.tileState(Xm)) && void 0 !== xm ? xm : null, sm = (0, bm.c)((0, ym.q)(Qm)), Gm = (0, Ox.v)(), fm = (0, am.useMemo)((() => (0, ym.t)(Qm)), [Qm]), [hm, Um] = … [truncated]
-         bonuses: Em,
-         loading: Bm
-       } = (0, nx.b)(null !== Im), pm = null === Im ? void 0 : Em.get(Im), Wm = (null === pm || void 0 === pm ? void 0 : pm.track) === Tm ? "held" : dm;
-       return (0, wm.jsxs)("div", {
-         className: Om()("PromptGenericPopup SeasonPassRewardPreview", `SeasonPassRewardPreview-${Tm}`, {
-           SeasonPassRewardPreviewFinal: rm,
-           SeasonPassRewardPreviewLottery: null !== fm
+       } = (0, XU.d)(), dU = null !== (pU = cU.dailyDrop) && void 0 !== pU && pU.hidden ? EU("dailyDrop:lockedFromHidden") : EU("dailyDrop:lockedFrom");
+       return (0, jU.jsx)(sp.g, {
+         tooltipInner: (0, jU.jsx)(jU.Fragment, {
+           children: dU
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1098-L1167` → after: `L652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L652) · [Before (L1098-L1167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1098-L1167)

```diff
-         children: [(0, wm.jsx)(Dm.c, {
-           children: (0, ym.n)(Qm, Ym, Km.code)
-         }), (0, wm.jsxs)("div", {
-           className: "SeasonPassRewardPreviewHeader",
-           children: [(0, wm.jsx)("span", {
-             className: "SeasonPassRewardPreviewTier SmallTextBold",
-             children: Ym("seasonPass:previewTier", {
-               tier: Sm
-             })
-           }), (0, wm.jsxs)("span", {
-             className: "SeasonPassRewardPreviewTrack SmallTextBold",
-             children: ["hyper" === Tm ? (0, wm.jsx)(Am.c, {}) : (0, wm.jsx)(Vm.d, {
-               name: "star"
-             }), Ym("hyper" === Tm ? "seasonPass:hyperTrack" : "seasonPass:freeTrack")]
-           }), rm && (0, wm.jsx)("span", {
-             className: "SeasonPassRewardPreviewFinalTag SmallTextBold",
- ... (54 more removed lines; see GitHub link above)
+         children: aU
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1170-L1171` → after: `L655-L657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L655-L657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L655-L657) · [Before (L1170-L1171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1170-L1171)

```diff
- 
-     function ex(mm, xm, Qm, am, Xm) {
+     var qp = aU(40312);
+     const lp = (0, EU.memo)((function(UU) {
+       var pU, aU, HU, uU, YU, NU;
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1173-L1174` → after: `L659-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L659-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L659-L661) · [Before (L1173-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1173-L1174)

```diff
-         tier: Om,
-         track: nm
+         sections: LU,
+         jump: GU,
+         onSectionShown: SU
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1176-L1191` → after: `L663-L692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L663-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L663-L692) · [Before (L1176-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1176-L1191)

```diff
-       const gm = "hyper" === nm && !xm.state.hasHyperRank;
-       switch (am) {
-         case "held":
-           return "superGemBonus" === Xm.kind ? mm("superGemBonuses:previewHeld", {
-             bonus: Xm.bonusGems.toLocaleString()
-           }) : mm("seasonPass:claimed");
-         case "claimed":
-           return mm("seasonPass:claimed");
-         case "claimable":
-           return "superGemBonus" === Xm.kind ? mm("superGemBonuses:previewClaimable") : mm("seasonPass:previewClaimable");
-         case "needsHyper":
-           return mm("seasonPass:previewNeedsHyper");
-         default:
-           return (0, em.o)(xm) ? mm(gm ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
-             tier: Om
-           }) : mm("seasonPass:seasonOver")
+       const {
+         t: QU
+       } = (0, nU.J)(), {
+         userContext: tU,
+         isUserContextUpdating: JU
+       } = (0, XU.d)(), oU = (0, cU.e)(), {
+         gameState: Up
+       } = (0, WU.o)(["gameState"]), pp = (0, qp.k)(tU), [Ep, dp] = (0, EU.useState)(null !== (pU = null === pp || void 0 === pp ? void 0 : pp.triedOn) && void 0 !== pU ? pU : {}), [Hp, sp] = (0, EU.useState)(null !== (aU = null === pp || void 0 === pp ? void 0 : pp.colourIdx) &&  … [truncated]
+         previewEmote: Kp,
+         triggerEmote: Vp
+       } = (0, CU.f)(), bp = (0, EU.useRef)(hU.o.reduce(((UU, pU) => (UU[pU] = (0, VU.b)(pU), UU)), {})), Wp = (0, EU.useRef)(!1), lp = (0, EU.useRef)(null), {
+         listRef: Rp,
+         listProps: Fp,
+         isSectionDrawn: Pp,
+         sectionRef: Ip,
+         scrollTop: Zp
+ ... (14 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1195-L1198` → after: `L695-L709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L695-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L695-L709) · [Before (L1195-L1198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1195-L1198)

```diff
-     function Fx(mm) {
-       return void 0 !== mm && !((xm = mm).endsWith("_none") || xm === Ym.f);
-       var xm
-     }
+       function Lp(UU, pU, aU) {
+         var EU;
+         bp.current = {
+           ...bp.current,
+           [UU]: pU
+         }, oU(), aU && (0, mU.b)(tU, [
+           [UU, pU]
+         ]);
+         const cU = (0, MU.g)(pU),
+           XU = OU(UU, pU);
+         cU && null !== XU && sp((UU => ({
+           ...UU,
+           [XU]: parseInt(cU[1])
+         }))), null !== (EU = lp.current) && void 0 !== EU && EU.isReady() && lp.current.updateCosmetic(UU, pU)
+       }
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1200-L1229` → after: `L711-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R711) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L711-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L711-L713) · [Before (L1200-L1229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1200-L1229)

```diff
-     function bx(mm) {
-       let {
-         outfit: xm,
-         fallback: Qm
-       } = mm;
-       const {
-         userContext: Xm
-       } = (0, tm.d)(), Om = (0, am.useRef)(null), {
-         previewEmote: nm,
-         playEmote: Ym
-       } = (0, Jm.f)(), [cm, Km] = (0, am.useState)(!1), ym = xm.emote, em = Fx(xm.cosmetics.cape) || Fx(xm.cosmetics.back) ? gm.c.showcase.yaw : null;
-       return cm && void 0 !== Qm ? Qm : (0, wm.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, wm.jsx)(um.b, {
-           ref: Om,
-           framing: "showcase",
- ... (14 more removed lines; see GitHub link above)
+       function Gp(UU) {
+         (0, bU.e)(UU, Ep) ? dp({}): dp({
+           ...UU
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1231-L1247` → after: `L715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L715) · [Before (L1231-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1231-L1247)

```diff
-       })
-     }
-   },
-   39924: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => em,
-       e: () => Fm
-     });
-     Qm(6185);
-     var am = Qm(54),
-       Xm = Qm(1969),
-       Om = Qm(5522),
-       nm = Qm(6015),
-       gm = Qm(5364),
-       Ym = Qm(5597),
-       cm = Qm(6041),
- ... (1 more removed lines; see GitHub link above)
+       }
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1249-L1257` → after: `L717-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L717-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L717-L724) · [Before (L1249-L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1249-L1257)

```diff
-     function ym(mm) {
-       let {
-         cancel: xm
-       } = mm;
-       const Qm = null === (0, gm.c)();
-       return (0, am.useEffect)((() => {
-         Qm && xm()
-       }), [Qm]), null
-     }
+       function Sp(UU) {
+         dp((pU => {
+           const aU = {
+             ...pU
+           };
+           return delete aU[UU], aU
+         }))
+       }
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1259-L1264` → after: `L726-L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L726-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L726-L871) · [Before (L1259-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1259-L1264)

```diff
-     function em(mm, xm, Qm, am, Xm) {
-       return (0, Ym.m)(mm("seasonPass:skipTitle"), (Xm => (0, Km.jsxs)(Km.Fragment, {
-         children: [(0, Km.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, Km.jsx)(cm.d, {
-             reward: Qm
+       function ip(UU) {
+         Object.keys(Ep).length > 0 && dp({});
+         const pU = (0, wU.m)(UU, bp.current, jp, Qp);
+         for (const [aU, EU] of pU) Lp(aU, EU, !1);
+         pU.length > 0 && (0, mU.b)(tU, pU)
+       }(0, rU.b)("cosmeticsUpdated", (UU => {
+         let pU = !1;
+         for (const {
+             local: aU,
+             rX: EU,
+             TX: cU
+           }
+           of UU) {
+           if (!aU) return;
+           pU = !0, Wp.current || Lp(EU, cU, !1), oU()
+         }
+ ... (130 more added lines; see GitHub link above)
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1266-L1275` → after: `L873-L1040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L873-L1040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L873-L1040) · [Before (L1266-L1275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1266-L1275)

```diff
-         }), (0, Km.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, Km.jsx)("b", {
-             children: mm("seasonPass:skipCardTitle", {
-               tier: am
-             })
-           }), (0, Km.jsx)("span", {
-             children: mm("seasonPass:skipCardDetail", {
-               reward: (0, nm.n)(Qm, mm, xm)
-             })
+         }, pU)
+       }
+ 
+       function Ha(UU) {
+         return (0, jU.jsxs)(jU.Fragment, {
+           children: [("cape" === UU || "nameColour" === UU) && !(0, vU.d)(kp) && (0, jU.jsxs)("div", {
+             className: "CharCustomisationBodyHeader",
+             children: [(0, jU.jsx)(fU.h, {}), QU((0, fU.q)(Date.now()).unlockWithKey), Jp && (0, jU.jsx)(TU.j, {
+               onClick: () => {
+                 kU()
+               },
+               children: QU("general:getItNow")
+             })]
+           }), "characters" === UU && (0, jU.jsxs)(jU.Fragment, {
+             children: [!1, (0, jU.jsx)(eU, {
+               wornOutfit: (0, bU.p)(bp.current),
+ ... (152 more added lines; see GitHub link above)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1277-L1288` → after: `L1042-L1044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1042-L1044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1042-L1044) · [Before (L1277-L1288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1277-L1288)

```diff
-         }), (0, Km.jsx)(ym, {
-           cancel: Xm
-         })]
-       })), Xm, "seasonPassSkip")
-     }
-     async function Fm(mm, xm) {
-       const Qm = await gm.b.skipToTier(mm, xm);
-       return Om.premiumCurrencyWalletStore.refresh(), null === Qm && (0, Xm.reportAnalyticsClick)({
-         id: "season_pass.skip_done",
-         value: `${mm}:${xm}`
-       }), Qm
-     }
+         })
+       })
+     }))
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1290` → after: `L1046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1046) · [Before (L1290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1290)

```diff
-   39441: (mm, xm, Qm) => {
+   40021: (UU, pU, aU) => {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1292-L1293` → after: `L1048-L1049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1048-L1049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1048-L1049) · [Before (L1292-L1293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1292-L1293)

```diff
-       e: () => gm,
-       f: () => nm
+       b: () => HU,
+       c: () => dU
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1295-L1296` → after: `L1051-L1052`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1051-L1052)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1051-L1052) · [Before (L1295-L1296)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1295-L1296)

```diff
-     var am = Qm(2695),
-       Xm = Qm(1994);
+     var EU = aU(2760),
+       cU = aU(2056);
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1319-L1320` → after: `L1075-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1075) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1075-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1075-L1076) · [Before (L1319-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1319-L1320)

```diff
-             CQ: xm,
-             RQ: Qm
+             rX: pU,
+             TX: aU
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1326` → after: `L1082`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1082) · [Before (L1326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1326)

```diff
-             CQ: Xm
+             rX: cU
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1331` → after: `L1087`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1087) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1087)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1087) · [Before (L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1331)

```diff
-                 CQ: am
+                 rX: EU
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1337` → after: `L1093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1093) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1093) · [Before (L1337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1337)

```diff
-         const nm = Xm.b.updateCosmetics(mm, xm).then((() => (am(!0), !0)), (mm => (console.error("Failed to update cosmetics", mm), am(!1), !1))),
+         const dU = cU.e.updateCosmetics(UU, pU).then((() => (EU(!0), !0)), (UU => (console.error("Failed to update cosmetics", UU), EU(!1), !1))),
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1374-L1375` → after: `L1130-L1131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1130-L1131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1130-L1131) · [Before (L1374-L1375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1374-L1375)

```diff
-           CQ: Qm,
-           RQ: Xm
+           rX: aU,
+           TX: cU
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1379` → after: `L1135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1135) · [Before (L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1379)

```diff
-   39737: (mm, xm, Qm) => {
+   40312: (UU, pU, aU) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1381` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1137) · [Before (L1381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1381)

```diff
-       e: () => em,
+       b: () => CU,
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1384-L1385` → after: `L1140-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1140-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1140-L1141) · [Before (L1384-L1385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1384-L1385)

```diff
-       h: () => cm,
-       l: () => Ym
+       k: () => rU,
+       m: () => fU
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1387-L1462` → after: `L1143-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1143) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1143-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1143-L1150) · [Before (L1387-L1462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1387-L1462)

```diff
-     var am = Qm(135);
-     const Xm = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
-       Om = {
-         Damage: {
-           translationKey: "enchantments:damageDescription"
-         },
-         "Attack Speed": {
-           translationKey: "enchantments:attackSpeedDescription"
-         },
-         "Critical Damage": {
-           translationKey: "enchantments:criticalDamageDescription"
-         },
-         Protection: {
-           translationKey: "enchantments:protectionDescription"
-         },
-         Health: {
- ... (60 more removed lines; see GitHub link above)
+     var EU = aU(76),
+       cU = aU(467),
+       XU = aU(28),
+       dU = aU(1436),
+       HU = aU(5483),
+       sU = aU(5489),
+       hU = aU(31);
+     let DU = null;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1464-L1468` → after: `L1152-L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1152-L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1152-L1154) · [Before (L1464-L1468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1464-L1468)

```diff
-     function nm(mm) {
-       var xm;
-       return null !== (xm = Om[mm]) && void 0 !== xm ? xm : {
-         translationKey: ""
-       }
+     function vU(UU, pU) {
+       const aU = (0, dU.m)(UU, cU.t.CUSTOMISATION) && (0, dU.B)(UU) !== cU.t.CUSTOMISATION;
+       DU = aU ? pU : null
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1524` → after: `L1158-L1162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1158-L1162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1158-L1162) · [Before (L1524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1524)

```diff
-       return Xm.includes(mm)
+       null === DU || (0, dU.m)(UU, cU.t.CUSTOMISATION) || (DU = null)
+     }
+ 
+     function nU() {
+       DU = null
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1528-L1529` → after: `L1166-L1199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1166-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1166-L1199) · [Before (L1528-L1529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1528-L1529)

```diff
-       var xm;
-       return !0 === (null === mm || void 0 === mm || null === (xm = mm.customAttributes) || void 0 === xm ? void 0 : xm.cannotEnchant)
+       const pU = UU.getOwnedCosmeticPacks(),
+         aU = (0, sU.c)(UU.dailyDrop, pU);
+       return (UU, EU) => (0, HU.u)(UU, EU, pU) || (0, sU.d)(aU, UU, EU)
+     }
+ 
+     function KU(UU, pU) {
+       const aU = {};
+       for (const EU of Object.keys(UU)) {
+         const cU = UU[EU];
+         void 0 !== cU && pU(EU, cU) && (aU[EU] = cU)
+       }
+       return aU
+     }
+ 
+     function VU(UU, pU, aU, EU, cU) {
+       const XU = {},
+ ... (18 more added lines; see GitHub link above)
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1533-L1552` → after: `L1203-L1205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1203-L1205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1203-L1205) · [Before (L1533-L1552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1533-L1552)

```diff
-       const xm = Math.sin(mm / 80),
-         Qm = mm => {
-           if (mm <= 0) return 0;
-           if (mm > 1) return 1;
-           let xm = 0;
-           const Qm = [1, 7, 21, 35, 35, 21, 7, 1];
-           for (let am = 0; am < Qm.length; am++) {
-             xm += (am % 2 === 0 ? 1 : -1) * Qm[am] * Math.pow(mm, 2 + am) / (2 + am)
-           }
-           return 72 * xm
-         },
-         am = .3 - .78 * xm,
-         Xm = .5 - .78 * xm,
-         Om = .6 - .7 * xm,
-         nm = .8 - .6 * xm;
-       let gm = Qm(am),
- ... (4 more removed lines; see GitHub link above)
+       const pU = bU(XU.e.get("menuStack"), UU.whamm);
+       if (null === pU) return null;
+       const aU = VU(pU.triedOn, pU.lockedThen, pU.worn, UU.getPlayerCosmetics(), MU(UU));
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1554-L1558` → after: `L1207-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1207-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1207-L1208) · [Before (L1554-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1554-L1558)

```diff
-         commonProb: gm,
-         uncommonProb: Ym,
-         rareProb: cm,
-         epicProb: Km,
-         legendaryProb: 1 - (Km + cm + Ym + gm)
+         ...pU,
+         triedOn: aU
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1563-L1585` → after: `L1213-L1217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1213-L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1213-L1217) · [Before (L1563-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1563-L1585)

```diff
-       const {
-         commonProb: xm,
-         uncommonProb: Qm,
-         rareProb: am,
-         epicProb: Xm,
-         legendaryProb: Om
-       } = Km(mm);
-       return [{
-         item: "Tier 1",
-         weight: xm
-       }, {
-         item: "Tier 2",
-         weight: Qm
-       }, {
-         item: "Tier 3",
-         weight: am
- ... (7 more removed lines; see GitHub link above)
+       (0, EU.useEffect)((() => {
+         nU()
+       }), []);
+       const [pU] = (0, EU.useState)((() => CU(UU)));
+       return pU
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1588-L1592` → after: `L1220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1220) · [Before (L1588-L1592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1588-L1592)

```diff
-     function em(mm, xm) {
-       const {
-         min: Qm,
-         max: Xm
-       } = gm[mm][xm], Om = am.c.sampleUniformIntDistribution(Qm, Xm, "includeMax");
+     function TU(UU, pU, aU, EU) {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1594-L1595` → after: `L1222-L1350`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1222-L1350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1222-L1350) · [Before (L1594-L1595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1594-L1595)

```diff
-         ...Km(Om),
-         level: Om
+         ...pU,
+         account: UU.whamm,
+         scrollTop: aU,
+         worn: {
+           ...UU.getPlayerCosmetics()
+         },
+         lockedThen: KU(pU.triedOn, EU)
+       }
+     }
+ 
+     function fU(UU, pU, aU) {
+       const cU = (0, EU.useRef)({
+         userContext: UU,
+         state: pU,
+         scrollTop: aU
+       });
+ ... (113 more added lines; see GitHub link above)
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/282.js` (Changed code · before: `L1599-L1600` → after: `L1354-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70R1354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-b4b6b74305a2f323d33e1f961c03572b44593da4a9399ecd47bd61d82fe0ae70) · [After (L1354-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/282.js#L1354-L1397) · [Before (L1599-L1600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/282.js#L1599-L1600)

```diff
-   39939: () => {},
-   39941: () => {}
+   40413: (UU, pU, aU) => {
+     aU.d(pU, {
+       d: () => hU,
+       h: () => sU,
+       k: () => HU
+     });
+     var EU = aU(139);
+     const cU = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2]," … [truncated]
+     let XU = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brow … [truncated]
+       dU = cU;
+     new Map, new Map, new Map;
+ 
+     function HU(UU) {
+       var pU;
+       return null !== (pU = (0, EU.c)(XU, UU)) && void 0 !== pU ? pU : null
+     }
+ ... (28 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/283.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/283.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a)

#### 1. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L2)

```diff
- export const ids = [283, 284];
+ export const ids = [283];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L4-L6` → after: `L4-L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L8) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L4-L6)

```diff
-   39464: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       GemsBought: () => Wm
+   40514: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => TU,
+       f: () => fU,
+       j: () => rU
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L8-L9` → after: `L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L10) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L8-L9)

```diff
-     var am = Qm(54),
-       Xm = Qm(1349),
+     var EU = aU(1423),
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L11-L25` → after: `L12-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L12-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L12-L743) · [Before (L11-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L11-L25)

```diff
-       nm = Qm(1469),
-       gm = Qm(3821),
-       Ym = Qm(39467),
-       cm = Qm(7663),
-       Km = Qm(4998),
-       ym = Qm(5896),
-       em = Qm(4073),
-       Fm = Qm(6747),
-       bm = Qm(5689),
-       Vm = Qm(3370),
-       Dm = Qm(5522),
-       um = Qm(5530),
-       Pm = Qm(1375);
-     const tm = (0, am.forwardRef)((function(mm, xm) {
-         var Qm, am;
+       XU = aU(2132),
+       dU = aU(419),
+       HU = aU(4990),
+       sU = aU(1609),
+       hU = aU(2865),
+       DU = aU(2018),
+       vU = aU(2955),
+       AU = aU(4122),
+       nU = aU(4201),
+       MU = aU(5590),
+       KU = aU(4876),
+       VU = aU(5854),
+       bU = aU(6271),
+       CU = aU(1455);
+ 
+     function rU(UU, pU) {
+ ... (716 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L27` → after: `L745-L746`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR745) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L745-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L745-L746) · [Before (L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L27)

```diff
-           counting: Xm
+           item: pU,
+           weight: aU
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L29-L42` → after: `L748-L762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR748) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L748-L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L748-L762) · [Before (L29-L42)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L29-L42)

```diff
-         const Om = null !== (Qm = null === (am = (0, Vm.f)(Dm.premiumCurrencyWalletStore, !1).data) || void 0 === am ? void 0 : am.balance) && void 0 !== Qm ? Qm : null,
-           nm = (0, um.l)(um.b, null !== Om && void 0 !== Om ? Om : 0, Xm);
-         return (0, Pm.jsx)("div", {
-           ref: xm,
-           className: "GemsBoughtWallet",
-           children: (0, Pm.jsx)(Km.j, {
-             className: "PremiumCurrencyAmountBalance",
-             amount: null === Om ? null : nm
-           })
-         })
-       })),
-       Jm = 520,
-       Am = 220,
-       Zm = 100;
+         return aU > 0 ? [{
+           levels: WU[pU],
+           probability: aU
+         }] : []
+       }))
+     }
+     var BU = aU(5902),
+       uU = aU(1628),
+       YU = aU(7997),
+       NU = aU(3166),
+       LU = aU(1455);
+     const GU = new Intl.NumberFormat(uU.c.ENGLISH, {
+       style: "percent",
+       maximumFractionDigits: 1
+     });
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L44-L51` → after: `L764-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L764-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L764-L765) · [Before (L44-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L44-L51)

```diff
-     function km(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
-       try {
-         const am = Ym.soundManager.play(mm, xm);
-         1 !== Qm && am.rate(Qm)
-       } catch (am) {
-         console.warn("[gems-bought] a sound failed to play", am)
-       }
+     function SU(UU) {
+       return UU > 0 && UU < .001 ? `<${GU.format(.001)}` : GU.format(UU)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L55-L61` → after: `L769-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L769-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L769-L780) · [Before (L55-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L55-L61)

```diff
-       const xm = mm.getBoundingClientRect();
-       if (0 === xm.width || 0 === xm.height) return !1;
-       for (const Qm of document.elementsFromPoint(xm.left + xm.width / 2, xm.top + xm.height / 2))
-         if (null === Qm.closest(".GemsBoughtScreen")) {
-           if (mm.contains(Qm)) return !0;
-           if (!Tm(Qm)) return !1
-         } return !1
+       let {
+         open: pU,
+         onToggle: aU
+       } = UU;
+       const {
+         t: EU
+       } = (0, hU.J)();
+       return (0, LU.jsx)(NU.d, {
+         className: "ItemOddsToggle",
+         onClick: aU,
+         children: EU(pU ? "itemOdds:hideOdds" : "itemOdds:seeOdds")
+       })
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L63` → after: `L782-L826`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR782) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L782-L826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L782-L826) · [Before (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L63)

```diff
-     const Sm = .9;
+     const jU = (0, EU.memo)((function(UU) {
+       let {
+         note: pU,
+         groups: aU
+       } = UU;
+       const {
+         t: EU
+       } = (0, hU.J)(), cU = (0, YU.e)();
+       return (0, LU.jsxs)("div", {
+         className: "ItemOdds",
+         role: "region",
+         "aria-label": EU("itemOdds:title"),
+         tabIndex: 0,
+         children: [(0, LU.jsx)("p", {
+           className: "ItemOddsNote",
+           children: pU
+ ... (29 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L66-L71` → after: `L829-L851`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L829-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L829-L851) · [Before (L66-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L66-L71)

```diff
-       return !(mm instanceof HTMLImageElement || mm instanceof HTMLCanvasElement || mm instanceof HTMLVideoElement || mm instanceof HTMLIFrameElement || mm instanceof SVGElement) && [null, "::before", "::after"].every((xm => function(mm) {
-         var xm;
-         if ("none" !== mm.backgroundImage) return !1;
-         const Qm = null === (xm = /rgba?\(([^)]*)\)/.exec(mm.backgroundColor)) || void 0 === xm ? void 0 : xm[1].split(/[\s,/]+/).filter(Boolean)[3];
-         return "transparent" === mm.backgroundColor || void 0 !== Qm && Number(Qm) < Sm
-       }(getComputedStyle(mm, xm))))
+       let {
+         tickets: pU,
+         oddsOpen: aU,
+         onToggleOdds: EU
+       } = UU;
+       return (0, LU.jsxs)("div", {
+         className: "SeasonPassLotteryTickets",
+         children: [(0, LU.jsx)("div", {
+           className: "SeasonPassLotteryTicketCounts",
+           children: pU.map((UU => {
+             let [pU, aU] = UU;
+             return (0, LU.jsxs)("span", {
+               className: "SeasonPassLotteryTicketCount SmallTextBold",
+               children: [aU, " ", (0, LU.jsx)(BU.c, {
+                 tier: pU
+               })]
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L76-L81` → after: `L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR856) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L856) · [Before (L76-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L76-L81)

```diff
-         flight: xm,
-         count: Qm,
-         total: Xm,
-         endAfterMs: Om = Zm,
-         takeHeld: nm,
-         onDone: gm
+         tickets: pU
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L83-L142` → after: `L858-L867`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L858-L867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L858-L867) · [Before (L83-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L83-L142)

```diff
-       const Ym = (0, am.useRef)([]),
-         cm = (0, am.useRef)(gm);
-       cm.current = gm;
-       const ym = (0, am.useRef)(nm);
-       ym.current = nm;
-       const em = (0, am.useRef)(null);
-       return (0, am.useEffect)((() => {
-         if (null === xm) return;
-         const {
-           landing: mm,
-           fromX: am,
-           fromY: nm
-         } = xm, gm = mm.getBoundingClientRect(), Km = gm.left + gm.width / 2, Fm = gm.top + gm.height / 2, bm = null === em.current;
-         em.current ??= ym.current();
-         const Vm = em.current > 0 ? em.current : Xm,
-           Dm = Math.floor(Vm / Qm);
- ... (44 more removed lines; see GitHub link above)
+       const {
+         t: aU
+       } = (0, hU.J)(), cU = (0, EU.useMemo)((() => pU.map((UU => {
+         let [pU] = UU;
+         const EU = zU(pU).map((UU => {
+           let {
+             levels: pU,
+             probability: aU
+           } = UU;
+           return `${pU}\xa0(${SU(aU)})`
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L144-L147` → after: `L869-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L869-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L869-L893) · [Before (L144-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L144-L147)

```diff
-         return () => {
-           clearTimeout(Pm);
-           for (const mm of Zm) mm.onfinish = null, mm.cancel();
-           um.e.addInFlight(um.b, -tm)
+         return {
+           rarity: pU,
+           note: aU("seasonPassCurrencies:smpLotteryEnchantmentOdds", {
+             odds: EU.join(", ")
+           }),
+           items: xU(pU).map((UU => {
+             let {
+               loot: {
+                 item: pU,
+                 amount: EU,
+                 enchantAtLevel: cU
+               },
+               probability: XU
+             } = UU;
+             const dU = void 0 === cU ? pU : aU("seasonPassCurrencies:smpLotteryEnchantedItem", {
+               item: pU
+ ... (9 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L149-L158` → after: `L895-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L895-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L895-L898) · [Before (L149-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L149-L158)

```diff
-       }), [xm, Qm, Xm, Om]), (0, Pm.jsx)(Pm.Fragment, {
-         children: Array.from({
-           length: Qm
-         }, ((mm, xm) => (0, Pm.jsx)("div", {
-           ref: mm => {
-             Ym.current[xm] = mm
-           },
-           className: "GemsBoughtFlyingGem",
-           children: (0, Pm.jsx)(Km.l, {})
-         }, xm)))
+       }))), [pU, aU]);
+       return (0, LU.jsx)(jU, {
+         note: aU("seasonPassCurrencies:smpLotteryOddsNote"),
+         groups: cU
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L161-L234` → after: `L901-L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR901) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L901-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L901-L909) · [Before (L161-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L161-L234)

```diff
-     var dm = Qm(5683);
-     const sm = 2600,
-       Gm = 1900,
-       fm = 260,
-       hm = 600,
-       Um = 600,
-       Nm = 600,
-       wm = new Set(["Escape", "Enter", " "]),
-       Im = 240,
-       Em = 250,
-       Bm = 580,
-       pm = 920,
-       lm = 1200,
-       Mm = [
-         [-90, 1],
-         [-150, .9],
- ... (58 more removed lines; see GitHub link above)
+     var tU = aU(6098),
+       JU = aU(2865),
+       yU = aU(2265),
+       kU = aU(5038),
+       oU = aU(2018),
+       gU = aU(7481),
+       mU = aU(40021),
+       wU = aU(5483),
+       OU = aU(4831);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L239` → after: `L913`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR913) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L913)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L913) · [Before (L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L239)

```diff
-         bought: Qm
+         reward: pU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L243-L259` → after: `L917-L934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L917-L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L917-L934) · [Before (L243-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L243-L259)

```diff
-       } = (0, nm.A)(), [Vm, Dm] = (0, am.useState)("load"), [Jm, Am] = (0, am.useState)(null), [Zm, Sm] = (0, am.useState)(!1), [Tm] = (0, am.useState)(gm.d), Wm = (0, am.useRef)(null), jm = (0, am.useRef)(null), qm = (0, am.useRef)(Vm);
-       qm.current = Vm;
-       const zm = null !== (xm = im[Qm.tier]) && void 0 !== xm ? xm : im[0],
-         Lm = em.b[Qm.tier],
-         Cm = Qm.bonus > 0 && null !== Qm.bonusTrack,
-         [Rm, Hm] = (0, am.useState)(Tm);
-       (0, Fm.e)(Rm ? "unseen" : null), (0, am.useEffect)((() => {
-         const mm = setTimeout((() => {
-           Hm(!0)
-         }), Em + 100);
-         return () => {
-           clearTimeout(mm)
-         }
-       }), []);
-       const mx = !Tm && void 0 !== Qm.heldInWallet,
-         xx = (0, am.useRef)(null),
- ... (1 more removed lines; see GitHub link above)
+       } = (0, hU.J)(), {
+         userContext: EU
+       } = (0, rU.d)(), cU = (0, OU.e)(), XU = EU.getOwnedCosmeticPacks(), dU = (0, vU.v)(pU);
+       if ("cosmetic" !== pU.kind || null === pU.pack || !XU.includes(pU.pack) || null === dU) return null;
+       const HU = pp(EU, XU, dU);
+       if (null === HU) return null;
+       const sU = 0 === HU.length;
+       return (0, LU.jsxs)(oU.c, {
+         className: "SeasonPassRewardPreviewEquip",
+         disabled: sU,
+         onClick: () => {
+           (0, mU.b)(EU, HU), cU()
+         },
+         children: [sU && (0, LU.jsx)(KU.d, {
+           name: "check"
+         }), aU(sU ? "seasonPass:equipped" : "seasonPass:equip")]
+ ... (2 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L261-L280` → after: `L936-L943`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR936) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L936-L943)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L936-L943) · [Before (L261-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L261-L280)

```diff
-       function Xx() {
-         var mm;
-         let xm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         if ("show" !== qm.current) return;
-         const Qm = mx ? function() {
-           for (const mm of um.e.getLandings(um.b))
-             if (om(mm)) return mm;
-           return null
-         }() : null;
-         if (mx && null === Qm && null === xx.current && !xm) return Sm(!0), void setTimeout((() => {
-           gx.current(!0)
-         }));
-         const am = null !== Qm && void 0 !== Qm ? Qm : mx ? xx.current : null,
-           Xm = null === (mm = Wm.current) || void 0 === mm ? void 0 : mm.getBoundingClientRect();
-         null !== am && void 0 !== Xm ? (ax(null === Qm), Am({
-           landing: am,
- ... (4 more removed lines; see GitHub link above)
+     function pp(UU, pU, aU) {
+       return 0 === Object.keys(aU.cosmetics).length ? null === aU.emote ? null : (0, wU.t)(UU).includes(aU.emote) ? [] : [
+         ["emote", (0, wU.i)(UU, aU.emote)]
+       ] : (0, wU.r)(UU, aU.cosmetics, pU)
+     }
+     var ap = aU(40507),
+       Ep = aU(40514),
+       cp = aU(6107);
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L282-L286` → after: `L945-L962`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR945) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L945-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L945-L962) · [Before (L282-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L282-L286)

```diff
-       function Ox() {
-         const mm = jm.current;
-         "fly" === qm.current ? (0, bm.j)(Qm) : "show" === qm.current && null !== mm && performance.now() - mm >= Nm && Xx()
-       }
-       const nx = (0, am.useRef)(Ox);
+     function Xp(UU) {
+       let {
+         reward: pU,
+         rewardKey: aU,
+         tileState: cU,
+         claiming: XU,
+         hasHyperRank: dU,
+         skipPrice: HU,
+         confirmedSkipPrice: sU,
+         boostChoice: DU,
+         onClaim: vU,
+         closePreview: AU,
+         reopenPreview: nU
+       } = UU;
+       const {
+         t: MU,
+ ... (2 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L288-L299` → after: `L964-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR964) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L964-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L964-L972) · [Before (L288-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L288-L299)

```diff
-       const gx = (0, am.useRef)(Xx);
-       gx.current = Xx, (0, am.useEffect)((() => {
-         const mm = document.activeElement;
-         mm instanceof HTMLElement && !mm.matches("input, textarea, [contenteditable]") && mm.blur();
-         const xm = mm => {
-           (wm.has(mm.key) || "Tab" === mm.key) && (mm.preventDefault(), mm.stopImmediatePropagation(), wm.has(mm.key) && !mm.repeat && nx.current())
-         };
-         return window.addEventListener("keydown", xm, {
-           capture: !0
-         }), () => {
-           window.removeEventListener("keydown", xm, {
-             capture: !0
+       const {
+         tier: FU
+       } = aU, PU = (0, cp.e)(pU);
+       (0, EU.useEffect)((() => (lU.current = !0, () => {
+         lU.current = !1
+       })), []), (0, EU.useEffect)((() => {
+         null === sU || qU.current || (qU.current = !0, rU(!0), (0, ap.g)(FU, sU).then((UU => {
+           lU.current ? (rU(!1), WU(UU)) : null !== UU && yU.k.showMessage({
+             translationKey: UU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L301-L363` → after: `L974-L1033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L974-L1033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L974-L1033) · [Before (L301-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L301-L363)

```diff
-         }
-       }), []);
-       const [Yx, vx] = (0, am.useState)(!1);
-       (0, am.useEffect)((() => {
-         let mm = !0;
-         const xm = () => {
-             mm && vx(!0)
-           },
-           Qm = setTimeout(xm, Um),
-           am = Wm.current;
-         am && am.decode().then(xm, xm);
-         for (const Xm of dm.d) Ym.soundManager.preload(Xm);
-         return () => {
-           mm = !1, clearTimeout(Qm)
-         }
-       }), []), (0, am.useEffect)((() => {
- ... (47 more removed lines; see GitHub link above)
+         })))
+       }), [sU, FU]);
+       const IU = async UU => {
+         AU();
+         const aU = await (0, ap.e)(MU, VU.code, pU, FU, UU);
+         nU(aU ? UU : null)
+       };
+       return (0, LU.jsxs)(LU.Fragment, {
+         children: [(0, LU.jsxs)("div", {
+           className: "SeasonPassRewardPreviewActions",
+           children: ["claimed" === cU && (0, LU.jsx)(Up, {
+             reward: pU
+           }), "claimable" === cU && (0, LU.jsx)(oU.j, {
+             loading: XU,
+             padDefaultFocus: !0,
+             onClick: () => {
+ ... (44 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L365-L368` → after: `L1035-L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1035-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1035-L1122) · [Before (L365-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L365-L368)

```diff
-           role: "dialog",
-           "aria-modal": "true",
-           "aria-label": Xm("gemsBought:label", {
-             amount: cx.toLocaleString()
+           children: [(0, LU.jsx)(gU.e, {}), MU("seasonPass:saveForLater")]
+         }), null !== TU && (0, LU.jsxs)("div", {
+           className: "SeasonPassRewardPreviewError SmallTextBold",
+           children: [(0, LU.jsx)(KU.d, {
+             name: "triangle-exclamation"
+           }), " ", MU(TU)]
+         })]
+       })
+     }
+     var dp = aU(5467),
+       Hp = aU(5829);
+     let sp = null;
+ 
+     function hp(UU, pU) {
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
+       Dp((0, LU.jsx)(np, {
+ ... (72 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L370-L373` → after: `L1124-L1168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1124-L1168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1124-L1168) · [Before (L370-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L370-L373)

```diff
-           children: [(0, Pm.jsx)("div", {
-             className: "GemsBoughtBackdrop",
-             onAnimationEnd: mm => {
-               mm.target === mm.currentTarget && Hm(!0)
+           style: null !== ZU.src ? {
+             "--previewGameArt": `url("${ZU.src}")`
+           } : void 0,
+           children: [null !== qU && (0, LU.jsx)("div", {
+             className: "SeasonPassRewardPreviewProfileEffect",
+             children: (0, LU.jsx)(CU.e, {
+               profileEffect: qU,
+               name: bU.getPlayerName(),
+               cosmetics: bU.getPlayerCosmetics()
+             })
+           }), null !== lU && (0, LU.jsx)(Vp, {
+             outfit: lU
+           }), null !== YU && (0, LU.jsx)(QU, {
+             tickets: YU
+           }), null === qU && null === lU && null === YU && (0, LU.jsx)("div", {
+             className: "SeasonPassRewardPreviewIcon",
+ ... (29 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L461-L464` → after: `L1238-L1241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1238-L1241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1238-L1241) · [Before (L461-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L461-L464)

```diff
-   39467: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       soundManager: () => um,
-       soundVolumes: () => Vm
+   40507: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => AU,
+       g: () => nU
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L466-L510` → after: `L1243-L1303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1243-L1303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1243-L1303) · [Before (L466-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L466-L510)

```diff
-     var am = Qm(14117),
-       Xm = Qm(8598),
-       Om = Qm(14109),
-       nm = Qm(39471),
-       gm = Qm(39491),
-       Ym = Qm(23),
-       cm = Qm(16),
-       Km = Qm(39477),
-       ym = Qm(14123),
-       em = Qm(14127),
-       Fm = Qm(14111),
-       bm = Qm(39485);
-     const Vm = {
-       gunHeadshot: .96,
-       bulletShellBounce: .18,
-       firstPersonReload: .24,
- ... (29 more removed lines; see GitHub link above)
+     aU(6273);
+     var EU = aU(76),
+       cU = aU(2038),
+       XU = aU(5559),
+       dU = aU(6076),
+       HU = aU(5414),
+       sU = aU(5647),
+       hU = aU(6098),
+       DU = aU(1455);
+ 
+     function vU(UU) {
+       let {
+         cancel: pU
+       } = UU;
+       const aU = null === (0, HU.d)();
+       return (0, EU.useEffect)((() => {
+ ... (45 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L512-L513` → after: `L1305-L1314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1305-L1314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1305-L1314) · [Before (L512-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L512-L513)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+       save(UU, pU) {
+         UU !== this.userContext && (this.sendHeld(), this.latestSend.clear(), this.unsaved.clear()), this.userContext = UU;
+         for (const [EU, cU] of pU) this.pending.set(EU, cU);
+         if (null !== this.timer) return;
+         const aU = this.lastSentAt + 1100 - Date.now();
+         aU <= 0 ? this.send(UU) : (this.timer = setTimeout((() => {
+           this.sendHeld()
+         }), aU), this.watchingVisibility || (this.watchingVisibility = !0, document.addEventListener("visibilitychange", (() => {
+           "hidden" === document.visibilityState && this.sendHeld()
+         }))))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L515-L516` → after: `L1316-L1317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1316-L1317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1316-L1317) · [Before (L515-L516)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L515-L516)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+       sendHeld() {
+         null !== this.timer && null !== this.userContext && (clearTimeout(this.timer), this.timer = null, this.send(this.userContext))
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L518-L520` → after: `L1319-L1347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1319-L1347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1319-L1347) · [Before (L518-L520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L518-L520)

```diff
-       unloadOnceIdle() {
-         (0, Om.i)(this._howl, (() => {
-           this._unloaded = !0
+       send(UU) {
+         const pU = Array.from(this.pending, (UU => {
+           let [pU, aU] = UU;
+           return {
+             rX: pU,
+             TX: aU
+           }
+         }));
+         this.pending.clear(), this.lastSentAt = Date.now();
+         const aU = ++this.sends;
+         for (const {
+             rX: cU
+           }
+           of pU) this.latestSend.set(cU, aU);
+         const EU = UU => {
+             for (const {
+ ... (13 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L523-L524` → after: `L1350-L1351`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1350-L1351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1350-L1351) · [Before (L523-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L523-L524)

```diff
-       setGlobalVolume(mm) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", mm), this._howl.volume(mm)
+       get sendCount() {
+         return this.sends
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L526-L531` → after: `L1353-L1354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1353-L1354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1353-L1354) · [Before (L526-L531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L526-L531)

```diff
-     }
-     const um = new class {
-       constructor() {
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
-           for (const xm of Object.values(this.stereoSounds)) xm.setGlobalVolume(mm)
-         }))
+       failedSince(UU) {
+         return [...this.unsaved.values()].some((pU => pU > UU))
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L533-L534` → after: `L1356-L1359`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1356-L1359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1356-L1359) · [Before (L533-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L533-L534)

```diff
-       play(mm, xm) {
-         return this.loadSound(this.stereoSounds, mm).play(xm)
+       whenSaved() {
+         return null === this.timer ? this.inFlight : new Promise((UU => {
+           this.heldWaiters.push(UU)
+         }))
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L536-L539` → after: `L1361-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1361-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1361-L1369) · [Before (L536-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L536-L539)

```diff
-       preload(mm) {
-         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
-         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
-         for (const Qm of xm) this.loadSound(this.stereoSounds, Qm)
+     };
+ 
+     function dU() {
+       const UU = XU.sendCount;
+       return {
+         whenSaved: async () => {
+           const pU = await XU.whenSaved();
+           return XU.failedSince(UU) ? "failed" : pU ? "saved" : "unsaved"
+         }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L541-L556` → after: `L1371-L1379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1371-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1371-L1379) · [Before (L541-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L541-L556)

```diff
-       preloadAtIdle(mm) {
-         let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : em.f;
-         const Qm = mm.filter((mm => !this.idlePreloads.has(mm)));
-         for (const Xm of Qm) this.idlePreloads.add(Xm);
-         const am = this.idlePreloadGeneration;
-         (0, ym.d)(Qm, {
-           ...xm,
-           bQ: () => am !== this.idlePreloadGeneration,
-           fetchFile: mm => {
-             this.idlePreloads.delete(mm);
-             try {
-               return this.preload(mm), Promise.resolve()
-             } catch (xm) {
-               return Promise.reject(xm)
-             }
-           }
+     }
+ 
+     function HU(UU, pU) {
+       for (const [aU, EU] of pU) UU.setPlayerCosmetics(aU, EU);
+       if (null === EU.gameBridge.latest("connectedGame").websocketUrl) XU.save(UU, pU);
+       else
+         for (const [aU, cU] of pU) EU.gameBridge.send("updateMyCosmetic", {
+           rX: aU,
+           TX: cU
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L558-L565` → after: `L1381-L1464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1381-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1381-L1464) · [Before (L558-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L558-L565)

```diff
-       }
-       loadSound(mm, xm) {
-         const Qm = mm[xm];
-         if (Qm) return Qm;
-         const Xm = this.makeSound(mm, xm);
-         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
-           var Om;
-           mm[nm] || this.makeSound(mm, nm)
+     }
+   },
+   40338: (UU, pU, aU) => {
+     aU.d(pU, {
+       e: () => AU,
+       i: () => dU,
+       l: () => vU,
+       o: () => hU,
+       s: () => sU
+     });
+     var EU = aU(153);
+     const cU = ["Wood Enchanting Table", "Stone Enchanting Table", "Iron Enchanting Table", "Gold Enchanting Table", "Diamond Enchanting Table"],
+       XU = {
+         Damage: {
+           translationKey: "enchantments:damageDescription"
+         },
+ ... (68 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L567-L572` → after: `L1466-L1471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1466-L1471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1466-L1471) · [Before (L567-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L567-L572)

```diff
-         return Xm
-       }
-       makeSound(mm, xm) {
-         (0, Fm.e)(xm);
-         const Qm = new Dm(xm, cm.e.get("soundVolume"));
-         return mm[xm] = Qm, Qm
+       };
+ 
+     function dU(UU) {
+       var pU;
+       return null !== (pU = XU[UU]) && void 0 !== pU ? pU : {
+         translationKey: ""
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L574-L575` → after: `L1473-L1562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1473-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1473-L1562) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L574-L575)

```diff
-       freeSoundsAfterGame() {
-         (0, bm.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+     }
+     const HU = {
+       "Wood Enchanting Table": [{
+         min: 1,
+         max: 2
+       }, {
+         min: 3,
+         max: 4
+       }, {
+         min: 5,
+         max: 6
+       }],
+       "Stone Enchanting Table": [{
+         min: 2,
+         max: 4
+       }, {
+ ... (74 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L577-L578` → after: `L1564-L1599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1564-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1564-L1599) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L577-L578)

```diff
-       freeSounds() {
-         for (const [mm, xm] of Object.entries(this.stereoSounds)) !Km.d.has((0, am.h)(mm)) && xm.loaded() && (xm.unloadOnceIdle(), delete this.stereoSounds[mm])
+     }
+ 
+     function vU(UU) {
+       const {
+         commonProb: pU,
+         uncommonProb: aU,
+         rareProb: EU,
+         epicProb: cU,
+         legendaryProb: XU
+       } = DU(UU);
+       return [{
+         item: "Tier 1",
+         weight: pU
+       }, {
+         item: "Tier 2",
+         weight: aU
+ ... (20 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/283.js` (Changed code · before: `L581` → after: `L1602-L1604`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7aR1602) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6d8690c15d62519149d5f880406f45f72e9bb4a88e611a34f81e4f52c77f0e7a) · [After (L1602-L1604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/283.js#L1602-L1604) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/283.js#L581)

```diff
-   }
+   },
+   40528: () => {},
+   40532: () => {}
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/284.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/284.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5)

#### 1. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L2)

```diff
- export const ids = [284];
+ export const ids = [284, 285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L4` → after: `L4-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L4-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L4-L465) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L4)

```diff
-   39467: (mm, xm, Qm) => {
+   40033: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       GemsBought: () => yU
+     });
+     var EU = aU(76),
+       cU = aU(1423),
+       XU = aU.n(cU),
+       dU = aU(1609),
+       HU = aU(3847),
+       sU = aU(40041),
+       hU = aU(7812),
+       DU = aU(5038),
+       vU = aU(5959),
+       AU = aU(4129),
+       nU = aU(4855),
+       MU = aU(5735),
+ ... (446 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L9-L20` → after: `L470-L481`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L470-L481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L470-L481) · [Before (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L9-L20)

```diff
-     var am = Qm(14117),
-       Xm = Qm(8598),
-       Om = Qm(14109),
-       nm = Qm(39471),
-       gm = Qm(39491),
-       Ym = Qm(23),
-       cm = Qm(16),
-       Km = Qm(39477),
-       ym = Qm(14123),
-       em = Qm(14127),
-       Fm = Qm(14111),
-       bm = Qm(39485);
+     var EU = aU(14390),
+       cU = aU(8734),
+       XU = aU(14382),
+       dU = aU(40043),
+       HU = aU(40056),
+       sU = aU(31),
+       hU = aU(28),
+       DU = aU(40048),
+       vU = aU(14398),
+       AU = aU(14401),
+       nU = aU(14385),
+       MU = aU(40052);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L30-L31` → after: `L491-L492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L491-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L491-L492) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L30-L31)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
-           src: [...(0, am.s)(mm).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new HU.i, this._volumeMultiplier.setMultiplierType("globalVolume", pU), this._howl = (0, dU.countDecodesAs)(new cU.Howl({
+           src: [...(0, EU.u)(UU).src],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L37-L38` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L498-L499) · [Before (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L37-L38)

```diff
-         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
-           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+         const pU = hU.e.get("soundOnFromAd") ? UU : 0,
+           aU = (0, XU.b)(this._howl, Math.min(1, pU * this._volumeMultiplier.getTotalMultipliedVal())),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L62` → after: `L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L523) · [Before (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L62)

```diff
-         (0, Om.i)(this._howl, (() => {
+         (0, XU.f)(this._howl, (() => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L72` → after: `L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L533) · [Before (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L72)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, sU.n.subscribe("appManagerUpdated|soundVolume", (UU => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L80-L81` → after: `L541-L542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L541-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L541-L542) · [Before (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L80-L81)

```diff
-         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
-         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
+         const pU = (0, EU.p)(UU) ? [UU] : (0, EU.x)(UU);
+         if (0 === pU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L89` → after: `L550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L550) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L89)

```diff
-         (0, ym.d)(Qm, {
+         (0, vU.c)(aU, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L91` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L552) · [Before (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L91)

```diff
-           bQ: () => am !== this.idlePreloadGeneration,
+           Fp: () => EU !== this.idlePreloadGeneration,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L106` → after: `L567`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R567) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L567) · [Before (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L106)

```diff
-         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
+         for (const dU of null !== (XU = (0, EU.r)(pU)) && void 0 !== XU ? XU : []) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/284.js` (Changed code · before: `L113` → after: `L574`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-aac11077e59a6285c70741b824c3bd948ae8cfca4eabfa0f7dadc4dd02f62ef5) · [After (L574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/284.js#L574) · [Before (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/284.js#L113)

```diff
-         (0, Fm.e)(xm);
+         (0, nU.h)(pU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/285.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/285.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L2)

```diff
- export const ids = [284, 285];
+ export const ids = [285];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L4-L1149` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L4) · [Before (L4-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L4-L1149)

```diff
-   42516: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       GiftOpening: () => gx
-     });
-     var am = Qm(54),
-       Xm = Qm(1349),
-       Om = Qm.n(Xm),
-       nm = Qm(1469),
-       gm = Qm(16),
-       Ym = Qm(1969),
-       cm = Qm(3804),
-       Km = Qm(7663),
-       ym = Qm(1934),
-       em = Qm(1835),
-       Fm = Qm(4998),
-       bm = Qm(3791),
- ... (1130 more removed lines; see GitHub link above)
+   40041: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1154-L1165` → after: `L9-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L9-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L9-L20) · [Before (L1154-L1165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L1154-L1165)

```diff
-     var am = Qm(14117),
-       Xm = Qm(8598),
-       Om = Qm(14109),
-       nm = Qm(39471),
-       gm = Qm(39491),
-       Ym = Qm(23),
-       cm = Qm(16),
-       Km = Qm(39477),
-       ym = Qm(14123),
-       em = Qm(14127),
-       Fm = Qm(14111),
-       bm = Qm(39485);
+     var EU = aU(14390),
+       cU = aU(8734),
+       XU = aU(14382),
+       dU = aU(40043),
+       HU = aU(40056),
+       sU = aU(31),
+       hU = aU(28),
+       DU = aU(40048),
+       vU = aU(14398),
+       AU = aU(14401),
+       nU = aU(14385),
+       MU = aU(40052);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1175-L1176` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L30-L31) · [Before (L1175-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L1175-L1176)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
-           src: [...(0, am.s)(mm).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new HU.i, this._volumeMultiplier.setMultiplierType("globalVolume", pU), this._howl = (0, dU.countDecodesAs)(new cU.Howl({
+           src: [...(0, EU.u)(UU).src],
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1182-L1183` → after: `L37-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L37-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L37-L38) · [Before (L1182-L1183)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L1182-L1183)

```diff
-         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
-           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+         const pU = hU.e.get("soundOnFromAd") ? UU : 0,
+           aU = (0, XU.b)(this._howl, Math.min(1, pU * this._volumeMultiplier.getTotalMultipliedVal())),
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1207` → after: `L62`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L62)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L62) · [Before (L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L1207)

```diff
-         (0, Om.i)(this._howl, (() => {
+         (0, XU.f)(this._howl, (() => {
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1217` → after: `L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L72) · [Before (L1217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L1217)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, sU.n.subscribe("appManagerUpdated|soundVolume", (UU => {
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1225-L1226` → after: `L80-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L80-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L80-L81) · [Before (L1225-L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L1225-L1226)

```diff
-         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
-         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
+         const pU = (0, EU.p)(UU) ? [UU] : (0, EU.x)(UU);
+         if (0 === pU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1234` → after: `L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L89) · [Before (L1234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L1234)

```diff
-         (0, ym.d)(Qm, {
+         (0, vU.c)(aU, {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1236` → after: `L91`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L91) · [Before (L1236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L1236)

```diff
-           bQ: () => am !== this.idlePreloadGeneration,
+           Fp: () => EU !== this.idlePreloadGeneration,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1251` → after: `L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L106) · [Before (L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L1251)

```diff
-         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
+         for (const dU of null !== (XU = (0, EU.r)(pU)) && void 0 !== XU ? XU : []) {
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/285.js` (Changed code · before: `L1258` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0bR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-fed0fcaea8892faf95ca06e82d3fc31782ac0ac6cf4b5866965f6dbe66a5ba0b) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/285.js#L113) · [Before (L1258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/285.js#L1258)

```diff
-         (0, Fm.e)(xm);
+         (0, nU.h)(pU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/286.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/286.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b)

#### 1. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L2)

```diff
- export const ids = [284, 286];
+ export const ids = [285, 286];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L4)

```diff
-   42534: (mm, xm, Qm) => {
+   43141: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L6-L7)

```diff
-       openTeamRace: () => rx,
-       showTeamRaceResult: () => dx
+       GiftOpening: () => vp
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L9-L10` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L8-L9) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L9-L10)

```diff
-     Qm(5567), Qm(39939), Qm(39941);
-     var am = Qm(1349),
+     var EU = aU(76),
+       cU = aU(1423),
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L12-L110` → after: `L11-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L11-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L11-L27) · [Before (L12-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L12-L110)

```diff
-       Om = Qm(54),
-       nm = Qm(1469),
-       gm = Qm(1805),
-       Ym = Qm(6015),
-       cm = Qm(39467),
-       Km = Qm(39441),
-       ym = Qm(5440),
-       em = Qm(4907),
-       Fm = Qm(1835),
-       bm = Qm(4068),
-       Vm = Qm(1934),
-       Dm = Qm(1577),
-       um = Qm(1394),
-       Pm = Qm(5355),
-       tm = Qm(5364),
-       Jm = Qm(5508),
- ... (83 more removed lines; see GitHub link above)
+       dU = aU(1609),
+       HU = aU(28),
+       sU = aU(2038),
+       hU = aU(3828),
+       DU = aU(7812),
+       vU = aU(2018),
+       AU = aU(1932),
+       nU = aU(5038),
+       MU = aU(3817),
+       KU = aU(3787),
+       VU = aU(1482),
+       bU = aU(4855),
+       CU = aU(1455);
+     const rU = {
+       festive: "\ud83c\udf84 \u26c4 \ud83c\udf81",
+       sweater: "\u2744"
+ ... (1 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L114` → after: `L31-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L31-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L31-L36) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L114)

```diff
-         race: xm
+         wrap: pU,
+         className: aU,
+         rootRef: EU,
+         bodyRef: cU,
+         lidRef: dU,
+         seamRef: HU
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L116-L127` → after: `L38-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L38-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L38-L41) · [Before (L116-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L116-L127)

```diff
-       const {
-         t: Qm
-       } = (0, nm.A)(), [am, gm] = xm.teams, Ym = lm(xm), cm = Ym[0], [Km, ym] = (0, Om.useState)(50);
-       return (0, Om.useEffect)((() => {
-         const mm = requestAnimationFrame((() => {
-           ym(cm)
-         }));
-         return () => {
-           cancelAnimationFrame(mm)
-         }
-       }), [cm]), (0, Am.jsxs)("div", {
-         className: "TeamRaceVersus",
+       const sU = rU[pU];
+       return (0, CU.jsxs)("div", {
+         className: XU()("GiftBox", `GiftBoxWrap_${pU}`, aU),
+         ref: EU,
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L129-L137` → after: `L43-L76`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L43-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L43-L76) · [Before (L129-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L129-L137)

```diff
-           className: "TeamRaceVersusTeams",
-           children: xm.teams.map(((mm, am) => {
-             let {
-               team: nm
-             } = mm;
-             return (0, Am.jsxs)(Om.Fragment, {
-               children: [1 === am && (0, Am.jsx)("div", {
-                 className: "TeamRaceVs",
-                 children: Qm("teamRace:vs")
+           className: "GiftBoxPlinth"
+         }), (0, CU.jsxs)("div", {
+           className: "GiftBoxBody",
+           ref: cU,
+           children: [(0, CU.jsxs)("div", {
+             className: "GiftBoxCube",
+             children: [(0, CU.jsxs)("div", {
+               className: "GiftBoxFace GiftBoxFront",
+               children: [sU && (0, CU.jsx)("span", {
+                 className: "GiftBoxPrint",
+                 children: sU
+               }), "blocks" === pU && (0, CU.jsxs)("svg", {
+                 className: "GiftBoxCracks",
+                 viewBox: "0 0 100 80",
+                 "aria-hidden": !0,
+                 children: [(0, CU.jsx)("polyline", {
+ ... (18 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L139-L141` → after: `L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR78) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L78) · [Before (L139-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L139-L141)

```diff
-                 className: Xm()("TeamRaceCrest", Bm(nm), {
-                   TeamRaceCrestOwn: nm === xm.own.team
-                 }),
+                 className: "GiftBoxBow",
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L143-L158` → after: `L80-L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L80-L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L80-L84) · [Before (L143-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L143-L158)

```diff
-                   className: "TeamRaceCrestEmblem",
-                   children: (0, Am.jsx)(Im.c, {
-                     team: nm,
-                     large: !0
-                   })
-                 }), (0, Am.jsxs)("div", {
-                   className: "TeamRaceCrestText",
-                   children: [(0, Am.jsx)("span", {
-                     className: "TeamRaceTeamName",
-                     children: Em(Qm, nm)
-                   }), (0, Am.jsx)("span", {
-                     className: "TeamRaceShare",
-                     children: Qm("teamRace:share", {
-                       share: Ym[am]
-                     })
-                   })]
+                   className: "GiftBoxBowLoop GiftBoxBowLeft"
+                 }), (0, CU.jsx)("div", {
+                   className: "GiftBoxBowLoop GiftBoxBowRight"
+                 }), (0, CU.jsx)("div", {
+                   className: "GiftBoxBowKnot"
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L161-L176` → after: `L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR87) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L87) · [Before (L161-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L161-L176)

```diff
-             }, nm)
-           }))
-         }), (0, Am.jsxs)("div", {
-           className: Xm()("TeamRaceTugBar", Bm(gm.team)),
-           role: "img",
-           "aria-label": Qm("teamRace:sharesA11y", {
-             first: Em(Qm, am.team),
-             firstShare: Ym[0],
-             second: Em(Qm, gm.team),
-             secondShare: Ym[1]
-           }),
-           children: [(0, Am.jsx)("div", {
-             className: Xm()("TeamRaceTugFill", Bm(am.team)),
-             style: {
-               transform: `scaleX(${Km/100})`
-             }
+             })]
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L178-L181` → after: `L89-L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L89-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L89-L90) · [Before (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L178-L181)

```diff
-             className: "TeamRaceTugEdge",
-             style: {
-               transform: `translateX(${Km}%)`
-             }
+             className: "GiftBoxSeam",
+             ref: HU
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L186-L209` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L95-L97) · [Before (L186-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L186-L209)

```diff
-     const im = "nova",
-       Wm = "hands_0";
- 
-     function jm(mm) {
-       var xm;
-       return null !== (xm = mm.hyperPack) && void 0 !== xm ? xm : null
-     }
- 
-     function qm(mm, xm) {
-       return "gloves" === xm ? {
-         pack: jm(mm),
-         cut: !1
-       } : "boots" === xm && null !== mm.restPack ? {
-         pack: mm.restPack,
-         cut: !1
-       } : {
- ... (8 more removed lines; see GitHub link above)
+     var fU = aU(7581),
+       WU = aU(5997),
+       qU = aU(4937);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L212-L226` → after: `L100-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L100-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L100-L109) · [Before (L212-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L212-L226)

```diff
-       var Qm, am;
-       if ("gloves" === xm) {
-         var Xm, Om;
-         const xm = jm(mm);
-         return null !== (Xm = null === xm ? null : null === (Om = (0, Ym.j)(xm)) || void 0 === Om ? void 0 : Om.cosmetics) && void 0 !== Xm ? Xm : {
-           hands: Wm
-         }
-       }
-       const {
-         pack: nm,
-         cut: gm
-       } = qm(mm, xm), cm = null !== (Qm = null === nm ? null : null === (am = (0, Ym.j)(nm)) || void 0 === am ? void 0 : am.cosmetics) && void 0 !== Qm ? Qm : dm.d[im].cosmetics;
-       return gm ? {
-         shoes: cm.shoes
-       } : cm
+       const [aU] = pU.cosmeticPacks;
+       return void 0 !== aU ? (0, qU.h)(aU) : pU.superDays > 0 ? UU("paymentHistory:superRankDays", {
+         count: pU.superDays
+       }) : pU.hyperDays > 0 ? UU("paymentHistory:hyperRankDays", {
+         count: pU.hyperDays
+       }) : void 0 !== pU.seasonPassLevel ? UU("paymentHistory:seasonPassLevel", {
+         level: pU.seasonPassLevel
+       }) : UU("paymentHistory:premiumCurrency", {
+         count: pU.premiumCurrency
+       })
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L230-L236` → after: `L113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L113) · [Before (L230-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L230-L236)

```diff
-       var xm;
-       let {
-         prizes: Qm,
-         piece: am,
-         className: Om,
-         onOpen: gm
-       } = mm;
+       var pU, aU;
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L239-L264` → after: `L116-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L116-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L116-L119) · [Before (L239-L264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L239-L264)

```diff
-       } = (0, nm.A)(), {
-         pack: cm,
-         cut: Km
-       } = qm(Qm, am), ym = "gloves" === am ? function(mm) {
-         var xm, Qm;
-         const am = jm(mm);
-         return null !== (xm = null !== (Qm = null === am ? null : (0, Gm.b)(am)) && void 0 !== Qm ? Qm : (0, Gm.e)("hands", Wm)) && void 0 !== xm ? xm : (0, Nm.h)(im)
-       }(Qm) : null !== (xm = null === cm ? null : (0, Gm.b)(cm)) && void 0 !== xm ? xm : (0, Nm.h)(im), em = Xm()("TeamRaceArt", Om, {
-         TeamRaceArtFeet: Km
-       }), bm = (0, Am.jsx)("img", {
-         src: ym,
-         alt: "",
-         draggable: !1
-       });
-       return void 0 === gm ? (0, Am.jsx)("div", {
-         className: em,
- ... (10 more removed lines; see GitHub link above)
+       } = (0, dU.J)(), cU = (0, WU.g)(null !== (pU = UU.message) && void 0 !== pU ? pU : "");
+       return null === cU ? null : EU(cU.key, {
+         name: UU.recipientName,
+         tier: null !== (aU = UU.tierLabel) && void 0 !== aU ? aU : ""
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L285-L316` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L125-L126) · [Before (L285-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L285-L316)

```diff
-         prizes: xm,
-         piece: Qm,
-         name: am
-       } = mm;
-       const Xm = Rm(xm, Qm);
-       return (0, Am.jsx)("div", {
-         className: "TeamRaceArt TeamRaceHeroArt TeamRaceHeroWorn",
-         role: "img",
-         "aria-label": am,
-         children: (0, Am.jsx)(Um.e, {
-           outfit: Xm,
-           fallback: (0, Am.jsx)(Cm, {
-             prizes: xm,
-             piece: Qm,
-             className: "TeamRaceHeroWornFallback"
-           })
- ... (16 more removed lines; see GitHub link above)
+         gift: pU,
+         shown: aU
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L320-L323` → after: `L130-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L130-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L130-L133) · [Before (L320-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L320-L323)

```diff
-       } = (0, nm.A)(), ym = (0, Om.useRef)(null);
-       return (0, wm.c)(ym), (0, Am.jsxs)("div", {
-         className: Xm()("TeamRaceHero", {
-           TeamRaceHeroReveal: am
+       } = (0, dU.J)(), cU = RU(pU);
+       return (0, CU.jsxs)("div", {
+         className: XU()("GiftOpeningCard", {
+           GiftOpeningCardShown: aU
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L326-L342` → after: `L136-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR136) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L136-L139) · [Before (L326-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L326-L342)

```diff
-           ref: ym,
-           className: "TeamRaceRays",
-           "aria-hidden": !0
-         }), am && (0, Am.jsx)(Qx, {}), am && mx(xm, Qm) ? (0, Am.jsx)(Hm, {
-           prizes: xm,
-           piece: Qm,
-           name: Ym
-         }) : (0, Am.jsx)(Cm, {
-           prizes: xm,
-           piece: Qm,
-           className: "TeamRaceHeroArt",
-           onOpen: gm
-         }), zm(xm, Qm) && (0, Am.jsx)("div", {
-           className: "TeamRaceArtComing SmallTextBold",
-           children: Km("teamRace:artComingSoon")
-         }), void 0 !== cm && (0, Am.jsx)("div", {
- ... (1 more removed lines; see GitHub link above)
+           className: "GiftOpeningItem SmallTextBold",
+           children: lU(EU, pU.items)
+         }), null !== cU && (0, CU.jsx)("div", {
+           className: "GiftOpeningCardMessage SmallTextLight",
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L364` → after: `L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L150) · [Before (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L364)

```diff
-         team: xm
+         gift: pU
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L366-L373` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L152-L155) · [Before (L366-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L366-L373)

```diff
-       const {
-         t: Qm
-       } = (0, nm.A)();
-       return (0, Am.jsxs)("span", {
-         className: Xm()("TeamRaceBadge", Bm(xm)),
-         children: [(0, Am.jsx)(Fm.d, {
-           name: "award"
-         }), Qm("teamRace:profileBadge")]
+       const aU = RU(pU);
+       return null === aU ? null : (0, CU.jsx)("div", {
+         className: "GiftOpeningIntroMessage SmallTextLight",
+         children: `"${aU}"`
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L394-L396` → after: `L161-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L161-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L161-L165) · [Before (L394-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L394-L396)

```diff
-         labelKey: xm,
-         gems: Qm,
-         options: am
+         gift: pU,
+         preview: aU,
+         analyticsValue: EU,
+         onReplay: cU,
+         onClose: XU
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L400-L451` → after: `L169-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L169-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L169-L189) · [Before (L400-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L400-L451)

```diff
-       } = (0, nm.A)(), [Om, gm = ""] = Xm(xm, {
-         ...am,
-         gems: nx
-       }).split(nx).map((mm => mm.replace(/^ | $/g, "\xa0")));
-       return (0, Am.jsxs)(Am.Fragment, {
-         children: [Om, void 0 === Qm ? (0, Am.jsx)(fm.l, {}) : (0, Am.jsx)(fm.j, {
-           amount: Qm
-         }), gm]
-       })
-     }
- 
-     function Yx(mm, xm) {
-       return null !== xm && xm <= mm.topPlaces ? "top" : null !== xm && xm <= mm.prizePlaces ? "skin" : "rest"
-     }
- 
-     function vx(mm) {
- ... (36 more removed lines; see GitHub link above)
+       } = (0, dU.J)(), {
+         gameState: DU
+       } = (0, HU.o)(["gameState"]), nU = !aU && pU.items.cosmeticPacks.length > 0 && !(0, HU.h)(DU);
+       return (0, CU.jsxs)("div", {
+         className: "GiftOpeningButtons",
+         children: [aU && (0, CU.jsxs)(vU.c, {
+           className: "GiftOpeningButton",
+           touchPressOn: "pointerup",
+           onClick: cU,
+           children: [(0, CU.jsx)(AU.d, {
+             name: "rotate-right"
+           }), " ", hU("giftOpening:replay")]
+         }), nU && (0, CU.jsx)(vU.c, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !0,
+           touchPressOn: "pointerup",
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L453-L518` → after: `L191-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L191-L197) · [Before (L453-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L453-L518)

```diff
-           children: (0, Am.jsxs)("div", {
-             className: "TeamRaceHeroLabel SmallTextBold",
-             children: [(0, Am.jsx)(Im.c, {
-               team: Xm
-             }), " ", gm("teamRace:ifTeamWins", {
-               team: cm
-             })]
-           })
-         }), (0, Am.jsx)("div", {
-           className: "TeamRaceTiers",
-           children: em.map((mm => {
-             let {
-               piece: xm,
-               title: Qm
-             } = mm;
-             return (0, Am.jsx)(cx, {
- ... (50 more removed lines; see GitHub link above)
+           children: hU("general:customize")
+         }), (0, CU.jsx)(vU.c, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !nU,
+           touchPressOn: "pointerup",
+           onClick: XU,
+           children: hU(aU ? "giftOpening:back" : "giftOpening:done")
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L523-L566` → after: `L219-L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR219) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L219-L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L219-L220) · [Before (L523-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L523-L566)

```diff
-     function Kx(mm) {
-       var xm;
-       let {
-         race: Qm,
-         close: am
-       } = mm;
-       (0, om.usePurchasesAllowed)(), (0, Tm.h)();
-       const Xm = null !== (xm = Qm.hyperBonus) && void 0 !== xm ? xm : null;
-       return null === Xm || Zm(Qm) ? null : Xm.subscribed ? (0, Am.jsx)("div", {
-         className: "TeamRaceHyperLine",
-         children: (0, Am.jsx)(gx, {
-           labelKey: "teamRace:hyperYours",
-           gems: Xm.dailySuperGems
-         })
-       }) : (0, Sm.m)() && (0, om.subscriptionsSold)() ? (0, Am.jsx)(rm.e, {
-         className: "HyperRankOneOff TeamRaceHyperLine",
- ... (28 more removed lines; see GitHub link above)
+     function uU(UU, pU) {
+       return "sting" === UU ? xU[pU] : zU[UU]
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L573-L630` → after: `L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L224) · [Before (L573-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L573-L630)

```diff
-       let {
-         race: xm,
-         team: Qm,
-         piece: am,
-         back: Om
-       } = mm;
-       const {
-         t: gm
-       } = (0, nm.A)(), Ym = xm.prizes[Qm], cm = Em(gm, Qm), Km = Rm(Ym, am), ym = (0, sm.k)(Ym), em = am === (ym ? "skin" : "boots");
-       return (0, Am.jsxs)("div", {
-         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
-         children: [(0, Am.jsx)(Dm.c, {
-           children: Ox(gm, Ym, am)
-         }), (0, Am.jsxs)("div", {
-           className: "TeamRacePrizeDetailStage",
-           children: [(0, Am.jsx)(Um.e, {
- ... (42 more removed lines; see GitHub link above)
+       for (const pU of ["wobble", "pop", "sparkle", "sting"]) ZU.soundManager.preload(uU(pU, UU))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L634-L640` → after: `L228-L292`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L228-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L228-L292) · [Before (L634-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L634-L640)

```diff
-       const [Qm, am] = (0, Om.useState)(null);
-       return [null === Qm ? null : (0, Am.jsx)(Vx, {
-         race: mm,
-         team: Qm.team,
-         piece: Qm.piece,
-         back: () => {
-           am(null)
+       let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       try {
+         ZU.soundManager.play(uU(UU, pU), BU[UU]).rate(Math.pow(2, 2 * aU / 12))
+       } catch (EU) {
+         console.warn("[gift-opening] a sound failed to play", EU)
+       }
+     }
+     const LU = "cubic-bezier(0.22, 1, 0.36, 1)";
+     class GU {
+       constructor(UU, pU) {
+         this.parts = UU, this.options = pU, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
+       }
+       setPhase(UU) {
+         this.phase = UU, this.options.onPhase(UU)
+       }
+       at(UU, pU) {
+ ... (49 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L642-L647` → after: `L294-L555`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR294) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L294-L555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L294-L555) · [Before (L642-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L642-L647)

```diff
-       }), function(mm) {
-         am({
-           team: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xm,
-           piece: mm
-         })
-       }]
+       }
+       openQuietly() {
+         this.setPhase("reveal"), this.markOpened(), this.animate(this.parts.body, [{
+           opacity: 1
+         }, {
+           opacity: 0
+         }], {
+           duration: 300
+         }), this.animate(this.parts.character, [{
+           opacity: 0,
+           transform: "scale(0.95)"
+         }, {
+           opacity: 1,
+           transform: "none"
+         }], {
+           duration: 300
+ ... (246 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L651-L675` → after: `L605-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L605-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L605-L609) · [Before (L651-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L651-L675)

```diff
-       let {
-         race: xm
-       } = mm;
-       const {
-         t: Qm
-       } = (0, nm.A)(), {
-         team: am,
-         place: Xm,
-         prizeCutoff: Om,
-         superGems: gm
-       } = xm.own, Ym = Em(Qm, am);
-       if (null !== xm.result) return null;
-       if (gm > 0 && "rest" !== Yx(xm, Xm) || null === Om) return null;
-       const cm = Math.max(Om - gm + 1, 1);
-       return (0, Am.jsx)("span", {
-         className: "TeamRaceStanding",
- ... (9 more removed lines; see GitHub link above)
+       const pU = jU[UU];
+       return {
+         ...pU,
+         burstAt: pU.chargeMs + pU.hitStopMs
+       }
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L677-L678` → after: `L611-L615`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L611-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L611-L615) · [Before (L677-L678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L677-L678)

```diff
-     const Px = -1,
-       tx = ["gold", "silver", "bronze"];
+     const QU = {
+       1: "#5ab8ff",
+       2: "#b673ff",
+       3: "#ffc83d"
+     };
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L681-L790` → after: `L618-L620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L618-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L618-L620) · [Before (L681-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L681-L790)

```diff
-       let {
-         race: xm,
-         team: Qm,
-         row: am,
-         rowKey: Om,
-         open: gm,
-         toggle: Ym,
-         openPrize: cm,
-         rowRef: Km
-       } = mm;
-       const {
-         t: ym
-       } = (0, nm.A)(), {
-         place: em,
-         superGems: bm,
-         isOwn: Vm,
- ... (94 more removed lines; see GitHub link above)
+       var pU;
+       const aU = SU.f.find((pU => pU.id === UU));
+       return null !== (pU = null === aU || void 0 === aU ? void 0 : aU.id) && void 0 !== pU ? pU : "classic"
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L793-L880` → after: `L623-L630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L623-L630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L623-L630) · [Before (L793-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L793-L880)

```diff
-     function Ax(mm) {
-       let {
-         race: xm,
-         teamState: Qm,
-         share: am,
-         lists: gm,
-         shown: Ym,
-         openPrize: cm,
-         openKey: Km,
-         setOpenKey: ym,
-         scrollMemory: em
-       } = mm;
-       const {
-         t: Fm
-       } = (0, nm.A)(), {
-         team: bm,
- ... (72 more removed lines; see GitHub link above)
+     function JU(UU, pU, aU) {
+       const EU = document.createElement("canvas"),
+         cU = Math.ceil(UU * pU);
+       EU.width = cU, EU.height = cU;
+       const XU = EU.getContext("2d");
+       return XU && aU(XU, cU), {
+         image: EU
+       }
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L883-L950` → after: `L633-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L633-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L633-L636) · [Before (L883-L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L883-L950)

```diff
-     function Zx(mm) {
-       let {
-         race: xm,
-         lists: Qm
-       } = mm;
-       const {
-         t: am
-       } = (0, nm.A)(), [gm, Ym] = (0, Om.useState)(xm.own.team), [cm, Km] = Dx(xm, xm.own.team), [ym, em] = (0, Om.useState)({
-         sun: null,
-         moon: null
-       }), Fm = (mm, xm) => {
-         em((Qm => ({
-           ...Qm,
-           [mm]: xm
-         })))
-       }, bm = (0, Om.useRef)({
- ... (52 more removed lines; see GitHub link above)
+     function yU(UU, pU) {
+       return JU(16, pU, ((pU, aU) => {
+         pU.fillStyle = UU, pU.fillRect(.3 * aU, 0, .4 * aU, aU)
+       }))
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L955-L958` → after: `L639-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR639) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L639-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L639-L642) · [Before (L955-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L955-L958)

```diff
-     function Sx(mm) {
-       (0, Om.useEffect)((() => {
-         mm && cm.soundManager.play("exp_levelup", .6)
-       }), [mm])
+     function kU(UU, pU, aU) {
+       return JU(14, aU, ((aU, EU) => {
+         aU.fillStyle = pU, aU.fillRect(0, 0, EU, EU), aU.fillStyle = UU, aU.fillRect(0, 0, EU, .35 * EU)
+       }))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L961-L969` → after: `L645-L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L645-L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L645-L655) · [Before (L961-L969)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L961-L969)

```diff
-     function Tx(mm) {
-       let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       gm.NotificationProvider.showCustomPopup({
-         body: mm,
-         middleScreenPopupClassName: Xm()("PremiumCurrencyPurchasePopup TeamRacePopup", {
-           TeamRacePopupWide: xm
-         }),
-         unlockPointerKey: "teamRace"
-       })
+     function oU(UU, pU) {
+       return JU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 20, pU, ((pU, aU) => {
+         const EU = aU / 2;
+         pU.fillStyle = UU, pU.beginPath();
+         for (let UU = 0; UU < 10; UU++) {
+           const aU = UU % 2 === 0 ? EU : .45 * EU,
+             cU = -Math.PI / 2 + UU * Math.PI / 5;
+           pU.lineTo(EU + Math.cos(cU) * aU, EU + Math.sin(cU) * aU)
+         }
+         pU.closePath(), pU.fill()
+       }))
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L973-L976` → after: `L659-L662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L659-L662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L659-L662) · [Before (L973-L976)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L973-L976)

```diff
-       null !== mm.result ? ((0, kx.f)("result", mm.raceId, xm), dx(mm, mm.result, !0)) : (0, kx.e)("intro", mm.raceId, xm) ? sx(mm) : ((0, kx.f)("intro", mm.raceId, xm), Tx((xm => (0, Am.jsx)(fx, {
-         race: mm,
-         close: xm
-       }))))
+       return JU(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, pU, ((pU, aU) => {
+         const EU = pU.createRadialGradient(aU / 2, aU / 2, 0, aU / 2, aU / 2, aU / 2);
+         EU.addColorStop(0, "rgba(255,255,255,1)"), EU.addColorStop(.25, UU), EU.addColorStop(1, "rgba(0,0,0,0)"), pU.fillStyle = EU, pU.fillRect(0, 0, aU, aU)
+       }))
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L980-L986` → after: `L666-L668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L666-L668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L666-L668) · [Before (L980-L986)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L980-L986)

```diff
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       Tx((am => (0, Am.jsx)(Ix, {
-         race: mm,
-         result: xm,
-         close: am,
-         sting: Qm
-       })))
+       return JU(26, pU, ((pU, aU) => {
+         pU.font = `${Math.round(.8*aU)}px sans-serif`, pU.textAlign = "center", pU.textBaseline = "middle", pU.fillText(UU, aU / 2, aU / 2 + .05 * aU)
+       }))
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L990-L993` → after: `L712-L713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L712-L713) · [Before (L990-L993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L990-L993)

```diff
-       Tx((xm => (0, Am.jsx)(Nx, {
-         opened: mm,
-         close: xm
-       })))
+       let [pU, aU] = UU;
+       return pU + Math.random() * (aU - pU)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L997-L1005` → after: `L717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR717) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L717) · [Before (L997-L1005)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L997-L1005)

```diff
-       let {
-         opened: xm
-       } = mm;
-       const Qm = (0, ox.c)(!0, !0),
-         am = "loaded" === Qm.status && Qm.race.raceId === xm.raceId;
-       return (0, Am.jsx)(Zx, {
-         race: am ? Qm.race : xm,
-         lists: am ? "loaded" : "loading" === Qm.status ? "loading" : "error"
-       })
+       return UU[Math.floor(Math.random() * UU.length)]
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1007-L1051` → after: `L719-L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L719-L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L719-L777) · [Before (L1007-L1051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1007-L1051)

```diff
- 
-     function fx(mm) {
-       let {
-         race: xm,
-         close: Qm
-       } = mm;
-       const {
-         t: am,
-         selectedLanguage: Om
-       } = (0, nm.A)(), gm = xm.own.team, Ym = Em(am, gm), [cm, Km] = Dx(xm, gm);
-       if (Sx(!0), null !== cm) return cm;
-       const ym = mm => (0, nm.f)(Om.code, "teamRace:dates", mm, {
-         day: "numeric",
-         month: "short"
-       });
-       return (0, Am.jsxs)("div", {
- ... (29 more removed lines; see GitHub link above)
+     class ap {
+       constructor(UU, pU) {
+         var aU, EU, cU;
+         this.canvas = UU, this.options = pU, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
+           const pU = Math.min(UU - this.lastAt, 50);
+           this.lastAt = UU, this.spawnLingering(pU), this.step(pU), this.draw();
+           const aU = UU < this.embersUntil || UU < this.rainUntil;
+           this.frame = this.particles.length > 0 || aU ? requestAnimationFrame(this.rA) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
+         }, this.context = UU.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, pU.phone ? 1.5 : 2), this.sprites = (aU = pU.wrap, EU = QU[pU.tier], cU = this.scale, {
+           burst: wU[aU](cU),
+           spark: gU(EU, cU),
+           rain: [oU("#ffc83d", cU, 16), yU("#ffc83d", cU), yU("#fff1b8", cU)]
+         }), this.resize()
+       }
+       resize() {
+         const {
+ ... (43 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1053-L1056` → after: `L779-L798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L779-L798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L779-L798) · [Before (L1053-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1053-L1056)

```diff
-         }), (0, Am.jsx)("div", {
-           className: "TeamRaceLine",
-           children: am("teamRace:howItScores", {
-             team: Ym
+         }
+       }
+       burst(UU, pU, aU, EU) {
+         const cU = OU[this.options.wrap];
+         for (let XU = 0; XU < this.count(aU); XU++) {
+           const aU = -Math.PI / 2 + (Math.random() - .5) * Math.PI * 1.5,
+             XU = Up(cU.speed);
+           this.add({
+             sprite: pp(this.sprites.burst),
+             x: UU + 30 * (Math.random() - .5),
+             y: pU,
+             qP: Math.cos(aU) * XU,
+             mF: Math.sin(aU) * XU,
+             gravity: cU.gravity,
+             drag: cU.drag,
+             spin: 14 * (Math.random() - .5),
+ ... (4 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1058-L1069` → after: `L800-L814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L800-L814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L800-L814) · [Before (L1058-L1069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1058-L1069)

```diff
-         }), (0, Am.jsx)(vx, {
-           race: xm,
-           team: gm,
-           openPrize: Km
-         }), (0, Am.jsx)("div", {
-           className: "TeamRaceActions",
-           children: (0, Am.jsx)(Vm.l, {
-             className: "TeamRaceAction",
-             onClick: () => {
-               Qm(), sx(xm)
-             },
-             children: am("teamRace:letsGo")
+         }
+         for (let XU = 0; XU < this.count(16 + 8 * this.options.tier); XU++) {
+           const aU = Math.random() * Math.PI * 2,
+             EU = Up([300, 900]);
+           this.add({
+             sprite: this.sprites.spark,
+             x: UU,
+             y: pU,
+             qP: Math.cos(aU) * EU,
+             mF: Math.sin(aU) * EU,
+             gravity: 200,
+             drag: .05,
+             size: Up([.4, .9]),
+             lifeMs: Up([350, 700]),
+             additive: !0
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1071-L1072` → after: `L816-L897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR816) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L816-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L816-L897) · [Before (L1071-L1072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1071-L1072)

```diff
-         })]
-       })
+         }
+       }
+       linger(UU, pU, aU) {
+         const EU = performance.now();
+         this.embersX = UU, this.embersUntil = EU + pU, this.rainUntil = aU ? EU + Math.min(pU, 1800) : 0, this.wake()
+       }
+       spawnLingering(UU) {
+         const {
+           clientWidth: pU,
+           clientHeight: aU
+         } = this.canvas, EU = performance.now(), cU = (EU < this.embersUntil ? this.count(14) : 0) + (EU < this.rainUntil ? this.count(50) : 0);
+         for (this.spawnCarry += cU * UU / 1e3; this.spawnCarry >= 1;) this.spawnCarry--, EU < this.rainUntil && Math.random() < .75 ? this.add({
+           sprite: pp(this.sprites.rain),
+           x: Math.random() * pU,
+           y: -20,
+           qP: 60 * (Math.random() - .5),
+ ... (66 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1075-L1096` → after: `L904-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR904) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L904-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L904-L918) · [Before (L1075-L1096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1075-L1096)

```diff
-     function hx(mm) {
-       let {
-         race: xm,
-         close: Qm,
-         from: am
-       } = mm;
-       const {
-         t: Xm
-       } = (0, nm.A)();
-       return (0, Am.jsxs)(Vm._, {
-         className: "TeamRaceLeaderboardLink",
-         analyticsClick: {
-           id: "team_race.leaderboard",
-           value: am
-         },
-         onClick: () => {
- ... (6 more removed lines; see GitHub link above)
+     function Hp(UU, pU) {
+       const [aU] = UU.cosmeticPacks;
+       let EU = null;
+       if ((0, Ep.f)(UU) ? EU = "rank" : void 0 === aU && UU.premiumCurrency > 0 && (EU = "gems"), void 0 === aU) return {
+         cosmetics: pU,
+         badge: EU
+       };
+       const cU = (0, cp.e)(aU),
+         XU = void 0 === cU ? void 0 : Xp.c[cU];
+       if (void 0 !== XU) return {
+         cosmetics: XU.cosmetics,
+         badge: EU
+       };
+       const dU = {
+           ...pU
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1098-L1199` → after: `L920-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L920-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L920-L928) · [Before (L1098-L1199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1098-L1199)

```diff
-         children: [(0, Am.jsx)(Fm.d, {
-           name: "ranking-star"
-         }), " ", Xm("teamRace:leaderboard")]
-       })
-     }
- 
-     function Ux(mm) {
-       let {
-         race: xm,
-         close: Qm
-       } = mm;
-       const {
-         t: am
-       } = (0, nm.A)(), {
-         team: Om,
-         superGems: gm,
- ... (86 more removed lines; see GitHub link above)
+         HU = new Set;
+       for (const sU of (0, dp.j)(aU)) {
+         const [UU, pU] = sU.split("|");
+         HU.has(UU) || (HU.add(UU), dU[UU] = pU)
+       }
+       return {
+         cosmetics: dU,
+         badge: EU
+       }
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1203-L1227` → after: `L934-L941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR934) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L934-L941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L934-L941) · [Before (L1203-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1203-L1227)

```diff
-       let {
-         race: xm,
-         result: Qm,
-         className: am
-       } = mm;
-       const {
-         t: Om
-       } = (0, nm.A)(), {
-         team: gm,
-         superGems: Ym,
-         place: cm
-       } = xm.own, Km = !(Qm.winningTeam === gm ? "top" === Qm.ownPrize || "skin" === Qm.ownPrize : "rest" === Qm.ownPrize) && null !== cm && cm <= xm.prizePlaces, ym = null !== cm && !Km;
-       return (0, Am.jsxs)("span", {
-         className: Xm()("TeamRaceFinalScore", am, Bm(gm)),
-         children: [(0, Am.jsx)(gx, {
-           labelKey: "teamRace:yourScore",
- ... (9 more removed lines; see GitHub link above)
+       if (UU.frameMs.length < 10) return;
+       const pU = [...UU.frameMs].sort(((UU, pU) => UU - pU)),
+         aU = {
+           frames: pU.length,
+           medianFps: Math.round(1e3 / Math.max(pU[Math.floor(pU.length / 2)], 1)),
+           p95FrameMs: Math.round(pU[Math.floor(.95 * pU.length)])
+         };
+       window.giftOpeningFrames = aU, console.info("[gift-opening] frames", aU)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1232-L1235` → after: `L946`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L946) · [Before (L1232-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1232-L1235)

```diff
-         race: xm,
-         result: Qm,
-         close: am,
-         sting: Om
+         request: pU
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1239-L1246` → after: `L950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR950) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L950) · [Before (L1239-L1246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1239-L1246)

```diff
-       } = (0, nm.A)(), {
-         winningTeam: cm,
-         ownPrize: bm,
-         restPrizeTo: Pm
-       } = Qm, {
-         team: tm,
-         superGems: Jm
-       } = xm.own, Zm = cm === tm, km = xm.prizes[tm], om = Em(gm, tm), Sm = Xx(null !== bm && void 0 !== bm ? bm : "skin", km), Tm = Ox(gm, km, Sm), rm = null === bm ? null : "boots" === Sm ? km.restPack : km.topPack, dm = Zm && "rest" === bm && !0 === Qm.ownHyperPiece, {
+       } = (0, dU.J)(), {
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1248-L1262` → after: `L952-L1067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L952-L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L952-L1067) · [Before (L1248-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1248-L1262)

```diff
-       } = (0, um.d)(), [Gm, fm] = Dx(xm, tm);
-       return Sx(Om && null !== bm), null !== Gm ? Gm : (0, Am.jsxs)("div", {
-         className: Xm()("PremiumCurrencyPurchase TeamRace", {
-           TeamRaceLost: !Zm
-         }),
-         children: [(0, Am.jsx)(Dm.c, {
-           children: (0, Am.jsxs)("div", {
-             className: Xm()("TeamRaceOwnTeam TeamRaceResultTitle", Bm(cm)),
-             children: [Zm && (0, Am.jsxs)(Am.Fragment, {
-               children: [(0, Am.jsx)(Fm.d, {
-                 name: "trophy"
-               }), " ", gm("teamRace:won", {
-                 team: om
-               })]
-             }), !Zm && (0, Am.jsxs)(Am.Fragment, {
+       } = (0, VU.d)(), {
+         gift: rU,
+         preview: WU
+       } = pU, {
+         isTouchScreen: qU
+       } = (0, HU.o)(["isTouchScreen"]), lU = tU(rU.wrap), RU = (ZU = rU.gems) >= iU[3] ? 3 : ZU >= iU[2] ? 2 : 1;
+       var ZU;
+       const xU = `${lU}:t${RU}`,
+         [zU] = (0, EU.useState)((() => Hp(rU.items, {
+           ...cU.getPlayerCosmetics()
+         }))),
+         [BU, uU] = (0, EU.useState)("arrive"),
+         [NU, LU] = (0, EU.useState)(0),
+         [SU, jU] = (0, EU.useState)(!1),
+         [JU, yU] = (0, EU.useState)(!1),
+         [kU, oU] = (0, EU.useState)(!1),
+ ... (100 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1264-L1266` → after: `L1069-L1092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1069-L1092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1069-L1092) · [Before (L1264-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1264-L1266)

```diff
-                 team: cm
-               }), " ", gm("teamRace:otherTeamWon", {
-                 team: Em(gm, cm)
+                 ref: gU,
+                 framing: "store",
+                 owner: "other",
+                 turntableFromYaw: Ep ? null : hU.b.store.yaw,
+                 onReady: () => {
+                   var UU, pU;
+                   null === (UU = gU.current) || void 0 === UU || UU.resetCamera(), null === (pU = gU.current) || void 0 === pU || pU.setAllCosmetics(zU.cosmetics)
+                 },
+                 onDrawn: () => {
+                   jU(!0)
+                 },
+                 onSetupFailed: () => {
+                   yU(!0)
+                 }
+               }), !Ep && JU && (0, CU.jsx)("div", {
+                 className: "GiftOpeningHead",
+ ... (8 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1269-L1280` → after: `L1107-L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1107) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1107-L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1107-L1109) · [Before (L1269-L1280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1269-L1280)

```diff
-           })
-         }), null !== bm && (0, Am.jsxs)(xx, {
-           prizes: km,
-           piece: Sm,
-           reveal: !0,
-           name: Tm,
-           onOpen: () => {
-             fm(Sm)
-           },
-           children: [(0, Am.jsx)("div", {
-             className: "TeamRaceHeroLabel SmallTextBold",
-             children: gm("teamRace:youGot")
+           }), (0, CU.jsx)("canvas", {
+             className: "GiftOpeningFx",
+             ref: wU.canvas
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1282-L1332` → after: `L1111-L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1111-L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1111-L1134) · [Before (L1282-L1332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1282-L1332)

```diff
-             className: "TeamRaceHeroName",
-             children: Tm
-           }), "top" === bm && (0, Am.jsx)(ax, {
-             team: tm
-           }), Jm > 0 && (0, Am.jsx)(wx, {
-             className: "TeamRaceHeroScore",
-             race: xm,
-             result: Qm
-           })]
-         }), dm && (0, Am.jsx)(yx, {
-           prizes: km,
-           openPrize: fm
-         }), (0, Am.jsx)(Mm, {
-           race: xm
-         }), Zm && null === bm && (0, Am.jsx)("div", {
-           className: "TeamRaceLine",
- ... (35 more removed lines; see GitHub link above)
+             className: "GiftOpeningFlash",
+             ref: wU.flash
+           }), Ep && (0, CU.jsxs)("div", {
+             className: "GiftOpeningTitle",
+             children: [(0, CU.jsx)("div", {
+               className: "SmallTextBold",
+               children: aU("giftOpening:sentYou", {
+                 name: rU.senderName
+               })
+             }), (0, CU.jsx)(PU, {
+               gift: rU
+             })]
+           }), "wait" === BU && pp && (0, CU.jsx)("div", {
+             className: "GiftOpeningHint SmallTextBold",
+             children: aU("giftOpening:tapToOpen")
+           }), (0, CU.jsx)(FU, {
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1335-L1344` → after: `L1137-L1150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1137-L1150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1137-L1150) · [Before (L1335-L1344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1335-L1344)

```diff
-               (am(), null !== rm) && (! function(mm, xm) {
-                 for (const Om of xm) null !== Om && mm.addOwnedCosmeticPack(Om);
-                 const Qm = mm.getOwnedCosmeticPacks(),
-                   am = Object.assign({}, ...xm.map((mm => {
-                     var xm, Qm;
-                     return null !== (xm = null === mm ? null : null === (Qm = (0, Ym.j)(mm)) || void 0 === Qm ? void 0 : Qm.cosmetics) && void 0 !== xm ? xm : {}
-                   }))),
-                   Xm = (0, ym.r)(mm, am, Qm);
-                 Xm.length > 0 && (0, Km.e)(mm, Xm)
-               }(sm, [rm, dm && null !== (mm = km.hyperPack) && void 0 !== mm ? mm : null]), (0, em.d)("packGranted"))
+               ("wait" !== BU || pp) && (null === (UU = mU.current) || void 0 === UU || UU.tap())
+             }
+           }), cp && (0, CU.jsxs)(vU.e, {
+             className: "GiftOpeningSkip",
+             onClick: Up,
+             children: [aU("giftOpening:skip"), " ", (0, CU.jsx)(AU.d, {
+               name: "arrow-right"
+             })]
+           }), "done" === BU && (0, CU.jsx)(IU, {
+             gift: rU,
+             preview: WU,
+             analyticsValue: xU,
+             onReplay: () => {
+               LU(NU + 1)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1346` → after: `L1152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1152) · [Before (L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1346)

```diff
-             children: gm(null !== rm ? "teamRace:wearIt" : "general:ok")
+             onClose: OU
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1348` → after: `L1154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1154) · [Before (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1348)

```diff
-         })]
+         })
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1352` → after: `L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1158) · [Before (L1352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1352)

```diff
-   39467: (mm, xm, Qm) => {
+   40041: (UU, pU, aU) => {
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1357-L1368` → after: `L1163-L1174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1163-L1174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1163-L1174) · [Before (L1357-L1368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1357-L1368)

```diff
-     var am = Qm(14117),
-       Xm = Qm(8598),
-       Om = Qm(14109),
-       nm = Qm(39471),
-       gm = Qm(39491),
-       Ym = Qm(23),
-       cm = Qm(16),
-       Km = Qm(39477),
-       ym = Qm(14123),
-       em = Qm(14127),
-       Fm = Qm(14111),
-       bm = Qm(39485);
+     var EU = aU(14390),
+       cU = aU(8734),
+       XU = aU(14382),
+       dU = aU(40043),
+       HU = aU(40056),
+       sU = aU(31),
+       hU = aU(28),
+       DU = aU(40048),
+       vU = aU(14398),
+       AU = aU(14401),
+       nU = aU(14385),
+       MU = aU(40052);
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1378-L1379` → after: `L1184-L1185`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1184-L1185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1184-L1185) · [Before (L1378-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1378-L1379)

```diff
-         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new gm.e, this._volumeMultiplier.setMultiplierType("globalVolume", xm), this._howl = (0, nm.countDecodesAs)(new Xm.Howl({
-           src: [...(0, am.s)(mm).src],
+         this._howl = void 0, this._volumeMultiplier = void 0, this._unloaded = !1, this._volumeMultiplier = new HU.i, this._volumeMultiplier.setMultiplierType("globalVolume", pU), this._howl = (0, dU.countDecodesAs)(new cU.Howl({
+           src: [...(0, EU.u)(UU).src],
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1385-L1386` → after: `L1191-L1192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1191-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1191-L1192) · [Before (L1385-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1385-L1386)

```diff
-         const xm = cm.e.get("soundOnFromAd") ? mm : 0,
-           Qm = (0, Om.e)(this._howl, Math.min(1, xm * this._volumeMultiplier.getTotalMultipliedVal())),
+         const pU = hU.e.get("soundOnFromAd") ? UU : 0,
+           aU = (0, XU.b)(this._howl, Math.min(1, pU * this._volumeMultiplier.getTotalMultipliedVal())),
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1410` → after: `L1216`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1216)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1216) · [Before (L1410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1410)

```diff
-         (0, Om.i)(this._howl, (() => {
+         (0, XU.f)(this._howl, (() => {
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1420` → after: `L1226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1226) · [Before (L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1420)

```diff
-         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, Ym.k.subscribe("appManagerUpdated|soundVolume", (mm => {
+         this.stereoSounds = {}, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, sU.n.subscribe("appManagerUpdated|soundVolume", (UU => {
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1428-L1429` → after: `L1234-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1234) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1234-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1234-L1235) · [Before (L1428-L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1428-L1429)

```diff
-         const xm = (0, am.n)(mm) ? [mm] : (0, am.u)(mm);
-         if (0 === xm.length) throw new Error(`Invalid sound name ${mm} (no sound has it or starts with it)`);
+         const pU = (0, EU.p)(UU) ? [UU] : (0, EU.x)(UU);
+         if (0 === pU.length) throw new Error(`Invalid sound name ${UU} (no sound has it or starts with it)`);
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1437` → after: `L1243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1243) · [Before (L1437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1437)

```diff
-         (0, ym.d)(Qm, {
+         (0, vU.c)(aU, {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1439` → after: `L1245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1245) · [Before (L1439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1439)

```diff
-           bQ: () => am !== this.idlePreloadGeneration,
+           Fp: () => EU !== this.idlePreloadGeneration,
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1454` → after: `L1260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1260) · [Before (L1454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1454)

```diff
-         for (const nm of null !== (Om = (0, am.r)(xm)) && void 0 !== Om ? Om : []) {
+         for (const dU of null !== (XU = (0, EU.r)(pU)) && void 0 !== XU ? XU : []) {
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/286.js` (Changed code · before: `L1461` → after: `L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976bR1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-006ae92bb1336b58effdee72792097f1dfc213449147d64092918780aabb976b) · [After (L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/286.js#L1267) · [Before (L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/286.js#L1461)

```diff
-         (0, Fm.e)(xm);
+         (0, nU.h)(pU);
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/287.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/287.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3)

#### 1. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L2)

```diff
- export const ids = [287];
+ export const ids = [285, 287];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L4-L8` → after: `L4-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L4-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L28) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L4-L8)

```diff
-   39498: function(mm) {
-     var xm;
-     "undefined" !== typeof self && self, xm = function() {
-       return function(mm) {
-         var xm = {};
+   43167: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       openTeamRace: () => Bp,
+       showTeamRaceResult: () => Np
+     });
+     aU(5602), aU(40528), aU(40532);
+     var EU = aU(1423),
+       cU = aU.n(EU),
+       XU = aU(76),
+       dU = aU(1609),
+       HU = aU(1897),
+       sU = aU(6076),
+       hU = aU(40041),
+       DU = aU(40021),
+       vU = aU(5483),
+       AU = aU(4954),
+ ... (9 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L10-L153` → after: `L30-L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L30-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L30-L45) · [Before (L10-L153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L10-L153)

```diff
-         function Qm(am) {
-           if (xm[am]) return xm[am].exports;
-           var Xm = xm[am] = {
-             i: am,
-             l: !1,
-             exports: {}
-           };
-           return mm[am].call(Xm.exports, Xm, Xm.exports, Qm), Xm.l = !0, Xm.exports
-         }
-         return Qm.m = mm, Qm.c = xm, Qm.d = function(mm, xm, am) {
-           Qm.o(mm, xm) || Object.defineProperty(mm, xm, {
-             configurable: !1,
-             enumerable: !0,
-             get: am
-           })
-         }, Qm.n = function(mm) {
- ... (128 more removed lines; see GitHub link above)
+     function WU(UU) {
+       return (0, CU.A)() >= UU.endsAtMs
+     }
+ 
+     function qU(UU) {
+       let {
+         race: pU
+       } = UU;
+       const {
+         t: aU,
+         selectedLanguage: EU
+       } = (0, dU.J)();
+       if ((0, rU.e)(!0), WU(pU)) {
+         const UU = (0, dU.g)(EU.code, "teamRace:raceOver", pU.fixAtMs, {
+           day: "numeric",
+           month: "short"
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L155-L158` → after: `L47-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L47-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L47-L78) · [Before (L155-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L155-L158)

```diff
-         var am = Qm(4),
-           Xm = Qm(5),
-           Om = Qm(11),
-           nm = Qm(12);
+         return (0, fU.jsx)("span", {
+           className: "TeamRaceOver SmallTextBold",
+           children: aU("teamRace:raceOver", {
+             date: UU
+           })
+         })
+       }
+       return (0, fU.jsxs)("span", {
+         className: "TeamRaceClock",
+         children: [(0, fU.jsx)(nU.d, {
+           name: "hourglass"
+         }), (0, fU.jsx)(TU.f, {
+           toTime: pU.endsAtMs,
+           short: !0,
+           now: CU.A
+         })]
+ ... (16 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L160-L188` → after: `L80-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L80-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L80-L82) · [Before (L160-L188)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L160-L188)

```diff
-         function gm(mm) {
-           var xm = nm.locate(mm);
-           if (!xm) return null;
-           for (var Qm = 0, am = xm; Qm < am.length; Qm++) {
-             var gm = am[Qm],
-               Ym = Om.extract(mm, gm),
-               cm = Xm.decode(Ym.matrix);
-             if (cm) return {
-               binaryData: cm.bytes,
-               data: cm.text,
-               chunks: cm.chunks,
-               version: cm.version,
-               location: {
-                 topRightCorner: Ym.mappingFunction(gm.dimension, 0),
-                 topLeftCorner: Ym.mappingFunction(0, 0),
-                 bottomRightCorner: Ym.mappingFunction(gm.dimension, gm.dimension),
- ... (13 more removed lines; see GitHub link above)
+     function GU(UU, pU) {
+       return UU(`teamRace:team_${pU}`)
+     }
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L190-L209` → after: `L84-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L84-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L84-L86) · [Before (L190-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L190-L209)

```diff
-         function cm(mm, xm, Qm, Xm) {
-           void 0 === Xm && (Xm = {});
-           var Om = Ym;
-           Object.keys(Om || {}).forEach((function(mm) {
-             Om[mm] = Xm[mm] || Om[mm]
-           }));
-           var nm = "attemptBoth" === Om.inversionAttempts || "invertFirst" === Om.inversionAttempts,
-             cm = "onlyInvert" === Om.inversionAttempts || "invertFirst" === Om.inversionAttempts,
-             Km = am.binarize(mm, xm, Qm, nm),
-             ym = Km.binarized,
-             em = Km.inverted,
-             Fm = gm(cm ? em : ym);
-           return Fm || "attemptBoth" !== Om.inversionAttempts && "invertFirst" !== Om.inversionAttempts || (Fm = gm(cm ? ym : em)), Fm
-         }
-         cm.default = cm, xm.default = cm
-       }, function(mm, xm, Qm) {
- ... (4 more removed lines; see GitHub link above)
+     function SU(UU) {
+       return `TeamRaceTeam-${UU}`
+     }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L211-L278` → after: `L88-L101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L88-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L88-L101) · [Before (L211-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L211-L278)

```diff
-         function Xm(mm, xm, Qm) {
-           return mm < xm ? xm : mm > Qm ? Qm : mm
-         }
-         var Om = function() {
-           function mm(mm, xm) {
-             this.width = mm, this.data = new Uint8ClampedArray(mm * xm)
-           }
-           return mm.prototype.get = function(mm, xm) {
-             return this.data[xm * this.width + mm]
-           }, mm.prototype.set = function(mm, xm, Qm) {
-             this.data[xm * this.width + mm] = Qm
-           }, mm
-         }();
-         xm.binarize = function(mm, xm, Qm, nm) {
-           if (mm.length !== xm * Qm * 4) throw new Error("Malformed data passed to binarizer.");
-           for (var gm = new Om(xm, Qm), Ym = 0; Ym < xm; Ym++)
- ... (52 more removed lines; see GitHub link above)
+     function iU(UU) {
+       let {
+         team: pU
+       } = UU;
+       const {
+         t: aU
+       } = (0, dU.J)();
+       return (0, fU.jsxs)("span", {
+         className: cU()("TeamRaceTeamName", SU(pU)),
+         children: [(0, fU.jsx)(LU.e, {
+           team: pU
+         }), " ", GU(aU, pU)]
+       })
+     }
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L280-L283` → after: `L103-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L103-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L103-L110) · [Before (L280-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L280-L283)

```diff
-         function gm(mm, xm) {
-           for (var Qm = mm ^ xm, am = 0; Qm;) am++, Qm &= Qm - 1;
-           return am
-         }
+     function jU(UU) {
+       const [pU, aU] = UU.teams, EU = pU.superGems + aU.superGems;
+       if (EU <= 0 || pU.superGems === aU.superGems) return [50, 50];
+       const cU = pU.superGems > aU.superGems,
+         [XU, dU] = cU ? [pU.superGems, aU.superGems] : [aU.superGems, pU.superGems],
+         HU = dU > 0 ? Math.min(Math.ceil(100 * XU / EU), 99) : 100;
+       return cU ? [HU, 100 - HU] : [100 - HU, HU]
+     }
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L285-L286` → after: `L112-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L112-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L112-L124) · [Before (L285-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L285-L286)

```diff
-         function Ym(mm, xm) {
-           return xm << 1 | mm
+     function eU(UU) {
+       let {
+         race: pU
+       } = UU;
+       const {
+         t: aU
+       } = (0, dU.J)(), [EU, HU] = pU.teams, sU = jU(pU), hU = sU[0], [DU, vU] = (0, XU.useState)(50);
+       return (0, XU.useEffect)((() => {
+         const UU = requestAnimationFrame((() => {
+           vU(hU)
+         }));
+         return () => {
+           cancelAnimationFrame(UU)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L288-L472` → after: `L126-L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L126-L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L126-L175) · [Before (L288-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L288-L472)

```diff
-         var cm = [{
-             bits: 21522,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 0
-             }
-           }, {
-             bits: 20773,
-             formatInfo: {
-               errorCorrectionLevel: 1,
-               dataMask: 1
-             }
-           }, {
-             bits: 24188,
-             formatInfo: {
-               errorCorrectionLevel: 1,
- ... (169 more removed lines; see GitHub link above)
+       }), [hU]), (0, fU.jsxs)("div", {
+         className: "TeamRaceVersus",
+         children: [(0, fU.jsx)("div", {
+           className: "TeamRaceVersusTeams",
+           children: pU.teams.map(((UU, EU) => {
+             let {
+               team: dU
+             } = UU;
+             return (0, fU.jsxs)(XU.Fragment, {
+               children: [1 === EU && (0, fU.jsx)("div", {
+                 className: "TeamRaceVs",
+                 children: aU("teamRace:vs")
+               }), (0, fU.jsxs)("div", {
+                 className: cU()("TeamRaceCrest", SU(dU), {
+                   TeamRaceCrestOwn: dU === pU.own.team
+                 }),
+ ... (34 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L474-L478` → after: `L177-L180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L177-L180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L177-L180) · [Before (L474-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L474-L478)

```diff
-           }, {
-             bits: 11245,
-             formatInfo: {
-               errorCorrectionLevel: 2,
-               dataMask: 7
+           }), (0, fU.jsx)("div", {
+             className: "TeamRaceTugEdge",
+             style: {
+               transform: `translateX(${DU}%)`
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L480-L497` → after: `L182-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L182-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L182-L187) · [Before (L480-L497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L480-L497)

```diff
-           }],
-           Km = [function(mm) {
-             return (mm.y + mm.x) % 2 === 0
-           }, function(mm) {
-             return mm.y % 2 === 0
-           }, function(mm) {
-             return mm.x % 3 === 0
-           }, function(mm) {
-             return (mm.y + mm.x) % 3 === 0
-           }, function(mm) {
-             return (Math.floor(mm.y / 2) + Math.floor(mm.x / 3)) % 2 === 0
-           }, function(mm) {
-             return mm.x * mm.y % 2 + mm.x * mm.y % 3 === 0
-           }, function(mm) {
-             return (mm.y * mm.x % 2 + mm.y * mm.x % 3) % 2 === 0
-           }, function(mm) {
- ... (2 more removed lines; see GitHub link above)
+           })]
+         })]
+       })
+     }
+     const QU = "nova",
+       tU = "hands_0";
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L499-L527` → after: `L189-L192`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L189-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L189-L192) · [Before (L499-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L499-L527)

```diff
-         function ym(mm, xm, Qm) {
-           for (var Xm = Km[Qm.dataMask], Om = mm.height, nm = function(mm) {
-               var xm = 17 + 4 * mm.versionNumber,
-                 Qm = am.BitMatrix.createEmpty(xm, xm);
-               Qm.setRegion(0, 0, 9, 9, !0), Qm.setRegion(xm - 8, 0, 8, 9, !0), Qm.setRegion(0, xm - 8, 9, 8, !0);
-               for (var Xm = 0, Om = mm.alignmentPatternCenters; Xm < Om.length; Xm++)
-                 for (var nm = Om[Xm], gm = 0, Ym = mm.alignmentPatternCenters; gm < Ym.length; gm++) {
-                   var cm = Ym[gm];
-                   6 === nm && 6 === cm || 6 === nm && cm === xm - 7 || nm === xm - 7 && 6 === cm || Qm.setRegion(nm - 2, cm - 2, 5, 5, !0)
-                 }
-               return Qm.setRegion(6, 9, 1, xm - 17, !0), Qm.setRegion(9, 6, xm - 17, 1, !0), mm.versionNumber > 6 && (Qm.setRegion(xm - 11, 0, 3, 6, !0), Qm.setRegion(0, xm - 11, 6, 3, !0)), Qm
-             }(xm), gm = [], cm = 0, ym = 0, em = !0, Fm = Om - 1; Fm > 0; Fm -= 2) {
-             6 === Fm && Fm--;
-             for (var bm = 0; bm < Om; bm++)
-               for (var Vm = em ? Om - 1 - bm : bm, Dm = 0; Dm < 2; Dm++) {
-                 var um = Fm - Dm;
- ... (13 more removed lines; see GitHub link above)
+     function JU(UU) {
+       var pU;
+       return null !== (pU = UU.hyperPack) && void 0 !== pU ? pU : null
+     }
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L529-L616` → after: `L194-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L194-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L194-L205) · [Before (L529-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L529-L616)

```diff
-         function em(mm) {
-           var xm = function(mm) {
-             var xm = mm.height,
-               Qm = Math.floor((xm - 17) / 4);
-             if (Qm <= 6) return nm.VERSIONS[Qm - 1];
-             for (var am = 0, Xm = 5; Xm >= 0; Xm--)
-               for (var Om = xm - 9; Om >= xm - 11; Om--) am = Ym(mm.get(Om, Xm), am);
-             var cm = 0;
-             for (Om = 5; Om >= 0; Om--)
-               for (Xm = xm - 9; Xm >= xm - 11; Xm--) cm = Ym(mm.get(Om, Xm), cm);
-             for (var Km, ym = 1 / 0, em = 0, Fm = nm.VERSIONS; em < Fm.length; em++) {
-               var bm = Fm[em];
-               if (bm.infoBits === am || bm.infoBits === cm) return bm;
-               var Vm = gm(am, bm.infoBits);
-               Vm < ym && (Km = bm, ym = Vm), (Vm = gm(cm, bm.infoBits)) < ym && (Km = bm, ym = Vm)
-             }
- ... (72 more removed lines; see GitHub link above)
+     function yU(UU, pU) {
+       return "gloves" === pU ? {
+         pack: JU(UU),
+         cut: !1
+       } : "boots" === pU && null !== UU.restPack ? {
+         pack: UU.restPack,
+         cut: !1
+       } : {
+         pack: UU.topPack,
+         cut: "boots" === pU
+       }
+     }
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L618-L644` → after: `L207-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L207-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L207-L209) · [Before (L618-L644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L618-L644)

```diff
-         function gm(mm, xm) {
-           for (var Qm = [], am = "", Xm = [10, 12, 14][xm], Om = mm.readBits(Xm); Om >= 3;) {
-             if ((cm = mm.readBits(10)) >= 1e3) throw new Error("Invalid numeric value above 999");
-             var nm = Math.floor(cm / 100),
-               gm = Math.floor(cm / 10) % 10,
-               Ym = cm % 10;
-             Qm.push(48 + nm, 48 + gm, 48 + Ym), am += nm.toString() + gm.toString() + Ym.toString(), Om -= 3
-           }
-           if (2 === Om) {
-             if ((cm = mm.readBits(7)) >= 100) throw new Error("Invalid numeric value above 99");
-             nm = Math.floor(cm / 10), gm = cm % 10, Qm.push(48 + nm, 48 + gm), am += nm.toString() + gm.toString()
-           } else if (1 === Om) {
-             var cm;
-             if ((cm = mm.readBits(4)) >= 10) throw new Error("Invalid numeric value above 9");
-             Qm.push(48 + cm), am += cm.toString()
-           }
- ... (11 more removed lines; see GitHub link above)
+     function kU(UU, pU) {
+       return null === yU(UU, pU).pack
+     }
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L646-L656` → after: `L211-L217`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L211-L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L211-L217) · [Before (L646-L656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L646-L656)

```diff
-         function cm(mm, xm) {
-           for (var Qm = [], am = "", Xm = [9, 11, 13][xm], Om = mm.readBits(Xm); Om >= 2;) {
-             var nm = mm.readBits(11),
-               gm = Math.floor(nm / 45),
-               cm = nm % 45;
-             Qm.push(Ym[gm].charCodeAt(0), Ym[cm].charCodeAt(0)), am += Ym[gm] + Ym[cm], Om -= 2
-           }
-           return 1 === Om && (gm = mm.readBits(6), Qm.push(Ym[gm].charCodeAt(0)), am += Ym[gm]), {
-             bytes: Qm,
-             text: am
-           }
+     function oU(UU, pU) {
+       var aU, EU;
+       if ("gloves" === pU) {
+         var cU, XU;
+         const pU = JU(UU);
+         return null !== (cU = null === pU ? null : null === (XU = (0, sU.l)(pU)) || void 0 === XU ? void 0 : XU.cosmetics) && void 0 !== cU ? cU : {
+           hands: tU
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L659-L673` → after: `L229-L233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L229-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L229-L233) · [Before (L659-L673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L659-L673)

```diff
-         function Km(mm, xm) {
-           for (var Qm = [], am = "", Xm = [8, 16, 16][xm], Om = mm.readBits(Xm), nm = 0; nm < Om; nm++) {
-             var gm = mm.readBits(8);
-             Qm.push(gm)
-           }
-           try {
-             am += decodeURIComponent(Qm.map((function(mm) {
-               return "%" + ("0" + mm.toString(16)).substr(-2)
-             })).join(""))
-           } catch (Ym) {}
-           return {
-             bytes: Qm,
-             text: am
-           }
-         }
+     function gU(UU) {
+       var pU, aU;
+       const EU = JU(UU);
+       return null !== (pU = null !== (aU = null === EU ? null : (0, xU.e)(EU)) && void 0 !== aU ? aU : (0, xU.i)("hands", tU)) && void 0 !== pU ? pU : (0, YU.g)(QU)
+     }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L675-L9416` → after: `L235-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L235-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L235-L268) · [Before (L675-L9416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L675-L9416)

```diff
-         function ym(mm, xm) {
-           for (var Qm = [], am = "", Xm = [8, 10, 12][xm], Om = mm.readBits(Xm), gm = 0; gm < Om; gm++) {
-             var Ym = mm.readBits(13),
-               cm = Math.floor(Ym / 192) << 8 | Ym % 192;
-             cm += cm < 7936 ? 33088 : 49472, Qm.push(cm >> 8, 255 & cm), am += String.fromCharCode(nm.shiftJISTable[cm])
-           }
-           return {
-             bytes: Qm,
-             text: am
-           }
-         }
-         xm.decode = function(mm, xm) {
-           for (var Qm, nm, Ym, em, Fm = new Om.BitStream(mm), bm = xm <= 9 ? 0 : xm <= 26 ? 1 : 2, Vm = {
-               text: "",
-               bytes: [],
-               chunks: [],
- ... (8726 more removed lines; see GitHub link above)
+     function mU(UU) {
+       var pU;
+       let {
+         prizes: aU,
+         piece: EU,
+         className: XU,
+         onOpen: HU
+       } = UU;
+       const {
+         t: sU
+       } = (0, dU.J)(), {
+         pack: hU,
+         cut: DU
+       } = yU(aU, EU), vU = "gloves" === EU ? gU(aU) : null !== (pU = null === hU ? null : (0, xU.e)(hU)) && void 0 !== pU ? pU : (0, YU.g)(QU), AU = cU()("TeamRaceArt", XU, {
+         TeamRaceArtFeet: DU
+       }), MU = (0, fU.jsx)("img", {
+ ... (18 more added lines; see GitHub link above)
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9418-L9500` → after: `L270-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L270-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L270-L358) · [Before (L9418-L9500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9418-L9500)

```diff
-         function Xm(mm, xm, Qm, am) {
-           var Xm = mm.x - xm.x + Qm.x - am.x,
-             Om = mm.y - xm.y + Qm.y - am.y;
-           if (0 === Xm && 0 === Om) return {
-             a11: xm.x - mm.x,
-             a12: xm.y - mm.y,
-             a13: 0,
-             a21: Qm.x - xm.x,
-             a22: Qm.y - xm.y,
-             a23: 0,
-             a31: mm.x,
-             a32: mm.y,
-             a33: 1
-           };
-           var nm = xm.x - Qm.x,
-             gm = am.x - Qm.x,
- ... (67 more removed lines; see GitHub link above)
+     function wU(UU, pU) {
+       const {
+         topPack: aU,
+         restPack: EU
+       } = UU, cU = JU(UU);
+       return (0, XU.useMemo)((() => ({
+         cosmetics: oU({
+           topPack: aU,
+           restPack: EU,
+           hyperPack: cU
+         }, pU),
+         emote: null
+       })), [aU, EU, cU, pU])
+     }
+ 
+     function OU(UU) {
+ ... (73 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9502-L9509` → after: `L360-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L360-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L360-L381) · [Before (L9502-L9509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9502-L9509)

```diff
-         }
-       }, function(mm, xm, Qm) {
-         Object.defineProperty(xm, "__esModule", {
-           value: !0
-         });
-         var am = function(mm, xm) {
-           return Math.sqrt(Math.pow(xm.x - mm.x, 2) + Math.pow(xm.y - mm.y, 2))
-         };
+         }, pU)))
+       })
+     }
+ 
+     function Ep(UU) {
+       let {
+         team: pU
+       } = UU;
+       const {
+         t: aU
+       } = (0, dU.J)();
+       return (0, fU.jsxs)("span", {
+         className: cU()("TeamRaceBadge", SU(pU)),
+         children: [(0, fU.jsx)(nU.d, {
+           name: "award"
+         }), aU("teamRace:profileBadge")]
+ ... (6 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9511-L9513` → after: `L383-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L383-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L383-L482) · [Before (L9511-L9513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9511-L9513)

```diff
-         function Xm(mm) {
-           return mm.reduce((function(mm, xm) {
-             return mm + xm
+     function Xp(UU, pU) {
+       return null === pU ? UU("teamRace:skinBoots") : (0, BU.h)(pU)
+     }
+ 
+     function dp(UU, pU) {
+       return null === pU ? UU("teamRace:skinGloves") : (0, BU.h)(pU)
+     }
+ 
+     function Hp(UU, pU) {
+       return "rest" !== UU && (0, ZU.i)(pU) ? "skin" : "boots"
+     }
+ 
+     function sp(UU, pU, aU) {
+       return "gloves" === aU ? dp(UU, JU(pU)) : "boots" === aU ? Xp(UU, pU.restPack) : cp(UU, pU.topPack)
+     }
+     const hp = "\0";
+ ... (84 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9515` → after: `L484-L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L484-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L484-L486) · [Before (L9515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9515)

```diff
-         }
+         })]
+       })
+     }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9517-L9538` → after: `L488-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L488-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L488-L529) · [Before (L9517-L9538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9517-L9538)

```diff
-         function Om(mm, xm, Qm, Xm) {
-           var Om, nm, gm, Ym, cm = [{
-               x: Math.floor(mm.x),
-               y: Math.floor(mm.y)
-             }],
-             Km = Math.abs(xm.y - mm.y) > Math.abs(xm.x - mm.x);
-           Km ? (Om = Math.floor(mm.y), nm = Math.floor(mm.x), gm = Math.floor(xm.y), Ym = Math.floor(xm.x)) : (Om = Math.floor(mm.x), nm = Math.floor(mm.y), gm = Math.floor(xm.x), Ym = Math.floor(xm.y));
-           for (var ym = Math.abs(gm - Om), em = Math.abs(Ym - nm), Fm = Math.floor(-ym / 2), bm = Om < gm ? 1 : -1, Vm = nm < Ym ? 1 : -1, Dm = !0, um = Om, Pm = nm; um !== gm + bm; um += bm) {
-             var tm = Km ? Pm : um,
-               Jm = Km ? um : Pm;
-             if (Qm.get(tm, Jm) !== Dm && (Dm = !Dm, cm.push({
-                 x: tm,
-                 y: Jm
-               }), cm.length === Xm + 1)) break;
-             if ((Fm += em) > 0) {
-               if (Pm === Ym) break;
- ... (6 more removed lines; see GitHub link above)
+     function np(UU) {
+       let {
+         prizes: pU,
+         piece: aU,
+         title: EU,
+         own: XU = !1,
+         className: HU,
+         onOpen: sU
+       } = UU;
+       const {
+         t: hU
+       } = (0, dU.J)(), DU = sp(hU, pU, aU);
+       return (0, fU.jsxs)("button", {
+         type: "button",
+         className: cU()("TeamRaceTier", `TeamRaceTier-${aU}`, HU, {
+           TeamRaceTierOwn: XU
+ ... (26 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9540-L9550` → after: `L531-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L531-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L531-L558) · [Before (L9540-L9550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9540-L9550)

```diff
-         function nm(mm, xm, Qm, am) {
-           var Xm, nm = xm.y - mm.y,
-             gm = xm.x - mm.x,
-             Ym = Om(mm, xm, Qm, Math.ceil(am / 2)),
-             cm = Om(mm, {
-               x: mm.x - gm,
-               y: mm.y - nm
-             }, Qm, Math.ceil(am / 2)),
-             Km = Ym.shift() + cm.shift() - 1;
-           return (Xm = cm.concat(Km)).concat.apply(Xm, Ym)
-         }
+     function Mp(UU) {
+       var pU;
+       let {
+         race: aU,
+         close: EU
+       } = UU;
+       (0, lU.usePurchasesAllowed)(), (0, FU.g)();
+       const cU = null !== (pU = aU.hyperBonus) && void 0 !== pU ? pU : null;
+       return null === cU || WU(aU) ? null : cU.subscribed ? (0, fU.jsx)("div", {
+         className: "TeamRaceHyperLine",
+         children: (0, fU.jsx)(Dp, {
+           labelKey: "teamRace:hyperYours",
+           gems: cU.dailySuperGems
+         })
+       }) : (0, RU.g)() && (0, lU.subscriptionsSold)() ? (0, fU.jsx)(PU.d, {
+         className: "HyperRankOneOff TeamRaceHyperLine",
+ ... (12 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9552-L9561` → after: `L560-L578`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L560-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L560-L578) · [Before (L9552-L9561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9552-L9561)

```diff
-         function gm(mm, xm) {
-           var Qm = Xm(mm) / Xm(xm),
-             am = 0;
-           return xm.forEach((function(xm, Xm) {
-             am += Math.pow(mm[Xm] - xm * Qm, 2)
-           })), {
-             averageSize: Qm,
-             error: am
-           }
-         }
+     function Kp(UU) {
+       let {
+         prizes: pU,
+         openPrize: aU
+       } = UU;
+       const {
+         t: EU
+       } = (0, dU.J)();
+       return (0, fU.jsx)(np, {
+         prizes: pU,
+         piece: "gloves",
+         title: EU("teamRace:hyperPiece"),
+         className: "TeamRaceHyperPiece",
+         onOpen: aU
+       })
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9563-L9590` → after: `L580-L648`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L580-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L580-L648) · [Before (L9563-L9590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9563-L9590)

```diff
-         function Ym(mm, xm, Qm) {
-           try {
-             var am = nm(mm, {
-                 x: -1,
-                 y: mm.y
-               }, Qm, xm.length),
-               Xm = nm(mm, {
-                 x: mm.x,
-                 y: -1
-               }, Qm, xm.length),
-               Om = nm(mm, {
-                 x: Math.max(0, mm.x - mm.y) - 1,
-                 y: Math.max(0, mm.y - mm.x) - 1
-               }, Qm, xm.length),
-               Ym = nm(mm, {
-                 x: Math.min(Qm.width, mm.x + mm.y) + 1,
- ... (12 more removed lines; see GitHub link above)
+     function rp(UU) {
+       let {
+         race: pU,
+         team: aU,
+         piece: EU,
+         back: XU
+       } = UU;
+       const {
+         t: HU
+       } = (0, dU.J)(), sU = pU.prizes[aU], hU = GU(HU, aU), DU = wU(sU, EU), vU = (0, ZU.i)(sU), AU = EU === (vU ? "skin" : "boots");
+       return (0, fU.jsxs)("div", {
+         className: "PremiumCurrencyPurchase TeamRace TeamRacePrizeDetail",
+         children: [(0, fU.jsx)(VU.c, {
+           children: sp(HU, sU, EU)
+         }), (0, fU.jsxs)("div", {
+           className: "TeamRacePrizeDetailStage",
+ ... (53 more added lines; see GitHub link above)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9593-L9600` → after: `L658-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L658-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L658-L680) · [Before (L9593-L9600)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9593-L9600)

```diff
-         function cm(mm, xm) {
-           for (var Qm = Math.round(xm.x); mm.get(Qm, Math.round(xm.y));) Qm--;
-           for (var am = Math.round(xm.x); mm.get(am, Math.round(xm.y));) am++;
-           for (var Xm = (Qm + am) / 2, Om = Math.round(xm.y); mm.get(Math.round(Xm), Om);) Om--;
-           for (var nm = Math.round(xm.y); mm.get(Math.round(Xm), nm);) nm++;
-           return {
-             x: Xm,
-             y: (Om + nm) / 2
+     function fp(UU) {
+       let {
+         race: pU
+       } = UU;
+       const {
+         t: aU
+       } = (0, dU.J)(), {
+         team: EU,
+         place: cU,
+         prizeCutoff: XU,
+         superGems: HU
+       } = pU.own, sU = GU(aU, EU);
+       if (null !== pU.result) return null;
+       if (HU > 0 && "rest" !== vp(pU, cU) || null === XU) return null;
+       const hU = Math.max(XU - HU + 1, 1);
+       return (0, fU.jsx)("span", {
+ ... (7 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9602` → after: `L682-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L682-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L682-L686) · [Before (L9602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9602)

```diff
-         }
+         })
+       })
+     }
+     const Wp = -1,
+       qp = ["gold", "silver", "bronze"];
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9604-L9622` → after: `L688-L724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L688-L724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L688-L724) · [Before (L9604-L9622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9604-L9622)

```diff
-         function Km(mm, xm, Qm, Om, gm) {
-           var cm, Km, ym;
-           try {
-             cm = function(mm, xm, Qm, Om) {
-               var gm = (Xm(nm(mm, Qm, Om, 5)) / 7 + Xm(nm(mm, xm, Om, 5)) / 7 + Xm(nm(Qm, mm, Om, 5)) / 7 + Xm(nm(xm, mm, Om, 5)) / 7) / 4;
-               if (gm < 1) throw new Error("Invalid module size");
-               var Ym = Math.round(am(mm, xm) / gm),
-                 cm = Math.round(am(mm, Qm) / gm),
-                 Km = Math.floor((Ym + cm) / 2) + 7;
-               switch (Km % 4) {
-                 case 0:
-                   Km++;
-                   break;
-                 case 2:
-                   Km--
-               }
- ... (3 more removed lines; see GitHub link above)
+     function lp(UU) {
+       let {
+         race: pU,
+         team: aU,
+         row: EU,
+         rowKey: XU,
+         open: HU,
+         toggle: sU,
+         openPrize: hU,
+         rowRef: DU
+       } = UU;
+       const {
+         t: vU
+       } = (0, dU.J)(), {
+         place: AU,
+         superGems: MU,
+ ... (21 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9636-L9734` → after: `L727-L759`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L727-L759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L727-L759) · [Before (L9636-L9734)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9636-L9734)

```diff
-             um = xm.map((function(xm) {
-               var Qm = (xm.top.startX + xm.top.endX + xm.bottom.startX + xm.bottom.endX) / 4,
-                 Om = (xm.top.y + xm.bottom.y + 1) / 2;
-               if (mm.get(Math.floor(Qm), Math.floor(Om))) {
-                 var nm = [xm.top.endX - xm.top.startX, xm.bottom.endX - xm.bottom.startX, xm.bottom.y - xm.top.y + 1];
-                 return Xm(nm), {
-                   x: Qm,
-                   y: Om,
-                   score: Ym({
-                     x: Math.floor(Qm),
-                     y: Math.floor(Om)
-                   }, [1, 1, 1], mm) + am({
-                     x: Qm,
-                     y: Om
-                   }, Dm)
-                 }
- ... (83 more removed lines; see GitHub link above)
+             showLocation: !1,
+             opensProfileCard: !rU
+           })
+         }), (0, fU.jsx)(zU.j, {
+           className: "SeasonGiftingRowGems SmallTextBold",
+           amount: MU
+         })]
+       });
+       return (0, fU.jsxs)("li", {
+         ref: DU,
+         className: cU()("TeamRaceRow", {
+           TeamRaceRowOpen: HU,
+           TeamRaceRowBadgePlace: "top" === bU,
+           TeamRaceRowLastBadgePlace: AU === pU.topPlaces
+         }),
+         children: [rU ? (0, fU.jsx)("button", {
+ ... (17 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9736-L9755` → after: `L761-L927`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R761) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L761-L927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L761-L927) · [Before (L9736-L9755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9736-L9755)

```diff
-           })).filter((function(mm) {
-             return !!mm
-           })).sort((function(mm, xm) {
-             return mm.score - xm.score
-           })).map((function(mm, xm, Qm) {
-             if (xm > 4) return null;
-             var am = Qm.filter((function(mm, Qm) {
-               return xm !== Qm
-             })).map((function(xm) {
-               return {
-                 x: xm.x,
-                 y: xm.y,
-                 score: xm.score + Math.pow(xm.size - mm.size, 2) / mm.size,
-                 size: xm.size
-               }
-             })).sort((function(mm, xm) {
- ... (4 more removed lines; see GitHub link above)
+           }), (0, fU.jsxs)("div", {
+             className: "TeamRaceRowPrizeText",
+             children: [(0, fU.jsx)("span", {
+               className: "TeamRaceRowPrizeName SmallTextBold",
+               children: sp(vU, TU, WU)
+             }), "top" === bU && (0, fU.jsxs)("span", {
+               className: "TeamRaceRowPrizeBadge SmallTextBold",
+               children: [(0, fU.jsx)(nU.d, {
+                 name: "award"
+               }), " ", vU("teamRace:profileBadge")]
+             }), (0, fU.jsxs)("span", {
+               className: "TeamRaceRowPrizeWho",
+               children: ["rest" === bU && vU("teamRace:bootsGoTo", {
+                 team: qU
+               }), "rest" !== bU && "skin" === WU && vU("teamRace:skinGoesTo", {
+                 team: qU,
+ ... (151 more added lines; see GitHub link above)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9757-L9758` → after: `L929-L936`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R929) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L929-L936)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L929-L936) · [Before (L9757-L9758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9757-L9758)

```diff
-               points: [mm].concat(am.slice(0, 2)),
-               score: Xm
+               value: aU,
+               label: (0, fU.jsxs)(fU.Fragment, {
+                 children: [(0, fU.jsx)(iU, {
+                   team: aU
+                 }), " ", EU("teamRace:share", {
+                   share: KU[pU]
+                 })]
+               })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9760-L9788` → after: `L938-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L938-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L938-L1097) · [Before (L9760-L9788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9760-L9788)

```diff
-           })).filter((function(mm) {
-             return !!mm
-           })).sort((function(mm, xm) {
-             return mm.score - xm.score
-           }));
-           if (0 === em.length) return null;
-           var Fm = function(mm, xm, Qm) {
-               var Xm, Om, nm, gm, Ym, cm, Km, ym = am(mm, xm),
-                 em = am(xm, Qm),
-                 Fm = am(mm, Qm);
-               return em >= ym && em >= Fm ? (Ym = (Xm = [xm, mm, Qm])[0], cm = Xm[1], Km = Xm[2]) : Fm >= em && Fm >= ym ? (Ym = (Om = [mm, xm, Qm])[0], cm = Om[1], Km = Om[2]) : (Ym = (nm = [mm, Qm, xm])[0], cm = nm[1], Km = nm[2]), (Km.x - cm.x) * (Ym.y - cm.y) - (Km.y - cm.y)  … [truncated]
-                 bottomLeft: Ym,
-                 topLeft: cm,
-                 topRight: Km
-               }
-             }(em[0].points[0], em[0].points[1], em[0].points[2]),
- ... (13 more removed lines; see GitHub link above)
+           }))
+         }), (0, fU.jsx)("div", {
+           className: "SeasonGifting TeamRaceLists",
+           children: pU.teams.map(((UU, EU) => (0, fU.jsx)("div", {
+             className: cU()("TeamRaceListSlot", {
+               TeamRaceListShown: UU.team === HU
+             }),
+             children: (0, fU.jsx)(Rp, {
+               race: pU,
+               teamState: UU,
+               share: KU[EU],
+               lists: aU,
+               shown: UU.team === HU,
+               openPrize: DU,
+               openKey: vU[UU.team],
+               setOpenKey: nU,
+ ... (144 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9790-L9793` → after: `L1099-L1207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1099-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L1099-L1207) · [Before (L9790-L9793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9790-L9793)

```diff
-             dimension: um.dimension,
-             topLeft: {
-               x: Vm.x,
-               y: Vm.y
+             children: EU("teamRace:letsGo")
+           })
+         })]
+       })
+     }
+ 
+     function jp(UU) {
+       let {
+         race: pU,
+         close: aU,
+         from: EU
+       } = UU;
+       const {
+         t: cU
+       } = (0, dU.J)();
+       return (0, fU.jsxs)(KU.V, {
+ ... (93 more added lines; see GitHub link above)
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9795-L9807` → after: `L1209-L1213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1209-L1213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L1209-L1213) · [Before (L9795-L9807)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9795-L9807)

```diff
-             topRight: {
-               x: bm.x,
-               y: bm.y
-             }
-           });
-           var tm = cm(mm, bm),
-             Jm = cm(mm, Vm),
-             Am = cm(mm, Dm),
-             Zm = Km(mm, Om, tm, Jm, Am);
-           return Zm && Pm.push({
-             alignmentPattern: {
-               x: Zm.alignmentPattern.x,
-               y: Zm.alignmentPattern.y
+             onClick: () => {
+               aU(), (0, MU.v)({
+                 mode: "self",
+                 source: "teamRace"
+               })
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9809-L9811` → after: `L1215-L1357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1215-L1357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L1215-L1357) · [Before (L9809-L9811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9809-L9811)

```diff
-             bottomLeft: {
-               x: Am.x,
-               y: Am.y
+             children: EU("teamRace:openStore")
+           })
+         }), (0, fU.jsx)(Mp, {
+           race: cU,
+           close: aU
+         })]
+       })
+     }
+ 
+     function tp(UU) {
+       let {
+         race: pU,
+         result: aU,
+         className: EU
+       } = UU;
+       const {
+ ... (127 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9813-L9815` → after: `L1359-L1403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1359-L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L1359-L1403) · [Before (L9813-L9815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9813-L9815)

```diff
-             topLeft: {
-               x: Jm.x,
-               y: Jm.y
+             children: HU(null !== lU ? "teamRace:wearIt" : "general:ok")
+           })]
+         })]
+       })
+     }
+   },
+   40041: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       soundManager: () => bU,
+       soundVolumes: () => KU
+     });
+     var EU = aU(14390),
+       cU = aU(8734),
+       XU = aU(14382),
+       dU = aU(40043),
+       HU = aU(40056),
+ ... (29 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9817-L9819` → after: `L1405-L1407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1405-L1407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L1405-L1407) · [Before (L9817-L9819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9817-L9819)

```diff
-             topRight: {
-               x: tm.x,
-               y: tm.y
+             fade: (UU, pU, cU) => {
+               var XU;
+               return null === (XU = this.liveHowl()) || void 0 === XU || XU.fade(UU, pU, cU, aU), EU
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9821-L9822` → after: `L1409-L1469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1409-L1469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L1409-L1469) · [Before (L9821-L9822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9821-L9822)

```diff
-             dimension: Zm.dimension
-           }), 0 === Pm.length ? null : Pm
+             rate: UU => {
+               var pU;
+               return null === (pU = this.liveHowl()) || void 0 === pU || pU.rate(UU, aU), EU
+             }
+           };
+         return EU
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, XU.f)(this._howl, (() => {
+           this._unloaded = !0
+ ... (45 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/287.js` (Changed code · before: `L9824-L9825` → after: `L1471-L1484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3R1471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-467a947ae56292f9426599746fc5696081940dedc599a5178207138f35a2aac3) · [After (L1471-L1484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/287.js#L1471-L1484) · [Before (L9824-L9825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/287.js#L9824-L9825)

```diff
-       }]).default
-     }, mm.exports = xm()
+         return cU
+       }
+       makeSound(UU, pU) {
+         (0, nU.h)(pU);
+         const aU = new VU(pU, hU.e.get("soundVolume"));
+         return UU[pU] = aU, aU
+       }
+       freeSoundsAfterGame() {
+         (0, MU.d)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       }
+       freeSounds() {
+         for (const [UU, pU] of Object.entries(this.stereoSounds)) !DU.d.has((0, EU.h)(UU)) && pU.loaded() && (pU.unloadOnceIdle(), delete this.stereoSounds[UU])
+       }
+     }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/288.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/288.js` (1 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468)

#### 1. `bundles/preprod.bloxd.io/chunks/js/288.js` (Changed code · before: `L4-L50` → after: `L4-L9845`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-2a46503f7881f1bc7443b5e0c56349457ec7aa1e8cb7ef9cb3a0f264f78e0468) · [After (L4-L9845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L9845) · [Before (L4-L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/288.js#L4-L50)

```diff
-   39573: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       coreDevTools: () => Xm,
-       devTools: () => Om
-     });
-     var am = Qm(1588);
-     const Xm = {
-       tools: Qm(39582).b,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
- ... (31 more removed lines; see GitHub link above)
+   40061: function(UU) {
+     var pU;
+     "undefined" !== typeof self && self, pU = function() {
+       return function(UU) {
+         var pU = {};
+ 
+         function aU(EU) {
+           if (pU[EU]) return pU[EU].exports;
+           var cU = pU[EU] = {
+             i: EU,
+             l: !1,
+             exports: {}
+           };
+           return UU[EU].call(cU.exports, cU, cU.exports, aU), cU.l = !0, cU.exports
+         }
+         return aU.m = UU, aU.c = pU, aU.d = function(UU, pU, EU) {
+ ... (9826 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/289.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/289.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd)

#### 1. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/289.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/289.js#L2)

```diff
- export const ids = [288, 289];
+ export const ids = [289];
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/289.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/289.js#L4)

```diff
-   39582: (mm, xm, Qm) => {
+   40073: (UU, pU, aU) => {
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L8` → after: `L8-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L8-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/289.js#L8-L25) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/289.js#L8)

```diff
-     const am = new Set(["chunkBorders"])
+     class EU {
+       constructor(UU, pU) {
+         this.delayMs = UU, this.now = pU, this.readyAt = null, this.pressStartedAt = null
+       }
+       open() {
+         this.readyAt = this.now() + this.delayMs
+       }
+       isReady() {
+         return null !== this.readyAt && this.now() >= this.readyAt
+       }
+       pressStarted() {
+         this.pressStartedAt = this.now()
+       }
+       takeClick() {
+         const UU = this.pressStartedAt;
+         return this.pressStartedAt = null, !(null === this.readyAt || !this.isReady()) && (null === UU || UU >= this.readyAt)
+ ... (2 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L10-L13` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/289.js#L27-L29) · [Before (L10-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/289.js#L10-L13)

```diff
-   39573: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       coreDevTools: () => Xm,
-       devTools: () => Om
+   40078: (UU, pU, aU) => {
+     aU.d(pU, {
+       b: () => cU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/289.js` (Changed code · before: `L15-L56` → after: `L31-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0ddR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-9c50e5a8935b033aea73212fe8d0426a3382c5498fed807e5203a489df8de0dd) · [After (L31-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/289.js#L31-L355) · [Before (L15-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/289.js#L15-L56)

```diff
-     var am = Qm(1588);
-     const Xm = {
-       tools: Qm(39582).b,
-       downloadScene: async () => {
-         throw new Error("This client can't download the scene")
-       },
-       setAmbientLightIntensity: async () => {
-         throw new Error("This client can't set the ambient light")
-       },
-       capturePhoto: async () => {
-         throw new Error("No game is drawing yet")
-       },
-       snapshotNextFrame: async () => {
-         throw new Error("No game is drawing yet")
-       }
-     };
- ... (26 more removed lines; see GitHub link above)
+     var EU = aU(76);
+ 
+     function cU(UU) {
+       const [pU, aU] = (0, EU.useState)(!1);
+       return (0, EU.useEffect)((() => {
+         UU.open();
+         const pU = setTimeout((() => {
+           aU(!0)
+         }), UU.delayMs);
+         return () => {
+           clearTimeout(pU)
+         }
+       }), [UU]), {
+         ready: pU,
+         wrapperProps: {
+           "data-pad-arming": pU ? void 0 : "",
+ ... (309 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/290.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/290.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1)

#### 1. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L4-L6` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L7) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/290.js#L4-L6)

```diff
-   39589: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       b: () => hm
+   40144: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       coreDevTools: () => cU,
+       devTools: () => XU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L8-L51` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/290.js#L9-L19) · [Before (L8-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/290.js#L8-L51)

```diff
-     var am = Qm(54),
-       Xm = Qm(39605),
-       Om = Qm(16),
-       nm = Qm(1469),
-       gm = Qm(5522),
-       Ym = Qm(7863),
-       cm = Qm(1940),
-       Km = Qm(3041),
-       ym = Qm(1949),
-       em = Qm(4998),
-       Fm = Qm(1934),
-       bm = Qm(1577),
-       Vm = Qm(2307),
-       Dm = Qm(3062),
-       um = Qm(3112),
-       Pm = Qm(1394),
- ... (28 more removed lines; see GitHub link above)
+     var EU = aU(1715);
+     const cU = {
+       tools: aU(40150).b,
+       downloadScene: async () => {
+         throw new Error("This client can't download the scene")
+       },
+       setAmbientLightIntensity: async () => {
+         throw new Error("This client can't set the ambient light")
+       },
+       capturePhoto: async () => {
+         throw new Error("No game is drawing yet")
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L53-L65` → after: `L21-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L21-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/290.js#L21-L24) · [Before (L53-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/290.js#L53-L65)

```diff
-       try {
-         Xm = await mm(Zm.i, {
-           code: Qm,
-           trafficCode: am
-         })
-       } catch (nm) {
-         return nm instanceof tm.d && 435 === nm.httpCode && nm.errorMessageForUser === Zm.l ? {
-           ok: !1,
-           reason: "tooFast"
-         } : (console.error("Redeeming a gift card failed:", nm), {
-           ok: !1,
-           reason: "failed"
-         })
+     };
+     const XU = new class {
+       constructor() {
+         this.host = cU
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L67-L198` → after: `L26-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L26-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/290.js#L26-L27) · [Before (L67-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/290.js#L67-L198)

```diff
-       const Om = function(mm) {
-         if ("object" !== typeof mm || null === mm) return null;
-         const xm = mm;
-         if (!0 === xm.ok) {
-           if ("number" !== typeof xm.gems || "number" !== typeof xm.balance) return null;
-           const mm = {
-             ok: !0,
-             gems: xm.gems,
-             balance: xm.balance
-           };
-           return !0 === xm.alreadyRedeemed ? {
-             ...mm,
-             alreadyRedeemed: !0
-           } : mm
-         }
-         if (!1 !== xm.ok || "string" !== typeof xm.reason) return null;
- ... (116 more removed lines; see GitHub link above)
+       setHost(UU) {
+         this.host = null !== UU && void 0 !== UU ? UU : cU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L200-L298` → after: `L29-L30`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L29-L30)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/290.js#L29-L30) · [Before (L200-L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/290.js#L200-L298)

```diff
-       const Qx = Mm && (0, dm.jsx)("div", {
-           className: ("notYetRedeemable" === Mm.reason ? "GiftCardRedeemWait" : "GiftCardRedeemError") + " SmallTextBold",
-           children: (0, rm.c)(Zm, Mm)
-         }),
-         ax = (0, dm.jsx)(Dm.e, {
-           disabled: pm,
-           onClick: () => {
-             im(null), Bm({
-               kind: "enter"
-             })
-           },
-           children: Zm("giftCardRedeem:changeCode")
-         });
-       if ("done" === Em.kind) return (0, dm.jsxs)("div", {
-         className: "GiftCardRedeemStep GiftCardRedeemDone",
-         children: [(0, dm.jsx)(cm.d, {
- ... (83 more removed lines; see GitHub link above)
+       supports(UU) {
+         return this.host.tools.has(UU)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L300-L397` → after: `L32-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R32) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L32-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/290.js#L32-L33) · [Before (L300-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/290.js#L300-L397)

```diff
-       const Xx = null !== Rm && Rm !== Wm,
-         Ox = () => {
-           Xx && (im(null), Bm({
-             kind: "confirm"
-           }))
-         };
-       return (0, dm.jsxs)("div", {
-         className: "GiftCardRedeemStep",
-         "data-replay-mask-input": !0,
-         children: [(0, dm.jsx)(bm.c, {
-           children: Zm("giftCardRedeem:title")
-         }), (0, dm.jsx)(Vm.b, {
-           className: "GiftCardRedeemInput",
-           domRef: Lm,
-           defaultValue: wm,
-           placeholderText: Zm("giftCardRedeem:codePlaceholder"),
- ... (82 more removed lines; see GitHub link above)
+       downloadScene(UU, pU) {
+         return this.host.downloadScene(UU, pU)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/290.js` (Changed code · before: `L399-L446` → after: `L35-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-6cc9841d8893e3ff011c5fbc162ef1f2d30c67a7e66a054a003dd3a5612118e1) · [After (L35-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/290.js#L35-L44) · [Before (L399-L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/290.js#L399-L446)

```diff
-     }
- 
-     function gm(mm) {
-       return "invalid" === mm.reason || "notYetRedeemable" === mm.reason
-     }
-   },
-   39594: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       e: () => Xm,
-       i: () => am,
-       l: () => Om,
-       m: () => gm,
-       p: () => nm
-     });
-     const am = "/index/gift-cards/redeem",
-       Xm = "/index/gift-cards/purchased",
- ... (32 more removed lines; see GitHub link above)
+       setAmbientLightIntensity(UU) {
+         return this.host.setAmbientLightIntensity(UU)
+       }
+       capturePhoto(UU, pU, aU) {
+         return this.host.capturePhoto(UU, pU, aU)
+       }
+     };
+     (0, EU.ub)((() => {
+       XU.setHost(cU)
+     }))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/291.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/291.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade)

#### 1. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L4-L6)

```diff
-   43147: (mm, xm, Qm) => {
-     Qm.r(xm), Qm.d(xm, {
-       default: () => rx
+   40164: (UU, pU, aU) => {
+     aU.d(pU, {
+       c: () => LU
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L8-L23` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L24) · [Before (L8-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L8-L23)

```diff
-     Qm(43151);
-     var am = Qm(2109),
-       Xm = Qm(1469),
-       Om = Qm(5364),
-       nm = Qm(6794),
-       gm = Qm(7894),
-       Ym = Qm(2007),
-       cm = Qm(39849),
-       Km = Qm(1523),
-       ym = (Qm(5877), Qm(54)),
-       em = Qm(1349),
-       Fm = Qm.n(em),
-       bm = Qm(5891),
-       Vm = Qm(5899),
-       Dm = Qm(1934),
-       um = Qm(7469),
+     var EU = aU(76),
+       cU = aU(40178),
+       XU = aU(28),
+       dU = aU(1609),
+       HU = aU(5559),
+       sU = aU(8025),
+       hU = aU(2020),
+       DU = aU(3149),
+       vU = aU(2027),
+       AU = aU(5038),
+       nU = aU(2018),
+       MU = aU(1702),
+       KU = aU(2370),
+       VU = aU(3166),
+       bU = aU(3212),
+       CU = aU(1482),
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L25-L28` → after: `L26-L147`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L26-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L26-L147) · [Before (L25-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L25-L28)

```diff
-       tm = Qm(63),
-       Jm = Qm(1807),
-       Am = Qm(1929),
-       Zm = Qm(1375);
+       fU = aU(1484),
+       WU = aU(40166),
+       qU = aU(2618);
+     const lU = new Set(Object.keys({
+       invalid: !0,
+       notYetRedeemable: !0,
+       loginRequired: !0,
+       verifyHuman: !0,
+       rateLimited: !0,
+       dailyLimit: !0,
+       notEligible: !0,
+       unavailable: !0
+     }));
+ 
+     function RU(UU) {
+       if ("object" !== typeof UU || null === UU) return null;
+ ... (106 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L32-L45` → after: `L151-L152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L151-L152) · [Before (L32-L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L32-L45)

```diff
-         close: xm,
-         children: Qm
-       } = mm;
-       return (0, tm.createPortal)((0, Zm.jsx)(Jm.b, {
-         close: xm,
-         body: Qm
-       }), (0, Am.g)())
-     }
- 
-     function om(mm) {
-       let {
-         title: xm,
-         close: Qm,
-         onContinue: am
+         initialCode: pU,
+         onSpend: aU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L49-L53` → after: `L156-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L156-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L156-L226) · [Before (L49-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L49-L53)

```diff
-       } = (0, Xm.A)(), [nm, gm] = (0, ym.useState)(!1);
-       return (0, Zm.jsx)(km, {
-         close: Qm,
-         children: (0, Zm.jsxs)("div", {
-           className: "GiftCardCheckoutStep",
+       } = (0, dU.J)(), TU = NU(), {
+         userContext: fU,
+         isUserContextUpdating: WU
+       } = (0, CU.d)(), {
+         gameState: qU
+       } = (0, XU.o)(["gameState"]), lU = (0, bU.b)(), [RU, FU] = (0, EU.useState)((() => uU(pU))), [IU, BU] = (0, EU.useState)({
+         kind: "enter"
+       }), [LU, GU] = (0, EU.useState)(!1), [SU, iU] = (0, EU.useState)(null), [jU, eU] = (0, EU.useState)(null), [QU, tU] = (0, EU.useState)(0), JU = (0, EU.useRef)(null), yU = (0, EU.useRef)(new Set), kU = (0, cU.h)(RU), oU = fU.isLoggedIn();
+       (0, EU.useEffect)((() => {
+         iU(null)
+       }), [oU]), (0, EU.useEffect)((() => {
+         if (null === jU) return;
+         const UU = setTimeout((() => {
+           eU(null)
+         }), zU);
+         return () => {
+ ... (55 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L55-L68` → after: `L228-L305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L228-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L228-L305) · [Before (L55-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L55-L68)

```diff
-             children: xm
-           }), (0, Zm.jsxs)("label", {
-             className: "GiftCardConsent",
-             children: [(0, Zm.jsx)(um.c, {
-               checked: nm,
-               onChange: mm => {
-                 gm(mm.target.checked)
-               }
-             }), Om("giftCard:consent")]
-           }), (0, Zm.jsx)(Dm.l, {
-             className: "GiftCardCheckoutContinue",
-             disabled: !nm,
-             onClick: am,
-             children: Om("giftCard:continueToCheckout")
+             children: rU("giftCardRedeem:title")
+           }), (0, xU.jsx)("div", {
+             className: "GiftCardRedeemText",
+             children: rU("giftCardRedeem:alreadyRedeemed")
+           })]
+         }) : (0, xU.jsxs)(xU.Fragment, {
+           children: [(0, xU.jsx)(MU.c, {
+             children: rU("giftCardRedeem:doneTitle")
+           }), (0, xU.jsxs)("div", {
+             className: "GiftCardRedeemAdded",
+             children: ["+", (0, xU.jsx)(AU.j, {
+               amount: IU.gems
+             })]
+           })]
+         }), (0, xU.jsxs)("div", {
+           className: "GiftCardRedeemBalance SmallTextBold",
+ ... (62 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L71-L92` → after: `L308-L314`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR308) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L308-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L308-L314) · [Before (L71-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L71-L92)

```diff
-       })
-     }
-     var Sm = Qm(39605),
-       Tm = Qm(39980),
-       rm = Qm(2333),
-       dm = Qm(6111),
-       sm = Qm(2307),
-       Gm = Qm(39955);
-     const fm = 40,
-       hm = 200,
-       Um = "GiftCardPrinting";
- 
-     function Nm(mm) {
-       let {
-         card: xm,
-         to: Qm,
- ... (6 more removed lines; see GitHub link above)
+       }
+       const Up = null !== kU && kU !== jU,
+         pp = () => {
+           Up && (iU(null), BU({
+             kind: "confirm"
+           }))
+         };
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L94-L119` → after: `L316-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR316) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L316-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L316-L341) · [Before (L94-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L94-L119)

```diff
-         className: "GiftCardPrintCard",
-         children: [(0, Zm.jsx)("div", {
-           className: "GiftCardPrintCardBrand",
-           children: "bloxd.io"
-         }), "" !== Qm && (0, Zm.jsx)("div", {
-           children: nm("giftCard:printCardTo", {
-             name: Qm
-           })
-         }), (0, Zm.jsx)("div", {
-           className: "GiftCardPrintCardGems",
-           children: nm("giftCard:codeGems", {
-             gems: xm.gems.toLocaleString()
-           })
-         }), "" !== Om && (0, Zm.jsx)("p", {
-           className: "GiftCardPrintCardMessage",
-           children: Om
- ... (10 more removed lines; see GitHub link above)
+         className: "GiftCardRedeemStep",
+         "data-replay-mask-input": !0,
+         children: [(0, xU.jsx)(MU.c, {
+           children: rU("giftCardRedeem:title")
+         }), (0, xU.jsx)(KU.e, {
+           className: "GiftCardRedeemInput",
+           domRef: JU,
+           defaultValue: RU,
+           placeholderText: rU("giftCardRedeem:codePlaceholder"),
+           ariaLabel: rU("giftCardRedeem:codeLabel"),
+           maxLength: 32,
+           autoCapitalize: "characters",
+           autoCorrect: "off",
+           enterKeyHint: "go",
+           onValueChange: UU => {
+             FU(UU), null === SU || null !== jU && (0, cU.h)(UU) === jU || iU(null)
+ ... (10 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L755` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L346) · [Before (L755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L755)

```diff
-   39858: (mm, xm, Qm) => {
+   40157: (UU, pU, aU) => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L757` → after: `L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L348) · [Before (L757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L757)

```diff
-       b: () => cm,
+       d: () => XU,
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L760-L775` → after: `L351-L362`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L351-L362)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L351-L362) · [Before (L760-L775)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L760-L775)

```diff
-     const am = Qm.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
-       Xm = Qm.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
-       Om = Qm.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
-       nm = Qm.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
-       gm = Qm.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
-       Ym = new Map([
-         [2100, am],
-         [5250, Om],
-         [11e3, nm],
-         [22e3, gm]
-       ]);
- 
-     function cm(mm) {
-       return Ym.get(mm)
-     }
-     const Km = Xm
+     var EU = aU(106),
+       cU = aU(5026);
+ 
+     function XU() {
+       const UU = EU.featureFlags.isOwnTopLevelSite,
+         pU = cU.d.useAnswer(UU);
+       return UU ? null === pU ? null : pU ? "on" : "off" : "offSite"
+     }
+ 
+     function dU() {
+       return "on" === XU()
+     }
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L777` → after: `L364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR364) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L364) · [Before (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L777)

```diff
-   39597: (mm, xm, Qm) => {
+   40174: (UU, pU, aU) => {
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L781` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L367-L368) · [Before (L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L781)

```diff
-       i: () => gm
+       f: () => cU,
+       h: () => HU
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L783` → after: `L370`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L370) · [Before (L783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L783)

```diff
-     var am = Qm(39594);
+     var EU = aU(40166);
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L808` → after: `L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L395) · [Before (L808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L808)

```diff
-           return mm(am.l);
+           return UU(EU.j);
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L811` → after: `L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L398) · [Before (L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L811)

```diff
-           return mm(`giftCardRedeem:${xm.reason}`, {
+           return UU(`giftCardRedeem:${pU.reason}`, {
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L819` → after: `L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L406) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L819)

```diff
-           return mm(`giftCardRedeem:${xm.reason}`)
+           return UU(`giftCardRedeem:${pU.reason}`)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L827-L903` → after: `L414`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR414) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L414) · [Before (L827-L903)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L827-L903)

```diff
-   39849: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       c: () => Xm
-     });
-     var am = Qm(1375);
- 
-     function Xm(mm) {
-       let {
-         title: xm
-       } = mm;
-       return (0, am.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, am.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: xm
-         })
- ... (61 more removed lines; see GitHub link above)
+   40166: (UU, pU, aU) => {
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L907-L909` → after: `L418-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR418) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L418-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L418-L420) · [Before (L907-L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L907-L909)

```diff
-       l: () => Om,
-       m: () => gm,
-       p: () => nm
+       j: () => XU,
+       k: () => HU,
+       m: () => dU
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L922` → after: `L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L433) · [Before (L922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L922)

```diff
-   39605: (mm, xm, Qm) => {
+   40178: (UU, pU, aU) => {
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L924-L926` → after: `L435-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR435) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L435-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L435-L437) · [Before (L924-L926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L924-L926)

```diff
-       b: () => Xm,
-       f: () => gm,
-       g: () => nm
+       c: () => cU,
+       e: () => HU,
+       h: () => dU
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/291.js` (Changed code · before: `L945-L946` → after: `L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1adeR456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-3761c67a982492ad36a27e1b70649242351ce47d91b0041887704d1e248f1ade) · [After (L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/291.js#L456) · [Before (L945-L946)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/291.js#L945-L946)

```diff
-   },
-   43151: () => {}
+   }
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/292.js` (f61kqq.249dffbe → emduab.0f45d2ca)

- **File**: `bundles/preprod.bloxd.io/chunks/js/292.js` (38 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93)

#### 1. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L4-L43` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L6) · [Before (L4-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L4-L43)

```diff
-   39639: (mm, xm, Qm) => {
-     Qm.d(xm, {
-       d: () => Om,
-       f: () => Xm,
-       h: () => am
-     });
-     const am = 64,
-       Xm = 1e6;
-     class Om {
-       constructor() {
-         this.timedTotal = 0, this.usTotal = 0, this.primed = !1, this.timed = 0, this.us = 0
-       }
-       read(mm, xm) {
-         const Qm = mm - this.timedTotal >>> 0,
-           Om = xm - this.usTotal >>> 0,
-           nm = this.primed;
- ... (24 more removed lines; see GitHub link above)
+   43714: (UU, pU, aU) => {
+     aU.r(pU), aU.d(pU, {
+       default: () => zp
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L45-L46` → after: `L8-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L8-L24) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L45-L46)

```diff
-     var am = Qm(941),
-       Xm = Qm(16),
+     aU(43717);
+     var EU = aU(2185),
+       cU = aU(1609),
+       XU = aU(5414),
+       dU = aU(6948),
+       HU = aU(8047),
+       sU = aU(2071),
+       hU = aU(40449),
+       DU = aU(1651),
+       vU = (aU(5949), aU(76)),
+       AU = aU(1423),
+       nU = aU.n(AU),
+       MU = aU(5955),
+       KU = aU(5962),
+       VU = aU(2018),
+       bU = aU(7609),
+ ... (1 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L48-L55` → after: `L26-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L26-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L26-L28) · [Before (L48-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L48-L55)

```diff
-       nm = Qm(2162),
-       gm = Qm(6945),
-       Ym = Qm(6670),
-       cm = Qm(6675),
-       Km = Qm(6654),
-       ym = Qm(6667);
-     Qm(3908), Qm(3923);
-     let em = null;
+       TU = aU(1901),
+       fU = aU(2016),
+       WU = aU(1455);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L57-L126` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L30-L33) · [Before (L57-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L57-L126)

```diff
-     function Fm() {
-       return null !== em && !(0, Om.isMobile)()
-     }
-     var bm = Qm(6684),
-       Vm = Qm(6698),
-       Dm = Qm(32);
-     class um {
-       constructor() {
-         this.windows = 0, this.fpsSum = 0, this.masked = !1, this.clean = 0, this.cleanFpsSum = 0, this.minFps = 1 / 0, this.cleanMinFps = 1 / 0, this.gpuTimed = 0, this.gpuUs = 0, this.held = 0, this.mainMs = 0, this.mainSpanMs = 0, this.cleanMainMs = 0, this.cleanMainSpanMs = 0
-       }
-       add(mm, xm, Qm) {
-         this.windows += xm, this.fpsSum += mm * xm, this.minFps = Math.min(this.minFps, mm), this.masked ||= Qm.masked, Qm.masked || (this.clean += xm, this.cleanFpsSum += mm * xm, this.cleanMinFps = Math.min(this.cleanMinFps, mm)), this.held += Qm.held, this.mainMs += Qm.mainMs, … [truncated]
-       }
-       fps() {
-         return this.clean > 0 ? this.cleanFpsSum / this.clean : this.fpsSum / this.windows
-       }
- ... (54 more removed lines; see GitHub link above)
+     function qU(UU) {
+       let {
+         close: pU,
+         children: aU
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L128-L544` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L35-L38) · [Before (L128-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L128-L544)

```diff
-       return !Om && (am && !nm || xm) ? Xm && !Qm ? "hold" : "rise" : Xm ? mm.dropping ? "break" : "hold" : (Om ? am || xm : am && !Qm) ? "hold" : "break"
-     }
-     const hm = Pm.windowMs,
-       Um = Pm.settleMs,
-       Nm = Pm.graceMs,
-       wm = Pm.minIntervals,
-       Im = 1e3 * wm / hm,
-       Em = Math.floor(1e4 / hm),
-       Bm = Zm.backoffMs,
-       pm = Zm.maxMs;
- 
-     function lm(mm, xm) {
-       return xm > 0 ? Math.round(mm / xm * 1e3) / 1e3 : 0
-     }
-     class Mm {
-       constructor(mm, xm) {
- ... (401 more removed lines; see GitHub link above)
+       return (0, rU.createPortal)((0, WU.jsx)(TU.b, {
+         close: pU,
+         body: aU
+       }), (0, fU.d)())
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L554-L557` → after: `L42-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L42-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L42-L71) · [Before (L554-L557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L554-L557)

```diff
-       var xm;
-       const Qm = Math.floor(mm + 1e-6),
-         am = null !== (xm = Lm[Qm]) && void 0 !== xm ? xm : "many";
-       return mm - Qm < .001 ? am : `${am} plus`
+       let {
+         title: pU,
+         close: aU,
+         onContinue: EU
+       } = UU;
+       const {
+         t: XU
+       } = (0, cU.J)(), [dU, HU] = (0, vU.useState)(!1);
+       return (0, WU.jsx)(qU, {
+         close: aU,
+         children: (0, WU.jsxs)("div", {
+           className: "GiftCardCheckoutStep",
+           children: [(0, WU.jsx)(CU.c, {
+             children: pU
+           }), (0, WU.jsxs)("label", {
+             className: "GiftCardConsent",
+ ... (14 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L562-L563` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L85-L88) · [Before (L562-L563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L562-L563)

```diff
-         fps: xm,
-         targetFps: Qm
+         card: pU,
+         to: aU,
+         from: EU,
+         message: XU
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L567-L570` → after: `L91-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L91-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L91-L121) · [Before (L567-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L567-L570)

```diff
-         cleanShare: am,
-         dropShare: Xm
-       } = cm.b.target;
-       return xm >= Qm * am ? "fps at target" : xm < Qm * Xm ? "fps dropping" : "fps near target"
+         t: dU
+       } = (0, cU.J)();
+       return (0, WU.jsxs)("div", {
+         className: "GiftCardPrintCard",
+         children: [(0, WU.jsx)("div", {
+           className: "GiftCardPrintCardBrand",
+           children: "bloxd.io"
+         }), "" !== aU && (0, WU.jsx)("div", {
+           children: dU("giftCard:printCardTo", {
+             name: aU
+           })
+         }), (0, WU.jsx)("div", {
+           className: "GiftCardPrintCardGems",
+           children: dU("giftCard:codeGems", {
+             gems: pU.gems.toLocaleString()
+           })
+ ... (15 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L575-L576` → after: `L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L127) · [Before (L575-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L575-L576)

```diff
-         dpr: xm,
-         displayScale: Qm
+         cards: aU
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L578` → after: `L129-L187`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L129-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L129-L187) · [Before (L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L578)

```diff
-       return null === Qm ? "display scale none" : Math.abs(xm - Qm) < .001 ? "display scale same" : "display scale zoomed"
+       const {
+         t: EU
+       } = (0, cU.J)(), [XU, dU] = (0, vU.useState)(aU[0].code), [HU, sU] = (0, vU.useState)(""), [hU, DU] = (0, vU.useState)(""), [AU, nU] = (0, vU.useState)(""), MU = null !== (pU = aU.find((UU => UU.code === XU))) && void 0 !== pU ? pU : aU[0];
+       (0, xU.b)(uU, !0);
+       const KU = UU => `${EU("giftCard:codeGems",{gems:UU.gems.toLocaleString()})} \xb7 ${(0,RU.e)(UU.code)}`,
+         bU = {
+           card: MU,
+           to: HU,
+           from: hU,
+           message: AU
+         };
+       return (0, WU.jsxs)("div", {
+         className: "GiftCardPrint",
+         children: [(0, WU.jsx)("h2", {
+           children: EU("giftCard:printTitle")
+         }), (0, WU.jsxs)("div", {
+ ... (43 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L581-L694` → after: `L204-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L204-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L204-L209) · [Before (L581-L694)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L581-L694)

```diff
-     function mx() {
-       var mm, xm;
-       if ("undefined" === typeof document) return !1;
-       const Qm = document;
-       return null !== (null !== (mm = null !== (xm = Qm.fullscreenElement) && void 0 !== xm ? xm : Qm.webkitFullscreenElement) && void 0 !== mm ? mm : null) || "function" === typeof window.matchMedia && window.matchMedia("(display-mode: fullscreen)").matches
-     }
-     const xx = new class {
-       constructor() {
-         this.sent = new Set, this.governorSent = 0
-       }
-       take(mm) {
-         const xm = !qm.includes(mm) && !zm.includes(mm);
-         return !(this.sent.has(mm) || xm && this.governorSent >= 3) && (this.sent.add(mm), xm && this.governorSent++, !0)
-       }
-     };
-     var Qx = Qm(39642);
- ... (98 more removed lines; see GitHub link above)
+     function tU(UU, pU) {
+       const aU = pU.filter((pU => void 0 !== pU.intentId && UU.includes(pU.intentId))),
+         EU = new Set(aU.map((UU => UU.intentId)));
+       return {
+         bought: aU,
+         unlisted: UU.filter((UU => !EU.has(UU)))
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L708-L709` → after: `L213-L238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L213-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L213-L238) · [Before (L708-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L708-L709)

```diff
-     function Jx() {
-       return (0, Km.b)() || (0, Vm.h)()
+     function JU(UU) {
+       let {
+         card: pU
+       } = UU;
+       const {
+         t: aU
+       } = (0, cU.J)(), EU = pU.gems.toLocaleString();
+       return (0, WU.jsxs)("li", {
+         className: "GiftCardCode",
+         children: [(0, WU.jsx)("span", {
+           className: "SmallTextBold",
+           children: aU("giftCard:codeGems", {
+             gems: EU
+           })
+         }), "active" === pU.status ? (0, WU.jsx)(FU.c, {
+           text: (0, RU.e)(pU.code)
+ ... (10 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L712-L713` → after: `L241-L307`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L241-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L241-L307) · [Before (L712-L713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L712-L713)

```diff
-     function Ax() {
-       return (0, Km.i)() && !(0, Vm.h)()
+     function yU(UU) {
+       let {
+         intentIds: pU
+       } = UU;
+       const {
+         t: aU
+       } = (0, cU.J)(), [EU, XU] = (0, vU.useState)(null), [dU, HU] = (0, vU.useState)(!1), [sU, hU] = (0, vU.useState)(!0), [DU, AU] = (0, vU.useState)(0), [nU, MU] = (0, vU.useState)(pU);
+       nU !== pU && (MU(pU), AU(0)), (0, vU.useEffect)((() => {
+         let UU, aU = !1;
+         hU(!0);
+         const EU = pU => {
+           hU(!1);
+           const aU = QU[DU];
+           pU || void 0 === aU || (UU = setTimeout((() => {
+             AU(DU + 1)
+           }), aU))
+ ... (51 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L715-L725` → after: `L309-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R309) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L309-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L309-L337) · [Before (L715-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L715-L725)

```diff
- 
-     function Zx() {
-       const mm = tx(),
-         xm = (0, Ym.r)(mm);
-       if (Jx()) return function(mm, xm) {
-         const Qm = Cx(mm, xm) + 1;
-         return mm.slice(Qm < mm.length ? Qm : 0)
-       }(xm, mm);
-       if (Ax()) {
-         const Qm = Cx(xm, mm);
-         return xm.slice(Qm, Qm + 2)
+     var kU = aU(40451),
+       oU = aU(2180),
+       gU = aU(2896),
+       mU = aU(4144),
+       wU = aU(5669),
+       OU = aU(5660),
+       Up = aU(5676),
+       pp = aU(5941);
+     const ap = 15e3,
+       Ep = new Map(oU.d.map((UU => {
+         const pU = gU.o.findIndex((pU => {
+           let {
+             usdPrice: aU,
+             amount: EU
+           } = pU;
+           return aU === UU.usdPrice && EU === UU.gems
+ ... (13 more added lines; see GitHub link above)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L738-L743` → after: `L341-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L341-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L341-L393) · [Before (L738-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L738-L743)

```diff
-     function Sx(mm) {
-       return null === (0, ym.h)() || kx() ? null : (0, ym.c)((0, Ym.r)(mm), mm)
-     }
-     let Tx = null,
-       rx = -1;
-     const dx = new Set;
+     function dp(UU, pU, aU, EU) {
+       var cU;
+       return {
+         definition: UU,
+         tier: null !== (cU = Ep.get(UU.sku)) && void 0 !== cU ? cU : 0,
+         bonusPercent: (0, mU.b)({
+           usdPrice: UU.usdPrice,
+           amount: UU.gems
+         }, EU),
+         package: pU,
+         price: aU
+       }
+     }
+ 
+     function Hp() {
+       var UU, pU, aU;
+ ... (37 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L746-L761` → after: `L396-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L396-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L396-L418) · [Before (L746-L761)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L746-L761)

```diff
-       dx.has(mm) || (dx.add(mm), (0, Fx.m)(xm))
-     }
-     let Gx = null;
- 
-     function fx() {
-       if (null === Gx) {
-         const mm = new URLSearchParams(window.location.search).get("stepProbe"),
-           {
-             keepShare: xm,
-             weakKeepShare: Qm
-           } = cm.b.probe;
-         if (null === mm) Gx = 0;
-         else {
-           const am = Number(mm),
-             Xm = 1 === am ? (0, gx.h)() ? Qm : xm : am > .5 && am < 1 ? am : 0;
-           0 !== am && 0 === Xm && console.warn(`?stepProbe=${mm} is not 0, 1 or a share over 0.5 and under 1: the probe is off`), Gx = Xm
+       const aU = Dp[UU];
+       return (Math.floor(pU / aU) + 1) * aU
+     }
+     var Ap = aU(5808),
+       np = aU(5761),
+       Mp = aU(5825),
+       Kp = aU(31),
+       Vp = aU(1628);
+     async function bp(UU, pU, aU, EU) {
+       try {
+         const {
+           intentId: cU
+         } = await UU.purchasePackage(pU, {
+           hostInput: {
+             source: "giftCardPage",
+             ...aU ? GU.k : {}
+ ... (7 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L778-L780` → after: `L429-L433`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L429-L433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L429-L433) · [Before (L778-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L778-L780)

```diff
-         untilEpochMs: Date.now() + (mm.untilMs - performance.now()),
-         backoffMs: mm.backoffMs,
-         fps: mm.fps
+         kind: "info",
+         key: "giftCard:paymentUnconfirmed",
+         values: {
+           reference: UU
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L785-L796` → after: `L438-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L438-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L438-L452) · [Before (L785-L796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L785-L796)

```diff
-       return void 0 === mm || "number" !== typeof mm.fps ? null : {
-         untilMs: performance.now() + (mm.untilEpochMs - Date.now()),
-         backoffMs: mm.backoffMs,
-         fps: mm.fps
-       }
-     }
-     let Ix = null;
- 
-     function Ex() {
-       if (null === Ix) {
-         const mm = new URLSearchParams(window.location.search).get("msaa");
-         Ix = Xm.e.get("clientEscMenuOptions").antiAliasing && ("0" === mm || "1" !== mm && (!(0, gm.d)("antiAliasing") && (0, gx.h)() || !(0, gm.d)("antiAliasing") && (0, Vm.h)()))
+       const pU = (0, sp.e)(UU);
+       if (void 0 === pU) return null;
+       const {
+         window: aU,
+         openCheckouts: EU
+       } = pU;
+       return EU ? {
+         kind: "error",
+         key: "giftCard:capOpenCheckouts"
+       } : {
+         kind: "error",
+         key: "giftCard:capReached",
+         values: {
+           time: (0, LU.f)(vp(aU, Date.now()))
+         }
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L802-L803` → after: `L457-L463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L457-L463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L457-L463) · [Before (L802-L803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L802-L803)

```diff
-       return Ex() || (0, nx.i)()
-     }
+       const UU = (0, Mp.b)(),
+         [pU, aU] = (0, vU.useState)(null),
+         [EU, cU] = (0, vU.useState)([]),
+         [XU, dU] = (0, vU.useState)((() => rp)),
+         [HU] = (0, vU.useState)((() => new Ap.c(Up.getBillingClient, Up.addPurchaseRecordOrTimerListener))),
+         sU = (0, vU.useRef)(new Set),
+         hU = (0, vU.useRef)(!1);
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L805-L844` → after: `L465-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L465-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L465-L533) · [Before (L805-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L805-L844)

```diff
-     function px(mm) {
-       const xm = "number" === typeof mm ? Date.now() - mm : -1;
-       return xm >= 0 && xm < ux
-     }
-     let lx = null;
- 
-     function Mx() {
-       return lx ??= (0, Om.getDeviceDefaultPixelScale)(), ix(lx)
-     }
- 
-     function ix(mm) {
-       const xm = Xm.e.get("clientEscMenuOptions");
-       return xm.pixelSmoothing && !(0, gm.d)("pixelScale") && xm.pixelScale === mm
-     }
- 
-     function Wx() {
- ... (24 more removed lines; see GitHub link above)
+       function DU(UU) {
+         cU((pU => pU.includes(UU) ? pU : [...pU, UU]))
+       }(0, vU.useEffect)((() => {
+         hU.current = !0;
+         const UU = HU.listen(),
+           pU = sU.current;
+         return () => {
+           hU.current = !1, UU();
+           for (const UU of pU) clearTimeout(UU);
+           pU.clear()
+         }
+       }), [HU]);
+       const AU = void 0 !== (null === pU || void 0 === pU ? void 0 : pU.pendingIntentId);
+       return {
+         buyHeld: UU || AU,
+         notice: pU,
+ ... (53 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L869-L890` → after: `L538-L543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L538-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L538-L543) · [Before (L869-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L869-L890)

```diff
-     function XQ() {
-       for (const mm of aQ) mm()
-     }
- 
-     function OQ() {
-       return xQ ? null : (ZQ(), null === Hx ? (null !== lx || null !== (0, Om.peekGpuVendor)() ? Mx() : ix(1)) ? Lx() : null : Mx() ? Hx.currentStep() : null)
-     }
- 
-     function nQ() {
-       const mm = function(mm) {
-         return Fm() ? em ? (0, ym.l)(mm) : (0, Ym.B)(mm) : null
-       }(tx());
-       if (null !== mm) return mm === gQ() ? null : mm;
-       const xm = OQ();
-       if (null === xm) return null;
-       const Qm = Zx(),
- ... (6 more removed lines; see GitHub link above)
+     function qp(UU) {
+       const pU = Math.max(1, UU);
+       return {
+         "--gift-card-columns": pU,
+         "--gift-card-phone-columns": 4 === pU ? 2 : pU
+       }
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L894-L897` → after: `L547-L627`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L547-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L547-L627) · [Before (L894-L897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L894-L897)

```diff
-       if (Ax()) return Zx()[Lx()];
-       if (!Jx()) return gQ();
-       const mm = Zx();
-       return mm[Cx(mm, tx())]
+       const {
+         t: UU
+       } = (0, cU.J)(), {
+         onSale: pU,
+         cards: aU,
+         waiverRequired: EU
+       } = Hp(), {
+         buyHeld: XU,
+         notice: dU,
+         boughtIntentIds: HU,
+         waiverRefused: sU,
+         buy: hU
+       } = Wp(), DU = EU || sU, [AU, bU] = (0, vU.useState)(null);
+       if (HU.length > 0) return (0, WU.jsx)(yU, {
+         intentIds: HU
+       });
+ ... (65 more added lines; see GitHub link above)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L901-L902` → after: `L634-L658`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L634-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L634-L658) · [Before (L901-L902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L901-L902)

```diff
-       const mm = null === Hx || Fm() ? null : nQ();
-       return null !== mm && mm !== YQ()
+       const {
+         t: UU
+       } = (0, cU.J)(), [pU, aU] = (0, vU.useState)(!1);
+       return (0, WU.jsxs)(WU.Fragment, {
+         children: [(0, WU.jsx)(Fp.d, {
+           onClick: () => {
+             aU(!0)
+           },
+           children: UU("giftCard:termsTitle")
+         }), pU && (0, WU.jsx)(qU, {
+           close: () => {
+             aU(!1)
+           },
+           children: (0, WU.jsxs)("div", {
+             className: "GiftCardTerms",
+             children: [(0, WU.jsx)(CU.c, {
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L906-L907` → after: `L664-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L664-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L664-L747) · [Before (L906-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L906-L907)

```diff
-       const mm = null === Hx || Fm() ? null : nQ();
-       return null !== mm && mm > YQ()
+       const {
+         t: UU
+       } = (0, cU.J)();
+       return (0, Rp.o)() ? (0, WU.jsxs)(HU.h, {
+         children: [(0, WU.jsxs)("main", {
+           className: "GiftCardPageBody",
+           children: [(0, WU.jsxs)("header", {
+             className: "GiftCardPageHeader",
+             children: [(0, WU.jsx)("h1", {
+               className: "FullyFancyText",
+               children: UU("giftCard:heading")
+             }), (0, WU.jsx)("p", {
+               className: "SmallTextBold",
+               children: UU("giftCard:subline")
+             })]
+           }), (0, WU.jsx)(lp, {}), (0, WU.jsxs)("div", {
+ ... (68 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L911` → after: `L751-L756`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L751-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L751-L756) · [Before (L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L911)

```diff
-       XQ(), TQ("chosen", oQ())
+       const {
+         t: UU
+       } = (0, cU.J)();
+       return null === (0, XU.d)() ? null : (0, WU.jsx)("li", {
+         children: UU("giftCard:what3")
+       })
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L915-L949` → after: `L777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L777) · [Before (L915-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L915-L949)

```diff
-       return aQ.add(mm), () => {
-         aQ.delete(mm)
-       }
-     }
- 
-     function eQ(mm, xm, Qm) {
-       var Xm;
-       if (null !== Hx || xQ || (0, gx.t)()) return;
-       const Om = (0, Qx.j)(mm, xm, Qm);
-       null !== Om && ((0, gx.u)(Om.vendor), (0, Vm.l)(), "" !== Om.renderer && (0, am.E)(Om.vendor, Om.renderer)), QQ = `${mm}:${(null===Om||void 0===Om?void 0:Om.renderer)||(null===Om||void 0===Om?void 0:Om.vendor)||""}`, (null === (Xm = Ux()) || void 0 === Xm ? void 0 : Xm.gpu) … [truncated]
-         gpu: QQ
-       }), qx = null), AQ(), kQ.start(), document.addEventListener("visibilitychange", (() => {
-         if (document.hidden) try {
-           var mm, xm;
-           null === (mm = Tx) || void 0 === mm || mm.stop(), null === (xm = Hx) || void 0 === xm || xm.hidden()
-         } catch (Qm) {
- ... (19 more removed lines; see GitHub link above)
+       return sU.get(UU)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L953` → after: `L790-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R790) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L790-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L790-L793) · [Before (L953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L953)

```diff
-       VQ && rQ(mm)
+       return new Date(UU).toLocaleString(void 0, {
+         dateStyle: "medium",
+         timeStyle: "short"
+       })
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L957-L1133` → after: `L797-L800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L797-L800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L797-L800) · [Before (L957-L1133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L957-L1133)

```diff
-       var xm;
-       const Qm = null !== (xm = Ux()) && void 0 !== xm ? xm : {
-           gpu: QQ
-         },
-         am = Zx();
-       FQ = tx();
-       const Xm = Lx(),
-         nm = Ax();
-       bQ = !nm && am[0] === (0, Ym.r)(FQ)[0] && null === (0, Km.f)(), VQ = !nm && !(0, Vm.h)();
-       const gm = function(mm, xm, Qm) {
-           const am = mm.length - 1;
-           if (!(0, Om.isMobile)()) return (0, bm.j)() ? am : Math.max(Qm, (0, Ym.k)(mm, xm));
-           const Xm = (0, Ym.z)(mm, (0, Ym.B)(xm));
-           return fx() > 0 && (0, gx.h)() ? am : Math.min(am, Math.max(Qm, Xm + cm.b.pixels.mobileRungsBelowStart))
-         }(am, FQ, Xm),
-         em = function(mm, xm) {
- ... (161 more removed lines; see GitHub link above)
+       const pU = new Date(UU);
+       return pU.toDateString() === (new Date).toDateString() ? pU.toLocaleTimeString(void 0, {
+         timeStyle: "short"
+       }) : cU(UU)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L1243-L1247` → after: `L803-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L803-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L803-L823) · [Before (L1243-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L1243-L1247)

```diff
-     function oQ() {
-       var mm, xm, Qm, am, Xm;
-       return {
-         fps: null !== (mm = null === (xm = Hx) || void 0 === xm || null === (Qm = xm.windows.at(-1)) || void 0 === Qm ? void 0 : Qm.fps) && void 0 !== mm ? mm : null,
-         targetFps: null !== (am = null === (Xm = Hx) || void 0 === Xm ? void 0 : Xm.lastTarget()) && void 0 !== am ? am : null
+     function dU(UU, pU) {
+       switch (pU.reason) {
+         case "notYetRedeemable":
+           return UU("giftCardRedeem:notYetRedeemable", {
+             time: cU(pU.redeemableAt)
+           });
+         case "verifyHuman":
+           return UU("accountRecovery:verifyHuman");
+         case "tooFast":
+           return UU(EU.j);
+         case "rateLimited":
+         case "dailyLimit":
+           return UU(`giftCardRedeem:${pU.reason}`, {
+             time: XU(pU.retryAt)
+           });
+         case "invalid":
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/292.js` (Changed code · before: `L1252-L1261` → after: `L828`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93R828) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28...build/preprod.bloxd.io/emduab.0f45d2ca#diff-e0640866e88067b8843d4473febb0a17f3b80519058720dab2d8a413a222fa93) · [After (L828)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/emduab.0f45d2ca/bundles/preprod.bloxd.io/chunks/js/292.js#L828) · [Before (L1252-L1261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/9dc0a0a150a8c1691a8c60513fe7632d45b2aa28/bundles/preprod.bloxd.io/chunks/js/292.js#L1252-L1261)

```diff
-       const xm = {
-         fps: "left" === mm.why ? null : mm.fps,
-         targetFps: mm.targetFps
-       };
-       return void 0 !== mm.evidence && (xm.evidence = mm.evidence), xm
-     }
- 
-     function TQ(mm, xm) {
-       let Qm = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-       null !== Hx && tx() !== FQ || kQ.note(mm, xm, Qm)
+       return "invalid" === UU.reason || "notYetRedeemable" === UU.reason
```
