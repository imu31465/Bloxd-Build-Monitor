# Changed — Bundle Modifications Report (Part 050 / 134)

- **Updated at**: `2026-12-02T03:48 JST`
- **Part**: `50 / 134` (**318** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 049](part-049.md) · [Part 051 →](part-051.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/238.js` (1zrnn8.1a81ae0c → 31brog.767ccb17 · continued)

- **File**: `bundles/bloxd.io/chunks/js/238.js` (158 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf)

#### 64. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5089-L5094` → after: `L721-L728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR721) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L721-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L721-L728) · [Before (L5089-L5094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5089-L5094)

```diff
-       setGoal(ee) {
-         const {
-           origin: Me,
-           size: Pe
-         } = this.map.area;
-         this.minimap.setGoal(ee && [(Me + Pe - ee.x) / Pe, (ee.z - Me) / Pe])
+     }
+ 
+     function yL(rr, Lr) {
+       return {
+         loadoutNoticeKey: rr,
+         loadoutNoticeRefused: !1,
+         loadoutNoticeName: Lr,
+         loadoutNoticeTier: arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0
```

#### 65. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5096-L5105` → after: `L730-L735`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L730-L735)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L730-L735) · [Before (L5096-L5105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5096-L5105)

```diff
-       ZK(ee) {
-         const Me = [...this.plots.plots];
-         for (const [Ee, Ne, Qe] of "plotsAll" === ee[0] ? ee[1] : [ee[1]]) {
-           const ee = Me[Ee - 1];
-           var Pe;
-           if (ee.state === Ne && ee.mine === Qe || (Me[Ee - 1] = {
-               ...ee,
-               state: Ne,
-               mine: Qe
-             }), ee.state !== Ne) null === (Pe = this.terrain) || void 0 === Pe || Pe.forget(ee.chunkX, ee.chunkZ)
+     }
+     const qL = "containmentLoadoutView";
+     class BL extends LL {
+       constructor(rr, Lr, tr, pr) {
+         super(rr, Lr, tr, pr, "loadout", CL), this.slot = "loadoutPrimary", this.snapshot = this.buildSnapshot(), this.selectSlot = rr => {
+           this.slot = rr, this.selectedId = aL(this.board, rr), this.emit()
```

#### 66. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5120-L5134` → after: `L738-L739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L738-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L738-L739) · [Before (L5120-L5134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5120-L5134)

```diff
-       receiveMarkers(ee) {
-         this.markers = ee.map((ee => {
-           const [Me, Pe] = [this.toMapUnits(ee[2]), this.toMapUnits(ee[3])];
-           return "mapPlace" === ee[0] ? {
-             kind: "place",
-             place: ee[1],
-             x: Me,
-             z: Pe
-           } : {
-             kind: "npc",
-             face: null === ee[1] ? "npc" : `npc_${ee[1]}`,
-             x: Me,
-             z: Pe
-           }
-         })), this.publishMarkers(this.markers)
+       messageOpens(rr) {
+         return rr.loadoutMessageOpens
```

#### 67. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5136-L5137` → after: `L741-L742`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L741-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L741-L742) · [Before (L5136-L5137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5136-L5137)

```diff
-       setFullMapOpen(ee) {
-         ee !== this.fullMapOpen && (this.fullMapOpen = ee, this.fullMapZoom = nf.h, this.placeTerrain())
+       messageNotice(rr) {
+         return rr.loadoutNotice
```

#### 68. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5139-L5140` → after: `L744-L745`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L744-L745)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L744-L745) · [Before (L5139-L5140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5139-L5140)

```diff
-       setFullMapZoom(ee) {
-         this.fullMapZoom = ee
+       openingSelection(rr) {
+         return aL(rr, this.slot)
```

#### 69. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5142-L5186` → after: `L747-L754`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR747) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L747-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L747-L754) · [Before (L5142-L5186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5142-L5186)

```diff
-       frame(ee, Me, Pe) {
-         if (!Me) return;
-         const Be = Math.floor(Me[0]),
-           fe = Math.floor(Me[1]),
-           Ee = Math.floor(Me[2]),
-           {
-             origin: Ne,
-             size: Qe
-           } = this.map.area;
-         if (Be !== this.block.x || fe !== this.block.y || Ee !== this.block.z) {
-           Be === this.block.x && Ee === this.block.z || (this.terrain.focusOn(Be, Ee), this.address = uf(Be, Ee, ee.cameraHeading, this.address)), this.block = {
-             x: Be,
-             y: fe,
-             z: Ee
-           };
-           const Me = this.map.city && (Fe = this.address, ge = fe, Ue = this.inSewers, !(ge >= (Ue ? -1 : -3)) && ("street" === Fe.kind || "junction" === Fe.kind || "tile" === Fe.kind && !If.has(Fe.district))),
- ... (29 more removed lines; see GitHub link above)
+       buildSnapshot() {
+         return {
+           open: this.open,
+           loadout: this.board,
+           slot: this.slot,
+           selectedId: this.selectedId,
+           pending: this.pacer.isPending(),
+           notice: this.notice
```

#### 70. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5189-L5190` → after: `L757-L763`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR757) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L757-L763)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L757-L763) · [Before (L5189-L5190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5189-L5190)

```diff
-       toMapUnits(ee) {
-         return (ee - this.map.area.origin) / KB.e.UK
+     }
+ 
+     function aL(rr, Lr) {
+       if ("loadoutPerks" === Lr) {
+         var tr;
+         const Lr = rr.loadoutPerks;
+         return (null !== (tr = Lr.find((rr => rr.loadoutPerkEquipped))) && void 0 !== tr ? tr : Lr[0]).loadoutPerkId
```

#### 71. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5193-L5220` → after: `L767-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR767) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L767-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L767-L776) · [Before (L5193-L5220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5193-L5220)

```diff
-     const Yf = RB / KB.e.UK,
-       Tf = `matrix(-1 0 0 1 ${Yf} 0)`,
-       xf = .08,
-       Hf = [{
-         transform: "scaleY(0)"
-       }, {
-         transform: "scaleY(1)"
-       }],
-       qf = [{
-         opacity: 1
-       }, {
-         opacity: 0
-       }],
-       zf = {
-         quarry: DB.mining,
-         industry: DB.demolition,
- ... (12 more removed lines; see GitHub link above)
+     const eL = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAY0lEQVR4nGNgIAP8x4FRwP/sFt3/EYU6YBqGIwp1MBSDBUH4/3nW//83csD5DOgKfeKNsWIMhV+///qvbOT7/87cMjCG8TEUgiSLqlpRMEgMQ+HJvgy4aTAMEsPqc2KChyAAAFxNbnylK5O6AAAAAElFTkSuQmCC";
+     var ZL = tr(39067),
+       vL = tr(1415);
+     const wL = {
+         loadoutPrimary: `${fr}:loadoutSlotPrimary`,
+         loadoutSecondary: `${fr}:loadoutSlotSecondary`,
+         loadoutOffensive: `${fr}:loadoutSlotOffensive`,
+         loadoutSelfHelp: `${fr}:loadoutSlotSelfHelp`,
+         loadoutArmour: `${fr}:loadoutSlotArmour`,
+         loadoutPerks: `${fr}:loadoutSlotPerks`
```

#### 72. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5253` → after: `L779-L781`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR779) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L779-L781)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L779-L781) · [Before (L5253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5253)

```diff
-         "--greenville-sewers-fog": 32 / (2 * RB) * 100 + "%"
+         section: "right",
+         iq: "bottom",
+         act: "top"
```

#### 73. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5255-L5257` → after: `L783-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L783-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L783-L786) · [Before (L5255-L5257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5255-L5257)

```diff
-       ME = {
-         "--greenville-map-tile": 2 / Yf * 100 + "cqw"
-       };
+       jL = (0, pr.createContext)({
+         step: null,
+         targetRef: () => {}
+       });
```

#### 74. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5259-L5263` → after: `L788-L793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L788-L793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L788-L793) · [Before (L5259-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5259-L5263)

```diff
-     function PE(ee, Me) {
-       return {
-         left: (Yf - ee) / Yf * 100 + "%",
-         top: Me / Yf * 100 + "%"
-       }
+     function gL() {
+       const {
+         step: rr,
+         targetRef: Lr
+       } = (0, pr.useContext)(jL);
+       return (tr, pr) => (null === rr || void 0 === rr ? void 0 : rr.kind) === tr && rr.id === pr ? Lr : void 0
```

#### 75. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5266-L5283` → after: `L796-L811`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L796-L811)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L796-L811) · [Before (L5266-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5266-L5283)

```diff
-     function BE(ee) {
-       let {
-         axis: Me,
-         line: Pe
-       } = ee;
-       const Be = .3,
-         fe = 3 * Pe + Be,
-         Ee = Yf - .6;
-       return "eastWest" === Me ? {
-         x: Be,
-         y: fe,
-         width: Ee,
-         height: .4
-       } : {
-         x: fe,
-         y: Be,
- ... (2 more removed lines; see GitHub link above)
+     function cL(rr, Lr) {
+       const tr = Lr.loadoutTargetId;
+       if ("loadoutPerks" === Lr.loadoutTargetSection) {
+         const Lr = rr.loadoutPerks.find((rr => rr.loadoutPerkId === tr));
+         return {
+           name: Lr.loadoutPerkName,
+           owned: Lr.loadoutPerkOwned,
+           equipped: Lr.loadoutPerkEquipped
+         }
+       }
+       const pr = sL(rr, Lr.loadoutTargetSection),
+         sr = pr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === tr));
+       return {
+         name: sr.loadoutOptionName,
+         owned: sr.loadoutOptionOwnedTier > 0,
+         equipped: pr.loadoutSlotEquippedId === tr
```

#### 76. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5287-L5427` → after: `L815-L818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L815-L818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L815-L818) · [Before (L5287-L5427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5287-L5427)

```diff
-     function fE(ee) {
-       let {
-         controller: Me,
-         full: Pe = !1
-       } = ee;
-       const Be = Pe ? Me.fullMap : Me.minimap;
-       (0, De.i)(yf, null), (0, De.i)(Vf, null);
-       const fe = Me.isInSewers(),
-         {
-           plots: Ee,
-           animate: Ne
-         } = Me.getPlots(),
-         {
-           city: Qe
-         } = Me.map;
-       return (0, ve.jsxs)("div", {
- ... (125 more removed lines; see GitHub link above)
+     function lL(rr, Lr, tr, pr) {
+       const [sr, Kr] = rr(`${fr}:${Lr}`, {
+         [tr]: "\x01"
+       }).split("\x01");
```

#### 77. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5429-L5453` → after: `L820-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L820-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L820-L823) · [Before (L5429-L5453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5429-L5453)

```diff
-         children: [sf.map((ee => {
-           let {
-             tile: Me,
-             x: Pe,
-             z: Be
-           } = ee;
-           return (0, ve.jsx)("span", {
-             className: Ze()("GreenvilleNavPlaceName SmallTextBold", {
-               UnderLandmark: Me.district in zf
-             }),
-             style: PE(Pe + 1, Be + 1),
-             children: SB[Me.district]
-           }, Me.district)
-         })), hf.map((ee => {
-           let {
-             name: Me,
- ... (9 more removed lines; see GitHub link above)
+         children: [sr, (0, lr.jsx)("span", {
+           className: "LoadoutWalkthroughName",
+           children: pr
+         }), Kr]
```

#### 78. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5459` → after: `L829-L831`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L829-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L829-L831) · [Before (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5459)

```diff
-         controller: Me
+         view: Lr,
+         onDismiss: tr,
+         children: sr
```

#### 79. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5461-L5471` → after: `L833-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR833) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L833-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L833-L883) · [Before (L5461-L5471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5461-L5471)

```diff
-       return (0, De.i)(Lf, null), (0, ve.jsx)(ve.Fragment, {
-         children: Me.getMarkers().map(((ee, Me) => (0, ve.jsxs)("span", {
-           className: "GreenvilleNavPin GreenvilleNavMarker",
-           style: PE(ee.x, ee.z),
-           children: ["npc" === ee.kind && (0, ve.jsx)(vf.e, {
-             icon: ee.face
-           }), "place" === ee.kind && (0, ve.jsx)(re.d, {
-             itemName: pf[ee.place],
-             amount: 0
-           })]
-         }, Me)))
+       const {
+         t: Kr
+       } = (0, Nr.z)(), Cr = Lr.loadout, br = Lr.open ? Cr.loadoutWalkthrough.map((rr => ({
+         target: rr,
+         info: cL(Cr, rr)
+       }))).find((rr => {
+         let {
+           info: Lr
+         } = rr;
+         return !Lr.equipped
+       })) : void 0;
+       let kr = null,
+         Sr = null;
+       if (void 0 !== br) {
+         const {
+           target: rr,
+ ... (35 more added lines; see GitHub link above)
```

#### 80. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5519-L5520` → after: `L889-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L889-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L889-L892) · [Before (L5519-L5520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5519-L5520)

```diff
-         controller: Me,
-         nav: Pe
+         target: Lr,
+         placement: tr,
+         onDismiss: sr,
+         children: Kr
```

#### 81. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5522-L5540` → after: `L894-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L894-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L894-L915) · [Before (L5522-L5540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5522-L5540)

```diff
-       const Be = (0, De.i)(Ef, Me.getView()),
-         {
-           t: fe
-         } = (0, Xe.A)(),
-         Ee = (0, Fe.useRef)(null);
-       return (0, ve.jsx)(vM, {
-         open: Be.open,
-         onDismiss: Me.dismiss,
-         title: fe("greenvilleGame:map"),
-         className: "GreenvilleMapBoard",
-         children: (0, ve.jsxs)("div", {
-           ref: Ee,
-           className: "GreenvilleMapFrame",
-           children: [(0, ve.jsx)(fE, {
-             controller: Pe,
-             full: !0
- ... (3 more removed lines; see GitHub link above)
+       const {
+         t: Cr
+       } = (0, Nr.z)(), br = (0, pr.useRef)(Lr);
+       return br.current = Lr, (0, vL.u)("popup", br, sr), (0, lr.jsxs)(ZL.h, {
+         target: Lr,
+         placement: tr,
+         className: "LoadoutWalkthroughStep",
+         spotlightMargin: 10,
+         children: [(0, lr.jsxs)("div", {
+           className: "LoadoutWalkthroughHeader",
+           children: [(0, lr.jsx)("img", {
+             className: "LoadoutWalkthroughPortrait",
+             src: eL,
+             alt: "",
+             draggable: !1
+           }), (0, lr.jsx)("span", {
+ ... (6 more added lines; see GitHub link above)
```

#### 82. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5542` → after: `L917-L920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L917-L920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L917-L920) · [Before (L5542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5542)

```diff
-         })
+         }), (0, lr.jsx)("p", {
+           className: "LoadoutWalkthroughText",
+           children: Kr
+         })]
```

#### 83. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5548-L5549` → after: `L927-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L927-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L927-L928) · [Before (L5548-L5549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5548-L5549)

```diff
-         frame: Me,
-         nav: Pe
+         cost: Lr,
+         loadout: tr
```

#### 84. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5553-L5617` → after: `L932-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR932) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L932-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L932-L949) · [Before (L5553-L5617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5553-L5617)

```diff
-       } = (0, Xe.A)(), fe = (0, gf.c)(Me, !0, "", 1);
-       return (0, Fe.useEffect)((() => {
-         Pe.setFullMapZoom(fe.view)
-       }), [Pe, fe.view]), (0, ve.jsx)(Ff.c, {
-         zoom: fe,
-         zoomInLabel: Be("greenvilleGame:mapZoomIn"),
-         zoomOutLabel: Be("greenvilleGame:mapZoomOut")
-       })
-     }
-     var UE = Pe(1727);
- 
-     function KE(ee) {
-       let {
-         controller: Me,
-         onOpen: Pe
-       } = ee;
- ... (49 more removed lines; see GitHub link above)
+       } = (0, Nr.z)();
+       return Lr.loadoutCostCoins <= 0 && 0 === Lr.loadoutCostParts.length ? (0, lr.jsx)("span", {
+         className: "LoadoutCost",
+         children: pr(`${fr}:loadoutFree`)
+       }) : (0, lr.jsxs)("span", {
+         className: "LoadoutCost",
+         children: [Lr.loadoutCostCoins > 0 && (0, lr.jsx)(Fr, {
+           itemName: ur,
+           amount: Lr.loadoutCostCoins,
+           QS: tr.loadoutCoins
+         }), Lr.loadoutCostParts.map((rr => {
+           const Lr = pL(tr, rr.loadoutPartCurrency);
+           return (0, lr.jsx)(Fr, {
+             itemName: Lr.loadoutHeldPartItem,
+             amount: rr.loadoutPartAmount,
+             QS: Lr.loadoutHeldPartAmount
+ ... (2 more added lines; see GitHub link above)
```

#### 85. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5620-L5640` → after: `L952-L956`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L952-L956)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L952-L956) · [Before (L5620-L5640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5620-L5640)

```diff
-     const kE = Pe.p + "static/media/greenvilleCity.eadd76d06b8dfb594e19.png",
-       iE = Pe.p + "static/media/greenvilleGrove.71253c8c4ae6c9cacba5.png",
-       dE = {
-         area: rf,
-         imageUrl: kE,
-         city: !0
-       },
-       mE = {
-         area: Df,
-         imageUrl: iE,
-         city: !1
-       };
- 
-     function OE(ee) {
-       return ee >= 75 ? "face-smile" : ee >= 50 ? "face-diagonal-mouth" : ee >= 25 ? "face-worried" : "face-dizzy"
-     }
- ... (5 more removed lines; see GitHub link above)
+     const YL = {
+       loadoutStatFireRate: `${fr}:loadoutUnitPerMinute`,
+       loadoutStatReload: `${fr}:loadoutUnitSeconds`,
+       loadoutStatResupply: `${fr}:loadoutUnitSeconds`
+     };
```

#### 86. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5643-L5653` → after: `L959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR959) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L959) · [Before (L5643-L5653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5643-L5653)

```diff
-       let {
-         controller: Me
-       } = ee;
-       (0, De.i)(NB, null);
-       const Pe = Me.getMood();
-       return Pe ? (0, ve.jsx)(Se.i, {
-         placement: "statBars",
-         children: (0, ve.jsx)(ZE, {
-           mood: Pe
-         })
-       }) : null
+       return "loadoutStatPotency" === rr.loadoutStatKind ? (0, Ur.X)(rr.loadoutStatValue) : String(rr.loadoutStatValue)
```

#### 87. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5658` → after: `L965`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L965)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L965) · [Before (L5658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5658)

```diff
-         mood: Me
+         option: tr
```

#### 88. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5662-L5731` → after: `L969-L988`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L969-L988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L969-L988) · [Before (L5662-L5731)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5662-L5731)

```diff
-       } = (0, Xe.A)(), Be = function(ee) {
-         const [, Me] = (0, Fe.useState)(0);
-         return (0, Fe.useEffect)((() => {
-           const Pe = ee - performance.now();
-           if (Pe <= 0) return;
-           const Be = window.setTimeout((() => {
-             Me((ee => ee + 1))
-           }), Pe);
-           return () => {
-             window.clearTimeout(Be)
-           }
-         }), [ee]), ee > performance.now()
-       }(Me.restedEndsAt), {
-         energy: fe,
-         breakEvenEnergy: Ee,
-         luckPercent: Ne
- ... (54 more removed lines; see GitHub link above)
+       } = (0, Nr.z)(), sr = tr.loadoutOptionTiers, Kr = null === (Lr = sr[0]) || void 0 === Lr ? void 0 : Lr.loadoutTierStats.map((rr => rr.loadoutStatKind));
+       if (!Kr || 0 === Kr.length) return null;
+       const Cr = tr.loadoutOptionOwnedTier,
+         br = (rr, Lr) => {
+           var tr;
+           return null === (tr = sr[rr]) || void 0 === tr ? void 0 : tr.loadoutTierStats.find((rr => rr.loadoutStatKind === Lr))
+         };
+       return (0, lr.jsxs)("table", {
+         className: "LoadoutTierTable",
+         children: [(0, lr.jsx)("thead", {
+           children: (0, lr.jsxs)("tr", {
+             children: [(0, lr.jsx)("th", {}), sr.map(((rr, Lr) => (0, lr.jsx)("th", {
+               className: Sr()({
+                 Current: Lr + 1 === Cr,
+                 Next: Lr === Cr
+               }),
+ ... (4 more added lines; see GitHub link above)
```

#### 89. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5739-L5818` → after: `L1028-L1031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1028) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1028-L1031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1028-L1031) · [Before (L5739-L5818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5739-L5818)

```diff
-         controller: Me
-       } = ee;
-       (0, De.i)(EB, null);
-       const Pe = Me.getPlace();
-       return "hudHome" !== (null === Pe || void 0 === Pe ? void 0 : Pe.kind) || null === Pe.runStartedAt ? null : (0, ve.jsx)(rE, {
-         startedAt: Pe.runStartedAt
-       })
-     }
- 
-     function rE(ee) {
-       let {
-         startedAt: Me
-       } = ee;
-       const Pe = Math.max(0, Math.floor(-(0, xB.e)(Me)));
-       return (0, ve.jsx)("div", {
-         className: "GreenvilleMarketCountdown",
- ... (64 more removed lines; see GitHub link above)
+         view: Lr,
+         controller: tr,
+         slot: pr,
+         option: sr
```

#### 90. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5822` → after: `L1035`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1035) · [Before (L5822)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5822)

```diff
-       } = (0, Xe.A)(), [Be, fe] = Me;
+       } = (0, Nr.z)(), Cr = Lr.loadout, br = sr.loadoutOptionOwnedTier, kr = sr.loadoutOptionTiers.length, Sr = pr.loadoutSlotEquippedId === sr.loadoutOptionId, Rr = br < kr ? sr.loadoutOptionTiers[br].loadoutTierCost : null, yr = null !== Rr && tL(Cr, Rr), qr = sr.loadoutOptionI … [truncated]
```

#### 91. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5825-L5826` → after: `L1038-L1077`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1038-L1077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1038-L1077) · [Before (L5825-L5826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5825-L5826)

```diff
-           item: Be
-         }), fe > 1 && ` ${Pe("greenvilleGame:smugglerAmount",{amount:fe})}`]
+           icon: sr.loadoutOptionIcon,
+           name: sr.loadoutOptionName,
+           status: 0 === br ? Kr(`${fr}:loadoutLocked`) : kr > 1 ? Kr(`${fr}:loadoutTier`, {
+             tier: (0, Ur.X)(br)
+           }) : null,
+           locked: 0 === br,
+           equipped: Sr
+         }), (0, lr.jsx)("p", {
+           className: "BoardDescription",
+           children: sr.loadoutOptionDescription
+         }), (0, lr.jsx)(iL, {
+           option: sr
+         }), (0, lr.jsxs)("div", {
+           ref: ar("act", qr),
+           className: "BoardActions",
+           children: [null !== Rr && (0, lr.jsxs)("div", {
+ ... (24 more added lines; see GitHub link above)
```

#### 92. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5836` → after: `L1083-L1085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1083) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1083-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1083-L1085) · [Before (L5836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5836)

```diff
-         state: Me
+         view: Lr,
+         controller: tr,
+         perk: pr
```

#### 93. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5840` → after: `L1089`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1089) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1089)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1089) · [Before (L5840)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5840)

```diff
-       } = (0, Xe.A)();
+       } = (0, Nr.z)(), Kr = Lr.loadout, Cr = KL(Kr), br = pr.loadoutPerkId, kr = gL();
```

#### 94. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5842-L5847` → after: `L1091-L1130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1091) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1091-L1130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1091-L1130) · [Before (L5842-L5847)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5842-L5847)

```diff
-         children: ["bought" === Me && (0, ve.jsx)("span", {
-           className: "GreenvilleBoardBadge",
-           children: Pe("greenvilleGame:smugglerJustBought")
-         }), "soldOut" === Me && (0, ve.jsx)("span", {
-           className: "GreenvilleBoardBadge Muted",
-           children: Pe("greenvilleGame:smugglerSoldOut")
+         children: [(0, lr.jsx)(TL, {
+           icon: pr.loadoutPerkIcon,
+           name: pr.loadoutPerkName,
+           status: pr.loadoutPerkOwned ? null : sr(`${fr}:loadoutLocked`),
+           locked: !pr.loadoutPerkOwned,
+           equipped: pr.loadoutPerkEquipped
+         }), (0, lr.jsx)("p", {
+           className: "BoardDescription",
+           children: pr.loadoutPerkDescription
+         }), (0, lr.jsxs)("div", {
+           ref: kr("act", br),
+           className: "BoardActions",
+           children: [!pr.loadoutPerkOwned && (0, lr.jsxs)("div", {
+             className: "LoadoutBuy",
+             children: [(0, lr.jsx)(EL, {
+               cost: pr.loadoutPerkCost,
+ ... (24 more added lines; see GitHub link above)
```

#### 95. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5859-L5861` → after: `L1137-L1141`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1137-L1141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1137-L1141) · [Before (L5859-L5861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5859-L5861)

```diff
-         view: Me,
-         gold: Pe,
-         controller: Be
+         icon: Lr,
+         name: tr,
+         status: pr,
+         locked: sr,
+         equipped: Kr
```

#### 96. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5865` → after: `L1145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1145) · [Before (L5865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5865)

```diff
-       } = (0, Xe.A)(), Ee = Me.selected, Ne = Me.deals[Ee], [Qe, , Fe] = Ne, ge = aE(Me, Ee), Ue = Fe > Pe;
+       } = (0, Nr.z)();
```

#### 97. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5868-L5871` → after: `L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1148) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1148) · [Before (L5868-L5871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5868-L5871)

```diff
-           item: Qe
-         }),
-         name: (0, ve.jsx)(AE, {
-           deal: Ne
+           itemName: Lr
```

#### 98. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5873-L5899` → after: `L1150-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1150-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1150-L1158) · [Before (L5873-L5899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5873-L5899)

```diff
-         badges: (0, ve.jsx)(oE, {
-           state: ge
-         }),
-         children: [(0, ve.jsx)("dl", {
-           className: "GreenvilleBoardFacts",
-           children: (0, ve.jsxs)("div", {
-             children: [(0, ve.jsx)("dt", {
-               children: fe("greenvilleGame:smugglerPrice")
-             }), (0, ve.jsx)("dd", {
-               children: (0, ve.jsx)(hM, {
-                 amount: Fe,
-                 Gg: "forSale" === ge ? Pe : void 0
-               })
-             })]
-           })
-         }), (0, ve.jsxs)("div", {
- ... (11 more removed lines; see GitHub link above)
+         name: tr,
+         children: [null !== pr && (0, lr.jsx)("span", {
+           className: Sr()("LoadoutStatusText", {
+             Locked: sr
+           }),
+           children: pr
+         }), Kr && (0, lr.jsx)("span", {
+           className: "BoardBadge",
+           children: Cr(`${fr}:loadoutEquippedBadge`)
```

#### 99. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5909-L5923` → after: `L1168-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1168-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1168-L1176) · [Before (L5909-L5923)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5909-L5923)

```diff
-       const Be = (0, De.i)(IE, Pe.getView()),
-         fe = fM(),
-         {
-           t: Ee
-         } = (0, Xe.A)(),
-         Ne = (0, vE.b)(nE, Be.rotatesAtMs, Be.open);
-       return 0 === Be.deals.length ? null : (0, ve.jsxs)(vM, {
-         open: Be.open,
-         onDismiss: Pe.dismiss,
-         title: Ee("greenvilleGame:smugglerTitle"),
-         className: "GreenvilleSmugglerBoard",
-         headerExtra: (0, ve.jsx)(eP, {
-           children: (0, ve.jsx)("span", {
-             className: "GreenvilleBoardLevel",
-             children: Ne
+       const pr = Lr.loadout;
+       if ("loadoutPerks" === Lr.slot) {
+         const rr = pr.loadoutPerks.find((rr => rr.loadoutPerkId === Lr.selectedId));
+         return (0, lr.jsx)("section", {
+           className: "BoardDetail",
+           children: rr && (0, lr.jsx)(DL, {
+             view: Lr,
+             controller: tr,
+             perk: rr
```

#### 100. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5925-L5958` → after: `L1178-L1184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1178-L1184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1178-L1184) · [Before (L5925-L5958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5925-L5958)

```diff
-         }),
-         status: {
-           speaker: Ee("greenvilleGame:smugglerName"),
-           line: Ee(null !== (Me = Be.statusKey) && void 0 !== Me ? Me : "greenvilleGame:smugglerIntro")
-         },
-         children: [(0, ve.jsx)(AM, {
-           roomy: !0,
-           children: Be.deals.map(((ee, Me) => {
-             const [Ee, , Ne] = ee, Qe = aE(Be, Me);
-             return (0, ve.jsxs)(aM, {
-               icon: (0, ve.jsx)(bM, {
-                 item: Ee
-               }),
-               name: (0, ve.jsx)(AE, {
-                 deal: ee
-               }),
- ... (18 more removed lines; see GitHub link above)
+         })
+       }
+       const sr = sL(pr, Lr.slot),
+         Kr = sr.loadoutSlotOptions.find((rr => rr.loadoutOptionId === Lr.selectedId));
+       return (0, lr.jsx)("section", {
+         className: "BoardDetail",
+         children: Kr && (0, lr.jsx)(nL, {
```

#### 101. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5960-L5962` → after: `L1186-L1189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1186-L1189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1186-L1189) · [Before (L5960-L5962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5960-L5962)

```diff
-           gold: fe,
-           controller: Pe
-         })]
+           controller: tr,
+           slot: sr,
+           option: Kr
+         })
```

#### 102. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5986-L5988` → after: `L1195-L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1195) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1195-L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1195-L1196) · [Before (L5986-L5988)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5986-L5988)

```diff
-         address: Me,
-         large: Pe,
-         rootRef: Be
+         view: Lr,
+         controller: tr
```

#### 103. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L5990-L6090` → after: `L1198-L1239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1198-L1239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1198-L1239) · [Before (L5990-L6090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L5990-L6090)

```diff
-       const fe = function(ee) {
-           switch (ee.kind) {
-             case "junction":
-               return [{
-                 street: ee.along,
-                 number: null
-               }, {
-                 street: ee.cross,
-                 number: null
-               }];
-             case "plot":
-             case "tile":
-               return [{
-                 street: ee.street,
-                 number: ee.number
-               }, null];
- ... (85 more removed lines; see GitHub link above)
+       const {
+         t: pr
+       } = (0, Nr.z)(), sr = Lr.loadout, Kr = gL();
+       return (0, lr.jsxs)("nav", {
+         className: "LoadoutKit",
+         "aria-label": pr(`${fr}:loadoutKit`),
+         children: [sr.loadoutSlots.map((rr => {
+           const sr = rr.loadoutSlotOptions.find((Lr => Lr.loadoutOptionId === rr.loadoutSlotEquippedId));
+           return (0, lr.jsxs)("button", {
+             ref: Kr("section", rr.loadoutSlotKind),
+             type: "button",
+             className: Sr()("LoadoutKitSlot", {
+               Selected: Lr.slot === rr.loadoutSlotKind
+             }),
+             onClick: () => {
+               tr.selectSlot(rr.loadoutSlotKind)
+ ... (26 more added lines; see GitHub link above)
```

#### 104. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6097-L6098` → after: `L1246-L1247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1246-L1247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1246-L1247) · [Before (L6097-L6098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6097-L6098)

```diff
-         blade: Me,
-         textRef: Pe
+         view: Lr,
+         controller: tr
```

#### 105. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6100-L6110` → after: `L1249-L1271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1249-L1271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1249-L1271) · [Before (L6100-L6110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6100-L6110)

```diff
-       return (0, ve.jsxs)("span", {
-         ref: Pe,
-         className: "GreenvilleNavBladeText",
-         children: [null !== Me.number && (0, ve.jsx)("span", {
-           className: "GreenvilleNavNumber",
-           children: Me.number
-         }), (0, ve.jsxs)("span", {
-           className: "GreenvilleNavStreet",
-           children: [Me.street.shortName, " ", (0, ve.jsx)("span", {
-             className: "GreenvilleNavSuffix",
-             children: Me.street.suffix
+       const {
+         t: pr
+       } = (0, Nr.z)(), sr = Lr.loadout, Kr = sr.loadoutPerks.filter((rr => rr.loadoutPerkEquipped)), Cr = gL();
+       return (0, lr.jsxs)("button", {
+         ref: Cr("section", "loadoutPerks"),
+         type: "button",
+         className: Sr()("LoadoutKitSlot", "LoadoutPerks", {
+           Selected: "loadoutPerks" === Lr.slot
+         }),
+         onClick: () => {
+           tr.selectSlot("loadoutPerks")
+         },
+         children: [(0, lr.jsxs)("span", {
+           className: "LoadoutKitTop",
+           children: [(0, lr.jsx)("span", {
+             className: "LoadoutKitLabel",
+ ... (7 more added lines; see GitHub link above)
```

#### 106. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6142-L6143` → after: `L1301-L1309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1301-L1309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1301-L1309) · [Before (L6142-L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6142-L6143)

```diff
-         controller: Pe,
-         nav: Be
+         icon: Lr,
+         name: tr,
+         selected: pr,
+         equipped: sr,
+         locked: Kr,
+         ownedTier: Cr,
+         tiers: br,
+         buttonRef: kr,
+         onSelect: Sr
```

#### 107. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6148-L6243` → after: `L1313-L1331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1313-L1331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1313-L1331) · [Before (L6148-L6243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6148-L6243)

```diff
-       } = (0, Xe.A)(), Ee = (0, Ie.e)(), Ne = (0, Fe.useRef)(null), Qe = (0, Fe.useRef)(null), ge = (0, Fe.useRef)(null), Ue = (0, Fe.useRef)(null), Ke = (0, Fe.useRef)(null), ke = (0, Fe.useRef)(null), ie = (0, sM.h)("hiddenPlayerNames"), de = Pe.getPlace(), Oe = Be.getAddress() … [truncated]
-         if (Be) return {
-           key: "sewers",
-           name: ee("greenvilleGame:placeSewers"),
-           eyebrow: null
-         };
-         switch (Me.kind) {
-           case "hudTown":
-             return "city" !== Me.place ? {
-               key: Me.place,
-               name: ee(`greenvilleGame:${Me.place}`),
-               eyebrow: null
-             } : "tile" === Pe.kind ? {
-               key: `place|${SB[Pe.district]}`,
-               name: SB[Pe.district],
-               eyebrow: null
- ... (80 more removed lines; see GitHub link above)
+       } = (0, Nr.z)();
+       return (0, lr.jsxs)(Dr, {
+         icon: (0, lr.jsx)(Er, {
+           itemName: Lr
+         }),
+         name: tr,
+         selected: pr,
+         locked: Kr,
+         buttonRef: kr,
+         onSelect: Sr,
+         children: [sr && (0, lr.jsx)("span", {
+           className: "BoardBadge",
+           children: Rr(`${fr}:loadoutEquippedBadge`)
+         }), Kr && (0, lr.jsx)("span", {
+           className: "BoardBadge Muted",
+           children: Rr(`${fr}:loadoutLocked`)
+ ... (3 more added lines; see GitHub link above)
```

#### 108. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6250-L6254` → after: `L1338-L1339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1338-L1339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1338-L1339) · [Before (L6250-L6254)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6250-L6254)

```diff
-         title: Me,
-         tagRef: Pe,
-         job: Be,
-         home: fe,
-         sewers: Ee
+         view: Lr,
+         controller: tr
```

#### 109. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6256-L6272` → after: `L1341-L1374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1341-L1374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1341-L1374) · [Before (L6256-L6272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6256-L6272)

```diff
-       return (0, ve.jsxs)("div", {
-         ref: Pe,
-         className: Ze()("GreenvillePlaceTag", {
-           Sewers: Ee
-         }),
-         role: "status",
-         children: [null !== Me.eyebrow && (0, ve.jsx)("span", {
-           className: "GreenvillePlaceTagEyebrow",
-           children: Me.eyebrow
-         }), (0, ve.jsx)("strong", {
-           className: "GreenvillePlaceTagName",
-           children: Me.name
-         }), Be && (0, ve.jsx)(qE, {
-           job: Be
-         }), fe && (0, ve.jsx)(pE, {
-           home: fe
- ... (1 more removed lines; see GitHub link above)
+       const pr = Lr.loadout,
+         sr = gL();
+       if ("loadoutPerks" === Lr.slot) return (0, lr.jsx)("div", {
+         className: "BoardTiles",
+         children: pr.loadoutPerks.map((rr => (0, lr.jsx)(oL, {
+           icon: rr.loadoutPerkIcon,
+           name: rr.loadoutPerkName,
+           selected: Lr.selectedId === rr.loadoutPerkId,
+           equipped: rr.loadoutPerkEquipped,
+           locked: !rr.loadoutPerkOwned,
+           ownedTier: 0,
+           tiers: 0,
+           buttonRef: sr("iq", rr.loadoutPerkId),
+           onSelect: () => {
+             tr.select(rr.loadoutPerkId)
+           }
+ ... (18 more added lines; see GitHub link above)
```

#### 110. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6278` → after: `L1380`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1380) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1380) · [Before (L6278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6278)

```diff
-         job: Me
+         loadout: Lr
```

#### 111. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6280-L6321` → after: `L1382-L1387`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1382-L1387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1382-L1387) · [Before (L6280-L6321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6280-L6321)

```diff
-       const {
-         t: Pe
-       } = (0, Xe.A)(), {
-         level: Be,
-         expInto: fe,
-         expNeeded: Ee
-       } = Me, Ne = 0 === Ee;
-       return (0, ve.jsxs)("div", {
-         className: "GreenvillePlaceTagRow",
-         children: [(0, ve.jsx)("span", {
-           className: "GreenvillePlaceTagJob",
-           "aria-hidden": "true",
-           children: (0, ve.jsx)(re.d, {
-             itemName: DB[Me.job],
-             amount: 0
-           })
- ... (26 more removed lines; see GitHub link above)
+       return (0, lr.jsx)(Jr, {
+         coins: Lr.loadoutCoins,
+         children: Lr.loadoutHeldParts.filter((rr => rr.loadoutHeldPartAmount > 0)).map((rr => (0, lr.jsx)(Fr, {
+           itemName: rr.loadoutHeldPartItem,
+           amount: rr.loadoutHeldPartAmount
+         }, rr.loadoutHeldPartCurrency)))
```

#### 112. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6327` → after: `L1393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1393) · [Before (L6327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6327)

```diff
-         status: Me
+         controller: Lr
```

#### 113. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6329-L6355` → after: `L1395-L1420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1395-L1420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1395-L1420) · [Before (L6329-L6355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6329-L6355)

```diff
-       const {
-         t: Pe
-       } = (0, Xe.A)();
-       switch (Me.kind) {
-         case "hudTier":
-           return (0, ve.jsxs)("span", {
-             className: Ze()("GreenvillePlaceChip", {
-               Locked: Me.locked
-             }),
-             children: [Me.locked && (0, ve.jsx)(RM.c, {
-               name: "lock"
-             }), Pe(`greenvilleGame:${Me.tierKey}`)]
-           });
-         case "hudBay":
-           return (0, ve.jsxs)("span", {
-             className: "GreenvillePlaceChip",
- ... (11 more removed lines; see GitHub link above)
+       const tr = (0, Rr.g)(qL, Lr.getSnapshot()),
+         {
+           t: pr
+         } = (0, Nr.z)();
+       if (null === tr.loadout) return null;
+       const sr = tr.notice;
+       return (0, lr.jsx)(fL, {
+         view: tr,
+         onDismiss: Lr.dismiss,
+         children: (0, lr.jsxs)(Hr, {
+           open: tr.open,
+           onDismiss: Lr.dismiss,
+           title: pr(`${fr}:loadoutTitle`),
+           className: "ContainmentLoadoutPanel",
+           headerExtra: (0, lr.jsx)(AL, {
+             loadout: tr.loadout
+ ... (10 more added lines; see GitHub link above)
```

#### 114. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6357-L6370` → after: `L1422-L1434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1422) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1422-L1434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1422-L1434) · [Before (L6357-L6370)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6357-L6370)

```diff
-           });
-         case "hudBayEmpty":
-           return (0, ve.jsx)("span", {
-             className: "GreenvillePlaceChip",
-             children: Pe("greenvilleGame:demolitionYardIncoming")
-           });
-         case "hudFarmTier":
-           return (0, ve.jsx)("span", {
-             className: "GreenvillePlaceChip Golden",
-             children: Pe("greenvilleGame:farmGoldenChance", {
-               percent: Me.goldenPercent
-             })
-           })
-       }
+           }),
+           children: [(0, lr.jsx)(WL, {
+             view: tr,
+             controller: Lr
+           }), (0, lr.jsx)(OL, {
+             view: tr,
+             controller: Lr
+           }), (0, lr.jsx)(JL, {
+             view: tr,
+             controller: Lr
+           })]
+         })
+       })
```

#### 115. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6373-L6394` → after: `L1437-L1463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1437-L1463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1437-L1463) · [Before (L6373-L6394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6373-L6394)

```diff
-     function pE(ee) {
-       let {
-         home: Me
-       } = ee;
-       const {
-         t: Pe
-       } = (0, Xe.A)();
-       return Me.pvp || Me.parkour || !Me.visitorsAllowed ? (0, ve.jsxs)("div", {
-         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
-         children: [Me.pvp && (0, ve.jsx)("span", {
-           className: "GreenvillePlaceChip Danger",
-           children: Pe("greenvilleGame:houseChipPvp")
-         }), Me.parkour && (0, ve.jsx)("span", {
-           className: "GreenvillePlaceChip",
-           children: Pe("greenvilleGame:houseChipParkour")
-         }), !Me.visitorsAllowed && (0, ve.jsxs)("span", {
- ... (6 more removed lines; see GitHub link above)
+     function IL(rr, Lr, tr) {
+       const pr = rr.locatorEntries.find((rr => rr.locatorEntryId === tr));
+       if (!pr) return null;
+       const sr = pr.locatorEntryName;
+       if ("locatorDisarm" === Lr) return pr.locatorEntryArmed ? {
+         board: XL(rr, null),
+         notice: ML("locatorNoticeDisarmed", sr)
+       } : null;
+       if ("locatorArm" === Lr) return pr.locatorEntryOwned && !pr.locatorEntryArmed ? {
+         board: XL(rr, tr),
+         notice: ML("locatorNoticeArmed", sr)
+       } : null;
+       if (pr.locatorEntryOwned || rr.locatorCoins < pr.locatorEntryPrice) return null;
+       const Kr = XL({
+         ...rr,
+         locatorCoins: rr.locatorCoins - pr.locatorEntryPrice
+ ... (11 more added lines; see GitHub link above)
```

#### 116. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6406-L6524` → after: `L1466-L1473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1466) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1466-L1473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1466-L1473) · [Before (L6406-L6524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6406-L6524)

```diff
-     function eN(ee) {
-       return null === ee ? "" : "jobs" === ee.kind ? ee.kind : `${ee.owner}|${ee.lineKey}|${ee.action}`
-     }
-     class MN {
-       constructor(ee, Me, Pe, Be, fe, Ee) {
-         this.markers = ee, this.cU = Me, this.send = Pe, this.pacer = Be, this.celebrate = fe, this.nav = Ee, this.view = tE, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = ()  … [truncated]
-           this.press(hE)
-         }, this.goTo = ee => {
-           this.waiting = this.waiting.filter((ee => {
-             let {
-               command: Me
-             } = ee;
-             return !Me.startsWith(`${hE} `)
-           })), this.press(`${hE} ${ee}`)
-         }, this.skip = ee => {
-           this.press(`${Qe}skip ${ee}`)
- ... (103 more removed lines; see GitHub link above)
+     function XL(rr, Lr) {
+       return {
+         ...rr,
+         locatorEntries: rr.locatorEntries.map((rr => {
+           const tr = rr.locatorEntryId === Lr;
+           return rr.locatorEntryArmed === tr ? rr : {
+             ...rr,
+             locatorEntryArmed: tr
```

#### 117. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6526-L6560` → after: `L1475`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1475) · [Before (L6526-L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6526-L6560)

```diff
-           case "tutPickerClosed":
-             this.dropPickerPresses(), this.set({
-               ...this.view,
-               picker: null
-             });
-             break;
-           case "tutCelebrate":
-             this.celebrate(ee[1], ee[2]);
-             break;
-           case "tutHomeMarker":
-             this.set({
-               ...this.view,
-               homeMarker: ee[1]
-             })
-         }
-       }
- ... (19 more removed lines; see GitHub link above)
+         }))
```

#### 118. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6562-L6576` → after: `L1477-L1483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1477) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1477-L1483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1477-L1483) · [Before (L6562-L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6562-L6576)

```diff
-       setCard(ee) {
-         eN(ee) !== eN(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((ee => {
-           let {
-             picker: Me
-           } = ee;
-           return Me
-         }))), this.set({
-           ...this.view,
-           card: ee
-         });
-         const Me = this.getTarget();
-         this.nav.setGoal(Me && {
-           x: Me.x,
-           z: Me.z
-         })
+     }
+ 
+     function ML(rr, Lr) {
+       return {
+         locatorNoticeKey: rr,
+         locatorNoticeRefused: !1,
+         locatorNoticeName: Lr
```

#### 119. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6578-L6579` → after: `L1485-L1489`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1485-L1489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1485-L1489) · [Before (L6578-L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6578-L6579)

```diff
-       set(ee) {
-         this.view = ee, this.cU(ee)
+     }
+     const hL = "containmentLocatorView";
+     class mL extends LL {
+       constructor(rr, Lr, tr, pr) {
+         super(rr, Lr, tr, pr, "locator", IL), this.snapshot = this.buildSnapshot()
```

#### 120. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6581-L6588` → after: `L1491-L1492`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1491-L1492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1491-L1492) · [Before (L6581-L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6581-L6588)

```diff
-       press(ee) {
-         const Me = this.waiting.some((Me => Me.command === ee));
-         this.pressed.has(ee) || Me || (this.pressed.set(ee, setTimeout((() => {
-           this.pressed.delete(ee)
-         }), 3e3)), this.queue({
-           command: ee,
-           picker: !1
-         }))
+       messageOpens(rr) {
+         return rr.locatorMessageOpens
```

#### 121. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6590-L6592` → after: `L1494-L1495`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1494) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1494-L1495)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1494-L1495) · [Before (L6590-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6590-L6592)

```diff
-       forgetPresses() {
-         for (const ee of this.pressed.values()) clearTimeout(ee);
-         this.pressed.clear()
+       messageNotice(rr) {
+         return rr.locatorNotice
```

#### 122. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6594-L6595` → after: `L1497-L1500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1497) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1497-L1500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1497-L1500) · [Before (L6594-L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6594-L6595)

```diff
-       queue(ee) {
-         this.waiting.push(ee), this.flush()
+       openingSelection(rr) {
+         var Lr;
+         const tr = rr.locatorEntries;
+         return (null !== (Lr = tr.find((rr => rr.locatorEntryArmed))) && void 0 !== Lr ? Lr : tr[0]).locatorEntryId
```

#### 123. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6597-L6603` → after: `L1502-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1502-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1502-L1509) · [Before (L6597-L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6597-L6603)

```diff
-       dropPickerPresses() {
-         this.picks.clear(), this.waiting = this.waiting.filter((ee => {
-           let {
-             picker: Me
-           } = ee;
-           return !Me
-         })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
+       buildSnapshot() {
+         return {
+           open: this.open,
+           locators: this.board,
+           selectedId: this.selectedId,
+           pending: this.pacer.isPending(),
+           notice: this.notice
+         }
```

#### 124. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6606-L6608` → after: `L1512-L1521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1512-L1521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1512-L1521) · [Before (L6606-L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6606-L6608)

```diff
-     const PN = "GreenvilleHousePickerTitle";
- 
-     function BN() {}
+     const GL = {
+         locatorContained: `${fr}:locatorFlavourContained`,
+         locatorEncountered: `${fr}:locatorFlavourEncountered`,
+         locatorUnseen: `${fr}:locatorFlavourUnseen`
+       },
+       QL = {
+         codexAnyDifficulty: null,
+         codexNormalOnly: `${fr}:locatorAttunedNormal`,
+         codexHardOnly: `${fr}:locatorAttunedHard`
+       };
```

#### 125. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6610-L6631` → after: `L1523-L1534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1523) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1523-L1534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1523-L1534) · [Before (L6610-L6631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6610-L6631)

```diff
-     function fN(ee) {
-       let {
-         controller: Me
-       } = ee;
-       (0, De.i)(cE, null);
-       const Pe = Me.getView().picker;
-       return (0, ve.jsx)(IM.c, {
-         show: null !== Pe,
-         forcePointerUnlock: null !== Pe,
-         close: BN,
-         globallyUniqueKey: "greenvilleHousePicker",
-         escDoesExit: !1,
-         closeOnPressBackground: !1,
-         padBackCloses: !1,
-         doGameplayStartStopOnShow: !0,
-         cameraKeeper: !0,
- ... (6 more removed lines; see GitHub link above)
+     function VL() {
+       return (0, lr.jsx)(lr.Fragment, {
+         children: Array.from({
+           length: 5
+         }, ((rr, Lr) => (0, lr.jsx)("span", {
+           className: "LocatorFly",
+           children: (0, lr.jsx)("img", {
+             src: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAABAAAAAICAYAAADwdn+XAAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAYElEQVR4nGNgoBboMlb5LyUjD8YgNtHyJ6/d+Q/CILa1lz9YAbo4DCDLYxjQv3gt3AYQG90AdHkUQ/qhkjAb0BURkgcDmAQMo7sSXR7deyiGoIvDvIOsGasB+ACyBmTNACS0go3ibhumAAAAAElFTkSuQmCC",
+             alt: "",
+             draggable: !1
+           })
+         }, Lr)))
```

#### 126. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6637-L6638` → after: `L1540`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1540) · [Before (L6637-L6638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6637-L6638)

```diff
-         picker: Me,
-         controller: Pe
+         entry: Lr
```

#### 127. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6642-L6688` → after: `L1544-L1551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1544) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1544-L1551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1544-L1551) · [Before (L6642-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6642-L6688)

```diff
-       } = (0, Xe.A)();
-       return (0, ve.jsxs)("section", {
-         className: "GreenvilleHousePicker",
-         role: "dialog",
-         "aria-modal": "true",
-         "aria-labelledby": PN,
-         children: [(0, ve.jsx)("h2", {
-           id: PN,
-           className: "GreenvilleHousePickerTitle",
-           children: Be("greenvilleGame:tutPickerTitle")
-         }), (0, ve.jsx)("div", {
-           className: "GreenvilleHousePickerHouses",
-           children: Me.houses.map((ee => {
-             let {
-               schemName: fe,
-               icon: Ee,
- ... (31 more removed lines; see GitHub link above)
+       } = (0, Nr.z)();
+       return Lr.locatorEntryArmed ? (0, lr.jsx)("span", {
+         className: "BoardBadge Armed",
+         children: tr(`${fr}:locatorArmedBadge`)
+       }) : Lr.locatorEntryOwned ? (0, lr.jsx)("span", {
+         className: "BoardBadge",
+         children: tr(`${fr}:locatorOwnedBadge`)
+       }) : null
```

#### 128. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6701-L6702` → after: `L1556-L1558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1556) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1556-L1558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1556-L1558) · [Before (L6701-L6702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6701-L6702)

```diff
-         controller: Me,
-         hud: Pe
+         entry: Lr,
+         coins: tr,
+         inTile: pr = !1
```

#### 129. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6704-L6714` → after: `L1560-L1564`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1560-L1564)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1560-L1564) · [Before (L6704-L6714)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6704-L6714)

```diff
-       (0, De.i)(cE, null);
-       const Be = Me.getView().card;
-       return (0, ve.jsxs)(ve.Fragment, {
-         children: ["step" === (null === Be || void 0 === Be ? void 0 : Be.kind) && (0, ve.jsx)(gN, {
-           card: Be,
-           controller: Me,
-           hud: Pe
-         }), "jobs" === (null === Be || void 0 === Be ? void 0 : Be.kind) && (0, ve.jsx)(UN, {
-           card: Be,
-           controller: Me
-         })]
+       return (0, lr.jsx)(Fr, {
+         itemName: ur,
+         amount: Lr.locatorEntryPrice,
+         QS: tr,
+         inTile: pr
```

#### 130. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6720` → after: `L1570`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1570) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1570) · [Before (L6720)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6720)

```diff
-         card: Me,
+         view: Lr,
```

#### 131. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6722` → after: `L1572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1572) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1572) · [Before (L6722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6722)

```diff
-         hud: Be
+         entry: pr
```

#### 132. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6726-L6755` → after: `L1576-L1601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1576) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1576-L1601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1576-L1601) · [Before (L6726-L6755)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6726-L6755)

```diff
-       } = (0, Xe.A)(), {
-         isTouchScreen: Ee
-       } = (0, we.o)(["isTouchScreen"]);
-       (0, De.i)(EB, null);
-       const Ne = Be.getPlace(),
-         Qe = "hudJob" === (null === Ne || void 0 === Ne ? void 0 : Ne.kind) && "quarry" === Ne.place,
-         Fe = fe(`greenvilleGame:${Me.lineKey}${Me.byDevice&&Ee?"Touch":""}`, {
-           count: (0, te.e)(Me.count),
-           goal: (0, te.e)(Me.goal),
-           target: Me.target && fe(Me.target.labelKey)
-         }),
-         ge = Me.goal > 0,
-         Ue = "go" === Me.action && (0, ve.jsxs)(uM.o, {
-           className: "GreenvilleTutorialCardGo",
-           touchPressOn: "pointerup",
-           onClick: Pe.go,
- ... (14 more removed lines; see GitHub link above)
+       } = (0, Nr.z)(), Kr = pr.locatorEntryId, Cr = Lr.locators.locatorEntries.find((rr => rr.locatorEntryArmed && rr !== pr));
+       return (0, lr.jsxs)("div", {
+         className: "BoardActions",
+         children: [pr.locatorEntryArmed && (0, lr.jsx)(Br.I, {
+           disabled: Lr.pending,
+           onClick: () => {
+             tr.act("locatorDisarm", Kr)
+           },
+           children: sr(`${fr}:locatorDisarm`)
+         }), pr.locatorEntryOwned && !pr.locatorEntryArmed && (0, lr.jsx)(Br.d, {
+           disabled: Lr.pending,
+           onClick: () => {
+             tr.act("locatorArm", Kr)
+           },
+           children: sr(`${fr}:locatorArm`)
+         }), !pr.locatorEntryOwned && (0, lr.jsxs)("div", {
+ ... (10 more added lines; see GitHub link above)
```

#### 133. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6757-L6765` → after: `L1603-L1606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1603-L1606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1603-L1606) · [Before (L6757-L6765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6757-L6765)

```diff
-         }),
-         compactAction: Ue,
-         children: [ge && (0, ve.jsx)("div", {
-           className: "GreenvilleTutorialCardBar",
-           "aria-hidden": "true",
-           children: (0, ve.jsx)("span", {
-             style: {
-               width: `${Math.min(100,100*Me.count/Me.goal)}%`
-             }
+         }), Cr && !pr.locatorEntryArmed && (0, lr.jsx)("span", {
+           className: "BoardHint",
+           children: sr(`${fr}:locatorReplacesHint`, {
+             name: Cr.locatorEntryName
```

#### 134. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6779-L6780` → after: `L1614`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1614) · [Before (L6779-L6780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6779-L6780)

```diff
-         card: Me,
-         controller: Pe
+         entry: Lr
```

#### 135. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6782-L6819` → after: `L1616-L1620`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1616-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1616-L1620) · [Before (L6782-L6819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6782-L6819)

```diff
-       const {
-         t: Be
-       } = (0, Xe.A)();
-       return (0, ve.jsxs)(kN, {
-         heading: (0, ve.jsx)("span", {
-           className: "GreenvilleTutorialCardLine",
-           children: Be("greenvilleGame:tutJobsTitle")
-         }),
-         children: [(0, ve.jsx)("ul", {
-           className: "GreenvilleTutorialCardJobs",
-           children: Me.places.map((ee => (0, ve.jsxs)("li", {
-             className: "GreenvilleTutorialCardJob",
-             children: [(0, ve.jsx)("span", {
-               className: "GreenvilleTutorialCardJobIcon",
-               "aria-hidden": "true",
-               children: (0, ve.jsx)(re.d, {
- ... (22 more removed lines; see GitHub link above)
+       return "locatorUnseen" === Lr.locatorEntryStanding ? (0, lr.jsx)(Er, {
+         itemName: "Compass"
+       }) : (0, lr.jsx)(Yr, {
+         anomalyId: Lr.locatorEntryId,
+         caught: "locatorContained" === Lr.locatorEntryStanding
```

#### 136. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6825-L6826` → after: `L1626-L1628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1626-L1628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1626-L1628) · [Before (L6825-L6826)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6825-L6826)

```diff
-         owner: Me,
-         controller: Pe
+         view: Lr,
+         controller: tr,
+         entry: pr
```

#### 137. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6830-L6837` → after: `L1632-L1663`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1632) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1632-L1663)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1632-L1663) · [Before (L6830-L6837)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6830-L6837)

```diff
-       } = (0, Xe.A)();
-       return (0, ve.jsx)(uM.k, {
-         className: "GreenvilleTutorialCardSkip",
-         touchPressOn: "pointerup",
-         onClick: () => {
-           Pe.skip(Me)
-         },
-         children: Be("guide" === Me ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
+       } = (0, Nr.z)(), Kr = QL[pr.locatorEntryDifficulty];
+       return (0, lr.jsxs)("section", {
+         className: "BoardDetail",
+         children: [(0, lr.jsxs)("div", {
+           className: Sr()("LocatorLabel", {
+             Armed: pr.locatorEntryArmed
+           }),
+           children: [(0, lr.jsx)(Tr, {
+             icon: (0, lr.jsx)(Lt, {
+               entry: pr
+             }),
+             name: sr(`${fr}:locatorName`, {
+               name: pr.locatorEntryName
+             }),
+             children: (0, lr.jsx)(zL, {
+               entry: pr
+ ... (16 more added lines; see GitHub link above)
```

#### 138. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6843-L6845` → after: `L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1669) · [Before (L6843-L6845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6843-L6845)

```diff
-         heading: Me,
-         compactAction: Pe,
-         children: Be
+         controller: Lr
```

#### 139. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6847-L6852` → after: `L1671-L1686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1671-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1671-L1686) · [Before (L6847-L6852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6847-L6852)

```diff
-       const fe = (0, NN.h)(),
-         [Ee, Ne] = (0, Fe.useState)(!1),
-         Qe = fe && !Ee;
-       return (0, ve.jsxs)("div", {
-         className: Ze()("GreenvilleTrackerCard GreenvilleTutorialCard", {
-           Compact: Qe
+       const tr = (0, Rr.g)(hL, Lr.getSnapshot()),
+         {
+           t: pr
+         } = (0, Nr.z)(),
+         sr = tr.locators;
+       if (null === sr) return null;
+       const Kr = sr.locatorEntries.find((rr => rr.locatorEntryId === tr.selectedId)),
+         Cr = tr.notice;
+       return (0, lr.jsxs)(Hr, {
+         open: tr.open,
+         onDismiss: Lr.dismiss,
+         title: pr(`${fr}:locatorTitle`),
+         className: "ContainmentLocatorPanel",
+         decor: (0, lr.jsx)(VL, {}),
+         headerExtra: (0, lr.jsx)(Jr, {
+           coins: sr.locatorCoins
```

#### 140. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6854-L6866` → after: `L1688-L1717`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1688) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1688-L1717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1688-L1717) · [Before (L6854-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6854-L6866)

```diff
-         children: [(0, ve.jsxs)("div", {
-           className: "GreenvilleTutorialCardHead",
-           children: [fe && (0, ve.jsxs)("button", {
-             type: "button",
-             className: "GreenvilleTutorialCardToggle",
-             "aria-expanded": Ee,
-             ...(0, UE.d)((() => {
-               Ne(!Ee)
-             }), "pointerup"),
-             children: [Me, (0, ve.jsx)("span", {
-               className: "GreenvilleTutorialCardChevron",
-               "aria-hidden": "true",
-               children: Ee ? "\u25b4" : "\u25be"
+         statusRefused: null === Cr || void 0 === Cr ? void 0 : Cr.locatorNoticeRefused,
+         status: (0, lr.jsxs)(lr.Fragment, {
+           children: [(0, lr.jsx)("span", {
+             className: "LocatorKeeperBadge",
+             children: pr(`${fr}:locatorKeeperName`)
+           }), null !== Cr && pr(`${fr}:${Cr.locatorNoticeKey}`, {
+             name: Cr.locatorNoticeName
+           })]
+         }),
+         children: [(0, lr.jsx)("div", {
+           className: "BoardTiles",
+           children: sr.locatorEntries.map((rr => (0, lr.jsxs)(Dr, {
+             icon: (0, lr.jsx)(Lt, {
+               entry: rr
+             }),
+             name: rr.locatorEntryName,
+ ... (14 more added lines; see GitHub link above)
```

#### 141. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6868-L6869` → after: `L1719-L1724`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1719-L1724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1719-L1724) · [Before (L6868-L6869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6868-L6869)

```diff
-           }), !fe && Me, Qe && Pe]
-         }), !Qe && Be]
+           }, rr.locatorEntryId)))
+         }), (0, lr.jsx)(tt, {
+           view: tr,
+           controller: Lr,
+           entry: Kr
+         })]
```

#### 142. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6875` → after: `L1730-L1732`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1730-L1732)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1730-L1732) · [Before (L6875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6875)

```diff
-         controller: Me
+         loadout: Lr,
+         codex: tr,
+         locator: pr
```

#### 143. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6877-L6902` → after: `L1734-L1740`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1734) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1734-L1740)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1734-L1740) · [Before (L6877-L6902)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6877-L6902)

```diff
-       (0, De.i)(cE, null), (0, De.i)(yf, null);
-       const {
-         isTouchScreen: Pe
-       } = (0, we.o)(["isTouchScreen"]), {
-         t: Be
-       } = (0, Xe.A)(), fe = Me.getTarget(), Ee = Me.getShownHome();
-       return null === fe && null === Ee ? null : (0, ve.jsxs)("div", {
-         className: "GreenvilleMarketWaypoints",
-         children: [null !== fe && (0, ve.jsx)(Mf, {
-           bind: Me.markers.bindMarker(jE),
-           house: !0,
-           label: Be(fe.labelKey),
-           extra: Pe && (0, ve.jsx)(RM.c, {
-             name: "hand-back-point-up",
-             className: "SmallTextBold TouchTutorialIcon GreenvilleTutorialHand"
-           }),
- ... (10 more removed lines; see GitHub link above)
+       return (0, lr.jsxs)(lr.Fragment, {
+         children: [(0, lr.jsx)(dL, {
+           controller: Lr
+         }), (0, lr.jsx)(zr, {
+           controller: tr
+         }), (0, lr.jsx)(pt, {
+           controller: pr
```

#### 144. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6906-L6922` → after: `L1744-L1800`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1744) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1744-L1800)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1744-L1800) · [Before (L6906-L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6906-L6922)

```diff
-     const dN = function(ee, Me, Pe, fe) {
-       let Ee, {
-         localPlayerId: Ne
-       } = fe;
-       const Qe = new XB((ee => {
-           ge.i.cU(JB, ee)
-         })),
-         me = new Re((ee => {
-           ge.i.cU(Oe, ee)
-         }), Qe.holdFor),
-         ue = {
-           onGain: () => {
-             Ee.playSound(Ne, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
-           },
-           onCoinLanded: (ee, Me) => {
-             Ee.playSound(Ne, "pickUp", .3, 1 + .5 * ee / Math.max(1, Me - 1))
- ... (1 more removed lines; see GitHub link above)
+     var Kt = tr(40872);
+     class Ct {
+       constructor(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
+         this.sendCommand = rr, this.budget = void 0, this.awaitingReply = !1, this.replyTimer = null, this.listeners = new Set, this.budget = new Kt.c({
+           spacingMs: 0,
+           now: Lr
+         }), this.budget.subscribe((() => {
+           this.notify()
+         }))
+       }
+       isPending() {
+         return this.awaitingReply || this.budget.isPacing()
+       }
+       send(rr, Lr) {
+         return !this.isPending() && (this.awaitingReply = !0, this.replyTimer = setTimeout((() => {
+ ... (41 more added lines; see GitHub link above)
```

#### 145. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6924-L6931` → after: `L1802-L1803`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1802) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1802-L1803)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1802-L1803) · [Before (L6924-L6931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6924-L6931)

```diff
-         Ze = [],
-         Se = {
-           open: ee => {
-             for (const Me of Ze) Me !== ee && Me.onMenuClosed();
-             (0, ie.I)()
-           },
-           close: ie.n,
-           dismiss: ie.r
+         Nr = rr => {
+           rr && (0, br.l)()
```

#### 146. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6940-L6964` → after: `L1806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1806) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1806) · [Before (L6940-L6964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6940-L6964)

```diff
-           ge.i.cU(dM, ee)
-         }), Se, (ee => {
-           Ee.sendCommand(`demolition pick ${ee}`)
-         }), re),
-         be = new LM((ee => {
-           ge.i.cU(VM, ee)
-         }), Se, (ee => {
-           Ee.sendCommand(`garage pick ${ee}`)
-         }), re),
-         ve = new TB((ee => {
-           ge.i.cU(WB, ee)
-         })),
-         ne = new QB((ee => {
-           ge.i.cU(EB, ee)
-         }), (ee => {
-           ge.i.cU(NB, ee)
- ... (9 more removed lines; see GitHub link above)
+           rr.sendCommand(Lr)
```

#### 147. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6967-L6977` → after: `L1809-L1810`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1809) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1809-L1810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1809-L1810) · [Before (L6967-L6977)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6967-L6977)

```diff
-           ge.i.cU(Ef, ee)
-         }), Se, Ae);
-       let oe = null,
-         we = null;
-       const Je = new cM((ee => {
-           ge.i.cU(zM, ee)
-         }), (ee => {
-           ge.i.cU(pM, ee)
-         }), Se, (ee => {
-           Ee.sendCommand(ee)
-         }), re),
+           Cr.l.qN(qL, rr, !0)
+         }), Rr, Nr, yr),
```

#### 148. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6979-L6984` → after: `L1812-L1813`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1812) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1812-L1813)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1812-L1813) · [Before (L6979-L6984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6979-L6984)

```diff
-           ge.i.cU(lP, ee)
-         }), (ee => {
-           ge.i.cU(GP, ee)
-         }), Se, (ee => {
-           Ee.sendCommand(ee)
-         }), re),
+           Cr.l.qN(Pr, rr, !0)
+         }), Rr, Nr),
```

#### 149. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6986-L6995` → after: `L1815-L1817`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1815) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1815-L1817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1815-L1817) · [Before (L6986-L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6986-L6995)

```diff
-           ge.i.cU(IE, ee)
-         }), Se, ((ee, Me) => {
-           Ee.sendCommand(`smuggle ${ee} ${Me}`)
-         }), re, (() => {
-           (0, Ke.d)(Ee, Ne)
-         }));
-       Ze.push(Ie, De, be, Je, Xe, le, ae);
-       let Ge = null,
-         Ve = null,
-         ye = null;
+           Cr.l.qN(hL, rr, !0)
+         }), Rr, Nr, yr);
+       Sr.push(qr, Br, ar);
```

#### 150. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L6998-L7054` → after: `L1820-L1825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1820-L1825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1820-L1825) · [Before (L6998-L7054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L6998-L7054)

```diff
-           Ee = ee, Ae.start(ee), oe = new ff(ve), we = new MN(new de.d(Bf, "greenvilleGame:marketDistance"), (ee => {
-             ge.i.cU(cE, ee)
-           }), (Me => {
-             ee.sendCommand(Me)
-           }), re, Qe.celebrate, Ae), Ge = (0, ie.S)((0, Fe.createElement)(Fe.Fragment, null, (0, Fe.createElement)(ce, {
-             controller: me
-           }), (0, Fe.createElement)(yB, {
-             controller: Qe
-           }), (0, Fe.createElement)(tB, {
-             market: ve,
-             markers: oe
-           }), (0, Fe.createElement)(iN, {
-             controller: we
-           }), (0, Fe.createElement)(fN, {
-             controller: we
-           }), (0, Fe.createElement)(qB, {
- ... (41 more removed lines; see GitHub link above)
+           rr = Lr, tr = (0, br.P)(null, {
+             content: (0, pr.createElement)(st, {
+               loadout: qr,
+               codex: Br,
+               locator: ar
+             }),
```

#### 151. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L7056` → after: `L1827`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1827) · [Before (L7056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L7056)

```diff
-               for (const ee of Ze) ee.onMenuClosed()
+               for (const rr of Sr) rr.close()
```

#### 152. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L7058-L7067` → after: `L1829`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1829) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1829) · [Before (L7058-L7067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L7058-L7067)

```diff
-           }), Ve = (0, ie.N)(ae.open), ye = (0, ke.v)({
-             id: "greenvilleMap",
-             labelKey: "greenvilleGame:map",
-             icon: {
-               kind: "item",
-               name: "Compass"
-             },
-             panel: !0,
-             onClick: ae.open
-           })
+           }), kr = (0, Kr.e)(St)
```

#### 153. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L7069-L7070` → after: `L1831-L1832`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1831) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1831-L1832)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1831-L1832) · [Before (L7069-L7070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L7069-L7070)

```diff
-         onClose: () => {
-           Ge(), Ve(), ye(), Ae.dispose(), Qe.dispose(), me.dispose(), Ie.dropPresses(), De.dropPresses(), be.dropPresses(), oe.waypoints.dispose(), Je.dropPresses(), Xe.dropPresses(), we.dispose(), le.dropPresses(), re.dispose()
+         onReceivedMessageFromServer: (rr, Lr) => {
+           "containmentLoadout" === rr ? qr.WN(Lr) : "containmentLoadoutClose" === rr ? qr.isOpen() && (qr.close(), (0, br.i)()) : "containmentCodex" === rr ? Br.WN(Lr) : "containmentLocator" === rr && ar.WN(Lr)
```

#### 154. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L7072-L7074` → after: `L1834-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1834) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1834-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1834-L1835) · [Before (L7072-L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L7072-L7074)

```diff
-         onAfterRender: (ee, Me) => {
-           const Pe = Ee.getPositionView(Ne);
-           oe.frame(Me, Pe), we.frame(Me, Pe), Ae.frame(Me, Pe, Ee.isLocalPlayerInVehicle())
+         ON: () => {
+           Lr || sr.d.get("loadingOverlayVisible") || (Lr = !0, rr.sendCommand("containmentEntered"))
```

#### 155. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L7076-L7077` → after: `L1837-L1841`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1837) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1837-L1841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1837-L1841) · [Before (L7076-L7077)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L7076-L7077)

```diff
-         onReceivedMessageFromServer: (ee, Me) => {
-           "greenvilleBackpack" === ee ? me.ZK(Me) : "greenvilleOreBuyer" === ee ? Ie.ZK(Me) : "greenvilleLumberMill" === ee ? Je.ZK(Me) : "greenvilleDemolition" === ee ? De.ZK(Me) : "greenvilleGarage" === ee ? be.ZK(Me) : "greenvilleFarmBoard" === ee ? Xe.ZK(Me) : "greenvilleSmug … [truncated]
+         onClose: () => {
+           var rr, Lr;
+           null === (rr = tr) || void 0 === rr || rr(), tr = null, null === (Lr = kr) || void 0 === Lr || Lr(), kr = null;
+           for (const tr of Sr) tr.dispose();
+           yr.dispose()
```

#### 156. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L7082` → after: `L1846-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1846) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1846-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1846-L1871) · [Before (L7082)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L7082)

```diff
-   42137: (ee, Me, Pe) => {
+   41792: (rr, Lr, tr) => {
+     var pr = {
+       "./breach-zero-uncaught.webp": 41797,
+       "./breach-zero.webp": 41804,
+       "./brood-father-uncaught.webp": 41813,
+       "./brood-father.webp": 41816,
+       "./carousel-uncaught.webp": 41823,
+       "./carousel.webp": 41826,
+       "./deadlock-uncaught.webp": 41831,
+       "./deadlock.webp": 41836,
+       "./doom-warlord-uncaught.webp": 41843,
+       "./doom-warlord.webp": 41847,
+       "./frost-revenant-uncaught.webp": 41855,
+       "./frost-revenant.webp": 41862,
+       "./hollow-choir-uncaught.webp": 41869,
+       "./hollow-choir.webp": 41878,
+ ... (10 more added lines; see GitHub link above)
```

#### 157. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L7084` → after: `L1873-L1874`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1873-L1874)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1873-L1874) · [Before (L7084)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L7084)

```diff
-       return document.querySelector(`.HotBar [data-inven-idx="${ee}"]`)
+       var Lr = Kr(rr);
+       return tr(Lr)
```

#### 158. `bundles/bloxd.io/chunks/js/238.js` (Changed code · before: `L7086-L7127` → after: `L1876-L1880`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bfR1876) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-189fdd08ba3f2524361cee8d275bffb2264df126076f837a116e0b71a7a405bf) · [After (L1876-L1880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/238.js#L1876-L1880) · [Before (L7086-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/238.js#L7086-L7127)

```diff
-     Pe.d(Me, {
-       e: () => Be
-     })
-   },
-   42152: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Qe,
-       h: () => Ne
-     });
-     var Be = Pe(10699);
-     const fe = {
-         Water: [63, 118, 228],
-         Lava: [232, 110, 30]
-       },
-       Ee = [150, 150, 150],
-       Ne = -2147483648;
- ... (26 more removed lines; see GitHub link above)
+ 
+     function Kr(rr) {
+       if (!tr.o(pr, rr)) {
+         var Lr = new Error("Cannot find module '" + rr + "'");
+         throw Lr.code = "MODULE_NOT_FOUND", Lr
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/239.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/239.js` (77 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f)

#### 1. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L2)

```diff
- export const ids = [239, 261];
+ export const ids = [239];
```

#### 2. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L4-L10` → after: `L4-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L4-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L4-L78) · [Before (L4-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L4-L10)

```diff
-   38414: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       capturePreviewPicture: () => Te,
-       holdPreviewsLow: () => Ne.c,
-       openLiveFigure: () => Ye,
-       pageRenderBackend: () => le.C,
-       rasterNametag: () => ze
+   35981: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       c: () => sr,
+       g: () => Cr,
+       k: () => Kr
+     });
+     var pr = tr(72);
+     const sr = new class {
+       constructor() {
+         this.inFlight = new Map, this.landings = new Map, this.listeners = new Set
+       }
+       getInFlight(rr) {
+         var Lr;
+         return null !== (Lr = this.inFlight.get(rr)) && void 0 !== Lr ? Lr : 0
+       }
+       setInFlight(rr, Lr) {
+ ... (59 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L12-L25` → after: `L80-L184`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR80) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L80-L184)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L80-L184) · [Before (L12-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L12-L25)

```diff
-     var Be = Pe(1408),
-       fe = Pe(3738),
-       Ee = Pe(36198),
-       Ne = Pe(38421),
-       Qe = Pe(38424),
-       Fe = Pe(36176),
-       ge = Pe(38428),
-       Ue = Pe(38531),
-       Ke = Pe(4906);
-     var ke = Pe(4921);
-     var ie = Pe(4911);
-     const de = new(Pe(38566).c)(new URL(Pe.p + Pe.u(42), Pe.b), {
-       name: "figurePictureWorker",
-       type: "module"
+     var pr = tr(38899),
+       sr = tr(1317),
+       Kr = tr(1389),
+       Cr = tr(40768),
+       br = tr(40825);
+     class kr {
+       constructor(rr, Lr) {
+         var tr;
+         this.classes = rr, this.distanceKey = Lr, this.markers = new Map, this.refs = new Map, this.viewport = {
+           width: window.innerWidth,
+           height: window.innerHeight
+         }, this.render = null, this.oB = !1, this.vx = () => {
+           this.viewport = {
+             width: window.innerWidth,
+             height: window.innerHeight
+           }
+ ... (89 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L27-L34` → after: `L186-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR186) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L186-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L186-L328) · [Before (L27-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L27-L34)

```diff
-     var me = Pe(1924),
-       Oe = Pe(105);
-     const Re = 3e4,
-       ue = 1e4;
-     let Ze = null,
-       Se = !1,
-       re = 0;
-     const Ie = new Map;
+     const pr = "ore sell",
+       sr = "lumber ",
+       Kr = "farm ",
+       Cr = ["market", "demolition", "mining", "woodcutting", "farming"],
+       br = "tutorial ";
+     var kr = tr(72),
+       Sr = tr(33),
+       Rr = tr(40872),
+       Nr = tr(40998),
+       yr = tr(3677),
+       qr = tr(3672),
+       Br = tr(41949),
+       ar = tr(4648);
+     const er = "greenvilleBackpackView";
+     class Zr {
+       constructor(rr, Lr) {
+ ... (127 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L37` → after: `L331-L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L331-L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L331-L388) · [Before (L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L37)

```diff
-       return !Se && "undefined" !== typeof Worker && "undefined" !== typeof OffscreenCanvas && "function" === typeof OffscreenCanvas.prototype.convertToBlob && "function" === typeof createImageBitmap && "undefined" !== typeof FileReader && !(0, Oe.isWebKit)()
+       const rr = new Image;
+       rr.src = lr, rr.decode().catch((rr => {
+         console.error("[greenville] backpack art failed to load", rr)
+       }))
+     }
+     const Er = (0, kr.memo)((function(rr) {
+       let {
+         item: Lr,
+         below: tr,
+         share: pr
+       } = rr;
+       return (0, fr.jsx)("div", {
+         className: "GreenvilleBackpackOre",
+         style: {
+           bottom: `calc(var(--rise) * ${tr})`,
+           height: `calc(var(--rise) * ${pr} + var(--slant))`
+ ... (42 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L41-L46` → after: `L392-L890`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR392) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L392-L890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L392-L890) · [Before (L41-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L41-L46)

```diff
-       var Me;
-       Se || console.warn(`[loading-character] pictures are taken on the page, as their worker ${ee}`), Se = !0, null === (Me = Ze) || void 0 === Me || Me.then((ee => {
-         ee.terminate()
-       }), (() => {})), Ze = null;
-       for (const Pe of Ie.values()) Pe("failed");
-       Ie.clear()
+       let {
+         view: Lr,
+         bursting: tr,
+         bagRef: pr,
+         cornerBag: sr,
+         leftFrom: Kr
+       } = rr;
+       const {
+         t: Cr
+       } = (0, nr.z)(), {
+         isTouchScreen: br
+       } = (0, Fr.q)(["isTouchScreen"]), Sr = (0, kr.useRef)(null), Rr = (0, kr.useRef)(tr).current;
+       return (0, kr.useLayoutEffect)((() => {
+         const rr = Sr.current,
+           Lr = Rr || (0, ar.e)() ? null : Tr(rr, sr.current.getBoundingClientRect());
+         return () => {
+ ... (483 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L50-L55` → after: `L899-L5048`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR899) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L899-L5048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L899-L5048) · [Before (L50-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L50-L55)

```diff
-       return Ze ??= (async () => {
-         const ee = await async function() {
-           return await de.ready(), de.start()
-         }(), Me = new Promise(((Me, Pe) => {
-           ee.onmessage = Pe => {
-             var Be;
+       var rr, Lr;
+       return null !== (rr = null === (Lr = (0, rL.g)("currencyAmounts")) || void 0 === Lr ? void 0 : Lr[tL].amount) && void 0 !== rr ? rr : 0
+     }
+     const KL = [{
+         transform: "scale(1.18)"
+       }, {
+         transform: "scale(1)"
+       }],
+       CL = [{
+         transform: "scale(1)",
+         filter: "brightness(1)"
+       }, {
+         transform: "scale(1.3)",
+         filter: "brightness(1.5)",
+         offset: .3
+       }, {
+ ... (4134 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L57` → after: `L5050-L5051`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5050) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5050-L5051)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5050-L5051) · [Before (L57)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L57)

```diff
-               data: fe
+               chunk: tr,
+               facing: pr
```

#### 9. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L59-L63` → after: `L5053-L5132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5053) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5053-L5132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5053-L5132) · [Before (L59-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L59-L63)

```diff
-             "started" !== fe.type ? "failed" !== fe.type ? (null === (Be = Ie.get(fe.id)) || void 0 === Be || Be(fe.url), Ie.delete(fe.id)) : be(`failed a picture (${fe.message})`) : Me(ee)
-           }, ee.onerror = ee => {
-             ee.preventDefault();
-             const Me = ee.message || "its script did not load or run";
-             be(`stopped (${Me})`), Pe(new Error(Me))
+             return {
+               plotId: Lr + 1,
+               chunkX: tr[0] - sr / yp.i.EN,
+               chunkZ: tr[2] - sr / yp.i.EN,
+               facing: pr,
+               state: "vacant",
+               mine: !1
+             }
+           })),
+           animate: !1
+         }
+       }
+       start(rr) {
+         this.terrain = new Ds(rr, this.map, this.plots.plots)
+       }
+       dispose() {
+ ... (64 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L65-L69` → after: `L5134-L5191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5134-L5191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5134-L5191) · [Before (L65-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L65-L69)

```diff
-         }));
-         return (0, me.n)(Me, Re, `did not start in ${Re/1e3} s`).catch((Me => {
-           throw ee.terminate(), Me
-         }))
-       })(), Ze
+         })), this.publishMarkers(this.markers)
+       }
+       setFullMapOpen(rr) {
+         rr !== this.fullMapOpen && (this.fullMapOpen = rr, this.fullMapZoom = Es.e, this.placeTerrain())
+       }
+       setFullMapZoom(rr) {
+         this.fullMapZoom = rr
+       }
+       frame(rr, Lr, tr) {
+         if (!Lr) return;
+         const pr = Math.floor(Lr[0]),
+           sr = Math.floor(Lr[1]),
+           Kr = Math.floor(Lr[2]),
+           {
+             origin: Cr,
+             size: br
+ ... (42 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L71` → after: `L5193-L5251`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5193-L5251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5193-L5251) · [Before (L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L71)

```diff
-     const ne = 480,
+     const Xs = vp / yp.i.EN,
+       Ms = `matrix(-1 0 0 1 ${Xs} 0)`,
+       hs = .08,
+       ms = [{
+         transform: "scaleY(0)"
+       }, {
+         transform: "scaleY(1)"
+       }],
+       Gs = [{
+         opacity: 1
+       }, {
+         opacity: 0
+       }],
+       Qs = {
+         quarry: lp.mining,
+         industry: lp.demolition,
+ ... (43 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L73-L76` → after: `L5253-L5256`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5253-L5256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5253-L5256) · [Before (L73-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L73-L76)

```diff
-         page: "bloxd-figure-picture-page",
-         snapshot: "bloxd-figure-picture-snapshot",
-         worker: "bloxd-figure-picture-worker",
-         keep: "bloxd-figure-picture-keep"
+         "--greenville-sewers-fog": 32 / (2 * vp) * 100 + "%"
+       },
+       pK = {
+         "--greenville-map-tile": 2 / Xs * 100 + "cqw"
```

#### 13. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L80-L85` → after: `L5260-L5263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5260) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5260-L5263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5260-L5263) · [Before (L80-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L80-L85)

```diff
-       try {
-         performance.measure(ee, {
-           start: Me,
-           end: performance.now()
-         })
-       } catch {}
+       return {
+         left: (Xs - rr) / Xs * 100 + "%",
+         top: Lr / Xs * 100 + "%"
+       }
```

#### 14. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L89-L93` → after: `L5267-L5283`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5267-L5283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5267-L5283) · [Before (L89-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L89-L93)

```diff
-       const Me = Math.min(ee.width, Math.round(ee.height * Ke.d));
-       return {
-         canvas: ee,
-         x: Math.round((ee.width - Me) / 2),
-         width: Me
+       let {
+         axis: Lr,
+         line: tr
+       } = rr;
+       const pr = .3,
+         sr = 3 * tr + pr,
+         Kr = Xs - .6;
+       return "eastWest" === Lr ? {
+         x: pr,
+         y: sr,
+         width: Kr,
+         height: .4
+       } : {
+         x: sr,
+         y: pr,
+         width: .4,
+ ... (1 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L97-L119` → after: `L5287-L5375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5287-L5375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5287-L5375) · [Before (L97-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L97-L119)

```diff
-     function we(ee, Me, Pe, Be) {
-       return new Promise((fe => {
-         let Ee = !1;
-         const Qe = Be => {
-           (0, Ne.b)((() => {
-             if (!Me() || !ee.isConnected) return void fe();
-             const Ne = oe(ee),
-               Fe = Je(Ne);
-             if (null === Fe) return void fe();
-             const ge = Pe.wanted(Fe.height);
-             if ("take" !== ge) return "hU" === ge && Pe.hU(), void fe();
-             const Ue = (0, ie.v)(),
-               Ke = () => {
-                 Be > 1 && Me() ? Qe(Be - 1) : fe()
-               },
-               ke = ee => {
- ... (7 more removed lines; see GitHub link above)
+     function CK(rr) {
+       let {
+         controller: Lr,
+         full: tr = !1
+       } = rr;
+       const pr = tr ? Lr.fullMap : Lr.minimap;
+       (0, cr.g)(Os, null), (0, cr.g)(os, null);
+       const sr = Lr.isInSewers(),
+         {
+           plots: Kr,
+           animate: Cr
+         } = Lr.getPlots(),
+         {
+           city: br
+         } = Lr.map;
+       return (0, fr.jsxs)("div", {
+ ... (73 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L121` → after: `L5377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5377) · [Before (L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L121)

```diff
-                   width: fe
+                   z: pr
```

#### 17. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L123-L194` → after: `L5379-L5454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5379-L5454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5379-L5454) · [Before (L123-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L123-L194)

```diff
-                 try {
-                   if ((0, Oe.isBlink)()) {
-                     const ee = {
-                       resizeWidth: Me.width,
-                       resizeHeight: Me.height,
-                       resizeQuality: "low"
-                     };
-                     return createImageBitmap(Pe, Be, 0, fe, Pe.height, ee).then((ee => ({
-                       bitmap: ee,
-                       crop: {
-                         x: 0,
-                         width: ee.width
-                       }
-                     })))
-                   }
-                   return createImageBitmap(Pe).then((ee => ({
- ... (56 more removed lines; see GitHub link above)
+                 const sr = Qs[Lr.district];
+                 return sr && (0, fr.jsx)("span", {
+                   className: "GreenvilleNavPin GreenvilleNavLandmark",
+                   style: sK(tr + 1, pr + 1),
+                   children: (0, fr.jsx)(jr.b, {
+                     itemName: sr,
+                     amount: 0
+                   })
+                 }, Lr.district)
+               })), tr && (0, fr.jsx)(bK, {}), (0, fr.jsx)(kK, {
+                 controller: Lr
+               })]
+             }), (0, fr.jsxs)("div", {
+               className: "GreenvilleNavArrowTrack",
+               ref: pr.mountArrow,
+               children: [sr && (0, fr.jsx)("div", {
+ ... (60 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L199-L200` → after: `L5459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5459) · [Before (L199-L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L199-L200)

```diff
-         canvas: Me,
-         width: Pe
+         controller: Lr
```

#### 19. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L202-L207` → after: `L5461-L5472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5461-L5472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5461-L5472) · [Before (L202-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L202-L207)

```diff
-       if (0 === Pe || 0 === Me.height) return null;
-       const Be = Math.min(1, ne / Me.height);
-       return {
-         width: Math.max(1, Math.round(Pe * Be)),
-         height: Math.max(1, Math.round(Me.height * Be))
-       }
+       return (0, cr.g)(As, null), (0, fr.jsx)(fr.Fragment, {
+         children: Lr.getMarkers().map(((rr, Lr) => (0, fr.jsxs)("span", {
+           className: "GreenvilleNavPin GreenvilleNavMarker",
+           style: sK(rr.x, rr.z),
+           children: ["npc" === rr.kind && (0, fr.jsx)(Hs.c, {
+             icon: rr.face
+           }), "place" === rr.kind && (0, fr.jsx)(jr.b, {
+             itemName: Vs[rr.place],
+             amount: 0
+           })]
+         }, Lr)))
+       })
```

#### 20. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L211-L212` → after: `L5518-L5550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5518) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5518-L5550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5518-L5550) · [Before (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L211-L212)

```diff
-       const Me = Je(ee);
-       if (null === Me) return null;
+       let {
+         controller: Lr,
+         nav: tr
+       } = rr;
+       const pr = (0, cr.g)(bs, Lr.getView()),
+         {
+           t: sr
+         } = (0, nr.z)(),
+         Kr = (0, kr.useRef)(null);
+       return (0, fr.jsx)(fL, {
+         open: pr.open,
+         onDismiss: Lr.dismiss,
+         title: sr("greenvilleGame:map"),
+         className: "GreenvilleMapBoard",
+         children: (0, fr.jsxs)("div", {
+           ref: Kr,
+ ... (17 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L214-L229` → after: `L5552-L5621`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5552-L5621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5552-L5621) · [Before (L214-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L214-L229)

```diff
-         canvas: Pe,
-         x: Be,
-         width: fe
-       } = ee, Ee = document.createElement("canvas");
-       Ee.width = Me.width, Ee.height = Me.height;
-       const Ne = Ee.getContext("2d", {
-         willReadFrequently: !0
-       });
-       return Ne ? (Ne.drawImage(Pe, Be, 0, fe, Pe.height, 0, 0, Ee.width, Ee.height), function(ee) {
-         for (let Me = 3; Me < ee.length; Me += 4)
-           if (0 !== ee[Me]) return !0;
-         return !1
-       }(Ne.getImageData(0, 0, Ee.width, Ee.height).data) ? Ee.toDataURL("image/webp", .85) : null) : null
-     }
-     var le = Pe(38569);
-     const Ge = 16,
+         t: pr
+       } = (0, nr.z)(), sr = (0, Ns.b)(Lr, !0, "", 1);
+       return (0, kr.useEffect)((() => {
+         tr.setFullMapZoom(sr.view)
+       }), [tr, sr.view]), (0, fr.jsx)(Rs.d, {
+         zoom: sr,
+         zoomInLabel: pr("greenvilleGame:mapZoomIn"),
+         zoomOutLabel: pr("greenvilleGame:mapZoomOut")
+       })
+     }
+     var yK = tr(1696);
+ 
+     function qK(rr) {
+       let {
+         controller: Lr,
+         onOpen: tr
+ ... (54 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L231-L233` → after: `L5623-L5625`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5623) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5623-L5625)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5623-L5625) · [Before (L231-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L231-L233)

```diff
-         minGapMs: 250,
-         now: () => performance.now(),
-         skip: Ne.q
+         area: cs,
+         imageUrl: BK,
+         city: !0
```

#### 23. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L235-L238` → after: `L5627-L5631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5627) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5627-L5631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5627-L5631) · [Before (L235-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L235-L238)

```diff
-       ye = 30,
-       Le = 1e4,
-       Ce = Qe.c * Ke.d / Ke.b,
-       We = 40;
+       ZK = {
+         area: fs,
+         imageUrl: aK,
+         city: !1
+       };
```

#### 24. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L240-L251` → after: `L5633-L5770`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5633-L5770)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5633-L5770) · [Before (L240-L251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L240-L251)

```diff
-     function Ye(ee, Me, Pe, ge) {
-       let Ue = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
-         dx: 0,
-         dy: 0
-       });
-       const Ke = Ee.i.openCharacter(ee, "player");
-       let ie = !1,
-         de = !1,
-         me = null;
-       const Oe = {
-         alpha: Ee.d.player.yaw,
-         beta: Ee.d.player.pitch
+     function vK(rr) {
+       return rr >= 75 ? "face-smile" : rr >= 50 ? "face-diagonal-mouth" : rr >= 25 ? "face-worried" : "face-dizzy"
+     }
+ 
+     function wK(rr) {
+       const Lr = Math.round(rr);
+       return `${Lr>0?"+":""}${Lr}%`
+     }
+ 
+     function xK(rr) {
+       let {
+         controller: Lr
+       } = rr;
+       (0, cr.g)(bp, null);
+       const tr = Lr.getMood();
+       return tr ? (0, fr.jsx)(xr.g, {
+ ... (122 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L253-L262` → after: `L5772-L5777`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5772) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5772-L5777)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5772-L5777) · [Before (L253-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L253-L262)

```diff
-       let Re = Oe,
-         ue = null;
-       const Ze = () => {
-           var ee;
-           null === (ee = ue) || void 0 === ee || ee(), ue = null
-         },
-         Se = (ee, Me) => {
-           Re = (0, Fe.h)(Re, ee, Me), Ke.setOrbit({
-             yaw: Re.alpha,
-             pitch: Re.beta
+     class uK extends qL {
+       constructor(rr, Lr, tr, pr, sr) {
+         super(fK, rr, Lr), this.onBought = sr, this.purchases = void 0, this.day = 0, this.select = rr => {
+           this.set({
+             ...this.getView(),
+             selected: rr
```

#### 26. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L265-L275` → after: `L5803-L5928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5803) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5803-L5928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5803-L5928) · [Before (L265-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L265-L275)

```diff
-       let re = null,
-         Ie = null;
-       const De = (ee, Me) => {
-           (0, ke.i)((() => ie ? {
-             dx: 0,
-             dy: 0
-           } : ee()), ((ee, Me) => {
-             ie || Se(ee, Me)
-           }), Ne.b, (() => {
-             ie || Me()
-           }))
+         null === Kr ? this.show(Rr) : this.set(Rr), null !== br && this.onBought()
+       }
+       dropPresses() {
+         this.purchases.clear()
+       }
+     }
+     var HK = tr(40992);
+     const EK = {
+       rotatesSoon: "greenvilleGame:smugglerRotatesSoon",
+       rotatesMinutes: "greenvilleGame:smugglerRotatesMinutes",
+       rotatesHours: "greenvilleGame:smugglerRotatesHours"
+     };
+ 
+     function YK(rr) {
+       let {
+         deal: Lr
+ ... (110 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L277-L308` → after: `L5930-L6036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR5930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L5930-L6036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L5930-L6036) · [Before (L277-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L277-L308)

```diff
-         be = async () => {
-           const ee = Ke.dev.canvas(),
-             Me = await (Be = () => ee.isConnected && function(ee) {
-               const Me = He(oe(ee), Ge);
-               return null !== Me && qe(Me.pixels)
-             }(ee), fe = Ne.b, Ee = () => !ie && Ke.isReady(), Qe = Ve, new Promise((ee => {
-               let Me = Number.NEGATIVE_INFINITY;
-               const Pe = () => {
-                 fe((() => {
-                   try {
-                     if (!Ee()) return void ee(!1);
-                     if (Qe.skip()) return void ee(!0);
-                     const fe = Qe.now();
-                     if (fe - Me >= Qe.minGapMs && (Me = fe, Be())) return void ee(!0);
-                     Pe()
-                   } catch (fe) {
- ... (16 more removed lines; see GitHub link above)
+         children: [(0, fr.jsx)(HL, {
+           roomy: !0,
+           children: pr.deals.map(((rr, Lr) => {
+             const [Kr, , Cr] = rr, br = FK(pr, Lr);
+             return (0, fr.jsxs)(EL, {
+               icon: (0, fr.jsx)(lL, {
+                 item: Kr
+               }),
+               name: (0, fr.jsx)(YK, {
+                 deal: rr
+               }),
+               selected: Lr === pr.selected,
+               locked: "soldOut" === br,
+               className: wr()("GreenvilleSmugglerPocket", {
+                 Bought: "bought" === br
+               }),
+ ... (91 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L310-L316` → after: `L6038-L6061`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6038-L6061)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6038-L6061) · [Before (L310-L316)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L310-L316)

```diff
-         const Pe = Promise.all(Be.u.map((ee => Ke.untilDrawn(ee)))).then((() => !0)),
-           Ee = new Promise((ee => {
-             setTimeout((() => {
-               (0, Ne.b)((() => {
-                 ee(!1)
-               }))
-             }), Le)
+       }), [PK(sr[0]), PK(sr[1])]), (0, kr.useLayoutEffect)((() => {
+         var rr;
+         const Lr = pr.current,
+           sr = Rr.current;
+         Rr.current = {
+           large: tr,
+           top: Lr.offsetTop,
+           height: Lr.offsetHeight
+         }, sr.large === tr || 0 === sr.height || 0 === Lr.offsetHeight || (0, ar.e)() || (null === (rr = yr.current) || void 0 === rr || rr.cancel(), yr.current = Lr.animate([{
+           transform: `translateY(${sr.top-Lr.offsetTop}px) scale(${sr.height/Lr.offsetHeight})`
+         }, {
+           transform: "none"
+         }], {
+           duration: 260,
+           easing: "ease-out"
+         }))
+ ... (8 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L318-L382` → after: `L6063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6063) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6063) · [Before (L318-L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L318-L382)

```diff
-         return Promise.race([Pe, Ee])
-       })).then((async ee => {
-         if (!ie && Ke.isReady() && await be() && ee) return we(Ke.dev.canvas(), (() => !ie && Ke.isReady()), ge, ye)
-       })).catch((ee => {
-         console.warn("[loading-character] a figure couldn't draw", ee)
-       })), {
-         resize: (ee, Me) => {
-           const Be = (0, Qe.d)(ee, Me, window.devicePixelRatio, void 0, Ce),
-             fe = null !== me && (me[0] !== Be[0] || me[1] !== Be[1]);
-           me = Be, Ke.resize(ee, Me, Ce), fe && de && (de = !1, Pe(!1), be())
-         },
-         turn: (ee, Me) => {
-           Ze(), !ie && Ke.isReady() && Se(ee, Me)
-         },
-         settle: ee => {
-           if (Ze(), ie || !Ke.isReady()) return;
- ... (49 more removed lines; see GitHub link above)
+         return Lr.observe(rr.parentElement), () => {
```

#### 30. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L384` → after: `L6065-L6067`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6065-L6067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6065-L6067) · [Before (L384)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L384)

```diff
-           ie = !0, Ze(), null === (ee = Ie) || void 0 === ee || ee(), Ke.close()
+           Lr.disconnect();
+           for (const Lr of Nr.current) Lr.cancel();
+           null === (rr = yr.current) || void 0 === rr || rr.cancel()
```

#### 31. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L386` → after: `L6069-L6092`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6069) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6069-L6092)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6069-L6092) · [Before (L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L386)

```diff
-       }
+       }), [pr]);
+       const [qr, Br] = sr;
+       return (0, fr.jsxs)("div", {
+         ref: pr,
+         className: wr()("GreenvilleNavSign", {
+           Large: tr
+         }),
+         children: [(0, fr.jsxs)("div", {
+           className: "GreenvilleNavBlade",
+           children: [null !== Kr && (0, fr.jsx)("span", {
+             className: "GreenvilleNavHeader",
+             children: Kr
+           }), (0, fr.jsx)(OK, {
+             blade: qr,
+             textRef: Cr
+           })]
+ ... (8 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L389-L399` → after: `L6095-L6113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6095-L6113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6095-L6113) · [Before (L389-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L389-L399)

```diff
-     function Te(ee, Me) {
-       return new Promise((Pe => {
-         const Be = fe => {
-           (0, Ne.b)((() => {
-             if (!Me()) return void Pe(null);
-             const Ee = ee.isConnected ? Xe(oe(ee)) : null;
-             null !== Ee || fe <= 1 || !ee.isConnected ? Pe(Ee) : Be(fe - 1)
-           }))
-         };
-         Be(ye)
-       }))
+     function OK(rr) {
+       let {
+         blade: Lr,
+         textRef: tr
+       } = rr;
+       return (0, fr.jsxs)("span", {
+         ref: tr,
+         className: "GreenvilleNavBladeText",
+         children: [null !== Lr.number && (0, fr.jsx)("span", {
+           className: "GreenvilleNavNumber",
+           children: Lr.number
+         }), (0, fr.jsxs)("span", {
+           className: "GreenvilleNavStreet",
+           children: [Lr.street.shortName, " ", (0, fr.jsx)("span", {
+             className: "GreenvilleNavSuffix",
+             children: Lr.street.suffix
+ ... (3 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L401` → after: `L6115-L6137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6115-L6137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6115-L6137) · [Before (L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L401)

```diff
-     let xe = null;
+     const AK = "4rem",
+       dK = `translateY(${AK}) scale(1.4)`,
+       IK = [{
+         transform: dK,
+         opacity: 0
+       }, {
+         transform: dK,
+         opacity: 1,
+         offset: .12
+       }, {
+         transform: dK,
+         opacity: 1,
+         offset: .7,
+         easing: "ease-in-out"
+       }, {
+         transform: "none",
+ ... (7 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L403` → after: `L6139-L6140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6139) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6139-L6140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6139-L6140) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L403)

```diff
-     function He(ee, Me) {
+     function MK(rr) {
+       var Lr;
```

#### 35. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L405-L407` → after: `L6142-L6143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6142-L6143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6142-L6143) · [Before (L405-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L405-L407)

```diff
-         canvas: Pe,
-         x: Be,
-         width: fe
+         controller: tr,
+         nav: pr
```

#### 36. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L409-L420` → after: `L6145-L6245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6145-L6245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6145-L6245) · [Before (L409-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L409-L420)

```diff
-       if (0 === fe || 0 === Pe.height) return null;
-       if (xe ??= document.createElement("canvas").getContext("2d", {
-           willReadFrequently: !0
-         }), null === xe) return null;
-       const Ee = xe.canvas;
-       Ee.height = Math.min(Pe.height, Me), Ee.width = Math.max(1, Math.round(fe * Ee.height / Pe.height));
-       const Ne = xe;
-       return Ne.imageSmoothingQuality = "high", Ne.drawImage(Pe, Be, 0, fe, Pe.height, 0, 0, Ee.width, Ee.height), {
-         cols: Ee.width,
-         rows: Ee.height,
-         pixels: Ne.getImageData(0, 0, Ee.width, Ee.height).data
-       }
+       (0, cr.g)(Cp, null), (0, cr.g)(os, null);
+       const {
+         t: sr
+       } = (0, nr.z)(), Kr = (0, gr.d)(), Cr = (0, kr.useRef)(null), br = (0, kr.useRef)(null), Sr = (0, kr.useRef)(null), Rr = (0, kr.useRef)(null), Nr = (0, kr.useRef)(null), yr = (0, kr.useRef)(null), qr = (0, VL.i)("hiddenPlayerNames"), Br = tr.getPlace(), er = pr.getAddress() … [truncated]
+         if (pr) return {
+           key: "sewers",
+           name: rr("greenvilleGame:placeSewers"),
+           eyebrow: null
+         };
+         switch (Lr.kind) {
+           case "hudTown":
+             return "city" !== Lr.place ? {
+               key: Lr.place,
+               name: rr(`greenvilleGame:${Lr.place}`),
+               eyebrow: null
+             } : "tile" === tr.kind ? {
+ ... (85 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L424-L426` → after: `L6249-L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6249-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6249-L6273) · [Before (L424-L426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L424-L426)

```diff
-       for (let Me = 3; Me < ee.length; Me += 4)
-         if (0 !== ee[Me]) return !0;
-       return !1
+       let {
+         title: Lr,
+         tagRef: tr,
+         job: pr,
+         home: sr,
+         sewers: Kr
+       } = rr;
+       return (0, fr.jsxs)("div", {
+         ref: tr,
+         className: wr()("GreenvillePlaceTag", {
+           Sewers: Kr
+         }),
+         role: "status",
+         children: [null !== Lr.eyebrow && (0, fr.jsx)("span", {
+           className: "GreenvillePlaceTagEyebrow",
+           children: Lr.eyebrow
+ ... (9 more added lines; see GitHub link above)
```

#### 38. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L428-L451` → after: `L6275-L6322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6275-L6322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6275-L6322) · [Before (L428-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L428-L451)

```diff
-     async function ze(ee) {
-       var Me;
-       await Ue.m.load();
-       const Pe = {
-           name: ee.name,
-           info: null,
-           colour: null !== (Me = ee.nameColour) && void 0 !== Me ? Me : "default",
-           ranks: ee.ranks,
-           effects: [],
-           health: null,
-           KQ: null,
-           hideNameSeed: null,
-           player: !ee.isYou && void 0 === ee.relation
-         },
-         Be = document.createElement("canvas");
-       Be.getContext("2d", {
- ... (8 more removed lines; see GitHub link above)
+ 
+     function mK(rr) {
+       let {
+         job: Lr
+       } = rr;
+       const {
+         t: tr
+       } = (0, nr.z)(), {
+         level: pr,
+         expInto: sr,
+         expNeeded: Kr
+       } = Lr, Cr = 0 === Kr;
+       return (0, fr.jsxs)("div", {
+         className: "GreenvillePlaceTagRow",
+         children: [(0, fr.jsx)("span", {
+           className: "GreenvillePlaceTagJob",
+ ... (32 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L463-L466` → after: `L6326-L6369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6326-L6369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6326-L6369) · [Before (L463-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L463-L466)

```diff
-       var Me;
-       return {
-         ...Qe.store,
-         yaw: Qe.store.yaw + (null !== (Me = Be.e[ee].previewYaw) && void 0 !== Me ? Me : 0)
+       let {
+         status: Lr
+       } = rr;
+       const {
+         t: tr
+       } = (0, nr.z)();
+       switch (Lr.kind) {
+         case "hudTier":
+           return (0, fr.jsxs)("span", {
+             className: wr()("GreenvillePlaceChip", {
+               Locked: Lr.locked
+             }),
+             children: [Lr.locked && (0, fr.jsx)(ZL.d, {
+               name: "lock"
+             }), tr(`greenvilleGame:${Lr.tierKey}`)]
+           });
+ ... (28 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L469-L479` → after: `L6372-L6399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6372) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6372-L6399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6372-L6399) · [Before (L469-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L469-L479)

```diff
-     const Ee = {
-         yaw: .61 * Math.PI,
-         pitch: Math.PI / 2.05,
-         radius: 30,
-         target: [0, 0, 0]
-       },
-       Ne = {
-         ...Ee,
-         radius: 33,
-         target: [0, 3.9, 0]
-       },
+ 
+     function QK(rr) {
+       let {
+         home: Lr
+       } = rr;
+       const {
+         t: tr
+       } = (0, nr.z)();
+       return Lr.pvp || Lr.parkour || !Lr.visitorsAllowed ? (0, fr.jsxs)("div", {
+         className: "GreenvillePlaceTagRow GreenvillePlaceTagChips",
+         children: [Lr.pvp && (0, fr.jsx)("span", {
+           className: "GreenvillePlaceChip Danger",
+           children: tr("greenvilleGame:houseChipPvp")
+         }), Lr.parkour && (0, fr.jsx)("span", {
+           className: "GreenvillePlaceChip",
+           children: tr("greenvilleGame:houseChipParkour")
+ ... (12 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L481-L486` → after: `L6401-L6403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6401-L6403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6401-L6403) · [Before (L481-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L481-L486)

```diff
-         player: Ee,
-         store: Ne,
-         showcase: {
-           ...Ne,
-           target: [0, 1.9, 0]
-         }
+         card: null,
+         picker: null,
+         homeMarker: !1
```

#### 42. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L489-L514` → after: `L6406-L6407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6406-L6407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6406-L6407) · [Before (L489-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L489-L514)

```diff
-     function Fe(ee, Me) {
-       ee instanceof Promise ? ee.then(Me).catch((ee => {
-         console.error("Couldn't open the preview", ee)
-       })) : Me(ee)
-     }
-     class ge {
-       constructor(ee) {
-         this.opened = null, this.view = null, this.size = null, this.closed = !1, Fe(ee, (ee => {
-           this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(this.size.width, this.size.height), null !== this.view && ee.show(this.view))
-         }))
-       }
-       show(ee) {
-         var Me;
-         this.view = ee, null === (Me = this.opened) || void 0 === Me || Me.show(ee)
-       }
-       resize(ee, Me) {
- ... (10 more removed lines; see GitHub link above)
+     function tC(rr) {
+       return null === rr ? "" : "jobs" === rr.kind ? rr.kind : `${rr.owner}|${rr.lineKey}|${rr.action}`
```

#### 43. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L517-L567` → after: `L6410-L6470`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6410-L6470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6410-L6470) · [Before (L517-L567)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L517-L567)

```diff
-       constructor(ee) {
-         this.ready = void 0, this.opened = null, this.size = null, this.closed = !1, this.ready = Promise.resolve(ee).then((ee => ee.ready)), Fe(ee, (ee => {
-           this.closed ? ee.close() : (this.opened = ee, null !== this.size && ee.resize(...this.size))
-         }))
-       }
-       get dev() {
-         return this.opened.dev
-       }
-       isReady() {
-         var ee, Me;
-         return null !== (ee = null === (Me = this.opened) || void 0 === Me ? void 0 : Me.isReady()) && void 0 !== ee && ee
-       }
-       setCosmetic(ee, Me) {
-         var Pe;
-         null === (Pe = this.opened) || void 0 === Pe || Pe.setCosmetic(ee, Me)
-       }
- ... (35 more removed lines; see GitHub link above)
+       constructor(rr, Lr, tr, pr, sr, Kr) {
+         this.markers = rr, this.qN = Lr, this.send = tr, this.pacer = pr, this.celebrate = sr, this.nav = Kr, this.view = LC, this.picks = void 0, this.waiting = [], this.pressed = new Map, this.moveInTimer = null, this.flushing = !1, this.unsubscribePacer = void 0, this.go = ()  … [truncated]
+           this.press(rC)
+         }, this.goTo = rr => {
+           this.waiting = this.waiting.filter((rr => {
+             let {
+               command: Lr
+             } = rr;
+             return !Lr.startsWith(`${rC} `)
+           })), this.press(`${rC} ${rr}`)
+         }, this.skip = rr => {
+           this.press(`${br}skip ${rr}`)
+         }, this.iq = rr => {
+           const Lr = this.view.picker;
+           null === Lr || Lr.movingIn || rr === this.picks.getLatest() || (this.picks.pushLatest(rr), this.set({
+             ...this.view,
+ ... (45 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L569-L570` → after: `L6472-L6473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6472) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6472-L6473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6472-L6473) · [Before (L569-L570)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L569-L570)

```diff
-       setDefaultHost(ee) {
-         this.makeDefault = ee
+       getView() {
+         return this.view
```

#### 45. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L572-L575` → after: `L6475-L6539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6475) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6475-L6539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6475-L6539) · [Before (L572-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L572-L575)

```diff
-       current() {
-         if (null === this.host) {
-           if (null === this.makeDefault) throw new Error("no preview host");
-           this.host = this.makeDefault()
+       WN(rr) {
+         switch (rr[0]) {
+           case "tutCard": {
+             const [, Lr, tr, pr, sr, Kr, Cr, br, kr] = rr;
+             this.setCard({
+               kind: "step",
+               owner: Lr,
+               lineKey: tr,
+               byDevice: pr,
+               count: sr,
+               goal: Kr,
+               action: Cr,
+               target: br && {
+                 x: br[0],
+                 y: br[1],
+                 z: br[2],
+ ... (49 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L582-L583` → after: `L6542-L6544`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6542) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6542-L6544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6542-L6544) · [Before (L582-L583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L582-L583)

```diff
-       openPet(ee) {
-         return new ge(this.current().openPet(ee))
+       getTarget() {
+         const rr = this.view.card;
+         return "step" === (null === rr || void 0 === rr ? void 0 : rr.kind) ? rr.target : null
```

#### 47. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L585-L586` → after: `L6546-L6550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6546-L6550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6546-L6550) · [Before (L585-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L585-L586)

```diff
-       openMobLineup(ee) {
-         return new ge(this.current().openMobLineup(ee))
+       getShownHome() {
+         if (!this.view.homeMarker) return null;
+         const rr = this.nav.getHomeGate(),
+           Lr = this.getTarget();
+         return null === rr || Lr && Math.hypot(Lr.x - rr[0], Lr.z - rr[1]) < 12 ? null : rr
```

#### 48. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L588-L589` → after: `L6552-L6557`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6552-L6557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6552-L6557) · [Before (L588-L589)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L588-L589)

```diff
-       sharesCharacter() {
-         return !0 === this.current().sharesCharacter
+       frame(rr, Lr) {
+         if (this.markers.setRender(rr), !this.markers.hasMarkers()) return;
+         const tr = this.getTarget();
+         tr && this.markers.update(zK, tr.x, tr.y + 1, tr.z, Lr);
+         const pr = Lr && this.getShownHome();
+         pr && this.markers.update(UK, pr[0], 2, pr[1], Lr)
```

#### 49. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L591-L605` → after: `L6559-L6560`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6559) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6559-L6560)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6559-L6560) · [Before (L591-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L591-L605)

```diff
-       openCharacter(ee, Me) {
-         return new Ue(this.current().openCharacter(ee, Me))
-       }
-     }
-   },
-   36198: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Be.e,
-       g: () => Be.f,
-       i: () => Be.j
-     });
-     var Be = Pe(36202);
-     class fe {
-       constructor(ee) {
-         this.load = ee, this.loaded = null, this.loading = null
+       dispose() {
+         this.dropPickerPresses(), this.forgetPresses(), this.waiting = [], this.unsubscribePacer(), this.markers.dispose()
```

#### 50. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L607-L610` → after: `L6562-L6576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6562) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6562-L6576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6562-L6576) · [Before (L607-L610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L607-L610)

```diff
-       run(ee) {
-         return null !== this.loaded ? ee(this.loaded) : (this.loading ??= this.load().then((ee => (this.loaded = ee, ee)), (ee => {
-           throw this.loading = null, ee
-         })), this.loading.then(ee))
+       setCard(rr) {
+         tC(rr) !== tC(this.view.card) && (this.forgetPresses(), this.waiting = this.waiting.filter((rr => {
+           let {
+             picker: Lr
+           } = rr;
+           return Lr
+         }))), this.set({
+           ...this.view,
+           card: rr
+         });
+         const Lr = this.getTarget();
+         this.nav.setGoal(Lr && {
+           x: Lr.x,
+           z: Lr.z
+         })
```

#### 51. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L612-L615` → after: `L6578-L6579`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6578-L6579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6578-L6579) · [Before (L612-L615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L612-L615)

```diff
-     }
-     class Ee {
-       constructor() {
-         this.sharesCharacter = !0, this.mobScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(274), Pe.e(290) … [truncated]
+       set(rr) {
+         this.view = rr, this.qN(rr)
```

#### 52. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L617-L618` → after: `L6581-L6588`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6581) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6581-L6588)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6581-L6588) · [Before (L617-L618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L617-L618)

```diff
-       openMob(ee) {
-         return this.mobScene.run((Me => Me.openMobPreview(ee)))
+       press(rr) {
+         const Lr = this.waiting.some((Lr => Lr.command === rr));
+         this.pressed.has(rr) || Lr || (this.pressed.set(rr, setTimeout((() => {
+           this.pressed.delete(rr)
+         }), 3e3)), this.queue({
+           command: rr,
+           picker: !1
+         }))
```

#### 53. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L620-L621` → after: `L6590-L6592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6590) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6590-L6592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6590-L6592) · [Before (L620-L621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L620-L621)

```diff
-       openPet(ee) {
-         return this.mobScene.run((Me => Me.openPetPreview(ee)))
+       forgetPresses() {
+         for (const rr of this.pressed.values()) clearTimeout(rr);
+         this.pressed.clear()
```

#### 54. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L623-L624` → after: `L6594-L6595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6594-L6595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6594-L6595) · [Before (L623-L624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L623-L624)

```diff
-       openMobLineup(ee) {
-         return this.mobScene.run((Me => Me.openMobLineupPreview(ee)))
+       queue(rr) {
+         this.waiting.push(rr), this.flush()
```

#### 55. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L626-L627` → after: `L6597-L6603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6597-L6603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6597-L6603) · [Before (L626-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L626-L627)

```diff
-       openCharacter(ee, Me) {
-         return this.characterScene.run((Pe => Pe.openCharacterPreview(ee, Me)))
+       dropPickerPresses() {
+         this.picks.clear(), this.waiting = this.waiting.filter((rr => {
+           let {
+             picker: Lr
+           } = rr;
+           return !Lr
+         })), null !== this.moveInTimer && (clearTimeout(this.moveInTimer), this.moveInTimer = null)
```

#### 56. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L630-L658` → after: `L6606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6606) · [Before (L630-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L630-L658)

```diff
-     Be.j.setDefaultHost((() => new Ee))
-   },
-   38424: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       c: () => Be,
-       d: () => Ee
-     });
-     const Be = 4e5,
-       fe = 2;
- 
-     function Ee(ee, Me, Pe) {
-       let [Ee, Ne] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [ee, Me], Qe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : Be, Fe = Math.min(Number.isFinite(Pe) && Pe > 0 ? Pe : 1, fe);
-       const ge = Math.max(0, Ee, ee) * Math.max(0, Ne, Me) * Fe * Fe;
-       return ge > Qe && (Fe *= Math.sqrt(Qe / ge)), [Math.max(1, Math.floor(Math.max(0, ee) * Fe)), Math.max(1, Math.floor(Math.max(0, Me) * Fe))]
-     }
-   },
- ... (13 more removed lines; see GitHub link above)
+     const sC = "GreenvilleHousePickerTitle";
```

#### 57. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L660-L666` → after: `L6608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6608) · [Before (L660-L666)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L660-L666)

```diff
-     function Ue(ee, Me, Pe) {
-       return {
-         ...ee,
-         alpha: ee.alpha - Me * Be,
-         beta: Math.min(Math.PI - Ee, Math.max(Ee, ee.beta - Pe * Be))
-       }
-     }
+     function KC() {}
```

#### 58. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L669-L670` → after: `L6611-L6612`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6611) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6611-L6612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6611-L6612) · [Before (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L669-L670)

```diff
-       const {
-         canvas: Me
+       let {
+         controller: Lr
```

#### 59. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L672-L742` → after: `L6614-L6632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6614) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6614-L6632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6614-L6632) · [Before (L672-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L672-L742)

```diff
-       let Pe = null;
-       const Be = ee => {
-           var Be;
-           Pe = {
-             pointer: ee.pointerId,
-             x: ee.clientX,
-             y: ee.clientY
-           }, null === (Be = Me.setPointerCapture) || void 0 === Be || Be.call(Me, ee.pointerId)
-         },
-         Ee = Me => {
-           var Be;
-           const fe = ee.orbit;
-           if ((null === (Be = Pe) || void 0 === Be ? void 0 : Be.pointer) !== Me.pointerId || null === fe) return;
-           const Ee = Me.clientX - Pe.x,
-             Ne = Me.clientY - Pe.y;
-           Pe = {
- ... (55 more removed lines; see GitHub link above)
+       (0, cr.g)(VK, null);
+       const tr = Lr.getView().picker;
+       return (0, fr.jsx)(gL.d, {
+         show: null !== tr,
+         forcePointerUnlock: null !== tr,
+         close: KC,
+         globallyUniqueKey: "greenvilleHousePicker",
+         escDoesExit: !1,
+         closeOnPressBackground: !1,
+         padBackCloses: !1,
+         doGameplayStartStopOnShow: !0,
+         cameraKeeper: !0,
+         ignorePressesAsShown: !0,
+         className: "GreenvilleHousePickerOverlay",
+         children: null !== tr && (0, fr.jsx)(bC, {
+           picker: tr,
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L746-L750` → after: `L6636-L6688`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6636-L6688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6636-L6688) · [Before (L746-L750)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L746-L750)

```diff
-       ee && (Qe = !0)
-     }
- 
-     function ke() {
-       return Qe
+       let {
+         picker: Lr,
+         controller: tr
+       } = rr;
+       const {
+         t: pr
+       } = (0, nr.z)();
+       return (0, fr.jsxs)("section", {
+         className: "GreenvilleHousePicker",
+         role: "dialog",
+         "aria-modal": "true",
+         "aria-labelledby": sC,
+         children: [(0, fr.jsx)("h2", {
+           id: sC,
+           className: "GreenvilleHousePickerTitle",
+           children: pr("greenvilleGame:tutPickerTitle")
+ ... (37 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L754-L758` → after: `L6700-L6715`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6700) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6700-L6715)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6700-L6715) · [Before (L754-L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L754-L758)

```diff
-       Ne = ee
-     }
- 
-     function de() {
-       return Ee > 0
+       let {
+         controller: Lr,
+         hud: tr
+       } = rr;
+       (0, cr.g)(VK, null);
+       const pr = Lr.getView().card;
+       return (0, fr.jsxs)(fr.Fragment, {
+         children: ["step" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, fr.jsx)(NC, {
+           card: pr,
+           controller: Lr,
+           hud: tr
+         }), "jobs" === (null === pr || void 0 === pr ? void 0 : pr.kind) && (0, fr.jsx)(yC, {
+           card: pr,
+           controller: Lr
+         })]
+       })
```

#### 62. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L762` → after: `L6719-L6774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6719) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6719-L6774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6719-L6774) · [Before (L762)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L762)

```diff
-       return !(Ee > 0 && (Ne || ee - Fe < 1e3 / Be - fe)) && (Fe = ee, !0)
+       let {
+         card: Lr,
+         controller: tr,
+         hud: pr
+       } = rr;
+       const {
+         t: sr
+       } = (0, nr.z)(), {
+         isTouchScreen: Kr
+       } = (0, Fr.q)(["isTouchScreen"]);
+       (0, cr.g)(Cp, null);
+       const Cr = pr.getPlace(),
+         br = "hudJob" === (null === Cr || void 0 === Cr ? void 0 : Cr.kind) && "quarry" === Cr.place,
+         kr = sr(`greenvilleGame:${Lr.lineKey}${Lr.byDevice&&Kr?"Touch":""}`, {
+           count: (0, Ur.f)(Lr.count),
+           goal: (0, Ur.f)(Lr.goal),
+ ... (40 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L766-L768` → after: `L6778-L6820`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6778-L6820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6778-L6820) · [Before (L766-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L766-L768)

```diff
-       return ge.push(ee), () => {
-         ge = ge.filter((Me => Me !== ee))
-       }
+       let {
+         card: Lr,
+         controller: tr
+       } = rr;
+       const {
+         t: pr
+       } = (0, nr.z)();
+       return (0, fr.jsxs)(BC, {
+         heading: (0, fr.jsx)("span", {
+           className: "GreenvilleTutorialCardLine",
+           children: pr("greenvilleGame:tutJobsTitle")
+         }),
+         children: [(0, fr.jsx)("ul", {
+           className: "GreenvilleTutorialCardJobs",
+           children: Lr.places.map((rr => (0, fr.jsxs)("li", {
+             className: "GreenvilleTutorialCardJob",
+ ... (27 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L784-L823` → after: `L6824-L6838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6824) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6824-L6838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6824-L6838) · [Before (L784-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L784-L823)

```diff
-       return "fetch" === ee || "timeout" === ee || "integrity" === ee ? "download" : "browser"
-     }
-     Pe.d(Me, {
-       c: () => fe,
-       d: () => Fe,
-       g: () => Ue,
-       i: () => Qe,
-       k: () => Ne,
-       o: () => ge,
-       p: () => Be,
-       q: () => Ee
-     });
-     const fe = "https://discord.gg/playbloxd";
- 
-     function Ee(ee, Me) {
-       return "download" === ee ? {
- ... (24 more removed lines; see GitHub link above)
+       let {
+         owner: Lr,
+         controller: tr
+       } = rr;
+       const {
+         t: pr
+       } = (0, nr.z)();
+       return (0, fr.jsx)(vL.e, {
+         className: "GreenvilleTutorialCardSkip",
+         touchPressOn: "pointerup",
+         onClick: () => {
+           tr.skip(Lr)
+         },
+         children: pr("guide" === Lr ? "greenvilleGame:tutSkip" : "greenvilleGame:tutKnowThis")
+       })
```

#### 65. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L826-L830` → after: `L6841-L6870`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6841) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6841-L6870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6841-L6870) · [Before (L826-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L826-L830)

```diff
-     function Ne(ee, Me) {
-       return {
-         ...Ee(ee, Me),
-         help: Me ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${ee}StillHelp`
-       }
+     function BC(rr) {
+       let {
+         heading: Lr,
+         compactAction: tr,
+         children: pr
+       } = rr;
+       const sr = (0, kC.g)(),
+         [Kr, Cr] = (0, kr.useState)(!1),
+         br = sr && !Kr;
+       return (0, fr.jsxs)("div", {
+         className: wr()("GreenvilleTrackerCard GreenvilleTutorialCard", {
+           Compact: br
+         }),
+         children: [(0, fr.jsxs)("div", {
+           className: "GreenvilleTutorialCardHead",
+           children: [sr && (0, fr.jsxs)("button", {
+ ... (14 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L834-L842` → after: `L6874-L6904`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6874-L6904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6874-L6904) · [Before (L834-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L834-L842)

```diff
-       return {
-         icon: "face-dizzy",
-         title: `wasmUnsupported:${ee}Title`,
-         help: "wasmScreens:noContextHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:tryAgain",
-         cancel: "general:back"
-       }
+       let {
+         controller: Lr
+       } = rr;
+       (0, cr.g)(VK, null), (0, cr.g)(Os, null);
+       const {
+         isTouchScreen: tr
+       } = (0, Fr.q)(["isTouchScreen"]), {
+         t: pr
+       } = (0, nr.z)(), sr = Lr.getTarget(), Kr = Lr.getShownHome();
+       return null === sr && null === Kr ? null : (0, fr.jsxs)("div", {
+         className: "GreenvilleMarketWaypoints",
+         children: [null !== sr && (0, fr.jsx)(ps, {
+           bind: Lr.markers.bindMarker(zK),
+           house: !0,
+           label: pr(sr.labelKey),
+           extra: tr && (0, fr.jsx)(ZL.d, {
+ ... (15 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L844-L851` → after: `L6906-L6922`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6906) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6906-L6922)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6906-L6922) · [Before (L844-L851)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L844-L851)

```diff
- 
-     function Fe(ee, Me) {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:crashTitle",
-         help: Me ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
-         helpValues: {
-           code: ee.code
+     const eC = function(rr, Lr, tr, sr) {
+       let Kr, {
+         localPlayerId: Cr
+       } = sr;
+       const br = new Tp((rr => {
+           Sr.l.qN(Dp, rr)
+         })),
+         ar = new Zr((rr => {
+           Sr.l.qN(er, rr)
+         }), br.holdFor),
+         vr = {
+           onGain: () => {
+             Kr.playSound(Cr, "rpgHandleCoins1", .5, .9 + .3 * Math.random())
+           },
+           onCoinLanded: (rr, Lr) => {
+             Kr.playSound(Cr, "pickUp", .3, 1 + .5 * rr / Math.max(1, Lr - 1))
+ ... (1 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L853-L871` → after: `L6924-L6995`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6924) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6924-L6995)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6924-L6995) · [Before (L853-L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L853-L871)

```diff
-         discordLink: Me,
-         confirm: "general:reload",
-         cancel: "general:back"
-       }
-     }
- 
-     function ge() {
-       return {
-         icon: "face-dizzy",
-         title: "wasmScreens:turnstilePageTitle",
-         help: "wasmScreens:turnstilePageHelp",
-         helpValues: {},
-         discordLink: !1,
-         confirm: "general:ok",
-         cancel: null
-       }
- ... (3 more removed lines; see GitHub link above)
+         wr = [],
+         xr = {
+           open: rr => {
+             for (const Lr of wr) Lr !== rr && Lr.onMenuClosed();
+             (0, qr.C)()
+           },
+           close: qr.i,
+           dismiss: qr.l
+         },
+         jr = new Rr.c,
+         gr = new vt((rr => {
+           Sr.l.qN(et, rr)
+         }), xr, (rr => {
+           Kr.sendCommand(null === rr ? pr : `${pr} ${rr}`)
+         }), jr),
+         cr = new eL((rr => {
+ ... (56 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L873-L877` → after: `L6997-L7074`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR6997) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L6997-L7074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L6997-L7074) · [Before (L873-L877)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L873-L877)

```diff
-         icon: "wifi",
-         title: "wasmScreens:disconnectedTitle",
-         help: Pe ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
-         helpValues: {
-           reason: ee.reason
+         onCreate: rr => {
+           Kr = rr, Hr.start(rr), Yr = new Cs(fr), Fr = new pC(new Br.d(Ks, "greenvilleGame:marketDistance"), (rr => {
+             Sr.l.qN(VK, rr)
+           }), (Lr => {
+             rr.sendCommand(Lr)
+           }), jr, br.celebrate, Hr), Tr = (0, qr.P)((0, kr.createElement)(kr.Fragment, null, (0, kr.createElement)(Gr, {
+             controller: ar
+           }), (0, kr.createElement)(op, {
+             controller: br
+           }), (0, kr.createElement)(Ls, {
+             market: fr,
+             markers: Yr
+           }), (0, kr.createElement)(aC, {
+             controller: Fr
+           }), (0, kr.createElement)(CC, {
+             controller: Fr
+ ... (62 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L879-L881` → after: `L7076-L7078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR7076) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L7076-L7078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L7076-L7078) · [Before (L879-L881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L879-L881)

```diff
-         discordLink: null === ee.name,
-         confirm: Me ? "general:reconnect" : ee.requiresRefresh ? "general:reload" : "general:ok",
-         cancel: null
+         onReceivedMessageFromServer: (rr, Lr) => {
+           "greenvilleBackpack" === rr ? ar.WN(Lr) : "greenvilleOreBuyer" === rr ? gr.WN(Lr) : "greenvilleLumberMill" === rr ? ir.WN(Lr) : "greenvilleDemolition" === rr ? cr.WN(Lr) : "greenvilleGarage" === rr ? lr.WN(Lr) : "greenvilleFarmBoard" === rr ? nr.WN(Lr) : "greenvilleSmug … [truncated]
+         }
```

#### 71. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L885` → after: `L7082-L7085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR7082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L7082-L7085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L7082-L7085) · [Before (L885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L885)

```diff
-   38566: (ee, Me, Pe) => {
+   41962: (rr, Lr, tr) => {
+     function pr(rr) {
+       return document.querySelector(`.HotBar [data-inven-idx="${rr}"]`)
+     }
```

#### 72. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L890-L893` → after: `L7097-L7098`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR7097) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L7097-L7098)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L7097-L7098) · [Before (L890-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L890-L893)

```diff
-       wait: function(ee) {
-         return new Promise((Me => {
-           setTimeout(Me, ee)
-         }))
+         Water: [63, 118, 228],
+         Lava: [232, 110, 30]
```

#### 73. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L895-L896` → after: `L7100-L7101`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR7100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L7100-L7101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L7100-L7101) · [Before (L895-L896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L895-L896)

```diff
-       stallMs: 2e4
-     };
+       Kr = [150, 150, 150],
+       Cr = -2147483648;
```

#### 74. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L899-L911` → after: `L7104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR7104) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L7104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L7104) · [Before (L899-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L899-L911)

```diff
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
-           Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Be;
-         this.url = ee, this.options = Me, this.timing = Pe, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = ee
-       }
-       ready() {
-         if (null === this.fetched) {
-           const ee = new AbortController;
-           this.fetchAbort = ee, this.fetched = this.fetchWithRetries(ee.signal).then((Me => (this.fetchAbort === ee && (this.fetchAbort = null), Me)))
-         }
-         return this.fetched
-       }
-       cancel() {
-         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
+         this.averages = rr, this.byId = new Map
```

#### 75. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L913-L914` → after: `L7106-L7114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR7106) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L7106-L7114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L7106-L7114) · [Before (L913-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L913-L914)

```diff
-       forgetFailedFetch() {
-         this.fetched = null
+       get(rr) {
+         var Lr, tr, Cr, br, kr;
+         const Sr = this.byId.get(rr);
+         if (void 0 !== Sr) return Sr;
+         const Rr = null !== (Lr = null === (tr = pr.i[rr]) || void 0 === tr ? void 0 : tr.name) && void 0 !== Lr ? Lr : "",
+           Nr = Rr.split("|")[0],
+           yr = null !== (Cr = this.averages[Rr]) && void 0 !== Cr ? Cr : this.averages[Nr],
+           qr = null !== (br = null !== (kr = null === yr || void 0 === yr ? void 0 : yr[0]) && void 0 !== kr ? kr : sr[Nr]) && void 0 !== br ? br : 0 === (null === yr || void 0 === yr ? void 0 : yr.length) ? null : Kr;
+         return this.byId.set(rr, qr), qr
```

#### 76. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L916-L917` → after: `L7116-L7119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR7116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L7116-L7119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L7116-L7119) · [Before (L916-L917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L916-L917)

```diff
-       get href() {
-         return this.url.href
+       getDrawnIds() {
+         const rr = new Uint8Array(65536);
+         for (let Lr = 1; Lr < 65536; Lr++) void 0 !== pr.i[Lr] && null !== this.get(Lr) && (rr[Lr] = 1);
+         return rr
```

#### 77. `bundles/bloxd.io/chunks/js/239.js` (Changed code · before: `L919-L963` → after: `L7121-L7127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357fR7121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-bfd1ece2123281840ca1740a0dae398de56d3bf056e3a72c6210bf5ee59a357f) · [After (L7121-L7127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/239.js#L7121-L7127) · [Before (L919-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/239.js#L919-L963)

```diff
-       start() {
-         return new Worker(this.scriptUrl, this.options)
-       }
-       async fetchWithRetries(ee) {
-         for (let Me = 0;; Me++) {
-           const Pe = new URL(this.url);
-           if (Me > 0 && Pe.searchParams.set("cache-bust", `${Date.now()}-${Me}`), await this.fetchWhole(Pe, ee)) return this.scriptUrl = Pe, !0;
-           if (Me >= 3 || ee.aborted) return !1;
-           if (await this.timing.wait(500 * 2 ** Me), ee.aborted) return !1
-         }
-       }
-       async fetchWhole(ee, Me) {
-         const Pe = new AbortController;
-         let Be;
-         const fe = () => {
-             clearTimeout(Be), Be = setTimeout((() => {
- ... (29 more removed lines; see GitHub link above)
+       drawPixel(rr, Lr, tr, pr, sr, Kr) {
+         const br = function(rr, Lr, tr) {
+             const pr = rr - Lr + (rr - tr);
+             return Math.max(.65, Math.min(1.2, .97 + .055 * pr))
+           }(pr, sr === Cr ? pr : sr, Kr === Cr ? pr : Kr),
+           kr = this.get(tr);
+         rr[Lr] = kr[0] * br, rr[Lr + 1] = kr[1] * br, rr[Lr + 2] = kr[2] * br, rr[Lr + 3] = 255
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/240.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/240.js` (59 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1)

#### 1. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L2)

```diff
- export const ids = [240];
+ export const ids = [240, 262];
```

#### 2. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L4)

```diff
-   38848: (ee, Me, Pe) => {
+   38123: (rr, Lr, tr) => {
```

#### 3. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L6` → after: `L6-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L6-L10) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L6)

```diff
-       GiftOpening: () => NM
+       capturePreviewPicture: () => Ir,
+       holdPreviewsLow: () => Cr.g,
+       openLiveFigure: () => dr,
+       pageRenderBackend: () => Tr.z,
+       rasterNametag: () => mr
```

#### 4. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L8-L27` → after: `L12-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L12-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L12-L39) · [Before (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L8-L27)

```diff
-     var Be = Pe(59),
-       fe = Pe(1251),
-       Ee = Pe.n(fe),
-       Ne = Pe(1355),
-       Qe = Pe(24),
-       Fe = Pe(1729),
-       ge = Pe(36198),
-       Ue = Pe(5522),
-       Ke = Pe(1702),
-       ke = Pe(1585),
-       ie = Pe(3491),
-       de = Pe(3832),
-       me = Pe(3448),
-       Oe = Pe(1272),
-       Re = Pe(4578),
-       ue = Pe(1456);
- ... (4 more removed lines; see GitHub link above)
+     var pr = tr(1378),
+       sr = tr(3846),
+       Kr = tr(36010),
+       Cr = tr(38125),
+       br = tr(38127),
+       kr = tr(35995),
+       Sr = tr(38132),
+       Rr = tr(38232),
+       Nr = tr(5030);
+     var yr = tr(5049);
+     var qr = tr(5038);
+     const Br = new(tr(38263).e)(new URL(tr.p + tr.u(42), tr.b), {
+       name: "figurePictureWorker",
+       type: "module"
+     });
+     var ar = tr(1894),
+ ... (12 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L30-L93` → after: `L42-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L42-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L42-L70) · [Before (L30-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L30-L93)

```diff
-       let {
-         wrap: Me,
-         className: Pe,
-         rootRef: Be,
-         bodyRef: fe,
-         lidRef: Ne,
-         seamRef: Qe
-       } = ee;
-       const Fe = Ze[Me];
-       return (0, ue.jsxs)("div", {
-         className: Ee()("GiftBox", `GiftBoxWrap_${Me}`, Pe),
-         ref: Be,
-         children: [(0, ue.jsx)("div", {
-           className: "GiftBoxPlinth"
-         }), (0, ue.jsxs)("div", {
-           className: "GiftBoxBody",
- ... (48 more removed lines; see GitHub link above)
+       var Lr;
+       xr || console.warn(`[loading-character] pictures are taken on the page, as their worker ${rr}`), xr = !0, null === (Lr = wr) || void 0 === Lr || Lr.then((rr => {
+         rr.terminate()
+       }), (() => {})), wr = null;
+       for (const tr of gr.values()) tr("failed");
+       gr.clear()
+     }
+ 
+     function ur() {
+       return wr ??= (async () => {
+         const rr = await async function() {
+           return await Br.ready(), Br.start()
+         }(), Lr = new Promise(((Lr, tr) => {
+           rr.onmessage = tr => {
+             var pr;
+             let {
+ ... (13 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L95-L97` → after: `L72-L78`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R72) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L72-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L72-L78) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L95-L97)

```diff
-     var re = Pe(5264),
-       Ie = Pe(4443),
-       De = Pe(3306);
+     const Hr = 480,
+       Er = {
+         page: "bloxd-figure-picture-page",
+         snapshot: "bloxd-figure-picture-snapshot",
+         worker: "bloxd-figure-picture-worker",
+         keep: "bloxd-figure-picture-keep"
+       };
```

#### 7. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L100-L107` → after: `L81-L86`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R81) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L81-L86)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L81-L86) · [Before (L100-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L100-L107)

```diff
-       const [Pe] = Me.cosmeticPacks;
-       return void 0 !== Pe ? (0, De.g)(Pe) : Me.superDays > 0 ? ee("paymentHistory:superRankDays", {
-         count: Me.superDays
-       }) : Me.hyperDays > 0 ? ee("paymentHistory:hyperRankDays", {
-         count: Me.hyperDays
-       }) : ee("paymentHistory:premiumCurrency", {
-         count: Me.premiumCurrency
-       })
+       try {
+         performance.measure(rr, {
+           start: Lr,
+           end: performance.now()
+         })
+       } catch {}
```

#### 8. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L111-L114` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L90) · [Before (L111-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L111-L114)

```diff
-       var Me, Pe;
-       const {
-         t: Be
-       } = (0, Ne.A)(), fe = Ie.n.find((Me => Me.id === ee.message));
+       const Lr = Math.min(rr.width, Math.round(rr.height * Nr.h));
```

#### 9. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L116-L123` → after: `L92-L94`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L92-L94) · [Before (L116-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L116-L123)

```diff
-         message: void 0 === fe ? null : Be(fe.key, {
-           name: ee.recipientName,
-           level: null !== (Me = ee.senderLevel) && void 0 !== Me ? Me : 1,
-           tier: null !== (Pe = ee.tierLabel) && void 0 !== Pe ? Pe : ""
-         }),
-         level: null === ee.senderLevel || "levelFlex" === (null === fe || void 0 === fe ? void 0 : fe.kind) ? null : Be("giftOpening:gifterLevel", {
-           level: ee.senderLevel
-         })
+         canvas: rr,
+         x: Math.round((rr.width - Lr) / 2),
+         width: Lr
```

#### 10. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L127-L152` → after: `L98-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L98-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L98-L195) · [Before (L127-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L127-L152)

```diff
-     function ne(ee) {
-       let {
-         gift: Me,
-         shown: Pe
-       } = ee;
-       const {
-         t: Be
-       } = (0, Ne.A)(), {
-         message: fe,
-         level: Qe
-       } = ve(Me);
-       return (0, ue.jsxs)("div", {
-         className: Ee()("GiftOpeningCard", {
-           GiftOpeningCardShown: Pe
-         }),
-         children: [(0, ue.jsx)("div", {
- ... (10 more removed lines; see GitHub link above)
+     function ir(rr, Lr, tr, pr) {
+       return new Promise((sr => {
+         let Kr = !1;
+         const br = pr => {
+           (0, Cr.d)((() => {
+             if (!Lr() || !rr.isConnected) return void sr();
+             const Cr = Fr(rr),
+               kr = nr(Cr);
+             if (null === kr) return void sr();
+             const Sr = tr.wanted(kr.height);
+             if ("take" !== Sr) return "eN" === Sr && tr.eN(), void sr();
+             const Rr = (0, qr.q)(),
+               Nr = () => {
+                 pr > 1 && Lr() ? br(pr - 1) : sr()
+               },
+               yr = rr => {
+ ... (82 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L157` → after: `L200-L201`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L200-L201)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L200-L201) · [Before (L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L157)

```diff
-         gift: Me
+         canvas: Lr,
+         width: tr
```

#### 12. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L159-L171` → after: `L203-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L203-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L203-L208) · [Before (L159-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L159-L171)

```diff
-       const {
-         message: Pe,
-         level: Be
-       } = ve(Me);
-       return (0, ue.jsxs)(ue.Fragment, {
-         children: [null !== Pe && (0, ue.jsx)("div", {
-           className: "GiftOpeningIntroMessage SmallTextLight",
-           children: `"${Pe}"`
-         }), null !== Be && (0, ue.jsx)("div", {
-           className: "GiftOpeningIntroLevel SmallTextBold",
-           children: Be
-         })]
-       })
+       if (0 === tr || 0 === Lr.height) return null;
+       const pr = Math.min(1, Hr / Lr.height);
+       return {
+         width: Math.max(1, Math.round(tr * pr)),
+         height: Math.max(1, Math.round(Lr.height * pr))
+       }
```

#### 13. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L175-L181` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L212-L213) · [Before (L175-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L175-L181)

```diff
-       let {
-         gift: Me,
-         preview: Pe,
-         analyticsValue: Be,
-         onReplay: fe,
-         onClose: Ee
-       } = ee;
+       const Lr = nr(rr);
+       if (null === Lr) return null;
```

#### 14. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L183-L221` → after: `L215-L230`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L215-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L215-L230) · [Before (L183-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L183-L221)

```diff
-         t: ge
-       } = (0, Ne.A)(), {
-         gameState: Ue
-       } = (0, Qe.o)(["gameState"]), ie = !Pe && Me.items.cosmeticPacks.length > 0 && !(0, Qe.f)(Ue);
-       return (0, ue.jsxs)("div", {
-         className: "GiftOpeningButtons",
-         children: [Pe && (0, ue.jsxs)(Ke.h, {
-           className: "GiftOpeningButton",
-           touchPressOn: "pointerup",
-           onClick: fe,
-           children: [(0, ue.jsx)(ke.c, {
-             name: "rotate-right"
-           }), " ", ge("giftOpening:replay")]
-         }), ie && (0, ue.jsx)(Ke.h, {
-           className: "GiftOpeningButton",
-           padDefaultFocus: !0,
- ... (23 more removed lines; see GitHub link above)
+         canvas: tr,
+         x: pr,
+         width: sr
+       } = rr, Kr = document.createElement("canvas");
+       Kr.width = Lr.width, Kr.height = Lr.height;
+       const Cr = Kr.getContext("2d", {
+         willReadFrequently: !0
+       });
+       return Cr ? (Cr.drawImage(tr, pr, 0, sr, tr.height, 0, 0, Kr.width, Kr.height), function(rr) {
+         for (let Lr = 3; Lr < rr.length; Lr += 4)
+           if (0 !== rr[Lr]) return !0;
+         return !1
+       }(Cr.getImageData(0, 0, Kr.width, Kr.height).data) ? Kr.toDataURL("image/webp", .85) : null) : null
+     }
+     var Tr = tr(38271);
+     const Jr = 16,
```

#### 15. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L223-L225` → after: `L232-L234`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L232-L234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L232-L234) · [Before (L223-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L223-L225)

```diff
-         wobble: "chestClose",
-         pop: "chestOpen",
-         sparkle: "exp_collect"
+         minGapMs: 250,
+         now: () => performance.now(),
+         skip: Cr.w
```

#### 16. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L227-L236` → after: `L236-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R236) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L236-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L236-L239) · [Before (L227-L236)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L227-L236)

```diff
-       Xe = {
-         wobble: .55,
-         pop: .8,
-         sparkle: .4,
-         sting: .7
-       };
- 
-     function le(ee, Me) {
-       return "sting" === ee ? we[Me] : Je[ee]
-     }
+       Pr = 30,
+       or = 1e4,
+       Or = br.e * Nr.h / Nr.e,
+       Ar = 40;
```

#### 17. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L238-L374` → after: `L241-L263`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L241-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L241-L263) · [Before (L238-L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L238-L374)

```diff
-     function Ge(ee, Me) {
-       let Pe = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
-       try {
-         oe.b.play(le(ee, Me), Xe[ee]).rate(Math.pow(2, 2 * Pe / 12))
-       } catch (Be) {
-         console.warn("[gift-opening] a sound failed to play", Be)
-       }
-     }
-     const Ve = "cubic-bezier(0.22, 1, 0.36, 1)";
-     class ye {
-       constructor(ee, Me) {
-         this.parts = ee, this.options = Me, this.phase = "arrive", this.timers = [], this.animations = [], this.opened = !1, this.popped = !1
-       }
-       setPhase(ee) {
-         this.phase = ee, this.options.onPhase(ee)
-       }
- ... (121 more removed lines; see GitHub link above)
+     function dr(rr, Lr, tr, Sr) {
+       let Rr = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => ({
+         dx: 0,
+         dy: 0
+       });
+       const Nr = Kr.i.openCharacter(rr, "player");
+       let qr = !1,
+         Br = !1,
+         ar = null;
+       const er = {
+         alpha: Kr.e.player.yaw,
+         beta: Kr.e.player.pitch
+       };
+       let Zr = er,
+         vr = null;
+       const wr = () => {
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L376-L405` → after: `L265-L309`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L265-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L265-L309) · [Before (L376-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L376-L405)

```diff
-         })), Qe.push({
-           opacity: 1,
-           transform: "translate(-50%, -50%) scale(1.3)"
-         }), this.animate(this.parts.seam, Qe, {
-           duration: fe,
-           easing: "linear"
-         });
-         const Fe = this.parts.box.querySelector(".GiftBoxCracks");
-         Fe && this.animate(Fe, [{
-           opacity: 0
-         }, {
-           opacity: 1
-         }], {
-           duration: fe,
-           easing: "steps(3, end)"
-         });
- ... (14 more removed lines; see GitHub link above)
+         };
+       let jr = null,
+         gr = null;
+       const cr = (rr, Lr) => {
+           (0, yr.j)((() => qr ? {
+             dx: 0,
+             dy: 0
+           } : rr()), ((rr, Lr) => {
+             qr || xr(rr, Lr)
+           }), Cr.d, (() => {
+             qr || Lr()
+           }))
+         },
+         lr = async () => {
+           const rr = Nr.dev.canvas(),
+             Lr = await (pr = () => rr.isConnected && function(rr) {
+ ... (29 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L407-L419` → after: `L311-L347`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R311) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L311-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L311-L347) · [Before (L407-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L407-L419)

```diff
-       }
-       burst(ee) {
-         const {
-           timeline: Me,
-           tier: Pe,
-           fx: Be
-         } = this.options;
-         if (this.popped) return;
-         this.popped = !0, this.markOpened();
-         const fe = Me => Math.max(0, Me - ee),
-           Ee = {
-             duration: 620,
-             easing: Ve
+         const tr = Promise.all(pr.t.map((rr => Nr.untilDrawn(rr)))).then((() => !0)),
+           Kr = new Promise((rr => {
+             setTimeout((() => {
+               (0, Cr.d)((() => {
+                 rr(!1)
+               }))
+             }), or)
+           }));
+         return Promise.race([tr, Kr])
+       })).then((async rr => {
+         if (!qr && Nr.isReady() && await lr() && rr) return ir(Nr.dev.canvas(), (() => !qr && Nr.isReady()), Sr, Pr)
+       })).catch((rr => {
+         console.warn("[loading-character] a figure couldn't draw", rr)
+       })), {
+         resize: (rr, Lr) => {
+           const pr = (0, br.g)(rr, Lr, window.devicePixelRatio, void 0, Or),
+ ... (21 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L421-L504` → after: `L349-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R349) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L349-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L349-L385) · [Before (L421-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L421-L504)

```diff
-         this.animate(this.parts.lid, [{
-           transform: "translateY(-0.36em)"
-         }, {
-           transform: "translate(0.35em, -2.2em) rotateZ(26deg) rotateX(24deg)",
-           offset: .55
-         }, {
-           transform: "translate(0.6em, -3.2em) rotateZ(40deg) rotateX(40deg)"
-         }], Ee);
-         for (const ge of this.parts.lid.querySelectorAll(":scope > *")) this.animate(ge, [{
-           opacity: 1
-         }, {
-           opacity: 1,
-           offset: .55
-         }, {
-           opacity: 0
-         }], Ee);
- ... (68 more removed lines; see GitHub link above)
+           sr = requestAnimationFrame(Kr), vr = () => {
+             cancelAnimationFrame(sr)
+           }
+         },
+         stopSettle: wr,
+         showTurned: cr,
+         readHitMask: () => {
+           var rr;
+           null === (rr = gr) || void 0 === rr || rr();
+           const Lr = rr => {
+             gr = (0, Cr.d)((() => {
+               gr = null;
+               const tr = Nr.dev.canvas(),
+                 pr = !qr && Nr.isReady() && tr.isConnected ? function(rr) {
+                   const Lr = Mr({
+                     canvas: rr,
+ ... (21 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L638-L664` → after: `L391-L399`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L391-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L391-L399) · [Before (L638-L664)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L638-L664)

```diff
-       return Te(16, Me, ((Me, Pe) => {
-         Me.fillStyle = ee, Me.fillRect(.3 * Pe, 0, .4 * Pe, Pe)
-       }))
-     }
- 
-     function He(ee, Me, Pe) {
-       return Te(14, Pe, ((Pe, Be) => {
-         Pe.fillStyle = Me, Pe.fillRect(0, 0, Be, Be), Pe.fillStyle = ee, Pe.fillRect(0, 0, Be, .35 * Be)
-       }))
-     }
- 
-     function qe(ee, Me) {
-       return Te(18, Me, ((Me, Pe) => {
-         Me.fillStyle = ee, Me.beginPath(), Me.moveTo(Pe / 2, 0), Me.lineTo(.85 * Pe, .55 * Pe), Me.lineTo(Pe / 2, Pe), Me.lineTo(.2 * Pe, .45 * Pe), Me.closePath(), Me.fill(), Me.fillStyle = "rgba(255,255,255,0.55)", Me.beginPath(), Me.moveTo(Pe / 2, 0), Me.lineTo(.6 * Pe, .5 * P … [truncated]
-       }))
-     }
- ... (11 more removed lines; see GitHub link above)
+       return new Promise((tr => {
+         const pr = sr => {
+           (0, Cr.d)((() => {
+             if (!Lr()) return void tr(null);
+             const Kr = rr.isConnected ? Dr(Fr(rr)) : null;
+             null !== Kr || sr <= 1 || !rr.isConnected ? tr(Kr) : pr(sr - 1)
+           }))
+         };
+         pr(Pr)
```

#### 22. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L669-L742` → after: `L405-L420`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L405-L420)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L405-L420) · [Before (L669-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L669-L742)

```diff
-       return Te(arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24, Me, ((Me, Pe) => {
-         const Be = Me.createRadialGradient(Pe / 2, Pe / 2, 0, Pe / 2, Pe / 2, Pe / 2);
-         Be.addColorStop(0, "rgba(255,255,255,1)"), Be.addColorStop(.25, ee), Be.addColorStop(1, "rgba(0,0,0,0)"), Me.fillStyle = Be, Me.fillRect(0, 0, Pe, Pe)
-       }))
-     }
-     const ce = {
-       classic: ee => [xe("#e63946", ee), xe("#ffffff", ee), xe("#ffd166", ee), xe("#2a9d8f", ee), ze("#ffd166", ee, 14)],
-       blocks: ee => [He("#6abe30", "#8a5a33", ee), He("#8a5a33", "#6d4426", ee), He("#9da3a6", "#7b8083", ee), He("#7ff3f0", "#3fb7c0", ee)],
-       gems: ee => [qe("#b673ff", ee), qe("#ff7ad9", ee), qe("#6fe0ff", ee), qe("#ffffff", ee)],
-       stars: ee => [ze("#fff6b0", ee), ze("#ffffff", ee, 14), ze("#9fd0ff", ee, 12), pe("#9fd0ff", ee, 16)],
-       legend: ee => [xe("#ffc83d", ee), xe("#ff5d8f", ee), xe("#5ab8ff", ee), xe("#7cf29a", ee), ze("#ffc83d", ee), ze("#fff4c2", ee, 14)],
-       sweater: ee => [pe("#ffffff", ee, 18), pe("#dff3ff", ee, 12), ze("#ffffff", ee, 12)],
-       festive: ee => ["\ud83c\udf84", "\u26c4", "\ud83c\udf81", "\u2744\ufe0f", "\u2b50"].map((Me => function(ee, Me) {
-         return Te(26, Me, ((Me, Pe) => {
-           Me.font = `${Math.round(.8*Pe)}px sans-serif`, Me.textAlign = "center", Me.textBaseline = "middle", Me.fillText(ee, Pe / 2, Pe / 2 + .05 * Pe)
-         }))
- ... (58 more removed lines; see GitHub link above)
+       let {
+         canvas: tr,
+         x: pr,
+         width: sr
+       } = rr;
+       if (0 === sr || 0 === tr.height) return null;
+       if (Xr ??= document.createElement("canvas").getContext("2d", {
+           willReadFrequently: !0
+         }), null === Xr) return null;
+       const Kr = Xr.canvas;
+       Kr.height = Math.min(tr.height, Lr), Kr.width = Math.max(1, Math.round(sr * Kr.height / tr.height));
+       const Cr = Xr;
+       return Cr.imageSmoothingQuality = "high", Cr.drawImage(tr, pr, 0, sr, tr.height, 0, 0, Kr.width, Kr.height), {
+         cols: Kr.width,
+         rows: Kr.height,
+         pixels: Cr.getImageData(0, 0, Kr.width, Kr.height).data
```

#### 23. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L752` → after: `L425-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L425-L427) · [Before (L752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L752)

```diff
-       return ee[Math.floor(Math.random() * ee.length)]
+       for (let Lr = 3; Lr < rr.length; Lr += 4)
+         if (0 !== rr[Lr]) return !0;
+       return !1
```

#### 24. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L754-L958` → after: `L429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L429) · [Before (L754-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L754-L958)

```diff
-     class te {
-       constructor(ee, Me) {
-         var Pe, Be, fe;
-         this.canvas = ee, this.options = Me, this.context = void 0, this.sprites = void 0, this.particles = [], this.scale = void 0, this.frame = 0, this.lastAt = 0, this.embersUntil = 0, this.embersX = 0, this.rainUntil = 0, this.spawnCarry = 0, this.stopped = !1, this.frameMs = … [truncated]
-           const Me = Math.min(ee - this.lastAt, 50);
-           this.lastAt = ee, this.spawnLingering(Me), this.step(Me), this.draw();
-           const Pe = ee < this.embersUntil || ee < this.rainUntil;
-           this.frame = this.particles.length > 0 || Pe ? requestAnimationFrame(this.IK) : 0, 0 === this.frame && (this.canvas.style.visibility = "hidden")
-         }, this.context = ee.getContext("2d"), this.scale = Math.min(window.devicePixelRatio || 1, Me.phone ? 1.5 : 2), this.sprites = (Pe = Me.wrap, Be = Ye[Me.tier], fe = this.scale, {
-           burst: ce[Pe](fe),
-           spark: pe(Be, fe),
-           rain: [ze("#ffc83d", fe, 16), xe("#ffc83d", fe), xe("#fff1b8", fe)]
-         }), this.resize()
-       }
-       resize() {
-         const {
- ... (189 more removed lines; see GitHub link above)
+     async function mr(rr) {
```

#### 25. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L960-L1068` → after: `L431-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R431) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L431-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L431-L441) · [Before (L960-L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L960-L1068)

```diff
-       const Xe = `${ve}:t${we}`,
-         [Ge] = (0, Be.useState)((() => function(ee, Me) {
-           const [Pe] = ee.cosmeticPacks;
-           let Be = null;
-           if ((0, eM.c)(ee) ? Be = "rank" : void 0 === Pe && ee.premiumCurrency > 0 && (Be = "gems"), void 0 === Pe) return {
-             cosmetics: Me,
-             badge: Be
-           };
-           const fe = (0, MM.h)(Pe),
-             Ee = void 0 === fe ? void 0 : PM.e[fe];
-           if (void 0 !== Ee) return {
-             cosmetics: Ee.cosmetics,
-             badge: Be
-           };
-           const Ne = {
-               ...Me
- ... (93 more removed lines; see GitHub link above)
+       await Rr.n.load();
+       const tr = {
+           name: rr.name,
+           info: null,
+           colour: null !== (Lr = rr.nameColour) && void 0 !== Lr ? Lr : "default",
+           ranks: rr.ranks,
+           effects: [],
+           health: null,
+           gb: null,
+           hideNameSeed: null,
+           player: !rr.isYou && void 0 === rr.relation
```

#### 26. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1070-L1197` → after: `L443-L452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L443-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L443-L452) · [Before (L1070-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1070-L1197)

```diff
-         FM = () => {
-           var ee;
-           De || (0, Fe.reportAnalyticsClick)({
-             id: "gift.open_skip",
-             value: `${Xe}:${Ve}`
-           }), null === (ee = he.current) || void 0 === ee || ee.skip()
-         },
-         gM = He || ze || ce,
-         UM = "arrive" === Ve || "wait" === Ve || "charge" === Ve,
-         KM = "charge" === Ve || "reveal" === Ve || "card" === Ve || "wait" === Ve && gM,
-         kM = {
-           "--gift-tier": Ye[we]
-         };
-       return (0, ue.jsx)(Ue.c, {
-         className: "GiftOpeningScreen",
-         close: "done" === Ve ? QM : KM ? FM : () => {},
- ... (112 more removed lines; see GitHub link above)
+         pr = document.createElement("canvas");
+       pr.getContext("2d", {
+         willReadFrequently: !0
+       });
+       const [sr, Kr] = (0, Sr.e)((0, Sr.f)(Sr.c.Nametag, tr), pr, !0);
+       return 0 === sr || 0 === Kr ? null : {
+         src: pr.toDataURL("image/png"),
+         width: sr,
+         height: Kr
+       }
```

#### 27. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1200` → after: `L455`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L455)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L455) · [Before (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1200)

```diff
-   36202: (ee, Me, Pe) => {
+   36017: (rr, Lr, tr) => {
```

#### 28. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1203-L1204` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L458-L459) · [Before (L1203-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1203-L1204)

```diff
-       f: () => fe,
-       j: () => Ke
+       g: () => sr,
+       k: () => Nr
```

#### 29. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1206` → after: `L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L461) · [Before (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1206)

```diff
-     var Be = Pe(1820);
+     var pr = tr(1781);
```

#### 30. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1212` → after: `L467`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L467) · [Before (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1212)

```diff
-         yaw: Qe.store.yaw + (null !== (Me = Be.e[ee].previewYaw) && void 0 !== Me ? Me : 0)
+         yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
```

#### 31. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1342` → after: `L597`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L597) · [Before (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1342)

```diff
-   36198: (ee, Me, Pe) => {
+   36010: (rr, Lr, tr) => {
```

#### 32. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1344-L1346` → after: `L599-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R599) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L599-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L599-L601) · [Before (L1344-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1344-L1346)

```diff
-       d: () => Be.e,
-       g: () => Be.f,
-       i: () => Be.j
+       e: () => pr.e,
+       g: () => pr.g,
+       i: () => pr.k
```

#### 33. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1348` → after: `L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L603) · [Before (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1348)

```diff
-     var Be = Pe(36202);
+     var pr = tr(36017);
```

#### 34. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1361` → after: `L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R616) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L616) · [Before (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1361)

```diff
-         this.sharesCharacter = !0, this.mobScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(274), Pe.e(290) … [truncated]
+         this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291) … [truncated]
```

#### 35. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1376` → after: `L631`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L631) · [Before (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1376)

```diff
-     Be.j.setDefaultHost((() => new Ee))
+     pr.k.setDefaultHost((() => new Kr))
```

#### 36. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1378` → after: `L633`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R633) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L633) · [Before (L1378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1378)

```diff
-   38867: (ee, Me, Pe) => {
+   38127: (rr, Lr, tr) => {
```

#### 37. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1381-L1383` → after: `L636-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L636-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L636-L651) · [Before (L1381-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1381-L1383)

```diff
-       h: () => ge,
-       i: () => Ne,
-       m: () => Qe
+       g: () => Kr
+     });
+     const pr = 4e5,
+       sr = 2;
+ 
+     function Kr(rr, Lr, tr) {
+       let [Kr, Cr] = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : [rr, Lr], br = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : pr, kr = Math.min(Number.isFinite(tr) && tr > 0 ? tr : 1, sr);
+       const Sr = Math.max(0, Kr, rr) * Math.max(0, Cr, Lr) * kr * kr;
+       return Sr > br && (kr *= Math.sqrt(br / Sr)), [Math.max(1, Math.floor(Math.max(0, rr) * kr)), Math.max(1, Math.floor(Math.max(0, Lr) * kr))]
+     }
+   },
+   35995: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       b: () => pr,
+       f: () => Nr,
+       i: () => Rr
```

#### 38. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1385-L1386` → after: `L653-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R653) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L653-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L653-L667) · [Before (L1385-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1385-L1386)

```diff
-     var Be = Pe(666),
-       fe = Pe(2595);
+     const pr = .01,
+       sr = .08,
+       Kr = .01,
+       Cr = 5,
+       br = 100,
+       kr = 40,
+       Sr = 800;
+ 
+     function Rr(rr, Lr, tr) {
+       return {
+         ...rr,
+         alpha: rr.alpha - Lr * pr,
+         beta: Math.min(Math.PI - Kr, Math.max(Kr, rr.beta - tr * pr))
+       }
+     }
```

#### 39. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1389` → after: `L670-L716`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L670-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L670-L716) · [Before (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1389)

```diff
-       return ee === (0, fe.h)().OW ? (0, fe.h)().rW : ee
+       const {
+         canvas: Lr
+       } = rr;
+       let tr = null;
+       const pr = rr => {
+           var pr;
+           tr = {
+             pointer: rr.pointerId,
+             x: rr.clientX,
+             y: rr.clientY
+           }, null === (pr = Lr.setPointerCapture) || void 0 === pr || pr.call(Lr, rr.pointerId)
+         },
+         Kr = Lr => {
+           var pr;
+           const sr = rr.orbit;
+           if ((null === (pr = tr) || void 0 === pr ? void 0 : pr.pointer) !== Lr.pointerId || null === sr) return;
+ ... (31 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1392-L1394` → after: `L738-L751`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R738) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L738-L751)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L738-L751) · [Before (L1392-L1394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1392-L1394)

```diff
-     function Ne(ee, Me) {
-       const Pe = Ee(Me);
-       return String(Pe) === String(ee.rW) ? ee.rW : Pe
+     function Rr() {
+       0 === Kr && (Cr = !1, br = !1), Kr++;
+       let rr = !1;
+       return () => {
+         rr || (rr = !0, Kr--)
+       }
+     }
+ 
+     function Nr(rr) {
+       rr && (br = !0)
+     }
+ 
+     function yr() {
+       return br
```

#### 41. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1398` → after: `L755-L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L755-L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L755-L769) · [Before (L1398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1398)

```diff
-       return !(0, Be.M)(ee) && Ee(ee) === (0, fe.h)().rW
+       Cr = rr
+     }
+ 
+     function Br() {
+       return Kr > 0
+     }
+ 
+     function ar(rr) {
+       return !(Kr > 0 && (Cr || rr - kr < 1e3 / pr - sr)) && (kr = rr, !0)
+     }
+ 
+     function er(rr) {
+       return Sr.push(rr), () => {
+         Sr = Sr.filter((Lr => Lr !== rr))
+       }
```

#### 42. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1403` → after: `L773-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R773) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L773-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L773-L780) · [Before (L1403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1403)

```diff
-       return (0, fe.h)().physics[Fe][1]
+       if (0 === Sr.length) return;
+       const rr = Sr;
+       Sr = [];
+       for (const tr of rr) try {
+         tr()
+       } catch (Lr) {
+         console.warn("[bloxd-previews] an after-draw callback threw", Lr)
+       }
```

#### 43. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1406` → after: `L783-L786`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L783-L786)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L783-L786) · [Before (L1406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1406)

```diff
-   38853: (ee, Me, Pe) => {
+   38487: (rr, Lr, tr) => {
+     function pr(rr) {
+       return "fetch" === rr || "timeout" === rr || "integrity" === rr ? "download" : "browser"
+     }
```

#### 44. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1408` → after: `L788-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L788-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L788-L795) · [Before (L1408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1408)

```diff
-       b: () => ve
+       e: () => sr,
+       i: () => kr,
+       k: () => Rr,
+       o: () => br,
+       r: () => Cr,
+       t: () => Sr,
+       u: () => pr,
+       v: () => Kr
```

#### 45. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1410-L1512` → after: `L797-L823`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R797) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L797-L823)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L797-L823) · [Before (L1410-L1512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1410-L1512)

```diff
-     var Be = Pe(38855),
-       fe = Pe(219),
-       Ee = Pe(6016),
-       Ne = Pe(38859),
-       Qe = Pe(38862),
-       Fe = Pe(38921),
-       ge = Pe(38867),
-       Ue = Pe(359),
-       Ke = Pe.n(Ue),
-       ke = Pe(2595),
-       ie = Pe(38919),
-       de = Pe(26),
-       me = Pe(24),
-       Oe = Pe(38875),
-       Re = Pe(38883),
-       ue = Pe(38885),
- ... (87 more removed lines; see GitHub link above)
+     const sr = "https://discord.gg/playbloxd";
+ 
+     function Kr(rr, Lr) {
+       return "download" === rr ? {
+         icon: "wifi",
+         title: "wasmScreens:downloadFailedTitle",
+         help: "wasmScreens:downloadFailedHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
+       } : "memory" === rr || "noContext" === rr || "graphicsLost" === rr ? {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${rr}Title`,
+         help: `wasmUnsupported:${rr}Help${Lr?"App":""}`,
+         helpValues: {},
+ ... (11 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1514-L1515` → after: `L825-L830`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L825-L830)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L825-L830) · [Before (L1514-L1515)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1514-L1515)

```diff
-       liveHowl() {
-         return this._unloaded ? null : this._howl
+     }
+ 
+     function Cr(rr, Lr) {
+       return {
+         ...Kr(rr, Lr),
+         help: Lr ? "wasmUnsupported:stillBlockedHelpApp" : `wasmUnsupported:${rr}StillHelp`
```

#### 47. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1517-L1518` → after: `L832-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R832) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L832-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L832-L842) · [Before (L1517-L1518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1517-L1518)

```diff
-       loaded() {
-         return "loaded" === this._howl.state()
+     }
+ 
+     function br(rr) {
+       return {
+         icon: "face-dizzy",
+         title: `wasmUnsupported:${rr}Title`,
+         help: "wasmScreens:noContextHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:tryAgain",
+         cancel: "general:back"
```

#### 48. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1520-L1523` → after: `L844-L856`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L844-L856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L844-L856) · [Before (L1520-L1523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1520-L1523)

```diff
-       unloadOnceIdle() {
-         (0, Ne.c)(this._howl, (() => {
-           this._unloaded = !0
-         }))
+     }
+ 
+     function kr(rr, Lr) {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:crashTitle",
+         help: Lr ? "wasmScreens:crashHelp" : "wasmScreens:crashHelpNoDiscord",
+         helpValues: {
+           code: rr.code
+         },
+         discordLink: Lr,
+         confirm: "general:reload",
+         cancel: "general:back"
```

#### 49. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1525-L1526` → after: `L858-L868`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R858) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L858-L868)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L858-L868) · [Before (L1525-L1526)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1525-L1526)

```diff
-       setGlobalVolume(ee) {
-         this._volumeMultiplier.setMultiplierType("globalVolume", ee), this._howl.volume(ee)
+     }
+ 
+     function Sr() {
+       return {
+         icon: "face-dizzy",
+         title: "wasmScreens:turnstilePageTitle",
+         help: "wasmScreens:turnstilePageHelp",
+         helpValues: {},
+         discordLink: !1,
+         confirm: "general:ok",
+         cancel: null
```

#### 50. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1528-L1555` → after: `L870-L882`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R870) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L870-L882)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L870-L882) · [Before (L1528-L1555)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1528-L1555)

```diff
-       _setPannerAttr(ee) {
-         let {
-           id: Me,
-           coneInnerAngle: Pe = 360,
-           coneOuterAngle: Be = 360,
-           coneOuterGain: fe = 0,
-           distanceModel: Ee = "inverse",
-           maxDistance: Ne = 1e3,
-           panningModel: Qe = "HRTF",
-           refDistance: Fe = ie.h,
-           rolloffFactor: ge = 1
-         } = ee;
-         const Ue = this.liveHowl();
-         if (null === Ue) return;
-         Ue.pannerAttr({
-           coneOuterAngle: Be
- ... (12 more removed lines; see GitHub link above)
+     }
+ 
+     function Rr(rr, Lr, tr) {
+       return {
+         icon: "wifi",
+         title: "wasmScreens:disconnectedTitle",
+         help: tr ? "wasmScreens:reconnectingHelp" : "wasmScreens:disconnectedHelp",
+         helpValues: {
+           reason: rr.reason
+         },
+         discordLink: null === rr.name,
+         confirm: Lr ? "general:reconnect" : rr.requiresRefresh ? "general:reload" : "general:ok",
+         cancel: null
```

#### 51. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1558-L1562` → after: `L885-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L885-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L885-L893) · [Before (L1558-L1562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1558-L1562)

```diff
-     const ve = new class {
-       constructor() {
-         this.stereoSounds = {}, this.spatialSounds = {}, this.spatialVoices = new Oe.d, this.idlePreloads = new Set, this.idlePreloadGeneration = 0, de.i.subscribe("appManagerUpdated|soundVolume", (ee => {
-           const Me = Object.values(this.stereoSounds).concat(Object.values(this.spatialSounds));
-           for (const Pe of Me) Pe.setGlobalVolume(ee)
+   },
+   38263: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => sr
+     });
+     const pr = {
+       wait: function(rr) {
+         return new Promise((Lr => {
+           setTimeout(Lr, rr)
```

#### 52. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1564-L1605` → after: `L895-L907`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R895) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L895-L907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L895-L907) · [Before (L1564-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1564-L1605)

```diff
-       }
-       play(ee, Me) {
-         var Pe;
-         let Ee, Ne = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null === (Pe = (0, ke.h)()) || void 0 === Pe ? void 0 : Pe.rW,
-           Qe = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ie.g,
-           Fe = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ie.h,
-           Ue = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-         var de;
-         (0, ke.h)() ? Ee = !!Array.isArray(Ne) || (0, ge.e)(Ne) !== (null === (de = (0, ke.h)()) || void 0 === de ? void 0 : de.rW): Ee = !1;
-         const me = (0, Be.i)(ee),
-           Re = this.loadSound(Ee ? this.spatialSounds : this.stereoSounds, ee);
-         if (!Ee) {
-           const ee = Re.play(Ue);
-           return ee.setRelativeVolume(Me), ee
-         }
-         const ue = (0, ke.h)(),
- ... (26 more removed lines; see GitHub link above)
+       },
+       stallMs: 2e4
+     };
+     class sr {
+       constructor(rr) {
+         let Lr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
+           tr = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pr;
+         this.url = rr, this.options = Lr, this.timing = tr, this.fetched = null, this.fetchAbort = null, this.scriptUrl = void 0, this.scriptUrl = rr
+       }
+       ready() {
+         if (null === this.fetched) {
+           const rr = new AbortController;
+           this.fetchAbort = rr, this.fetched = this.fetchWithRetries(rr.signal).then((Lr => (this.fetchAbort === rr && (this.fetchAbort = null), Lr)))
```

#### 53. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1607-L1609` → after: `L909`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L909)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L909) · [Before (L1607-L1609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1607-L1609)

```diff
-         return be = Re.play(Ue), be.setRelativeVolume(Me), be.setPannerAttr({
-           refDistance: Fe
-         }), be.setPosition([Ze[0], Ze[1] + fe.e.UR * fe.e.playerEyeToHeightRatio, Ze[2]]), !Ue && (0, re.e)() && (0, re.d)(me, ee, Ze[0] - Se[0], Ze[2] - Se[2]), be
+         return this.fetched
```

#### 54. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1611-L1614` → after: `L911-L912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R911) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L911-L912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L911-L912) · [Before (L1611-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1611-L1614)

```diff
-       preload(ee) {
-         const Me = (0, Be.q)(ee) ? [ee] : (0, Be.C)(ee);
-         if (0 === Me.length) throw new Error(`Invalid sound name ${ee} (no sound has it or starts with it)`);
-         for (const Pe of Me) this.loadSound(this.stereoSounds, Pe)
+       cancel() {
+         null !== this.fetchAbort && (this.fetchAbort.abort(), this.fetchAbort = null, this.fetched = null)
```

#### 55. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1616-L1632` → after: `L914-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L914-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L914-L915) · [Before (L1616-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1616-L1632)

```diff
-       preloadAtIdle(ee) {
-         let Me = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ze.d;
-         const Pe = ee.filter((ee => !this.idlePreloads.has(ee)));
-         for (const fe of Pe) this.idlePreloads.add(fe);
-         const Be = this.idlePreloadGeneration;
-         (0, ue.c)(Pe, {
-           ...Me,
-           Le: () => Be !== this.idlePreloadGeneration,
-           fetchFile: ee => {
-             this.idlePreloads.delete(ee);
-             try {
-               return this.preload(ee), Promise.resolve()
-             } catch (Me) {
-               return Promise.reject(Me)
-             }
-           }
- ... (1 more removed lines; see GitHub link above)
+       forgetFailedFetch() {
+         this.fetched = null
```

#### 56. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1634-L1642` → after: `L917-L918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L917-L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L917-L918) · [Before (L1634-L1642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1634-L1642)

```diff
-       loadSound(ee, Me) {
-         const Pe = ee[Me];
-         if (Pe) return Pe;
-         const fe = this.makeSound(ee, Me);
-         for (const Ne of null !== (Ee = (0, Be.u)(Me)) && void 0 !== Ee ? Ee : []) {
-           var Ee;
-           ee[Ne] || this.makeSound(ee, Ne)
-         }
-         return fe
+       get href() {
+         return this.url.href
```

#### 57. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1644-L1647` → after: `L920-L921`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L920-L921)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L920-L921) · [Before (L1644-L1647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1644-L1647)

```diff
-       makeSound(ee, Me) {
-         (0, Ze.f)(Me);
-         const Pe = new be(Me);
-         return Pe.setGlobalVolume(me.d.get("soundVolume")), ee[Me] = Pe, Pe
+       start() {
+         return new Worker(this.scriptUrl, this.options)
```

#### 58. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1649-L1650` → after: `L923-L929`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R923) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L923-L929)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L923-L929) · [Before (L1649-L1650)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1649-L1650)

```diff
-       freeSoundsAfterGame() {
-         (0, Se.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
+       async fetchWithRetries(rr) {
+         for (let Lr = 0;; Lr++) {
+           const tr = new URL(this.url);
+           if (Lr > 0 && tr.searchParams.set("cache-bust", `${Date.now()}-${Lr}`), await this.fetchWhole(tr, rr)) return this.scriptUrl = tr, !0;
+           if (Lr >= 3 || rr.aborted) return !1;
+           if (await this.timing.wait(500 * 2 ** Lr), rr.aborted) return !1
+         }
```

#### 59. `bundles/bloxd.io/chunks/js/240.js` (Changed code · before: `L1652-L1654` → after: `L931-L964`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1R931) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-9462ac3fd122a3efd31c87d50b5740bfa5380c6cf3a4e3d92676c7fa6a5be4a1) · [After (L931-L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/240.js#L931-L964) · [Before (L1652-L1654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/240.js#L1652-L1654)

```diff
-       freeSounds() {
-         for (const ee of [this.stereoSounds, this.spatialSounds])
-           for (const [Me, Pe] of Object.entries(ee)) !Re.c.has((0, Be.i)(Me)) && Pe.loaded() && (Pe.unloadOnceIdle(), delete ee[Me])
+       async fetchWhole(rr, Lr) {
+         const tr = new AbortController;
+         let pr;
+         const sr = () => {
+             clearTimeout(pr), pr = setTimeout((() => {
+               tr.abort()
+             }), this.timing.stallMs)
+           },
+           Kr = () => {
+             tr.abort()
+           };
+         Lr.addEventListener("abort", Kr, {
+           once: !0
+         }), sr();
+         try {
+           var Cr;
+ ... (18 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/241.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/241.js` (25 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5)

#### 1. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L4-L6)

```diff
-   54957: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Ee
+   38558: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       GiftOpening: () => CL
```

#### 2. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L8-L9` → after: `L8-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L8-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L8-L27) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L8-L9)

```diff
-     var Be = Pe(59),
-       fe = Pe(4009);
+     var pr = tr(72),
+       sr = tr(1218),
+       Kr = tr.n(sr),
+       Cr = tr(1317),
+       br = tr(26),
+       kr = tr(1703),
+       Sr = tr(36010),
+       Rr = tr(5671),
+       Nr = tr(1678),
+       yr = tr(1554),
+       qr = tr(3592),
+       Br = tr(3955),
+       ar = tr(3534),
+       er = tr(1239),
+       Zr = tr(4693),
+       vr = tr(1423);
+ ... (4 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L11-L26` → after: `L29-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L29-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L29-L93) · [Before (L11-L26)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L11-L26)

```diff
-     function Ee(ee, Me, Pe) {
-       const Ee = (0, Be.useRef)(null),
-         {
-           width: Ne,
-           height: Qe
-         } = (0, fe.b)(ee);
-       (0, Be.useEffect)((() => {
-         const Pe = Me(ee.current);
-         return Ee.current = Pe, () => {
-           Pe.close(), Ee.current = null
-         }
-       }), [ee, Me]), (0, Be.useEffect)((() => {
-         Ne <= 0 || Qe <= 0 || Ee.current.resize(Ne, Qe)
-       }), [Ne, Qe]), (0, Be.useEffect)((() => {
-         Ee.current.show(Pe)
-       }), [Pe])
+     function xr(rr) {
+       let {
+         wrap: Lr,
+         className: tr,
+         rootRef: pr,
+         bodyRef: sr,
+         lidRef: Cr,
+         seamRef: br
+       } = rr;
+       const kr = wr[Lr];
+       return (0, vr.jsxs)("div", {
+         className: Kr()("GiftBox", `GiftBoxWrap_${Lr}`, tr),
+         ref: pr,
+         children: [(0, vr.jsx)("div", {
+           className: "GiftBoxPlinth"
+         }), (0, vr.jsxs)("div", {
+ ... (49 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L28-L36` → after: `L95-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R95) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L95-L97) · [Before (L28-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L28-L36)

```diff
-   },
-   54953: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => ke,
-       h: () => Ke,
-       l: () => Fe
-     });
-     var Be = Pe(39621),
-       fe = Pe(41247);
+     var jr = tr(5397),
+       gr = tr(4572),
+       cr = tr(3367);
```

#### 5. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L39-L46` → after: `L100-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R100) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L100-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L100-L107) · [Before (L39-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L39-L46)

```diff
-       let [Pe, Be, fe] = ee;
-       return [0, .5, 1].map((ee => ({
-         timeFraction: ee,
-         rotation: {
-           eN: "catmull-rom-spline",
-           point: [Pe, Be, fe + (.5 === ee ? Me : 0)]
-         }
-       })))
+       const [tr] = Lr.cosmeticPacks;
+       return void 0 !== tr ? (0, cr.g)(tr) : Lr.superDays > 0 ? rr("paymentHistory:superRankDays", {
+         count: Lr.superDays
+       }) : Lr.hyperDays > 0 ? rr("paymentHistory:hyperRankDays", {
+         count: Lr.hyperDays
+       }) : rr("paymentHistory:premiumCurrency", {
+         count: Lr.premiumCurrency
+       })
```

#### 6. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L49` → after: `L110-L114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L110-L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L110-L114) · [Before (L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L49)

```diff
-     function Ne(ee, Me, Pe) {
+     function fr(rr) {
+       var Lr, tr;
+       const {
+         t: pr
+       } = (0, Cr.z)(), sr = gr.k.find((Lr => Lr.id === rr.message));
```

#### 7. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L51-L73` → after: `L116-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L116-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L116-L204) · [Before (L51-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L51-L73)

```diff
-         cE: 3200,
-         loop: !0,
-         sE: {
-           Root: {
-             timeline: [0, .5, 1].map((ee => ({
-               timeFraction: ee,
-               position: {
-                 eN: "catmull-rom-spline",
-                 point: [0, .5 === ee ? .18 : 0, 0]
-               }
-             })))
-           },
-           HeadMesh: {
-             timeline: [0, .25, .75, 1].map((ee => ({
-               timeFraction: ee,
-               rotation: {
- ... (7 more removed lines; see GitHub link above)
+         message: void 0 === sr ? null : pr(sr.key, {
+           name: rr.recipientName,
+           level: null !== (Lr = rr.senderLevel) && void 0 !== Lr ? Lr : 1,
+           tier: null !== (tr = rr.tierLabel) && void 0 !== tr ? tr : ""
+         }),
+         level: null === rr.senderLevel || "levelFlex" === (null === sr || void 0 === sr ? void 0 : sr.kind) ? null : pr("giftOpening:gifterLevel", {
+           level: rr.senderLevel
+         })
+       }
+     }
+ 
+     function ur(rr) {
+       let {
+         gift: Lr,
+         shown: tr
+       } = rr;
+ ... (73 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L75-L77` → after: `L206-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L206-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L206-L405) · [Before (L75-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L75-L77)

```diff
-           ArmRightMesh: {
-             timeline: Ee(Me, -Pe)
-           }
+           children: Sr("general:customize")
+         }), (0, vr.jsx)(Nr.d, {
+           className: "GiftOpeningButton",
+           padDefaultFocus: !qr,
+           touchPressOn: "pointerup",
+           onClick: Kr,
+           children: Sr(tr ? "giftOpening:back" : "giftOpening:done")
+         })]
+       })
+     }
+     var Yr = tr(38562);
+     const Fr = {
+         1: "harp_pling",
+         2: "exp_levelup",
+         3: "trumpetFlare"
+       },
+ ... (184 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L96` → after: `L638-L640`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L638-L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L638-L640) · [Before (L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L96)

```diff
-       return Be.set(ee, Me), ee
+       return dr(16, Lr, ((Lr, tr) => {
+         Lr.fillStyle = rr, Lr.fillRect(.3 * tr, 0, .4 * tr, tr)
+       }))
```

#### 10. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L101` → after: `L960-L1197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R960) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L960-L1197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L960-L1197) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L101)

```diff
-       return null !== (Me = Be.get(ee)) && void 0 !== Me ? Me : null
+       const nr = `${fr}:t${Fr}`,
+         [Tr] = (0, pr.useState)((() => function(rr, Lr) {
+           const [tr] = rr.cosmeticPacks;
+           let pr = null;
+           if ((0, rL.f)(rr) ? pr = "rank" : void 0 === tr && rr.premiumCurrency > 0 && (pr = "gems"), void 0 === tr) return {
+             cosmetics: Lr,
+             badge: pr
+           };
+           const sr = (0, LL.c)(tr),
+             Kr = void 0 === sr ? void 0 : tL.b[sr];
+           if (void 0 !== Kr) return {
+             cosmetics: Kr.cosmetics,
+             badge: pr
+           };
+           const Cr = {
+               ...Lr
+ ... (222 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L104` → after: `L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1200) · [Before (L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L104)

```diff
-   36202: (ee, Me, Pe) => {
+   36017: (rr, Lr, tr) => {
```

#### 12. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L107-L108` → after: `L1203-L1204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1203) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1203-L1204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1203-L1204) · [Before (L107-L108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L107-L108)

```diff
-       f: () => fe,
-       j: () => Ke
+       g: () => sr,
+       k: () => Nr
```

#### 13. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L110` → after: `L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1206) · [Before (L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L110)

```diff
-     var Be = Pe(1820);
+     var pr = tr(1781);
```

#### 14. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L116` → after: `L1212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1212) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L116)

```diff
-         yaw: Qe.store.yaw + (null !== (Me = Be.e[ee].previewYaw) && void 0 !== Me ? Me : 0)
+         yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
```

#### 15. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L246` → after: `L1342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1342) · [Before (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L246)

```diff
-   36198: (ee, Me, Pe) => {
+   36010: (rr, Lr, tr) => {
```

#### 16. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L248-L250` → after: `L1344-L1346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1344-L1346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1344-L1346) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L248-L250)

```diff
-       d: () => Be.e,
-       g: () => Be.f,
-       i: () => Be.j
+       e: () => pr.e,
+       g: () => pr.g,
+       i: () => pr.k
```

#### 17. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L252` → after: `L1348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1348) · [Before (L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L252)

```diff
-     var Be = Pe(36202);
+     var pr = tr(36017);
```

#### 18. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L265` → after: `L1361`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1361) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L265)

```diff
-         this.sharesCharacter = !0, this.mobScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(274), Pe.e(290) … [truncated]
+         this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291) … [truncated]
```

#### 19. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L280` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1376) · [Before (L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L280)

```diff
-     Be.j.setDefaultHost((() => new Ee))
+     pr.k.setDefaultHost((() => new Kr))
```

#### 20. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L282-L284` → after: `L1378-L1383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1378-L1383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1378-L1383) · [Before (L282-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L282-L284)

```diff
-   55422: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       FrontlineMvpLineup: () => Ke
+   38581: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => Kr,
+       e: () => Sr,
+       f: () => Cr,
+       i: () => br
```

#### 21. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L286-L292` → after: `L1385-L1386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1385-L1386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1385-L1386) · [Before (L286-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L286-L292)

```diff
-     var Be = Pe(59),
-       fe = Pe(1251),
-       Ee = Pe.n(fe),
-       Ne = Pe(36198),
-       Qe = Pe(54953),
-       Fe = Pe(54957),
-       ge = Pe(1456);
+     var pr = tr(674),
+       sr = tr(2600);
```

#### 22. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L295` → after: `L1389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1389) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1389) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L295)

```diff
-       return Ne.i.openMobLineup(ee)
+       return rr === (0, sr.g)().BX ? (0, sr.g)().EX : rr
```

#### 23. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L297-L313` → after: `L1391-L1509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1391-L1509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1391-L1509) · [Before (L297-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L297-L313)

```diff
-     const Ke = (0, Be.memo)((function(ee) {
-       let {
-         players: Me,
-         className: Pe
-       } = ee;
-       const fe = (0, Be.useRef)(null),
-         Ne = (0, Be.useMemo)((() => Me.map((ee => {
-           let {
-             cosmetics: Me,
-             size: Pe,
-             heldGun: Be
-           } = ee;
-           return {
-             cosmetics: Me,
-             size: Pe,
-             eJ: Be.name,
- ... (1 more removed lines; see GitHub link above)
+ 
+     function Cr(rr, Lr) {
+       const tr = Kr(Lr);
+       return String(tr) === String(rr.EX) ? rr.EX : tr
+     }
+ 
+     function br(rr) {
+       return !(0, pr.R)(rr) && Kr(rr) === (0, sr.g)().EX
+     }
+     const kr = "gravity";
+ 
+     function Sr() {
+       return (0, sr.g)().physics[kr][1]
+     }
+   },
+   38562: (rr, Lr, tr) => {
+ ... (103 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L315-L329` → after: `L1511-L1629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1511-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1511-L1629) · [Before (L315-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L315-L329)

```diff
-         }))), [Me]),
-         Ke = function(ee) {
-           const [Me, Pe] = (0, Be.useState)([]);
-           return (0, Be.useEffect)((() => {
-             Pe(ee.map((() => !1)));
-             const Me = ee.map(((ee, Me) => {
-               let {
-                 showAfterMs: Be
-               } = ee;
-               return window.setTimeout((() => {
-                 Pe((ee => ee.map(((ee, Pe) => ee || Pe === Me))))
-               }), Be)
-             }));
-             return () => {
-               for (const ee of Me) window.clearTimeout(ee)
+         };
+         return pr
+       }
+       liveHowl() {
+         return this._unloaded ? null : this._howl
+       }
+       loaded() {
+         return "loaded" === this._howl.state()
+       }
+       unloadOnceIdle() {
+         (0, Cr.d)(this._howl, (() => {
+           this._unloaded = !0
+         }))
+       }
+       setGlobalVolume(rr) {
+         this._volumeMultiplier.setMultiplierType("globalVolume", rr), this._howl.volume(rr)
+ ... (103 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/241.js` (Changed code · before: `L331-L341` → after: `L1631-L1656`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5R1631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-6d5c4259fa7b594f7cdea93ee2be8715d030ce5aaee43e860b85e3b3b5a85dc5) · [After (L1631-L1656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/241.js#L1631-L1656) · [Before (L331-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/241.js#L331-L341)

```diff
-           }), [ee]), Me
-         }(Me),
-         ke = (0, Be.useMemo)((() => ({
-           figures: Ne,
-           shown: Ke
-         })), [Ne, Ke]);
-       return (0, Fe.d)(fe, Ue, ke), (0, ge.jsx)("div", {
-         className: Ee()("MobPreview", Pe),
-         ref: fe
-       })
-     }))
+           }
+         })
+       }
+       loadSound(rr, Lr) {
+         const tr = rr[Lr];
+         if (tr) return tr;
+         const sr = this.makeSound(rr, Lr);
+         for (const Cr of null !== (Kr = (0, pr.u)(Lr)) && void 0 !== Kr ? Kr : []) {
+           var Kr;
+           rr[Cr] || this.makeSound(rr, Cr)
+         }
+         return sr
+       }
+       makeSound(rr, Lr) {
+         (0, wr.e)(Lr);
+         const tr = new lr(Lr);
+ ... (10 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/242.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/242.js` (16 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee)

#### 1. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L4-L38` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L4) · [Before (L4-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L4-L38)

```diff
-   55202: (ee, Me, Pe) => {
-     Pe.r(Me), Pe.d(Me, {
-       MobPreview: () => Ke
-     });
-     var Be = Pe(59),
-       fe = Pe(1251),
-       Ee = Pe.n(fe),
-       Ne = Pe(54957),
-       Qe = Pe(36198),
-       Fe = Pe(54953),
-       ge = Pe(1456);
- 
-     function Ue(ee) {
-       return Qe.i.openMob(ee)
-     }
-     const Ke = (0, Be.memo)((function(ee) {
- ... (19 more removed lines; see GitHub link above)
+   54603: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L42-L43` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L8-L9) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L42-L43)

```diff
-     var Be = Pe(59),
-       fe = Pe(4009);
+     var pr = tr(72),
+       sr = tr(4122);
```

#### 3. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L50` → after: `L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L16) · [Before (L50)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L50)

```diff
-         } = (0, fe.b)(ee);
+         } = (0, sr.c)(rr);
```

#### 4. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L63-L70` → after: `L29-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR29) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L29-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L29-L36) · [Before (L63-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L63-L70)

```diff
-   54953: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => ke,
-       h: () => Ke,
-       l: () => Fe
-     });
-     var Be = Pe(39621),
-       fe = Pe(41247);
+   54598: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => yr,
+       g: () => Nr,
+       j: () => kr
+     });
+     var pr = tr(39351),
+       sr = tr(40987);
```

#### 5. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L77-L78` → after: `L43-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L43-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L43-L44) · [Before (L77-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L77-L78)

```diff
-           eN: "catmull-rom-spline",
-           point: [Pe, Be, fe + (.5 === ee ? Me : 0)]
+           RC: "catmull-rom-spline",
+           point: [tr, pr, sr + (.5 === rr ? Lr : 0)]
```

#### 6. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L85` → after: `L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L51) · [Before (L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L85)

```diff
-         cE: 3200,
+         KC: 3200,
```

#### 7. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L87` → after: `L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR53) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L53) · [Before (L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L87)

```diff
-         sE: {
+         bC: {
```

#### 8. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L92` → after: `L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L58) · [Before (L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L92)

```diff
-                 eN: "catmull-rom-spline",
+                 RC: "catmull-rom-spline",
```

#### 9. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L101` → after: `L67`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR67) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L67) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L101)

```diff
-                 eN: "catmull-rom-spline",
+                 RC: "catmull-rom-spline",
```

#### 10. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L116` → after: `L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L82) · [Before (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L116)

```diff
-       Fe = (0, fe.c)((0, Be.h)(Qe), "mobIdle"),
+       kr = (0, sr.e)((0, pr.f)(br), "mobIdle"),
```

#### 11. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L119-L122` → after: `L85-L88`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR85) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L85-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L85-L88) · [Before (L119-L122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L119-L122)

```diff
-       Ke = (0, fe.c)((0, Be.h)(ge), "gunReady"),
-       ke = (0, fe.c)((0, Be.h)(Ue), "gunAimed")
-   },
-   36202: (ee, Me, Pe) => {
+       Nr = (0, sr.e)((0, pr.f)(Sr), "gunReady"),
+       yr = (0, sr.e)((0, pr.f)(Rr), "gunAimed")
+   },
+   40987: (rr, Lr, tr) => {
```

#### 12. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L125-L128` → after: `L91-L110`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L91-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L91-L110) · [Before (L125-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L125-L128)

```diff
-       f: () => fe,
-       j: () => Ke
-     });
-     var Be = Pe(1820);
+       f: () => Kr
+     });
+     const pr = new WeakMap;
+ 
+     function sr(rr, Lr) {
+       return pr.set(rr, Lr), rr
+     }
+ 
+     function Kr(rr) {
+       var Lr;
+       return null !== (Lr = pr.get(rr)) && void 0 !== Lr ? Lr : null
+     }
+   },
+   36017: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => br,
+ ... (4 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L134` → after: `L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR116) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L116) · [Before (L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L134)

```diff
-         yaw: Qe.store.yaw + (null !== (Me = Be.e[ee].previewYaw) && void 0 !== Me ? Me : 0)
+         yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
```

#### 14. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L264-L270` → after: `L246-L252`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L246-L252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L246-L252) · [Before (L264-L270)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L264-L270)

```diff
-   36198: (ee, Me, Pe) => {
-     Pe.d(Me, {
-       d: () => Be.e,
-       g: () => Be.f,
-       i: () => Be.j
-     });
-     var Be = Pe(36202);
+   36010: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => pr.e,
+       g: () => pr.g,
+       i: () => pr.k
+     });
+     var pr = tr(36017);
```

#### 15. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L283` → after: `L265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR265) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L265) · [Before (L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L283)

```diff
-         this.sharesCharacter = !0, this.mobScene = new fe((() => Promise.all([Pe.e(89), Pe.e(278), Pe.e(277), Pe.e(302), Pe.e(119), Pe.e(303), Pe.e(93), Pe.e(90), Pe.e(300), Pe.e(91), Pe.e(92), Pe.e(310), Pe.e(304), Pe.e(309), Pe.e(307), Pe.e(299), Pe.e(322), Pe.e(274), Pe.e(290) … [truncated]
+         this.sharesCharacter = !0, this.mobScene = new sr((() => Promise.all([tr.e(89), tr.e(279), tr.e(278), tr.e(303), tr.e(119), tr.e(304), tr.e(93), tr.e(90), tr.e(301), tr.e(91), tr.e(92), tr.e(311), tr.e(305), tr.e(310), tr.e(308), tr.e(300), tr.e(323), tr.e(275), tr.e(291) … [truncated]
```

#### 16. `bundles/bloxd.io/chunks/js/242.js` (Changed code · before: `L298` → after: `L280-L341`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66eeR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-40cf48e7b5cc048b5be5143c6153188f249815ce3037e5e8c4bb1b1f8cfd66ee) · [After (L280-L341)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/242.js#L280-L341) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/242.js#L298)

```diff
-     Be.j.setDefaultHost((() => new Ee))
+     pr.k.setDefaultHost((() => new Kr))
+   },
+   55026: (rr, Lr, tr) => {
+     tr.r(Lr), tr.d(Lr, {
+       FrontlineMvpLineup: () => Nr
+     });
+     var pr = tr(72),
+       sr = tr(1218),
+       Kr = tr.n(sr),
+       Cr = tr(36010),
+       br = tr(54598),
+       kr = tr(54603),
+       Sr = tr(1423);
+ 
+     function Rr(rr) {
+       return Cr.i.openMobLineup(rr)
+ ... (46 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/243.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/243.js` (13 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9)

#### 1. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L4)

```diff
-   38844: (ee, Me, Pe) => {
+   54830: (rr, Lr, tr) => {
```

#### 2. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L6-L12` → after: `L6-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L6-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L6-L14) · [Before (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L6-L12)

```diff
-       default: () => PM
-     });
-     var Be = Pe(59);
-     const fe = "newPlayerDeal",
-       Ee = 36e5,
-       Ne = [4, 12, 20, 20, 30];
-     const Qe = 12 * Ee;
+       MobPreview: () => Nr
+     });
+     var pr = tr(72),
+       sr = tr(1218),
+       Kr = tr.n(sr),
+       Cr = tr(54603),
+       br = tr(36010),
+       kr = tr(54598),
+       Sr = tr(1423);
```

#### 3. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L15-L61` → after: `L17-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L17-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L17-L19) · [Before (L15-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L15-L61)

```diff
-       return ee - Qe
-     }
- 
-     function ge(ee, Me, Pe) {
-       const Be = Fe(Pe);
-       return Me >= Be && Me < Pe && (null === ee.lastShownAt || ee.lastShownAt < Be)
-     }
- 
-     function Ue(ee, Me) {
-       const {
-         arrival: Pe,
-         now: Be,
-         endsAt: fe,
-         playedOnDevice: Qe
-       } = Me;
-       return !(Be >= fe || !Qe) && (!(!ge(ee, Be, fe) && 0 !== ee.shownCount && null !== ee.lastShownAt) || "open" === Pe && Be - ee.lastShownAt >= (Fe = ee.shownCount, Ne[Math.min(Math.max(Fe, 1), Ne.length) - 1] * Ee));
- ... (31 more removed lines; see GitHub link above)
+       return br.i.openMob(rr)
+     }
+     const Nr = (0, pr.memo)((function(rr) {
```

#### 4. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L63-L408` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L21-L23) · [Before (L63-L408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L63-L408)

```diff
-         shownView: Me,
-         close: Pe,
-         shownAt: fe
-       } = ee;
-       const {
-         t: Ee
-       } = (0, Je.A)(), Ne = (0, oe.W)(), {
-         purchaseUnderWay: Qe,
-         notice: Fe,
-         needsLogin: ge,
-         buyPack: Ue
-       } = (0, ye.f)("popup", (() => {
-         Pe(!1)
-       })), Ke = null === Ne;
-       (0, Be.useEffect)((() => {
-         Ke && Pe(!1)
- ... (330 more removed lines; see GitHub link above)
+         mobType: Lr,
+         variation: tr = null,
+         animation: sr = kr.j,
```

#### 5. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L411-L417` → after: `L26-L34`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L26-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L26-L34) · [Before (L411-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L411-L417)

```diff
-       return (0, ie.jsxs)("span", {
-         className: Ee()("NewPlayerDealClock", Pe),
-         children: [(0, ie.jsx)(ge.c, {
-           name: "hourglass"
-         }), (0, ie.jsx)(Fe.h, {
-           toTime: Me
-         })]
+       const Nr = (0, pr.useRef)(null),
+         yr = (0, pr.useMemo)((() => ({
+           mobType: Lr,
+           variation: tr,
+           animation: sr
+         })), [Lr, tr, sr]);
+       return (0, Cr.d)(Nr, Rr, yr), (0, Sr.jsx)("div", {
+         className: Kr()("MobPreview", br),
+         ref: Nr
```

#### 6. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L419-L510` → after: `L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R36) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L36) · [Before (L419-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L419-L510)

```diff
-     }
- 
-     function me(ee) {
-       let {
-         offered: Me,
-         needsLogin: Pe,
-         busy: Be,
-         highlight: fe,
-         onBuy: Fe
-       } = ee;
-       const {
-         t: ge
-       } = (0, Ne.A)(), {
-         pack: de
-       } = Me, me = (0, Ke.d)(Me.package);
-       return (0, ie.jsxs)("div", {
- ... (76 more removed lines; see GitHub link above)
+     }))
```

#### 7. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L512` → after: `L38-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R38) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L38-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L38-L63) · [Before (L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L512)

```diff
-   36230: (ee, Me, Pe) => {
+   54603: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       d: () => Kr
+     });
+     var pr = tr(72),
+       sr = tr(4122);
+ 
+     function Kr(rr, Lr, tr) {
+       const Kr = (0, pr.useRef)(null),
+         {
+           width: Cr,
+           height: br
+         } = (0, sr.c)(rr);
+       (0, pr.useEffect)((() => {
+         const tr = Lr(rr.current);
+         return Kr.current = tr, () => {
+ ... (10 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L515-L537` → after: `L66-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R66) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L66-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L66-L70) · [Before (L515-L537)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L515-L537)

```diff
-       f: () => Ae
-     });
-     Pe(36221);
-     var Be = Pe(4370),
-       fe = Pe(1729),
-       Ee = Pe(3168),
-       Ne = Pe(4362),
-       Qe = Pe(4332),
-       Fe = Pe(4365),
-       ge = Pe(4321),
-       Ue = Pe(1355),
-       Ke = Pe(1605),
-       ke = Pe(1272),
-       ie = Pe(1702),
-       de = Pe(1585),
-       me = Pe(3491),
- ... (7 more removed lines; see GitHub link above)
+       g: () => Nr,
+       j: () => kr
+     });
+     var pr = tr(39351),
+       sr = tr(40987);
```

#### 9. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L540-L543` → after: `L73-L80`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R73) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L73-L80)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L73-L80) · [Before (L540-L543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L540-L543)

```diff
-       null !== ee && (0, Re.w)(ee) || ((0, fe.reportAnalyticsClick)({
-         id: "store.purchase_done",
-         value: `self:${Me.pack.packageId}`
-       }), null !== ee && (0, Re.A)(ee), ve(Me.pack.gems))
+       let [tr, pr, sr] = rr;
+       return [0, .5, 1].map((rr => ({
+         timeFraction: rr,
+         rotation: {
+           RC: "catmull-rom-spline",
+           point: [tr, pr, sr + (.5 === rr ? Lr : 0)]
+         }
+       })))
```

#### 10. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L547-L565` → after: `L84-L128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L84-L128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L84-L128) · [Before (L547-L565)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L547-L565)

```diff
-       const fe = (0, Re.e)(Me);
-       switch (ee.kind) {
-         case "completed":
-           De(fe, Pe);
-           break;
-         case "pending":
-         case "blocked":
-           Ee = ee.intentId, Ne = () => {
-             Oe.k.refresh(), De(fe, Pe)
-           }, Ie || (Ie = !0, re.listen()), re.follow(Ee, Ne);
-           break;
-         case "unknownPackage":
-           (0, Re.S)(Me, null);
-           break;
-         case "failed":
-           ee.errorKey === Be.d.newPlayerDealUnavailable && (0, Re.S)(Me, null)
- ... (3 more removed lines; see GitHub link above)
+       return {
+         KC: 3200,
+         loop: !0,
+         bC: {
+           Root: {
+             timeline: [0, .5, 1].map((rr => ({
+               timeFraction: rr,
+               position: {
+                 RC: "catmull-rom-spline",
+                 point: [0, .5 === rr ? .18 : 0, 0]
+               }
+             })))
+           },
+           HeadMesh: {
+             timeline: [0, .25, .75, 1].map((rr => ({
+               timeFraction: rr,
+ ... (29 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L568-L617` → after: `L131`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L131) · [Before (L568-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L568-L617)

```diff
-       Ke.NotificationProvider.showCustomPopup({
-         body: Me => (0, Se.jsx)(ne, {
-           gems: ee,
-           close: Me
-         }),
-         middleScreenPopupClassName: "NewPlayerDealAddedPopup",
-         disableExitButton: !0
-       })
-     }
- 
-     function ne(ee) {
-       let {
-         gems: Me,
-         close: Pe
-       } = ee;
-       const {
- ... (34 more removed lines; see GitHub link above)
+       var Lr;
```

#### 12. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L619-L636` → after: `L133-L260`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L133-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L133-L260) · [Before (L619-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L619-L636)

```diff
-         purchaseUnderWay: fe,
-         notice: Fe,
-         needsLogin: ie,
-         buyPack: function(Me, fe) {
-           (0, Re.L)("new_player_deal.buy", (0, Ze.e)(Me.arm, ee, fe.pack.packageId)), null === Ue ? ge(function(ee) {
-             return {
-               sku: ee.pack.packageId,
-               tier: ee.tier,
-               amount: ee.pack.gems,
-               bonusPercent: 0,
-               package: ee.package
-             }
-           }(fe), null, {
-             followPending: !1
-           }).then((ee => {
-             be(ee, Pe, fe)
- ... (2 more removed lines; see GitHub link above)
+         ...br.store,
+         yaw: br.store.yaw + (null !== (Lr = pr.b[rr].previewYaw) && void 0 !== Lr ? Lr : 0)
+       }
+     }
+     const Kr = {
+         yaw: .61 * Math.PI,
+         pitch: Math.PI / 2.05,
+         radius: 30,
+         target: [0, 0, 0]
+       },
+       Cr = {
+         ...Kr,
+         radius: 33,
+         target: [0, 3.9, 0]
+       },
+       br = {
+ ... (112 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/243.js` (Changed code · before: `L640` → after: `L264-L299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9R264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-4a939812a7d2962fe2206fe6257f0b5c618264562edc429b520fe8921fa2cea9) · [After (L264-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/243.js#L264-L299) · [Before (L640)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/243.js#L640)

```diff
-   36221: () => {}
+   36010: (rr, Lr, tr) => {
+     tr.d(Lr, {
+       e: () => pr.e,
+       g: () => pr.g,
+       i: () => pr.k
+     });
+     var pr = tr(36017);
+     class sr {
+       constructor(rr) {
+         this.load = rr, this.loaded = null, this.loading = null
+       }
+       run(rr) {
+         return null !== this.loaded ? rr(this.loaded) : (this.loading ??= this.load().then((rr => (this.loaded = rr, rr)), (rr => {
+           throw this.loading = null, rr
+         })), this.loading.then(rr))
+       }
+ ... (20 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/244.js` (1zrnn8.1a81ae0c → 31brog.767ccb17)

- **File**: `bundles/bloxd.io/chunks/js/244.js` (44 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38)

#### 1. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L2)

```diff
- export const ids = [244, 625];
+ export const ids = [244];
```

#### 2. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L4)

```diff
-   54905: (ee, Me, Pe) => {
+   38551: (rr, Lr, tr) => {
```

#### 3. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L6)

```diff
-       CharacterCustomisationUI: () => QM
+       default: () => tL
```

#### 4. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L8-L135` → after: `L8-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L8-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L8-L12) · [Before (L8-L135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L8-L135)

```diff
-     var Be = Pe(59),
-       fe = Pe(3159),
-       Ee = Pe(4928),
-       Ne = Pe(4908),
-       Qe = Pe(1272),
-       Fe = Pe(1276),
-       ge = Pe(1251),
-       Ue = Pe.n(ge),
-       Ke = Pe(1408),
-       ke = Pe(651),
-       ie = Pe(638),
-       de = Pe(1355),
-       me = Pe(3248),
-       Oe = Pe(1820),
-       Re = Pe(3738),
-       ue = Pe(36244),
- ... (112 more removed lines; see GitHub link above)
+     var pr = tr(72);
+     const sr = "newPlayerDeal",
+       Kr = 36e5,
+       Cr = [4, 12, 20, 20, 30];
+     const br = 12 * Kr;
```

#### 5. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L138-L151` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L15-L16) · [Before (L138-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L138-L151)

```diff
-       let {
-         wornOutfit: Me,
-         onApply: Pe,
-         onOverwrite: fe,
-         onDelete: Ee
-       } = ee;
-       const {
-         t: Ne
-       } = (0, de.A)(), {
-         accountId: Fe,
-         data: ge
-       } = (0, ne.f)(Je, !1), {
-         userContext: Ke
-       } = (0, Qe.c)();
+       return rr - br
+     }
```

#### 6. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L153-L235` → after: `L18-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L18-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L18-L20) · [Before (L153-L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L153-L235)

```diff
-       function ke(ee) {
-         var Pe;
-         return (0, ue.e)(null !== (Pe = Je.getState().data) && void 0 !== Pe ? Pe : [], Me, ee) ? (ae.h.showMessage({
-           translationKey: "homePage:outfitAlreadySaved"
-         }), !1) : (Je.save(ee, Me), !0)
-       }
-       return (0, Be.useEffect)((() => {
-         Je.ensureLoaded()
-       }), []), null === ge || Fe !== Ke.whamm ? null : (0, ze.jsxs)("div", {
-         className: "CosmeticPackGroup SavedOutfits",
-         children: [(0, ze.jsx)("div", {
-           className: "CosmeticPackGroupLabel",
-           children: (0, ze.jsx)("span", {
-             className: "CosmeticPackGroupLabelName",
-             children: Ne("homePage:myOutfits")
-           })
- ... (67 more removed lines; see GitHub link above)
+     function Sr(rr, Lr, tr) {
+       const pr = kr(tr);
+       return Lr >= pr && Lr < tr && (null === rr.lastShownAt || rr.lastShownAt < pr)
```

#### 7. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L240-L245` → after: `L23-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L23-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L23-L31) · [Before (L240-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L240-L245)

```diff
-     function se() {
-       (0, De.n)({
-         mode: "self",
-         source: "characterCustomisation",
-         openItem: "superRank"
-       })
+     function Rr(rr, Lr) {
+       const {
+         arrival: tr,
+         now: pr,
+         endsAt: sr,
+         playedOnDevice: br
+       } = Lr;
+       return !(pr >= sr || !br) && (!(!Sr(rr, pr, sr) && 0 !== rr.shownCount && null !== rr.lastShownAt) || "open" === tr && pr - rr.lastShownAt >= (kr = rr.shownCount, Cr[Math.min(Math.max(kr, 1), Cr.length) - 1] * Kr));
+       var kr
```

#### 8. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L250-L255` → after: `L63-L65`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L63-L65)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L63-L65) · [Before (L250-L255)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L250-L255)

```diff
-         lE: Me,
-         GE: Pe,
-         missingRanks: Be,
-         playerRanks: fe,
-         canBuy: Ee,
-         closePopup: Ne
+         shownView: Lr,
+         close: tr,
+         shownAt: sr
```

#### 9. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L259-L304` → after: `L69-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R69) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L69-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L69-L106) · [Before (L259-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L259-L304)

```diff
-       } = (0, de.A)(), Fe = (0, be.s)(Date.now()), ge = ie.s.find((ee => fe.includes(ee.rank))), Ue = Qe((void 0 === ge ? Fe : (0, be.l)(ge.id)).nameKey), {
-         title: Ke,
-         subtitle: me,
-         textOpts: Oe,
-         soldRankUnlocks: Re
-       } = function(ee, Me, Pe, Be) {
-         const fe = ee.find((ee => !(0, ie.i)(ie.s, ee)));
-         if (void 0 === fe) return {
-           title: Pe.unlockWithKey,
-           soldRankUnlocks: !0
-         };
-         if ("youtuber" === fe) return {
-           title: "homePage:youtuberCape",
-           subtitle: "homePage:youtuberCapeHow",
-           textOpts: {
-             subtitle: {
- ... (30 more removed lines; see GitHub link above)
+       } = (0, ir.z)(), Cr = (0, Yr.N)(), {
+         purchaseUnderWay: br,
+         notice: kr,
+         needsLogin: Sr,
+         buyPack: Rr
+       } = (0, Wr.g)("popup", (() => {
+         tr(!1)
+       })), Nr = null === Cr;
+       (0, pr.useEffect)((() => {
+         Nr && tr(!1)
+       }), [Nr, tr]);
+       const yr = null !== Cr && void 0 !== Cr ? Cr : Lr;
+       (0, pr.useLayoutEffect)((() => {
+         sr.current = performance.now()
+       }), [sr]);
+       const qr = rr => {
+ ... (22 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L306-L320` → after: `L108-L119`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L108-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L108-L119) · [Before (L306-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L306-L320)

```diff
-         } : {
-           text: "general:ok",
-           onClick: Ne
-         },
-         cancel: ue ? {
-           text: "general:cancel",
-           onClick: Ne
-         } : void 0,
-         children: (0, ze.jsx)("div", {
-           className: "RankLockedCosmeticPicture",
-           children: (0, ze.jsx)(Te.d, {
-             lE: Me,
-             GE: Pe
-           })
-         })
+         }), (0, Pr.jsx)(Dr.e, {
+           notice: kr,
+           className: "SmallTextBold NewPlayerDealNotice"
+         }), (0, Pr.jsx)(nr.F, {
+           className: "NewPlayerDealNoThanks",
+           onClick: () => {
+             qr((() => {
+               tr(!0)
+             }))
+           },
+           children: Kr("newPlayerDeal:noThanks")
+         })]
```

#### 11. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L347` → after: `L125-L126`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L125-L126)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L125-L126) · [Before (L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L347)

```diff
-         gets: Me
+         arm: Lr,
+         children: tr
```

#### 12. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L349-L371` → after: `L128-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L128-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L128-L130) · [Before (L349-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L349-L371)

```diff
-       const {
-         t: Pe
-       } = (0, de.A)();
-       return (0, ze.jsx)("div", {
-         className: "CharCustomisationGetTriedOn",
-         children: Me.map((ee => {
-           let {
-             kind: Me,
-             pack: Be
-           } = ee;
-           return (0, ze.jsxs)(Ie.o, {
-             className: "CharCustomisationGetPiece",
-             onClick: () => {
-               (0, Ve.h)(Be, "triedOnGet")
-             },
-             children: [(0, ze.jsx)(Ce.c, {
- ... (7 more removed lines; see GitHub link above)
+       return (0, pr.useEffect)((() => {
+         (0, Yr.G)(!0)
+       }), []), (0, Yr.Q)(Lr, "popup"), tr
```

#### 13. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L376-L399` → after: `L134-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L134-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L134-L145) · [Before (L376-L399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L376-L399)

```diff
-       let {
-         pack: Me,
-         ownedPacks: Pe,
-         showStoreLink: Be = !1,
-         children: fe
-       } = ee;
-       const {
-         t: Ee
-       } = (0, de.A)(), Ne = le.e[Me].purchasable && !Pe.includes(Me) && le.p.includes(Me), Qe = Ve.j[Me];
-       return (0, ze.jsxs)("div", {
-         className: Ue()("CosmeticPackGroup", {
-           CosmeticPackGroupLocked: Ne
-         }),
-         children: [Qe && (0, ze.jsx)(Qe, {}), (0, ze.jsxs)("div", {
-           className: "CosmeticPackGroupLabel",
-           children: [(0, ze.jsx)("span", {
- ... (8 more removed lines; see GitHub link above)
+       let Lr = null;
+       const tr = {
+         current: 1 / 0
+       };
+       let pr = () => {};
+       xr.NotificationProvider.showCustomPopup({
+         body: sr => (pr = sr, (0, Pr.jsx)(Or, {
+           arm: rr.arm,
+           children: (0, Pr.jsx)(or, {
+             shownView: rr,
+             close: rr => {
+               Lr ??= rr, sr()
```

#### 14. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L401-L406` → after: `L147-L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L147-L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L147-L158) · [Before (L401-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L401-L406)

```diff
-             children: [(0, ze.jsx)(Ce.c, {
-               name: "store"
-             }), " ", Ee("general:viewInShop")]
-           })]
-         }), Ne && "bee" === Me && (0, ze.jsx)(Ve.b, {}), fe]
-       })
+             shownAt: tr
+           })
+         })),
+         middleScreenPopupContainerClassName: "NewPlayerDealPopupContainer",
+         middleScreenPopupClassName: "NewPlayerDealPopupPanel",
+         dismiss: () => {
+           (0, Jr.i)(tr.current, performance.now()) || pr()
+         },
+         unlockPointerKey: "NewPlayerDealPopup"
+       }).getResult().then((tr => {
+         (0, Yr.G)(!1), !1 !== Lr && "notificationTornDown" !== tr && (0, Yr.E)("new_player_deal.close", (0, Jr.d)(rr.arm, "popup"))
+       }))
```

#### 15. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L410-L517` → after: `L166-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L166-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L166-L172) · [Before (L410-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L410-L517)

```diff
-       let {
-         equippedEmoteIds: Me,
-         ownedPacks: Pe,
-         canBuy: Be,
-         onUpdateLoadout: fe,
-         onEmoteSelected: Ee,
-         onEquipPreviewSkin: Ne
-       } = ee;
-       const {
-         t: Qe
-       } = (0, de.A)(), Fe = new Set(Me), ge = new Map, ke = Object.keys(me.h.emote).sort(((ee, Me) => {
-         var Pe, Be, fe, Ee;
-         return (null !== (Pe = null === (Be = (0, me.p)("emote", ee)) || void 0 === Be ? void 0 : Be.clientIdx) && void 0 !== Pe ? Pe : 0) - (null !== (fe = null === (Ee = (0, me.p)("emote", Me)) || void 0 === Ee ? void 0 : Ee.clientIdx) && void 0 !== fe ? fe : 0)
-       })).filter((ee => {
-         const Me = (0, me.q)("emote", ee),
-           fe = (0, Ge.A)("emote", ee, Pe);
- ... (92 more removed lines; see GitHub link above)
+       const Lr = Date.now() + Mr;
+       return new Promise((tr => {
+         const pr = () => {
+           rr() ? (0, fr.d)() || xr.NotificationProvider.hasPopup() || (0, lr.g)() || (0, Yr.r)() || null !== qr.d.get("openEverythingMenuName") ? Date.now() > Lr ? tr(!1) : setTimeout(pr, Xr) : tr(!0) : tr(!1)
+         };
+         pr()
+       }))
```

#### 16. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L519-L572` → after: `L174-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R174) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L174-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L174-L176) · [Before (L519-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L519-L572)

```diff
-     const QM = (0, Be.memo)((function(ee) {
-       var Me, Pe;
-       let {
-         selectedTab: ge
-       } = ee;
-       const Ze = "characters" === ge ? "skin" : ge,
-         {
-           t: De
-         } = (0, de.A)(),
-         {
-           userContext: ne,
-           isUserContextUpdating: Ae
-         } = (0, Qe.c)(),
-         ae = (0, fe.c)(),
-         {
-           gameState: oe
- ... (38 more removed lines; see GitHub link above)
+     const mr = "newPlayerDealPointerDeferred_";
+     let Gr = !1,
+       Qr = null;
```

#### 17. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L574-L581` → after: `L178-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L178-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L178-L181) · [Before (L574-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L574-L581)

```diff
-       function OM(ee) {
-         Ve((Me => {
-           const Pe = {
-             ...Me
-           };
-           return delete Pe[ee], Pe
-         }))
-       }
+     function Vr(rr, Lr) {
+       var tr;
+       return (null === (tr = Qr) || void 0 === tr ? void 0 : tr.accountId) === Lr && Qr.shownCount === rr.shownCount
+     }
```

#### 18. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L583-L675` → after: `L183-L199`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L183-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L183-L199) · [Before (L583-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L583-L675)

```diff
-       function RM(ee, Me) {
-         let {
-           undoable: Pe
-         } = Me;
-         Object.keys(we).length > 0 && Ve({});
-         const Be = (0, eM.j)(ee, FM.current, uM, ((ee, Me) => (0, fM.l)(ZM, ee, Me)));
-         Pe ? Be.length > 0 && MM({
-           kind: "worn",
-           outfit: (0, ue.r)(FM.current)
-         }) : MM(null);
-         for (const [fe, Ee] of Be) mM(fe, Ee, !1);
-         Be.length > 0 && (0, te.d)(ne, Be)
-       }(0, re.b)("cosmeticsUpdated", (ee => {
-         let Me = !1;
-         for (const {
-             local: Pe,
- ... (77 more removed lines; see GitHub link above)
+     function zr(rr, Lr, tr) {
+       return !!Vr(Lr, tr) && (Qr = null, (0, Yr.z)(tr), Ar(rr), !0)
+     }
+     async function Ur(rr, Lr, tr, pr) {
+       if (Gr) return !1;
+       let sr;
+       Gr = !0;
+       try {
+         sr = await async function(rr) {
+           const {
+             newPlayerDeal: Lr,
+             counted: tr
+           } = await (0, wr.postJsonWithMetricsCookiesAndJsonResponse)(`${vr.clientSideServerUrls.indexUrl}/index/new-player-deal/shown`, {
+             shownCount: rr
+           }, {
+             retries: 1
+ ... (1 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L677-L679` → after: `L201-L202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R201) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L201-L202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L201-L202) · [Before (L677-L679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L677-L679)

```diff
-             groupName: ee,
-             cosmetics: fe,
-             showSwatch: Ne
+             newPlayerDeal: Lr,
+             counted: !0 === tr
```

#### 20. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L681-L768` → after: `L204-L208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L204-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L204-L208) · [Before (L681-L768)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L681-L768)

```diff
-         }));
-         oM.set(Be, Pe)
-       }
-       const XM = Array.from(nM.keys()),
-         lM = new Map;
-       for (const [Be, fe] of Object.entries(Oe.e)) {
-         const ee = le.e[fe.cosmeticPack],
-           Me = (0, Ge.x)(fe.cosmetics, uM) || (0, eM.x)(fe.cosmetics, uM),
-           Pe = void 0 !== (0, eM.f)(Be);
-         (ee.clientSelectable || Pe || Me) && ((!ee.purchasable && !Pe || Me || SM) && (lM.has(fe.cosmeticPack) || lM.set(fe.cosmeticPack, []), lM.get(fe.cosmeticPack).push([Be, fe])))
-       }
-       const GM = Array.from(lM.keys()),
-         VM = SM ? (0, eM.m)(ge, we, uM) : [],
-         [yM, LM] = (0, Be.useState)(!1);
- 
-       function CM(ee, Me) {
- ... (72 more removed lines; see GitHub link above)
+         }(Lr.shownCount)
+       } catch (Kr) {
+         return console.error("New player deal: counting a showing of its popup failed", Kr), !1
+       } finally {
+         Gr = !1
```

#### 21. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L770-L1009` → after: `L210-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R210) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L210-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L210-L214) · [Before (L770-L1009)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L770-L1009)

```diff
-       return !yM && (VM.length > 0 || null !== je) && LM(!0), (0, ze.jsxs)("div", {
-         className: "CharCustomisationBody",
-         children: [("cape" === Ze || "nameColour" === Ze) && !(0, ie.c)(rM) && (0, ze.jsxs)("div", {
-           className: "CharCustomisationBodyHeader",
-           children: [(0, ze.jsx)(be.e, {}), De((0, be.s)(Date.now()).unlockWithKey), SM && (0, ze.jsx)(Ie.o, {
-             onClick: () => {
-               se()
-             },
-             children: De("general:getItNow")
-           })]
-         }), (0, ze.jsxs)("div", {
-           className: "CharCustomisationBodyInner",
-           children: ["characters" === ge && (0, ze.jsxs)("div", {
-             className: "CharCustomisPartSelectorWrapper",
-             children: [!1, (0, ze.jsx)(pe, {
-               wornOutfit: (0, ue.r)(FM.current),
- ... (224 more removed lines; see GitHub link above)
+       return (0, Yr.J)(tr, sr.newPlayerDeal), sr.counted && null !== sr.newPlayerDeal && (Qr = {
+         accountId: pr,
+         shownCount: sr.newPlayerDeal.shownCount
+       }, "landingPage" === qr.d.get("gameState") && zr(rr, sr.newPlayerDeal, pr)), !0
+     }
```

#### 22. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1011-L1037` → after: `L216-L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L216-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L216-L245) · [Before (L1011-L1037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1011-L1037)

```diff
-     const ke = [],
-       ie = .6 * Math.PI,
-       de = (0, Be.memo)((0, Be.forwardRef)((function(ee, Me) {
-         let {
-           onReady: Pe,
-           onDrawn: de,
-           onSetupFailed: me,
-           owner: Oe = "other",
-           framing: Re = "player",
-           forcedCosmetics: ue,
-           XU: Ze,
-           emotePlaySeq: Se,
-           turntableFromYaw: re = null,
-           nametag: Ie
-         } = ee;
-         const De = (0, Be.useRef)(null),
- ... (11 more removed lines; see GitHub link above)
+ 
+     function LL(rr, Lr, tr, sr, Kr) {
+       var Cr;
+       const {
+         gameState: br
+       } = (0, qr.q)(["gameState"]), yr = "landingPage" === br, {
+         pointing: Br
+       } = (0, cr.h)(), ar = (0, pr.useRef)(Br);
+       ar.current = Br;
+       const er = (0, pr.useRef)(rr);
+       er.current = rr;
+       const vr = (0, pr.useRef)(Lr);
+       vr.current = Lr;
+       const wr = (0, pr.useRef)(tr);
+       wr.current = tr;
+       const [xr, lr] = (0, pr.useState)(null), fr = (0, pr.useRef)(0), ur = (0, pr.useRef)(0), Hr = (0, pr.useRef)(!1), Er = (0, pr.useCallback)((rr => {
+ ... (14 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1039-L1122` → after: `L247-L267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L247-L267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L247-L267) · [Before (L1039-L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1039-L1122)

```diff
-         const Ae = (0, Be.useRef)(null),
-           ae = (0, Be.useRef)({}),
-           oe = (0, Be.useRef)({}),
-           [we, Je] = (0, Be.useState)(!1),
-           Xe = (0, Be.useRef)(Pe);
-         Xe.current = Pe;
-         const le = (0, Be.useRef)(de);
-         le.current = de;
-         const Ge = (0, Be.useRef)(me);
-         Ge.current = me;
-         const Ve = (0, Be.useRef)(null),
-           ye = (0, Be.useRef)(!1),
-           Le = (0, Be.useRef)(Ie);
-         Le.current = Ie;
-         const Ce = (0, Be.useRef)(!0),
-           We = (0, Be.useRef)(!1),
- ... (68 more removed lines; see GitHub link above)
+         return document.addEventListener("visibilitychange", rr), () => {
+           document.removeEventListener("visibilitychange", rr)
+         }
+       }), [yr, Er]);
+       const Yr = null !== (Cr = null === rr || void 0 === rr ? void 0 : rr.endsAt) && void 0 !== Cr ? Cr : null;
+       (0, pr.useEffect)((() => {
+         if (!yr || null === Yr) return;
+         const rr = kr(Yr) - Date.now();
+         if (rr <= 0 || rr > Zr.e) return;
+         const Lr = setTimeout((() => {
+           Er(!1)
+         }), rr);
+         return () => {
+           clearTimeout(Lr)
+         }
+       }), [yr, Yr, Er]);
+ ... (5 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1124-L1144` → after: `L269-L287`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R269) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L269-L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L269-L287) · [Before (L1124-L1144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1124-L1144)

```diff
-               Be = Qe.i.openCharacter(De.current, Re);
-             if (Ae.current = Be, Ke = Be, Pe) {
-               Pe.close();
-               const {
-                 width: ee,
-                 height: Me
-               } = ne.current;
-               ee > 0 && Me > 0 && Be.resize(ee, Me)
-             }
-             oe.current = {}, Je(!1), Be.ready.then((() => {
-               if (Me && Ae.current === Be)
-                 if (Je(!0), ee) {
-                   Be.resetCamera();
-                   for (const ee of Ee.u) {
-                     var Pe;
-                     Be.setCosmetic(ee, null !== (Pe = ae.current[ee]) && void 0 !== Pe ? Pe : (0, Ne.b)(ee))
- ... (5 more removed lines; see GitHub link above)
+               tr = vr.current;
+             if (null === Lr || null === tr || !rr()) return;
+             ur.current = xr.seq;
+             const pr = Date.now(),
+               Kr = Vr(tr, sr);
+             if (!(Kr || Rr(tr, {
+                 arrival: xr.kind,
+                 now: pr,
+                 endsAt: Lr.endsAt,
+                 playedOnDevice: jr.h.getItem(Nr.Fb) > 0
+               }))) return void(Hr.current = !1);
+             const Cr = Sr(tr, pr, Lr.endsAt);
+             hr(rr).then((async rr => {
+               const Lr = er.current;
+               rr && null !== Lr && vr.current === tr && (!ar.current || Cr || function(rr, Lr) {
+                 return jr.h.getItem(mr + rr) === Lr
+ ... (3 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1146-L1182` → after: `L289-L304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L289-L304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L289-L304) · [Before (L1146-L1182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1146-L1182)

```diff
-           };
-           Pe(!1);
-           const Be = {
-             reopen: () => {
-               Pe(!0)
-             }
-           };
-           return ke.push(Be), () => {
-             Me = !1, ee();
-             const Pe = Ae.current;
-             Ke === Pe && (Pe.resetCamera(), Ke = null), Pe.close(), Ae.current = null;
-             const fe = ke.indexOf(Be);
-             if (ke.splice(fe, 1), fe === ke.length && fe > 0) {
-               const ee = ke[fe - 1];
-               queueMicrotask((() => {
-                 ke.at(-1) === ee && null === Ke && Qe.i.sharesCharacter() && ee.reopen()
- ... (21 more removed lines; see GitHub link above)
+           }), dr);
+         return () => {
+           clearTimeout(Lr)
+         }
+       }), [xr, Fr, sr])
+     }
+ 
+     function tL() {
+       const {
+         userContext: rr
+       } = (0, Hr.b)(), Lr = (0, Br.usePurchasesAllowed)(), [tr, Kr] = (0, pr.useState)(Fr.l);
+       (0, pr.useEffect)((() => (Kr((0, Fr.l)()), (0, Fr.n)(Kr))), []);
+       const Cr = (0, Yr.d)(rr);
+       ! function(rr, Lr, tr) {
+         const [Kr, Cr] = (0, pr.useState)(0);
+         (0, pr.useEffect)((() => {
```

#### 26. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1184-L1206` → after: `L306-L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L306-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L306-L319) · [Before (L1184-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1184-L1206)

```diff
-           const ee = Ae.current,
-             {
-               pitch: Me,
-               radius: Pe
-             } = Qe.d[Re];
-           if ((0, ge.d)()) return ee.setOrbit({
-             yaw: re + ie,
-             pitch: Me,
-             radius: Pe
-           }), () => {
-             Ke === ee && ee.resetCamera()
-           };
-           const Be = performance.now();
-           let fe = 0;
-           const Ee = Ne => {
-             Ae.current === ee && (ee.setOrbit({
- ... (7 more removed lines; see GitHub link above)
+           if (null !== tr) return void(0, Yr.F)(rr, (0, Fr.g)());
+           if (null !== (0, Yr.i)(rr)) return;
+           let pr, Kr = !1;
+           return (0, er.getBillingClient)().getOfferings(sr).then((Lr => {
+             let {
+               offering: tr
+             } = Lr;
+             (0, Yr.F)(rr, null === tr ? [] : tr.packages.filter(ar.isPricedPackage))
+           }), (rr => {
+             console.error("New player deal: loading its prices failed", rr), Kr || (pr = setTimeout((() => {
+               Cr((rr => rr + 1))
+             }), Ir))
+           })), () => {
+             Kr = !0, clearTimeout(pr)
```

#### 27. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1208-L1212` → after: `L321-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L321-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L321-L386) · [Before (L1208-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1208-L1212)

```diff
-         }), [we, re]), (0, Ue.jsx)("div", {
-           className: "CharCustomisationPreview",
-           ref: De
-         })
-       })))
+         }), [rr, Lr, tr, Kr])
+       }(Cr, null !== (0, Yr.l)(rr) && (Lr || null !== tr), tr);
+       const br = (0, Yr.N)();
+       return LL(br, (0, Yr.l)(rr), rr, Cr, tr),
+         function() {
+           const {
+             userContext: rr
+           } = (0, Hr.b)(), {
+             gameState: Lr
+           } = (0, qr.q)(["gameState"]);
+           (0, pr.useEffect)((() => {
+             if ("landingPage" !== Lr || !rr.isLoggedIn() && !(0, Br.guestsMayBuy)()) return;
+             const tr = (0, Yr.h)(rr),
+               pr = (0, ur.B)((rr => tr.includes(rr.item)));
+             null !== pr && ((0, yr.reportAnalyticsClick)({
+               id: "store.login_resume",
+ ... (50 more added lines; see GitHub link above)
```

#### 28. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1214` → after: `L388`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L388) · [Before (L1214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1214)

```diff
-   36250: (ee, Me, Pe) => {
+   36027: (rr, Lr, tr) => {
```

#### 29. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1216-L1219` → after: `L390-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R390) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L390-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L390-L391) · [Before (L1216-L1219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1216-L1219)

```diff
-       e: () => ke,
-       i: () => ge,
-       l: () => Ue,
-       o: () => Ke
+       b: () => Br,
+       c: () => er
```

#### 30. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1221-L1237` → after: `L393-L404`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L393-L404)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L393-L404) · [Before (L1221-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1221-L1237)

```diff
-     var Be = Pe(3726),
-       fe = Pe(3731),
-       Ee = Pe(1617),
-       Ne = Pe(1355),
-       Qe = Pe(1272),
-       Fe = Pe(1456);
- 
-     function ge(ee, Me) {
-       return null === ee ? null : {
-         collected: new Set(ee.collected),
-         ownedPacks: Me
-       }
-     }
- 
-     function Ue(ee, Me, Pe) {
-       return null !== ee && !(0, Be.f)(fe.d, Me, Pe, ee.collected, ee.ownedPacks)
- ... (1 more removed lines; see GitHub link above)
+     tr(36035);
+     var pr = tr(72),
+       sr = tr(1218),
+       Kr = tr.n(sr),
+       Cr = tr(1317),
+       br = tr(1678),
+       kr = tr(3890),
+       Sr = tr(1554),
+       Rr = tr(3592),
+       Nr = tr(4527),
+       yr = tr(3241),
+       qr = tr(1423);
```

#### 31. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1239-L1243` → after: `L406-L418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R406) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L406-L418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L406-L418) · [Before (L1239-L1243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1239-L1243)

```diff
-     function Ke(ee, Me) {
-       return Object.entries(Me).some((Me => {
-         let [Pe, Be] = Me;
-         return Ue(ee, Pe, Be)
-       }))
+     function Br(rr) {
+       let {
+         endsAt: Lr,
+         className: tr
+       } = rr;
+       return (0, qr.jsxs)("span", {
+         className: Kr()("NewPlayerDealClock", tr),
+         children: [(0, qr.jsx)(Sr.d, {
+           name: "hourglass"
+         }), (0, qr.jsx)(kr.g, {
+           toTime: Lr
+         })]
+       })
```

#### 32. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1248-L1249` → after: `L423-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L423-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L423-L427) · [Before (L1248-L1249)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1248-L1249)

```diff
-         locked: Me,
-         children: Pe
+         offered: Lr,
+         needsLogin: tr,
+         busy: pr,
+         highlight: sr,
+         onBuy: kr
```

#### 33. `bundles/bloxd.io/chunks/js/244.js` (Changed code · before: `L1251-L1253` → after: `L429-L472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/13105180b436e9105544084646f885d3771da4dc...build/bloxd.io/31brog.767ccb17#diff-02bf192068fe234baf876d223e1789e8c3290928bf26b4be8dd454910399ea38) · [After (L429-L472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/31brog.767ccb17/bundles/bloxd.io/chunks/js/244.js#L429-L472) · [Before (L1251-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/13105180b436e9105544084646f885d3771da4dc/bundles/bloxd.io/chunks/js/244.js#L1251-L1253)

```diff
-       return Me ? (0, Fe.jsx)(ie, {
-         children: Pe
-       }) : Pe
+       const {
+         t: Sr
+       } = (0, Cr.z)(), {
+         pack: Br
+       } = Lr, ar = (0, Nr.h)(Lr.package);
+       return (0, qr.jsxs)("div", {
+         className: Kr()("NewPlayerDealPack", {
+           NewPlayerDealPackHighlight: sr
+         }),
+         children: [(0, qr.jsxs)("div", {
+           className: "NewPlayerDealPackArt",
+           children: [(0, qr.jsx)("img", {
+             src: yr.d[Lr.tier],
+             alt: "",
+             draggable: !1
+           }), (0, qr.jsx)("span", {
+ ... (28 more added lines; see GitHub link above)
```
