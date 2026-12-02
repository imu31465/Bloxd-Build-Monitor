# Changed — Bundle Modifications Report (Part 030 / 083)

- **Updated at**: `2026-12-03T00:33 JST`
- **Part**: `30 / 83` (**277** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 029](part-029.md) · [Part 031 →](part-031.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/96.js` (e4gpbt.0c8acc4d → rnibpp.06cc369f · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/96.js` (546 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7)

#### 185. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6267-L6270` → after: `L5057-L5060`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5057) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5057-L5060)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5057-L5060) · [Before (L6267-L6270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6267-L6270)

```diff
-     function Ig(VV, XV, PV, tV) {
-       if ("accuracy" !== VV) return PV <= 0 ? 1 : XV / PV;
-       const pV = Math.sqrt(-tV) - Math.sqrt(-PV);
-       return pV <= 0 ? 1 : 1 - (Math.sqrt(-XV) - Math.sqrt(-PV)) / pV * .94
+     function wU() {
+       return new Promise((UU => {
+         null !== PU && PU.reported >= VU ? UU() : pU = UU
+       }))
```

#### 186. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6273-L6283` → after: `L5063-L5069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5063-L5069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5063-L5069) · [Before (L6273-L6283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6273-L6283)

```diff
-     function Sg(VV) {
-       let {
-         iconName: XV
-       } = VV;
-       return CV.gameBridge.lookup("isItemName", XV) ? (0, bV.jsx)(YI.e, {
-         itemName: XV,
-         amount: 1
-       }) : (0, bV.jsx)(SV.e, {
-         name: XV,
-         className: "2x"
-       })
+     function KU() {
+       const UU = new TU;
+       return PU = UU, (0, DU.i)("remesh", (() => UU.dump())), (0, DU.c)("remeshStats", (() => {
+         console.log(UU.stats())
+       })), mU || (mU = !0, (0, qU.e)((UU => {
+         (0, DU.j)("remesh", UU)
+       }), wU)), UU
```

#### 187. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6287-L6299` → after: `L5073-L5152`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5073) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5073-L5152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5073-L5152) · [Before (L6287-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6287-L6299)

```diff
-       let {
-         currency: XV,
-         className: PV,
-         iconRef: tV
-       } = VV;
-       return (0, bV.jsx)("span", {
-         ref: tV,
-         className: PV,
-         style: {
-           color: XV.iconColour
-         },
-         children: (0, bV.jsx)(Sg, {
-           iconName: XV.icon
+       const oU = KU();
+       CU = new hU(oU, UU), UU.iG.meshProbe = CU, UU.on("beforeRender", (() => {
+         oU.frame(performance.now())
+       }))
+     }
+ 
+     function eU(UU, oU, yU) {
+       var qU;
+       null === (qU = CU) || void 0 === qU || qU.edit(UU, oU, yU)
+     }
+   },
+   41130: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => nU
+     });
+     var qU = yU(41132),
+ ... (64 more added lines; see GitHub link above)
```

#### 188. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6301` → after: `L5154-L5171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5154) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5154-L5171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5154-L5171) · [Before (L6301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6301)

```diff
-       })
+       }
+       return RU
+     }, TU.moveItemIntoIdxsClient = function(UU, oU, yU, qU, RU) {
+       const kU = UU.moveItemIntoIdxs(oU, yU, qU, RU),
+         {
+           actualMovedAmt: nU
+         } = kU;
+       if (0 !== nU) {
+         const UU = (0, MU.d)().client.inventoryPrediction.record(ZU.c.moveIntoIdxs(oU, yU, qU, nU));
+         (0, DU.sendColyMessage)(VU.Yh, {
+           UT: oU,
+           oT: yU,
+           yT: qU,
+           qT: nU,
+           FV: UU
+         })
+ ... (2 more added lines; see GitHub link above)
```

#### 189. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6304-L6312` → after: `L5189-L5194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5189) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5189-L5194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5189-L5194) · [Before (L6304-L6312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6304-L6312)

```diff
-       assaultRifle: "loadoutShop:classAssaultRifle",
-       battleRifle: "loadoutShop:classBattleRifle",
-       smg: "loadoutShop:classSmg",
-       shotgun: "loadoutShop:classShotgun",
-       marksman: "loadoutShop:classMarksman",
-       sniper: "loadoutShop:classSniper",
-       machineGun: "loadoutShop:classMachineGun",
-       pistol: "loadoutShop:classPistol",
-       machinePistol: "loadoutShop:classMachinePistol"
+       "Tier 1": VU(240, 240, 240),
+       "Tier 2": VU(0, 255, 0),
+       "Tier 3": VU(0, 130, 255),
+       "Tier 4": VU(200, 80, 255),
+       "Tier 5": VU(255, 200, 0),
+       None: VU(0, 0, 0)
```

#### 190. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6315-L6387` → after: `L5197-L5202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5197-L5202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5197-L5202) · [Before (L6315-L6387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6315-L6387)

```diff
-     function Zg(VV) {
-       let {
-         entry: XV,
-         stats: PV,
-         bars: tV,
-         compared: pV,
-         buy: fV,
-         canAfford: jV,
-         currency: ZV
-       } = VV;
-       const {
-         t: cV
-       } = (0, gV.F)(), {
-         meta: kV
-       } = XV;
-       return (0, bV.jsxs)("div", {
- ... (57 more removed lines; see GitHub link above)
+     function VU(UU, oU, yU) {
+       return new RU.Color3(UU / 255, oU / 255, yU / 255)
+     }
+ 
+     function kU(UU, oU, yU, qU) {
+       return new RU.c(UU / 255, oU / 255, yU / 255, qU)
```

#### 191. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6391-L6426` → after: `L5206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5206) · [Before (L6391-L6426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6391-L6426)

```diff
-       let {
-         entry: XV,
-         buy: PV,
-         canAfford: tV,
-         currency: pV
-       } = VV;
-       const {
-         meta: fV
-       } = XV;
-       return (0, bV.jsxs)("div", {
-         className: IV()("LoadoutCard", "LoadoutPerkCard", {
-           LoadoutCardEquipped: fV.equipped,
-           LoadoutCardLocked: !fV.unlocked
-         }),
-         children: [!fV.unlocked && (0, bV.jsx)(SV.e, {
-           name: "lock",
- ... (20 more removed lines; see GitHub link above)
+       return VU(UU[0], UU[1], UU[2])
```

#### 192. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6430-L6477` → after: `L5210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5210) · [Before (L6430-L6477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6430-L6477)

```diff
-       let {
-         entry: XV,
-         buy: PV,
-         canAfford: tV,
-         currency: pV
-       } = VV;
-       const {
-         t: fV
-       } = (0, gV.F)(), {
-         meta: jV,
-         item: cV
-       } = XV, kV = () => {
-         PV(XV.key, cV)
-       };
-       return (0, bV.jsxs)("div", {
-         className: "LoadoutCardFoot",
- ... (32 more removed lines; see GitHub link above)
+       return kU(UU[0], UU[1], UU[2], UU[3])
```

#### 193. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6480-L6559` → after: `L5213-L5228`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5213-L5228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5213-L5228) · [Before (L6480-L6559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6480-L6559)

```diff
-     function kg(VV) {
-       let {
-         shopInfo: XV,
-         selectedCategoryKey: PV,
-         selectCategory: pV,
-         buy: fV,
-         canAfford: IV,
-         currencyAmounts: SV
-       } = VV;
-       const {
-         t: jV
-       } = (0, gV.F)(), ZV = xS(XV), {
-         loadout: cV,
-         items: kV
-       } = XV[PV], LV = VV => IV(VV, (0, nI.b)(VV, null)), TV = {
-         buy: (VV, XV) => {
- ... (64 more removed lines; see GitHub link above)
+     function nU(UU, oU) {
+       if ((0, qU.P)(oU.qR) || (UU.direction1._x = oU.qR[0], UU.direction1._y = oU.qR[1], UU.direction1._z = oU.qR[2]), (0, qU.P)(oU.RR) || (UU.direction2._x = oU.RR[0], UU.direction2._y = oU.RR[1], UU.direction2._z = oU.RR[2]), (0, qU.P)(oU.DR) || (UU.minSize = oU.DR), (0, qU.P)( … [truncated]
+         var yU;
+         const qU = oU.MR,
+           RU = null !== (yU = UU.getColorGradients()) && void 0 !== yU ? yU : [];
+         if (RU.length === qU.length)
+           for (let UU = 0; UU < qU.length; UU++) RU[UU].gradient = qU[UU].timeFraction, RU[UU].color1 = ZU(qU[UU].minColor), RU[UU].color2 = ZU(qU[UU].maxColor);
+         else {
+           for (const oU of [...RU]) UU.removeColorGradient(oU.gradient);
+           for (const oU of qU) UU.addColorGradient(oU.timeFraction, ZU(oU.minColor), ZU(oU.maxColor))
+         }
+       }
+       if (!(0, qU.P)(oU.kR)) {
+         const yU = UU.isEmitting();
+         oU.kR && !yU ? UU.start() : !oU.kR && yU && UU.stop()
+       }
```

#### 194. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6563` → after: `L5232-L5233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5232-L5233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5232-L5233) · [Before (L6563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6563)

```diff
-       return XV.currency ? null === VV || void 0 === VV ? void 0 : VV[XV.currency] : void 0
+       const yU = UU.RP;
+       oU.worldOffset.x = -yU[0], oU.worldOffset.y = -yU[1], oU.worldOffset.z = -yU[2]
```

#### 195. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6566-L6591` → after: `L5236-L5238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5236-L5238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5236-L5238) · [Before (L6566-L6591)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6566-L6591)

```diff
-     function Tg(VV) {
-       let {
-         points: XV,
-         reached: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, gV.F)();
-       return (0, bV.jsxs)("div", {
-         className: IV()("LoadoutStep", {
-           LoadoutStepReached: PV
-         }),
-         title: tV("loadoutShop:pointsTooltip", {
-           points: XV
-         }),
-         children: [(0, bV.jsx)(SV.e, {
- ... (10 more removed lines; see GitHub link above)
+     function hU(UU, oU) {
+       const yU = UU.maxEmitBox.x - UU.minEmitBox.x;
+       UU.minEmitBox.x = oU[0], UU.minEmitBox.y = oU[1], UU.minEmitBox.z = oU[2], UU.maxEmitBox.x = oU[0] + yU, UU.maxEmitBox.y = oU[1] + yU, UU.maxEmitBox.z = oU[2] + yU
```

#### 196. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6594-L6637` → after: `L5241-L5242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5241-L5242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5241-L5242) · [Before (L6594-L6637)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6594-L6637)

```diff
-     function wg(VV) {
-       let {
-         slot: XV,
-         items: PV,
-         selected: tV,
-         onClick: pV
-       } = VV;
-       const {
-         t: fV
-       } = (0, gV.F)(), {
-         config: jV
-       } = XV, ZV = "gun" === jV.slot ? ng(Vg(PV, "gun")) : ng(Vg(PV, "perk")), cV = "gun" === jV.slot ? fV("loadoutShop:gun") : fV("loadoutShop:tier", {
-         tier: jV.tier
-       });
-       return (0, bV.jsxs)("button", {
-         type: "button",
- ... (28 more removed lines; see GitHub link above)
+     function PU(UU, oU, yU) {
+       UU.minEmitBox.x = oU[0], UU.minEmitBox.y = oU[1], UU.minEmitBox.z = oU[2], UU.maxEmitBox.x = yU[0], UU.maxEmitBox.y = yU[1], UU.maxEmitBox.z = yU[2]
```

#### 197. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6640-L6642` → after: `L5258-L5259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5258-L5259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5258-L5259) · [Before (L6640-L6642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6640-L6642)

```diff
-     function ng(VV) {
-       var XV;
-       return null !== (XV = VV.find((VV => VV.meta.equipped))) && void 0 !== XV ? XV : null
+     function TU(UU, oU, yU) {
+       return `${UU}|${oU}|${yU}`
```

#### 198. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6644-L6661` → after: `L5261-L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5261-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5261-L5263) · [Before (L6644-L6661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6644-L6661)

```diff
- 
-     function eg(VV) {
-       let {
-         items: XV,
-         buy: PV,
-         affordable: tV,
-         currencyAmounts: pV
-       } = VV;
-       const {
-         t: fV
-       } = (0, gV.F)(), IV = Vg(XV, "gun"), SV = ng(IV), jV = {};
-       for (const {
-           meta: gV
-         }
-         of IV) {
-         const VV = MS.c.get(`${gV.gun}GunStats`),
- ... (2 more removed lines; see GitHub link above)
+     const hU = new class {
+       constructor() {
+         this.ZV = new Map
```

#### 199. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6663-L6668` → after: `L5265-L5277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5265-L5277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5265-L5277) · [Before (L6663-L6668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6663-L6668)

```diff
-       const ZV = function(VV) {
-           const XV = {},
-             PV = {};
-           for (const pV of tg) {
-             XV[pV] = -1 / 0, PV[pV] = 1 / 0;
-             for (const tV in VV) XV[pV] = Math.max(XV[pV], VV[tV][pV]), PV[pV] = Math.min(PV[pV], VV[tV][pV])
+       init() {
+         (0, MU.onGameResetOnce)((() => {
+           this.removeAll()
+         }))
+       }
+       has(UU, oU, yU) {
+         if (0 === this.ZV.size) return !1;
+         const qU = this.ZV.get(TU(UU, oU, yU));
+         return void 0 !== qU && null === qU.disposeAt
+       }
+       forEachCell(UU) {
+         for (const {
+             pos: oU
```

#### 200. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6670-L6673` → after: `L5279-L5298`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5279) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5279-L5298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5279-L5298) · [Before (L6670-L6673)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6670-L6673)

```diff
-           const tV = {};
-           for (const pV in VV) {
-             tV[pV] = {};
-             for (const fV of tg) tV[pV][fV] = Math.max(.06, Ig(fV, VV[pV][fV], XV[fV], PV[fV]))
+           of this.ZV.values()) UU(oU[0], oU[1], oU[2])
+       }
+       addUnconfirmed(UU, oU, yU) {
+         this.add(UU, oU, yU, yU, !1)
+       }
+       removeIfUnconfirmed(UU, oU, yU) {
+         var qU;
+         0 !== this.ZV.size && !1 === (null === (qU = this.ZV.get(TU(UU, oU, yU))) || void 0 === qU ? void 0 : qU.confirmed) && this.remove(UU, oU, yU)
+       }
+       applyServerUpdate(UU) {
+         let {
+           ZV: oU,
+           MD: yU
+         } = UU;
+         for (const qU of yU) this.remove(qU[0], qU[1], qU[2]);
+         for (const {
+ ... (4 more added lines; see GitHub link above)
```

#### 201. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6675-L6767` → after: `L5300-L5317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5300-L5317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5300-L5317) · [Before (L6675-L6767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6675-L6767)

```diff
-           return tV
-         }(jV),
-         cV = SV ? jV[SV.meta.gun] : void 0,
-         [kV, LV] = fV("loadoutShop:comparing", {
-           gun: "\x01"
-         }).split("\x01");
-       return (0, bV.jsxs)(bV.Fragment, {
-         children: [SV && (0, bV.jsxs)("p", {
-           className: "LoadoutPickerNote",
-           children: [kV, (0, bV.jsx)("b", {
-             className: "LoadoutGold",
-             children: SV.key
-           }), LV]
-         }), (0, bV.jsx)("div", {
-           className: "LoadoutGunGrid",
-           children: IV.map((VV => (0, bV.jsx)(Zg, {
- ... (77 more removed lines; see GitHub link above)
+           of oU) this.add(qU, RU, DU, VU, !0)
+       }
+       remove(UU, oU, yU) {
+         if (0 === this.ZV.size) return;
+         const qU = TU(UU, oU, yU),
+           RU = this.ZV.get(qU);
+         RU && (this.ZV.delete(qU), (0, nU.g)().YG.deleteEntity(RU.eId))
+       }
+       removeOnceBlockLanded(UU, oU, yU) {
+         if (0 === this.ZV.size) return;
+         const qU = this.ZV.get(TU(UU, oU, yU));
+         qU && null === qU.disposeAt && (qU.disposeAt = Date.now() + 250)
+       }
+       removeInChunk(UU, oU, yU) {
+         if (0 !== this.ZV.size)
+           for (const qU of [...this.ZV.values()]) {
+ ... (2 more added lines; see GitHub link above)
```

#### 202. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6769-L6793` → after: `L5319-L5366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5319-L5366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5319-L5366) · [Before (L6769-L6793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6769-L6793)

```diff
-         })
-       })
-     }
-     var Eg = PV(36475);
- 
-     function Og(VV) {
-       let {
-         item: XV,
-         state: PV,
-         currency: tV
-       } = VV;
-       const {
-         t: pV
-       } = (0, gV.F)();
-       if ("done" === PV || "lost" === PV) {
-         var fV;
- ... (9 more removed lines; see GitHub link above)
+       }
+       dropExpired(UU) {
+         if (0 !== this.ZV.size)
+           for (const oU of [...this.ZV.values()]) null === oU.disposeAt ? UU > oU.landsAtMs + 500 && (console.warn(`Growing block at ${oU.pos.join(",")} never finished, removing its visual`), this.remove(oU.pos[0], oU.pos[1], oU.pos[2])) : UU >= oU.disposeAt && this.remove(oU.pos … [truncated]
+       }
+       add(UU, oU, yU, RU, DU) {
+         const MU = (0, nU.g)(),
+           hU = Date.now(),
+           PU = {
+             startedAtMs: hU - (yU - RU),
+             endsAtMs: hU + RU
+           },
+           pU = TU(UU[0], UU[1], UU[2]),
+           mU = this.ZV.get(pU);
+         if (mU) {
+           mU.landsAtMs = PU.endsAtMs, mU.confirmed = mU.confirmed || DU;
+ ... (32 more added lines; see GitHub link above)
```

#### 203. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6796-L6806` → after: `L5369-L5371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5369-L5371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5369-L5371) · [Before (L6796-L6806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6796-L6806)

```diff
-       return (0, bV.jsxs)("span", {
-         className: "BedwarsTilePrice",
-         children: [tV && (0, bV.jsx)(gg, {
-           currency: tV,
-           className: "BedwarsTilePriceIcon"
-         }), (0, bV.jsx)("b", {
-           children: (0, nI.b)(XV, null)
-         }), "short" === PV && (0, bV.jsx)(SV.e, {
-           name: "lock"
-         })]
-       })
+       removeAll() {
+         for (const UU of [...this.ZV.values()]) this.remove(UU.pos[0], UU.pos[1], UU.pos[2])
+       }
```

#### 204. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6808-L6852` → after: `L5373-L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5373-L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5373-L5454) · [Before (L6808-L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6808-L6852)

```diff
- 
-     function Fg(VV) {
-       var XV, PV, pV, fV, SV;
-       let {
-         itemKey: gV,
-         item: jV,
-         state: ZV,
-         currency: cV,
-         waiting: kV,
-         actions: LV
-       } = VV;
-       const TV = (0, tV.useRef)(null),
-         wV = (0, tV.useRef)({
-           itemKey: gV,
-           state: ZV,
-           actions: LV
- ... (29 more removed lines; see GitHub link above)
+   },
+   41110: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => oo
+     });
+     var qU = yU(224),
+       RU = yU(1493),
+       DU = yU(3363),
+       VU = yU(41156),
+       kU = yU(730),
+       MU = yU(411),
+       ZU = yU(11120),
+       nU = yU(41143),
+       TU = yU(11150),
+       hU = yU(40682);
+     var PU = yU(41103),
+ ... (66 more added lines; see GitHub link above)
```

#### 205. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6854-L6886` → after: `L5456-L5480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5456) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5456-L5480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5456-L5480) · [Before (L6854-L6886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6854-L6886)

```diff
-           const XV = "mouse" !== VV.pointerType;
-           eV.current = window.setTimeout((() => {
-             (VV => {
-               const XV = TV.current;
-               if (!nV.current || !XV) return;
-               const PV = CV && "buy" === wV.current.state;
-               if ((PV || VV) && (UV.current = !0, VV && wV.current.actions.showTip(wV.current.itemKey, XV), PV && wV.current.actions.attempt(wV.current.itemKey, XV, !1))) {
-                 XV.classList.add("BedwarsTileHolding");
-                 const VV = new AbortController;
-                 window.addEventListener("pointerdown", lV, {
-                   capture: !0,
-                   signal: VV.signal
-                 }), window.addEventListener("blur", lV, {
-                   signal: VV.signal
-                 }), document.addEventListener("visibilitychange", lV, {
-                   signal: VV.signal
- ... (17 more removed lines; see GitHub link above)
+         for (let UU = -1; UU <= 1; UU++)
+           for (let oU = -1; oU <= 1; oU++) pU([kU[0] + UU, kU[1], kU[2] + oU]);
+         for (let UU = 1; UU < 8; UU++) {
+           for (let oU = -1; oU <= 1; oU++) pU([kU[0] - 1, kU[1] + UU, kU[2] + oU]), pU([kU[0] + 1, kU[1] + UU, kU[2] + oU]), pU([kU[0] + oU, kU[1] + UU, kU[2] - 1]), pU([kU[0] + oU, kU[1] + UU, kU[2] + 1]);
+           pU([kU[0], kU[1] + UU, kU[2]], PU)
+         }
+         for (let UU = -3; UU <= 3; UU++)
+           for (let oU = -3; oU <= 3; oU++) 0 !== UU || 0 !== oU ? pU([kU[0] + UU, kU[1] + 8, kU[2] + oU]) : pU([kU[0] + UU, kU[1] + 8, kU[2] + oU], PU);
+         for (let UU = 8; UU < 10; UU++)
+           for (let oU = -3; oU <= 3; oU++) oU % 2 && (pU([kU[0] + oU, kU[1] + UU, kU[2] - 3]), pU([kU[0] + oU, kU[1] + UU, kU[2] + 3]), pU([kU[0] - 3, kU[1] + UU, kU[2] + oU]), pU([kU[0] + 3, kU[1] + UU, kU[2] + oU]));
+         return RU
+       },
+       YU = {
+         "Floor Creator": {
+           block: "Block of Gold",
+           makeGetPositions: UU => (oU, yU, qU) => {
+ ... (9 more added lines; see GitHub link above)
```

#### 206. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6888-L6889` → after: `L5482-L5484`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5482-L5484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5482-L5484) · [Before (L6888-L6889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6888-L6889)

```diff
-         onPointerEnter: VV => {
-           "mouse" === VV.pointerType && TV.current && LV.showTip(gV, TV.current)
+         "Ice Bridge": {
+           block: "Melting Ice",
+           makeGetPositions: JU
```

#### 207. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6891-L6892` → after: `L5486-L5488`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5486-L5488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5486-L5488) · [Before (L6891-L6892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6891-L6892)

```diff
-         onContextMenu: VV => {
-           VV.preventDefault()
+         "Maple Planks Bridge": {
+           block: "Maple Wood Planks",
+           makeGetPositions: JU
```

#### 208. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6894-L6896` → after: `L5490-L5492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5490-L5492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5490-L5492) · [Before (L6894-L6896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6894-L6896)

```diff
-         onClick: VV => {
-           const XV = UV.current && VV.detail > 0;
-           UV.current = !1, XV || TV.current && LV.attempt(gV, TV.current, !1)
+         "Messy Stone Bridge": {
+           block: "Messy Stone",
+           makeGetPositions: JU
```

#### 209. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L6898-L6953` → after: `L5494-L5513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5494-L5513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5494-L5513) · [Before (L6898-L6953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L6898-L6953)

```diff
-         children: [jV.badge && (0, bV.jsx)("span", {
-           className: "BedwarsTileBadge",
-           children: (0, bV.jsx)(EI.b, {
-             text: jV.badge.text
-           })
-         }), (null === (pV = jV.bedwars) || void 0 === pV ? void 0 : pV.tiers) && (0, bV.jsx)(Eg.c, {
-           owned: jV.bedwars.tiers.owned,
-           total: jV.bedwars.tiers.total
-         }), (0, bV.jsxs)("span", {
-           className: "BedwarsTileArt",
-           children: [jV.image && (0, bV.jsx)(CI, {
-             item: jV
-           }), (null !== (fV = jV.amount) && void 0 !== fV ? fV : 0) > 1 && (0, bV.jsx)("b", {
-             className: "BedwarsTileAmount",
-             children: jV.amount
-           })]
- ... (40 more removed lines; see GitHub link above)
+         ...MU.qd.reduce(((UU, oU) => (UU[`${oU} Popup Tower`] = {
+           block: `${oU} Wool`,
+           makeGetPositions: GU
+         }, UU)), {})
+       },
+       QU = Object.fromEntries(Object.entries(YU).map((UU => {
+         let [oU, {
+           block: yU,
+           makeGetPositions: qU
+         }] = UU;
+         return [oU, {
+           block: yU,
+           getPositions: qU(yU)
+         }]
+       }))),
+       AU = ["Updraft", "Snowdash", ...Object.keys(QU)];
+ ... (4 more added lines; see GitHub link above)
```

#### 210. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7080-L7086` → after: `L5516-L5518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5516-L5518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5516-L5518) · [Before (L7080-L7086)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7080-L7086)

```diff
-         quickBuy: "thumbs-up",
-         blocks: "cubes",
-         combat: "sword",
-         utility: "gear",
-         upgrades: "arrow-up",
-         lucky: "clover",
-         luckyUpgrades: "angles-up"
+       Updraft: UU => {
+         const oU = UU.YG.TUU(UU.zW);
+         return xU(oU), oU.applyImpulse([0, 1e3 / 30, 0]), !0
```

#### 211. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7088-L7267` → after: `L5520-L5545`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5520-L5545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5520-L5545) · [Before (L7088-L7267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7088-L7267)

```diff
-       vg = new Map([
-         [sg.f, "shield-halved"],
-         [sg.i, "gavel"],
-         [sg.m, "hammer"]
-       ]),
-       Dg = ["upgrades", "luckyUpgrades"];
- 
-     function Bg(VV) {
-       var XV, PV, pV;
-       const {
-         shopInfo: fV,
-         selectedCategoryKey: ZV,
-         selectCategory: kV,
-         canAfford: LV,
-         currencyAmounts: TV,
-         awaitingPurchase: wV,
- ... (164 more removed lines; see GitHub link above)
+       Snowdash: UU => {
+         var oU;
+         const yU = UU.YG.TUU(UU.zW);
+         xU(yU);
+         const qU = null !== (oU = UU.MRU) && void 0 !== oU ? oU : UU.camera.roU();
+         return qU[1] = 0, 0 !== KU().length(qU) && (KU().normalize(qU, qU), KU().scale(qU, qU, 30), yU.applyImpulse(qU), !0)
+       },
+       ...Object.entries(QU).reduce(((UU, oU) => {
+         let [yU, {
+           block: qU,
+           getPositions: RU
+         }] = oU;
+         return UU[yU] = function(UU, oU, yU) {
+           return qU => {
+             var RU;
+             const DU = (0, CU.d)(),
+ ... (10 more added lines; see GitHub link above)
```

#### 212. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7269-L7392` → after: `L5547-L5607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5547) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5547-L5607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5547-L5607) · [Before (L7269-L7392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7269-L7392)

```diff
-             })]
-           }), (0, bV.jsxs)("div", {
-             className: "BedwarsShopMain",
-             children: [(0, bV.jsx)("div", {
-               ref: KV,
-               className: "BedwarsShopWell",
-               "data-pad-initial-area": !0,
-               onScroll: () => {
-                 aV(null)
-               },
-               children: (0, bV.jsxs)("div", {
-                 className: IV()("BedwarsShopWellInner", {
-                   BedwarsShopWellInnerBoard: hV.length > 0
-                 }),
-                 children: [QV && (0, bV.jsx)("div", {
-                   className: "BedwarsShopRows",
- ... (108 more removed lines; see GitHub link above)
+               of TU) DU.ow(UU[0], UU[1], UU[2], ZU.i[oU].id);
+             const hU = DU.SRU(qU.zW).getSelectedSlotIndex(),
+               PU = DU.client.inventoryPrediction.predict(HU.c.remove(hU, 1, UU));
+             return (0, FU.sendColyMessage)(eU.jh, {
+               XV: MU,
+               EV: oU,
+               sV: kU,
+               FV: PU
+             }), !1
+           }
+         }(yU, qU, RU), UU
+       }), {})
+     };
+     var zU = yU(41120),
+       vU = yU(41141),
+       tU = yU(41115),
+ ... (45 more added lines; see GitHub link above)
```

#### 213. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7394-L7395` → after: `L5609-L5630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5609-L5630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5609-L5630) · [Before (L7394-L7395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7394-L7395)

```diff
-       constructor(VV) {
-         this.info = VV
+       constructor(UU, oU, yU, qU, RU, DU) {
+         this.heldItemCls = UU, this.hitEId = oU, this.distanceTravelled = yU, this.aV = qU, this.targetBlock = RU, this.sG = DU, this.Lh = void 0, this.bloxd = void 0, this.inven = void 0, this.selectedSlot = void 0, this.tryPutDownFluid = (UU, oU, yU) => {
+           if (this.bloxd.JF(...UU) === oU && this.bloxd.canUseBucketAtPos(this.Lh.zW, ...UU)) {
+             if (!ZU.i[yU].bP && !this.bloxd.playerCanChangePos(this.Lh.zW, ...UU)) return {
+               tookAction: !1,
+               preventAttack: !1
+             };
+             (0, CU.d)().ow(...UU, yU);
+             const oU = this.bloxd.client.inventoryPrediction.predict(this.Lh.MJ.creative ? null : HU.c.replace(this.selectedSlot, this.sG.name, "Bucket", {}));
+             return (0, FU.sendColyMessage)(eU.ti, {
+               HZ: UU,
+               FV: oU
+             }), lU.b.play((0, sU.e)("bucketEmpty"), 1), {
+               tookAction: !0,
+               preventAttack: !0
+             }
+ ... (6 more added lines; see GitHub link above)
```

#### 214. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7397-L7409` → after: `L5632-L5727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5632-L5727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5632-L5727) · [Before (L7397-L7409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7397-L7409)

```diff
-       static fromShopInfo(VV) {
-         const XV = {};
-         for (const PV in VV) {
-           const tV = !0 === VV[PV].redDot && !0 !== VV[PV].forceRemoveRedDot;
-           XV[PV] = {
-             redDot: tV,
-             items: {}
-           };
-           for (const pV in VV[PV].items) {
-             const tV = VV[PV].items[pV],
-               fV = !0 === tV.redDot && !0 !== tV.forceRemoveRedDot;
-             XV[PV].items[pV] = {
-               redDot: fV
+       performPrimaryFire() {
+         const UU = [this.checkThrowables];
+         for (const oU of UU) {
+           const UU = oU.call(this);
+           if (UU) return UU
+         }
+         return {
+           tookAction: !1,
+           preventAttack: !1
+         }
+       }
+       performGliderBoost() {
+         const UU = this.checkGliderFuel();
+         return UU || {
+           tookAction: !1,
+           preventAttack: !1
+ ... (80 more added lines; see GitHub link above)
```

#### 215. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7413` → after: `L5742-L5747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5742-L5747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5742-L5747) · [Before (L7413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7413)

```diff
-         return new og(XV)
+         if (null !== RU) {
+           var DU;
+           let UU = null === (DU = this.Lh.dqU) || void 0 === DU ? void 0 : DU.OC,
+             oU = XU;
+           if (this.heldItemCls.checkTargetedBlockCanBePlacedOver() && (UU = this.aV, oU = this.targetBlock), UU) return this.tryPutDownFluid(UU, oU, RU)
+         }
```

#### 216. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7415-L7418` → after: `L5749-L5798`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5749) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5749-L5798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5749-L5798) · [Before (L7415-L7418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7415-L7418)

```diff
-       anyCategoryHasRedDots() {
-         for (const VV in this.info)
-           if (this.categoryHasRedDot(VV)) return !0;
-         return !1
+       checkBowlHarvest() {
+         if (!this.sG) return;
+         if ("Bowl" !== this.sG.name && (!this.sG.name.includes("Bowl of Cranberries") || "Bowl of Cranberries" === this.sG.name)) return;
+         if (this.targetBlock !== (0, ZU.j)("Cranberries_stage2")) return;
+         if (!this.bloxd.playerCanChangePos(this.Lh.zW, ...this.aV)) return;
+         const UU = (0, ZU.j)("Cranberries_stage1");
+         let oU = this.selectedSlot;
+         if ("Bowl" === this.sG.name && this.sG.amount > 1 && (oU = this.inven.getFreeInventoryPosition(), null === oU)) return;
+         this.bloxd.ow(...this.aV, UU);
+         const yU = this.bloxd.getBowlItemName("Bowl of Cranberries", this.bloxd.getNumItemsInBowl(this.sG.name) + 1),
+           qU = this.bloxd.client.inventoryPrediction.predict(HU.c.fillContainer(this.selectedSlot, this.sG.name, yU, oU));
+         return (0, FU.sendColyMessage)(eU.sh, {
+           VZ: this.aV,
+           kZ: UU,
+           MZ: oU,
+           FV: qU
+ ... (34 more added lines; see GitHub link above)
```

#### 217. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7420-L7421` → after: `L5800-L5810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5800) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5800-L5810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5800-L5810) · [Before (L7420-L7421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7420-L7421)

```diff
-       doesCategoryExist(VV) {
-         return !(0, vP.K)(this.info[VV])
+       checkMobInteraction() {
+         var UU, oU;
+         if (!this.hitEId) return;
+         const yU = null === (UU = this.Lh.YG.DDU(this.hitEId)) || void 0 === UU ? void 0 : UU.lifeformType;
+         if (!kU.k.includes(yU)) return;
+         this.sendAltAction(eU.Zf), this.sendAltAction(eU._f);
+         const qU = (0, mU.i)(yU, null === (oU = this.sG) || void 0 === oU ? void 0 : oU.name);
+         return {
+           tookAction: qU,
+           preventAttack: qU
+         }
```

#### 218. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7423-L7424` → after: `L5812-L5824`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5812-L5824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5812-L5824) · [Before (L7423-L7424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7423-L7424)

```diff
-       categoryHasRedDot(VV) {
-         return !0 === this.info[VV].redDot
+       checkNameTag() {
+         var UU, oU;
+         if ("Name Tag" === (null === (UU = this.sG) || void 0 === UU ? void 0 : UU.name)) {
+           if (this.hitEId) {
+             var yU;
+             const UU = null === (yU = this.Lh.YG.DDU(this.hitEId)) || void 0 === yU ? void 0 : yU.lifeformType;
+             if (kU.k.includes(UU)) return
+           }
+           return rU.m.MT("EditNameTag", null !== (oU = this.sG.attributes.customAttributes.text) && void 0 !== oU ? oU : ""), {
+             tookAction: !0,
+             preventAttack: !0
+           }
+         }
```

#### 219. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7426-L7427` → after: `L5826-L5835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5826) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5826-L5835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5826-L5835) · [Before (L7426-L7427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7426-L7427)

```diff
-       updateCategoryRedDot(VV, XV) {
-         this.info[VV].redDot = XV
+       checkBook() {
+         var UU, oU;
+         if ("Book" === (null === (UU = this.sG) || void 0 === UU ? void 0 : UU.name)) return rU.m.MT("EditBook", {
+           pages: (0, RU.P)(this.sG.attributes.customAttributes.pages),
+           title: null !== (oU = this.sG.attributes.customDisplayName) && void 0 !== oU ? oU : "Title",
+           isPublished: !!this.sG.attributes.customDescription
+         }), {
+           tookAction: !0,
+           preventAttack: !0
+         }
```

#### 220. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7429-L7430` → after: `L5837-L5846`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5837-L5846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5837-L5846) · [Before (L7429-L7430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7429-L7430)

```diff
-       doesItemExist(VV, XV) {
-         return this.doesCategoryExist(VV) && !(0, vP.K)(this.info[VV].items[XV])
+       checkSwapArmour() {
+         var UU;
+         const oU = (0, MU.Zb)(null === (UU = this.sG) || void 0 === UU ? void 0 : UU.name);
+         if (!oU) return;
+         const yU = (0, MU.Wb)(oU),
+           qU = this.Lh.YG.dRU(this.Lh.zW);
+         return SU.e.swapPosClient(qU, yU, this.selectedSlot), {
+           tookAction: !1,
+           preventAttack: !1
+         }
```

#### 221. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7432-L7433` → after: `L5848-L5869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5848) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5848-L5869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5848-L5869) · [Before (L7432-L7433)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7432-L7433)

```diff
-       itemHasRedDot(VV, XV) {
-         return !0 === this.info[VV].items[XV].redDot
+       checkToolInteractions() {
+         var UU, oU;
+         if (!this.targetBlock) return;
+         const yU = this.bloxd.getMetaInfo(this.targetBlock).rootName,
+           qU = this.bloxd.getItemStat(this.Lh.zW, null === (UU = this.sG) || void 0 === UU ? void 0 : UU.name, "harvests");
+         if (this.bloxd.playerCanChangePos(this.Lh.zW, ...this.aV)) {
+           if ("wood" === qU && MU.me.includes(yU)) return this.sendAltAction(eU.Xf), (0, CU.d)().ow(...this.aV, (0, ZU.j)(`Barkless ${yU}`)), {
+             tookAction: !0,
+             preventAttack: !1
+           };
+           if ("Shears" === (null === (oU = this.sG) || void 0 === oU ? void 0 : oU.name)) {
+             const UU = MU.Ae.get(yU);
+             if (void 0 !== UU) return this.sendAltAction(eU.Xf), (0, CU.d)().ow(...this.aV, (0, ZU.j)(UU)), {
+               tookAction: !0,
+               preventAttack: !1
+             }
+ ... (6 more added lines; see GitHub link above)
```

#### 222. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7435-L7436` → after: `L5871-L5877`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5871-L5877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5871-L5877) · [Before (L7435-L7436)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7435-L7436)

```diff
-       updateItemRedDot(VV, XV, PV) {
-         this.info[VV].items[XV].redDot = PV
+       checkLuckyItems() {
+         var UU, oU, yU;
+         if (!AU.includes(null === (UU = this.sG) || void 0 === UU ? void 0 : UU.name)) return;
+         return (null === (oU = null === (yU = NU[this.sG.name]) || void 0 === yU ? void 0 : yU.call(NU, this.Lh)) || void 0 === oU || oU) && this.sendConsumableAltAction(this.Lh.MJ.creative ? null : HU.c.remove(this.selectedSlot, 1, this.sG.name)), {
+           tookAction: !0,
+           preventAttack: !1
+         }
```

#### 223. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7438-L7439` → after: `L5879-L5886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5879) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5879-L5886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5879-L5886) · [Before (L7438-L7439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7438-L7439)

```diff
-       shallowCopy() {
-         return new og(this.info)
+       checkVehicleMeshInteraction() {
+         var UU;
+         if (!this.hitEId) return;
+         const oU = null === (UU = this.Lh.YG.zRU(this.hitEId)) || void 0 === UU ? void 0 : UU.mesh;
+         return (void 0 !== (null === oU || void 0 === oU ? void 0 : oU.name) && vU.x.some((UU => oU.name.includes(UU))) || this.isThinVehicle(this.hitEId)) && this.distanceTravelled < 3 ? (this.sendAltAction(eU.Zf), {
+           tookAction: !0,
+           preventAttack: !1
+         }) : void 0
```

#### 224. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7441-L7449` → after: `L5888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5888) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5888) · [Before (L7441-L7449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7441-L7449)

```diff
-     }
- 
-     function hg(VV, XV) {
-       return `${VV}\x1f${XV}`
-     }
- 
-     function qg(VV, XV, PV) {
-       const tV = og.fromShopInfo(VV);
-       for (const SV in VV) {
+       isThinVehicle(UU) {
```

#### 225. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7451-L7455` → after: `L5890-L5934`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5890-L5934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5890-L5934) · [Before (L7451-L7455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7451-L7455)

```diff
-         if (PV.doesCategoryExist(SV)) {
-           (null === (pV = XV[SV]) || void 0 === pV ? void 0 : pV.redDot) === VV[SV].redDot && tV.updateCategoryRedDot(SV, PV.categoryHasRedDot(SV));
-           for (const pV in VV[SV].items) {
-             var fV, IV;
-             PV.doesItemExist(SV, pV) && ((null === (fV = XV[SV]) || void 0 === fV || null === (IV = fV.items[pV]) || void 0 === IV ? void 0 : IV.redDot) === VV[SV].items[pV].redDot && tV.updateItemRedDot(SV, pV, PV.itemHasRedDot(SV, pV)))
+         if ("number" !== typeof(null === (oU = this.Lh.YG.zRU(UU)) || void 0 === oU ? void 0 : oU.W8)) return !1;
+         const yU = (0, CU.d)().client.getColyseusEntity(UU),
+           qU = "BloxdBlock" === (null === yU || void 0 === yU ? void 0 : yU.meshKind) ? (0, DU.j)(yU) : null;
+         return "BloxdBlock" === (null === qU || void 0 === qU ? void 0 : qU.type) && vU.x.includes(qU.opts.blockName)
+       }
+       checkInteractableEntity() {
+         if ((0, pU.h)(this.hitEId)) return this.sendAltAction(eU._f), {
+           tookAction: !0,
+           preventAttack: !0,
+           once: !0
+         }
+       }
+       checkGliderFuel() {
+         var UU;
+         if (this.hitEId) return;
+         const oU = this.Lh.YG.TUU(this.Lh.zW),
+ ... (29 more added lines; see GitHub link above)
```

#### 226. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7459-L7466` → after: `L5938-L6049`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R5938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L5938-L6049)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L5938-L6049) · [Before (L7459-L7466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7459-L7466)

```diff
-       return tV
-     }
- 
-     function Gg(VV, XV, PV, tV, pV) {
-       if (null !== XV && !tV) return XV;
-       if (null === PV || !VV[PV] || pV && !tV) {
-         const XV = (0, Ug.j)(VV);
-         return XV.length > 0 ? XV[0] : null
+       checkInteractableBlocks() {
+         var UU;
+         if (!this.targetBlock) return;
+         const oU = this.bloxd.getMetaInfo(this.targetBlock).rootName,
+           yU = this.bloxd.playerCanChangePos(this.Lh.zW, ...this.aV);
+         var RU;
+         if ("Board" === oU && yU && !PU.singleLineBoardActions.has(null === (RU = this.bloxd.blockDataOwner.getBlockData(...this.aV)) || void 0 === RU ? void 0 : RU.persisted.shared.text.split("\n")[0].toLowerCase())) return rU.m.MT("EditBoard", {
+           pos: this.aV
+         }), {
+           tookAction: !0,
+           preventAttack: !1,
+           once: !0
+         };
+         if ((0, nU.f)(this.targetBlock) && yU && !TU.i.includes(null === (UU = this.sG) || void 0 === UU ? void 0 : UU.name) && !this.Lh.YG.BRU(this.Lh.zW).crouching) return rU.m.MT("EditBoard", {
+           pos: this.aV
+         }), {
+ ... (96 more added lines; see GitHub link above)
```

#### 227. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7468-L7490` → after: `L6051-L6088`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6051) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6051-L6088)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6051-L6088) · [Before (L7468-L7490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7468-L7490)

```diff
-       return PV
-     }
- 
-     function Jg(VV, XV, PV) {
-       if ((0, vP.K)(VV) || 0 === Object.keys(VV).length) return {
-         shopInfo: {},
-         redDotInfo: og.fromShopInfo({}),
-         selectedCategoryKey: null
-       };
-       const {
-         shopInfo: tV,
-         autoSelectCategory: pV
-       } = function(VV) {
-         const XV = iV.siteUsedData[iV.siteUsed].adConfig.showRewardedAds,
-           PV = {};
-         let tV = null;
- ... (7 more removed lines; see GitHub link above)
+       checkPlantHarvest() {
+         if (!this.targetBlock) return;
+         const UU = this.bloxd.getMetaInfo(this.targetBlock).rootName;
+         return "Cranberries_stage2" === UU ? (this.bloxd.ow(...this.aV, (0, ZU.j)("Cranberries_stage1")), this.sendAltAction(eU.Vf), {
+           tookAction: !0,
+           preventAttack: !1
+         }) : "Cotton_stage3" === UU ? (this.bloxd.ow(...this.aV, (0, ZU.j)("Cotton_stage2")), this.sendAltAction(eU.Vf), {
+           tookAction: !0,
+           preventAttack: !1
+         }) : this.targetBlock === (0, ZU.j)("Chili Pepper Plant|FreshlyGrown") ? (this.bloxd.ow(...this.aV, (0, ZU.j)("Chili Pepper Plant_stage2")), this.sendAltAction(eU.Vf), {
+           tookAction: !0,
+           preventAttack: !1
+         }) : this.targetBlock === (0, ZU.j)("Chili Pepper Plant|Lava|FreshlyGrown") ? (this.bloxd.ow(...this.aV, (0, ZU.j)("Chili Pepper Plant_stage2|Lava")), this.sendAltAction(eU.Vf), {
+           tookAction: !0,
+           preventAttack: !1
+         }) : this.targetBlock === (0, ZU.j)("Corn Plant|FreshlyGrown") ? (this.bloxd.ow(...this.aV, (0, ZU.j)("Corn Plant_stage3")), this.sendAltAction(eU.Vf), {
+ ... (22 more added lines; see GitHub link above)
```

#### 228. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7498-L7499` → after: `L6113-L6117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6113) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6113-L6117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6113-L6117) · [Before (L7498-L7499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7498-L7499)

```diff
-           shopInfo: PV,
-           autoSelectCategory: tV
+           aV: null !== (qU = this.aV) && void 0 !== qU ? qU : null,
+           OV: this.hitEId,
+           sV: null !== (RU = this.Lh.MRU) && void 0 !== RU ? RU : this.Lh.camera.roU(),
+           JV: yo(this.bloxd, this.sG),
+           GV: VU
```

#### 229. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7501-L7505` → after: `L6119-L6122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6119-L6122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6119-L6122) · [Before (L7501-L7505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7501-L7505)

```diff
-       }(VV);
-       return {
-         shopInfo: tV,
-         redDotInfo: qg(tV, XV.shopInfo, XV.redDotInfo),
-         selectedCategoryKey: Gg(tV, pV, XV.selectedCategoryKey, PV, (0, Ug.l)(tV) && !(0, Ug.l)(XV.shopInfo))
+       }
+       triggerClientsideGameCallback() {
+         var UU, oU, yU;
+         this.bloxd.client.triggerGameCallback("onPlayerAltAction", this.Lh.zW, null === (UU = this.aV) || void 0 === UU ? void 0 : UU[0], null === (oU = this.aV) || void 0 === oU ? void 0 : oU[1], null === (yU = this.aV) || void 0 === yU ? void 0 : yU[2], this.targetBlock ? (0, Z … [truncated]
```

#### 230. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7509-L7542` → after: `L6128-L6179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6128-L6179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6128-L6179) · [Before (L7509-L7542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7509-L7542)

```diff
-     function Ng(VV, XV, PV, tV, pV) {
-       const fV = {},
-         IV = (VV, XV, IV, SV) => {
-           var gV, jV;
-           const ZV = hg(VV, XV),
-             cV = null !== (gV = PV[ZV]) && void 0 !== gV ? gV : PV[XV];
-           if (null !== (jV = SV.userInput) && void 0 !== jV && jV.type) switch (SV.userInput.type) {
-             case "dropdown": {
-               var bV;
-               const VV = !cV || !SV.userInput.dropdownOptions.some((VV => (0, nI.e)(VV) === cV)),
-                 XV = SV.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === IV || void 0 === IV || null === (bV = IV.userInput) || void 0 === bV ? void 0 : bV.type) || JSON.stringify(IV.userInput.dropdownOptions) !== JSON.stringify(SV.userInput.dropdownOpti … [truncated]
-                 PV = SV.userInput,
-                 tV = !(0, vP.K)(PV.initialValue) && PV.dropdownOptions.some((VV => (0, nI.e)(VV) === PV.initialValue));
-               var kV;
-               if (VV || XV)
-                 if (tV) fV[ZV] = null !== (kV = SV.userInput.initialValue) && void 0 !== kV ? kV : null;
- ... (18 more removed lines; see GitHub link above)
+     function Ro() {}
+ 
+     function Do() {
+       Do = function() {}
+     }(() => {
+       let UU = qo[3];
+       yo = (...oU) => {
+         if (oU[qo[2]] = qo[1], "qtIQou" in Ro && function(...UU) {
+             UU[qo[2]] = qo[3]
+           }(), Do(oU[qo[10]] = oU[qo[3]].getItemId(oU[qo[4]] === qo[14] || void 0 === oU[qo[4]] ? void 0 : oU[qo[4]].name), oU[qo[10]] = oU[qo[10]] << qo[18]), (0, FU.isInitSendColyMessage)(FU.sendColyMessage))
+           if (aU[qo[11]]) oU[qo[10]] = oU[qo[10]] | qo[6];
+           else {
+             function yU(...UU) {
+               function oU() {}
+               UU[qo[2]] = qo[3], Do(UU[qo[9]] = function(...UU) {
+                 for (Do(UU[qo[2]] = qo[1], UU[-qo[15]] = qo[3], UU[qo[5]] = qo[3], UU[qo[6]] = new oU(qo[3]), UU[qo[8]] = UU[qo[6]], UU[qo[13]] = UU[qo[3]], UU[qo[12]] = UU[qo[4]]); UU[qo[13]] !== qo[14] || UU[qo[12]] !== qo[14];) Do(UU[qo[5]] = (UU[qo[13]] ? UU[qo[13]].val : qo[ … [truncated]
+ ... (36 more added lines; see GitHub link above)
```

#### 231. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7545-L7550` → after: `L6182-L6241`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6182-L6241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6182-L6241) · [Before (L7545-L7550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7545-L7550)

```diff
-         };
-       for (const gV in VV)
-         for (const PV in VV[gV].items) {
-           var SV;
-           const tV = VV[gV].items[PV];
-           IV(gV, PV, null === (SV = XV[gV]) || void 0 === SV ? void 0 : SV.items[PV], tV)
+         else oU[qo[10]] = oU[qo[10]] | qo[4];
+         return oU[qo[10]]
+       }
+     })()
+   },
+   40962: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => qU
+     });
+     let qU = function(UU) {
+       return UU[UU.HIT_ENTITY = 0] = "HIT_ENTITY", UU[UU.HIT_BLOCK = 1] = "HIT_BLOCK", UU[UU.HIT_NOTHING = 2] = "HIT_NOTHING", UU
+     }({})
+   },
+   40960: (UU, oU, yU) => {
+     yU.d(oU, {
+       b: () => FU
+ ... (44 more added lines; see GitHub link above)
```

#### 232. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7552-L7628` → after: `L6243-L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6243) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6243-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6243-L6273) · [Before (L7552-L7628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7552-L7628)

```diff
-       return fV
-     }
-     const Rg = (0, tV.memo)((function(VV) {
-       let {
-         show: XV
-       } = VV;
-       const PV = (0, PP.d)("players", xg),
-         pV = (0, PP.d)("players", Hg),
-         fV = (0, aI.c)(),
-         [SV, gV] = (0, tV.useState)({
-           shopInfo: {},
-           userInputsPerItem: {},
-           redDotInfo: og.fromShopInfo({}),
-           currencyAmounts: {},
-           selectedCategoryKey: null,
-           onBoughtInfo: null,
- ... (61 more removed lines; see GitHub link above)
+         return this._tryDoPick(DU, UU, oU, kU ? wU : null)
+       }
+       pickCameraRayEntity(UU, oU) {
+         const yU = (0, VU.d)(),
+           qU = yU.xRU(yU.getLifeformEyePos(this._playerEId, !1)),
+           kU = this.thirdPersonCameraOrigin(),
+           MU = null !== kU && void 0 !== kU ? kU : qU,
+           ZU = this._tryDoPick(MU, UU, oU + (kU ? RU().SV(kU, qU) : 0));
+         if (ZU.hitResult !== DU.c.HIT_ENTITY) return null;
+         const nU = RU().SV(ZU.localHitPosition, qU);
+         return nU <= oU ? {
+           eId: ZU.hitEId,
+           eyeDistance: nU
+         } : null
+       }
+       thirdPersonCameraOrigin() {
+ ... (15 more added lines; see GitHub link above)
```

#### 233. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7630-L7638` → after: `L6275-L6344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6275-L6344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6275-L6344) · [Before (L7630-L7638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7630-L7638)

```diff
-           })
-         },
-         uV = VV => {
-           const XV = Jg(VV, SV, !0);
-           return (0 === Object.keys(XV.shopInfo).length || UV.current && !(0, Ug.l)(XV.shopInfo)) && rV.b.set({
-             openEverythingMenuName: null
-           }), {
-             ...XV,
-             userInputsPerItem: Ng(XV.shopInfo, SV.shopInfo, SV.userInputsPerItem, PV, pV)
+         }
+       }
+       getHeadRay() {
+         if (this._playerEId === this.Lh.zW && this.Lh.camera.fUU < .01) return this.getDefaultWeaponRay();
+         if (!this.Lh.YG.snU(this._playerEId)) return null;
+         const UU = this.Lh.YG.zRU(this._playerEId),
+           oU = null === UU || void 0 === UU ? void 0 : UU.W8;
+         if (null === oU || void 0 === oU) return null;
+         const yU = this.Lh.bT.K8;
+         if (!yU.has(oU)) return null;
+         const qU = yU.getNamedNodeOrNull(oU, "HeadMesh");
+         if (null === qU) return null;
+         const DU = yU.getNodeWorldMatrix(oU, qU),
+           VU = DU.getTranslation(),
+           kU = hU.cp.TransformNormal(new hU.cp(0, 0, 1), DU);
+         if (0 === kU.lengthSquared()) return null;
+ ... (54 more added lines; see GitHub link above)
```

#### 234. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7640-L7709` → after: `L6346-L6409`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6346-L6409)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6346-L6409) · [Before (L7640-L7709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7640-L7709)

```diff
-         },
-         vV = () => {
-           var VV;
-           return null !== (VV = YV.current) && void 0 !== VV ? VV : SV
-         },
-         DV = VV => {
-           const XV = vV(),
-             PV = Jg(VV, XV, !1);
-           YV.current = PV, (0, Cg.e)(PV.shopInfo, eV.current.currencyAmounts);
-           const tV = PV.redDotInfo.anyCategoryHasRedDots();
-           tV !== XV.redDotInfo.anyCategoryHasRedDots() && DP.j.mZ("showShopIconRedDot", tV, !0)
-         },
-         BV = () => {
-           const VV = YV.current;
-           null !== VV && (YV.current = null, gV((XV => {
-             const tV = Ng(VV.shopInfo, XV.shopInfo, XV.userInputsPerItem, PV, pV);
- ... (54 more removed lines; see GitHub link above)
+           return null
+         } finally {
+           this.showOwnMeshToPicks(kU)
+         }
+       }
+       pickEntityMesh(UU) {
+         var oU, yU, qU;
+         if (UU <= 0) return null;
+         this.entityRay.length = UU;
+         const RU = (0, pU.c)(this.Lh.bT, this.entityRay),
+           DU = null !== RU && void 0 !== RU && RU.hit ? RU.distance : null,
+           VU = this.Lh.bT.K8.OP(this.entityRayOrigin, this.entityRayDirection, null !== DU && void 0 !== DU ? DU : UU);
+         if (VU) return this.entityHitEId = VU.eId, VU.result.distance;
+         const kU = null !== (oU = null === RU || void 0 === RU || null === (yU = RU.pickedMesh) || void 0 === yU || null === (qU = yU.metadata) || void 0 === qU ? void 0 : qU.eId) && void 0 !== oU ? oU : null;
+         return null === DU || null === kU ? null : (this.entityHitEId = kU, DU)
+       }
+ ... (48 more added lines; see GitHub link above)
```

#### 235. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7711-L7718` → after: `L6411-L6424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6411) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6411-L6424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6411-L6424) · [Before (L7711-L7718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7711-L7718)

```diff
-         },
-         oV = (VV, XV) => {
-           if (null === XV || !VV.shopInfo[XV]) return VV;
-           let PV = VV.redDotInfo;
-           return PV.categoryHasRedDot(XV) && (PV.updateCategoryRedDot(XV, !1), PV = PV.shallowCopy()), {
-             ...VV,
-             selectedCategoryKey: XV,
-             redDotInfo: PV
+         }() : qU ? function() {
+           const oU = RU().create();
+           RU().copy(oU, qU.FRU);
+           const yU = RU().create();
+           RU().copy(yU, qU.position);
+           const VU = RU().create();
+           return RU().copy(VU, qU.normal), {
+             hitResult: DU.c.HIT_BLOCK,
+             distanceTravelled: RU().SV(UU, qU.FRU),
+             localHitPosition: oU,
+             globalHitPosition: yU,
+             f4: VU,
+             hitEId: null,
+             meshNodeHit: null
```

#### 236. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7720-L7746` → after: `L6426-L6446`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6426) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6426-L6446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6426-L6446) · [Before (L7720-L7746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7720-L7746)

```diff
-         },
-         hV = VV => {
-           BV(), gV((XV => oV(XV, VV)))
-         };
-       (0, ZP.f)(dI.k, (() => {
-         BV(), gV((VV => {
-           const XV = (0, dI.n)((0, Ug.j)(VV.shopInfo), VV.selectedCategoryKey, (XV => (0, dI.j)(VV.shopInfo[XV].items)));
-           return XV === VV.selectedCategoryKey ? VV : oV(VV, XV)
-         }))
-       })), (0, ZP.f)("showShopFromServer", (VV => {
-         let {
-           toggle: PV,
-           uV: tV
-         } = VV;
-         const pV = 0 !== Object.keys(vV().shopInfo).length;
-         tV && hV(tV), !pV || PV && XV ? rV.b.set({
- ... (11 more removed lines; see GitHub link above)
+         }() : {
+           hitResult: DU.c.HIT_NOTHING,
+           distanceTravelled: null,
+           localHitPosition: null,
+           globalHitPosition: null,
+           f4: null,
+           hitEId: null,
+           meshNodeHit: null
+         }
+       }
+       _getMeshPickResult(UU, oU, yU) {
+         var qU, RU, DU, VU;
+         const kU = new hU.cp(UU[0], UU[1], UU[2]),
+           MU = new hU.cp(oU[0], oU[1], oU[2]),
+           ZU = new PU.g(kU, MU, yU),
+           nU = (0, pU.c)(this.Lh.bT, ZU),
+ ... (5 more added lines; see GitHub link above)
```

#### 237. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7748-L7779` → after: `L6448-L6568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6448) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6448-L6568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6448-L6568) · [Before (L7748-L7779)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7748-L7779)

```diff
-       })), (0, ZP.f)("overShopInfo", (VV => {
-         zV(VV)
-       })), (0, sV.g)("currencyAmounts", (VV => {
-         var XV;
-         const PV = nV.current;
-         PV && (null === VV || void 0 === VV || null === (XV = VV[PV.currency]) || void 0 === XV ? void 0 : XV.amount) === PV.amountBefore ? iV({
-           currencyAmounts: VV
-         }) : (nV.current = null, iV({
-           currencyAmounts: VV,
-           awaitingPurchase: !1
-         }))
-       })), (0, sV.g)("shopInfo", (VV => {
-         XV ? iV({
-           ...uV(VV),
-           awaitingPurchase: !1
-         }) : DV(VV)
- ... (16 more removed lines; see GitHub link above)
+       }
+       _getNoaPickResult(UU, oU, yU) {
+         const qU = this.Lh.gT;
+         return this.Lh.nUU(UU, oU, yU, ((UU, oU, yU, RU) => qU.xUU(oU, yU, RU)))
+       }
+       _getVectorsApproxEqual(UU, oU) {
+         const yU = .15;
+         return Math.abs(UU[0] - oU[0]) <= yU && Math.abs(UU[1] - oU[1]) <= yU && Math.abs(UU[2] - oU[2]) <= yU
+       }
+       _visualiseRay(UU, oU, yU, qU) {
+         const RU = new hU.cp(UU[0], UU[1], UU[2]),
+           DU = new hU.cp(oU[0], oU[1], oU[2]);
+         if (0 === DU.lengthSquared()) return;
+         DU.normalize();
+         const VU = RU.add(DU.scale(yU)),
+           kU = (0, mU.i)(this.Lh.bT, "gunRaycastTrace_" + KU++, {
+ ... (105 more added lines; see GitHub link above)
```

#### 238. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7781-L7818` → after: `L6570-L6611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6570-L6611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6570-L6611) · [Before (L7781-L7818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7781-L7818)

```diff
-         })) : DV(vV().shopInfo))
-       }), [PV, pV]);
-       const GV = SV.selectedCategoryKey,
-         JV = (0, uS.g)(),
-         RV = (VV, XV) => (0, zI.h)(SV.currencyAmounts, VV, XV),
-         MV = (VV, XV) => {
-           var PV, tV, pV;
-           const fV = hg(GV, VV),
-             gV = SV.shopInfo[GV].items[VV],
-             cV = JV ? gV : function(VV) {
-               var XV, PV, tV, pV, fV;
-               const IV = VV.ifHyperRankUnsold;
-               if (!IV) return VV;
-               return {
-                 ...VV,
-                 canBuy: null !== (XV = IV.canBuy) && void 0 !== XV ? XV : VV.canBuy,
- ... (22 more removed lines; see GitHub link above)
+           if (UU[QU[13]] = QU[1], oU(121) in HU && function(...UU) {
+               bU(UU[QU[13]] = QU[1], UU[QU[5]] = function(...UU) {
+                 for (bU(UU[QU[13]] = QU[2], UU[QU[52]] = UU[QU[1]].length, UU[-QU[55]] = [], UU[-QU[53]] = QU[1], UU[QU[54]] = QU[1], UU[QU[1]].sort(((UU, oU) => UU - oU))), UU[QU[8]] = QU[1]; UU[QU[8]] < UU[QU[52]]; UU[QU[8]]++)
+                   if (!(UU[QU[8]] > QU[1] && UU[QU[1]][UU[QU[8]]] === UU[QU[1]][UU[QU[8]] - QU[2]]))
+                     for (bU(UU[-QU[53]] = UU[QU[8]] + QU[2], UU[QU[54]] = UU[QU[52]] - QU[2]); UU[-QU[53]] < UU[QU[54]];)
+                       if (UU[QU[1]][UU[QU[8]]] + UU[QU[1]][UU[-QU[53]]] + UU[QU[1]][UU[QU[54]]] < QU[1]) UU[-QU[53]]++;
+                       else if (UU[QU[1]][UU[QU[8]]] + UU[QU[1]][UU[-QU[53]]] + UU[QU[1]][UU[QU[54]]] > QU[1]) UU[QU[54]]--;
+                 else {
+                   for (UU[-QU[55]].push([UU[QU[1]][UU[QU[8]]], UU[QU[1]][UU[-QU[53]]], UU[QU[1]][UU[QU[54]]]]); UU[-QU[53]] < UU[QU[54]] && UU[QU[1]][UU[-QU[53]]] === UU[QU[1]][UU[-QU[53]] + QU[2]];) UU[-QU[53]]++;
+                   for (; UU[-QU[53]] < UU[QU[54]] && UU[QU[1]][UU[QU[54]]] === UU[QU[1]][UU[QU[54]] - QU[2]];) UU[QU[54]]--;
+                   bU(UU[-QU[53]]++, UU[QU[54]]--)
+                 }
+                 return UU[-QU[55]]
+               }, console.log(UU[QU[5]]))
+             }(), !yU && (0, VU[QU[46]])()) {
+             function qU(...UU) {
+ ... (26 more added lines; see GitHub link above)
```

#### 239. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7820-L7873` → after: `L6613-L6630`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6613-L6630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6613-L6630) · [Before (L7820-L7873)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7820-L7873)

```diff
-           return cV.hyperRankOffer && !cV.userInput ? (0, bV.jsx)(KI, {
-             title: nV,
-             buttonText: cV.buyButtonText,
-             onClick: () => {
-               eV()
-             }
-           }, fV) : (0, bV.jsxs)("div", {
-             className: IV()("ShopItem", {
-               ShopItemNoInput: !cV.userInput,
-               ShopItemNoInputCanBuy: !cV.userInput && TV,
-               ShopItemNoInputSelected: cV.isSelected,
-               ShopItemEnchant: !!wV
-             }),
-             "data-pad-focusable": !cV.userInput || void 0,
-             "data-pad-unavailable": !cV.userInput && !TV || void 0,
-             "data-pad-repeat": null !== (pV = (0, dI.e)(cV)) && void 0 !== pV ? pV : void 0,
- ... (38 more removed lines; see GitHub link above)
+             bU(yU = QU[61], (0, kU[RU(137)])(ZU.Ji, MU))
+           }
+         }), 18180), (0, kU[oU(138) + oU(139)])(((...UU) => {
+           UU[QU[13]] = QU[1],
+             function(UU) {
+               return typeof eU[UU] === QU[19] ? eU[UU] = function(UU) {
+                 var oU, yU, qU, RU, DU, VU, kU;
+                 for (bU(oU = "" + (UU || ""), yU = oU.length, qU = [], RU = QU[1], DU = QU[1], VU = -QU[2]), kU = QU[1]; kU < yU; kU++) {
+                   var MU = '~4!)z#857$u6:.@&yv(]_{}^2w?1,<3="x>%jL`JCFBVmf;nUDrqZGeKYdXbtpSgIOToMARiHEPWkal+/9[*|0QNshc'.indexOf(oU[kU]);
+                   if (MU !== -QU[2])
+                     if (VU < QU[1]) VU = MU;
+                     else {
+                       bU(VU += MU * QU[31], RU |= VU << DU, DU += (VU & QU[37]) > QU[38] ? QU[39] : QU[40]);
+                       do {
+                         bU(qU.push(RU & QU[12]), RU >>= QU[11], DU -= QU[11])
+                       } while (DU > QU[7]);
+ ... (2 more added lines; see GitHub link above)
```

#### 240. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7875-L7911` → after: `L6632-L6675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6632-L6675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6632-L6675) · [Before (L7875-L7911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7875-L7911)

```diff
-               })
-             }), (0, bV.jsxs)("div", {
-               className: "ShopItemRight",
-               children: [(0, bV.jsxs)("div", {
-                 className: "ShopItemHeader",
-                 children: [(0, bV.jsx)("div", {
-                   className: "ShopItemHeaderTitle",
-                   children: (0, bV.jsx)(EI.b, {
-                     text: nV
-                   })
-                 }), (0, bV.jsx)("div", {
-                   className: "ShopItemHeaderDescription",
-                   children: (0, bV.jsx)(EI.b, {
-                     text: cV.description
-                   })
-                 })]
- ... (21 more removed lines; see GitHub link above)
+                 return VU > -QU[2] && qU.push((RU | VU << DU) & QU[12]), AU(qU)
+               }(lU[UU]) : eU[UU]
+             }(140) + "H" in HU && function(...UU) {
+               UU[QU[13]] = QU[1]
+             }(), yU = QU[70]
+         })))
+       }
+     })(), (() => {
+       if (QU[61]) {
+         function UU(UU) {
+           var oU, yU, qU, RU, DU, VU, kU;
+           for (bU(oU = "" + (UU || ""), yU = oU.length, qU = [], RU = QU[1], DU = QU[1], VU = -QU[2]), kU = QU[1]; kU < yU; kU++) {
+             var MU = 'qNjEsfG"Iu1)Hrd4^{KSa+3A;vR.0D#@mLYn*=]xz}MP5UTt,&yBeb_ZQk!p`7:g892c6[?WlhCw~>FiVJ/o<(|O%$X'.indexOf(oU[kU]);
+             if (MU !== -QU[2])
+               if (VU < QU[1]) VU = MU;
+               else {
+ ... (28 more added lines; see GitHub link above)
```

#### 241. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L7913-L8070` → after: `L6677-L6721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6677-L6721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6677-L6721) · [Before (L7913-L8070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L7913-L8070)

```diff
-                 }), ("dropdown" !== cV.userInput.type || !cV.userInput.autoSubmit) && (0, bV.jsx)(ZV.d, {
-                   className: "ItemCostButton",
-                   disabled: !TV && null !== kV,
-                   onClick: () => {
-                     eV()
-                   },
-                   children: (0, bV.jsx)(Mg, {
-                     item: cV,
-                     cost: LV,
-                     currencyAmounts: SV.currencyAmounts
-                   })
-                 })]
-               })]
-             }), !cV.userInput && (0, bV.jsx)("div", {
-               className: "ShopItemNoInputCost",
-               children: (0, bV.jsx)(Mg, {
- ... (142 more removed lines; see GitHub link above)
+               }
+               return VU > -QU[2] && qU.push((RU | VU << DU) & QU[12]), AU(qU)
+             }
+ 
+             function oU(...oU) {
+               return oU[QU[13]] = QU[2], typeof eU[oU[QU[1]]] === QU[19] ? eU[oU[QU[1]]] = UU(lU[oU[QU[1]]]) : eU[oU[QU[1]]]
+             }
+             let qU = {
+               18: oU(QU[18]) + oU(151),
+               [oU(152) + QU[14]]: oU(153) + "3z",
+               [oU(QU[66])]: oU(155),
+               [oU(156) + oU(157)]: "1t",
+               [oU(QU[30])]: oU(159) + "2",
+               [oU(QU[43])]: oU(161) + oU(162),
+               [oU(163)]: oU(164) + oU(165) + "v",
+               [oU(166)]: oU(QU[51]) + oU(168),
+ ... (29 more added lines; see GitHub link above)
```

#### 242. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8073-L8096` → after: `L6724-L6728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6724) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6724-L6728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6724-L6728) · [Before (L8073-L8096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8073-L8096)

```diff
-       let {
-         item: XV,
-         cost: PV,
-         currencyAmounts: tV
-       } = VV;
-       const pV = !isNaN(PV) && 0 !== PV && (0, zI.l)(tV, XV.currency);
-       let fV = null;
-       return XV.buyButtonText ? fV = XV.buyButtonText : pV ? (fV = PV, XV.sell && (fV = -1 * PV), fV = fV.toString()) : 0 === PV ? fV = "Free" : XV.isRewardedAd && (fV = "Watch ad"), (0, vP.K)(fV) || " " === fV ? null : (0, bV.jsxs)("div", {
-         className: "BuyItemCostAndIcon",
-         children: [pV && (0, bV.jsx)("div", {
-           style: {
-             color: tV[XV.currency].iconColour
-           },
-           className: "BuyItemIcon",
-           children: (0, bV.jsx)(Sg, {
-             iconName: tV[XV.currency].icon
- ... (8 more removed lines; see GitHub link above)
+       return qU.e.includes(UU)
+     }
+ 
+     function MU(UU, oU) {
+       return "Iron Chest" === UU && oU
```

#### 243. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8100-L8105` → after: `L6732-L6754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6732-L6754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6732-L6754) · [Before (L8100-L8105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8100-L8105)

```diff
-       let {
-         item: XV,
-         currInput: PV,
-         updateInput: pV,
-         onSubmit: fV
-       } = VV;
+       return !0 === (null === UU || void 0 === UU ? void 0 : UU.includes("Hang Glider"))
+     }
+ 
+     function nU(UU, oU) {
+       return UU.physicsState.type === RU.n.GLIDER && UU.movementType === RU.m.GLIDING && ZU(oU)
+     }
+ 
+     function TU(UU) {
+       return UU.gliderFuelCooldownEnd - Date.now()
+     }
+ 
+     function hU(UU) {
+       var oU;
+       const yU = UU.YG.jRU(UU.zW),
+         qU = UU.YG.sRU(UU.zW);
+       return UU.MJ.canAltAction && void 0 !== yU && void 0 !== qU && nU(qU, null === (oU = yU.selectedItem) || void 0 === oU ? void 0 : oU.name) ? (0, DU.d)(yU.inventory) : 0
+ ... (7 more added lines; see GitHub link above)
```

#### 244. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8107-L8152` → after: `L6756-L34542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R6756) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L6756-L34542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L6756-L34542) · [Before (L8107-L8152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8107-L8152)

```diff
-         t: IV
-       } = (0, gV.F)(), SV = (0, tV.useRef)(null);
-       if ((0, tV.useEffect)((() => {
-           const VV = SV.current;
-           VV && VV.value !== PV && document.activeElement !== VV && (VV.value = null !== PV && void 0 !== PV ? PV : "")
-         }), [PV]), !XV.userInput) return null;
-       let jV = XV.userInput;
-       if (UV.featureFlags.sanitizeShopInput && "text" === XV.userInput.type && (jV = {
-           type: "number",
-           placeholderText: "Numbers Only"
-         }), "text" === jV.type || "number" === jV.type) {
-         var ZV, cV;
-         console.assert(void 0 !== PV, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(XV)}`);
-         const VV = "text" === jV.type && jV.wordCharsOnly;
-         return (0, bV.jsx)("div", {
-           className: "ShopItemUserInput ShopItemUserInputTextWrapper",
- ... (30 more removed lines; see GitHub link above)
+         tameItemName: qU,
+         likedFoods: RU,
+         neutralFoods: DU,
+         dislikedFoods: VU,
+         foodItemsWithEffects: kU,
+         isSaddleable: MU,
+         saddleItemName: ZU
+       } = yU, nU = (null !== kU && void 0 !== kU ? kU : []).map((UU => {
+         let {
+           itemName: oU
+         } = UU;
+         return oU
+       }));
+       return [oU, {
+         tame: new Set("string" === typeof qU ? [qU] : qU),
+         food: new Set([...null !== RU && void 0 !== RU ? RU : [], ...null !== DU && void 0 !== DU ? DU : [], ...null !== VU && void 0 !== VU ? VU : [], ...nU]),
+ ... (27771 more added lines; see GitHub link above)
```

#### 245. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8154-L8168` → after: `L34544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34544) · [Before (L8154-L8168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8154-L8168)

```diff
-       return "player" === jV.type ? (0, bV.jsx)(yg, {
-         userInput: jV,
-         currInput: PV,
-         updateInput: pV
-       }) : "color" === jV.type ? (0, bV.jsx)("div", {
-         className: "ShopItemUserInput ShopItemUserInputColor",
-         children: (0, bV.jsx)("input", {
-           type: "color",
-           value: PV,
-           onChange: VV => {
-             pV(VV.target.value)
-           }
-         })
-       }) : null
-     }
+     };
```

#### 246. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8170-L8200` → after: `L34546-L34549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34546-L34549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34546-L34549) · [Before (L8170-L8200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8170-L8200)

```diff
-     function yg(VV) {
-       let {
-         userInput: XV,
-         currInput: PV,
-         updateInput: tV
-       } = VV;
-       const pV = (0, PP.h)("players"),
-         fV = (0, PP.h)("hiddenPlayerNames"),
-         IV = (0, nI.h)(pV.ids, pV.localId, XV);
-       return (0, bV.jsx)("div", {
-         className: "ShopItemUserInput ShopItemUserInputDropdown",
-         children: (0, bV.jsx)(VP.c, {
-           revealOnOpen: !0,
-           options: IV.map((VV => {
-             const {
-               name: XV
- ... (15 more removed lines; see GitHub link above)
+     function TU(UU, oU, yU, qU) {
+       var RU, DU, VU;
+       const kU = nU[UU];
+       return null !== (RU = null === kU || void 0 === kU || null === (DU = kU.isDisabled) || void 0 === DU ? void 0 : DU.call(kU, oU)) && void 0 !== RU && RU || !yU || !qU && null !== (VU = null === kU || void 0 === kU ? void 0 : kU.devOnly) && void 0 !== VU && VU
```

#### 247. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8203-L8207` → after: `L34556-L34557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34556-L34557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34556-L34557) · [Before (L8203-L8207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8203-L8207)

```diff
-     function xg(VV) {
-       let {
-         ids: XV
-       } = VV;
-       return XV
+     function hU() {
+       return Object.fromEntries(DU.t.map((UU => [(0, VU.Gc)(UU), pU(UU, [`Mob ${UU} Spawn Egg`])])))
```

#### 248. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8210-L8214` → after: `L34560-L34561`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34560-L34561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34560-L34561) · [Before (L8210-L8214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8210-L8214)

```diff
-     function Hg(VV) {
-       let {
-         localId: XV
-       } = VV;
-       return XV
+     function PU() {
+       return Object.fromEntries(DU.t.map((UU => [(0, VU.Kc)(UU), pU(UU, [`${UU} Mob Spawner Block`])])))
```

#### 249. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8225-L8229` → after: `L34564-L34570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34564-L34570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34564-L34570) · [Before (L8225-L8229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8225-L8229)

```diff
-     function tj(VV) {
-       let {
-         show: XV
-       } = VV;
-       return XV ? (0, bV.jsx)(pj, {}) : null
+     function pU(UU, oU) {
+       const yU = DU.f.includes(UU);
+       return {
+         altNames: oU,
+         showOnlyInSearch: yU,
+         isDisabled: yU ? ZU : void 0
+       }
```

#### 250. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8232-L8244` → after: `L34658-L34659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34658-L34659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34658-L34659) · [Before (L8232-L8244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8232-L8244)

```diff
-     function pj() {
-       const VV = (0, aI.c)();
-       return (0, bV.jsxs)(bV.Fragment, {
-         children: [(0, bV.jsx)(Vj, {}), (0, bV.jsxs)(tV.Suspense, {
-           fallback: (0, bV.jsx)("div", {
-             className: "CharacterCustomisationLoading",
-             children: (0, bV.jsx)(FV.d, {})
-           }),
-           children: [VV && (0, bV.jsx)(Pj, {
-             leaderboard: (0, bV.jsx)(Xj, {})
-           }), !VV && (0, bV.jsx)(Xj, {})]
-         })]
-       })
+     function MU(UU, oU) {
+       return UU in kU ? kU[UU] : ZU(UU, oU)
```

#### 251. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8258-L8266` → after: `L34662-L34671`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34662) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34662-L34671)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34662-L34671) · [Before (L8258-L8266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8258-L8266)

```diff
-     function wj() {
-       try {
-         const VV = sP.l.getItem(Lj);
-         return Array.isArray(VV) ? VV.filter((VV => "string" === typeof(null === VV || void 0 === VV ? void 0 : VV.name) && VV.name.length > 0)).map((VV => ({
-           name: VV.name,
-           cosmetics: VV.cosmetics && "object" === typeof VV.cosmetics ? VV.cosmetics : null
-         }))) : []
-       } catch {
-         return []
+     function ZU(UU, oU) {
+       if (UU in VU) return VU[UU];
+       const yU = UU.indexOf("|");
+       if (-1 !== yU) {
+         var qU;
+         const RU = null !== (qU = null === oU || void 0 === oU ? void 0 : oU.rootName) && void 0 !== qU ? qU : UU.substring(0, yU);
+         if (RU in VU) {
+           const qU = oU ? oU.metaStr ? `|${oU.metaStr}` : "" : UU.substring(yU);
+           return `${VU[RU]}${qU}`
+         }
```

#### 252. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8271-L8278` → after: `L34677-L34688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34677-L34688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34677-L34688) · [Before (L8271-L8278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8271-L8278)

```diff
-       var PV;
-       const [pV, fV] = (0, tV.useState)(""), [IV, SV] = (0, tV.useState)("search"), [gV, jV] = (0, tV.useState)(null), [ZV, cV] = (0, tV.useState)(null), bV = (0, tV.useRef)(null), kV = (0, tV.useRef)(null);
-       (0, tV.useEffect)((() => () => {
-         bV.current && clearTimeout(bV.current)
-       }), []), (0, tV.useEffect)((() => {
-         XV || wV()
-       }), [XV]);
-       const LV = null !== (PV = null === gV || void 0 === gV ? void 0 : gV.name) && void 0 !== PV ? PV : null;
+       if (!oU) return void(UU.amount = null);
+       const yU = UU.amount;
+       null === yU || void 0 === yU ? UU.amount = 1 : Number.isInteger(yU) || (UU.amount = function(UU) {
+         const oU = "number" === typeof UU || "string" === typeof UU || "boolean" === typeof UU ? Number(UU) : NaN;
+         return oU > 0 && oU !== 1 / 0 ? Math.max(1, Math.floor(oU)) : 0
+       }(yU))
+     }
+     var TU = yU(39906),
+       hU = yU(40941),
+       PU = yU(39697),
+       pU = yU(224),
+       mU = yU(40721);
```

#### 253. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8280-L8282` → after: `L34690-L34692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34690-L34692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34690-L34692) · [Before (L8280-L8282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8280-L8282)

```diff
-       function TV() {
-         bV.current && (clearTimeout(bV.current), bV.current = null)
-       }
+     function CU(UU) {
+       return UU && JSON.parse(JSON.stringify(UU))
+     }
```

#### 254. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8284-L8293` → after: `L34694-L34732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34694-L34732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34694-L34732) · [Before (L8284-L8293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8284-L8293)

```diff
-       function wV() {
-         TV(), fV(""), SV("search"), jV(null)
-       }(0, tV.useEffect)((() => {
-         if (null === LV || VV === zV.NULL_USER_CONTEXT) return;
-         const XV = LV.toLowerCase();
-         if (XV === VV.getPlayerName().toLowerCase()) return void cV({
-           name: LV,
-           result: {
-             giftRecipientFound: !1,
-             giftRecipientError: "store:giftRecipientIsYou"
+     function wU(UU, oU) {
+       return (0, hU.d)(TU.p[UU], oU)
+     }
+     class KU {
+       constructor(UU, oU, yU) {
+         this.Lh = void 0, this.state = void 0, this.numSlots = void 0, this.items = void 0, this._selectedSlotI = 0, this.temporaryClone = null, this.updatesHeld = !1, this.heldUpdate = null, this.Lh = UU, this.state = oU, this.numSlots = yU, this.items = new Array(this.numSlots) … [truncated]
+       }
+       stringify() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
+           oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.items.length;
+         const yU = [];
+         for (let RU = UU; RU < oU; RU++)
+           if (this.items[RU]) {
+             var qU;
+             const {
+               name: UU,
+ ... (23 more added lines; see GitHub link above)
```

#### 255. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8295-L8315` → after: `L34734-L34737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34734-L34737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34734-L34737) · [Before (L8295-L8315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8295-L8315)

```diff
-         });
-         const PV = Tj.get(XV);
-         if (PV) return void cV({
-           name: LV,
-           result: PV
-         });
-         let tV = !1;
-         return async function(VV, XV) {
-           try {
-             const PV = await (0, zV.postJsonWithMetricsCookiesAndJsonResponse)(`${vX.clientSideServerUrls.indexUrl}/index/store/gift-recipient`, {
-               giftRecipientName: XV
-             }, {
-               retries: 1
-             }, VV.getMetricsCookies());
-             if ("boolean" !== typeof(null === PV || void 0 === PV ? void 0 : PV.giftRecipientFound)) throw new Error(`Unexpected gift recipient lookup response: ${JSON.stringify(PV)}`);
-             return PV
- ... (5 more removed lines; see GitHub link above)
+           UU.name = RU(UU.name, null === (VU = this.Lh.bloxd.KT.metadatas[UU.name]) || void 0 === VU ? void 0 : VU.meta);
+           if (nU(UU, void 0 !== this.Lh.bloxd.KT.metadatas[UU.name] && this.Lh.bloxd.getItemTypeObj(UU.name).stackable), !this.checkItem(UU)) {
+             this.items[kU] = null;
+             continue
```

#### 256. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8317-L8321` → after: `L34739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34739) · [Before (L8317-L8321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8317-L8321)

```diff
-         }(VV, LV).catch((VV => (console.error("Gift recipient lookup failed:", VV), {
-           giftRecipientFound: !1,
-           giftRecipientError: "store:giftRecipientLookupFailed"
-         }))).then((VV => {
-           !0 !== VV.giftRecipientFound && "store:giftRecipientLookupFailed" === VV.giftRecipientError || Tj.set(XV, VV), tV || cV({
+           const {
```

#### 257. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8323-L8326` → after: `L34741-L34748`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34741-L34748)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34741-L34748) · [Before (L8323-L8326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8323-L8326)

```diff
-             result: VV
-           })
-         })), () => {
-           tV = !0
+             amount: yU
+           } = UU, DU = wU(oU, UU.attributes);
+           DU.customAttributes || (DU.customAttributes = {}), this.items[kU] = {
+             name: oU,
+             amount: yU,
+             attributes: DU,
+             typeObj: this.Lh.bloxd.getItemTypeObj(oU)
+           }
```

#### 258. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8328-L8332` → after: `L34750-L34758`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34750) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34750-L34758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34750-L34758) · [Before (L8328-L8332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8328-L8332)

```diff
-       }), [LV, VV]);
-       const nV = (0, tV.useMemo)((() => {
-         const VV = pV.trim();
-         if (!VV) return {
-           status: "none"
+         this.update(!0, oU)
+       }
+       cloneZeroAlloc() {
+         const {
+           inventory: UU,
+           items: oU
+         } = this.temporaryClone ??= {
+           inventory: new KU(this.Lh, eU(this.state.I5, null), 0),
+           items: []
```

#### 259. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8334-L8336` → after: `L34760-L34778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34760) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34760-L34778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34760-L34778) · [Before (L8334-L8336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8334-L8336)

```diff
-         if (!gV || gV.name !== VV || (null === ZV || void 0 === ZV ? void 0 : ZV.name) !== gV.name) return {
-           status: "pending",
-           name: VV
+         UU.Lh = this.Lh, UU.state.I5 = this.state.I5, UU.numSlots = this.numSlots, UU._selectedSlotI = this._selectedSlotI, UU.items.length = this.items.length, oU.length > this.items.length && (oU.length = this.items.length);
+         for (let yU = 0; yU < this.items.length; yU++)
+           if (oU.length <= yU && oU.push({
+               name: void 0,
+               amount: void 0,
+               attributes: void 0,
+               typeObj: void 0
+             }), null === this.items[yU]) UU.items[yU] = null;
+           else {
+             const qU = oU[yU];
+             qU.name = this.items[yU].name, qU.amount = this.items[yU].amount, qU.attributes = void 0, qU.typeObj = this.items[yU].typeObj, UU.items[yU] = qU
+           } return UU
+       }
+       pickUpItem(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : qU.c.length;
+         const yU = {
+ ... (3 more added lines; see GitHub link above)
```

#### 260. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8338-L8348` → after: `L34780-L34847`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34780-L34847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34780-L34847) · [Before (L8338-L8348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8338-L8348)

```diff
-         const XV = ZV.result;
-         return !1 === XV.giftRecipientFound ? {
-           status: "error",
-           name: gV.name,
-           error: XV.giftRecipientError
-         } : {
-           status: "found",
-           name: XV.giftRecipientName,
-           ownedPacks: XV.giftRecipientOwnedPacks,
-           hasSuperRank: XV.giftRecipientHasSuperRank,
-           isSubscriber: XV.giftRecipientIsSubscriber
+         if (UU.typeObj.stackable) {
+           if (UU.typeObj.stackable && (0 === UU.amount || null === UU.amount)) return console.error(new Error(`Stackable object ${UU.name} is being picked up with amount ${UU.amount}. Nothing will be added to inventory.`).stack), yU;
+           if (UU.amount < 0) return console.error(new Error(`Found item with amount less than 0 ${UU.name} ${UU.amount}`).stack), yU
+         } else UU.amount = null;
+         UU.attributes = wU(UU.name, UU.attributes);
+         let RU = UU.amount,
+           DU = null,
+           VU = 0;
+         if (null !== UU.amount)
+           for (let qU = 0; qU < this.items.length; qU++) {
+             const oU = this.items[qU];
+             if (oU && (0, PU.b)(oU, UU)) {
+               if (oU.amount <= 0 || null === oU.amount) return console.error(new Error(`Found item with different amount type to current item ${UU.name} ${oU.name} ${UU.amount} ${oU.amount}`).stack), yU;
+               if (oU.amount + RU <= pU.f.maxItemStackSize) return oU.amount += RU, this.update(!0), {
+                 amountPickedUp: UU.amount,
+                 slotIdx: qU,
+ ... (52 more added lines; see GitHub link above)
```

#### 261. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8350-L8375` → after: `L34849-L34862`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34849) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34849-L34862)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34849-L34862) · [Before (L8350-L8375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8350-L8375)

```diff
-       }), [pV, gV, ZV]);
-       (0, tV.useEffect)((() => {
-         "found" === nV.status && "typed" === (null === gV || void 0 === gV ? void 0 : gV.source) && kV.current !== nV.name && (kV.current = nV.name, (0, WX.reportAnalyticsClick)({
-           id: "store.gift_recipient",
-           value: "typed"
-         }))
-       }), [nV, gV]);
-       const eV = (null === ZV || void 0 === ZV ? void 0 : ZV.name) === (null === gV || void 0 === gV ? void 0 : gV.name) ? null === ZV || void 0 === ZV ? void 0 : ZV.result : null,
-         sV = !0 === (null === eV || void 0 === eV ? void 0 : eV.giftRecipientFound) ? eV.giftRecipientCosmetics : null;
-       return {
-         query: pV,
-         via: IV,
-         recipient: nV,
-         recipientCosmetics: sV,
-         type: function(VV) {
-           fV(VV), SV("search"), TV();
- ... (10 more removed lines; see GitHub link above)
+         return this.update(!0), yU - oU
+       }
+       findItem(UU) {
+         for (let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0; oU < this.items.length; oU++) {
+           const yU = this.items[oU];
+           if ((null === yU || void 0 === yU ? void 0 : yU.name) === UU) return oU
+         }
+         return null
+       }
+       setItemSlot(UU, oU, yU, qU) {
+         if (this.items[UU] = null, "Air" !== oU) {
+           const RU = this.Lh.bloxd.getItemTypeObj(oU);
+           if (RU.stackable || null === yU || (yU = null), RU.stackable && (yU <= 0 || null === yU)) return void this.update(!0);
+           qU = wU(oU, qU), this.items[UU] = {
```

#### 262. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8377-L8395` → after: `L34864-L34922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34864-L34922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34864-L34922) · [Before (L8377-L8395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8377-L8395)

```diff
-             source: XV
-           }), "typed" !== XV && "prefilled" !== XV && (0, WX.reportAnalyticsClick)({
-             id: "store.gift_recipient",
-             value: XV
-           })
-         },
-         clear: wV,
-         recordGift: function(VV, XV) {
-           ! function(VV) {
-             Tj.delete(VV.toLowerCase())
-           }(VV), cV((PV => {
-             if (!PV || PV.name.toLowerCase() !== VV.toLowerCase() || !0 !== PV.result.giftRecipientFound || "superRank" === XV) return PV;
-             const tV = PV.result.giftRecipientOwnedPacks;
-             return {
-               ...PV,
-               result: {
- ... (3 more removed lines; see GitHub link above)
+             amount: yU,
+             typeObj: RU,
+             attributes: qU
+           }
+         }
+         this.update(!0)
+       }
+       getFreeInventoryPosition() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qU.c.length;
+         return this.getFreeSlotBoundIdxs(0, this.items.length - UU)
+       }
+       getNumFreeSlots() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qU.c.length,
+           oU = 0;
+         for (let yU = 0; yU < this.items.length - UU; yU++) null === this.items[yU] && oU++;
+         return oU
+ ... (43 more added lines; see GitHub link above)
```

#### 263. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8397` → after: `L34924-L34941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34924-L34941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34924-L34941) · [Before (L8397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8397)

```diff
-           }))
+             if (yU.amount <= 0) {
+               console.error(new Error(`Found item ${yU.name} with amount ${yU.amount}`).stack);
+               continue
+             }
+             oU += yU.amount
+           } return oU
+       }
+       getHotBar() {
+         return this.items.slice(0, 10)
+       }
+       getItems() {
+         return this.items.slice(0, this.items.length)
+       }
+       getFreeSlotCount() {
+         let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : qU.c.length,
+           oU = 0;
+ ... (2 more added lines; see GitHub link above)
```

#### 264. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8412-L8420` → after: `L34953-L34958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34953) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34953-L34958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34953-L34958) · [Before (L8412-L8420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8412-L8420)

```diff
-       let {
-         cosmetics: XV
-       } = VV;
-       return (0, bV.jsx)("span", {
-         className: "StoreRecipientAvatar",
-         children: (0, bV.jsx)(Oj.b, {
-           cosmetics: XV
-         })
-       })
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+         yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+         qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : RU.l;
+       return new KU(UU, eU(oU, (UU => {
+         null === yU || void 0 === yU || yU(UU)
+       })), qU)
```

#### 265. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8424-L8448` → after: `L34962-L34968`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34962-L34968)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34962-L34968) · [Before (L8424-L8448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8424-L8448)

```diff
-       var PV, tV;
-       const pV = null !== (PV = VV.friend) && void 0 !== PV ? PV : {
-         isError: !1,
-         name: VV.name,
-         ranks: [],
-         cosmetics: null !== (tV = VV.cosmetics) && void 0 !== tV ? tV : {},
-         nameColour: Ej.c,
-         location: {
-           status: "noGamePlayed"
-         }
-       };
-       return XV ? {
-         ...pV,
-         cosmetics: XV
-       } : pV
-     }
- ... (9 more removed lines; see GitHub link above)
+       return {
+         I5: UU,
+         selectedItem: null,
+         inventory: null,
+         opWrapper: null,
+         onInventoryUpdate: oU
+       }
```

#### 266. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8450-L8488` → after: `L34970-L34984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34970) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34970-L34984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34970-L34984) · [Before (L8450-L8488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8450-L8488)

```diff
- 
-     function dj(VV) {
-       var XV;
-       let {
-         selfName: PV,
-         giftRecipient: pV,
-         suggestionsVersion: fV,
-         pulseSignal: jV,
-         disabled: cV
-       } = VV;
-       const {
-         t: kV
-       } = (0, gV.F)(), LV = (0, cX.k)(), TV = (0, tV.useRef)(null), wV = (0, tV.useRef)(null), {
-         query: nV,
-         via: eV,
-         recipient: sV,
- ... (23 more removed lines; see GitHub link above)
+   },
+   41132: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => nU
+     });
+     var qU = yU(727),
+       RU = yU(224),
+       DU = yU(41134),
+       VU = yU(734),
+       kU = yU(40934),
+       MU = yU(39697),
+       ZU = yU(411);
+     class nU {
+       constructor(UU, oU, yU) {
+         this.callbacks = yU, this.Lh = void 0, this.playerInventory = void 0, this.JD = null, this.GD = null, this.YD = null, this.inCreative = !1, this.chestsWithUpdatesHeld = null, this.Lh = UU, this.playerInventory = oU
```

#### 267. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8490-L8580` → after: `L34986-L35038`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R34986) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L34986-L35038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L34986-L35038) · [Before (L8490-L8580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8490-L8580)

```diff
- 
-       function zV(VV) {
-         var XV, PV;
-         if (cV) return;
-         if (" " === VV.key || "Enter" === VV.key) return VV.preventDefault(), void VV.currentTarget.click();
-         const tV = Array.from(null !== (XV = null === (PV = wV.current) || void 0 === PV ? void 0 : PV.querySelectorAll("[role=radio]")) && void 0 !== XV ? XV : []),
-           pV = tV.indexOf(VV.currentTarget);
-         let fV;
-         "ArrowRight" === VV.key || "ArrowDown" === VV.key ? fV = tV[(pV + 1) % tV.length] : "ArrowLeft" === VV.key || "ArrowUp" === VV.key ? fV = tV[(pV - 1 + tV.length) % tV.length] : "Home" === VV.key ? fV = tV[0] : "End" === VV.key && (fV = tV[tV.length - 1]), fV && (VV.preven … [truncated]
-       }(0, tV.useEffect)((() => {
-         var VV;
-         jV > aV.current && !cV && (aV.current = jV, null === (VV = TV.current) || void 0 === VV || VV.focus())
-       }), [jV, cV]);
-       const uV = "self" === CV,
-         vV = null !== (XV = null === FV || void 0 === FV ? void 0 : FV.name) && void 0 !== XV ? XV : null,
-         DV = "error" === sV.status ? sV.error : null,
- ... (75 more removed lines; see GitHub link above)
+       chestOpened(UU, oU, yU, qU) {
+         let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : VU.l;
+         this.loadOpenChestFromStr(UU, RU), this.chestOpenedWithExistingInventory(this.JD, oU, yU, qU)
+       }
+       chestOpenedWithExistingInventory(UU, oU, yU, qU) {
+         this.JD = UU, this.GD = oU, this.YD = yU, this.holdChestUpdates()
+       }
+       chestClosed() {
+         this.JD = null, this.GD = null, this.YD = null
+       }
+       chestRefreshed(UU, oU, yU, qU, RU) {
+         this.playerInventory.loadFromString(RU), this.JD ? this.JD.loadFromString(UU) : this.chestOpened(UU, oU, yU, null, qU)
+       }
+       removeItem(UU, oU) {
+         return !(UU >= this.playerInventory.numSlots && !this.JD && !this.inCreative) && (UU < this.playerInventory.numSlots ? this.playerInventory.removeItem(UU, oU) : this.JD ? this.JD.removeItem(UU - this.playerInventory.numSlots, oU) : (console.assert(this.inCreative, "Must b … [truncated]
+       }
+ ... (37 more added lines; see GitHub link above)
```

#### 268. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8582-L8674` → after: `L35040-L35077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35040) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35040-L35077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35040-L35077) · [Before (L8582-L8674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8582-L8674)

```diff
-           children: [rV && "found" === sV.status && YV && (0, bV.jsx)(Kj, {
-             cosmetics: YV
-           }), !(rV && "found" === sV.status && YV) && (0, bV.jsx)(SV.e, {
-             name: "magnifying-glass",
-             className: "StoreRecipientSearchIcon"
-           }), (0, bV.jsx)(OV.c, {
-             className: "StoreRecipientSearchInput",
-             domRef: TV,
-             placeholderText: kV("store:searchName"),
-             defaultValue: WV,
-             maxLength: oV.e,
-             onValueChange: function(VV) {
-               "gift" !== CV && VV.trim() && (0, WX.reportAnalyticsClick)({
-                 id: "store.mode",
-                 value: "gift"
-               }), pV.type(VV)
- ... (77 more removed lines; see GitHub link above)
+           VU = this.getItemAtIdx(yU);
+         if (!VU) return DU;
+         if (null !== VU.amount && VU.amount <= 0) return console.error(new Error(`moveItemIntoIdxs found item ${VU.name} with amount ${VU.amount}`).stack), DU;
+         if (null !== VU.amount && VU.amount - qU < 0 && !this.isInCreativeLeftInven(yU)) return DU;
+         const ZU = qU;
+         let nU = qU,
+           TU = null;
+         if (null !== VU.amount)
+           for (let kU = UU; kU < oU; kU++) {
+             const UU = this.getItemAtIdx(kU);
+             if (UU && (0, MU.b)(UU, VU)) {
+               if (UU.amount <= 0) {
+                 console.error(new Error(`moveItemIntoIdxs found item ${UU.name} with amount ${UU.amount}`).stack);
+                 continue
+               }
+               if (null === UU.amount) continue;
+ ... (22 more added lines; see GitHub link above)
```

#### 269. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8676-L8677` → after: `L35079-L35081`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35079-L35081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35079-L35081) · [Before (L8676-L8677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8676-L8677)

```diff
-         return jV(), VV.addEventListener("ended", PV), () => {
-           clearTimeout(XV), VV.removeEventListener("ended", PV)
+         return this.update(), null === ZU ? DU : {
+           actualMovedAmt: ZU - nU,
+           primarySlotIdx: TU
```

#### 270. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8679-L8689` → after: `L35083-L35354`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35083-L35354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35083-L35354) · [Before (L8679-L8689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8679-L8689)

```diff
-       }), [jV]), (0, bV.jsxs)("div", {
-         className: "StoreSuperRankVideo",
-         children: [(0, bV.jsx)("video", {
-           ref: pV,
-           src: `${vX.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
-           poster: oj,
-           muted: !0,
-           playsInline: !0,
-           controls: "playing" === XV,
-           onPlaying: () => {
-             PV("playing")
+       }
+       getFreeSlotBoundIdxs(UU, oU) {
+         const yU = this.playerInventory.numSlots + (this.JD ? this.JD.numSlots : 0);
+         for (let qU = UU; qU < Math.min(oU, yU); qU++)
+           if (null === this.getItemAtIdx(qU)) return qU;
+         return null
+       }
+       setItemSlot(UU, oU, yU, RU) {
+         if (UU >= this.playerInventory.numSlots) {
+           if (this.JD) this.JD.setItemSlot(UU - this.playerInventory.numSlots, oU, yU, RU);
+           else if (!this.inCreative) throw new Error("Attempting to setItemSlot in high idx when not in chest or creative")
+         } else if (UU >= this.playerInventory.numSlots - qU.c.length) {
+           const DU = UU - this.playerInventory.numSlots + qU.c.length;
+           if ("Air" !== oU && (0, ZU.Zb)(oU) !== qU.c[DU]) throw new Error(`Attempting to put invalid item ${oU} ${yU} ${RU} \t\t\t\t\tinto armour inven slot idx ${UU}`);
+           this.playerInventory.setItemSlot(UU, oU, yU, RU)
+         } else this.playerInventory.setItemSlot(UU, oU, yU, RU);
+ ... (256 more added lines; see GitHub link above)
```

#### 271. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8691-L8700` → after: `L35356-L35365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35356) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35356-L35365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35356-L35365) · [Before (L8691-L8700)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8691-L8700)

```diff
-           onError: () => {
-             PV("failed")
-           }
-         }), ("failed" === XV || "loading" === XV) && (0, bV.jsx)("div", {
-           className: "StoreSuperRankPlay",
-           children: (0, bV.jsx)(ZV.d, {
-             ariaLabel: VV("general:play"),
-             loading: "loading" === XV,
-             onClick: () => {
-               PV("loading"), jV()
+           armour: {
+             atlasTexture: "Gold Watermelon Stag_Armour",
+             numTexturesInAtlas: 1,
+             textureOffsets: {
+               "BackLeftLeg|Armour": 1,
+               "BackRightLeg|Armour": 1,
+               "FrontLeftLeg|Armour": 1,
+               "FrontRightLeg|Armour": 1,
+               "Body|Armour": 0,
+               "Helmet|Armour": 0
```

#### 272. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8702-L8709` → after: `L35367-L35712`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35367-L35712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35367-L35712) · [Before (L8702-L8709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8702-L8709)

```diff
-             touchPressOn: "pointerup",
-             children: (0, bV.jsx)(SV.e, {
-               name: "play"
-             })
-           })
-         })]
-       })
-     }
+             isArmourVisibleByDefault: !0
+           }
+         },
+         Gorilla: aU(),
+         Wildcat: {
+           handler: "CollaredMob",
+           meshMetadata: {
+             type: "fourLeggedMesh",
+             isClientAuth: !1,
+             walkingLegSwingDuration: 350,
+             defaultRotationsPerSecond: kU,
+             childrenNodeParams: ZU,
+             meshGroupsWithDifferentAtlases: {
+               Collar: {
+                 numTexturesInAtlas: "default"
+               }
+ ... (330 more added lines; see GitHub link above)
```

#### 273. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8712-L8757` → after: `L35715-L35730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35715-L35730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35715-L35730) · [Before (L8712-L8757)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8712-L8757)

```diff
-       let {
-         tierId: XV,
-         wearer: PV,
-         onBack: tV,
-         cta: pV,
-         recipient: fV,
-         afterCta: SV
-       } = VV;
-       const {
-         t: jV
-       } = (0, gV.F)(), cV = "hyper" === (0, MV.m)(XV).look;
-       return (0, bV.jsxs)("div", {
-         className: IV()("StoreSuperRankDetail", {
-           StoreHyperRankDetail: cV
-         }),
-         children: [(0, bV.jsxs)("div", {
- ... (30 more removed lines; see GitHub link above)
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 430,
+           defaultRotationsPerSecond: .35,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: nU,
+             hardTolerance: null,
+             rotationsPerSecond: kU
+           }],
+           lifeformTypeForModelOverride: UU
+         }
+       }
```

#### 274. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8761-L8788` → after: `L35733-L35754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35733) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35733-L35754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35733-L35754) · [Before (L8761-L8788)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8761-L8788)

```diff
-     function Nj() {
-       const {
-         t: VV
-       } = (0, gV.F)();
-       return (0, bV.jsxs)("ul", {
-         className: "StorePerks",
-         children: [(0, bV.jsxs)("li", {
-           children: [(0, bV.jsx)(SV.e, {
-             name: "check"
-           }), (0, bV.jsx)(aj.d, {
-             text: VV("store:colourfulNames")
-           })]
-         }), (0, bV.jsxs)("li", {
-           children: [(0, bV.jsx)(SV.e, {
-             name: "check"
-           }), VV("store:perkCapes")]
- ... (12 more removed lines; see GitHub link above)
+     function KU(UU) {
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 430,
+           defaultRotationsPerSecond: .35,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: (0, qU.m)(60),
+             hardTolerance: null,
+             rotationsPerSecond: kU
+           }, {
+             nodeName: "LowerBody",
+             softTolerance: (0, qU.m)(60),
+ ... (6 more added lines; see GitHub link above)
```

#### 275. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8791-L8794` → after: `L35757-L35773`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35757-L35773)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35757-L35773) · [Before (L8791-L8794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8791-L8794)

```diff
-     function Rj(VV, XV) {
-       return 1 === XV ? VV("store:oneDayLeft") : VV("store:daysLeft", {
-         days: XV
-       })
+     function FU(UU) {
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 490,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: nU,
+             hardTolerance: null
+           }],
+           meshNamesWithVisibleBackFaces: ["BodyMesh"],
+           lifeformTypeForModelOverride: UU
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 276. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8798-L8821` → after: `L35777-L35792`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35777-L35792)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35777-L35792) · [Before (L8798-L8821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8798-L8821)

```diff
-       let {
-         daysLeft: XV,
-         totalDays: PV,
-         urgent: tV
-       } = VV;
-       const {
-         t: pV
-       } = (0, gV.F)(), fV = PV > 0 ? Math.min(1, Math.max(.03, XV / PV)) : 1;
-       return (0, bV.jsxs)("div", {
-         className: IV()("StoreSuperRankMeterArea", {
-           StoreSuperRankMeterUrgent: tV
-         }),
-         children: [(0, bV.jsx)("span", {
-           className: "StoreSuperRankDaysLeft",
-           children: Rj(pV, XV)
-         }), (0, bV.jsx)("div", {
- ... (8 more removed lines; see GitHub link above)
+       return {
+         handler: "Mob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 490,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: nU,
+             hardTolerance: null
+           }],
+           meshNamesWithVisibleBackFaces: ["BodyMesh"],
+           lifeformTypeForModelOverride: UU
+         }
+       }
```

#### 277. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8825-L8867` → after: `L35796-L35811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35796-L35811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35796-L35811) · [Before (L8825-L8867)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8825-L8867)

```diff
-       var XV;
-       let {
-         state: PV,
-         urgent: pV,
-         daysLeft: fV,
-         totalDays: SV,
-         recipientHasSuperRank: jV,
-         busy: ZV,
-         highlight: cV,
-         onOpen: kV,
-         onAct: LV,
-         onNeedRecipient: TV,
-         wearer: wV,
-         live: nV
-       } = VV;
-       const {
- ... (27 more removed lines; see GitHub link above)
+       return {
+         handler: "CollaredMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: ZU,
+           meshGroupsWithDifferentAtlases: {
+             Collar: {
+               numTexturesInAtlas: "default"
+             }
+           },
+           lifeformTypeForModelOverride: UU,
+           heldItemPositionParams: {
+             itemOffset: [0, -.1, 0]
```

#### 278. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8869-L8921` → after: `L35813-L35814`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35813-L35814)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35813-L35814) · [Before (L8869-L8921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8869-L8921)

```diff
-         }), EV && (0, bV.jsx)("div", {
-           className: "StoreGiftRibbon"
-         }), (0, bV.jsxs)("div", {
-           className: "StoreTileContent",
-           children: [jV && (0, bV.jsx)("span", {
-             className: "StoreChip StoreChipGift",
-             title: KV,
-             children: KV
-           }), (0, bV.jsx)("div", {
-             className: "StoreTileTitle StoreSuperRankTitle",
-             children: (0, bV.jsx)(MV.g, {
-               tierId: (0, AV.i)(sV).id
-             })
-           }), EV && (0, bV.jsx)("div", {
-             className: "StoreTilePitch",
-             children: eV("store:giftPitch", {
- ... (37 more removed lines; see GitHub link above)
+         }
+       }
```

#### 279. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8928-L8932` → after: `L35817-L35836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35817) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35817-L35836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35817-L35836) · [Before (L8928-L8932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8928-L8932)

```diff
-     function VZ() {
-       return (0, bV.jsx)("span", {
-         className: "NewBadge",
-         children: "NEW"
-       })
+     function sU(UU) {
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: ZU,
+           lifeformTypeForModelOverride: UU,
+           meshGroupsWithDifferentAtlases: {
+             Saddle: {
+               numTexturesInAtlas: 1
+             }
+           },
+           heldItemPositionParams: {
+ ... (4 more added lines; see GitHub link above)
```

#### 280. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8940-L8964` → after: `L35840-L35855`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35840-L35855)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35840-L35855) · [Before (L8940-L8964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8940-L8964)

```diff
-       let {
-         character: XV,
-         drawn: PV,
-         onDrawn: pV
-       } = VV;
-       const fV = (0, tV.useRef)(null),
-         SV = (0, tZ.f)(XV);
-       return (0, bV.jsx)("div", {
-         className: IV()("StoreCharacterLive", {
-           StoreCharacterLiveDrawn: PV
-         }),
-         children: (0, bV.jsx)(tV.Suspense, {
-           fallback: null,
-           children: (0, bV.jsx)(pZ.c, {
-             ref: fV,
-             framing: "store",
- ... (9 more removed lines; see GitHub link above)
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "fourLeggedMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 350,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: ZU,
+           lifeformTypeForModelOverride: UU,
+           meshGroupsWithDifferentAtlases: {
+             Saddle: {
+               numTexturesInAtlas: 1
+             }
+           }
+         }
+       }
```

#### 281. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L8980-L9031` → after: `L35859-L35872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35859-L35872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35859-L35872) · [Before (L8980-L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L8980-L9031)

```diff
-       var XV;
-       let {
-         tile: PV,
-         design: pV,
-         seasonPass: fV,
-         canGoLive: jV,
-         live: ZV,
-         busy: cV,
-         highlight: kV,
-         onLiveStart: LV,
-         onLiveEnd: TV,
-         onOpen: wV,
-         onAct: nV,
-         onNeedRecipient: eV
-       } = VV;
-       const {
- ... (36 more removed lines; see GitHub link above)
+       return {
+         handler: "SaddledMob",
+         meshMetadata: {
+           type: "humanoidMesh",
+           isClientAuth: !1,
+           walkingLegSwingDuration: 390,
+           defaultRotationsPerSecond: kU,
+           childrenNodeParams: [{
+             nodeName: "HeadMesh",
+             softTolerance: nU,
+             hardTolerance: null
+           }],
+           heldItemPositionParams: {
+             itemOffset: [0, .3, 0]
```

#### 282. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9033-L9100` → after: `L35874-L35881`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35874-L35881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35874-L35881) · [Before (L9033-L9100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9033-L9100)

```diff
-           children: [(0, bV.jsxs)("div", {
-             className: "StoreCharacterStage",
-             children: [(0, bV.jsx)("div", {
-               className: "StoreCharacterHalo"
-             }), (0, bV.jsx)("div", {
-               className: IV()("StoreCharacterFigure", {
-                 StoreCharacterFigureCovered: aV
-               }),
-               style: {
-                 backgroundImage: `url(${(0,lj.w)(YV)})`
-               }
-             }), ZV && void 0 !== lV && (0, bV.jsx)(fZ, {
-               character: lV,
-               drawn: aV,
-               onDrawn: () => {
-                 iV(!0)
- ... (52 more removed lines; see GitHub link above)
+           lifeformTypeForModelOverride: UU,
+           meshGroupsWithDifferentAtlases: {
+             Saddle: {
+               numTexturesInAtlas: 1
+             }
+           }
+         }
+       }
```

#### 283. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9102-L9130` → after: `L35883-L35999`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R35883) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L35883-L35999)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L35883-L35999) · [Before (L9102-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9102-L9130)

```diff
- 
-     function bZ(VV) {
-       let {
-         tiles: XV,
-         busy: PV,
-         highlightItem: pV,
-         onOpen: fV,
-         onAct: IV,
-         onNeedRecipient: SV,
-         livePack: gV,
-         setLivePack: jV
-       } = VV;
-       const ZV = (0, mj.t)("storeCharacterCardFoil"),
-         cV = (0, mj.t)("storeCharacterCardSpotlight"),
-         kV = ZV ? "Foil" : cV ? "Spotlight" : "Showcase",
-         [LV] = (0, tV.useState)(Uj.l),
- ... (13 more removed lines; see GitHub link above)
+   },
+   41396: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => pU
+     });
+     var qU = yU(224),
+       RU = yU(40554);
+     const DU = 1.2,
+       VU = {
+         poseRig: "golem",
+         physicsBodyDimensions: {
+           width: .5,
+           height: 2.5
+         },
+         hitBoxDimensions: {
+           width: 2.2,
+ ... (101 more added lines; see GitHub link above)
```

#### 284. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9132-L9133` → after: `L36001-L36008`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R36001) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L36001-L36008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L36001-L36008) · [Before (L9132-L9133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9132-L9133)

```diff
-           onLiveEnd: () => {
-             jV((XV => XV === VV.pack ? null : XV))
+           eyeHeight: qU.f.lw * qU.f.playerEyeToHeightRatio,
+           rideHeight: qU.f.lw - .1,
+           KZ: RU.g.KZ,
+           uRU: !0
+         },
+         Pig: {
+           poseNameRise: {
+             sitting: 1.4
```

#### 285. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9135-L9136` → after: `L36010-L36012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R36010) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L36010-L36012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L36010-L36012) · [Before (L9135-L9136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9135-L9136)

```diff
-           onOpen: () => {
-             fV(VV.pack)
+           physicsBodyDimensions: {
+             width: .5,
+             height: .8
```

#### 286. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9138-L9139` → after: `L36014-L36016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R36014) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L36014-L36016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L36014-L36016) · [Before (L9138-L9139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9138-L9139)

```diff
-           onAct: () => {
-             IV(VV.pack)
+           hitBoxDimensions: {
+             width: 1.5,
+             height: 1.2
```

#### 287. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9141-L9143` → after: `L36018-L36490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R36018) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L36018-L36490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L36018-L36490) · [Before (L9141-L9143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9141-L9143)

```diff
-           onNeedRecipient: SV
-         }, VV.pack)))
-       })
+           eyeHeight: .8,
+           rideHeight: .5,
+           KZ: .5,
+           uRU: !1
+         },
+         Cow: {
+           physicsBodyDimensions: {
+             width: .5,
+             height: 1.1
+           },
+           hitBoxDimensions: {
+             width: 1.6,
+             height: 1.4
+           },
+           eyeHeight: 1.2,
+           rideHeight: 1,
+ ... (457 more added lines; see GitHub link above)
```

#### 288. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9145` → after: `L36492-L36515`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R36492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L36492-L36515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L36492-L36515) · [Before (L9145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9145)

```diff
-     var kZ = PV(36501);
+   },
+   40055: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => RU
+     });
+     const qU = [{
+       nodeName: "TorsoNode",
+       children: ["BodyMesh", {
+         nodeName: "Head",
+         collapsesTo: "HeadMesh"
+       }, {
+         nodeName: "LeftArm",
+         collapsesTo: "ArmLeftMesh"
+       }, {
+         nodeName: "RightArm",
+         collapsesTo: "ArmRightMesh"
+ ... (8 more added lines; see GitHub link above)
```

#### 289. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9148-L9157` → after: `L36518-L36519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R36518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L36518-L36519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L36518-L36519) · [Before (L9148-L9157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9148-L9157)

```diff
-       let {
-         title: XV
-       } = VV;
-       return (0, bV.jsx)("h2", {
-         className: "StoreSectionDivider",
-         children: (0, bV.jsx)("span", {
-           className: "StoreSectionDividerTitle",
-           children: XV
-         })
-       })
+       var oU;
+       return null !== (oU = VU[UU]) && void 0 !== oU ? oU : null
```

#### 290. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9161-L9175` → after: `L36574-L36576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R36574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L36574-L36576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L36574-L36576) · [Before (L9161-L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9161-L9175)

```diff
-       let {
-         mountAtOnce: XV,
-         children: PV
-       } = VV;
-       const pV = (0, tV.useRef)(null),
-         [fV, IV] = (0, tV.useState)(XV),
-         SV = (0, kZ.b)();
-       return (0, tV.useLayoutEffect)((() => {
-         const VV = pV.current;
-         VV && VV.getBoundingClientRect().top < VV.parentElement.getBoundingClientRect().bottom && IV(!0)
-       }), []), fV || SV ? (0, bV.jsx)(bV.Fragment, {
-         children: PV
-       }) : (0, bV.jsx)("div", {
-         ref: pV
-       })
+       const oU = {};
+       for (const yU of UU) MU(yU, oU);
+       return oU
```

#### 291. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9179-L9192` → after: `L36580-L36581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R36580) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L36580-L36581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L36580-L36581) · [Before (L9179-L9192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9179-L9192)

```diff
-       let {
-         layout: XV,
-         mountAtOnce: PV,
-         bundleGift: pV,
-         superRankTotalDays: fV,
-         busy: IV,
-         highlightItem: SV,
-         onOpen: jV,
-         onAct: ZV,
-         onNeedRecipient: cV,
-         dailyDropTile: kV,
-         dealBanner: LV,
-         rankWearer: TV
-       } = VV;
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       if ("string" === typeof UU) return;
```

#### 292. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9194-L9271` → after: `L36583-L36588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R36583) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L36583-L36588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L36583-L36588) · [Before (L9194-L9271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9194-L9271)

```diff
-         t: wV
-       } = (0, gV.F)(), nV = XV.packs.filter((VV => void 0 === (0, fj.h)(VV.pack) && !(0, fj.n)(VV.pack))), eV = XV.packs.filter((VV => void 0 !== (0, fj.h)(VV.pack))), sV = XV.packs.filter((VV => (0, fj.n)(VV.pack))), [YV, UV] = (0, tV.useState)(null), CV = null === YV;
-       return (0, bV.jsxs)(bV.Fragment, {
-         children: [(0, bV.jsx)(UX.e, {
-           className: "StoreSuperGems",
-           gift: pV,
-           highlightSku: SV,
-           leadingTile: kV,
-           afterLeadingTile: LV
-         }), null !== XV.superRank && (0, bV.jsxs)(bV.Fragment, {
-           children: [(0, bV.jsx)(LZ, {
-             title: wV("store:rank")
-           }), (0, bV.jsx)(Aj, {
-             state: XV.superRank.state,
-             urgent: XV.superRank.urgent,
-             daysLeft: XV.superRankDaysLeft,
- ... (62 more removed lines; see GitHub link above)
+         nodeName: yU,
+         collapsesTo: qU,
+         children: RU
+       } = UU;
+       if (qU && (oU[yU] = qU), RU)
+         for (const DU of RU) MU(DU, oU)
```

#### 293. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9274-L9295` → after: `L37375-L37376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37375-L37376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37375-L37376) · [Before (L9274-L9295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9274-L9295)

```diff
-     function nZ(VV) {
-       let {
-         giftName: XV,
-         onChooseRecipient: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, gV.F)();
-       return XV ? (0, bV.jsxs)("span", {
-         className: "StoreDetailRecipient",
-         title: tV("store:giftFor", {
-           name: XV
-         }),
-         children: [kj.e, " ", tV("store:giftFor", {
-           name: XV
-         })]
- ... (6 more removed lines; see GitHub link above)
+     function RU(UU, oU) {
+       return qU[UU][oU]
```

#### 294. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9298-L9304` → after: `L37397-L37456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37397-L37456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37397-L37456) · [Before (L9298-L9304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9298-L9304)

```diff
-     function eZ(VV) {
-       return (0, AV.d)(Date.now()) ? (0, bV.jsx)(YZ, {
-         ...VV
-       }) : (0, bV.jsx)(sZ, {
-         ...VV
-       })
-     }
+     function MU(UU, oU) {
+       const yU = [0, 0, 0];
+       return (0, VU.g)((qU => {
+         const RU = oU(),
+           DU = UU();
+         return qU === DU.YG.TUU(DU.zW) ? function(UU, oU) {
+           const yU = BU(UU, oU);
+           for (let qU = 0; qU < yU.length; qU++) {
+             const oU = yU[qU];
+             if (!UU.zUU(oU[0], oU[1], oU[2])) return !0
+           }
+           return !1
+         }(RU, qU) : (yU[0] = Math.floor((qU.Qh.base[0] + qU.Qh.max[0]) / 2), yU[1] = Math.floor(qU.Qh.base[1]), yU[2] = Math.floor((qU.Qh.base[2] + qU.Qh.max[2]) / 2), RU.FoU(yU, yU), !RU.zUU(yU[0], yU[1], yU[2]))
+       }), "client")
+     }
+     const ZU = .05,
+ ... (44 more added lines; see GitHub link above)
```

#### 295. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9307-L9354` → after: `L37459-L37460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37459-L37460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37459-L37460) · [Before (L9307-L9354)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9307-L9354)

```diff
-       let {
-         state: XV,
-         wearer: PV,
-         mode: tV,
-         giftName: pV,
-         busy: fV,
-         highlight: IV,
-         purchaseError: SV,
-         onBack: jV,
-         onChooseRecipient: ZV,
-         onAct: cV
-       } = VV;
-       const {
-         t: kV
-       } = (0, gV.F)(), LV = FX("gift" !== tV);
-       return (0, bV.jsx)(Gj, {
- ... (32 more removed lines; see GitHub link above)
+       const oU = AU[UU];
+       return 1 === oU || 2 === oU ? 1 === oU : "trapdoor" === RU.i[UU].model
```

#### 296. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9358-L9405` → after: `L37464-L37473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37464-L37473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37464-L37473) · [Before (L9358-L9405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9358-L9405)

```diff
-       let {
-         state: XV,
-         daysLeft: PV,
-         wearer: pV,
-         mode: fV,
-         giftName: IV,
-         busy: SV,
-         highlight: jV,
-         purchaseError: ZV,
-         onBack: cV,
-         onChooseRecipient: kV,
-         onAct: LV
-       } = VV;
-       const {
-         t: TV
-       } = (0, gV.F)(), wV = Date.now(), nV = "gift" !== fV, eV = nV && "subscribed" === XV, sV = nV && !eV && "pending" !== XV && (0, mV.subscriptionsSold)(), [YV, UV] = (0, tV.useState)(!0);
- ... (32 more removed lines; see GitHub link above)
+       const oU = UU.KT;
+       OU = oU;
+       const yU = aU.length;
+       JU = new Uint8Array(yU), GU = new Int32Array(yU), YU = new Int8Array(yU), QU = new Uint8Array(yU);
+       for (let qU = 0; qU < yU; qU++) {
+         if (0 !== qU && void 0 === oU.metadatas[qU]) continue;
+         const yU = UU.getMetaInfo(qU),
+           RU = null === yU || void 0 === yU ? void 0 : yU.rot;
+         yU && Number.isInteger(yU.rootId) && !(Math.abs(yU.rootId) > 2147483647) && (null == RU || Number.isInteger(RU) && RU >= 0 && RU <= 127) && (JU[qU] = 1, GU[qU] = yU.rootId, YU[qU] = null !== RU && void 0 !== RU ? RU : 0, QU[qU] = yU.open ? 1 : 0)
+       }
```

#### 297. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9407-L9408` → after: `L37475-L37492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37475-L37492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37475-L37492) · [Before (L9407-L9408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9407-L9408)

```diff
-     var UZ = PV(4877);
-     var CZ = PV(3934);
+     const xU = [!1, !1, !1],
+       NU = [0, 0, 0],
+       zU = [0, 0, 0],
+       vU = [0, 0, 0],
+       tU = [0, 0, 0],
+       gU = {
+         onLadder: !1,
+         goingUpLadderOnAxis: zU,
+         currentCeilingClimbable: 0,
+         collidingOnAxis: xU,
+         bounceOnAxisIds: NU,
+         inCobweb: !1,
+         inFluid: !1,
+         inJumpPad: !1,
+         jumpPadLaunchVelocity: 0,
+         onConveyor: !1,
+ ... (2 more added lines; see GitHub link above)
```

#### 298. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9410-L9457` → after: `L37494-L37570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37494-L37570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37494-L37570) · [Before (L9410-L9457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9410-L9457)

```diff
-     function lZ(VV) {
-       let {
-         state: XV,
-         view: PV,
-         claiming: pV,
-         onOpen: fV
-       } = VV;
-       const {
-         t: SV
-       } = (0, gV.F)(), cV = (0, tV.useRef)(null), kV = "ready" === PV.kind;
-       return (0, XZ.e)(cV, kV), (0, bV.jsxs)("div", {
-         ref: cV,
-         className: IV()("DailyDropTile", {
-           DailyDropTileReady: kV
-         }),
-         children: [kV && (0, bV.jsx)(jV.d, {
- ... (32 more removed lines; see GitHub link above)
+     function LU(UU, oU, yU) {
+       UU.KT !== OU && bU(UU);
+       const RU = UU.Lh.YG.iUU(oU).FRU,
+         DU = UU.getPlayerReader(oU),
+         VU = BU(UU, yU, nU, ZU),
+         kU = UU.FoU(RU, vU),
+         MU = kU[0],
+         TU = kU[1],
+         hU = kU[2],
+         PU = TU + qU.f.lw,
+         pU = .5 * (yU.Qh.max[0] - yU.Qh.base[0]),
+         mU = 1e-4,
+         KU = pU - mU,
+         AU = pU + .25,
+         LU = pU + nU;
+       let IU = 0,
+ ... (61 more added lines; see GitHub link above)
```

#### 299. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9459-L9461` → after: `L37572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37572) · [Before (L9459-L9461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9459-L9461)

```diff
-     var EZ = PV(3413),
-       OZ = PV(2569);
-     const FZ = Math.PI / 180;
+     const IU = [0, 0, 0, 0, 0, 0];
```

#### 300. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9463-L9464` → after: `L37574-L37580`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37574-L37580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37574-L37580) · [Before (L9463-L9464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9463-L9464)

```diff
-     function KZ(VV) {
-       return VV / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
+     function BU(UU, oU) {
+       let yU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
+         qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
+       const RU = oU.Qh.base,
+         DU = oU.Qh.max,
+         VU = IU;
+       return VU[0] = RU[0] - yU, VU[1] = RU[1] - qU, VU[2] = RU[2] - yU, VU[3] = DU[0] + yU, VU[4] = DU[1] + qU, VU[5] = DU[2] + yU, XU(UU.Lh, VU)
```

#### 301. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9468-L9476` → after: `L37588-L37607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37588-L37607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37588-L37607) · [Before (L9468-L9476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9468-L9476)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
-       const tV = (VV / (2 * Math.PI / PV) % PV + PV) % PV;
-       let pV = null,
-         fV = 1 / 0;
-       for (let IV = 0; IV < PV; IV++) {
-         if (!XV[IV]) continue;
-         const VV = Math.abs(IV - tV),
-           SV = Math.min(VV, PV - VV);
-         SV < fV && (pV = IV, fV = SV)
+       const yU = UU.RP;
+       let qU = 0;
+       const RU = oo(oU),
+         DU = yU[0],
+         VU = yU[1],
+         kU = yU[2],
+         MU = Math.floor(oU[1] + VU),
+         ZU = Math.floor(oU[4] + VU),
+         nU = Math.floor(oU[1] + .5 * (oU[4] - oU[1]) + VU),
+         TU = nU !== MU && nU !== ZU;
+       for (let hU = 0; hU < 4; hU++) {
+         const UU = RU[hU],
+           oU = UU[0],
+           yU = UU[1],
+           VU = jU[hU],
+           PU = SU[hU],
+ ... (4 more added lines; see GitHub link above)
```

#### 302. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9478` → after: `L37609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37609) · [Before (L9478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9478)

```diff
-       return pV
+       return uU.length = qU, uU
```

#### 303. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9481-L9488` → after: `L37613-L37663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37613-L37663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37613-L37663) · [Before (L9481-L9488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9481-L9488)

```diff
-     function WZ(VV, XV) {
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
-       const tV = rZ(VV, XV, PV);
-       if (null === tV) return VV;
-       const pV = KZ(tV, PV) - VV;
-       return VV + pV - 2 * Math.PI * Math.round(pV / (2 * Math.PI))
-     }
-     const dZ = 32;
+     function WU(UU, oU, yU) {
+       const qU = yU ? [] : EU;
+       return function(UU, oU, yU, qU) {
+         var RU;
+         const DU = UU.YG.iUU(oU),
+           VU = UU.YG.TUU(oU);
+         if (!VU || VU.resting[1] >= 0) return qU && (qU.length = 0), yU ? [] : (iU.length = 0, iU);
+         const kU = DU.WDU,
+           MU = null !== (RU = DU.RP) && void 0 !== RU ? RU : UU.RP,
+           ZU = yU ? [] : iU;
+         let nU = 0;
+         const TU = oo(kU);
+         for (let pU = 0; pU < 4; pU++) {
+           const oU = yU ? [] : cU[pU],
+             RU = TU[pU],
+             VU = RU[0],
+ ... (35 more added lines; see GitHub link above)
```

#### 304. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9491-L9504` → after: `L37666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37666) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37666) · [Before (L9491-L9504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9491-L9504)

```diff
-       if (0 === VV.width || 0 === VV.height) return !0;
-       const XV = document.createElement("canvas");
-       XV.width = dZ, XV.height = dZ;
-       const PV = XV.getContext("2d", {
-         willReadFrequently: !0
-       });
-       if (!PV) return !0;
-       PV.drawImage(VV, 0, 0, dZ, dZ);
-       const {
-         data: tV
-       } = PV.getImageData(0, 0, dZ, dZ);
-       for (let pV = 3; pV < tV.length; pV += 4)
-         if (tV[pV] > 0) return !1;
-       return !0
+       return Uo[0][0] = UU[3], Uo[0][1] = UU[2], Uo[1][0] = UU[0], Uo[1][1] = UU[2], Uo[2][0] = UU[3], Uo[2][1] = UU[5], Uo[3][0] = UU[0], Uo[3][1] = UU[5], Uo
```

#### 305. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9508` → after: `L37691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37691) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37691) · [Before (L9508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9508)

```diff
-       VV.width = 0, VV.height = 0
+       return Math.floor(UU).toLocaleString("en-US")
```

#### 306. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9511-L9546` → after: `L37701-L37732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37701-L37732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37701-L37732) · [Before (L9511-L9546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9511-L9546)

```diff
-     function zZ() {
-       return "hidden" === document.visibilityState
-     }
-     async function uZ(VV) {
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
-       for (;;) {
-         await (zZ() ? new Promise((VV => {
-           const XV = () => {
-             zZ() || (document.removeEventListener("visibilitychange", XV), VV())
-           };
-           document.addEventListener("visibilitychange", XV)
-         })) : Promise.resolve());
-         const PV = Math.min(XV(), 1e3);
-         if (PV <= 0) return null;
-         const tV = await VV.captureFrame(PV);
-         if (null !== tV || !zZ()) return null !== tV && aZ(tV) ? (iZ(tV), null) : tV
- ... (20 more removed lines; see GitHub link above)
+     function hU(UU) {
+       const oU = UU.split("|")[0];
+       return (0, qU.k)(oU) ? oU === qU.d ? "cryo" : "water" : null
+     }
+     const PU = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ],
+       pU = 63;
+ 
+     function mU(UU) {
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+ ... (16 more added lines; see GitHub link above)
```

#### 307. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9551-L9559` → after: `L37737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37737) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37737) · [Before (L9551-L9559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9551-L9559)

```diff
-       let {
-         cosmetics: XV
-       } = VV;
-       return (0, bV.jsx)("div", {
-         className: "DailyDropRevealHead",
-         children: (0, bV.jsx)(Oj.b, {
-           cosmetics: XV
-         })
-       })
+       return "pipe" === UU || "tank" === UU || "maker" === UU
```

#### 308. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9562-L9601` → after: `L37740-L37794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37740) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37740-L37794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37740-L37794) · [Before (L9562-L9601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9562-L9601)

```diff
-     function BZ(VV) {
-       let {
-         worn: XV,
-         af: PV,
-         zf: pV,
-         prompting: fV,
-         className: jV
-       } = VV;
-       const {
-         t: ZV
-       } = (0, gV.F)(), cV = (0, tV.useRef)(null), [kV, LV] = (0, tV.useState)(null), [TV, wV] = (0, tV.useState)(!1), [nV, eV] = (0, tV.useState)(!1), sV = (0, tV.useRef)([]), YV = (0, tV.useRef)(null), UV = (0, tV.useRef)(0), CV = (0, tV.useRef)(null), lV = (0, tV.useRef)(!0), E … [truncated]
-         const VV = YV.current,
-           XV = sV.current,
-           PV = rZ(UV.current, XV),
-           tV = null === PV ? null : XV[PV],
-           pV = null === VV || void 0 === VV ? void 0 : VV.getContext("2d");
- ... (24 more removed lines; see GitHub link above)
+     function wU(UU, oU, yU) {
+       return 0 !== (UU.faces & 1 << yU) && 0 !== (oU.faces & 1 << (1 ^ yU)) && (CU(UU.kind) || CU(oU.kind))
+     }
+     const KU = (UU, oU, yU, qU) => ({
+         input: UU,
+         inputAmount: qU,
+         output: oU,
+         outputAmount: yU
+       }),
+       FU = {
+         Condenser: {
+           kind: "Condenser",
+           opMs: 2e3,
+           inputSlot: null,
+           fuelSlot: null,
+           outputSlots: [],
+ ... (39 more added lines; see GitHub link above)
```

#### 309. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9603-L9604` → after: `L37796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37796) · [Before (L9603-L9604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9603-L9604)

```diff
-         pV > 0 && console.info(`Lucky Skin Block's Before: ${pV} stills in ${Math.round(performance.now()-PV)} ms`)
-       }
+       };
```

#### 310. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9606-L9718` → after: `L37798-L37799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37798) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37798-L37799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37798-L37799) · [Before (L9606-L9718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9606-L9718)

```diff
-       function KV(VV) {
-         var XV, PV;
-         (null === (XV = CV.current) || void 0 === XV ? void 0 : XV.pointerId) === VV.pointerId && (CV.current = null, lV.current || (UV.current = WZ(UV.current, sV.current), EV(), null === (PV = cV.current) || void 0 === PV || PV.turnCamera(UV.current)))
-       }(0, tV.useEffect)((() => {
-         "stills" === kV && EV()
-       }), [kV, EV]), (0, tV.useEffect)((() => () => {
-         for (const VV of sV.current) VV && iZ(VV);
-         sV.current = []
-       }), []);
-       const rV = fV && !nV,
-         WV = rV ? {
-           onPointerDown: VV => {
-             null === CV.current && (VV.currentTarget.setPointerCapture(VV.pointerId), CV.current = {
-               pointerId: VV.pointerId,
-               startX: VV.clientX,
-               startTurn: UV.current
- ... (97 more removed lines; see GitHub link above)
+     function eU(UU, oU) {
+       return 1e3 * (null !== oU && void 0 !== oU ? oU : 0) / UU.opMs
```

#### 311. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9721-L9726` → after: `L37815-L37820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37815-L37820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37815-L37820) · [Before (L9721-L9726)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9721-L9726)

```diff
-         closed: "opening",
-         opening: "revealed",
-         revealed: "shrinking",
-         shrinking: "equip",
-         equip: "equip",
-         remind: "remind"
+       "skyblock:forged:astral-astral-astral": {
+         name: "Heart of the Cosmos",
+         lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
+         damageMultiplier: 1.8,
+         cooldownMultiplier: .8,
+         ability: "starfall"
```

#### 312. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9728-L9731` → after: `L37822-L37979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37822) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37822-L37979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37822-L37979) · [Before (L9728-L9731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9728-L9731)

```diff
-       oZ = {
-         opening: 900,
-         shrinking: 700
-       };
+       "skyblock:forged:astral-moonstone-sanguine": {
+         name: "Eclipse Edge",
+         lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
+         damageMultiplier: 1.7,
+         cooldownMultiplier: .81,
+         ability: "eclipseField"
+       },
+       "skyblock:forged:astral-diamond-moonstone": {
+         name: "Starcutter",
+         lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
+         damageMultiplier: 1.65,
+         cooldownMultiplier: .83,
+         ability: "starfall"
+       },
+       "skyblock:forged:astral-sanguine-magmasteel": {
+         name: "Triune Flame",
+ ... (142 more added lines; see GitHub link above)
```

#### 313. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9733-L9771` → after: `L37981-L38036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R37981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L37981-L38036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L37981-L38036) · [Before (L9733-L9771)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9733-L9771)

```diff
-     function hZ(VV) {
-       let {
-         drop: XV,
-         onClose: PV
-       } = VV;
-       const {
-         t: pV
-       } = (0, gV.F)(), {
-         userContext: fV
-       } = (0, eV.d)(), {
-         state: jV,
-         view: cV
-       } = (0, wP.t)(), [kV, LV] = (0, tV.useState)("closed"), [TV] = (0, tV.useState)((() => ({
-         ...fV.getPlayerCosmetics()
-       }))), [wV] = (0, tV.useState)((() => (0, wP.g)(XV, TV))), [nV, sV] = (0, tV.useState)(!1), [YV, UV] = (0, tV.useState)(!1), [CV] = (0, tV.useState)((() => null === jV ? Promise.resolve(null) : UP(jV))), [lV, EV] = (0, tV.useState)(null), OV = (0, kP.b)(), {
-         gameState: FV
- ... (23 more removed lines; see GitHub link above)
+     function RU(UU, oU) {
+       const yU = {
+           rock: "stone",
+           wood: "wood",
+           granule: "gravel",
+           cuttable: "grass",
+           none1: "glass",
+           none2: "sand",
+           none3: "snow",
+           none4: "cloth"
+         },
+         RU = qU.i[UU].soundType,
+         DU = oU ? "break" : "place";
+       if (void 0 !== (null === RU || void 0 === RU ? void 0 : RU[DU])) return RU[DU];
+       {
+         const RU = qU.i[UU].harvestType;
+ ... (40 more added lines; see GitHub link above)
```

#### 314. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9773-L9787` → after: `L38038-L38047`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38038-L38047)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38038-L38047) · [Before (L9773-L9787)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9773-L9787)

```diff
- 
-       function WV(VV) {
-         null !== lV && function(VV, XV) {
-           sP.l.setItem(VV.askedKey, !0), (0, bP.i)(), (0, wP.r)("daily_drop.remind", XV ? "yes" : "no"), XV && lP(VV.requester)
-         }(lV, VV), PV()
-       }(0, tV.useEffect)((() => {
-         (0, wP.r)("daily_drop.reveal_step", kV)
-       }), [kV]), (0, tV.useEffect)((() => {
-         const VV = oZ[kV];
-         if (void 0 === VV) return;
-         const XV = setTimeout((() => {
-           LV(QZ[kV])
-         }), VV);
-         return () => {
-           clearTimeout(XV)
+       get slots() {
+         return this._slots
+       }
+       compileClip(UU) {
+         try {
+           const oU = UU();
+           return this.provisional.length = 0, oU
+         } catch (oU) {
+           for (const UU of this.provisional) this._slots.delete(UU);
+           throw this.provisional.length = 0, oU
```

#### 315. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9789-L9935` → after: `L38049-L38062`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38049) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38049-L38062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38049-L38062) · [Before (L9789-L9935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9789-L9935)

```diff
-       }), [kV]);
-       const dV = pV(`dailyDrop:kind_${wV.af}`),
-         aV = jV && pV("dailyDrop:collected", {
-           count: jV.collected.length,
-           total: jV.total
-         }),
-         iV = "revealed" === kV || "shrinking" === kV,
-         zV = "equip" !== kV && "remind" !== kV;
-       return (0, bV.jsx)(LI.c, {
-         className: "DailyDropRevealScreen",
-         close: "remind" === kV ? () => {
-           WV(!1)
-         } : PV,
-         togglePointerLock: !1,
-         closeOnPressBackground: !1,
-         children: (0, bV.jsxs)("div", {
- ... (131 more removed lines; see GitHub link above)
+       }
+       reserve(UU) {
+         for (const oU of UU.matchAll(RU)) {
+           const UU = oU[1].toLowerCase();
+           if (!this._slots.has(UU)) {
+             if (this._slots.size >= 256) return !1;
+             this._slots.set(UU, this._slots.size), this.provisional.push(UU)
+           }
+         }
+         return !0
+       }
+       createValues() {
+         return new Float64Array(this._slots.size)
+       }
```

#### 316. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L9994-L10008` → after: `L38067-L38069`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38067) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38067-L38069)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38067-L38069) · [Before (L9994-L10008)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L9994-L10008)

```diff
-         shown: (0, wP.p)(pV.view) || null !== pV.reveal,
-         tile: pV.state && pV.view && (0, bV.jsx)(lZ, {
-           state: pV.state,
-           view: pV.view,
-           claiming: pV.claiming,
-           onOpen: pV.open
-         }),
-         claimFailed: pV.claimFailed && (0, bV.jsx)("div", {
-           className: "StoreNotice StoreNoticeError",
-           children: PV("dailyDrop:claimFailed")
-         }),
-         reveal: pV.reveal && (0, bV.jsx)(hZ, {
-           drop: pV.reveal.drop,
-           onClose: pV.closeReveal
-         })
+         still: kU(UU),
+         timeless: MU(UU),
+         standsAfterSeconds: ZU(UU, oU)
```

#### 317. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10013-L10025` → after: `L38074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38074) · [Before (L10013-L10025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10013-L10025)

```diff
-       let {
-         show: XV
-       } = VV;
-       const PV = qZ(XV, XV);
-       return (0, EX.D)(XV && PV.shown, (0, EX.F)(), (VV => {
-         (0, wP.r)("daily_drop.store_only_open", VV)
-       })), XV && PV.shown ? (0, bV.jsxs)("div", {
-         className: "Store StoreDailyDropOnly",
-         children: [PV.claimFailed, PV.tile && (0, bV.jsx)("div", {
-           className: "StoreDailyDropOnlyTile",
-           children: PV.tile
-         }), PV.reveal]
-       }) : null
+       return 0 === UU.startDelaySeconds && null === UU.animTimeUpdate && null !== hU(UU.blendWeight) && UU.bones.every((UU => TU(UU.rotation) && TU(UU.position) && TU(UU.scale)))
```

#### 318. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10033-L10077` → after: `L38078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38078) · [Before (L10033-L10077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10033-L10077)

```diff
-       let {
-         view: XV,
-         highlight: PV,
-         scrollSignal: pV,
-         onScrolledIntoView: fV
-       } = VV;
-       const {
-         t: IV
-       } = (0, gV.F)(), {
-         purchaseUnderWay: SV,
-         notice: jV,
-         needsLogin: ZV,
-         buyPack: cV
-       } = (0, MZ.g)("banner");
-       (0, JZ.W)(XV.arm, "banner");
-       const kV = (0, tV.useRef)(null);
- ... (29 more removed lines; see GitHub link above)
+       return !nU(UU, (UU => UU.readsClock))
```

#### 319. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10083-L10112` → after: `L38081-L38085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38081) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38081-L38085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38081-L38085) · [Before (L10083-L10112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10083-L10112)

```diff
-     function HZ(VV) {
-       let {
-         wallet: XV,
-         close: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, gV.F)();
-       return (0, bV.jsxs)("div", {
-         className: "NewPlayerDealGiftNotice",
-         children: [(0, bV.jsxs)("div", {
-           className: "NewPlayerDealGiftNoticeRows",
-           children: [(0, bV.jsx)("span", {
-             children: tV("newPlayerDeal:giftable")
-           }), (0, bV.jsx)(yZ.e, {
-             amount: (0, gj.e)(XV)
- ... (14 more removed lines; see GitHub link above)
+     function ZU(UU, oU) {
+       if (UU.loop === qU.l.Loop || null !== UU.animTimeUpdate) return 1 / 0;
+       if (UU.loop === qU.l.Hold && UU.lengthSeconds > 0) return UU.startDelaySeconds + UU.lengthSeconds;
+       const yU = nU(UU, (UU => UU.readsAnimTime));
+       return yU ? 1 / 0 : UU.startDelaySeconds + oU + 2 * qU.o
```

#### 320. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10115-L10123` → after: `L38088-L38090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38088) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38088-L38090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38088-L38090) · [Before (L10115-L10123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10115-L10123)

```diff
-     function mZ(VV) {
-       YX.NotificationProvider.showCustomPopup({
-         body: XV => (0, bV.jsx)(HZ, {
-           wallet: VV,
-           close: XV
-         }),
-         middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
-         disableExitButton: !0
-       })
+     function nU(UU, oU) {
+       const yU = UU => "number" !== typeof UU && oU(UU);
+       return yU(UU.blendWeight) || UU.bones.some((UU => [UU.rotation, UU.position, UU.scale].some((UU => null !== UU && UU.keyframes.some((UU => [0, 1, 2].some((oU => yU(UU.pre[oU]) || yU(UU.post[oU])))))))))
```

#### 321. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10135-L10255` → after: `L38095-L38100`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38095-L38100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38095-L38100) · [Before (L10135-L10255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10135-L10255)

```diff
-       let {
-         show: pV
-       } = VV;
-       const {
-         t: fV
-       } = (0, gV.F)(), {
-         userContext: SV
-       } = (0, eV.d)(), jV = (0, mV.usePurchasesAllowed)(), ZV = SV !== zV.NULL_USER_CONTEXT, cV = nj(SV, pV), [kV, LV] = (0, YV.b)(), {
-         page: TV,
-         urlMode: wV,
-         goTo: nV
-       } = (0, ej.c)(), sV = function(VV) {
-         return "superRank" === VV.kind ? "superRank" : "pack" === VV.kind ? VV.pack : null
-       }(TV), {
-         openEverythingMenuName: UV,
-         gameState: CV
- ... (105 more removed lines; see GitHub link above)
+       if (null === UU) return !0;
+       const yU = null === (oU = UU.keyframes[0]) || void 0 === oU ? void 0 : oU.pre;
+       return UU.keyframes.every((UU => {
+         for (let oU = 0; oU < 3; oU++) {
+           const qU = hU(yU[oU]);
+           if (null === qU || hU(UU.pre[oU]) !== qU || hU(UU.post[oU]) !== qU) return !1
```

#### 322. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10257-L10318` → after: `L38102-L38104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38102) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38102-L38104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38102-L38104) · [Before (L10257-L10318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10257-L10318)

```diff
-       }), [iV]);
-       const VX = SV.superRankInfo,
-         XX = SV.getOwnedCosmeticPacks(),
-         PX = (0, kj.o)(cV.query),
-         pX = (0, kj.h)({
-           mode: PX,
-           playerKnown: ZV,
-           superRankInfo: VX,
-           soldTierId: (0, MV.t)(Date.now()).product.tierId,
-           now: Date.now(),
-           ownedPacks: XX,
-           packs: fj.t,
-           recipient: cV.recipient
-         }),
-         fX = SV.isLoggedIn();
-       (0, tV.useEffect)((() => {
- ... (46 more removed lines; see GitHub link above)
+         return !0
+       }))
+     }
```

#### 323. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10320-L10324` → after: `L38106-L38135`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38106-L38135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38106-L38135) · [Before (L10320-L10324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10320-L10324)

```diff
-       function sX(VV, XV) {
-         (0, WX.reportAnalyticsClick)({
-           id: "store.purchase_done",
-           value: `${XV?"gift":"self"}:${VV}`
-         }), XV && (cV.recordGift(XV.name, VV), YX(XV))
+     function hU(UU) {
+       return "number" === typeof UU ? UU : UU.constant
+     }
+     var PU = yU(40478),
+       pU = yU(40453),
+       mU = yU(40464);
+     const CU = ["1.8.0", "1.10.0"],
+       wU = 524288,
+       KU = 1e6,
+       FU = 128,
+       eU = new Map([
+         ["rotation", qU.h.Rotation],
+         ["position", qU.h.Position],
+         ["scale", qU.h.Scale]
+       ]),
+       lU = new Set(["sound_effects", "particle_effects", "timeline"]),
+ ... (14 more added lines; see GitHub link above)
```

#### 324. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10327-L10341` → after: `L38139-L38146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38139-L38146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38139-L38146) · [Before (L10327-L10341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10327-L10341)

```diff
-       function YX(VV) {
-         ! function(VV) {
-           try {
-             sP.l.setItem(Lj, (0, kj.z)(wj(), VV))
-           } catch {}
-         }({
-           name: VV.name,
-           cosmetics: VV.cosmetics
-         }), nV(Vc), uV((XV => {
-           var PV;
-           return {
-             name: VV.name,
-             seq: (null !== (PV = null === XV || void 0 === XV ? void 0 : XV.seq) && void 0 !== PV ? PV : 0) + 1
-           }
-         }))
+     function aU(UU, oU) {
+       return {
+         clips: [],
+         diagnostics: [{
+           severity: qU.d.Error,
+           source: UU,
+           message: oU
+         }]
```

#### 325. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10343-L10406` → after: `L38148-L38151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38148-L38151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38148-L38151) · [Before (L10343-L10406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10343-L10406)

```diff
-       async function UX(VV) {
-         var XV, PV;
-         if (JV.current) return;
-         aV(null), DV(null);
-         const tV = "gift" === PX ? {
-           name: Pc(cV.recipient),
-           cosmetics: cV.recipientCosmetics
-         } : null;
-         if (tV && !tV.name) return void AV();
-         const pV = "superRank" === VV ? (0, MV.t)(Date.now()).id : (0, Ij.c)(VV);
-         JV.current = !0;
-         const fV = await (0, cj.c)(pV, null !== (XV = null === tV || void 0 === tV ? void 0 : tV.name) && void 0 !== XV ? XV : null, BV.f);
-         if (JV.current = !1, !fV) return;
-         WV(VV);
-         const IV = await gj.i.purchase(pV, null !== (PV = null === tV || void 0 === tV ? void 0 : tV.name) && void 0 !== PV ? PV : null, fV);
-         if (WV(null), IV) return IV === Sj.c.rankTierNotSold && (0, HV.e)(pV), void aV(IV);
- ... (48 more removed lines; see GitHub link above)
+     }
+     class OU {
+       constructor(UU, oU) {
+         this.source = UU, this.variables = oU, this.diagnostics = [], this.suppressedDiagnostics = 0, this.keyframeCount = 0, this.molangChars = 0
```

#### 326. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10408-L10428` → after: `L38153-L38200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38153-L38200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38153-L38200) · [Before (L10408-L10428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10408-L10428)

```diff
-       var lX;
-       return "superRank" === TV.kind && null !== pX.superRank ? (0, bV.jsx)("div", {
-         ref: hV,
-         className: IV()(CX, "StoreDetailView"),
-         children: (0, bV.jsx)(eZ, {
-           state: pX.superRank.state,
-           daysLeft: pX.superRankDaysLeft,
-           wearer: eX,
-           mode: PX,
-           giftName: wX,
-           busy: nX,
-           highlight: "superRank" === vV,
-           purchaseError: dV,
-           onBack: () => {
-             nV(Vc)
-           },
- ... (5 more removed lines; see GitHub link above)
+       compile(UU) {
+         if (!(0, pU.i)(UU)) return aU(this.source, "the file is not a JSON object");
+         const oU = UU.format_version;
+         if ("string" !== typeof oU || !CU.includes(oU)) return aU(this.source, `unsupported format_version ${JSON.stringify(oU)}; expected one of ${CU.join(", ")}`);
+         const yU = UU.animations;
+         if (!(0, pU.i)(yU)) return aU(this.source, 'missing "animations" object');
+         const RU = Object.keys(yU);
+         if (RU.length > 128) return aU(this.source, `${RU.length} animations, over the 128 limit`);
+         const DU = [];
+         for (const kU of RU) try {
+           DU.push(this.variables.compileClip((() => this.compileClip(kU, yU[kU]))))
+         } catch (VU) {
+           if (!(VU instanceof pU.b)) throw VU;
+           this.CT(qU.d.Error, `${kU}: ${VU.message}`)
+         }
+         return this.suppressedDiagnostics > 0 && this.diagnostics.push({
+ ... (32 more added lines; see GitHub link above)
```

#### 327. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10430-L10449` → after: `L38202-L38220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38202-L38220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38202-L38220) · [Before (L10430-L10449)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10430-L10449)

```diff
-         })
-       }) : (0, bV.jsxs)("div", {
-         ref: hV,
-         className: CX,
-         onScroll: VV => {
-           GV.current = VV.currentTarget.scrollTop
-         },
-         children: [(0, bV.jsx)("div", {
-           className: "StoreTopRow",
-           children: (0, bV.jsx)(dj, {
-             selfName: ZV ? SV.getPlayerName() : "",
-             giftRecipient: cV,
-             suggestionsVersion: null !== (XV = null === iV || void 0 === iV ? void 0 : iV.seq) && void 0 !== XV ? XV : 0,
-             pulseSignal: OV,
-             disabled: nX || !ZV
-           })
- ... (4 more removed lines; see GitHub link above)
+         }
+         const CU = oU.animation_length;
+         let wU = mU;
+         if (void 0 !== CU) {
+           if ("number" !== typeof CU || !Number.isFinite(CU) || CU < 0 || CU > pU.e) throw new pU.b(`animation_length must be a number from 0 to ${pU.e}`);
+           wU = CU
+         }
+         const KU = null !== (RU = oU.override_previous_animation) && void 0 !== RU && RU;
+         if ("boolean" !== typeof KU) throw new pU.b("override_previous_animation must be true or false");
+         const eU = {
+             id: UU,
+             lengthSeconds: wU,
+             loop: GU(oU.loop),
+             bones: TU,
+             blendWeight: void 0 === oU.blend_weight ? 1 : this.compileAxis(oU.blend_weight, "blend_weight"),
+             animTimeUpdate: void 0 === oU.anim_time_update ? null : this.compileExpression(oU.anim_time_update, "anim_time_update"),
+ ... (3 more added lines; see GitHub link above)
```

#### 328. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10451-L10484` → after: `L38222-L38224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38222-L38224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38222-L38224) · [Before (L10451-L10484)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10451-L10484)

```diff
-           children: [(0, bV.jsx)(jj.b, {
-             showSignal: iV.seq
-           }), kj.e, " ", fV("store:giftSent", {
-             name: iV.name
-           })]
-         }, iV.seq), !iV && dV && (0, bV.jsx)("div", {
-           className: "StoreNotice StoreNoticeError",
-           children: fV(dV)
-         }), cX && bX.claimFailed, (0, bV.jsx)(wZ, {
-           layout: pX,
-           mountAtOnce: null !== qV.current,
-           bundleGift: "gift" === PX ? {
-             recipientName: wX,
-             lookingUp: "pending" === cV.recipient.status,
-             busy: nX,
-             onNeedRecipient: AV,
- ... (18 more removed lines; see GitHub link above)
+           rU = {
+             ...eU,
+             ...VU(eU, mU)
```

#### 329. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10486-L10495` → after: `L38226-L38276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38226-L38276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38226-L38276) · [Before (L10486-L10495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10486-L10495)

```diff
-           onAct: UX,
-           onNeedRecipient: AV,
-           dailyDropTile: cX && bX.tile,
-           rankWearer: eX,
-           dealBanner: "self" === PX && null !== yV && (0, bV.jsx)(AZ, {
-             view: yV,
-             highlight: vV,
-             scrollSignal: QV,
-             onScrolledIntoView: () => {
-               oV(0)
+           aU = (0, PU.h)(rU);
+         if (aU > PU.e) throw new pU.b(`costs ${aU} to play each frame, over the ${PU.e} limit: animate fewer bones or simplify its Molang`);
+         return rU
+       }
+       compileBone(UU, oU) {
+         if (!(0, pU.i)(oU)) throw new pU.b(`bone "${UU}" is not an object`);
+         const yU = {
+           [qU.h.Rotation]: null,
+           [qU.h.Position]: null,
+           [qU.h.Scale]: null
+         };
+         for (const qU of Object.keys(oU)) {
+           const RU = eU.get(qU);
+           if (void 0 === RU) throw new pU.b(`bone "${UU}": "${qU}" is not supported (only rotation, position and scale)`);
+           yU[RU] = this.compileChannel(oU[qU], RU, `${UU}.${qU}`)
+         }
+ ... (35 more added lines; see GitHub link above)
```

#### 330. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10497-L10778` → after: `L38278-L38336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38278-L38336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38278-L38336) · [Before (L10497-L10778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10497-L10778)

```diff
-           })
-         }), bX.reveal]
-       })
-     }));
-     var pc = PV(3988),
-       fc = PV(10594),
-       Ic = PV(10388),
-       Sc = PV(4351),
-       gc = PV(3981),
-       jc = PV(1646),
-       Zc = PV(4082),
-       cc = PV(4093),
-       bc = PV(4101),
-       kc = PV(4110),
-       Lc = PV(4163),
-       Tc = PV(4148),
- ... (266 more removed lines; see GitHub link above)
+           }
+         }
+         if (0 === RU.length) throw new pU.b(`${yU} has no keyframes`);
+         if (this.keyframeCount += RU.length, this.keyframeCount > 2e4) throw new pU.b("the file has over 20000 keyframes");
+         RU.sort(((UU, oU) => UU.time - oU.time));
+         for (let DU = 1; DU < RU.length; DU++)
+           if (RU[DU].time - RU[DU - 1].time < qU.o) throw new pU.b(`${yU} has two keyframes at ${RU[DU].time}s`);
+         return (0, pU.h)(RU), {
+           keyframes: RU.map((UU => this.compileKeyframe(UU, yU)))
+         }
+       }
+       compileKeyframe(UU, oU) {
+         const yU = this.compileTriple(UU.dataPoints[0], oU),
+           qU = UU.dataPoints.length > 1 ? this.compileTriple(UU.dataPoints[UU.dataPoints.length - 1], oU) : yU;
+         return {
+           time: UU.time,
+ ... (43 more added lines; see GitHub link above)
```

#### 331. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10786-L10805` → after: `L38339-L38341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38339-L38341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38339-L38341) · [Before (L10786-L10805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10786-L10805)

```diff
-     function ac(VV) {
-       let {
-         count: XV,
-         claiming: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, gV.F)();
-       return 0 === XV ? null : (0, bV.jsx)(ZV.k, {
-         className: "SeasonPassClaimAllButton",
-         loading: PV,
-         onClick: () => {
-           Kc.f.claimAll().catch((VV => {
-             console.error("Failed to claim all season pass rewards", VV)
-           }))
-         },
- ... (4 more removed lines; see GitHub link above)
+     function JU(UU, oU) {
+       if (!Number.isFinite(UU) || Math.abs(UU) > KU) throw new pU.b(`${oU}: ${UU} is not a finite number within \xb11000000`);
+       return UU
```

#### 332. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10809-L10919` → after: `L38345-L38348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38345-L38348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38345-L38348) · [Before (L10809-L10919)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10809-L10919)

```diff
-       let {
-         view: XV,
-         claiming: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, gV.F)(), {
-         userContext: pV
-       } = (0, eV.d)(), {
-         config: fV,
-         state: IV,
-         tier: jV,
-         xpIntoTier: ZV,
-         xpForNextTier: cV
-       } = XV, kV = Date.now(), LV = (0, dc.h)(XV, kV), TV = jV >= fV.tierCount, wV = LV && !TV && cV > 0, nV = cV > 0 && !TV ? Math.min(100, ZV / cV * 100) : 100, sV = null !== XV.xpBoost && XV.xpBoost.endsAtMs > kV ? XV.xpBoost : null;
-       return (0, bV.jsxs)("header", {
- ... (95 more removed lines; see GitHub link above)
+       if (void 0 === UU || !1 === UU) return qU.l.Once;
+       if (!0 === UU) return qU.l.Loop;
+       if ("hold_on_last_frame" === UU) return qU.l.Hold;
+       throw new pU.b(`loop ${JSON.stringify(UU)} is not supported (true, false or "hold_on_last_frame")`)
```

#### 333. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10921-L10954` → after: `L38350-L38380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38350-L38380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38350-L38380) · [Before (L10921-L10954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10921-L10954)

```diff
-     var zc = PV(5491),
-       uc = PV(4249),
-       vc = PV(4326),
-       Dc = PV(5337),
-       Bc = PV(4883),
-       Qc = PV(4885),
-       oc = PV(36532),
-       hc = PV(36539),
-       qc = PV(36554);
- 
-     function Gc(VV) {
-       let {
-         reward: XV
-       } = VV;
-       const {
-         t: PV
- ... (18 more removed lines; see GitHub link above)
+     class YU {
+       constructor(UU) {
+         let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => !1;
+         this.byId = new Map, this.fileById = new Map, this.byShortName = new Map, this.variables = new DU, this.diagnostics = [];
+         for (const yU of UU) {
+           const UU = rU(yU.text, yU.name, this.variables);
+           this.diagnostics.push(...UU.diagnostics);
+           for (const RU of UU.clips) {
+             const UU = this.fileById.get(RU.id);
+             if (void 0 !== UU && oU(yU.name) && oU(UU)) continue;
+             if (void 0 !== UU) {
+               this.diagnostics.push({
+                 severity: qU.d.Error,
+                 source: yU.name,
+                 message: `${RU.id} is already defined by another file; the first definition is kept`
+               });
+ ... (15 more added lines; see GitHub link above)
```

#### 334. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10957-L10984` → after: `L38383-L38392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38383-L38392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38383-L38392) · [Before (L10957-L10984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10957-L10984)

```diff
-     function Jc(VV, XV, PV, tV) {
-       const pV = (0, bV.jsxs)(bV.Fragment, {
-         children: [(0, bV.jsx)("div", {
-           className: "PremiumCurrencyPurchaseIcon SeasonPassSkipCardIcon",
-           children: (0, bV.jsx)(zc.d, {
-             reward: XV
-           })
-         }), (0, bV.jsxs)("div", {
-           className: "PremiumCurrencyPurchaseCardText",
-           children: [(0, bV.jsx)("b", {
-             children: VV("seasonPass:skipCardTitle", {
-               tier: PV
-             })
-           }), (0, bV.jsx)("span", {
-             children: VV("seasonPass:skipCardDetail", {
-               reward: (0, Hj.k)(XV, VV)
- ... (12 more removed lines; see GitHub link above)
+     function QU(UU, oU) {
+       for (let yU = 0; yU < UU.length; yU++) {
+         const qU = UU[yU].find(oU);
+         if (null !== qU) return {
+           clip: qU,
+           pool: yU
+         };
+         if (UU[yU].isAmbiguousShortName(oU)) return "ambiguous"
+       }
+       return "noClip"
```

#### 335. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L10988-L11070` → after: `L38396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38396) · [Before (L10988-L11070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L10988-L11070)

```diff
-       let {
-         reward: XV,
-         rewardKey: PV,
-         tileState: pV,
-         claiming: fV,
-         hasHyperRank: IV,
-         skipPrice: jV,
-         confirmedSkipPrice: cV,
-         onClaim: kV,
-         closePreview: LV,
-         reopenPreview: TV
-       } = VV;
-       const {
-         t: wV
-       } = (0, gV.F)(), nV = (0, mV.usePurchasesAllowed)(), [eV, sV] = (0, tV.useState)(!1), [YV, UV] = (0, tV.useState)(null), CV = (0, tV.useRef)(!1), lV = (0, tV.useRef)(!0), {
-         tier: EV
- ... (67 more removed lines; see GitHub link above)
+       return UU.slice(UU.lastIndexOf(".") + 1)
```

#### 336. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11072` → after: `L38398-L38406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38398) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38398-L38406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38398-L38406) · [Before (L11072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11072)

```diff
-     let Mc = null;
+   },
+   40492: (UU, oU, yU) => {
+     yU.d(oU, {
+       c: () => nU,
+       f: () => DU,
+       i: () => VU
+     });
+     var qU = yU(40455);
+     const RU = .001;
```

#### 337. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11075-L11085` → after: `L38409-L38422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38409-L38422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38409-L38422) · [Before (L11075-L11085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11075-L11085)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
-       const tV = YX.NotificationProvider.showCustomPopup({
-         body: (0, bV.jsx)(Hc, {
-           reward: VV,
-           rewardKey: XV,
-           confirmedSkipPrice: PV
-         })
-       });
-       Mc = tV, tV.getResult().finally((() => {
-         Mc === tV && (Mc = null)
-       }))
+       const yU = oU - UU.startDelaySeconds;
+       if (yU < 0) return NaN;
+       const DU = UU.lengthSeconds;
+       if (DU <= 0) return yU;
+       switch (UU.loop) {
+         case qU.l.Once:
+           return yU;
+         case qU.l.Hold:
+           return Math.min(yU, DU);
+         case qU.l.Loop: {
+           const oU = DU + UU.loopDelaySeconds;
+           return Math.min((yU - RU) % oU + RU, DU)
+         }
+       }
```

#### 338. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11088-L11090` → after: `L38425-L38473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38425-L38473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38425-L38473) · [Before (L11088-L11090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11088-L11090)

```diff
-     function yc() {
-       var VV;
-       null === (VV = Mc) || void 0 === VV || VV.tearDownNotification()
+     function VU(UU, oU, yU, RU, DU) {
+       const VU = UU.keyframes;
+       if (1 === VU.length) return void ZU(VU[0], oU, RU, DU);
+       const kU = function(UU, oU) {
+           let yU = 0,
+             qU = UU.length;
+           for (; yU < qU;) {
+             const RU = yU + qU >>> 1;
+             UU[RU].time < oU ? yU = RU + 1 : qU = RU
+           }
+           return yU - 1
+         }(VU, oU),
+         TU = kU + 1 < VU.length ? kU + 1 : -1,
+         hU = kU >= 0 ? VU[kU] : null,
+         PU = TU >= 0 ? VU[TU] : null;
+       let pU = null;
+ ... (33 more added lines; see GitHub link above)
```

#### 339. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11099-L11182` → after: `L38476-L38479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38476-L38479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38476-L38479) · [Before (L11099-L11182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11099-L11182)

```diff
-     function Hc(VV) {
-       var XV;
-       let {
-         reward: PV,
-         rewardKey: tV,
-         confirmedSkipPrice: pV
-       } = VV;
-       const {
-         t: fV
-       } = (0, gV.F)(), {
-         userContext: jV
-       } = (0, eV.d)(), ZV = (0, Kc.h)("listen"), cV = "loaded" === ZV.status ? ZV.view : null, kV = (0, Hj.x)(PV), LV = null === kV && null !== (0, Hj.r)(PV), {
-         tier: TV,
-         track: wV
-       } = tV, nV = null !== cV && TV === cV.config.tierCount, sV = null !== (XV = null === cV || void 0 === cV ? void 0 : cV.tileState(tV)) && void 0 !== XV ? XV : null, YV = (0, Dc.d)((0, Hj.m)(PV));
-       return (0, bV.jsxs)("div", {
- ... (68 more removed lines; see GitHub link above)
+     function ZU(UU, oU, yU, RU) {
+       ! function(UU, oU, yU) {
+         yU[0] = nU(UU[0], oU), yU[1] = nU(UU[1], oU), yU[2] = nU(UU[2], oU)
+       }(UU.time > oU || Math.abs(UU.time - oU) < qU.o ? UU.pre : UU.post, yU, RU)
```

#### 340. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11185-L11201` → after: `L38482-L38527`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38482-L38527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38482-L38527) · [Before (L11185-L11201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11185-L11201)

```diff
-     function mc(VV, XV, PV, tV) {
-       let {
-         tier: pV,
-         track: fV
-       } = PV;
-       const IV = "hyper" === fV && !XV.state.hasHyperRank;
-       switch (tV) {
-         case "claimed":
-           return VV("seasonPass:claimed");
-         case "claimable":
-           return VV("seasonPass:previewClaimable");
-         case "needsHyper":
-           return VV("seasonPass:previewNeedsHyper");
-         default:
-           return (0, dc.h)(XV) ? VV(IV ? "seasonPass:previewLockedHyper" : "seasonPass:previewLocked", {
-             tier: pV
- ... (1 more removed lines; see GitHub link above)
+     function nU(UU, oU) {
+       return "number" === typeof UU ? UU : UU.evaluate(oU)
+     }
+   },
+   40455: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => VU,
+       h: () => RU,
+       l: () => DU,
+       o: () => qU
+     });
+     const qU = 1 / 1200;
+     let RU = function(UU) {
+         return UU[UU.Rotation = 0] = "Rotation", UU[UU.Position = 1] = "Position", UU[UU.Scale = 2] = "Scale", UU
+       }({}),
+       DU = function(UU) {
+ ... (30 more added lines; see GitHub link above)
```

#### 341. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11206-L11234` → after: `L38533-L38538`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38533-L38538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38533-L38538) · [Before (L11206-L11234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11206-L11234)

```diff
-       let {
-         reward: XV
-       } = VV;
-       const {
-         userContext: PV
-       } = (0, eV.d)(), pV = (0, tV.useRef)(null), {
-         previewEmote: fV,
-         playEmote: IV
-       } = (0, Qc.c)(), SV = (0, tV.useMemo)((() => (0, Hj.r)(XV)), [XV]), gV = SV.emote;
-       return (0, bV.jsx)("div", {
-         className: "SeasonPassRewardPreviewCharacter",
-         children: (0, bV.jsx)(tV.Suspense, {
-           fallback: (0, bV.jsx)(FV.d, {}),
-           children: (0, bV.jsx)(pZ.c, {
-             ref: pV,
-             framing: "showcase",
- ... (13 more removed lines; see GitHub link above)
+       let oU = 0,
+         yU = !1;
+       for (const DU of UU.keyframes) oU = Math.max(oU, PU(DU.pre) + (DU.hasPrePost ? PU(DU.post) : 0)), yU ||= DU.catmullRom;
+       const qU = UU.keyframes.length,
+         RU = Math.ceil(Math.log2(qU));
+       return yU && qU > 1 ? VU + RU + (qU >= 3 ? MU : qU) * oU : DU + RU + Math.min(kU, qU) * oU
```

#### 342. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11238-L11268` → after: `L38542`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38542) · [Before (L11238-L11268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11238-L11268)

```diff
-       let {
-         waitingCount: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, gV.F)();
-       return (0, mV.usePurchasesAllowed)(), (0, HV.k)(), (0, vS.m)() ? (0, bV.jsxs)("div", {
-         className: "SeasonPassHyperUpsell",
-         children: [XV > 0 && (0, bV.jsx)("span", {
-           className: "SeasonPassHyperUpsellText",
-           children: 1 === XV ? PV("seasonPass:hyperRewardWaiting") : PV("seasonPass:hyperRewardsWaiting", {
-             count: XV
-           })
-         }), (0, bV.jsxs)("span", {
-           className: "SeasonPassHyperUpsellButtonWrapper",
-           children: [(0, bV.jsxs)(ZV.q, {
- ... (15 more removed lines; see GitHub link above)
+       return pU(UU[0]) + pU(UU[1]) + pU(UU[2])
```

#### 343. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11272-L11322` → after: `L38546`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38546)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38546) · [Before (L11272-L11322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11272-L11322)

```diff
-       let {
-         view: XV
-       } = VV;
-       const {
-         t: PV
-       } = (0, gV.F)(), {
-         config: pV,
-         state: fV
-       } = XV, IV = pV.tierCount, SV = (0, dc.h)(XV) ? (0, vc.l)(pV, fV.xp, IV) : null, [jV, cV] = (0, tV.useState)(null), kV = (0, tV.useRef)(!0);
-       if ((0, tV.useEffect)((() => (kV.current = !0, () => {
-           kV.current = !1
-         })), []), null === SV && null === jV) return null;
-       return (0, bV.jsx)("div", {
-         className: "SeasonPassTrackUnlockAll",
-         children: (0, bV.jsx)(jc.h, {
-           tooltipInner: (0, bV.jsx)("div", {
- ... (35 more removed lines; see GitHub link above)
+       return "number" === typeof UU ? 0 : UU.cost
```

#### 344. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11327-L11352` → after: `L38550-L38557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38550) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38550-L38557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38550-L38557) · [Before (L11327-L11352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11327-L11352)

```diff
-       var XV, PV;
-       let {
-         view: pV,
-         claimingKeys: fV,
-         hyperWaitingCount: SV,
-         onClaim: jV
-       } = VV;
-       const {
-         t: ZV
-       } = (0, gV.F)(), cV = (0, tV.useRef)(null), kV = (0, tV.useRef)(null);
-       (0, XZ.e)(kV);
-       const {
-         config: LV,
-         tier: TV,
-         xpIntoTier: wV,
-         xpForNextTier: nV,
- ... (10 more removed lines; see GitHub link above)
+       let oU = 0;
+       for (const yU of UU.layers) {
+         let UU = null === yU.fallback ? 0 : CU(yU.fallback);
+         for (const oU of yU.states.values()) UU = Math.max(UU, CU(oU));
+         oU += UU
+       }
+       return oU
+     }
```

#### 345. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11354-L11441` → after: `L38559-L38599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38559-L38599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38559-L38599) · [Before (L11354-L11441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11354-L11441)

```diff
-         function XV(XV) {
-           CV.current = !0, Math.abs(XV.deltaY) <= Math.abs(XV.deltaX) || VV.scrollWidth <= VV.clientWidth || (XV.preventDefault(), VV.scrollLeft += XV.deltaY)
-         }
-         return VV.addEventListener("wheel", XV, {
-           passive: !1
-         }), () => {
-           VV.removeEventListener("wheel", XV)
-         }
-       }), []);
-       const EV = nV > 0 ? wV / nV : 1;
-       return (0, bV.jsxs)("div", {
-         className: IV()("SeasonPassTrack", {
-           SeasonPassTrackHyperLocked: !sV.hasHyperRank
-         }),
-         children: [(0, bV.jsxs)("div", {
-           className: "SeasonPassTrackLabels",
- ... (72 more removed lines; see GitHub link above)
+     function CU(UU) {
+       let oU = 0,
+         yU = 0;
+       for (const qU of UU.children) {
+         const UU = TU(qU.clip.clip);
+         UU > oU ? (yU = oU, oU = UU) : UU > yU && (yU = UU)
+       }
+       return oU + yU + ZU * UU.children.length
+     }
+   },
+   40483: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => VU,
+       f: () => DU,
+       j: () => RU,
+       n: () => ZU,
+ ... (25 more added lines; see GitHub link above)
```

#### 346. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11512` → after: `L38603-L38624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38603-L38624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38603-L38624) · [Before (L11512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11512)

```diff
-       return VV ? null : "claimed" === XV ? "bolt" : "padlock"
+       const yU = UU.gate < 0 ? 1 : oU[UU.gate],
+         qU = (oU[UU.from] * UU.scale + UU.offset) * yU;
+       return Math.min(UU.max, Math.max(UU.min, qU))
+     }
+   },
+   40028: (UU, oU, yU) => {
+     yU.d(oU, {
+       e: () => qU,
+       i: () => ZU,
+       j: () => nU,
+       k: () => VU,
+       m: () => DU,
+       n: () => TU
+     });
+     const qU = Math.PI / 180,
+       RU = 180 / Math.PI;
+ ... (6 more added lines; see GitHub link above)
```

#### 347. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11515-L11559` → after: `L38627-L38628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38627-L38628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38627-L38628) · [Before (L11515-L11559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11515-L11559)

```diff
-     function Sb(VV) {
-       let {
-         tier: XV,
-         track: PV,
-         reward: tV,
-         tileState: pV,
-         claiming: fV,
-         ownedSuperGems: IV,
-         hyperMark: SV,
-         final: jV,
-         onClaim: ZV
-       } = VV;
-       const {
-         t: cV
-       } = (0, gV.F)();
-       return tV ? (0, bV.jsx)("div", {
- ... (29 more removed lines; see GitHub link above)
+     function VU(UU, oU, yU, qU, RU) {
+       MU(qU, 0, UU), MU(qU, 3, oU), MU(qU, 6, yU), kU(qU[1], qU[2], qU[4], qU[5], qU[7], qU[8], RU)
```

#### 348. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11562-L11566` → after: `L38631-L38632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38631-L38632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38631-L38632) · [Before (L11562-L11566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11562-L11566)

```diff
-     function gb(VV) {
-       let {
-         show: XV
-       } = VV;
-       return XV ? (0, bV.jsx)(jb, {}) : null
+     function kU(UU, oU, yU, qU, RU, DU, VU) {
+       VU[0] = oU * yU * RU - UU * qU * DU, VU[1] = UU * qU * RU + oU * yU * DU, VU[2] = UU * yU * DU - oU * qU * RU, VU[3] = UU * yU * RU + oU * qU * DU
```

#### 349. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11569-L11597` → after: `L38635-L38639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38635-L38639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38635-L38639) · [Before (L11569-L11597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11569-L11597)

```diff
-     function jb() {
-       const {
-         t: VV
-       } = (0, gV.F)(), XV = (0, Kc.h)();
-       return (0, tV.useEffect)((() => yc), []), (0, bV.jsxs)("div", {
-         className: "SeasonPassScreen",
-         children: ["loading" === XV.status && (0, bV.jsx)(FV.d, {}), "error" === XV.status && (0, bV.jsxs)("div", {
-           className: "SeasonPassScreenNotice",
-           children: [(0, bV.jsx)("p", {
-             className: "SeasonPassScreenMessage",
-             children: VV("seasonPass:errorLoad")
-           }), (0, bV.jsx)(ZV.d, {
-             className: "SeasonPassScreenRetry",
-             onClick: () => {
-               Kc.f.retry()
-             },
- ... (13 more removed lines; see GitHub link above)
+     function MU(UU, oU, yU) {
+       if (UU[oU] !== yU) {
+         const RU = yU * qU * .5;
+         UU[oU] = yU, UU[oU + 1] = Math.cos(RU), UU[oU + 2] = Math.sin(RU)
+       }
```

#### 350. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11600-L11629` → after: `L38642-L38650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38642-L38650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38642-L38650) · [Before (L11600-L11629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11600-L11629)

```diff
-     function Zb(VV) {
-       let {
-         view: XV,
-         claimingKeys: PV
-       } = VV;
-       const tV = XV.config.tiers.filter((VV => "needsHyper" === XV.tileState({
-           tier: VV.tier,
-           track: "hyper"
-         }))).length,
-         pV = PV.size > 0;
-       return (0, bV.jsxs)("div", {
-         className: "SeasonPassScreenLoaded",
-         children: [(0, bV.jsx)(ic, {
-           view: XV,
-           claiming: pV
-         }), (0, bV.jsx)(pb, {
- ... (14 more removed lines; see GitHub link above)
+     function ZU(UU, oU, yU, qU, DU) {
+       const VU = 1 - 2 * (oU * oU + yU * yU),
+         kU = 2 * (UU * oU - qU * yU),
+         MU = 2 * (UU * oU + qU * yU),
+         ZU = 1 - 2 * (UU * UU + yU * yU),
+         nU = 2 * (UU * yU - qU * oU),
+         TU = 2 * (oU * yU + qU * UU),
+         hU = 1 - 2 * (UU * UU + oU * oU);
+       DU[1] = Math.asin(-Math.min(1, Math.max(-1, nU))) * RU, Math.abs(nU) < .9999999 ? (DU[0] = Math.atan2(TU, hU) * RU, DU[2] = Math.atan2(MU, VU) * RU) : (DU[0] = 0, DU[2] = Math.atan2(-kU, ZU) * RU)
```

#### 351. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11632-L11635` → after: `L38653-L38662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38653-L38662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38653-L38662) · [Before (L11632-L11635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11632-L11635)

```diff
-     function cb(VV) {
-       Kc.f.claim(VV).catch((VV => {
-         console.error("Failed to claim season pass reward", VV)
-       }))
+     function nU(UU, oU, yU) {
+       const qU = UU[0],
+         RU = UU[1],
+         DU = UU[2],
+         VU = UU[3],
+         kU = oU[0],
+         MU = oU[1],
+         ZU = oU[2],
+         nU = oU[3];
+       yU[0] = VU * kU + qU * nU + RU * ZU - DU * MU, yU[1] = VU * MU - qU * ZU + RU * nU + DU * kU, yU[2] = VU * ZU + qU * MU - RU * kU + DU * nU, yU[3] = VU * nU - qU * kU - RU * MU - DU * ZU
```

#### 352. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11726-L11947` → after: `L38665-L38667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38665) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38665-L38667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38665-L38667) · [Before (L11726-L11947)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11726-L11947)

```diff
-         function BV() {
-           DV() || uV()
-         }(0, tV.useEffect)((() => (0, mg.A)(DV)), [DV]);
-         const QV = (0, tV.useMemo)((() => "inGame" === XV ? {
-             text: VV("settingsMenu:exitGame"),
-             onClick: () => {
-               (0, fc.d)()
-             }
-           } : (0, iV.isDiscordClient)() ? {
-             text: VV("settingsMenu:exitGame"),
-             onClick: () => {
-               DX.l.discordActivity().then((VV => {
-                 VV.exit("User exited the game")
-               }))
-             }
-           } : null), [XV, VV]),
- ... (206 more removed lines; see GitHub link above)
+     function TU(UU, oU) {
+       return UU <= 0 ? 1 : 1 - Math.exp(-UU * oU)
+     }
```

#### 353. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11949` → after: `L38669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38669) · [Before (L11949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11949)

```diff
-   36508: (VV, XV, PV) => {
+   40440: (UU, oU, yU) => {
```

#### 354. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11952` → after: `L38672-L38678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38672) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38672-L38678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38672-L38678) · [Before (L11952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11952)

```diff
-       h: () => wV
+       f: () => xU,
+       i: () => tU,
+       k: () => vU,
+       n: () => XU,
+       q: () => WU,
+       u: () => jU,
+       y: () => uU
```

#### 355. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11954-L11965` → after: `L38680-L38685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38680) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38680-L38685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38680-L38685) · [Before (L11954-L11965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11954-L11965)

```diff
-     PV(36515);
-     var tV = PV(70),
-       pV = PV(1250),
-       fV = PV.n(pV),
-       IV = PV(1338),
-       SV = PV(1736),
-       gV = PV(3972),
-       jV = PV(1596),
-       ZV = PV(3688),
-       cV = PV(4763),
-       bV = PV(3364),
-       kV = PV(1452);
+     var qU = yU(730),
+       RU = yU(727),
+       DU = yU(39925),
+       VU = yU(40449),
+       kU = yU(40453);
+     class MU extends Error {}
```

#### 356. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11968-L11979` → after: `L38688-L38691`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38688-L38691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38688-L38691) · [Before (L11968-L11979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11968-L11979)

```diff
-       let {
-         endsAt: XV,
-         className: PV
-       } = VV;
-       return (0, kV.jsxs)("span", {
-         className: fV()("NewPlayerDealClock", PV),
-         children: [(0, kV.jsx)(jV.e, {
-           name: "hourglass"
-         }), (0, kV.jsx)(gV.d, {
-           toTime: XV
-         })]
-       })
+       return {
+         constant: UU,
+         input: -1
+       }
```

#### 357. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L11982-L12033` → after: `L38694-L38695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38694-L38695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38694-L38695) · [Before (L11982-L12033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L11982-L12033)

```diff
-     function TV(VV) {
-       let {
-         offered: XV,
-         needsLogin: PV,
-         busy: tV,
-         highlight: pV,
-         onBuy: gV
-       } = VV;
-       const {
-         t: jV
-       } = (0, IV.F)(), {
-         pack: LV
-       } = XV, TV = (0, cV.f)(XV.package);
-       return (0, kV.jsxs)("div", {
-         className: fV()("NewPlayerDealPack", {
-           NewPlayerDealPackHighlight: pV
- ... (36 more removed lines; see GitHub link above)
+     function nU(UU, oU) {
+       return void 0 === UU ? 0 : PU(UU, 0, .001, 1e3, oU)
```

#### 358. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12036-L12070` → after: `L38698-L38701`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38698-L38701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38698-L38701) · [Before (L12036-L12070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12036-L12070)

```diff
-     function wV(VV) {
-       let {
-         view: XV,
-         needsLogin: PV,
-         busy: pV,
-         highlight: SV,
-         onBuy: gV
-       } = VV;
-       const {
-         t: jV
-       } = (0, IV.F)();
-       return (0, kV.jsxs)("div", {
-         className: fV()("NewPlayerDealPacks", XV.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
-         children: [XV.packs.map(((VV, XV) => (0, kV.jsxs)(tV.Fragment, {
-           children: [XV > 0 && (0, kV.jsx)("div", {
-             className: "NewPlayerDealDivider",
- ... (19 more removed lines; see GitHub link above)
+     function TU(UU, oU) {
+       if (void 0 === UU || "add" === UU) return VU.e.Add;
+       if ("override" === UU) return VU.e.Override;
+       throw new MU(`${oU} must be "add" or "override"`)
```

#### 359. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12072-L12113` → after: `L38703-L38709`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38703) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38703-L38709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38703-L38709) · [Before (L12072-L12113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12072-L12113)

```diff
-   },
-   36524: (VV, XV, PV) => {
-     PV.d(XV, {
-       d: () => CV,
-       g: () => EV
-     });
-     PV(36515);
-     var tV = PV(4753),
-       pV = PV(1763),
-       fV = PV(4740),
-       IV = PV(4718),
-       SV = PV(4226),
-       gV = PV(4237),
-       jV = PV(1338),
-       ZV = PV(1634),
-       cV = PV(1270),
- ... (26 more removed lines; see GitHub link above)
+ 
+     function hU(UU, oU) {
+       if (void 0 === UU) return null;
+       if (!Array.isArray(UU) || 0 === UU.length || UU.length > 128) throw new MU(`${oU} must list 1-128 bone names`);
+       for (const yU of UU)
+         if ("string" !== typeof yU || 0 === yU.length || yU.length > 128) throw new MU(`${oU} must list bone names`);
+       return UU
```

#### 360. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12116-L12140` → after: `L38712-L38715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38712) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38712-L38715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38712-L38715) · [Before (L12116-L12140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12116-L12140)

```diff
-     function lV(VV) {
-       let {
-         gems: XV,
-         close: PV
-       } = VV;
-       const {
-         t: tV
-       } = (0, jV.F)();
-       return (0, sV.jsxs)("div", {
-         className: "NewPlayerDealAdded",
-         children: [(0, sV.jsxs)("div", {
-           className: "NewPlayerDealAddedHead",
-           children: [(0, sV.jsx)(kV.e, {
-             name: "circle-check"
-           }), (0, sV.jsx)(LV.e, {
-             amount: XV
- ... (9 more removed lines; see GitHub link above)
+     function PU(UU, oU, yU, qU, RU) {
+       if (void 0 === UU) return oU;
+       if ("number" !== typeof UU || !Number.isFinite(UU) || UU < yU || UU > qU) throw new MU(`${RU} must be a number from ${yU} to ${qU}`);
+       return UU
```

#### 361. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12143-L12191` → after: `L38718-L38755`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38718) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38718-L38755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38718-L38755) · [Before (L12143-L12191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12143-L12191)

```diff
-     function EV(VV) {
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
-       const {
-         userContext: PV
-       } = (0, cV.d)(), pV = (VV, PV) => {
-         XV(), (0, fV.b)(VV, PV, {
-           newPlayerDeal: !0
-         })
-       }, {
-         purchaseUnderWay: SV,
-         notice: jV,
-         buy: ZV
-       } = (0, IV.c)(pV), bV = (0, gV.usePageBillingEligible)(PV), kV = (0, nV.m)(), LV = null === kV ? !bV : kV.guest && !PV.isLoggedIn();
-       return {
-         purchaseUnderWay: SV,
-         notice: jV,
- ... (33 more removed lines; see GitHub link above)
+     function pU(UU, oU) {
+       if (!(0, kU.i)(UU)) throw new MU(`${oU} must be an object`);
+       return UU
+     }
+ 
+     function mU(UU, oU, yU) {
+       for (const qU of Object.keys(UU))
+         if (!oU.includes(qU)) throw new MU(`${yU}: unknown key "${qU}"`)
+     }
+     var CU = yU(40472),
+       wU = yU(40478),
+       KU = yU(40455),
+       FU = yU(40483);
+     const eU = 65536,
+       lU = 1e6,
+       sU = ["clip", "blend", "rate", "stride", "rest"],
+ ... (22 more added lines; see GitHub link above)
```

#### 362. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12239-L12253` → after: `L38764-L38770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38764) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38764-L38770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38764-L38770) · [Before (L12239-L12253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12239-L12253)

```diff
-       let {
-         platform: XV
-       } = VV;
-       const PV = "youtube" === XV;
-       return (0, bV.jsxs)("span", {
-         className: pV()("PlayerProfileSocialLinkIcon", {
-           PlayerProfileSocialLinkIconYoutube: PV
-         }),
-         children: [PV && (0, bV.jsx)(cV.e, {
-           variant: "white"
-         }), !PV && (0, bV.jsx)(SV.e, {
-           name: kV[XV].icon,
-           kit: "brands"
-         })]
-       })
+       if (UU.length > eU) return null;
+       try {
+         const oU = JSON.parse(UU);
+         return (0, kU.i)(oU) && "string" === typeof oU.target ? oU.target : null
+       } catch {
+         return null
+       }
```

#### 363. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12255-L12277` → after: `L38772-L38803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38772-L38803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38772-L38803) · [Before (L12255-L12277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12255-L12277)

```diff
- 
-     function TV(VV) {
-       let {
-         platform: XV,
-         link: PV,
-         editable: tV,
-         userContext: pV,
-         onLinksUpdated: cV
-       } = VV;
-       const {
-         t: TV
-       } = (0, IV.F)(), wV = kV[XV];
-       if (!PV && !tV) return null;
- 
-       function nV() {
-         var VV;
- ... (7 more removed lines; see GitHub link above)
+     class JU {
+       constructor(UU, oU) {
+         this.source = UU, this.options = oU, this.inputIndexByName = new Map;
+         for (const [yU, qU] of FU.f) this.inputIndexByName.set(yU, qU)
+       }
+       compile(UU) {
+         const oU = pU(UU, "the file");
+         if (mU(oU, ["format_version", "target", "inputs", "variables", "layers", "actions"], "the file"), oU.format_version !== VU.c) throw new MU(`format_version must be "${VU.c}"`);
+         const yU = oU.target;
+         if ("string" !== typeof yU || 0 === yU.length || yU.length > 128) throw new MU("target must be the name of a mob or vehicle");
+         const qU = this.compileFilters(GU(oU, "inputs")),
+           {
+             variables: RU,
+             constants: DU
+           } = this.compileVariables(GU(oU, "variables")),
+           kU = oU.layers;
+ ... (16 more added lines; see GitHub link above)
```

#### 364. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12279-L12293` → after: `L38805-L38831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38805) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38805-L38831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38805-L38831) · [Before (L12279-L12293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12279-L12293)

```diff
-           prefixText: fV.t[XV],
-           placeholderText: "playBloxd",
-           initialValue: null !== (VV = null === PV || void 0 === PV ? void 0 : PV.handle) && void 0 !== VV ? VV : "",
-           maxLength: 30,
-           submitText: "general:save",
-           secondaryButtonText: PV ? "general:remove" : void 0
-         }).getResult().then((async VV => {
-           if ("notificationTornDown" !== VV && null !== VV) try {
-             "submit" === VV.type ? await jV.e.setSocialLink(pV, XV, VV.value) : await jV.e.clearSocialLink(pV, XV), cV()
-           } catch (PV) {
-             console.error("Failed to update social link", PV), ZV.NotificationProvider.showAlertPopup({
-               title: PV.errorMessageForUser,
-               confirmText: "general:ok"
-             })
-           }
+           hU = (0, wU.f)(TU);
+         if (hU > wU.d) throw new MU(`its layers cost ${hU} to play each frame, over the ${wU.d} limit: use fewer layers or lighter clips`);
+         return TU
+       }
+       compileFilters(UU) {
+         const oU = pU(UU, "inputs"),
+           yU = Object.keys(oU);
+         if (yU.length > 32) throw new MU("inputs: at most 32 inputs");
+         return yU.map(((UU, yU) => {
+           const qU = `inputs.${UU}`;
+           if (!rU.test(UU) || this.inputIndexByName.has(UU)) throw new MU(`${qU}: input names must be identifiers distinct from the engine inputs`);
+           const RU = pU(oU[UU], qU);
+           mU(RU, ["from", "gate", "scale", "offset", "min", "max", "rise", "fall"], qU);
+           const DU = PU(RU.rise, 0, 0, 1e3, `${qU}.rise`),
+             VU = {
+               name: UU,
+ ... (11 more added lines; see GitHub link above)
```

#### 365. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12296-L12335` → after: `L38834-L38864`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38834-L38864)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38834-L38864) · [Before (L12296-L12335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12296-L12335)

```diff
-       if (PV) {
-         const VV = `@${PV.handle}`;
-         return (0, bV.jsxs)("a", {
-           className: "PlayerProfileSocialLink",
-           style: {
-             background: wV.color
-           },
-           href: PV.profileUrl,
-           target: "_blank",
-           rel: "noopener noreferrer",
-           children: [(0, bV.jsxs)("div", {
-             className: "PlayerProfileSocialLinkMain",
-             children: [(0, bV.jsx)(LV, {
-               platform: XV
-             }), (0, bV.jsx)("span", {
-               className: "PlayerProfileSocialLinkText",
- ... (24 more removed lines; see GitHub link above)
+       compileVariables(UU) {
+         const oU = pU(UU, "variables"),
+           yU = Object.keys(oU);
+         if (yU.length > 64) throw new MU("variables: at most 64");
+         const qU = [],
+           RU = [],
+           DU = new Set;
+         for (const VU of yU) {
+           if (!rU.test(VU)) throw new MU(`variables.${VU}: variable names must be identifiers`);
+           const UU = VU.toLowerCase();
+           if (DU.has(UU)) throw new MU(`variables.${VU}: another variable has this name in a different case`);
+           DU.add(UU);
+           const yU = oU[VU];
+           if ("number" === typeof yU) {
+             RU.push({
+               name: UU,
+ ... (15 more added lines; see GitHub link above)
```

#### 366. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12337-L12361` → after: `L38866-L38993`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38866) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38866-L38993)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38866-L38993) · [Before (L12337-L12361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12337-L12361)

```diff
-       return (0, bV.jsxs)("button", {
-         type: "button",
-         className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
-         style: {
-           background: wV.color
-         },
-         ...(0, gV.W)(),
-         onClick: () => {
-           nV()
-         },
-         children: [(0, bV.jsx)(LV, {
-           platform: XV
-         }), (0, bV.jsxs)("span", {
-           className: "PlayerProfileSocialLinkText",
-           children: [(0, bV.jsx)("span", {
-             className: "PlayerProfileSocialLinkName SmallTextBold",
- ... (9 more removed lines; see GitHub link above)
+       compileLayer(UU, oU) {
+         const yU = pU(UU, oU);
+         mU(yU, ["name", "states", ...sU, "mode", "bones", "weight", "transition"], oU);
+         const qU = yU.name;
+         if ("string" !== typeof qU || !rU.test(qU)) throw new MU(`${oU}.name must be an identifier`);
+         oU = `layer "${qU}"`;
+         const RU = new Map;
+         let DU = null;
+         if (void 0 !== yU.states) {
+           var kU;
+           if (sU.some((UU => void 0 !== yU[UU]))) throw new MU(`${oU}: use either "states" or a single "clip"/"blend", not both`);
+           this.compileStates(pU(yU.states, `${oU}.states`), oU, RU), DU = null !== (kU = RU.get(VU.d)) && void 0 !== kU ? kU : null, RU.delete(VU.d)
+         } else {
+           const UU = Object.fromEntries(sU.map((UU => [UU, yU[UU]])));
+           DU = this.compileState(UU, qU, oU)
+         }
+ ... (112 more added lines; see GitHub link above)
```

#### 367. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12363-L12364` → after: `L38995-L39020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R38995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L38995-L39020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L38995-L39020) · [Before (L12363-L12364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12363-L12364)

```diff
-         })]
-       })
+         }
+         return qU
+       }
+       clip(UU, oU) {
+         if ("string" !== typeof UU || 0 === UU.length) throw new MU(`${oU} must name a clip`);
+         const yU = (0, CU.l)(this.options.pools, UU);
+         if ("ambiguous" === yU) throw new MU(`${oU}: several clips are called "${UU}"; use the full animation name`);
+         if ("noClip" === yU) throw new MU(`${oU}: no clip named "${UU}"`);
+         return yU
+       }
+       engineInput(UU, oU) {
+         const yU = "string" === typeof UU ? FU.f.get(UU) : void 0;
+         if (void 0 === yU) throw new MU(`${oU} must be one of ${[...FU.f.keys()].join(", ")}`);
+         return yU
+       }
+       input(UU, oU) {
+ ... (10 more added lines; see GitHub link above)
```

#### 368. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12368-L12389` → after: `L39042`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39042)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39042) · [Before (L12368-L12389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12368-L12389)

```diff
-       let {
-         socialLinks: XV,
-         editable: PV = !1,
-         userContext: tV,
-         onLinksUpdated: pV
-       } = VV;
-       if (!PV && 0 === XV.length) return null;
-       const IV = new Map(XV.map((VV => [VV.platform, VV]))),
-         SV = PV ? fV.r : XV.map((VV => VV.platform));
-       return (0, bV.jsx)("div", {
-         className: "PlayerProfileSocialLinks",
-         children: (0, bV.jsx)("div", {
-           className: "PlayerProfileSocialLinksList",
-           children: SV.map((VV => (0, bV.jsx)(TV, {
-             platform: VV,
-             link: IV.get(VV),
- ... (6 more removed lines; see GitHub link above)
+       return LU.has(UU)
```

#### 369. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12401-L12414` → after: `L39046`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39046)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39046) · [Before (L12401-L12414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12401-L12414)

```diff
-       let {
-         owned: XV,
-         total: PV
-       } = VV;
-       return PV <= 1 ? null : (0, fV.jsx)("span", {
-         className: "TierPips",
-         children: Array.from({
-           length: PV
-         }, ((VV, PV) => (0, fV.jsx)("span", {
-           className: pV()("TierPip", {
-             Filled: PV < XV
-           })
-         }, PV)))
-       })
+       return jU(UU) ? gU : zU
```

#### 370. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12416-L12422` → after: `L39048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39048) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39048) · [Before (L12416-L12422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12416-L12422)

```diff
-   },
-   36501: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => fV
-     });
-     var tV = PV(70),
-       pV = PV(5249);
+     const dU = new Map([...IU].map((UU => [UU.toLowerCase(), UU])));
```

#### 371. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12424-L12431` → after: `L39050-L39093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39050-L39093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39050-L39093) · [Before (L12424-L12431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12424-L12431)

```diff
-     function fV() {
-       const [VV, XV] = (0, tV.useState)(!1);
-       return (0, tV.useLayoutEffect)((() => {
-         let VV = !0;
-         return (0, pV.d)().then((() => {
-           VV && XV(!0)
-         })), () => {
-           VV = !1
+     function uU(UU, oU) {
+       const yU = "builtIn" === oU,
+         qU = yU ? BU : IU,
+         RU = [],
+         DU = (UU, oU) => {
+           RU.push({
+             severity: KU.d.Error,
+             source: UU,
+             message: oU
+           })
+         },
+         VU = Object.keys(UU);
+       let kU = 0;
+       for (const mU of VU) kU += mU.length + ("string" === typeof UU[mU] ? UU[mU].length : 0);
+       if (!yU && (VU.length > QU || kU > AU)) return DU("animations", `${VU.length} files and ${kU} characters, over the ${QU} file or ${AU} character limit`), {
+         pool: new CU.e([]),
+ ... (28 more added lines; see GitHub link above)
```

#### 372. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12472-L12481` → after: `L39096-L39114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39096) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39096-L39114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39096-L39114) · [Before (L12472-L12481)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12472-L12481)

```diff
-     };
- 
-     function IV(VV, XV) {
-       for (const [PV, tV] of XV) VV.setPlayerCosmetics(PV, tV);
-       if (null === tV.gameBridge.latest("connectedGame").websocketUrl) fV.save(VV, XV);
-       else
-         for (const [PV, pV] of XV) tV.gameBridge.send("updateMyCosmetic", {
-           af: PV,
-           zf: pV
-         })
+       const hU = new Set([...nU.values()].map((UU => {
+           let {
+             name: oU
+           } = UU;
+           return oU
+         }))),
+         PU = new CU.e(MU, (UU => hU.has(UU)));
+       RU.push(...PU.diagnostics);
+       const pU = new Map;
+       for (const [mU, wU] of nU) pU.set(mU, {
+         file: wU.name,
+         pool: new CU.e([wU])
+       });
+       return {
+         pool: PU,
+         bindings: ZU,
+ ... (3 more added lines; see GitHub link above)
```

#### 373. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12503` → after: `L39118-L39125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39118-L39125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39118-L39125) · [Before (L12503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12503)

```diff
-       return !(0, tV.u)(VV, XV) && !(0, tV.G)(VV, XV, PV)
+       const qU = UU.bindings.get(oU);
+       return void 0 === qU ? {
+         binding: null,
+         diagnostics: []
+       } : aU(qU.text, qU.name, {
+         stateNames: SU(oU),
+         pools: [UU.pool, ...yU]
+       })
```

#### 374. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12506-L12510` → after: `L39129-L39172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39129-L39172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39129-L39172) · [Before (L12506-L12510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12506-L12510)

```diff
-     function ZV(VV, XV, PV, tV) {
-       return Object.entries(VV).filter((VV => {
-         let [pV, fV] = VV;
-         return XV[pV] !== fV && !jV(pV, fV, PV) && !tV(pV, fV)
-       }))
+     function WU(UU, oU, yU) {
+       const qU = SU(yU),
+         RU = UU.targetClips.get(yU),
+         DU = UU.bindings.get(yU);
+       if (void 0 !== DU) {
+         const yU = void 0 === RU ? [UU.pool, oU.pool] : [RU.pool, UU.pool, oU.pool];
+         return aU(DU.text, DU.name, {
+           stateNames: qU,
+           pools: yU
+         })
+       }
+       if (void 0 === RU) return {
+         binding: null,
+         diagnostics: []
+       };
+       const VU = oU.bindings.get(yU);
+ ... (28 more added lines; see GitHub link above)
```

#### 375. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12514-L12521` → after: `L39176-L39180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39176-L39180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39176-L39180) · [Before (L12514-L12521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12514-L12521)

```diff
-       return !(0, tV.C)(VV, XV)
-     }
- 
-     function bV(VV) {
-       return Object.entries(VV).filter((VV => {
-         let [XV, PV] = VV;
-         return !(0, tV.u)(XV, PV)
-       }))
+       return {
+         severity: KU.d.Warning,
+         source: UU,
+         message: oU
+       }
```

#### 376. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12523-L12528` → after: `L39182-L39231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39182) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39182-L39231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39182-L39231) · [Before (L12523-L12528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12523-L12528)

```diff
- 
-     function kV(VV, XV) {
-       return cV(VV, XV) && bV(VV).some((VV => {
-         let [PV, pV] = VV;
-         return (0, tV.G)(PV, pV, XV)
-       }))
+   },
+   40489: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => RU,
+       g: () => VU,
+       j: () => DU
+     });
+     var qU = yU(40455);
+     class RU {
+       constructor(UU, oU) {
+         this.binding = UU, this.rig = oU, this.boneIndicesByClip = new Map, this.layerMasks = void 0, this.actionMasks = void 0, this.diagnostics = [], this.missing = new Set, this.animatesRig = !1, this.layerMasks = UU.layers.map((UU => {
+           for (const oU of kU(UU)) this.boneIndices(oU);
+           return this.mask(UU.bones, `layer "${UU.name}"`)
+         }));
+         const yU = new Map;
+         for (const qU of UU.actions.values()) this.boneIndices(qU.clip.clip), yU.set(qU.name, this.mask(qU.bones, `action "${qU.name}"`));
+ ... (34 more added lines; see GitHub link above)
```

#### 377. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12532` → after: `L39235-L39246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39235-L39246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39235-L39246) · [Before (L12532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12532)

```diff
-       return pV.q.find((XV => (0, pV.h)(XV) === VV))
+       const oU = new Set,
+         yU = (UU, yU) => {
+           const qU = null === yU ? null : new Set(yU.map((UU => UU.toLowerCase())));
+           for (const RU of UU.bones) {
+             const UU = RU.name.toLowerCase();
+             (null === qU || qU.has(UU)) && oU.add(UU)
+           }
+         };
+       for (const qU of UU.layers)
+         for (const UU of kU(qU)) yU(UU, qU.bones);
+       for (const qU of UU.actions.values()) yU(qU.clip.clip, qU.bones);
+       return oU
```

#### 378. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12535-L12536` → after: `L39249-L39251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39249-L39251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39249-L39251) · [Before (L12535-L12536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12535-L12536)

```diff
-     function TV(VV, XV) {
-       return pV.t.includes(VV) && null === (0, tV.m)(VV, XV)
+     function* VU(UU) {
+       for (const oU of UU.layers) yield* MU(oU);
+       for (const oU of UU.actions.values()) yield oU.clip
```

#### 379. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12539-L12543` → after: `L39254-L39255`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39254) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39254-L39255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39254-L39255) · [Before (L12539-L12543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12539-L12543)

```diff
-     function wV(VV, XV, PV) {
-       var pV;
-       if (!jV(VV, XV, PV)) return null;
-       const IV = (0, fV.o)(VV, XV).cosmeticPack;
-       return TV(IV, PV) ? IV : null !== (pV = (0, tV.e)(VV, XV).find((VV => TV(VV, PV)))) && void 0 !== pV ? pV : null
+     function* kU(UU) {
+       for (const oU of MU(UU)) yield oU.clip
```

#### 380. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12546-L12574` → after: `L39258-L39262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39258) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39258-L39262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39258-L39262) · [Before (L12546-L12574)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12546-L12574)

```diff
-     function nV(VV, XV, PV) {
-       const fV = function(VV, XV) {
-           for (const [pV, fV] of Object.entries(IV.c)) {
-             var PV;
-             if (!(0, SV.c)(fV.cosmetics, VV) || !cV(fV.cosmetics, XV)) continue;
-             const IV = null !== (PV = LV(pV)) && void 0 !== PV ? PV : fV.cosmeticPack;
-             if (Object.entries(fV.cosmetics).every((VV => {
-                 let [PV, pV] = VV;
-                 return !jV(PV, pV, XV) || (0, tV.c)(IV, PV, pV)
-               })) && TV(IV, XV)) return IV
-           }
-           return null
-         }(XV, PV),
-         ZV = null === fV ? [] : [{
-           kind: "characters",
-           pack: fV
- ... (13 more removed lines; see GitHub link above)
+     function* MU(UU) {
+       for (const yU of [...UU.states.values(), UU.fallback])
+         for (const UU of null !== (oU = null === yU || void 0 === yU ? void 0 : yU.children) && void 0 !== oU ? oU : []) {
+           var oU;
+           yield UU.clip
```

#### 381. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12580` → after: `L39266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39266) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39266) · [Before (L12580)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12580)

```diff
-   36385: (VV, XV, PV) => {
+   40453: (UU, oU, yU) => {
```

#### 382. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12582-L12583` → after: `L39268-L39274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39268) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39268-L39274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39268-L39274) · [Before (L12582-L12583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12582-L12583)

```diff
-       c: () => TV,
-       e: () => LV
+       b: () => PU,
+       e: () => pU,
+       h: () => lU,
+       i: () => rU,
+       j: () => KU,
+       l: () => CU,
+       p: () => wU
```

#### 383. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12585-L12593` → after: `L39276-L39280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39276-L39280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39276-L39280) · [Before (L12585-L12593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12585-L12593)

```diff
-     PV(36391);
-     var tV = PV(1250),
-       pV = PV.n(tV),
-       fV = PV(70),
-       IV = PV(36379);
- 
-     function SV(VV, XV) {
-       return Math.max(1, Math.round(VV * XV))
-     }
+     var qU = yU(40455),
+       RU = yU(40464);
+     const DU = /^-?\d+(\.\d+f?)?$/,
+       VU = "{([",
+       kU = "})]";
```

#### 384. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12595-L12670` → after: `L39282-L39308`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39282-L39308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39282-L39308) · [Before (L12595-L12670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12595-L12670)

```diff
-     function gV(VV, XV) {
-       const PV = XV * (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1),
-         tV = function(VV, XV) {
-           if (VV.lines) return SV(VV.lineThickness, XV) % 2;
-           if (VV.dot) return SV(VV.dotSize, XV) % 2;
-           return jV(VV, XV) % 2
-         }(VV, XV),
-         pV = ZV(VV.lineThickness * PV, tV),
-         fV = SV(VV.lineLength, PV),
-         IV = Math.round(VV.gap * PV),
-         gV = VV.outline > 0 ? SV(VV.outline, PV) : 0,
-         bV = [];
-       if (VV.lines && (bV.push({
-           x: pV + IV,
-           y: 0,
-           w: fV,
- ... (60 more removed lines; see GitHub link above)
+     function MU(UU) {
+       return "" === UU || "0" === UU || UU.length > RU.c ? UU : DU.test(UU) ? (-parseFloat(UU)).toString() : function(UU, oU) {
+         if (UU.includes("return ")) return function(UU, oU) {
+           let yU = "",
+             qU = 0,
+             RU = 0;
+           for (;;) {
+             const DU = UU.indexOf("return ", RU);
+             if (-1 === DU) break;
+             const VU = DU + 7,
+               kU = nU(UU, VU);
+             if (-1 !== kU) {
+               if (yU += UU.substring(qU, VU) + oU(UU.substring(VU, kU)), qU = kU, kU === UU.length) break;
+               RU = kU + 1
+             } else RU = TU(UU, VU) + 1
+           }
+ ... (11 more added lines; see GitHub link above)
```

#### 385. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12673-L12674` → after: `L39311-L39334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39311-L39334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39311-L39334) · [Before (L12673-L12674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12673-L12674)

```diff
-     function jV(VV, XV) {
-       return Math.round(VV.circleRadius * XV * 2 + SV(VV.circleThickness, XV))
+     function ZU(UU) {
+       let oU, yU = !0,
+         qU = 0,
+         RU = "";
+       for (const DU of UU) {
+         if (0 === qU) {
+           let UU, qU = !0;
+           if ("-" === DU && "*" !== oU && "/" !== oU) {
+             yU || oU || (RU += "+"), yU = !1;
+             continue
+           }
+           if (" " === DU || "\n" === DU) qU = !1;
+           else {
+             if ("+" === DU && "*" !== oU && "/" !== oU) {
+               RU += "-", yU = !1;
+               continue
+ ... (8 more added lines; see GitHub link above)
```

#### 386. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12678-L12688` → after: `L39338-L39341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39338-L39341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39338-L39341) · [Before (L12678-L12688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12678-L12688)

```diff
-       return Math.max(2 - XV, 2 * Math.round((VV - XV) / 2) + XV)
-     }
- 
-     function cV(VV, XV, PV) {
-       const tV = 2 * PV >= XV - 1;
-       return {
-         x: VV,
-         y: VV,
-         size: XV,
-         border: Math.min(PV, Math.floor(XV / 2)),
-         filled: tV
+       if (oU >= UU.length || hU(UU[oU])) return -1;
+       for (let yU = oU + 1; yU < UU.length; yU++) {
+         if (";" === UU[yU]) return yU;
+         if (hU(UU[yU])) return -1
```

#### 387. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12695` → after: `L39347-L39349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39347-L39349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39347-L39349) · [Before (L12695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12695)

```diff
-       return VV && XV ? `scale(${kV})` : "scale(1)"
+       for (let yU = oU; yU < UU.length; yU++)
+         if (hU(UU[yU])) return yU;
+       return UU.length
```

#### 388. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12699-L12703` → after: `L39353`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39353) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39353)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39353) · [Before (L12699-L12703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12699-L12703)

```diff
-       return "classic" === VV.settings.style ? (0, bV.jsx)(eV, {
-         ...VV
-       }) : (0, bV.jsx)(OV, {
-         ...VV
-       })
+       return "\n" === UU || "\r" === UU || "\u2028" === UU || "\u2029" === UU
```

#### 389. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12705` → after: `L39355-L39357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39355) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39355-L39357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39355-L39357) · [Before (L12705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12705)

```diff
-     const wV = .125;
+     class PU extends Error {}
+     const pU = 3600,
+       mU = /^(\d+(\.\d*)?|\.\d+)$/;
```

#### 390. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12708-L12717` → after: `L39360-L39361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39360-L39361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39360-L39361) · [Before (L12708-L12717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12708-L12717)

```diff
-       const PV = {};
-       if (VV.color !== IV.f.color && (PV.color = (0, IV.l)(VV.color)), VV.opacity !== IV.f.opacity && (PV.opacity = VV.opacity / 100), VV.outline !== IV.f.outline || VV.outlineColor !== IV.f.outlineColor) {
-         const XV = VV.outline,
-           tV = (0, IV.l)(VV.outlineColor);
-         PV.textShadow = XV > 0 ? `-${XV}px 0 ${tV}, 0 ${XV}px ${tV}, ${XV}px 0 ${tV}, 0 -${XV}px ${tV}` : "none"
-       }
-       if (VV.size !== IV.f.size) {
-         const tV = VV.size / 100;
-         PV.fontSize = XV ? `calc(max(1.3rem, 18px) * ${tV})` : `calc(1.3rem * ${tV})`, PV.marginTop = `-${wV}em`, PV.transformOrigin = `50% calc(50% + ${wV}em)`
-       }
+       const yU = mU.test(UU) ? Number(UU) : NaN;
+       if (!(yU >= 0 && yU <= pU)) throw new PU(`${oU}: keyframe time "${UU}" must be a number of seconds from 0 to ${pU}`);
```

#### 391. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12746` → after: `L39366-L39369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39366-L39369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39366-L39369) · [Before (L12746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12746)

```diff
-       return VV / XV + "px"
+       const yU = UU.lerp_mode;
+       if (void 0 === yU || "linear" === yU) return !1;
+       if ("catmullrom" === yU) return !0;
+       throw new PU(`${oU}: lerp_mode ${JSON.stringify(yU)} is not supported (linear or catmullrom)`)
```

#### 392. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12749-L12754` → after: `L39372-L39380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39372-L39380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39372-L39380) · [Before (L12749-L12754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12749-L12754)

```diff
-     function YV(VV, XV, PV, tV) {
-       return {
-         ...lV(VV, XV, PV),
-         width: sV(VV.w, PV),
-         height: sV(VV.h, PV),
-         background: tV
+     function KU(UU, oU, yU) {
+       if (rU(UU)) {
+         const qU = UU.pre,
+           RU = UU.post,
+           DU = [];
+         qU && DU.push(FU(qU, oU, yU));
+         const VU = Array.isArray(qU) && Array.isArray(RU) && qU.length === RU.length && qU.every(((UU, oU) => UU === RU[oU]));
+         if (RU && !VU && DU.push(FU(RU, oU, yU)), 0 === DU.length) throw new PU(`${yU}: a keyframe needs "post" and optionally "pre"`);
+         return DU
```

#### 393. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12759-L12767` → after: `L39386-L39406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39386-L39406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39386-L39406) · [Before (L12759-L12767)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12759-L12767)

```diff
-       return {
-         left: sV(VV.x, XV),
-         top: sV(VV.y, XV),
-         width: sV(VV.size, XV),
-         height: sV(VV.size, XV),
-         borderWidth: sV(VV.border, XV),
-         borderColor: PV,
-         background: VV.filled ? PV : void 0
-       }
+       if ("number" === typeof UU || "string" === typeof UU) return [UU, UU, UU];
+       if (Array.isArray(UU)) return function(UU, oU) {
+         switch (oU) {
+           case qU.h.Position:
+             return [eU(UU[0]), UU[1], UU[2]];
+           case qU.h.Rotation:
+             return [eU(UU[0]), eU(UU[1]), UU[2]];
+           case qU.h.Scale:
+             return UU
+         }
+       }(function(UU, oU) {
+         for (const yU of UU)
+           if ("number" !== typeof yU && "string" !== typeof yU) throw new PU(`${oU}: vector elements must be numbers or Molang strings`);
+         if (1 === UU.length) {
+           const oU = UU[0];
+           return [oU, oU, oU]
+ ... (5 more added lines; see GitHub link above)
```

#### 394. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12776-L12780` → after: `L39409-L39418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39409) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39409-L39418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39409-L39418) · [Before (L12776-L12780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12776-L12780)

```diff
-     function lV(VV, XV, PV) {
-       const [tV, pV] = VV.arm ? CV[VV.arm] : [0, 0], fV = Math.round(XV * PV);
-       return {
-         left: sV(VV.x + tV * fV, PV),
-         top: sV(VV.y + pV * fV, PV)
+     function eU(UU) {
+       return "number" === typeof UU ? 0 === UU ? 0 : -UU : MU(UU)
+     }
+ 
+     function lU(UU) {
+       let oU = !1;
+       for (let RU = 0; RU < UU.length; RU++) {
+         const DU = UU[RU],
+           VU = UU[RU + 1];
+         void 0 !== VU && 2 === VU.dataPoints.length && (yU = DU.dataPoints[DU.dataPoints.length - 1], qU = VU.dataPoints[0], String(yU[0]) === String(qU[0]) && String(yU[1]) === String(qU[1]) && String(yU[2]) === String(qU[2])) ? (VU.dataPoints.splice(0, 1), sU(DU), oU = !0) : vo … [truncated]
```

#### 395. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12785-L12789` → after: `L39424`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39424) · [Before (L12785-L12789)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12785-L12789)

```diff
-       return VV.arm ? {
-         "data-arm": VV.arm,
-         "data-x": VV.x,
-         "data-y": VV.y
-       } : {}
+       UU.step = !0, UU.catmullRom = !1
```

#### 396. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12793-L12846` → after: `L39428-L39666`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39428) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39428-L39666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39428-L39666) · [Before (L12793-L12846)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12793-L12846)

```diff
-       let {
-         settings: XV,
-         inPreview: PV,
-         inEditor: tV,
-         pressed: SV = !1,
-         spread: jV,
-         spreadRef: ZV
-       } = VV;
-       const cV = (0, fV.useRef)(null),
-         {
-           box: LV,
-           dpr: TV
-         } = function(VV) {
-           const [XV, PV] = (0, fV.useState)({
-             box: {
-               left: 0,
- ... (38 more removed lines; see GitHub link above)
+       return "object" === typeof UU && null !== UU && !Array.isArray(UU)
+     }
+   },
+   40432: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => My
+     });
+     const qU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"67","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"aiming","sca … [truncated]
+       RU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Amphibious Buggy","inputs":{"turn":{"from":"turnRate","scale":1.625,"min":-4.5,"max":4.5,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"blur":{"from":"groundSpe … [truncated]
+       DU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armored Car","inputs":{"turn":{"from":"turnRate","scale":1.688,"min":-3.4,"max":3.4,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6},"fwd_lag":{"from":"forwardSpee … [truncated]
+       VU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Armour Collector","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":7.794,"offset":12.665,"min":43.86,"max":68.17,"rise":12,"fall":12},"armsFree":{"from … [truncated]
+       kU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bear","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12}},"variables":{"swing":"swing","fac … [truncated]
+       MU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Black Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+       ZU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Blue Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fwd … [truncated]
+       nU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Bobino Musculino","inputs":{"speed":{"from":"groundSpeed","rise":12,"fall":12},"swing":{"from":"groundSpeed","scale":9.17,"offset":14.9,"min":51.6,"max":80.2,"rise":12,"fall":12},"armsFree":{"from":"ai … [truncated]
+       TU = JSON.parse('{"format_version":"bloxd.animation.binding.1","target":"Brown Kart","inputs":{"turn":{"from":"turnRate","scale":1.406,"min":-5.3,"max":5.3,"rise":10,"fall":8},"fwd":{"from":"forwardSpeed","min":-40,"max":40,"rise":6,"fall":6}},"variables":{"turn":"turn","fw … [truncated]
+ ... (223 more added lines; see GitHub link above)
```

#### 397. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12848-L12865` → after: `L39668`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39668) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39668)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39668) · [Before (L12848-L12865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12848-L12865)

```diff
-         }(LV, nV.cell, TV),
-         sV = (0, IV.l)(XV.color),
-         CV = (0, IV.l)(XV.outlineColor),
-         OV = (0, fV.useRef)(0);
-       (0, fV.useLayoutEffect)((() => {
-         if (ZV) return ZV.current = VV => {
-           var XV;
-           OV.current = VV, null === (XV = cV.current) || void 0 === XV || XV.querySelectorAll("[data-arm]").forEach((XV => {
-             Object.assign(XV.style, lV(function(VV) {
-               return {
-                 x: Number(VV.dataset.x),
-                 y: Number(VV.dataset.y),
-                 arm: VV.dataset.arm
-               }
-             }(XV), VV, wV.current))
-           }))
- ... (2 more removed lines; see GitHub link above)
+           return UU => UU.queries[yU] * DU
```

#### 398. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12867-L12902` → after: `L39670-L39941`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39670-L39941)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39670-L39941) · [Before (L12867-L12902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12867-L12902)

```diff
-       }), [ZV]);
-       const FV = null !== jV && void 0 !== jV ? jV : OV.current;
-       return (0, bV.jsx)("div", {
-         ref: cV,
-         className: pV()("CrosshairShapes", {
-           CrosshairInPreview: PV,
-           CrosshairInEditor: tV || PV,
-           CrosshairSpreads: void 0 !== ZV
-         }),
-         children: (0, bV.jsx)("div", {
-           className: "CrosshairShapesOrigin",
-           style: {
-             left: eV.x,
-             top: eV.y,
-             opacity: XV.opacity / 100
-           },
- ... (20 more removed lines; see GitHub link above)
+         if (void 0 !== oU.variable) {
+           const yU = oU.variable;
+           switch (UU) {
+             case "+":
+               return UU => UU.variables[yU] + DU;
+             case "-":
+               return UU => UU.variables[yU] - DU
+           }
+           return UU => UU.variables[yU] * DU
+         }
+         switch (UU) {
+           case "+":
+             return UU => qU(UU) + DU;
+           case "-":
+             return UU => qU(UU) - DU
+         }
+ ... (256 more added lines; see GitHub link above)
```

#### 399. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12904-L12918` → after: `L39943-L40009`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R39943) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L39943-L40009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L39943-L40009) · [Before (L12904-L12918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12904-L12918)

```diff
-   },
-   36399: (VV, XV, PV) => {
-     PV.d(XV, {
-       b: () => ZV,
-       e: () => wV,
-       i: () => TV
-     });
-     var tV = PV(36379);
-     const pV = "XH1-",
-       fV = ["lines", "dot", "circle", "tStyle", "growOnClick", "forGuns"],
-       IV = ["opacity", "outline", "size", "lineLength", "lineThickness", "gap", "dotSize", "circleRadius", "circleThickness"],
-       SV = ["color", "outlineColor"],
-       gV = 1 + 3 * SV.length + IV.length + 1,
-       jV = Math.ceil(8 * gV / Math.log2(62)),
-       ZV = pV.length + jV;
+     const bU = (UU, oU, yU) => (UU.lastIndex = yU, UU.exec(oU)),
+       xU = UU => {
+         const oU = [];
+         let yU = 0;
+         for (; yU < UU.length;) {
+           const qU = UU[yU];
+           if (QU.test(qU)) {
+             yU++;
+             continue
+           }
+           const RU = bU(JU, UU, yU);
+           if (null !== RU) {
+             const qU = yU + RU[0].length;
+             if (qU < UU.length && YU.test(UU[qU])) throw new HU(`malformed number '${UU.slice(yU,qU+1)}'`, yU);
+             oU.push({
+               kind: AU.Number,
+ ... (51 more added lines; see GitHub link above)
```

#### 400. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12921-L12933` → after: `L40012-L40017`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40012) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40012-L40017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40012-L40017) · [Before (L12921-L12933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12921-L12933)

```diff
-       let XV = 90;
-       for (const PV of VV) XV = 31 * XV + PV & 255;
-       return XV
-     }
-     const bV = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz",
-       kV = BigInt(bV.length);
- 
-     function LV(VV, XV) {
-       let PV = 0n;
-       for (const pV of VV) {
-         const VV = bV.indexOf(pV);
-         if (VV < 0) return null;
-         PV = PV * kV + BigInt(VV)
+       return {
+         constant: UU,
+         readsClock: !1,
+         readsAnimTime: !1,
+         cost: 0,
+         evaluate: () => UU
```

#### 401. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12940-L12949` → after: `L40020-L40022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40020) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40020-L40022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40020-L40022) · [Before (L12940-L12949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12940-L12949)

```diff
- 
-     function TV(VV) {
-       let XV = "shapes" === VV.style ? 1 : 0;
-       fV.forEach(((PV, tV) => {
-         VV[PV] && (XV |= 1 << tV + 1)
-       }));
-       const PV = [XV];
-       for (const pV of SV) {
-         const XV = (0, tV.j)(pV, VV[pV]);
-         PV.push(XV >> 16 & 255, XV >> 8 & 255, 255 & XV)
+     class IU {
+       constructor(UU, oU) {
+         this.tokens = UU, this.variableSlots = oU, this.index = 0, this.depth = 0, this.nodeCount = 0, this.readsClock = !1, this.readsAnimTime = !1
```

#### 402. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12951` → after: `L40024-L40125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40024-L40125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40024-L40125) · [Before (L12951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12951)

```diff
-       for (const pV of IV) {
+       get nodes() {
+         return this.nodeCount
+       }
+       parseProgram() {
+         const UU = this.parseExpression();
+         if (this.accept(";") && this.peek().kind !== AU.End) throw new HU("multiple statements are not supported", this.peek().offset);
+         return this.expectEnd(), UU
+       }
+       parseExpression() {
+         this.enterNesting();
+         const UU = this.parseBinary(1);
+         if (!this.accept("?")) return this.depth--, UU;
+         const oU = this.parseBinary(1);
+         if ("?" === this.peek().text) throw new HU("put a ?: inside the true branch of another ?: in parentheses", this.peek().offset);
+         const yU = this.accept(":") ? this.parseExpression() : this.constantNode(0);
+         if (this.depth--, null !== UU.constant) return KU(UU.constant) ? oU : yU;
+ ... (86 more added lines; see GitHub link above)
```

#### 403. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12953-L12956` → after: `L40127-L40172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40127) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40127-L40172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40127-L40172) · [Before (L12953-L12956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12953-L12956)

```diff
-           min: XV,
-           step: fV
-         } = tV.d[pV];
-         PV.push(Math.round(((0, tV.j)(pV, VV[pV]) - XV) / fV))
+           apply: RU
+         } = yU, [DU, VU, kU] = qU.map((UU => UU.evaluate));
+         if (qU.some((UU => null === UU.constant)))
+           for (let ZU = 1; ZU < (null !== (MU = yU.cost) && void 0 !== MU ? MU : 1); ZU++) {
+             var MU;
+             this.countNode()
+           }
+         return 1 === qU.length ? this.compositeNode(qU, (UU => RU(DU(UU), 0, 0))) : 2 === qU.length ? this.compositeNode(qU, (UU => RU(DU(UU), VU(UU), 0))) : this.compositeNode(qU, (UU => RU(DU(UU), VU(UU), kU(UU))))
+       }
+       constantNode(UU) {
+         return this.countNode(), LU(UU)
+       }
+       dynamicNode(UU) {
+         return this.countNode(), {
+           constant: null,
+           evaluate: UU
+ ... (30 more added lines; see GitHub link above)
```

#### 404. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12966-L12970` → after: `L40175-L40181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40175-L40181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40175-L40181) · [Before (L12966-L12970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12966-L12970)

```diff
- 
-     function wV(VV) {
-       for (const XV of VV.matchAll(new RegExp(`XH1-([0-9A-Za-z]{${jV}})`, "gi"))) {
-         const VV = nV(LV(XV[1], gV));
-         if (VV) return VV
+     const BU = UU => Number.isFinite(UU) ? UU : 0;
+     class jU {
+       constructor(UU, oU, yU, qU) {
+         this.root = UU, this.readsClock = oU, this.readsAnimTime = yU, this.cost = qU, this.constant = null
+       }
+       evaluate(UU) {
+         return BU(this.root(UU))
```

#### 405. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12975-L12980` → after: `L40185-L40190`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40185) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40185-L40190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40185-L40190) · [Before (L12975-L12980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12975-L12980)

```diff
-     function nV(VV) {
-       if (!VV || VV.length !== gV || cV(VV.slice(0, -1)) !== VV[VV.length - 1]) return null;
-       const XV = VV[0],
-         PV = {
-           ...tV.f,
-           style: 1 & XV ? "shapes" : "classic"
+     function SU(UU, oU) {
+       try {
+         if (UU.length > vU) throw new HU(`expression is longer than ${vU} characters`, vU);
+         if ("" === UU.trim()) return {
+           ok: !0,
+           value: LU(0)
```

#### 406. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12982-L12992` → after: `L40192-L40203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40192) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40192-L40203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40192-L40203) · [Before (L12982-L12992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12982-L12992)

```diff
-       fV.forEach(((VV, tV) => {
-         PV[VV] = 0 !== (XV & 1 << tV + 1)
-       }));
-       let pV = 1;
-       for (const tV of SV) PV[tV] = VV[pV] << 16 | VV[pV + 1] << 8 | VV[pV + 2], pV += 3;
-       for (const fV of IV) {
-         const {
-           min: XV,
-           step: IV
-         } = tV.d[fV];
-         PV[fV] = (0, tV.j)(fV, XV + VV[pV] * IV), pV++
+         const yU = new IU(xU(UU), oU.variableSlots),
+           qU = yU.parseProgram();
+         return {
+           ok: !0,
+           value: null === qU.constant ? new jU(qU.evaluate, yU.readsClock, yU.readsAnimTime, yU.nodes) : LU(BU(qU.constant))
+         }
+       } catch (yU) {
+         if (yU instanceof HU) return {
+           ok: !1,
+           error: `${yU.message} at offset ${yU.offset}`
+         };
+         throw yU
```

#### 407. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12997` → after: `L40207`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40207) · [Before (L12997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12997)

```diff
-   36379: (VV, XV, PV) => {
+   41351: (UU, oU, yU) => {
```

#### 408. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L12999-L13006` → after: `L40209-L40210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40209-L40210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40209-L40210) · [Before (L12999-L13006)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L12999-L13006)

```diff
-       d: () => tV,
-       f: () => pV,
-       j: () => fV,
-       l: () => jV,
-       p: () => gV,
-       s: () => ZV,
-       v: () => SV,
-       z: () => IV
+       c: () => xU,
+       e: () => NU
```

#### 409. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13009-L13084` → after: `L40226-L40235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40226-L40235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40226-L40235) · [Before (L13009-L13084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13009-L13084)

```diff
-         opacity: {
-           min: 5,
-           max: 100,
-           step: 1
-         },
-         outline: {
-           min: 0,
-           max: 4,
-           step: .1
-         },
-         size: {
-           min: 25,
-           max: 400,
-           step: 5
-         },
-         lineLength: {
- ... (60 more removed lines; see GitHub link above)
+       1: [0, -1],
+       2: [-1, 0],
+       3: [0, 1],
+       4: [1, 0]
+     };
+ 
+     function nU(UU) {
+       let [oU, yU] = UU;
+       return [-yU, oU]
+     }
```

#### 410. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13087-L13096` → after: `L40238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40238) · [Before (L13087-L13096)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13087-L13096)

```diff
-       var PV;
-       const {
-         min: fV,
-         max: IV,
-         step: SV
-       } = tV[VV];
-       if (!Number.isFinite(XV)) return pV[VV];
-       const gV = (null !== (PV = String(SV).split(".")[1]) && void 0 !== PV ? PV : "").length,
-         jV = Number((Math.round(XV / SV) * SV).toFixed(gV));
-       return Math.min(IV, Math.max(fV, jV))
+       return UU[0] === oU[0] && UU[1] === oU[1]
```

#### 411. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13099-L13103` → after: `L40241-L40291`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40241-L40291)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40241-L40291) · [Before (L13099-L13103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13099-L13103)

```diff
-     function IV(VV, XV, PV) {
-       const tV = "number" === typeof PV ? fV(XV, PV) : PV;
-       return {
-         ...VV,
-         [XV]: tV
+     function hU(UU, oU) {
+       return UU[0] * oU[0] + UU[1] * oU[1] === 0
+     }
+     const PU = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var pU = yU(11189);
+ 
+     function mU(UU, oU, yU, qU, RU) {
+       return oU < pU.t || oU >= pU.t + pU.v || Math.floor(UU / pU.x) === Math.floor(qU / pU.x) && Math.floor(yU / pU.x) === Math.floor(RU / pU.x)
+     }
+     const CU = "Splitter",
+       wU = "Sorting Gate",
+ ... (35 more added lines; see GitHub link above)
```

#### 412. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13108-L13109` → after: `L40300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40300) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40300) · [Before (L13108-L13109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13108-L13109)

```diff
-       let PV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [];
-       return Object.keys(pV).every((tV => PV.includes(tV) || VV[tV] === XV[tV]))
+       return null !== oU ? (0, OU.c)(OU.l, UU, oU) : 1 === UU ? OU.l : `${OU.l}|meta|rot${UU}`
```

#### 413. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13112-L13113` → after: `L40303-L40309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40303) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40303-L40309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40303-L40309) · [Before (L13112-L13113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13112-L13113)

```diff
-     function gV(VV) {
-       return SV(VV, pV)
+     function AU(UU, oU, yU, qU, RU) {
+       let {
+         rot: DU,
+         half: VU
+       } = RU;
+       const [kU, MU] = (0, OU.i)(DU, VU), ZU = YU(UU, oU + kU, yU, qU + MU);
+       return null !== ZU && ZU.rot === DU && ZU.half === OU.o[VU]
```

#### 414. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13116-L13117` → after: `L40481-L40486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40481) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40481-L40486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40481-L40486) · [Before (L13116-L13117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13116-L13117)

```diff
-     function jV(VV) {
-       return `#${VV.toString(16).padStart(6,"0")}`
+     function xU(UU, oU, yU, qU, RU) {
+       let DU = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
+         VU = arguments.length > 6 && void 0 !== arguments[6] && arguments[6];
+       for (const kU of bU)
+         if (kU.handles(RU)) return kU.shape(UU, oU, yU, qU, RU, DU, VU);
+       return RU
```

#### 415. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13121-L13122` → after: `L40490-L40494`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40490-L40494)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40490-L40494) · [Before (L13121-L13122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13121-L13122)

```diff
-       const XV = /^#?([0-9a-f]{6})$/i.exec(VV.trim());
-       return XV ? parseInt(XV[1], 16) : null
+       for (const qU of bU) {
+         var oU, yU;
+         if (qU.handles(UU)) return null !== (oU = null === (yU = qU.placedBy) || void 0 === yU ? void 0 : yU.call(qU, UU)) && void 0 !== oU ? oU : null
+       }
+       return null
```

#### 416. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13125` → after: `L40497`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40497)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40497) · [Before (L13125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13125)

```diff
-   36406: (VV, XV, PV) => {
+   41357: (UU, oU, yU) => {
```

#### 417. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13128` → after: `L40500-L40501`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40500) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40500-L40501)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40500-L40501) · [Before (L13128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13128)

```diff
-       e: () => bV
+       e: () => eU,
+       h: () => FU
```

#### 418. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13130-L13136` → after: `L40503-L40511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40503-L40511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40503-L40511) · [Before (L13130-L13136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13130-L13136)

```diff
-     var tV = PV(70),
-       pV = PV(42),
-       fV = PV(36399),
-       IV = PV(36379);
-     const SV = "crosshairCode";
-     let gV = null;
-     const jV = new Set;
+     var qU = yU(11120),
+       RU = yU(11146),
+       DU = yU(11191),
+       VU = yU(41364),
+       kU = yU(11189);
+     const MU = (0, VU.K)("pipe"),
+       ZU = (0, VU.K)("tank"),
+       nU = (0, VU.K)("port"),
+       TU = "Reactor Port";
```

#### 419. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13138-L13142` → after: `L40513-L40517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40513) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40513-L40517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40513-L40517) · [Before (L13138-L13142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13138-L13142)

```diff
-     function ZV() {
-       if (null === gV) {
-         var VV;
-         const XV = pV.l.getItem(SV);
-         gV = null !== (VV = "string" === typeof XV ? (0, fV.e)(XV) : null) && void 0 !== VV ? VV : IV.f
+     function hU(UU, oU, yU) {
+       const qU = new Set([DU.e, DU.d, TU, ...oU, ...yU, ...UU ? [VU.k] : []]);
+       return {
+         makers: new Set(oU),
+         roots: qU
```

#### 420. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13148-L13149` → after: `L40543-L40552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40543) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40543-L40552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40543-L40552) · [Before (L13148-L13149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13148-L13149)

```diff
-       gV = VV, (0, IV.p)(VV) ? pV.l.removeItem(SV) : pV.l.setItem(SV, (0, fV.i)(VV));
-       for (const XV of jV) XV()
+       let oU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "water";
+       const yU = qU.i[UU],
+         RU = null === yU || void 0 === yU ? void 0 : yU.meta.rootName,
+         hU = PU[oU];
+       if (!RU || !hU.roots.has(RU)) return null;
+       if ((0, DU.k)(RU)) return (0, VU.G)(yU.name) === oU ? MU : null;
+       if (RU === VU.k) return ZU;
+       if (RU === TU) return yU.name.endsWith("|Water") ? nU : null;
+       const [pU, mU] = kU.i[(yU.meta.rot || 1) - 1];
+       return (0, VU.K)(hU.makers.has(RU) ? "maker" : "user", [-pU, 0, -mU])
```

#### 421. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13152-L13162` → after: `L40555-L40566`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40555-L40566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40555-L40566) · [Before (L13152-L13162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13152-L13162)

```diff
-     function bV() {
-       const [VV, XV] = (0, tV.useState)(ZV);
-       return (0, tV.useEffect)((() => {
-         const VV = () => {
-           XV(ZV())
-         };
-         return VV(), PV = VV, jV.add(PV), () => {
-           jV.delete(PV)
-         };
-         var PV
-       }), []), VV
+     function FU(UU, oU, yU, RU) {
+       let DU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water";
+       const {
+         makers: kU
+       } = PU[DU];
+       return CU.some(((ZU, nU) => {
+         var TU, hU;
+         let [PU, pU, mU] = ZU;
+         const CU = UU(oU + PU, yU + pU, RU + mU),
+           FU = KU(CU, DU);
+         return null !== FU && kU.has(null !== (TU = null === (hU = qU.i[CU]) || void 0 === hU ? void 0 : hU.meta.rootName) && void 0 !== TU ? TU : "") && !(0, VU.L)(MU, FU, wU[nU])
+       }))
```

#### 422. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13164-L13181` → after: `L40568-L40584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40568) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40568-L40584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40568-L40584) · [Before (L13164-L13181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13164-L13181)

```diff
-   },
-   36479: (VV, XV, PV) => {
-     PV.d(XV, {
-       e: () => pV,
-       i: () => IV,
-       j: () => fV
-     });
-     var tV = PV(70);
-     const pV = new class {
-       constructor() {
-         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
-       }
-       getInFlight(VV) {
-         var XV;
-         return null !== (XV = this.inFlight.get(VV)) && void 0 !== XV ? XV : 0
-       }
- ... (2 more removed lines; see GitHub link above)
+ 
+     function eU(UU) {
+       const oU = qU.i[UU];
+       return oU ? (0, VU.G)(oU.name) : null
+     }
+     let lU = null;
+ 
+     function sU(UU) {
+       if (!lU) {
+         lU = new Map;
+         for (const UU of ["water", "cryo"])
+           for (let oU = 0; oU < 64; oU++)
+             for (const yU of [!1, !0]) lU.set((0, DU.m)(UU, oU, yU), {
+               bP: UU,
+               mask: oU,
+               full: yU
+ ... (1 more added lines; see GitHub link above)
```

#### 423. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13183-L13186` → after: `L40586-L40607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40586-L40607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40586-L40607) · [Before (L13183-L13186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13183-L13186)

```diff
-       subscribe(VV) {
-         return this.listeners.add(VV), () => {
-           this.listeners.delete(VV)
-         }
+       return lU.get(UU)
+     }
+     const rU = new Map(Array.from({
+       length: DU.i + 1
+     }, ((UU, oU) => [(0, DU.q)(oU), oU])));
+ 
+     function aU(UU, oU, yU, RU, DU, VU) {
+       return CU.some(((kU, MU) => {
+         var ZU, nU, TU;
+         let [hU, PU, pU] = kU;
+         if (0 === (VU >> MU & 1)) return !1;
+         const mU = null !== (ZU = null === (nU = qU.i[UU(oU + hU, yU + PU, RU + pU)]) || void 0 === nU ? void 0 : nU.name) && void 0 !== ZU ? ZU : "",
+           CU = sU(mU);
+         return CU ? CU.bP === DU && CU.full : (null !== (TU = function(UU) {
+           var oU;
+           return null !== (oU = rU.get(UU)) && void 0 !== oU ? oU : null
+ ... (6 more added lines; see GitHub link above)
```

#### 424. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13188-L13190` → after: `L40609-L40610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40609) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40609-L40610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40609-L40610) · [Before (L13188-L13190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13188-L13190)

```diff
-       getLanding(VV) {
-         var XV, PV;
-         return null !== (XV = null === (PV = this.landings.get(VV)) || void 0 === PV ? void 0 : PV.at(-1)) && void 0 !== XV ? XV : null
+       handles(UU) {
+         return null !== eU(UU)
```

#### 425. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13192` → after: `L40612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40612) · [Before (L13192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13192)

```diff
-       hasLanding(VV, XV) {
+       affects(UU) {
```

#### 426. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13194` → after: `L40614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40614) · [Before (L13194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13194)

```diff
-         return null !== (PV = null === (tV = this.landings.get(VV)) || void 0 === tV ? void 0 : tV.includes(XV)) && void 0 !== PV && PV
+         return pU.has(null !== (oU = null === (yU = qU.i[UU]) || void 0 === yU ? void 0 : yU.meta.rootName) && void 0 !== oU ? oU : "")
```

#### 427. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13196` → after: `L40616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40616) · [Before (L13196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13196)

```diff
-       addLanding(VV, XV) {
+       placedBy(UU) {
```

#### 428. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13198-L13201` → after: `L40618`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40618) · [Before (L13198-L13201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13198-L13201)

```diff
-         const tV = null !== (PV = this.landings.get(VV)) && void 0 !== PV ? PV : [];
-         return this.landings.set(VV, [...tV, XV]), this.notify(), () => {
-           this.landings.set(VV, this.landings.get(VV).filter((VV => VV !== XV))), this.notify()
-         }
+         return (null === (oU = qU.i[UU]) || void 0 === oU ? void 0 : oU.meta.rootName) === DU.d ? DU.e : null
```

#### 429. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13203-L13204` → after: `L40620-L40643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40620) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40620-L40643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40620-L40643) · [Before (L13203-L13204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13203-L13204)

```diff
-       notify() {
-         for (const VV of this.listeners) VV()
+       shape(UU, oU, yU, RU, kU, ZU) {
+         var nU, TU, hU;
+         const PU = null !== (nU = null === (TU = qU.i[kU]) || void 0 === TU ? void 0 : TU.name) && void 0 !== nU ? nU : "",
+           pU = ZU || PU !== DU.e ? null !== (hU = (0, VU.G)(PU)) && void 0 !== hU ? hU : "water" : function(UU, oU, yU, qU) {
+             return CU.some(((RU, DU) => {
+               let [kU, ZU, nU] = RU;
+               const TU = KU(UU(oU + kU, yU + ZU, qU + nU), "cryo");
+               return null !== TU && "port" !== TU.kind && (0, VU.L)(MU, TU, wU[DU])
+             })) ? "cryo" : "water"
+           }(UU, oU, yU, RU),
+           mU = function(UU, oU, yU, qU) {
+             let RU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "water",
+               DU = 0;
+             return CU.forEach(((kU, ZU) => {
+               let [nU, TU, hU] = kU;
+               const PU = KU(UU(oU + nU, yU + TU, qU + hU), RU);
+ ... (8 more added lines; see GitHub link above)
```

#### 430. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13225` → after: `L40647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40647) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40647) · [Before (L13225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13225)

```diff
-   36414: (VV, XV, PV) => {
+   41373: (UU, oU, yU) => {
```

#### 431. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13228-L13231` → after: `L40650`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40650) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40650) · [Before (L13228-L13231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13228-L13231)

```diff
-       h: () => IV,
-       j: () => gV,
-       m: () => jV,
-       n: () => SV
+       e: () => MU
```

#### 432. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13233-L13236` → after: `L40652-L40655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40652) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40652-L40655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40652-L40655) · [Before (L13233-L13236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13233-L13236)

```diff
-     var tV = PV(112),
-       pV = PV(2082);
-     const fV = ".bloxdreplay",
-       IV = "application/octet-stream";
+     var qU = yU(422),
+       RU = yU.n(qU),
+       DU = yU(41378),
+       VU = yU.n(DU);
```

#### 433. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13238-L13239` → after: `L40657-L40675`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40657) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40657-L40675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40657-L40675) · [Before (L13238-L13239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13238-L13239)

```diff
-     function SV() {
-       return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${fV}`
+     function kU(UU) {
+       return {
+         name: "collideEntitiesProjectile",
+         order: 70,
+         state: {
+           callback: null,
+           _lastPos: null
+         },
+         JG: function(UU, oU) {},
+         pB: null,
+         system: function(oU, yU) {
+           ! function(UU) {
+             const oU = UU.YG.Y5("collideEntitiesProjectile");
+             if (0 === oU.length) return;
+             const yU = hU(UU);
+             for (const qU of oU) qU && TU(UU, qU, yU)
+ ... (3 more added lines; see GitHub link above)
```

#### 434. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13242-L13243` → after: `L40678-L40703`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40678) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40678-L40703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40678-L40703) · [Before (L13242-L13243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13242-L13243)

```diff
-     function gV() {
-       return !(0, tV.isMobileApp)()
+     function MU(UU, oU) {
+       var yU;
+       const qU = hU(UU),
+         DU = UU.YG.TUU(oU),
+         VU = UU.YG.iUU(oU),
+         kU = [DU.Qh.base[0] + VU.width / 2, DU.Qh.base[1] + VU.height / 2, DU.Qh.base[2] + VU.width / 2];
+       RU().add(kU, kU, null !== (yU = VU.RP) && void 0 !== yU ? yU : UU.RP), TU(UU, UU.YG.getState(oU, "collideEntitiesProjectile"), qU, kU)
+     }
+     const ZU = RU().create(),
+       nU = [];
+ 
+     function TU(UU, oU, yU) {
+       let qU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : UU.YG.SF(oU.I5);
+       if (null === oU._lastPos) return void(oU._lastPos = RU().clone(qU));
+       RU().sub(ZU, qU, oU._lastPos);
+       const DU = RU().length(ZU);
+ ... (10 more added lines; see GitHub link above)
```

#### 435. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13247-L13250` → after: `L40707-L40718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40707-L40718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40707-L40718) · [Before (L13247-L13250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13247-L13250)

```diff
-       let XV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : SV();
-       return (0, pV.d)(new Blob([VV], {
-         type: IV
-       }), XV), XV
+       const oU = UU.YG.Y5("collideEntities");
+       for (let DU = 0; DU < oU.length; DU++) {
+         var yU, qU;
+         const VU = UU.YG.iUU(oU[DU].I5),
+           kU = oU[DU].pVU / 2,
+           MU = oU[DU].mVU / 2;
+         nU[DU] = [
+           [VU.WDU[0] - kU, VU.WDU[1] - MU, VU.WDU[2] - kU],
+           [VU.WDU[3] + kU, VU.WDU[4] + MU, VU.WDU[5] + kU]
+         ], RU().add(nU[DU][0], nU[DU][0], null !== (yU = VU.RP) && void 0 !== yU ? yU : UU.RP), RU().add(nU[DU][1], nU[DU][1], null !== (qU = VU.RP) && void 0 !== qU ? qU : UU.RP)
+       }
+       return nU.length = oU.length, oU.slice()
```

#### 436. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13253` → after: `L40721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40721) · [Before (L13253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13253)

```diff
-   36592: (VV, XV, PV) => {
+   40584: (UU, oU, yU) => {
```

#### 437. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13255-L13256` → after: `L40723-L40724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40723) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40723-L40724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40723-L40724) · [Before (L13255-L13256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13255-L13256)

```diff
-       b: () => IV,
-       c: () => fV
+       e: () => ZU,
+       i: () => nU
```

#### 438. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13258-L13267` → after: `L40726-L40762`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40726) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40726-L40762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40726-L40762) · [Before (L13258-L13267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13258-L13267)

```diff
-     var tV = PV(10712);
-     let pV = {
-       open: async () => {
-         throw new Error(tV.e.viewerLoadFailed.text)
-       },
-       replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
-       encode: async () => null,
-       fileHandle: () => null,
-       markSaved: () => {}
-     };
+     var qU = yU(40573),
+       RU = yU(7938),
+       DU = yU(7931);
+     class VU {
+       constructor() {
+         this.I5 = void 0, this.maxSpeed = 4, this.moveForce = 80, this.responsiveness = 20, this.movingFriction = 0, this.standingFriction = 5, this.boatStandingFriction = .4, this.gliderFriction = 0, this.airMoveMult = 1, this.jumpForce = 0, this.jumpTime = 500, this.isGliding = … [truncated]
+           type: RU.n.DEFAULT,
+           tier: null
+         }, this.rl = {
+           dir: 0,
+           pressTime: 0,
+           releaseTime: 0
+         }, this.fb = 0, this.steeringHeading = 0, this._steeringHeadingPrevTick = 0, this._steeringActiveLastTick = !1, this._lastTickVelocity = [0, 0, 0], this._beenOnSolidGroundSinceBhopBounce = !0, this.movementType = RU.m.NORMAL, this.movementTypeLastTick = RU.m.NORMAL, this. … [truncated]
+       }
+       shouldIgnoreCrouchingSpeedReduction() {
+         return this._flying || this.isInFluid() && !this.isOnGround()
+ ... (21 more added lines; see GitHub link above)
```

#### 439. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13270` → after: `L40765-L40766`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40765) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40765-L40766)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40765-L40766) · [Before (L13270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13270)

```diff
-       pV = VV
+       const oU = UU.YG.sRU(UU.zW);
+       return kU && MU && (oU.isInCobweb !== kU || oU.isInFluid !== MU)
```

#### 440. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13273-L13274` → after: `L40769-L40815`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40769-L40815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40769-L40815) · [Before (L13273-L13274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13273-L13274)

```diff
-     function IV() {
-       return pV
+     function nU(UU) {
+       return {
+         name: "movement",
+         order: 30,
+         stateConstructor: VU,
+         JG: (oU, yU) => {
+           yU.Lh = UU, kU = yU.isInCobweb, MU = yU.isInFluid
+         },
+         pB: null,
+         system: function(UU, oU) {}
+       }
+     }
+   },
+   40072: (UU, oU, yU) => {
+     yU.d(oU, {
+       d: () => qU
+ ... (31 more added lines; see GitHub link above)
```

#### 441. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13277` → after: `L40818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40818) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40818) · [Before (L13277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13277)

```diff
-   10712: (VV, XV, PV) => {
+   40712: (UU, oU, yU) => {
```

#### 442. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13280` → after: `L40821-L40823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40821) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40821-L40823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40821-L40823) · [Before (L13280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13280)

```diff
-       i: () => jV,
+       g: () => VU,
+       h: () => PU,
+       l: () => TU,
```

#### 443. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13282-L13396` → after: `L40825-L40832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40825-L40832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40825-L40832) · [Before (L13282-L13396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13282-L13396)

```diff
-       o: () => gV
-     });
-     var tV = PV(32);
-     const pV = 1500,
-       fV = 1e3,
-       IV = {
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
- ... (99 more removed lines; see GitHub link above)
+       q: () => MU,
+       r: () => hU,
+       v: () => mU,
+       y: () => pU
+     });
+     var qU = yU(224),
+       RU = yU(11120),
+       DU = yU(40721);
```

#### 444. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13398-L13399` → after: `L40834-L40835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40834-L40835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40834-L40835) · [Before (L13398-L13399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13398-L13399)

```diff
-     function gV(VV) {
-       return VV instanceof Error && SV.has(VV.message) ? VV.message : void 0
+     function VU(UU, oU) {
+       return null !== oU && void 0 !== oU ? oU : UU ? 0 : qU.f.ezBridgeGrowMs
```

#### 445. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13402-L13403` → after: `L40844-L40853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40844-L40853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40844-L40853) · [Before (L13402-L13403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13402-L13403)

```diff
-     function jV(VV) {
-       tV.j.mZ("hideBottomMessage", VV.text)
+     function MU(UU, oU, yU, qU, RU) {
+       for (const [DU, VU, MU] of kU) {
+         if (RU) {
+           const UU = oU + .5 + .5 * DU,
+             yU = qU + .5 + .5 * MU;
+           if (DU * (RU[0] - UU) + MU * (RU[2] - yU) <= 0) continue
+         }
+         if (UU(oU + DU, yU + VU, qU + MU)) return !0
+       }
+       return !1
```

#### 446. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13407-L13413` → after: `L40860-L40861`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40860) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40860-L40861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40860-L40861) · [Before (L13407-L13413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13407-L13413)

```diff
-       var XV;
-       const PV = null !== (XV = VV.timeoutMs) && void 0 !== XV ? XV : "Error" === VV.type ? pV : fV;
-       tV.j.mZ("showBottomMessage", {
-         message: VV.text,
-         timeoutLength: PV,
-         type: VV.type
-       })
+       const oU = RU.i[UU];
+       return !!oU && (!(UU in DU.f) && (oU.model ? "Slab" === oU.model : !oU.twoDBlockItem))
```

#### 447. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13423-L13424` → after: `L40864-L40868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40864) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40864-L40868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40864-L40868) · [Before (L13423-L13424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13423-L13424)

```diff
-     function pV(VV, XV) {
-       return VV && !XV
+     function PU(UU, oU, yU) {
+       const qU = oU - UU;
+       if (qU <= 0) return nU;
+       const RU = Math.min(1, Math.max(0, (yU - UU) / qU));
+       return ZU + (nU - ZU) * RU
```

#### 448. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13427-L13428` → after: `L40871-L40883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40871-L40883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40871-L40883) · [Before (L13427-L13428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13427-L13428)

```diff
-     function fV() {
-       return pV(tV.b.get("isTouchScreen"), tV.b.get("clientEscMenuOptions").touchActionButtons)
+     function pU(UU, oU, yU) {
+       const qU = PU(UU.startedAtMs, UU.endsAtMs, yU);
+       return PU(oU.startedAtMs, oU.endsAtMs, yU) >= qU ? oU : UU
+     }
+ 
+     function mU(UU, oU, yU) {
+       let qU = 1 / 0;
+       for (let RU = 0; RU < 3; RU++) {
+         if (0 === oU[RU]) continue;
+         const DU = oU[RU] > 0 ? yU[RU] + 1 : yU[RU];
+         qU = Math.min(qU, (DU - UU[RU]) / oU[RU])
+       }
+       return qU
```

#### 449. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13431` → after: `L40887`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40887) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40887) · [Before (L13431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13431)

```diff
-   6108: (VV, XV, PV) => {
+   40682: (UU, oU, yU) => {
```

#### 450. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13435` → after: `L40893-L40897`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40893) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40893-L40897)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40893-L40897) · [Before (L13435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13435)

```diff
-       l: () => pV
+       k: () => TU,
+       o: () => kU,
+       p: () => wU,
+       s: () => MU,
+       t: () => hU
```

#### 451. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13437` → after: `L40899-L40932`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40899-L40932)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40899-L40932) · [Before (L13437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13437)

```diff
-     let tV = null;
+     var qU = yU(11203),
+       RU = yU(11120);
+     const DU = qU.j.map((UU => {
+         const oU = (0, qU.i)(UU.source, UU.reach).map((UU => RU.i[UU].id)),
+           yU = "water" === UU.family;
+         return Object.freeze({
+           name: UU.kind,
+           family: UU.family,
+           reach: UU.reach,
+           stepTicks: yU ? 5 : 10,
+           slopeDistance: yU ? 4 : 2,
+           sourceId: RU.i[UU.source].id,
+           fallingId: RU.i[(0, qU.f)(UU.source)].id,
+           flowingIds: Object.freeze(oU),
+           makesSources: yU,
+           stillId: RU.i[UU.still].id
+ ... (18 more added lines; see GitHub link above)
```

#### 452. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13440` → after: `L40935-L40948`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40935-L40948)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40935-L40948) · [Before (L13440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13440)

```diff
-       tV = VV
+       return DU.find((oU => oU.name === UU))
+     }
+ 
+     function MU(UU) {
+       return null === UU ? void 0 : VU.get(UU)
+     }
+     const ZU = new Uint8Array(65536);
+     for (const [eU, lU] of VU) ZU[eU] = "source" === lU.state ? 1 : 2;
+     const nU = new Map;
+     for (const eU of DU) nU.set(eU.stillId, eU.family);
+ 
+     function TU(UU) {
+       var oU, yU;
+       return null !== (oU = null === (yU = MU(UU)) || void 0 === yU ? void 0 : yU.kind.family) && void 0 !== oU ? oU : hU(UU)
```

#### 453. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13447-L13448` → after: `L40981-L40982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40981) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40981-L40982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40981-L40982) · [Before (L13447-L13448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13447-L13448)

```diff
-     function IV(VV) {
-       return "bloxd" === VV.site && !VV.isMobileApp && !VV.isTouchScreen
+     function FU() {
+       return KU ??= wU(), KU
```

#### 454. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13451` → after: `L40985-L40988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40985) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40985-L40988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40985-L40988) · [Before (L13451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13451)

```diff
-   36484: (VV, XV, PV) => {
+   40638: (UU, oU, yU) => {
+     function qU(UU) {
+       return "string" !== typeof UU || 2 !== UU.length && ":" !== UU[2] ? null : UU[0] + UU[1]
+     }
```

#### 455. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13453` → after: `L40990`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40990) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40990)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40990) · [Before (L13453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13453)

```diff
-       C: () => gV,
+       A: () => FU,
```

#### 456. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13455-L13456` → after: `L40992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40992) · [Before (L13455-L13456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13455-L13456)

```diff
-       F: () => nV,
-       b: () => fV,
+       e: () => KU,
```

#### 457. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13459-L13462` → after: `L40995-L40997`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R40995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L40995-L40997)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L40995-L40997) · [Before (L13459-L13462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13459-L13462)

```diff
-       j: () => cV,
-       n: () => jV,
-       o: () => IV,
-       q: () => LV,
+       k: () => QU,
+       m: () => kU,
+       p: () => VU,
```

#### 458. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13465` → after: `L41000-L41001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R41000) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L41000-L41001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L41000-L41001) · [Before (L13465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13465)

```diff
-       y: () => bV
+       x: () => JU,
+       z: () => MU
```

#### 459. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13467-L13469` → after: `L41003`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R41003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L41003)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L41003) · [Before (L13467-L13469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13467-L13469)

```diff
-     var tV = PV(411);
-     const pV = "bedwarsHud:",
-       fV = ["Coal", "Iron Bar", "Diamond", "Moonstone"];
+     const RU = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];
```

#### 460. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13472-L13475` → after: `L41006-L41012`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R41006) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L41006-L41012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L41006-L41012) · [Before (L13472-L13475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13472-L13475)

```diff
-       if ("" !== VV) return {
-         "--team": (0, tV.cb)(VV),
-         "--teamText": (0, tV.fb)(VV)
-       }
+       if (function(UU) {
+           for (let oU = 0; oU < RU.length; oU++)
+             if (UU === RU[oU]) return !0;
+           return !1
+         }(UU)) return !1;
+       const oU = qU(UU);
+       return "op" === oU || "ep" === oU || "wi" === oU || "pp" === oU || "fp:call" === UU || "fp:t" === UU
```

#### 461. `bundles/preprod.bloxd.io/chunks/js/96.js` (Changed code · before: `L13479` → after: `L41016`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7R41016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/4fb483e59457764211ba2d7110396a0781a24b61...build/preprod.bloxd.io/rnibpp.06cc369f#diff-d6934e5e6e09738c39e06977f67f796d99dcb893ef17461d1e5aeb1037d282a7) · [After (L41016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/rnibpp.06cc369f/bundles/preprod.bloxd.io/chunks/js/96.js#L41016) · [Before (L13479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/4fb483e59457764211ba2d7110396a0781a24b61/bundles/preprod.bloxd.io/chunks/js/96.js#L13479)

```diff
-       return `${(0,tV.$)(VV)} Bed`
+       return "fp" === qU(UU) && !DU(UU)
```
