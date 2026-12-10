# Changed — Bundle Modifications Report (Part 021 / 076)

- **Updated at**: `2026-12-11T01:35 JST`
- **Part**: `21 / 76` (**281** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 020](part-020.md) · [Part 022 →](part-022.md)

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/314.js` (8wx45.6e265ffb → u5xdw.1043d2f9 · continued)

- **File**: `bundles/preprod.bloxd.io/chunks/js/314.js` (86 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c)

#### 37. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L951-L958` → after: `L762-L774`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR762) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L762-L774)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L762-L774) · [Before (L951-L958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L951-L958)

```diff
-         "Deep Drill": {
-           kind: "Deep Drill",
-           opMs: 1e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [0, 1, 2],
-           recipes: [],
-           powerPerOp: 24
+         pr = rr => {
+           const Wr = rr - Xr;
+           if (Xr = rr, gr = requestAnimationFrame(pr), null === mr || !Er || Br) return;
+           const or = mr.getBoundingClientRect(),
+             xr = mr.scrollTop;
+           mr.scrollTop += function(rr, Wr, or, mr) {
+             const xr = Math.min(WW, (or - Wr) / 3);
+             if (xr <= 0) return 0;
+             const Vr = rr < Wr + xr ? -(Wr + xr - rr) : rr > or - xr ? rr - (or - xr) : 0;
+             if (0 === Vr) return 0;
+             const Zr = Math.ceil(oW * Math.min(mr, mW) * Math.min(1, Math.abs(Vr) / xr));
+             return Math.sign(Vr) * Zr
+           }(Sr.y, or.top, or.bottom, Wr), mr.scrollTop !== xr && Dr(Sr.x, Sr.y)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L960-L973` → after: `L776-L778`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR776) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L776-L778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L776-L778) · [Before (L960-L973)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L960-L973)

```diff
-         "Shatter Mill": {
-           kind: "Shatter Mill",
-           opMs: 1e3,
-           inputSlot: 0,
-           fuelSlot: null,
-           outputSlots: [1, 2, 3],
-           recipes: [Qp("Raw Iron", "Iron Grit", 3, 1, {
-             item: "Gold Grit",
-             chance: .05
-           }), Qp("Raw Copper", "Copper Grit", 3, 1, {
-             item: "Iron Grit",
-             chance: .1
-           }), Qp("Raw Gold", "Gold Grit", 3), Qp("Raw Voltite", "Voltite Dust", 3), Qp("Messy Stone", "Sand", 2), Qp("Gravel", "Sand", 2), Qp("Moonstone", "Moonstone Dust", 6), Qp("Raw Uranium", "Uranium Grit", 3), Yp("Mossy Messy Stone", "Sand", 2), ...Bp],
-           powerPerOp: 24
+         Kr = rr => {
+           var or;
+           clearTimeout(dr), cancelAnimationFrame(gr), Nr.abort(), null === (or = nr) || void 0 === or || or.remove(), nr = null, rr && NW(Wr), Zr()
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L975-L983` → after: `L780-L825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR780) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L780-L825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L780-L825) · [Before (L975-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L975-L983)

```diff
-         "Sky Tap": {
-           kind: "Sky Tap",
-           opMs: 12e3,
-           inputSlot: null,
-           fuelSlot: null,
-           outputSlots: [0, 1, 2],
-           recipes: [],
-           powerPerOp: 72,
-           table: Op
+         Lr = rr => {
+           switch (rr.type) {
+             case "none":
+               return;
+             case "wait":
+               return void(dr = setTimeout((() => {
+                 lr({
+                   type: "hold"
+                 })
+               }), Pr));
+             case "release":
+               return void Kr(!1);
+             case "pickUp":
+               return nW.f.play("badgePickedUp"), nr = function(rr) {
+                 var Wr, or;
+                 const mr = null !== (Wr = rr.querySelector(".AchievementIcon")) && void 0 !== Wr ? Wr : rr,
+ ... (30 more added lines; see GitHub link above)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L985-L992` → after: `L827-L898`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L827-L898)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L827-L898) · [Before (L985-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L985-L992)

```diff
-         "Crystal Vat": {
-           kind: "Crystal Vat",
-           opMs: 12e3,
-           inputSlot: 0,
-           fuelSlot: null,
-           outputSlots: [1, 2, 3],
-           recipes: [Qp("Coal", "Diamond", 1, 24), Qp("Voltite Dust", "Moonstone", 1, 12)],
-           powerPerOp: 1200
+         lr = rr => {
+           const Wr = function(rr, Wr) {
+             switch (Wr.type) {
+               case "press": {
+                 if ("idle" !== rr.phase) return dW(rr, ZW);
+                 const {
+                   pointerId: or,
+                   x: mr,
+                   y: xr
+                 } = Wr;
+                 return dW({
+                   phase: "pending",
+                   pointerId: or,
+                   startX: mr,
+                   startY: xr,
+                   x: mr,
+ ... (56 more added lines; see GitHub link above)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L994-L1002` → after: `L900-L1030`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR900) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L900-L1030)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L900-L1030) · [Before (L994-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L994-L1002)

```diff
-         Recycler: {
-           kind: "Recycler",
-           opMs: 6e3,
-           inputSlot: 0,
-           fuelSlot: null,
-           outputSlots: [1, 2, 3],
-           recipes: [],
-           powerPerOp: 48,
-           recycles: !0
+         {
+           signal: Qr
+         } = Nr;
+       return window.addEventListener("pointerdown", (rr => {
+         lr({
+           type: "pointerDown",
+           pointerId: rr.pointerId
+         })
+       }), {
+         capture: !0,
+         signal: Qr
+       }), window.addEventListener("pointermove", (rr => {
+         lr({
+           type: "move",
+           pointerId: rr.pointerId,
+           x: rr.clientX,
+ ... (115 more added lines; see GitHub link above)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1004-L1012` → after: `L1032-L1034`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1032) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1032-L1034)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1032-L1034) · [Before (L1004-L1012)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1004-L1012)

```diff
-         "Crop Harvester": {
-           kind: "Crop Harvester",
-           opMs: 2e3,
-           inputSlot: 0,
-           fuelSlot: null,
-           outputSlots: [1, 2, 3],
-           recipes: [],
-           powerPerOp: 16,
-           field: !0
+         drop: (or, mr) => {
+           const xr = null === mr ? null : ir(rr, or, mr);
+           nr(), null !== xr && (null === Wr || void 0 === Wr || Wr(xr))
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1014-L1022` → after: `L1036-L1107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1036) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1036-L1107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1036-L1107) · [Before (L1014-L1022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1014-L1022)

```diff
-         "Mob Farm": {
-           kind: "Mob Farm",
-           opMs: 12e3,
-           inputSlot: 0,
-           fuelSlot: null,
-           outputSlots: [1, 2, 3, 4, 5, 6],
-           recipes: [],
-           powerPerOp: 240,
-           mobFarm: !0
+         cancel: nr
+       }), Er = rr.join("\n"), {
+         cancel: Br
+       } = Sr;
+       (0, mr.useEffect)((() => {
+         Br(), clearTimeout(Xr.current), Vr(null), dr(null)
+       }), [Er, Br]);
+       const Nr = Wr => null === xr ? null : ir(rr, xr, Wr),
+         Ur = rr => ({
+           [xW]: XW(rr),
+           onDragOver: Wr => {
+             Wr.stopPropagation(), null !== Nr(rr) ? (Wr.preventDefault(), Wr.dataTransfer.dropEffect = "move", dr(rr)) : dr(null)
+           },
+           onDragLeave: Wr => {
+             (function(rr) {
+               const {
+ ... (56 more added lines; see GitHub link above)
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1024-L1080` → after: `L1109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1109) · [Before (L1024-L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1024-L1080)

```diff
-         ...bp.g
-       },
-       Mp = {
-         Crusher: [Qp("Spent Pellet", "Glow Dust"), Qp("Wheat Seeds", "Biomass"), Qp("Wheat", "Biomass"), Qp("Dead Bush", "Biomass"), Qp("Dusk Moss", "Biomass"), Qp("Rotten Flesh", "Biomass"), Qp("Bone", "Biomass", 2)],
-         "Shatter Mill": [Qp("Spent Pellet", "Glow Dust"), Qp("Wheat Seeds", "Biomass"), Qp("Wheat", "Biomass"), Qp("Dead Bush", "Biomass"), Qp("Dusk Moss", "Biomass"), Qp("Rotten Flesh", "Biomass"), Qp("Bone", "Biomass", 2), ...Nt.kd.map((tt => Qp(tt, "Biomass")))],
-         Smelter: [Qp("Biomass", "Fertiliser", 2)],
-         Press: [Qp("Coal", "Graphite", 1, 4)]
-       },
-       Cp = "Power Coupler",
-       jp = "Advanced Coupler",
-       lp = "Nova Coupler",
-       Xp = [{
-         item: Cp,
-         level: 1,
-         divisor: 2,
-         powerPerS: 8
- ... (41 more removed lines; see GitHub link above)
+         off: () => null === Wr ? {} : Ur("off")
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1084-L1085` → after: `L1112-L1114`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1112-L1114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1112-L1114) · [Before (L1084-L1085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1084-L1085)

```diff
-     const Pp = new Map;
-     const gp = new Map;
+     const DW = "(max-width: 600px)",
+       pW = .6,
+       KW = 120;
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1088-L1094` → after: `L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1117) · [Before (L1088-L1094)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1088-L1094)

```diff
-       if (null === pt || (ht = pt, !Kp.includes(ht))) return tt;
-       var ht;
-       let Lt = gp.get(pt);
-       return Lt || (Lt = {
-         ...tt,
-         recipes: [ip(pt)]
-       }, gp.set(pt, Lt)), Lt
+       return Wr.offsetHeight + (parseFloat(getComputedStyle(rr).rowGap) || 0)
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1098-L1108` → after: `L1121-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1121) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1121-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1121-L1148) · [Before (L1098-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1098-L1108)

```diff
-       return !0 === tt.synth
-     }
-     const vp = (tt, pt, ht, Lt) => ({
-         output: tt,
-         outputAmount: pt,
-         tier: ht,
-         inputs: Lt.map((tt => {
-           let [pt, ht] = tt;
-           return {
-             item: pt,
-             amount: ht
+       let {
+         snapshot: Wr,
+         context: or,
+         openOnKey: xr = null
+       } = rr;
+       const {
+         t: Nr,
+         selectedLanguage: Ur
+       } = (0, dr.v)(), [zr, Dr] = (0, mr.useState)(null), pr = (0, mr.useRef)(new Map), Kr = (0, mr.useRef)(null), Lr = (0, mr.useRef)(null), lr = (0, mr.useRef)(null), Qr = (0, mr.useRef)(null), Fr = (0, mr.useRef)(null), ar = (0, hr.s)(Wr.shown.sets), Cr = (0, mr.useMemo)((() = … [truncated]
+         const [or, xr] = (0, mr.useState)(null), Vr = Wr && !1 !== or, {
+           cabinet: Zr,
+           column: dr,
+           showcase: Rr,
+           shelves: gr
+         } = rr;
+         (0, mr.useLayoutEffect)((() => {
+ ... (12 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1111-L1227` → after: `L1179-L1237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1179) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1179-L1237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1179-L1237) · [Before (L1111-L1227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1111-L1227)

```diff
-       }),
-       Zp = Object.fromEntries([vp("Conveyor Belt", 4, 1, [
-         ["Iron Bar", 2]
-       ]), vp("Motor", 1, 2, [
-         ["Iron Plate", 2],
-         ["Copper Wire", 6],
-         ["Iron Bar", 1]
-       ]), vp("Splitter", 2, 2, [
-         ["Conveyor Belt", 2],
-         ["Iron Plate", 1]
-       ]), vp("Logic Board", 1, 3, [
-         ["Gold Plate", 1],
-         ["Copper Wire", 6],
-         ["Glass", 1]
-       ]), vp("Machine Hull", 1, 3, [
-         ["Steel Bar", 4],
- ... (101 more removed lines; see GitHub link above)
+       } : null, Lr), Ir = (0, mr.useMemo)((() => Cr.map((rr => ({
+         set: rr,
+         badges: (0, Xr.z)(Wr, rr, ar),
+         mastered: (0, Hr.z)(Wr, rr, ar).mastered,
+         retiresAtMs: (0, hr.o)(rr)
+       })))), [Wr, Cr, ar]), vr = (0, mr.useMemo)((() => [...Ir, ...Or].flatMap((rr => rr.badges))), [Ir, Or]), [Mr] = (0, mr.useState)((() => null !== xr && (0, Xr.k)(vr, xr) ? xr : null)), [ur, Yr] = (0, mr.useState)((() => {
+         const rr = null === Mr ? null : (0, Xr.k)(vr, Mr);
+         return null === Mr || null === rr || rr.face.key === Mr ? null : {
+           badgeKey: rr.key,
+           tierKey: Mr
+         }
+       })), [sr, yr] = (0, mr.useState)(null !== Mr), [ir, Pr] = (0, mr.useState)((() => ({
+         withRecord: Wr.hasRecord,
+         key: null !== Mr && void 0 !== Mr ? Mr : (0, Xr.u)(Wr, Ir[0].badges)
+       })));
+       !ir.withRecord && Wr.hasRecord && Pr({
+ ... (43 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1229-L1230` → after: `L1239-L1278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1239-L1278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1239-L1278) · [Before (L1229-L1230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1229-L1230)

```diff
-               recipes: [...Rt, ...pt]
-             }, Pp.set(tt.kind, ht)
+               type: "button",
+               onClick: rr => {
+                 WW(mr.key, wr ? null : rr.currentTarget)
+               },
+               children: (0, Er.jsx)(nr.c, {
+                 scope: mr.scope,
+                 id: mr.id,
+                 locked: !1
+               })
+             }, or) : (0, Er.jsx)("span", {
+               ...Zr
+             }, or)
+           })), (0, Er.jsx)("span", {
+             className: "AchievementCabinetShowcaseLabel",
+             children: Nr("achievements:showcaseLabel")
+           })]
+ ... (24 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1232-L1253` → after: `L1280-L1369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1280-L1369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1280-L1369) · [Before (L1232-L1253)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1232-L1253)

```diff
-           return ht
-         }(ht)), ht.synth) return Fp(ht, pt.taught);
-       if (pt.coupled && ht.couplable) return Wp(ht, pt.level);
-       const Lt = ht.inputSlots && null !== pt.taught ? Zp[pt.taught] : void 0;
-       if (!Lt) return ht;
-       const Rt = `${tt}|${Lt.output}`;
-       let At = yp.get(Rt);
-       return At || (At = {
-         ...ht,
-         bench: Lt
-       }, yp.set(Rt, At)), At
-     }
-     const wp = ["Diamond", "Moonstone"];
- 
-     function xp(tt) {
-       return new Set(tt.flatMap((tt => tt.bonus ? [tt.output, tt.bonus.item] : [tt.output])).filter((tt => !wp.includes(tt))))
- ... (6 more removed lines; see GitHub link above)
+         }), (0, Er.jsxs)("div", {
+           className: "AchievementCabinetPanes",
+           children: [(0, Er.jsxs)("div", {
+             ...er.off(),
+             ref: lr,
+             className: "AchievementCabinetShelvesColumn",
+             children: [wr && oW, (0, Er.jsxs)("div", {
+               ref: Lr,
+               className: Vr()("AchievementCabinetShelves", {
+                 MoreBelow: kr
+               }),
+               children: [!wr && oW, Ir.map((rr => {
+                 let {
+                   set: mr,
+                   badges: xr,
+                   mastered: Vr,
+ ... (74 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1257` → after: `L1386-L1397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1386) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1386-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1386-L1397) · [Before (L1257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1257)

```diff
-       return !0 === tt.treeCutter
+       const [Wr, or] = (0, mr.useState)(null), [xr, Vr] = (0, mr.useState)(null);
+       return {
+         claiming: Wr === rr,
+         failed: xr === rr,
+         send: Wr => {
+           or(rr), Vr(null), Wr().catch((Wr => {
+             console.warn("Couldn't claim achievements", Wr), Vr(rr)
+           })).finally((() => {
+             or((Wr => Wr === rr ? null : Wr))
+           }))
+         }
+       }
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L1262-L16113` → after: `L1401-L1427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1401) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1401-L1427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1401-L1427) · [Before (L1262-L16113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L1262-L16113)

```diff
-       var pt, ht;
-       return null !== (pt = null === (ht = tt.fuels) || void 0 === ht ? void 0 : ht.some((tt => zp.includes(tt)))) && void 0 !== pt && pt
-     }
-     const Ep = {
-         Coal: 32e3,
-         Charcoal: 32e3,
-         ...Object.fromEntries(Nt.kd.map((tt => [tt, 8e3]))),
-         ...Object.fromEntries(Nt.Zd.map((tt => [tt, 2e3]))),
-         "Voltite Cell": 12e4
-       },
-       Sp = {
-         "Coal Deposit": "Coal",
-         "Iron Deposit": "Raw Iron",
-         "Stone Deposit": "Messy Stone",
-         "Copper Deposit": "Raw Copper",
-         "Gold Deposit": "Raw Gold",
- ... (14836 more removed lines; see GitHub link above)
+       let {
+         badge: Wr,
+         claims: or,
+         className: mr,
+         failedClassName: Xr
+       } = rr;
+       const {
+         t: nr,
+         selectedLanguage: Sr
+       } = (0, xr.v)(), Er = gr(Wr.key), Br = (0, Zr.m)(Wr);
+       return Br ? Br.here ? (0, Rr.jsxs)(Rr.Fragment, {
+         children: [(0, Rr.jsx)(Vr.n, {
+           className: mr,
+           disabled: Er.claiming,
+           onClick: () => {
+             Er.send((() => or.claim(Br.keys)))
+ ... (11 more added lines; see GitHub link above)
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16115-L16780` → after: `L1429`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1429)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1429) · [Before (L16115-L16780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16115-L16780)

```diff
-       })),
-       xK = [],
-       HK = [
-         [0, -1, 0]
-       ];
- 
-     function VK(tt) {
-       const pt = [tt];
-       for (let ht = 1; ht <= 4; ht++) ht > 1 && pt.push(`${tt}|meta|rot${ht}`), pt.push(`${tt}|meta|rot${ht}|Running`);
-       return pt
-     }
- 
-     function cK(tt, pt) {
-       return [Math.floor(tt[0] / pt), Math.floor(tt[1] / pt), Math.floor(tt[2] / pt)]
-     }
- 
- ... (650 more removed lines; see GitHub link above)
+       }) : null
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16812-L16816` → after: `L1433-L1461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1433-L1461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1433-L1461) · [Before (L16812-L16816)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16812-L16816)

```diff
-       return pt => {
-         let ht = 0;
-         for (const Lt of tt.getInventoryItems())(null === Lt || void 0 === Lt ? void 0 : Lt.name) === pt && (ht += null === Lt.amount ? 1 : Math.max(Lt.amount, 0));
-         return ht
-       }
+       let {
+         snapshot: Wr,
+         claims: or,
+         className: mr,
+         failedClassName: Zr
+       } = rr;
+       const {
+         t: dr,
+         selectedLanguage: Xr
+       } = (0, xr.v)(), nr = gr("all"), Sr = Wr.claimable.length;
+       return 0 === Sr ? null : (0, Rr.jsxs)(Rr.Fragment, {
+         children: [(0, Rr.jsx)(Vr.n, {
+           className: mr,
+           disabled: nr.claiming,
+           analyticsClick: {
+             id: "achievements.claim_all",
+ ... (13 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16819-L16820` → after: `L1479-L1487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1479-L1487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1479-L1487) · [Before (L16819-L16820)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16819-L16820)

```diff
-     function Ci(tt, pt, ht, Lt) {
-       tt.getClientOption(pt, "canCraft") && "inventory" !== bR.b.get("openInGameMenuName") && (Di.open(ht, Lt.get(), Mi(tt)), oR.m.bm("toggleMenu", `inventory|${ht}`))
+     function nr() {
+       const {
+         t: rr
+       } = (0, Vr.v)();
+       return (0, Xr.jsx)("span", {
+         className: "AchievementUnverifiedBadge",
+         title: rr("achievements:unverifiedHint"),
+         children: rr("achievements:unverified")
+       })
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16826-L16844` → after: `L1491-L1525`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1491) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1491-L1525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1491-L1525) · [Before (L16826-L16844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16826-L16844)

```diff
-       const pt = (0, bA.b)();
-       tt === ji && pt === li || (ji = tt, li = pt, (0, IR.o)(function(tt, pt) {
-         const ht = new Map;
-         for (let Lt = tt + 1; Lt <= Rt.length; Lt++) {
-           const Rt = CA(Lt, tt, pt);
-           if (Rt)
-             for (const pt of it(Lt).unlocks) ht.set(pt, {
-               ...Rt,
-               stepsAway: Lt - tt
-             })
-         }
-         return ht
-       }(tt, pt)))
-     }
- 
-     function si() {
- ... (3 more removed lines; see GitHub link above)
+       let {
+         snapshot: Wr
+       } = rr;
+       const {
+         t: or,
+         selectedLanguage: mr
+       } = (0, Vr.v)(), Zr = mr.code, dr = (0, gr.d)(Wr);
+       return (0, Xr.jsxs)("div", {
+         className: "AchievementCreatorGames",
+         children: [(0, Xr.jsx)("p", {
+           className: "AchievementCreatorGamesNotice",
+           children: 0 === dr.length ? or("achievements:creatorGamesEmpty") : or("achievements:creatorGamesNotice")
+         }), dr.map((rr => (0, Xr.jsxs)("section", {
+           className: xr()("AchievementCreatorGame", {
+             Current: rr.current
+           }),
+ ... (19 more added lines; see GitHub link above)
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16847-L16907` → after: `L1528-L1543`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1528-L1543)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1528-L1543) · [Before (L16847-L16907)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16847-L16907)

```diff
-     function di(tt, pt, ht) {
-       var Lt, Rt;
-       const At = tt.getTargetedBlock();
-       if (!At || ! function(tt, pt, ht) {
-           if ("Chest" !== pt) return !1;
-           const Lt = tt.split("|")[0];
-           if (!ph(Lt) || 0 === Dp[Lt].outputSlots.length) return !1;
-           const Rt = zf(tt);
-           return ht[0] === Rt[0] && ht[1] === Rt[1] && ht[2] === Rt[2]
-         }(ht, null === (Lt = tt.oAt(pt)) || void 0 === Lt ? void 0 : Lt.name, At.normal)) return !1;
-       const [bt, Ut, Gt] = At.MK, et = tt.getBlockId(bt, Ut, Gt);
-       return 0 === et || !0 === (null === (Rt = jt.g[et]) || void 0 === Rt ? void 0 : Rt.canBePlacedOver)
-     }
-     var Wi = ht(40308);
-     const ui = new Set(Uh.e);
-     class Pi {
- ... (45 more removed lines; see GitHub link above)
+     function Er(rr) {
+       let {
+         snapshot: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, Vr.v)();
+       return 0 === (0, gr.d)(Wr).length ? null : (0, Xr.jsxs)("section", {
+         className: "AchievementCreatorGamesSection",
+         children: [(0, Xr.jsx)("h3", {
+           className: "AchievementCreatorGamesSectionTitle",
+           children: or("achievements:creatorGames")
+         }), (0, Xr.jsx)(Sr, {
+           snapshot: Wr
+         })]
+       })
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16911-L16933` → after: `L1546-L1583`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1546) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1546-L1583)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1546-L1583) · [Before (L16911-L16933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16911-L16933)

```diff
-     function ni(tt, pt) {
-       const ht = [...tt.baf2CoreBankPaused];
-       for (const [Rt] of tt.baf2CoreBanked) ht.push(Rt);
-       for (const bt of Rt) {
-         for (const {
-             item: tt
-           }
-           of bt.cost) ht.push(tt);
-         for (const tt of bt.newDeposits) ht.push(tt.block);
-         for (const tt of bt.unlocks) ht.push(tt, Ct(tt));
-         bt.reward && ht.push(bt.reward);
-         for (const {
-             item: tt
-           }
-           of null !== (Lt = null === (At = bt.charge) || void 0 === At ? void 0 : At.items) && void 0 !== Lt ? Lt : []) {
-           var Lt, At;
- ... (7 more removed lines; see GitHub link above)
+     function Br(rr) {
+       let {
+         view: Wr
+       } = rr;
+       const {
+         t: or,
+         selectedLanguage: mr
+       } = (0, Vr.v)(), gr = null === Wr.unlockedAt;
+       return (0, Xr.jsxs)("div", {
+         className: xr()("AchievementRow", {
+           Locked: gr
+         }),
+         children: [(0, Xr.jsx)(Zr.c, {
+           className: "AchievementRowIcon",
+           scope: Wr.scope,
+           id: Wr.id,
+ ... (22 more added lines; see GitHub link above)
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16935-L16937` → after: `L1585-L1598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1585) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1585-L1598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1585-L1598) · [Before (L16935-L16937)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16935-L16937)

```diff
-     const vi = "baf2MultiblockGuide";
-     const Zi = new Map;
-     const yi = function(tt, pt, ht, Rt) {
+   },
+   42425: (rr, Wr, or) => {
+     or.d(Wr, {
+       e: () => Xr
+     });
+     var mr = or(1247),
+       xr = or.n(mr),
+       Vr = or(40043),
+       Zr = or(1329),
+       dr = or(1644),
+       Rr = or(40026),
+       gr = or(1425);
+ 
+     function Xr(rr) {
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16939` → after: `L1600-L1602`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1600-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1600-L1602) · [Before (L16939)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16939)

```diff
-         localPlayerId: At
+         level: Wr,
+         totalXp: or,
+         wide: mr = !1
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16941-L16951` → after: `L1604-L1610`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1604) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1604-L1610)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1604-L1610) · [Before (L16941-L16951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16941-L16951)

```diff
-       const bt = new Vb,
-         Ut = new dT,
-         et = new vT,
-         kt = new FT(et),
-         mt = (tt, pt) => {
-           pt ? kt.observe(tt) : kt.unobserve(tt)
-         },
-         Tt = new gT,
-         Ot = new yT(mt),
-         rt = tt => Ot.covers(tt),
-         ft = new UO;
+       const {
+         t: Xr,
+         selectedLanguage: nr
+       } = (0, Zr.v)();
+       if (!Vr.d) return null;
+       const Sr = nr.code,
+         Er = (0, Rr.T)(Xr, Sr, Wr);
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16953-L16987` → after: `L1612-L1616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1612-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1612-L1616) · [Before (L16953-L16987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16953-L16987)

```diff
-       const it = new rb(((tt, pt) => {
-           Kt.sendMessageToServer(tt, pt)
-         })),
-         qt = () => {
-           it.send("baf2QuestBookRequest", null)
-         },
-         It = tt => {
-           it.send(st, tt)
-         },
-         Qt = tt => function(tt, pt, ht) {
-           const Lt = {};
-           for (const Rt of ht) {
-             let ht = Zi.get(Rt);
-             void 0 === ht && (ht = tt.getItemStat(pt, Rt, "displayName"), Zi.set(Rt, ht)), Lt[Rt] = ht
-           }
-           return Lt
- ... (19 more removed lines; see GitHub link above)
+       return mr ? Br = Er : void 0 !== or && (Br = Xr("achievements:xp", {
+         xp: or.toLocaleString(Sr)
+       })), (0, gr.jsxs)("div", {
+         className: xr()("AchievementLevelChip", {
+           Wide: mr
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L16989-L17037` → after: `L1618-L1636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1618-L1636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1618-L1636) · [Before (L16989-L17037)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L16989-L17037)

```diff
-         vt = new mr(nt),
-         Zt = new rr(nt),
-         yt = new Pr(nt, (tt => function(tt, pt) {
-           const ht = lU(pt.w, pt.h, pt.d),
-             Lt = new Uint8Array(ht);
-           for (let Rt = 0; Rt < ht; Rt++) {
-             const ht = br(tt, wh(pt, ch(pt, Rt)));
-             Lt[Rt] = null === ht ? 0 : DU(ht)
-           }
-           return Lt
-         }(Kt, tt)), It),
-         xt = new gr(nt, It),
-         Ht = new Wr,
-         Vt = (tt, pt) => {
-           let [ht, Lt, Rt] = tt;
-           Ht.answered(pt) || Dt.show({
- ... (33 more removed lines; see GitHub link above)
+         title: Er,
+         children: [(0, gr.jsxs)("span", {
+           className: "AchievementLevelChipBadge",
+           style: {
+             color: (0, Vr.f)(Wr.level)
+           },
+           children: [(0, gr.jsx)(dr.e, {
+             name: "trophy"
+           }), Xr("achievements:accountLevel", {
+             level: Wr.level.toLocaleString(Sr)
+           })]
+         }), (mr || void 0 !== Br) && (0, gr.jsxs)("span", {
+           className: "AchievementLevelChipBody",
+           children: [mr && (0, gr.jsx)("span", {
+             className: "AchievementLevelChipBar",
+             children: (0, gr.jsx)("span", {
+ ... (3 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17039-L17059` → after: `L1638-L1657`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1638-L1657)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1638-L1657) · [Before (L17039-L17059)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17039-L17059)

```diff
-             }
-           }(Kt, Wt, pt) : Gp.line(tt, pt),
-           version: () => Gp.version() + Wt.version()
-         }, (tt => Kr(nt.all(), tt, (tt => br(Kt, tt)))), (() => Bt.get().tier)),
-         kp = new Rf,
-         mp = new ti,
-         Op = new Gi,
-         rp = Gi.blade(),
-         fp = new Ki,
-         Kp = new CO,
-         ip = new Qi,
-         op = new Ti,
-         Ip = new mi;
-       let Qp = -1 / 0,
-         Yp = -1 / 0,
-         Bp = -1 / 0;
- ... (5 more removed lines; see GitHub link above)
+             })
+           }), void 0 !== Br && (0, gr.jsx)("span", {
+             className: "AchievementLevelChipText",
+             children: Br
+           })]
+         })]
+       })
+     }
+   },
+   42433: (rr, Wr, or) => {
+     or.d(Wr, {
+       b: () => Rr
+     });
+     const mr = 64;
+     var xr = or(1793),
+       Vr = or(1270),
+ ... (4 more added lines; see GitHub link above)
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17061-L17162` → after: `L1659-L1662`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1659) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1659-L1662)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1659-L1662) · [Before (L17061-L17162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17061-L17162)

```diff
- 
-       function jp(tt) {
-         var pt, ht, Lt, Rt, At, bt, Gt;
-         "core" === (null === (pt = Ut.get()) || void 0 === pt ? void 0 : pt.kind) && "core" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && it.send(ot, {
-           baf2CoreAction: "close"
-         }), "power" === (null === (ht = Ut.get()) || void 0 === ht ? void 0 : ht.kind) && "power" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && it.send("baf2PowerClose", null), "water" === (null === (Lt = Ut.get()) || void 0 === Lt ? void 0 : Lt.kind) && "water" !== (n … [truncated]
-           baf2WaterAction: "close"
-         }), "terminal" === (null === (Rt = Ut.get()) || void 0 === Rt ? void 0 : Rt.kind) && "terminal" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && it.send(Up, {
-           baf2TerminalAction: "close"
-         }), "islands" === (null === (At = Ut.get()) || void 0 === At ? void 0 : At.kind) && "islands" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && Mp();
-         const et = Lp.getStatus();
-         "collider" === (null === (bt = Ut.get()) || void 0 === bt ? void 0 : bt.kind) && "collider" !== (null === tt || void 0 === tt ? void 0 : tt.kind) && et && it.send(Tp, {
-           baf2ColAt: et.baf2ColAt,
-           baf2ColAction: "close"
-         });
-         const kt = tt => "reactor" === tt || "battery" === tt;
- ... (86 more removed lines; see GitHub link above)
+       try {
+         for (let Vr = 0; Vr < rr.length; Vr += mr) {
+           const dr = {
+               achKeys: rr.slice(Vr, Vr + mr)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17164-L17422` → after: `L1664-L1667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1664) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1664-L1667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1664-L1667) · [Before (L17164-L17422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17164-L17422)

```diff
-             className: "Baf2QuestsButton",
-             onClick: () => {
-               jp({
-                 kind: "quests"
-               }), (0, AR.x)()
-             }
-           })), Cp.push(function(tt, pt) {
-             let ht = null,
-               Lt = () => {};
-             const Rt = pt => {
-               var Rt;
-               let {
-                 tutorial: At,
-                 tutorialKnown: bt
-               } = pt;
-               (null === (Rt = ht) || void 0 === Rt ? void 0 : Rt.tutorial) === At && ht.tutorialKnown === bt || (ht = {
- ... (243 more removed lines; see GitHub link above)
+             Rr = await xr.e.makeSocialApiRequest("/social/claim-achievements", Wr, dr, {
+               retries: 0
+             });
+           if (or.push(...Rr.achClaimed), Rr.achPass) {
```

#### 67. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17424-L17512` → after: `L1669-L1674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1669-L1674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1669-L1674) · [Before (L17424-L17512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17424-L17512)

```diff
-               baf2WrenchPos: tt,
-               baf2WrenchBlock: ht
-             } = pt;
-             Kt.Li(tt[0], tt[1], tt[2], ht)
-           } else if ("baf2Toast" === tt) {
-             const tt = pt;
-             Ht.heard(performance.now(), tt.baf2ToastMs), Dt.show(tt)
-           } else if ("baf2Area" === tt) Ct.arrive(pt, null !== Ut.get());
-           else if ("baf2Quest" === tt) {
-             const tt = pt;
-             Gt(!0 === tt.baf2QuestNuclear), Bt.set(tt, function(tt, pt) {
-               var ht, Lt, Rt, At, bt;
-               const Ut = [];
-               for (const [, , kt, , , , , , mt, Tt] of tt.baf2QuestSteps) null !== kt && Ut.push(kt), Ut.push(...null !== mt && void 0 !== mt ? mt : [], ...null !== Tt && void 0 !== Tt ? Tt : []);
-               tt.baf2QuestReward && Ut.push(tt.baf2QuestReward);
-               const Gt = null === (ht = tt.baf2QuestSide) || void 0 === ht ? void 0 : ht[2][2];
- ... (73 more removed lines; see GitHub link above)
+               achPassSeasonId: rr,
+               achPassXp: or,
+               achPassGainedXp: mr
+             } = Rr.achPass;
+             Zr.d.noteClaimedXp(Wr, rr, or, mr)
+           }
```

#### 68. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17514` → after: `L1676-L1678`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1676) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1676-L1678)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1676-L1678) · [Before (L17514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17514)

```diff
-       };
+       } finally {
+         (0, dr.d)()
+       }
```

#### 69. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17518` → after: `L1682`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1682) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1682)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1682) · [Before (L17518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17518)

```diff
-   42698: (tt, pt, ht) => {
+   42386: (rr, Wr, or) => {
```

#### 70. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17521` → after: `L1685`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1685) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1685)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1685) · [Before (L17521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17521)

```diff
-       f: () => Ut
+       d: () => Xr
```

#### 71. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17523-L17525` → after: `L1687-L1692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1687) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1687-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1687-L1692) · [Before (L17523-L17525)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17523-L17525)

```diff
-     var Lt = ht(432),
-       Rt = ht(37457),
-       At = ht(5678);
+     var mr = or(68),
+       xr = or(1793),
+       Vr = or(1270),
+       Zr = or(40036);
+     let dr = 0;
+     const Rr = new Set;
```

#### 72. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17528-L17529` → after: `L1695-L1696`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1695) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1695-L1696)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1695-L1696) · [Before (L17528-L17529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17528-L17529)

```diff
-       const pt = (0, At.c)(tt);
-       return (0, Lt.hc)(tt, void 0 === pt ? void 0 : (0, Rt.displayNameOf)(pt))
+       dr = rr;
+       for (const Wr of Rr) Wr()
```

#### 73. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17532-L17533` → after: `L1699-L1708`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1699) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1699-L1708)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1699-L1708) · [Before (L17532-L17533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17532-L17533)

```diff
-     function Ut(tt, pt) {
-       return tt(bt(pt))
+     function Xr() {
+       const [rr, Wr] = (0, mr.useState)(dr > 0);
+       return (0, mr.useEffect)((() => {
+         const rr = () => {
+           Wr(dr > 0)
+         };
+         return rr(), Rr.add(rr), () => {
+           Rr.delete(rr)
+         }
+       }), []), rr
```

#### 74. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17535-L17568` → after: `L1710-L1721`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1710) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1710-L1721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1710-L1721) · [Before (L17535-L17568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17535-L17568)

```diff
-   },
-   42734: (tt, pt, ht) => {
-     function Lt(tt, pt, ht) {
-       const Lt = new Set,
-         Rt = new ResizeObserver(ht),
-         At = () => {
-           const pt = new Set(document.querySelectorAll(tt));
-           let At = !1;
-           for (const tt of Lt) pt.has(tt) || (Rt.unobserve(tt), Lt.delete(tt), At = !0);
-           for (const tt of pt) Lt.has(tt) || (Rt.observe(tt), bt.observe(tt, {
-             attributes: !0,
-             attributeFilter: ["class", "style"]
-           }), Lt.add(tt));
-           At && ht()
-         },
-         bt = new MutationObserver((pt => {
- ... (18 more removed lines; see GitHub link above)
+     async function nr(rr) {
+       gr(dr + 1);
+       try {
+         const Wr = {
+             achKeys: [...rr]
+           },
+           or = await xr.e.makeSocialApiRequest("/social/set-achievement-showcase", await Vr.userContextManager.getCurrentUserContext(), Wr, {
+             retries: 0
+           });
+         return (0, Zr.d)(), or.achShowcase
+       } finally {
+         gr(dr - 1)
```

#### 75. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17597` → after: `L1725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1725) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1725) · [Before (L17597)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17597)

```diff
-   42707: (tt, pt, ht) => {
+   42417: (rr, Wr, or) => {
```

#### 76. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17599-L17601` → after: `L1727-L1728`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1727-L1728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1727-L1728) · [Before (L17599-L17601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17599-L17601)

```diff
-       b: () => At,
-       f: () => Ut,
-       h: () => bt
+       c: () => Zr,
+       d: () => Vr
```

#### 77. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17603-L17604` → after: `L1730`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1730) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1730)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1730) · [Before (L17603-L17604)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17603-L17604)

```diff
-     var Lt = ht(1192);
-     const Rt = "(max-height: 420px), (max-width: 650px)";
+     var mr = or(4122);
```

#### 78. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17606-L17607` → after: `L1732-L1738`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1732-L1738)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1732-L1738) · [Before (L17606-L17607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17606-L17607)

```diff
-     function At() {
-       return (0, Lt.d)(Rt)
+     function xr(rr, Wr) {
+       let or = 0;
+       for (const Vr in rr.unlocks) {
+         var xr;
+         (null === (xr = (0, mr.k)(Vr)) || void 0 === xr ? void 0 : xr.scope) === Wr && or++
+       }
+       return or
```

#### 79. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17611` → after: `L1742-L1783`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1742) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1742-L1783)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1742-L1783) · [Before (L17611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17611)

```diff
-       return (0, Lt.i)(Rt, tt)
+       const {
+         creatorSet: Wr
+       } = rr, or = [];
+       if (Wr) {
+         const {
+           scope: Vr,
+           name: Zr
+         } = Wr.game, dr = Wr.achievements.map((Wr => {
+           const or = (0, mr.f)(Vr, Wr.id),
+             xr = Object.hasOwn(rr.unlocks, or) ? rr.unlocks[or] : null,
+             Zr = Object.hasOwn(rr.counters, or) ? rr.counters[or] : 0;
+           return {
+             key: or,
+             scope: Vr,
+             id: Wr.id,
+             title: Wr.title,
+ ... (26 more added lines; see GitHub link above)
```

#### 80. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17614-L17615` → after: `L1786-L1793`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1786-L1793)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1786-L1793) · [Before (L17614-L17615)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17614-L17615)

```diff
-     function Ut() {
-       return (0, Lt.f)(Rt)
+     function Zr(rr, Wr) {
+       const or = (0, mr.k)(Wr);
+       if (!or || !(0, mr.j)(or.scope)) return null;
+       const [xr] = Vr(rr), Zr = null !== xr && void 0 !== xr && xr.current && xr.scope === or.scope ? xr.achievements.find((rr => rr.key === Wr)) : void 0;
+       return Zr ? {
+         ...Zr,
+         gameName: xr.name
+       } : null
```

#### 81. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17618` → after: `L1796`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1796) · [Before (L17618)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17618)

```diff
-   42711: (tt, pt, ht) => {
+   42379: (rr, Wr, or) => {
```

#### 82. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17621` → after: `L1799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1799) · [Before (L17621)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17621)

```diff
-       f: () => At
+       g: () => Rr
```

#### 83. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17623` → after: `L1801-L1805`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1801-L1805)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1801-L1805) · [Before (L17623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17623)

```diff
-     const Lt = new WeakMap;
+     var mr = or(68),
+       xr = or(1793),
+       Vr = or(1267);
+     const Zr = 6e4;
+     let dr = null;
```

#### 84. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17625-L17631` → after: `L1807-L1835`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1807) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1807-L1835)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1807-L1835) · [Before (L17625-L17631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17625-L17631)

```diff
-     function Rt(tt) {
-       let pt = Lt.get(tt);
-       return pt || (pt = {
-         hidden: tt.hidden,
-         x: NaN,
-         y: NaN
-       }, Lt.set(tt, pt)), pt
+     function Rr() {
+       const {
+         userContext: rr,
+         isUserContextUpdating: Wr
+       } = (0, Vr.d)(), [or, Rr] = (0, mr.useState)(null);
+       return (0, mr.useEffect)((() => {
+         if (Wr) return;
+         let or = !0;
+         return Rr(null),
+           function(rr, Wr) {
+             var or;
+             if ((null === (or = dr) || void 0 === or ? void 0 : or.userContext) === rr && Wr - dr.requestedAtMs < Zr) return dr.response;
+             const mr = xr.e.makeSocialApiRequest("/social/get-friends-achievements", rr, {}),
+               Vr = {
+                 userContext: rr,
+                 response: mr,
+ ... (13 more added lines; see GitHub link above)
```

#### 85. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17635-L17636` → after: `L1840-L1844`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1840-L1844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1840-L1844) · [Before (L17635-L17636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17635-L17636)

```diff
-       const ht = Rt(tt);
-       ht.hidden !== pt && (ht.hidden = pt, tt.hidden = pt)
+       if (gr) return gr(Wr);
+       const or = {
+         achKey: Wr
+       };
+       return xr.e.makeSocialApiRequest("/social/get-achievement-friends", rr, or).then((rr => rr.achFriends))
```

#### 86. `bundles/preprod.bloxd.io/chunks/js/314.js` (Changed code · before: `L17639-L17641` → after: `L1867-L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1cR1867) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-681bed102e1e1d2b3ceb0386e780c1470988610bd1a6aa68968d7c68f5231b1c) · [After (L1867-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/314.js#L1867-L1958) · [Before (L17639-L17641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/314.js#L17639-L17641)

```diff
-     function bt(tt, pt, ht) {
-       const Lt = Rt(tt);
-       Lt.x === pt && Lt.y === ht || (Lt.x = pt, Lt.y = ht, tt.style.translate = `${pt}vw ${ht}vh`)
+     function nr(rr, Wr) {
+       const [or, Zr] = (0, mr.useState)(null), dr = (0, mr.useRef)(rr);
+       (0, mr.useEffect)((() => {
+         dr.current = rr
+       }), [rr]);
+       const gr = (0, mr.useMemo)((() => {
+         var Wr;
+         if (null === rr || void 0 === rr || !rr.achView || !rr.achAll) return null;
+         const mr = (null === or || void 0 === or ? void 0 : or.over) === rr ? or : null,
+           Zr = null === (Wr = rr.achOwnClaimable) || void 0 === Wr ? void 0 : Wr.filter((rr => !(null !== mr && void 0 !== mr && mr.claimed.includes(rr))));
+         let dr;
+         if (Zr && rr.achOwnAll) dr = function(rr, Wr, or) {
+           var mr;
+           const xr = {
+             ...Wr.achClaims
+           };
+ ... (76 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/315.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/315.js` (5 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9)

#### 1. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4-L675` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L6) · [Before (L4-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/315.js#L4-L675)

```diff
-   57779: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => At
-     });
-     var Lt = ht(44943),
-       Rt = ht(57788);
-     class At {
-       constructor(tt, pt) {
-         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
-         this.maxDepth = ht, this.fkt = [], this._maxBlockCapacity = pt || 64, this._selectionContent = new Lt.e(1024), this._creationFunc = tt
-       }
-       update(tt, pt, ht) {
-         Rt.c._CreateBlocks(tt, pt, ht, this._maxBlockCapacity, 0, this.maxDepth, this, this._creationFunc)
-       }
-       LUt(tt) {
-         for (let pt = 0; pt < this.blocks.length; pt++) {
- ... (656 more removed lines; see GitHub link above)
+   42446: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       BloxdInformation: () => Er
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L677-L899` → after: `L8-L39`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L8-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/315.js#L8-L39) · [Before (L677-L899)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/315.js#L677-L899)

```diff
-     var Lt = ht(44827),
-       Rt = ht(44835),
-       At = ht(41225),
-       bt = ht(45084),
-       Ut = ht(57741),
-       Gt = ht(45047),
-       et = ht(41278);
-     let kt = (() => {
-         var tt;
-         let pt, ht, Gt, et, kt, mt, Tt, Ot, rt = Ut.d,
-           ft = [],
-           Kt = [],
-           it = [],
-           qt = [],
-           ot = [],
-           It = [],
- ... (207 more removed lines; see GitHub link above)
+     var mr = or(1329),
+       xr = or(68),
+       Vr = or(103),
+       Zr = or(1733),
+       dr = or(773),
+       Rr = or(1644),
+       gr = or(1425);
+     const Xr = (0, xr.lazy)((() => Promise.all([or.e(158), or.e(681)]).then((() => or(8748))))),
+       nr = (0, xr.lazy)((() => or.e(161).then((() => or(8771)))));
+ 
+     function Sr() {
+       return (0, gr.jsxs)("div", {
+         className: "LegalText",
+         children: [(0, gr.jsx)("div", {
+           className: "BloxdInformationHeader FullyFancyText",
+           children: "Security Exploit Bounty Program"
+ ... (16 more added lines; see GitHub link above)
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L901-L2423` → after: `L41-L79`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R41) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L41-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/315.js#L41-L79) · [Before (L901-L2423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/315.js#L901-L2423)

```diff
-         })(), tt
-       })(),
-       mt = !1;
-     mt || (mt = !0, Gt.c.AddNodeConstructor("Light_Type_1", ((tt, pt) => () => new kt(tt, At.s.Zero(), pt))), (0, et.e)("BABYLON.DirectionalLight", kt))
-   },
-   43006: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => Rt,
-       d: () => At,
-       e: () => bt,
-       i: () => Ut
-     });
-     var Lt = ht(41329);
-     class Rt {
-       constructor(tt, pt, ht) {
-         this.gradient = tt, this.color1 = pt, this.color2 = ht
- ... (1507 more removed lines; see GitHub link above)
+         }), (0, gr.jsx)("p", {
+           children: "A: If you've left any contact details, you will typically receive a response within two to four weeks, but we will try to respond as soon as possible."
+         }), (0, gr.jsx)("p", {
+           children: (0, gr.jsx)("b", {
+             children: "Q: Can I remain anonymous?"
+           })
+         }), (0, gr.jsx)("p", {
+           children: "A: Yes, but we will be unable to contact you for rewards if you do not leave any contact details."
+         }), (0, gr.jsx)("p", {
+           children: (0, gr.jsx)("b", {
+             children: "Q: What if multiple people report the same exploit, complete with repro steps?"
+           })
+         }), (0, gr.jsx)("p", {
+           children: "A: Typically, only the first reporter will receive the reward."
+         }), (0, gr.jsx)("p", {
+           children: (0, gr.jsx)("b", {
+ ... (23 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L2898-L4221` → after: `L83-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L83-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/315.js#L83-L121) · [Before (L2898-L4221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/315.js#L2898-L4221)

```diff
-     function Rp(tt, pt) {
-       Lt.i.GetCurrentGradient(pt._ratio, pt._velocityGradients, ((pt, ht, Lt) => {
-         pt !== tt._properties.currentVelocityGradient && (tt._properties.currentVelocity1 = tt._properties.currentVelocity2, tt._properties.currentVelocity2 = ht.getFactor(), tt._properties.currentVelocityGradient = pt), tt._properties.directionScale *= (0, Ot.Lerp)(tt._propertie … [truncated]
-       }))
-     }
- 
-     function Ap(tt, pt) {
-       Lt.i.GetCurrentGradient(pt._ratio, pt._limitVelocityGradients, ((ht, Lt, Rt) => {
-         ht !== tt._properties.currentLimitVelocityGradient && (tt._properties.currentLimitVelocity1 = tt._properties.currentLimitVelocity2, tt._properties.currentLimitVelocity2 = Lt.getFactor(), tt._properties.currentLimitVelocityGradient = ht);
-         const At = (0, Ot.Lerp)(tt._properties.currentLimitVelocity1, tt._properties.currentLimitVelocity2, Rt);
-         tt.direction.length() > At && tt.direction.scaleInPlace(pt.limitVelocityDamping)
-       }))
-     }
- 
-     function bp(tt) {
-       tt.direction.scaleToRef(tt._properties.directionScale, tt._properties.scaledDirection)
- ... (1308 more removed lines; see GitHub link above)
+     function Er() {
+       const {
+         t: rr
+       } = (0, mr.v)(), [Wr, or] = (0, xr.useState)("partnersAndCredits"), Er = {
+         partnersAndCredits: {
+           title: Vr.featureFlags.usePartnerLinks ? rr("homePage:partnersAndCredits") : rr("homePage:credits"),
+           content: (0, gr.jsxs)(gr.Fragment, {
+             children: [(0, gr.jsx)("div", {
+               className: "BloxdInformationHeader FullyFancyText",
+               children: Vr.featureFlags.usePartnerLinks ? rr("homePage:partnersAndCredits") : rr("homePage:credits")
+             }), Vr.featureFlags.usePartnerLinks && "\n\t\t\t\t\tPartners:\n\n\t\t\t\t\tcrazygames.com - https://www.crazygames.com/c/io\n\t\t\t\t\tnow.gg - https://now.gg/\n\t\t\t\t\tminijuegos.com - https://www.minijuegos.com/\n\t\t\t\t\tkevin.games - https://kevin.games/\n\t\t\ … [truncated]
+           })
+         },
+         bloxdIngameRules: {
+           title: rr("homePage:bloxdIngameRules"),
+           content: (0, gr.jsxs)(gr.Fragment, {
+ ... (23 more added lines; see GitHub link above)
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/315.js` (Changed code · before: `L4223-L4267` → after: `L123-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-a471d505350d3aab10e4db31b4b6374ab3427fb6544f259c4f47f610466da4f9) · [After (L123-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/315.js#L123-L151) · [Before (L4223-L4267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/315.js#L4223-L4267)

```diff
-         const bt = this.serialize(ht),
-           Ut = !1 === ht && this.particleTexture ? this.particleTexture.clone() : null;
-         Ut && (bt.textureName = void 0);
-         const Gt = cp.Parse(bt, this._scene || this._engine, this._rootUrl);
-         return Gt.name = tt, Gt.customShader = Rt, Gt._customWrappers = Lt, Ut && (Gt.particleTexture = Ut), void 0 === pt && (pt = this.emitter), this.noiseTexture && (Gt.noiseTexture = this.noiseTexture.clone()), Gt.emitter = pt, this.preventAutoStart || Gt.start(), Gt
-       }
-     }
-     cp.BILLBOARDMODE_Y = 2, cp.BILLBOARDMODE_ALL = 7, cp.BILLBOARDMODE_STRETCHED = 8, cp.BILLBOARDMODE_STRETCHED_LOCAL = 9;
-     let zp = !1;
-     zp || (zp = !0, Fp._ParseParticleSystem = cp.Parse)
-   },
-   57821: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       SkyMaterial: () => ot,
-       _MaxColorValueForRenderTarget: () => qt
-     });
- ... (29 more removed lines; see GitHub link above)
+       };
+       return (0, gr.jsxs)("div", {
+         className: "BloxdInformation",
+         children: [(0, gr.jsxs)("div", {
+           className: "BloxdInformationSectionList",
+           children: [Object.keys(Er).map((mr => (0, gr.jsx)(Zr.cb, {
+             active: Wr === mr,
+             onClick: () => {
+               or(mr)
+             },
+             children: rr(Er[mr].title)
+           }, mr))), Vr.featureFlags.usePartnerLinks && (0, gr.jsx)(gr.Fragment, {
+             children: (0, gr.jsxs)(Zr.cb, {
+               onClick: () => {
+                 window.open("https://www.crazygames.com/c/io")
+               },
+ ... (13 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/316.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/316.js` (3 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4)

#### 1. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L4-L8` → after: `L4-L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L7) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/316.js#L4-L8)

```diff
-   45888: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => bt,
-       i: () => kt,
-       l: () => et
+   42450: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       blankPhotoCode: () => Rr,
+       reportBlankPhoto: () => gr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L10-L27` → after: `L9-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L9-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/316.js#L9-L16) · [Before (L10-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/316.js#L10-L27)

```diff
-     var Lt, Rt = ht(41267),
-       At = ht(41225);
-     ! function(tt) {
-       tt[tt.CW = 0] = "CW", tt[tt.CCW = 1] = "CCW"
-     }(Lt || (Lt = {}));
-     class bt {
-       static Interpolate(tt, pt, ht, Lt, Rt) {
-         if (0 === tt) return 0;
-         const At = 1 - 3 * Lt + 3 * pt,
-           bt = 3 * Lt - 6 * pt,
-           Ut = 3 * pt;
-         let Gt = tt;
-         for (let et = 0; et < 5; et++) {
-           const pt = Gt * Gt;
-           Gt -= (At * (pt * Gt) + bt * pt + Ut * Gt - tt) * (1 / (3 * At * pt + 2 * bt * Gt + Ut)), Gt = Math.min(1, Math.max(0, Gt))
-         }
- ... (2 more removed lines; see GitHub link above)
+     var mr = or(2136),
+       xr = or(1443),
+       Vr = or(103),
+       Zr = or(917),
+       dr = or(6194);
+ 
+     function Rr(rr, Wr, or, mr, xr) {
+       return `${rr}-${Wr}-${null===or?"noloss":or>=mr?"loss_photo":`loss_${(0,dr.h)(mr-or)}`}-${xr}`
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/316.js` (Changed code · before: `L29-L58` → after: `L18-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4R18) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-ce69417d30dd0becdf0ba39dc60232a3dc3968bbbe623438dc0530e7613bb4f4) · [After (L18-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/316.js#L18-L24) · [Before (L29-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/316.js#L29-L58)

```diff
-     class Ut {
-       constructor(tt) {
-         this._radians = tt, this._radians < 0 && (this._radians += 2 * Math.PI)
-       }
-       degrees() {
-         return 180 * this._radians / Math.PI
-       }
-       radians() {
-         return this._radians
-       }
-       static BetweenTwoPoints(tt, pt) {
-         const ht = pt.subtract(tt),
-           Lt = Math.atan2(ht.y, ht.x);
-         return new Ut(Lt)
-       }
-       static BetweenTwoVectors(tt, pt) {
- ... (14 more removed lines; see GitHub link above)
+ 
+     function gr(rr, Wr, or, dr) {
+       var gr, Xr;
+       const nr = (0, Vr.getOperatingSystem)(),
+         Sr = "ios" === nr ? `ios_${(0,Zr.e)()}` : nr,
+         Er = Rr(null !== (gr = null === (Xr = (0, xr.Y)().gameRender()) || void 0 === Xr ? void 0 : Xr.renderer) && void 0 !== gr ? gr : "unknown", Sr, dr, or, Wr);
+       (0, mr.reportClientError)("photo_blank", new Error(`Screenshot mode's photo came out blank ${rr} times on ${(0,Vr.getBrowserName)()}, then ${Wr}`), Er)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/317.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/317.js` (40 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691)

#### 1. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L4-L70` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L6) · [Before (L4-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L4-L70)

```diff
-   43107: (tt, pt, ht) => {
-     var Lt = {
-       "./cape_cow_cream.png": 30747,
-       "./cape_cow_normal.png": 30755,
-       "./cape_creator_level1.png": 30758,
-       "./cape_creator_level2.png": 30763,
-       "./cape_creator_level3.png": 30770,
-       "./cape_gift.png": 30775,
-       "./cape_none.png": 30779,
-       "./cape_pig.png": 30788,
-       "./cape_sheep.png": 30792,
-       "./cape_super.png": 30800,
-       "./cape_super_inverted.png": 30806,
-       "./cape_youtuber.png": 30814
-     };
- 
- ... (51 more removed lines; see GitHub link above)
+   42463: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       LobbyManageView: () => pW
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L72-L310` → after: `L8-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L8-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L8-L14) · [Before (L72-L310)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L72-L310)

```diff
-     const Lt = 130,
-       Rt = {
-         hat: {
-           hat_0_0: 141,
-           hat_0_1: 141,
-           hat_0_2: 141,
-           hat_0_3: 141,
-           hat_0_4: 141,
-           hat_0_5: 141,
-           hat_0_6: 141,
-           hat_13_0: 148,
-           hat_13_1: 148,
-           hat_13_2: 148,
-           hat_13_3: 148,
-           hat_13_4: 148,
-           hat_13_5: 148,
- ... (223 more removed lines; see GitHub link above)
+     var mr = or(68),
+       xr = or(1776),
+       Vr = or(40804),
+       Zr = or(3967),
+       dr = or(3971),
+       Rr = or(3951),
+       gr = or(40329);
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L312-L322` → after: `L16-L27`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L16-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L16-L27) · [Before (L312-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L312-L322)

```diff
-     function Gt(tt, pt) {
-       return tt.bobAmplitude * Math.sin(2 * Math.PI * tt.bobHz * pt)
-     }
- 
-     function et(tt, pt) {
-       let ht = At.g;
-       for (const Ut of bt) {
-         const bt = tt[Ut];
-         if (void 0 === bt) continue;
-         const Gt = (0, Lt.b)(At.c[Ut], bt);
-         void 0 !== Gt && Gt > ht && !kt((0, Lt.b)(Rt.d[Ut], bt), pt) && (ht = Gt)
+     function Xr() {
+       const [rr, Wr] = (0, mr.useState)(new Map);
+       return {
+         get: Wr => rr.get(Wr),
+         hold: (0, mr.useCallback)(((rr, or, mr) => {
+           Wr((Wr => new Map(Wr).set(rr, or))), mr.then((() => {
+             Wr((Wr => {
+               const or = new Map(Wr);
+               return or.delete(rr), or
+             }))
+           }))
+         }), [])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L327-L333` → after: `L47-L52`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L47-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L47-L52) · [Before (L327-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L327-L333)

```diff
-     function kt(tt, pt) {
-       var ht;
-       const Lt = null !== (ht = null === tt || void 0 === tt ? void 0 : tt.attachments) && void 0 !== ht ? ht : [];
-       return Lt.length > 0 && Lt.every((tt => {
-         var ht, Lt;
-         return null !== (ht = null === (Lt = tt.hideOnArmourPartsEquip) || void 0 === Lt ? void 0 : Lt.some(pt)) && void 0 !== ht && ht
-       }))
+     function Ar(rr, Wr, or) {
+       return Wr.map((Wr => {
+         if ("string" === typeof Wr) return Wr;
+         const mr = "str" in Wr ? Wr.str : Wr;
+         return "string" === typeof mr ? mr : "entityName" in mr ? mr.entityName : "translationKey" in mr ? rr(mr.translationKey, (0, Er.n)(mr.params, or)) : ""
+       })).join("")
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L337-L478` → after: `L56-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R56) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L56-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L56-L58) · [Before (L337-L478)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L337-L478)

```diff
-       const [At, bt, Ut] = ht;
-       tt[0] = pt[0] + At * Rt + Ut * Lt, tt[1] = pt[1] + bt, tt[2] = pt[2] - At * Lt + Ut * Rt
-     }
-   },
-   43172: (tt, pt, ht) => {
-     ht.d(pt, {
-       c: () => bt
-     });
-     var Lt = ht(441),
-       Rt = ht.n(Lt);
-     const At = [0, 0, 0];
- 
-     function bt(tt, pt, ht, Lt, bt, Ut) {
-       const Gt = Lt ? tt.cameraRotationOffset : Rt().ZERO;
-       Rt().set(At, bt[0], bt[1], 0), Rt().oK(At, At, Rt().ZERO, tt.Im + tt.DK[2] + Gt[2]), Rt().nf(At, At, Rt().ZERO, ht + tt.DK[0] + Gt[0]), Rt().qK(At, At, Rt().ZERO, pt + tt.DK[1] + Gt[1]), Rt().add(Ut, Ut, At)
-     }
- ... (126 more removed lines; see GitHub link above)
+       return xr - mr < 6e4 ? rr(`${or}JustNow`) : rr(or, {
+         time: (0, Cr.hb)((0, Er.l)(Wr, or), mr, xr)
+       })
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L482-L486` → after: `L65-L75`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L65-L75)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L65-L75) · [Before (L482-L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L482-L486)

```diff
-       (0, Kt.g)((() => {
-         Dt(tt) ? (0, At.q)().load().catch((tt => {
-           console.warn("Failed to prefetch the Lite renderer.", tt)
-         })) : Mt(tt)
-       }))
+       let {
+         status: Wr
+       } = rr;
+       return (0, kr.jsx)("span", {
+         className: Sr()("LobbyManageStatus", {
+           LobbyManageStatusRefused: !Wr.ok
+         }),
+         children: (0, kr.jsx)(wr.d, {
+           text: Wr.text
+         })
+       })
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L499-L500` → after: `L79-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R79) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L79-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L79-L115) · [Before (L499-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L499-L500)

```diff
-       var pt;
-       return null !== (pt = tt.parentElement) && void 0 !== pt ? pt : tt
+       let {
+         names: Wr,
+         cap: or,
+         filterFrom: xr,
+         moreLabel: Vr,
+         reveal: Zr = null,
+         renderRow: dr
+       } = rr;
+       const {
+         t: Rr
+       } = (0, Er.v)(), [gr, Xr] = (0, mr.useState)(!1), [nr, Sr] = (0, mr.useState)(""), Nr = gr || null !== Zr && Wr.indexOf(Zr) >= or, zr = (Nr || Wr.length <= or) && null !== xr && Wr.length > xr, Dr = nr.trim().toLowerCase();
+       let pr = Nr ? Wr : Wr.slice(0, or);
+       return zr && "" !== Dr && (pr = pr.filter((rr => rr.toLowerCase().includes(Dr)))), (0, kr.jsxs)(kr.Fragment, {
+         children: [zr && (0, kr.jsx)(Or.e, {
+           className: "LobbyManageFilter",
+           placeholderText: Rr("lobbyManage:findName"),
+ ... (21 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L518-L519` → after: `L119-L165`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R119) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L119-L165)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L119-L165) · [Before (L518-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L518-L519)

```diff
-       let pt = 0;
-       return tt > 5 && (pt = .12 * Math.min(tt - 5, 15), tt > 20 && (pt += .01 * (tt - 20))), 1.4 + pt
+       let {
+         value: Wr,
+         placeholder: or,
+         ariaLabel: xr,
+         maxLength: Vr,
+         wide: Zr = !1,
+         onSave: dr
+       } = rr;
+       const Rr = (0, mr.useRef)(null),
+         [gr, Xr] = (0, mr.useState)(0),
+         nr = (0, mr.useRef)(!0),
+         Er = (0, mr.useRef)(null),
+         Br = (0, mr.useRef)({
+           value: Wr,
+           onSave: dr
+         });
+ ... (31 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L521-L539` → after: `L167-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R167) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L167-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L167-L173) · [Before (L521-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L521-L539)

```diff
-   },
-   43166: (tt, pt, ht) => {
-     ht.d(pt, {
-       A: () => ft,
-       b: () => Ut,
-       e: () => Gt,
-       h: () => bt,
-       k: () => Kt,
-       o: () => rt,
-       r: () => et,
-       v: () => mt,
-       y: () => kt
-     });
-     var Lt = ht(41223),
-       Rt = ht(41508),
-       At = ht(43172);
- ... (3 more removed lines; see GitHub link above)
+     const Gr = ["mod", "coOwner"],
+       tr = {
+         coOwner: "lobbyManage:roleCanCoOwner",
+         mod: "lobbyManage:roleCanMod",
+         coder: "lobbyManage:roleCanCoder",
+         builder: "lobbyManage:roleCanBuilder"
+       };
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L542-L550` → after: `L176-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L176-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L176-L383) · [Before (L542-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L542-L550)

```diff
-       return !1 !== tt && (!(arguments.length > 1 && void 0 !== arguments[1] && arguments[1]) || arguments.length > 2 && void 0 !== arguments[2] && arguments[2])
-     }
- 
-     function kt(tt, pt) {
-       return null !== tt && void 0 !== tt ? tt : pt
-     }
- 
-     function mt(tt, pt, ht) {
-       return pt && !ht ? Math.max(1, tt / Gt) : 1
+       var Wr, or, Vr;
+       let {
+         name: Zr,
+         place: dr,
+         openedIn: Rr,
+         isYou: gr,
+         manage: nr,
+         hiddenNames: Sr,
+         zIndex: Nr
+       } = rr;
+       const {
+         t: Ur,
+         selectedLanguage: zr
+       } = (0, Er.v)(), [Dr, pr] = (0, mr.useState)(null), {
+         state: Cr
+       } = nr, wr = `player:${Zr}`, Or = (0, Lr.j)(dr, null !== Cr.gamemodes), cr = nr.statusOf(wr), br = nr.isPending(wr), er = Xr(), Ir = Date.now(), vr = rr => {
+ ... (192 more added lines; see GitHub link above)
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L556-L612` → after: `L387-L392`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R387) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L387-L392)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L387-L392) · [Before (L556-L612)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L556-L612)

```diff
-       const pt = tt.camera,
-         ht = Math.min(pt.Jtt, pt.ept),
-         Lt = 0 !== ht ? pt.Kpt() : tt.fC.Ett(pt.ctt).ipt,
-         Rt = ht * tt.bloxd.Ipt(tt.LJ),
-         bt = pt.lpt();
-       for (let At = 0; At < 3; At++) Ot[At] = Lt[At] - bt[At] * Rt;
-       return (0, At.c)(pt, pt.heading, pt.pitch, 0 !== ht, tt.Wm.vpt().Zpt, Ot), Ot
-     }
- 
-     function ft(tt, pt, ht, Rt) {
-       const At = tt.fC.NRt(ht),
-         bt = At.offset;
-       bt[0] = bt[1] = bt[2] = 0;
-       const Ut = tt.fC.NRt(pt);
-       if (Rt || !Ut || !At.mesh.isEnabled() || !At.mesh.isVisible) return 1;
-       const Gt = tt.fC.Ett(ht).ipt,
- ... (41 more removed lines; see GitHub link above)
+       var Wr, or, xr, Vr;
+       let {
+         manage: Zr,
+         focusRequest: dr,
+         onFocused: Rr
+       } = rr;
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L614-L617` → after: `L394-L509`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R394) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L394-L509)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L394-L509) · [Before (L614-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L614-L617)

```diff
-         mesh: ht,
-         offset: Lt
-       } = tt.fC.NRt(pt), At = tt.fC.Ett(pt).ipt, bt = At[0] + Lt[0], Ut = At[1] + Lt[1], Gt = At[2] + Lt[2];
-       (0, Rt.n)(ht, bt, Ut, Gt)
+         t: gr
+       } = (0, Er.v)(), Xr = (0, pr.j)("players"), nr = (0, pr.j)("hiddenPlayerNames"), Sr = (0, mr.useRef)(null), {
+         state: Nr
+       } = Zr, zr = null === Xr.localId ? null : null !== (Wr = null === (or = Xr.byId[Xr.localId]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : null, [Dr] = (0, mr.useState)((() => (0, Lr.u)(Nr, zr))), lr = (0, Lr.n)(Dr, Nr, zr), [Qr, Fr] = (0, mr.useState)(!1), a … [truncated]
+       (0, mr.useEffect)((() => {
+         var rr, Wr;
+         if (null === dr) return;
+         const or = null === (rr = Sr.current) || void 0 === rr ? void 0 : rr.querySelector(`[data-lobby-manage-row="${CSS.escape(dr.name)}"]`);
+         null === or || void 0 === or || or.scrollIntoView({
+           block: "center"
+         }), null === or || void 0 === or || null === (Wr = or.querySelector(".ProfilePreview")) || void 0 === Wr || Wr.focus({
+           preventScroll: !0
+         }), Rr(dr.seq)
+       }), [null === dr || void 0 === dr ? void 0 : dr.seq]);
+       const Ar = rr => (Wr, or) => (0, kr.jsx)(er, {
+         name: Wr,
+ ... (100 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L619-L628` → after: `L511-L519`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L511-L519)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L511-L519) · [Before (L619-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L619-L628)

```diff
-   },
-   43098: (tt, pt, ht) => {
-     ht.d(pt, {
-       e: () => Tt
-     });
-     var Lt = ht(41340),
-       Rt = ht(41463),
-       At = ht(41439),
-       bt = ht(41356),
-       Ut = ht(41342);
+     var vr = or(6364),
+       Mr = or(1928),
+       Jr = or(40553),
+       qr = or(40574),
+       Hr = or(40566),
+       ur = or(40559),
+       Tr = or(2694),
+       Yr = or(40589),
+       sr = or(40593);
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L631-L648` → after: `L522-L524`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R522) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L522-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L522-L524) · [Before (L631-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L631-L648)

```diff
-       return `\n\t\t\t\t${(0,Ut.o)(tt,"mat2","rotate",[{name:"ang",type:"float"}],`\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Ut.s)(tt, "float", "s", "sin(ang)")
-       }\
-       n\ t\ t\ t\ t\ t$ {
-         (0, Ut.s)(tt, "float", "c", "cos(ang)")
-       }\
-       n\ t\ t\ t\ t\ treturn $ {
-         (0, Ut.h)(tt, "mat2", "c", "s", "-s", "c")
-       };\
-       n\ t\ t\ t\ t`)}\n\t\t\t`
-     }
- 
-     function et(tt, pt) {
-       let ht = (0, Ut.xb)(tt, "skele" + (pt - 1));
-       for (let Rt = pt - 2; Rt >= 0; Rt--) ht = (0, Ut.kb)(tt, `boneIdx == ${Rt}`, (0, Ut.xb)(tt, `skele${Rt}`), ht);
- ... (2 more removed lines; see GitHub link above)
+       const Wr = new Set;
+       for (const or of rr) Wr.add(or.toLowerCase());
+       return Wr
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L652-L659` → after: `L528-L558`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R528) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L528-L558)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L528-L558) · [Before (L652-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L652-L659)

```diff
-       return `\n\t\t\t\t#ifdef NORMAL\n\t\t\t\tnormalUpdated = ${(0,Ut.h)(tt,"vec3","normalUpdated.x","rotate(bone.x) * normalUpdated.yz")};\n\t\t\t\t#endif\n\t\t`
-     }
-     const mt = {
-         x: 0,
-         y: 0,
-         z: 0,
-         Gm(tt, pt) {
-           return this.x = tt[pt], this.y = tt[pt + 1], this.z = tt[pt + 2], this
+       var Wr, or;
+       let {
+         state: xr,
+         lobbyName: Vr,
+         listed: Zr,
+         isListed: dr,
+         hK: Rr,
+         mw: gr,
+         statusOf: Xr
+       } = rr;
+       const {
+         t: nr,
+         selectedLanguage: Sr
+       } = (0, Er.v)(), Br = (0, Mr.k)(), Nr = (0, pr.j)("players"), zr = null === Nr.localId ? null : null !== (Wr = null === (or = Nr.byId[Nr.localId]) || void 0 === or ? void 0 : or.name) && void 0 !== Wr ? Wr : null, Dr = (0, mr.useMemo)((() => (0, ur.h)(Br.friends, Vr, xr.her … [truncated]
+         let {
+           refused: Wr,
+ ... (15 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L661-L692` → after: `L560-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R560) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L560-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L560-L577) · [Before (L661-L692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L661-L692)

```diff
-       },
-       Tt = {
-         name: "Cape",
-         className: "CapeMaterialPlugin",
-         priority: 200,
-         defines: (tt, pt) => ({
-           ...(0, Lt.b)("CAPE"),
-           BLOXD_CAPE_BONES: `${tt}`,
-           BLOXD_CAPE_MAX_Y: (0, Rt.rb)(pt)
-         }),
-         getUniforms(tt) {
-           return (0, At.b)(function(tt) {
-             const pt = [];
-             for (let ht = 0; ht < tt; ht++) pt.push({
-               name: `skele${ht}`,
-               type: "highp vec3"
- ... (16 more removed lines; see GitHub link above)
+       }({
+         refused: xr.refused.map((rr => rr.name)),
+         listed: Zr,
+         here: xr.here.map((rr => rr.name)),
+         friends: Dr.flatMap((rr => "here" === rr.place ? [] : [rr.friend.name])),
+         excluded: [...null === zr ? [] : [zr], ...[...xr.here, ...xr.away].flatMap((rr => "none" === rr.role || (0, ur.k)(Zr, rr.name) ? [] : [rr.name]))]
+       }), [lr] = (0, mr.useState)(Lr), [ar, Cr] = (0, mr.useState)([]), Ar = function(rr, Wr, or) {
+         const mr = yr(or),
+           xr = yr([...or, ...rr.refused, ...rr.listed, ...rr.suggested]),
+           Vr = or => [...rr[or].filter((rr => !mr.has(rr.toLowerCase()))), ...Wr[or].filter((rr => {
+             const Wr = rr.toLowerCase();
+             return !xr.has(Wr) && (xr.add(Wr), !0)
+           }))];
+         return {
+           added: [...or],
+           refused: Vr("refused"),
+ ... (2 more added lines; see GitHub link above)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L694-L866` → after: `L579-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L579-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L579-L601) · [Before (L694-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L694-L866)

```diff
-       };
-     (0, bt.j)(Tt)
-   },
-   42979: (tt, pt, ht) => {
-     ht.d(pt, {
-       d: () => kt,
-       f: () => mt
-     });
-     var Lt = ht(41340),
-       Rt = ht(41439),
-       At = ht(41342),
-       bt = ht(41356);
-     const Ut = "bloxdTextLodBias",
-       Gt = [{
-         name: Ut,
-         type: "float"
- ... (157 more removed lines; see GitHub link above)
+       }(lr, Lr, ar), wr = (rr, Wr) => {
+         var or, mr;
+         const Vr = rr.toLowerCase(),
+           Zr = Kr.get(Vr),
+           gr = xr.here.find((rr => rr.name.toLowerCase() === Vr)),
+           Er = xr.refused.find((rr => rr.name.toLowerCase() === Vr)),
+           Br = null !== (or = null === Xr || void 0 === Xr ? void 0 : Xr(rr)) && void 0 !== or ? or : null;
+         let Nr = null;
+         Br ? Nr = (0, kr.jsx)(hr, {
+           status: Br
+         }) : Er ? Nr = fr(nr, Sr.code, "lobbyManage:triedToJoinAgo", Er.at, Date.now()) : Zr && gr ? Nr = nr("lobbyManage:friendHere") : Zr ? Nr = "online" === Zr.place ? nr("lobbyManage:friendOnline") : nr("lobbyManage:friend") : gr && (Nr = nr("lobbyManage:hereStatus"));
+         let Ur = null !== (mr = null === Zr || void 0 === Zr ? void 0 : Zr.friend) && void 0 !== mr ? mr : (0, Fr.e)(rr, null);
+         return !Zr && null !== gr && void 0 !== gr && gr.id && (Ur = (0, Qr.g)(gr.id, gr.name).playerSocialPreview), (0, kr.jsx)(Yr.b, {
+           playerSocialPreview: Ur,
+           isFriend: void 0 !== Zr,
+           hideFriendBadge: !0,
+ ... (7 more added lines; see GitHub link above)
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L868-L872` → after: `L603-L616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R603) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L603-L616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L603-L616) · [Before (L868-L872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L868-L872)

```diff
-           const Lt = (0, lt.u)(tt.action, Xt.b.get("isTouchScreen")),
-             Rt = (0, lt.q)(tt.action);
-           null === Lt && null === Rt && console.warn(`No key binding found for action: ${tt.action}`), tt = {
-             str: null !== Lt && void 0 !== Lt ? Lt : (0, lt.n)(Rt),
-             style: tt.style
+         }, Vr)
+       }, Or = [...Ar.added, ...Ar.refused];
+       return (0, kr.jsxs)("div", {
+         className: "LobbyManageBox",
+         children: [(0, kr.jsx)(Ur.c, {
+           label: nr("worldSocial:whitelist"),
+           meta: Zr.length
+         }), (0, kr.jsx)(sr.c, {
+           label: nr("lobbyManage:add"),
+           icon: "user-check",
+           placeholder: nr("socialBar:enterPlayerName"),
+           onSubmit: async rr => {
+             const Wr = await gr(rr);
+             return Wr.ok && Cr((Wr => [rr, ...Wr])), Wr
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L874-L906` → after: `L618-L638`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L618-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L618-L638) · [Before (L874-L906)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L874-L906)

```diff
-         }
-         let Ut;
-         return Ut = "string" !== typeof tt && "str" in tt ? tt : {
-             str: tt
-           }, null !== (ht = Ut.style) && void 0 !== ht && ht.fontSize ? Ut.style.fontSize.endsWith("px") || console.warn(new Error("Canvas text font size should be in px").stack) : Ut.style ? Ut.style.fontSize = `${pt}px` : Ut.style = {
-             fontSize: `${pt}px`
-           },
-           function(tt) {
-             if ("object" !== typeof tt.str || !("translationKey" in tt.str)) return [tt];
-             const pt = Rt.f.get().getCurrentLanguageCode(),
-               ht = (0, Lt.q)(tt.str.params, Mt.e.shown),
-               At = (0, Lt.t)(pt, tt.str.translationKey, ht);
-             if (At.every((tt => "string" === typeof tt))) return [tt];
-             return At.map((pt => "string" === typeof pt ? {
-               str: pt,
-               style: tt.style
- ... (17 more removed lines; see GitHub link above)
+         }), Or.length > 0 && (0, kr.jsx)("div", {
+           className: "PlayerRows",
+           children: Or.map(((rr, Wr) => wr(rr, Or.length - Wr)))
+         }), (0, kr.jsx)(cr, {
+           names: Ar.listed,
+           cap: 8,
+           filterFrom: 8,
+           moreLabel: nr("lobbyManage:allOnWhitelist", {
+             count: Ar.listed.length
+           }),
+           renderRow: wr
+         }), (0, kr.jsx)(cr, {
+           names: Ar.suggested,
+           cap: 8,
+           filterFrom: null,
+           moreLabel: nr("lobbyManage:allCount", {
+ ... (5 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L910` → after: `L642-L702`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R642) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L642-L702)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L642-L702) · [Before (L910)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L910)

```diff
-       return tt && void 0 !== tt.str
+       let {
+         manage: Wr,
+         listing: or
+       } = rr;
+       const {
+         t: mr
+       } = (0, Er.v)(), Vr = (rr, or) => ((0, xr.reportAnalyticsClick)({
+         id: "lobby_manage.set_listing",
+         value: rr
+       }), Wr.send({
+         type: "setListing",
+         field: rr,
+         value: or
+       }, `listing:${rr}`)), Zr = rr => {
+         const or = Wr.statusOf(`listing:${rr}`);
+         return or && !or.ok && (0, kr.jsx)("div", {
+ ... (45 more added lines; see GitHub link above)
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L914` → after: `L706-L747`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R706) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L706-L747)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L706-L747) · [Before (L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L914)

```diff
-       return tt && "object" === typeof tt && "icon" in tt && !("mainRGB" in tt)
+       let {
+         value: Wr,
+         ariaLabel: or,
+         onSave: xr
+       } = rr;
+       const Vr = (0, mr.useRef)(null),
+         Zr = (0, mr.useRef)({
+           value: Wr,
+           onSave: xr
+         });
+       Zr.current = {
+         value: Wr,
+         onSave: xr
+       };
+       const dr = (0, mr.useRef)(null),
+         Rr = (0, mr.useRef)(!1),
+ ... (26 more added lines; see GitHub link above)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L918` → after: `L751-L765`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R751) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L751-L765)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L751-L765) · [Before (L918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L918)

```diff
-       return tt && "object" === typeof tt && "mainRGB" in tt
+       let {
+         manage: Wr
+       } = rr;
+       const {
+         lobbyName: or,
+         shownLobbyName: mr
+       } = (0, pr.j)("connectedGame");
+       return Wr.state.you.canSetVisibility && null !== or ? (0, kr.jsx)(oW, {
+         manage: Wr,
+         lobbyName: or,
+         worldCode: null !== mr && void 0 !== mr ? mr : or
+       }, or) : (0, kr.jsx)(mW, {
+         manage: Wr,
+         lobbyName: null !== or && void 0 !== or ? or : ""
+       })
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L922-L924` → after: `L769`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L769)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L769) · [Before (L922-L924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L922-L924)

```diff
-       var pt, ht;
-       const Lt = null !== (pt = Vt(tt) ? null === (ht = tt.style) || void 0 === ht ? void 0 : ht.fontSize : void 0) && void 0 !== pt ? pt : `${yt.DEFAULT_FONT_SIZE}px`;
-       return Nt.text(Number(Lt.replace("px", "")))
+       return rr.map((rr => rr.toLowerCase())).sort().join(",")
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L929-L930` → after: `L774-L911`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R774) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L774-L911)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L774-L911) · [Before (L929-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L929-L930)

```diff
-       const ht = null !== (pt = Object.hasOwn(nt.b, tt) ? nt.b[tt] : null) && void 0 !== pt ? pt : (0, Gt.c)(tt, (0, Gt.j)(tt));
-       return ht || console.warn(`Unknown rank icon "${tt}" \u2014 not in the bundled Font Awesome subset.`), ht
+       let {
+         manage: or,
+         lobbyName: Vr,
+         worldCode: Zr
+       } = rr;
+       const {
+         t: dr
+       } = (0, Er.v)(), {
+         settings: Rr,
+         loading: gr,
+         change: Xr,
+         retry: nr,
+         refresh: Sr
+       } = (0, Jr.f)(Vr), Br = (0, Mr.k)(), {
+         state: zr
+       } = or, Dr = (0, mr.useRef)(Rr);
+ ... (122 more added lines; see GitHub link above)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L934` → after: `L915-L982`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R915) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L915-L982)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L915-L982) · [Before (L934)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L934)

```diff
-       return zt(tt) ? "" : tp(tt)
+       var Wr;
+       let {
+         manage: or,
+         lobbyName: mr
+       } = rr;
+       const {
+         t: Vr
+       } = (0, Er.v)(), {
+         state: Zr
+       } = or, dr = Xr(), Rr = null !== (Wr = Zr.whitelist) && void 0 !== Wr ? Wr : [];
+       return (0, kr.jsxs)("div", {
+         className: "LobbyManagePage",
+         children: [(0, kr.jsxs)("div", {
+           className: "LobbyManageBox",
+           children: [(0, kr.jsx)(Ur.c, {
+             label: Vr("worldSocial:whoCanJoin")
+ ... (52 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L938-L952` → after: `L1099-L1108`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1099) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1099-L1108)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1099-L1108) · [Before (L938-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L938-L952)

```diff
-       if (!Vt(tt)) return "";
-       if ("string" === typeof tt.str) return tt.str;
-       if ("translationKey" in tt.str) {
-         const pt = Rt.f.get().getCurrentLanguageCode(),
-           ht = (0, Lt.q)(tt.str.params, Mt.e.shown);
-         return (0, Lt.w)(pt, tt.str.translationKey, ht)
-       }
-       return "entityName" in tt.str ? (0, Dt.g)(tt.str.entityName, Mt.e.shown) : ""
-     }
- 
-     function pp(tt, pt) {
-       if ((0, Bt.I)(tt) || 0 === tt.length) return {
-         width: 0,
-         height: 0,
-         sizeCache: []
+       let {
+         names: Wr,
+         pending: or,
+         onAction: xr
+       } = rr;
+       const {
+         t: Vr
+       } = (0, Er.v)(), Zr = (0, mr.useRef)(null), [dr, Rr] = (0, mr.useState)(""), gr = () => {
+         const rr = dr.trim();
+         "" !== rr && (xr(rr, "add"), Zr.current && (Zr.current.value = ""), Rr(""))
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L954-L975` → after: `L1110-L1148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1110) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1110-L1148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1110-L1148) · [Before (L954-L975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L954-L975)

```diff
-       let ht = 0;
-       for (const bt of tt) {
-         const tt = Tp(bt);
-         ht = Math.max(ht, tt)
-       }
-       const Lt = ht + yt.VERTICAL_PADDING,
-         Rt = [];
-       let At = 0;
-       At += Rp(void 0, tt[0]);
-       for (let bt = 0; bt < tt.length; bt++) {
-         const ht = tt[bt],
-           Lt = {
-             x: At,
-             width: 0
-           };
-         At += hp(ht, pt), At += Rp(ht, tt[bt + 1]), Lt.width = At - Lt.x, Rt.push(Lt)
- ... (6 more removed lines; see GitHub link above)
+       return (0, kr.jsxs)("div", {
+         className: "LobbyManageNames",
+         children: [Wr.map((rr => (0, kr.jsxs)("div", {
+           className: "LobbyManageName",
+           children: [(0, kr.jsx)("span", {
+             className: "LobbyManageNameText",
+             children: rr
+           }), (0, kr.jsx)(Kr.g, {
+             className: "LobbyManageIconButton SmallTextLight",
+             ariaLabel: Vr("lobbyManage:removeName", {
+               name: rr
+             }),
+             disabled: or,
+             onClick: () => {
+               xr(rr, "remove")
+             },
+ ... (23 more added lines; see GitHub link above)
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L979-L989` → after: `L1159-L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1159-L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1159-L1176) · [Before (L979-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L979-L989)

```diff
-       if (ct(tt)) return Tp(tt);
-       if (zt(tt)) return tt.icon === bt.m ? Ut.c + yt.HORIZONTAL_PADDING : function(tt) {
-         const pt = St(tt);
-         if (!pt) return wt;
-         const [ht, Lt] = pt.icon;
-         return wt * (ht / Lt)
-       }(tt.icon) + yt.HORIZONTAL_PADDING;
-       const ht = Et(tt);
-       return function(tt, pt, ht) {
-         return ht.font = pt, ht.measureText(tt).width
-       }(tp(tt), ht, pt)
+       return gW.map((or => {
+         let {
+           group: mr,
+           title: xr
+         } = or;
+         const Vr = rr.filter((rr => rr.group === mr && void 0 === rr.parent)).map((or => {
+           const mr = !0 === Wr(or) ? rr.filter((rr => rr.parent === or.key)) : [];
+           return {
+             rule: or,
+             children: mr
+           }
+         }));
+         return {
+           group: mr,
+           title: xr,
+           items: Vr
+ ... (2 more added lines; see GitHub link above)
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L993-L1015` → after: `L1180-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1180-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1180-L1191) · [Before (L993-L1015)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L993-L1015)

```diff
-       return Vt(tt) || ct(tt)
-     }
- 
-     function Rp(tt, pt) {
-       const ht = Lp(tt),
-         Lt = Lp(pt);
-       return void 0 === tt && !Lt || !ht && void 0 === pt ? 0 : ht !== Lt ? .5 * yt.HORIZONTAL_PADDING : 0
-     }
-     let Ap;
- 
-     function bp() {
-       return Ap ??= document.createElement("canvas").getContext("2d"), Ap
-     }
-     const Up = () => 0;
- 
-     function Gp(tt, pt, ht, Lt, Rt) {
- ... (7 more removed lines; see GitHub link above)
+       return rr.flatMap((rr => {
+         let {
+           items: Wr
+         } = rr;
+         return Wr.flatMap((rr => {
+           let {
+             rule: Wr,
+             children: or
+           } = rr;
+           return [Wr, ...or]
+         }))
+       }))
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1018-L1035` → after: `L1194-L1262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1194-L1262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1194-L1262) · [Before (L1018-L1035)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1018-L1035)

```diff
-     function ep(tt, pt, ht, Lt, Rt, Gt) {
-       var Ot;
-       let rt = arguments.length > 6 && void 0 !== arguments[6] ? arguments[6] : Up;
-       if (ct(tt)) {
-         const Lt = Tp(tt);
-         return function(tt, pt, ht, Lt, Rt) {
-           var bt;
-           let Ut = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : Up;
-           const Gt = (0, Tt.h)(Rt);
-           ht += yt.VERTICAL_PADDING / 2;
-           const Ot = Ut(),
-             rt = (0, st.h)(tt.icon),
-             ft = (0, Ft.d)(tt.icon);
-           if (ft) {
-             var Kt;
-             const Rt = null !== (Kt = (0, At.fc)(tt.style)) && void 0 !== Kt ? Kt : "white";
- ... (2 more removed lines; see GitHub link above)
+     function SW(rr) {
+       let {
+         manage: Wr,
+         rowsShown: or
+       } = rr;
+       const {
+         t: Vr
+       } = (0, Er.v)(), Zr = (0, pr.j)("hiddenPlayerNames"), {
+         rules: dr
+       } = Wr.state, Rr = Xr(), gr = rr => {
+         const Wr = Rr.get(rr.key);
+         return void 0 === Wr ? rr.value : Wr
+       }, nr = XW(dr, gr), [Sr] = (0, mr.useState)((() => nW(nr).map((rr => rr.key)))), Br = or === 1 / 0 ? null : new Set(Sr.slice(0, or)), Nr = rr => null === Br || Br.has(rr.key), {
+         hold: zr
+       } = Rr, Dr = (0, mr.useCallback)(((rr, or) => {
+         (0, xr.reportAnalyticsClick)({
+ ... (53 more added lines; see GitHub link above)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1037-L1039` → after: `L1264-L1265`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1264-L1265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1264-L1265) · [Before (L1037-L1039)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1037-L1039)

```diff
-                 width: Ut,
-                 height: Gt,
-                 path: et
+                 rule: Wr,
+                 children: or
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1041-L1159` → after: `L1267-L1274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1267-L1274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1267-L1274) · [Before (L1041-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1041-L1159)

```diff
-               const kt = Rt / Math.max(Ut, Gt);
-               Pt(tt, new Path2D(et), ht + (Rt - Ut * kt) / 2, Lt + (Rt - Gt * kt) / 2, kt, At, "black", bt)
-             }(Gt, ft, pt, ht, Lt, Rt, yt.TEXT_SHADOW_WIDTH)
-           }
-           const it = tt => {
-             if (Ot === Ut())
-               if (Gt.imageSmoothingEnabled = rt, rt && tt.width > tt.height) {
-                 const Rt = Lt * tt.height / tt.width;
-                 Gt.drawImage(tt, pt, ht + (Lt - Rt) / 2, Lt, Rt)
-               } else Gt.drawImage(tt, pt, ht, Lt, Lt)
-           };
-           if (Zt[tt.icon]) return void it(Zt[tt.icon]);
-           if (vt[tt.icon]) {
-             const pt = vt[tt.icon];
-             if (pt.complete) return void it(pt)
-           }
- ... (103 more removed lines; see GitHub link above)
+               return 0 === or.length ? Lr(Wr) : (0, kr.jsxs)("div", {
+                 className: "SettingBoxGroup",
+                 children: [Lr(Wr), or.filter(Nr).map(Lr)]
+               }, Wr.key)
+             }))]
+           }, Wr)
+         }))
+       })
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1161` → after: `L1276-L1320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1276-L1320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1276-L1320) · [Before (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1161)

```diff
-     const mp = ["Gun"];
+     const EW = {
+         players: {
+           icon: "user-group",
+           title: "lobbyManage:players"
+         },
+         joining: {
+           icon: "door-open",
+           title: "lobbyManage:joining"
+         },
+         rules: {
+           icon: "list",
+           title: "lobbyManage:rules"
+         },
+         leaderboard: {
+           icon: "trophy",
+           title: "lobbyManage:leaderboard"
+ ... (29 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1164-L1169` → after: `L1323-L1336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1323) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1323-L1336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1323-L1336) · [Before (L1164-L1169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1164-L1169)

```diff
-       if (Vt(tt) || ct(tt)) {
-         var pt, ht;
-         const Lt = null !== (pt = null === (ht = tt.style) || void 0 === ht ? void 0 : ht.fontSize) && void 0 !== pt ? pt : `${yt.DEFAULT_FONT_SIZE}px`;
-         return Number(Lt.replace("px", "")) || yt.DEFAULT_FONT_SIZE
-       }
-       return yt.DEFAULT_FONT_SIZE
+       let {
+         page: Wr
+       } = rr;
+       const {
+         t: or
+       } = (0, Er.v)(), mr = EW[Wr];
+       return (0, kr.jsxs)(kr.Fragment, {
+         children: [(0, kr.jsx)(Br.e, {
+           name: mr.icon
+         }), " ", (0, kr.jsx)("span", {
+           className: "LobbyManagePageTitle",
+           children: or(mr.title)
+         })]
+       })
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1172-L1190` → after: `L1339-L1340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1339-L1340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1339-L1340) · [Before (L1172-L1190)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1172-L1190)

```diff
-     function Op(tt, pt, ht) {
-       let Lt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1,
-         Rt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 1,
-         At = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       const bt = tt.Wm.bJ(),
-         Ut = (0, It.c)(tt, `${ht}Tex`, Lt, Rt, {
-           mipped: Ot.g.nearestLinearMipLinear,
-           unmipped: Ot.g.nearestLinearMipNearest
-         }),
-         Gt = (0, rt.m)(tt.Wm, ht, (0, ft.j)({
-           width: 1,
-           height: 1
-         }));
-       Gt.metadata = new tt.Wm.eK, Gt.metadata[Kt.H] = !0, Gt.billboardMode = it.b.BILLBOARDMODE_ALL, Gt.renderingGroupId = qt.b;
-       const et = tt.fC.add([0, 0, 0], 1, 1, Gt, [0, 0, 0]);
-       let kt;
- ... (3 more removed lines; see GitHub link above)
+     function zW(rr) {
+       var Wr;
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1192-L1200` → after: `L1342-L1363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1342-L1363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1342-L1363) · [Before (L1192-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1192-L1200)

```diff
-         mirror: mt
-       } = (0, Qt.e)({
-         name: `${ht}Mat`,
-         bK: bt,
-         sets: {
-           specularColor: [0, 0, 0],
-           ambientColor: [1.3, 1.3, 1.3],
-           emissiveColor: [1, 1, 1],
-           ...(0, It.g)(Ut)
+         t: or
+       } = (0, Er.v)(), {
+         pages: Vr,
+         landing: Zr
+       } = rr, Rr = (0, mr.useRef)(null), gr = (0, mr.useRef)(null), Xr = (0, mr.useRef)(null), nr = (0, mr.useRef)(new Map), [Br, Nr] = (0, mr.useState)(null), pr = (0, mr.useRef)(Br), Kr = (0, mr.useRef)(0), [Lr, lr] = (0, mr.useState)(Vr[0]), Qr = null !== Br && void 0 !== Br ? … [truncated]
+         const Wr = nW(XW(rr.manage.state.rules, (rr => rr.value)));
+         return Math.max(1, Math.ceil(Wr.length / BW))
+       })), Ar = ar.flatMap((rr => "rules" === rr ? Array(Cr).fill(rr) : [rr])), fr = function(rr, Wr) {
+         const [or, xr] = (0, mr.useState)(rr), Vr = or >= Wr;
+         return Vr && or !== 1 / 0 && xr(1 / 0), (0, mr.useLayoutEffect)((() => {
+           if (Vr) return;
+           let rr = !0;
+           return (0, Dr.f)().then((() => {
+             rr && xr((rr => rr + 1))
+           })), () => {
+             rr = !1
+ ... (6 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1202-L1208` → after: `L1365-L1367`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1365-L1367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1365-L1367) · [Before (L1202-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1202-L1208)

```diff
-         features: pt => {
-           (0, It.b)(pt, "planes"), kt = (0, Yt.c)(pt, tt.Wm, At ? {
-             x: 1,
-             y: 1,
-             z: 1,
-             w: 1
-           } : void 0)
+         tr = () => {
+           var rr, Wr;
+           Rr.current.style.scrollPaddingTop = `${null!==(rr=null===(Wr=Xr.current)||void 0===Wr?void 0:Wr.offsetHeight)&&void 0!==rr?rr:0}px`
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1210-L1251` → after: `L1369-L1491`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1369) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1369-L1491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1369-L1491) · [Before (L1210-L1251)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1210-L1251)

```diff
-         unrendered: !0,
-         freeze: !0
-       });
-       return Gt.material = mt, At ? tt.fC.NRt(et).qmt = !1 : (0, ot.f)(Gt), Gt.iJ.add((() => {
-         mt.dispose(!1, !0)
-       })), {
-         planeEId: et,
-         plane: Gt,
-         texture: Ut,
-         lightState: kt
-       }
-     }
- 
-     function rp(tt, pt) {
-       let ht = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
-         Lt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
- ... (26 more removed lines; see GitHub link above)
+         er = rr => {
+           const Wr = Rr.current,
+             or = nr.current.get(rr);
+           if (void 0 === or) return;
+           const mr = document.activeElement,
+             xr = br.current,
+             Vr = null === xr ? null : or.querySelector(`[data-lobby-manage-row="${CSS.escape(xr.name)}"]`);
+           tr(), mr instanceof HTMLElement && null !== Vr && void 0 !== Vr && Vr.contains(mr) ? mr.scrollIntoView({
+             block: "center"
+           }) : null === or.previousElementSibling ? Wr.scrollTop = 0 : or.scrollIntoView({
+             block: "start"
+           }), Kr.current = Wr.scrollTop
+         },
+         Ir = rr => {
+           (0, xr.reportAnalyticsClick)({
+             id: "lobby_manage.page",
+ ... (107 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1256-L1266` → after: `L1496-L1498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1496-L1498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1496-L1498) · [Before (L1256-L1266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1256-L1266)

```diff
-       (0, Lt.R)(tt, !0, !tt.sampler.noMipmap)
-     }
- 
-     function Gt(tt) {
-       return {
-         diffuseTexture: tt,
-         useAlphaFromDiffuseTexture: !0,
-         transparencyMode: Rt.l.alphaTestAndBlend,
-         alphaCutOff: .05,
-         alphaMode: Rt.c.premultiplied,
-         forceDepthWrite: !0
+       return void 0 === (null === rr || void 0 === rr ? void 0 : rr.page) ? null : {
+         page: rr.page,
+         seq: rr.seq
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/317.js` (Changed code · before: `L1284` → after: `L1503-L1556`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691R1503) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-8c8a19c900cb9cec6ecfb4e7b3492a36e9c83a9d95a157590f8f792b60883691) · [After (L1503-L1556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/317.js#L1503-L1556) · [Before (L1284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/317.js#L1284)

```diff
-       return "object" === typeof tt && null !== tt && "startStep" in tt ? tt.startStep : null
+       let {
+         leaderboard: Wr
+       } = rr;
+       const or = function() {
+           const rr = (0, Rr.n)("lobbyManage"),
+             [Wr, or] = (0, mr.useReducer)((rr => rr + 1), 0),
+             [xr] = (0, mr.useState)((() => new gr.b(or)));
+           return (0, mr.useEffect)((() => {
+             const rr = xr.nextDeadline();
+             if (null === rr) return;
+             const Wr = setTimeout((() => {
+               xr.expire(Date.now()), or()
+             }), Math.max(0, rr - Date.now()));
+             return () => {
+               clearTimeout(Wr)
+             }
+ ... (38 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/318.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/318.js` (66 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73)

#### 1. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L4-L6` → after: `L4-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L4-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L12) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L4-L6)

```diff
-   44112: (tt, pt, ht) => {
-     ht.r(pt), ht.d(pt, {
-       default: () => xh
+   43270: (rr, Wr, or) => {
+     or.d(Wr, {
+       d: () => nr,
+       g: () => mr,
+       h: () => gr,
+       j: () => xr,
+       m: () => Zr,
+       p: () => dr,
+       r: () => Rr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L8-L182` → after: `L14-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L14-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L14-L21) · [Before (L8-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L8-L182)

```diff
-     const Lt = ["gingerbreadLane", "toyRow", "iceRink", "carousel", "greatTree", "cocoaCorner", "lanternWalk", "marketGate", "santasGrotto"];
-     var Rt = ht(64),
-       At = ht(3981),
-       bt = ht(1330),
-       Ut = ht.n(bt),
-       Gt = ht(22),
-       et = ht(1702),
-       kt = ht(39),
-       mt = ht(1418),
-       Tt = ht(40550),
-       Ot = ht(1760),
-       rt = ht(26);
-     var ft = ht(42756),
-       Kt = ht(42748);
-     const it = 2 * Math.PI * 17;
- 
- ... (159 more removed lines; see GitHub link above)
+     const mr = 1.001,
+       xr = .501,
+       Vr = .025,
+       Zr = .75,
+       dr = .375,
+       Rr = 1 - (1 - Zr) / (1 - dr);
+     const gr = .08,
+       Xr = 4;
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L185-L489` → after: `L24-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L24-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L24-L33) · [Before (L185-L489)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L185-L489)

```diff
-       return new Xt((tt => ({
-         opacity: .5 + .5 * tt
-       })), 5e3)
-     }
-     class dt {
-       constructor() {
-         this.state = "idle", this.lastPressAt = -1 / 0, this.predictedAt = 0, this.timedOutPressAt = null, this.cooldownUntil = 0, this.averageRoundTrip = null, this.recentRoundTrips = []
-       }
-       press(tt, pt, ht) {
-         var Lt, Rt;
-         this.forgetOldRoundTrips(tt);
-         const At = tt - this.lastPressAt;
-         if (this.lastPressAt = tt, At < this.quietMs() || this.awaitingTimedOut(tt) || "idle" !== this.state || ht || tt < this.cooldownUntil || null === pt) return 0;
-         const bt = Math.max(0, pt.awaySpeed) * ((null !== (Lt = this.averageRoundTrip) && void 0 !== Lt ? Lt : 300) / 1e3);
-         return pt.LO + bt > 5 ? 0 : (this.state = "predicted", this.predictedAt = tt, 500 + (null !== (Rt = this.averageRoundTrip) && void 0 !== Rt ? Rt : 0))
-       }
- ... (289 more removed lines; see GitHub link above)
+       const rr = xr,
+         Wr = Vr,
+         or = rr - Wr / 2,
+         mr = (2 * rr - 2 * Wr) / (2 * Xr - 1),
+         Zr = [];
+       for (const xr of [-or, or])
+         for (const Vr of [-or, or])
+           for (let or = 0; or < Xr; or++) {
+             const dr = -rr + Wr + mr * (2 * or + .5);
+             Zr.push([mr, Wr, Wr, dr, xr, Vr]), Zr.push([Wr, mr, Wr, xr, dr, Vr]), Zr.push([Wr, Wr, mr, xr, Vr, dr])
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L491-L559` → after: `L35-L38`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L35-L38)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L35-L38) · [Before (L491-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L491-L559)

```diff
-         }), [bt, qt, Kt]), (0, Rt.useEffect)((() => {
-           !Yt || rt || It.current || (It.current = !0, kt.g.setItem(Nt, ft + 1))
-         }), [Yt, rt, ft]), (0, Rt.useEffect)((() => {
-           !Kt && qt && bt && Qt && (pt.tips.show("give"), kt.g.setItem(Nt, ft + 1), it(!0))
-         }), [Kt, qt, bt, Qt, pt, ft]), (0, Tt.n)(Yt ? "secretSanta" : null, rt, (() => {
-           it(!0)
-         })), Yt ? (0, yt.jsxs)("div", {
-           className: Ut()("ControlsTutorialDiv", {
-             Covered: rt
-           }),
-           children: [(0, yt.jsx)(Tt.j, {}), (0, yt.jsx)(Tt.e, {
-             header: "Jump",
-             noaAction: "jump"
-           }), (0, yt.jsx)(Tt.e, {
-             header: At("secretSantaHud:givePresent"),
-             noaAction: "alt-fire"
- ... (53 more removed lines; see GitHub link above)
+       for (const xr of [-or, or])
+         for (const rr of [-or, or])
+           for (const mr of [-or, or]) Zr.push([Wr, Wr, Wr, xr, rr, mr]);
+       return Zr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L561-L717` → after: `L40-L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L40-L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L40-L60) · [Before (L561-L717)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L561-L717)

```diff
-     var Jt = ht(864);
- 
-     function tp(tt, pt, ht) {
-       const Lt = ht[0] - tt[0],
-         Rt = ht[2] - tt[2],
-         At = Math.hypot(pt[0], pt[2]);
-       let bt = tt[1];
-       const Ut = At > 0 ? (Lt * pt[0] + Rt * pt[2]) / At : 0;
-       Ut > 0 && (bt += pt[1] / At * Ut), bt = Math.max(ht[1], Math.min(ht[1] + 1.8, bt));
-       const Gt = [Lt, bt - tt[1], Rt],
-         et = Math.hypot(Gt[0], Gt[1], Gt[2]),
-         kt = Math.hypot(pt[0], pt[1], pt[2]);
-       if (0 === et || 0 === kt) return 0;
-       const mt = (Gt[0] * pt[0] + Gt[1] * pt[1] + Gt[2] * pt[2]) / (et * kt);
-       return 180 * Math.acos(Math.max(-1, Math.min(1, mt))) / Math.PI
-     }
- ... (141 more removed lines; see GitHub link above)
+   },
+   43308: (rr, Wr, or) => {
+     or.d(Wr, {
+       B: () => Sr,
+       C: () => Nr,
+       D: () => zr,
+       E: () => xr,
+       b: () => Xr,
+       d: () => Rr,
+       g: () => pr,
+       h: () => gr,
+       i: () => dr,
+       l: () => Zr,
+       o: () => Vr,
+       r: () => Er,
+       u: () => lr,
+ ... (5 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L720-L739` → after: `L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R63) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L63) · [Before (L720-L739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L720-L739)

```diff
-       let {
-         endsAt: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, mt.A)(), Lt = (0, Up.l)(pt);
-       return Lt <= 0 ? null : (0, yt.jsxs)("div", {
-         className: "SecretSantaNaughty SmallTextBold",
-         children: [(0, yt.jsxs)("span", {
-           className: "SecretSantaNaughtyTitle",
-           children: [(0, yt.jsx)(Ht.e, {
-             name: "ban",
-             "aria-hidden": "true"
-           }), " ", ht("secretSantaHud:naughty")]
-         }), (0, yt.jsx)("span", {
-           children: ht("secretSantaHud:naughtyWait", {
- ... (4 more removed lines; see GitHub link above)
+       return Math.floor(rr).toLocaleString("en-US")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L741-L754` → after: `L65-L71`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R65) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L65-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L65-L71) · [Before (L741-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L741-L754)

```diff
-     const kp = "user-magnifying-glass",
-       mp = "eyes",
-       Tp = "tree-christmas",
-       Op = {
-         gingerbreadLane: "gingerbread-man",
-         toyRow: "teddy-bear",
-         iceRink: "ice-skate",
-         carousel: "horse-saddle",
-         greatTree: "tree-christmas",
-         cocoaCorner: "mug-hot",
-         lanternWalk: "lamp-street",
-         marketGate: "archway",
-         santasGrotto: "hat-santa"
-       };
+     const Vr = 2e3,
+       Zr = .005,
+       dr = .001,
+       Rr = 2,
+       gr = "Fluid Tank",
+       Xr = "Coolant Mixer",
+       nr = 144;
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L757-L784` → after: `L74-L85`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L74-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L74-L85) · [Before (L757-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L757-L784)

```diff
-       return tt && Op[tt] || "snowflake"
-     }
-     const fp = "SecretSantaDistrictBanner",
-       Kp = {
-         animationDuration: "2200ms"
-       },
-       ip = (0, Rt.memo)((function(tt) {
-         let {
-           controller: pt
-         } = tt;
-         const {
-           t: ht
-         } = (0, mt.A)(), Lt = (0, Ot.i)(Qt, pt.district.getBanner());
-         return Lt ? (0, yt.jsxs)("div", {
-           className: Ut()(fp, `District-${Lt.key}`),
-           style: Kp,
- ... (12 more removed lines; see GitHub link above)
+       const Wr = rr.split("|")[0];
+       return (0, mr.h)(Wr) ? Wr === mr.b ? "cryo" : "water" : null
+     }
+     const Er = [
+         [1, 0, 0],
+         [-1, 0, 0],
+         [0, 1, 0],
+         [0, -1, 0],
+         [0, 0, 1],
+         [0, 0, -1]
+       ],
+       Br = 63;
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L787-L799` → after: `L88-L105`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R88) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L88-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L88-L105) · [Before (L787-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L787-L799)

```diff
-       let {
-         scarf: pt,
-         className: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, mt.A)();
-       return (0, yt.jsxs)("span", {
-         className: Ut()("SecretSantaScarf", `Scarf-${pt}`, ht),
-         children: [(0, yt.jsx)("span", {
-           className: "SecretSantaScarfSwatch"
-         }), Lt(`secretSantaHud:scarfName_${pt}`)]
-       })
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+       const or = Wr ? function(rr, Wr, or) {
+         const mr = Er.findIndex((mr => {
+           let [xr, Vr, Zr] = mr;
+           return xr === rr && Vr === Wr && Zr === or
+         }));
+         return mr < 0 ? 0 : 1 << mr
+       }(Wr[0], Wr[1], Wr[2]) : 0;
+       return "maker" === rr ? {
+         kind: rr,
+         faces: or
+       } : "user" === rr ? {
+         kind: rr,
+         faces: Br & ~or
+       } : {
+         kind: rr,
+ ... (2 more added lines; see GitHub link above)
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L809-L824` → after: `L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L109) · [Before (L809-L824)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L809-L824)

```diff
-       let {
-         hat: pt,
-         className: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, mt.A)();
-       return (0, yt.jsxs)("span", {
-         className: Ut()("SecretSantaHat", `Hat-${pt}`, ht),
-         children: [(0, yt.jsx)("img", {
-           className: "SecretSantaHatIcon",
-           src: Bp[pt],
-           alt: "",
-           draggable: !1
-         }), Lt(`secretSantaHud:hatName_${pt}`)]
-       })
+       return "pipe" === rr || "tank" === rr || "maker" === rr
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L827-L861` → after: `L112-L132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R112) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L112-L132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L112-L132) · [Before (L827-L861)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L827-L861)

```diff
-     function Mp(tt) {
-       let {
-         scarf: pt,
-         hat: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, mt.A)();
-       return (0, yt.jsx)(yt.Fragment, {
-         children: Cp(Lt("secretSantaHud:lookName", {
-           scarf: Ip,
-           hat: Qp
-         }), (0, yt.jsx)(Yp, {
-           scarf: pt
-         }), (0, yt.jsx)(Dp, {
-           hat: ht
- ... (19 more removed lines; see GitHub link above)
+     function zr(rr, Wr, or) {
+       return 0 !== (rr.faces & 1 << or) && 0 !== (Wr.faces & 1 << (1 ^ or)) && (Ur(rr.kind) || Ur(Wr.kind))
+     }
+     const Dr = (rr, Wr, or, mr) => ({
+         input: rr,
+         inputAmount: mr,
+         output: Wr,
+         outputAmount: or
+       }),
+       pr = {
+         Condenser: {
+           kind: "Condenser",
+           opMs: 2e3,
+           inputSlot: null,
+           fuelSlot: null,
+           outputSlots: [],
+ ... (5 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L863-L865` → after: `L134-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L134-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L134-L142) · [Before (L863-L865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L863-L865)

```diff
-         catchUp: {
-           icon: kp,
-           text: "secretSantaHud:catchUpNote"
+         Centrifuge: {
+           kind: "Centrifuge",
+           opMs: 12e3,
+           inputSlot: 0,
+           fuelSlot: null,
+           outputSlots: [1, 2, 3],
+           recipes: [Dr("Uranium Grit", "Uranium Pellet", 1, 12), Dr("Spent Pellet", "Plutonium Pellet", 1, 4)],
+           powerPerOp: 600,
+           waterPerOp: 24
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L867-L978` → after: `L144-L166`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L144-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L144-L166) · [Before (L867-L978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L867-L978)

```diff
-         lit: {
-           icon: Tp,
-           text: "secretSantaHud:targetLit"
-         }
-       },
-       lp = (0, Rt.memo)((function(tt) {
-         var pt, ht, Lt;
-         let {
-           controller: At,
-           market: bt,
-           hint: Gt,
-           nextHintAt: et,
-           pulse: kt,
-           rush: Tt
-         } = tt;
-         const {
- ... (96 more removed lines; see GitHub link above)
+         Synthesizer: {
+           kind: "Synthesizer",
+           opMs: 6e3,
+           inputSlot: 0,
+           fuelSlot: null,
+           outputSlots: [1, 2, 3],
+           recipes: [],
+           powerPerOp: 120,
+           waterPerOp: 12,
+           synth: !0
+         },
+         "Coolant Mixer": {
+           kind: "Coolant Mixer",
+           opMs: 12e3,
+           inputSlot: 0,
+           fuelSlot: null,
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L980-L1140` → after: `L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R168) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L168) · [Before (L980-L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L980-L1140)

```diff
-       }), [Ut]);
-       return (0, yt.jsxs)(yt.Fragment, {
-         children: [(0, yt.jsx)("div", {
-           ref: Gt,
-           className: "SecretSantaClueCountdown",
-           "aria-hidden": "true",
-           children: et && et.width > 8 && et.height > 8 && (0, yt.jsx)("svg", {
-             viewBox: `0 0 ${et.width} ${et.height}`,
-             children: (0, yt.jsx)("path", {
-               ref: pt.bindCountdown,
-               d: `M${et.width/2} 2H${et.width-2}V${et.height-2}H2V2Z`,
-               pathLength: 1,
-               strokeWidth: 4,
-               style: {
-                 strokeDasharray: 1,
-                 strokeDashoffset: 1
- ... (145 more removed lines; see GitHub link above)
+       };
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1142-L1151` → after: `L170-L171`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L170-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L170-L171) · [Before (L1142-L1151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1142-L1151)

```diff
-     function Zp(tt) {
-       let {
-         on: pt
-       } = tt;
-       return (0, yt.jsx)("span", {
-         className: Ut()("SecretSantaTreeLightString", {
-           On: pt
-         }),
-         "aria-hidden": "true"
-       })
+     function Kr(rr, Wr) {
+       return 1e3 * (null !== Wr && void 0 !== Wr ? Wr : 0) / rr.opMs
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1291-L1295` → after: `L175-L177`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L175-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L175-L177) · [Before (L1291-L1295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1291-L1295)

```diff
-       const [pt, ht] = ot(tt);
-       return {
-         left: `${pt}%`,
-         top: `${ht}%`
-       }
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
+       const or = Kr(pr["Coolant Mixer"], nr) * Wr;
+       return rr <= 0 ? 0 : Math.ceil(rr / or - 1e-9)
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1299` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L208-L209) · [Before (L1299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1299)

```diff
-       return Math.min(91, Math.max(9, tt))
+       let [Wr, or] = rr;
+       return [-or, Wr]
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1302-L1312` → after: `L212-L213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R212) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L212-L213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L212-L213) · [Before (L1302-L1312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1302-L1312)

```diff
-     function xp(tt) {
-       let {
-         bells: pt
-       } = tt;
-       return (0, yt.jsx)("div", {
-         className: Ut()("SecretSantaFrost", `Bells-${pt}`),
-         "aria-hidden": "true",
-         children: (0, yt.jsx)("div", {
-           className: "SecretSantaFrostPulse"
-         })
-       })
+     function nr(rr, Wr) {
+       return rr[0] === Wr[0] && rr[1] === Wr[1]
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1315-L1333` → after: `L216-L242`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L216-L242)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L216-L242) · [Before (L1315-L1333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1315-L1333)

```diff
-     function Hp(tt) {
-       let {
-         bells: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, mt.A)();
-       return (0, yt.jsxs)("span", {
-         className: Ut()("SecretSantaHuntedBanner", "SecretSantaClose", `Bells-${pt}`),
-         children: [(0, yt.jsx)("span", {
-           className: "SecretSantaBell",
-           children: (0, yt.jsx)(Ht.e, {
-             name: "bell"
-           })
-         }), " ", ht(2 === pt ? "secretSantaHud:santaClose" : "secretSantaHud:santaNear")]
-       })
- ... (3 more removed lines; see GitHub link above)
+     function Sr(rr, Wr) {
+       return rr[0] * Wr[0] + rr[1] * Wr[1] === 0
+     }
+     const Er = [
+       [1, 0, 0],
+       [-1, 0, 0],
+       [0, 0, 1],
+       [0, 0, -1]
+     ];
+     var Br = or(11927);
+ 
+     function Nr(rr, Wr, or, mr, xr) {
+       return Wr < Br.s || Wr >= Br.s + Br.v || Math.floor(rr / Br.B) === Math.floor(mr / Br.B) && Math.floor(or / Br.B) === Math.floor(xr / Br.B)
+     }
+     const Ur = "Splitter",
+       zr = "Sorting Gate",
+ ... (11 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1337-L1379` → after: `L246`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L246) · [Before (L1337-L1379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1337-L1379)

```diff
-       let {
-         controller: Lt
-       } = tt;
-       const Rt = (0, Ot.i)(Wt, Lt.getView());
-       return (0, yt.jsxs)(yt.Fragment, {
-         children: [Rt.shown && (0, yt.jsx)(xp, {
-           bells: Rt.bells
-         }), (0, yt.jsx)("div", {
-           ref: Lt.bindFlash,
-           className: "SecretSantaFlash",
-           "aria-hidden": "true"
-         }), (0, yt.jsx)(Gp, {
-           controller: Lt,
-           naughtyEndsAt: Rt.naughtyEndsAt
-         }), Rt.shown && (0, yt.jsxs)(yt.Fragment, {
-           children: [(0, yt.jsx)(ph, {
- ... (27 more removed lines; see GitHub link above)
+       return null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.meta.rootName) && void 0 !== Wr ? Wr : ""
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1383-L1426` → after: `L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R250) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L250) · [Before (L1383-L1426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1383-L1426)

```diff
-       let {
-         controller: pt,
-         market: ht,
-         hint: Lt,
-         pulse: At,
-         treeLightsOn: bt,
-         rush: Gt,
-         santaDistricts: et
-       } = tt;
-       const {
-         t: kt
-       } = (0, mt.A)(), [Tt, Ot] = (0, Rt.useState)(null);
-       (0, ct.q)(Tt, Ep);
-       const rt = Gt ? et : Vp;
-       return (0, yt.jsx)("div", {
-         ref: Ot,
- ... (28 more removed lines; see GitHub link above)
+       return lr(rr) === Br.i && (0, Br.S)(mr.g[rr].name)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1430-L1443` → after: `L262-L266`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R262) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L262-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L262-L266) · [Before (L1430-L1443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1430-L1443)

```diff
-       const pt = () => {
-         const pt = tt.getBoundingClientRect();
-         let ht = 0;
-         for (const tt of th()) tt.left < pt.right && tt.right > pt.left && (ht = Math.max(ht, tt.bottom));
-         const Lt = (0, ct.i)(pt.left, pt.right, ht);
-         Sp(tt, "--ss-map-top", ht + 6), Sp(tt, "--ss-map-bottom", null === Lt ? null : (0, ct.g)(tt) - Lt + 6)
-       };
-       pt();
-       const ht = Jp(pt);
-       return {
-         layout: pt,
-         clear: () => {
-           ht(), tt.style.removeProperty("--ss-map-top"), tt.style.removeProperty("--ss-map-bottom")
-         }
+       var Wr, or;
+       const xr = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta;
+       return (null === xr || void 0 === xr ? void 0 : xr.rootName) !== ar.i ? null : {
+         rot: null !== (or = xr.rot) && void 0 !== or ? or : 1,
+         half: (0, ar.d)(xr.rootName, xr.metaStr)
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1447-L1464` → after: `L270-L271`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R270) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L270-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L270-L271) · [Before (L1447-L1464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1447-L1464)

```diff
-     function Sp(tt, pt, ht) {
-       const Lt = null === ht ? "" : `${Math.ceil(ht)}px`;
-       tt.style.getPropertyValue(pt) !== Lt && tt.style.setProperty(pt, Lt)
-     }
- 
-     function Jp(tt) {
-       const pt = document.querySelector(`.${Ap.i}`),
-         ht = new ResizeObserver(tt);
-       for (const At of [document.querySelector(`.${Ap.f}`), pt]) At && ht.observe(At);
-       const Lt = new MutationObserver(tt),
-         Rt = null === pt || void 0 === pt ? void 0 : pt.querySelector(".TopRightElementsRight");
-       return Rt && Lt.observe(Rt, {
-         childList: !0,
-         subtree: !0,
-         characterData: !0
-       }), () => {
- ... (2 more removed lines; see GitHub link above)
+     function fr(rr, Wr, or, mr) {
+       return Ar(rr(Wr, or, mr))
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1467-L1470` → after: `L274-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L274-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L274-L275) · [Before (L1467-L1470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1467-L1470)

```diff
-     function th() {
-       const tt = `.${Ap.i}`,
-         pt = document.querySelectorAll(`.${Ap.f}, ${tt} .TopRightIcon:not(.TopRightTray *), ${tt} .CondensedSocialBarInner`);
-       return Array.from(pt, (tt => tt.getBoundingClientRect())).filter((tt => tt.width > 0 && tt.height > 0))
+     function wr(rr, Wr) {
+       return null !== Wr ? (0, ar.b)(ar.i, rr, Wr) : 1 === rr ? ar.i : `${ar.i}|meta|rot${rr}`
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1587` → after: `L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L278) · [Before (L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1587)

```diff
-     function hh(tt) {
+     function Or(rr, Wr, or, mr, xr) {
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1589-L1590` → after: `L280-L281`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L280-L281) · [Before (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1589-L1590)

```diff
-         endsAt: pt,
-         rush: ht
+         rot: Vr,
+         half: Zr
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1592-L1608` → after: `L283-L284`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R283) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L283-L284)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L283-L284) · [Before (L1592-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1592-L1608)

```diff
-       const Lt = (0, Up.l)(pt);
-       return 0 === pt ? (0, yt.jsx)("span", {
-         className: "SecretSantaClock"
-       }) : (0, yt.jsxs)("span", {
-         className: Ut()("SecretSantaClock", {
-           Rush: ht,
-           Urgent: Lt <= 30
-         }),
-         children: [(0, yt.jsx)(Ht.e, {
-           name: "stopwatch",
-           className: "SecretSantaClockIcon",
-           "aria-hidden": "true"
-         }), (0, yt.jsx)("span", {
-           className: "SecretSantaClockBeat",
-           children: (0, Up.e)(Lt)
-         }, ht ? Lt : void 0)]
- ... (1 more removed lines; see GitHub link above)
+       const [dr, Rr] = (0, ar.h)(Vr, Zr), gr = fr(rr, Wr + dr, or, mr + Rr);
+       return null !== gr && gr.rot === Vr && gr.half === ar.j[Zr]
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1610-L1838` → after: `L286-L290`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L286-L290)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L286-L290) · [Before (L1610-L1838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1610-L1838)

```diff
-     const Lh = (0, Rt.memo)((function(tt) {
-       let {
-         status: pt,
-         bells: ht,
-         treeLitAt: Lt
-       } = tt;
-       const {
-         t: Rt
-       } = (0, mt.A)(), At = Math.min(2, Math.max(0, pt.santaStatusHunters)), bt = pt.santaStatusScarf, Ut = (0, yt.jsx)(Mp, {
-         scarf: bt,
-         hat: pt.santaStatusHat
-       });
-       let Gt = (0, yt.jsx)("span", {
-         children: Cp(Rt("secretSantaHud:youWearLook", {
-           look: Ip
-         }), Ut)
- ... (213 more removed lines; see GitHub link above)
+     var kr = or(11965);
+     var hr = or(43300);
+     const cr = [new class {
+       constructor() {
+         this.reshapeOffsets = Er
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1840-L1853` → after: `L292-L294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R292) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L292-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L292-L294) · [Before (L1840-L1853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1840-L1853)

```diff
-     }
-     class lh {
-       constructor(tt, pt) {
-         this.api = tt, this.localPlayerId = pt, this.layers = [{
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }, {
-           sound: null,
-           volume: 0,
-           target: 0,
-           rate: 1
-         }], this.timers = new Set, this.camera = [0, 0, 0], this.look = [0, 0, 1], this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.bells = 0, this.rush = !1, this.lastFrameAt = 0, this.particleShare = (0, Kh.isMobile)() ? .6 : 1, tt.preloadSounds([ih, Bh, qh])
+       handles(rr) {
+         var Wr;
+         return "Stairs" === (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.model)
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1855-L1856` → after: `L296-L297`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L296-L297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L296-L297) · [Before (L1855-L1856)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1855-L1856)

```diff
-       reset() {
-         this.hint = null, this.spotted = !1, this.hatSpotted = !1, this.rush = !1, this.setBells(0)
+       affects(rr) {
+         return this.handles(rr)
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1858-L1860` → after: `L299-L303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R299) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L299-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L299-L303) · [Before (L1858-L1860)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1858-L1860)

```diff
-       receiveHint(tt) {
-         const pt = this.hint;
-         this.hint = tt, "none" !== tt.santaHintState && (pt && pt.santaHintContract === tt.santaHintContract ? null === pt.santaHintScarf && null !== tt.santaHintScarf ? this.play(Ih) : null === pt.santaHintHat && null !== tt.santaHintHat && this.play(Qh) : this.play(oh))
+       shape(rr, Wr, or, xr, Vr) {
+         const Zr = this.stairsOf(Vr),
+           dr = this.cornerAt(rr, Wr, or, xr, Zr),
+           gr = Zr.half === Rr.b.top ? "top" : "bot";
+         return (0, mr.i)(`${mr.g[Vr].meta.rootName}|meta|rot${Zr.rot}|${gr}${null===dr?"":`|${dr}`}`)
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1862-L1870` → after: `L305-L312`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L305-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L305-L312) · [Before (L1862-L1870)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1862-L1870)

```diff
-       receiveStatus(tt) {
-         (tt.santaStatusKnown && !this.spotted || tt.santaStatusHatKnown && !this.hatSpotted) && this.play(Yh), this.spotted = tt.santaStatusKnown, this.hatSpotted = tt.santaStatusHatKnown;
-         const pt = !0 === tt.santaStatusRush;
-         if (pt !== this.rush) {
-           if (this.rush = pt, pt) {
-             const [tt, pt] = Mh;
-             this.api.playSound(this.localPlayerId, Bh, tt, pt), this.play(Ch)
-           }
-           this.setBells(this.bells)
+       stairsOf(rr) {
+         const {
+           rot: Wr,
+           halfblockPlacement: or
+         } = mr.g[rr].meta;
+         return {
+           rot: Wr,
+           half: or
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1873-L1885` → after: `L315-L317`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L315-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L315-L317) · [Before (L1873-L1885)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1873-L1885)

```diff
-       wrapStarted() {
-         this.api.playSound(this.localPlayerId, qh, .5, 1.2)
-       }
-       setBells(tt) {
-         this.bells = tt;
-         const pt = Dh[tt],
-           [ht, Lt] = this.rush ? [1.25, 1.2] : [1, 1];
-         this.layers.forEach(((tt, Rt) => {
-           var At;
-           const [bt, Ut] = null !== (At = pt[Rt]) && void 0 !== At ? At : [0, 1], Gt = Math.min(1, bt * ht), et = Ut * Lt;
-           var kt;
-           (0 === Gt && tt.target > 0 && tt.sound && this.stopLater(tt), tt.target = Gt, Gt > 0 && et !== tt.rate) && (tt.rate = et, null === (kt = tt.sound) || void 0 === kt || kt.rate(et))
-         }))
+       stairsAt(rr, Wr, or, mr) {
+         const xr = rr(Wr, or, mr);
+         return this.handles(xr) ? this.stairsOf(xr) : null
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1887` → after: `L319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R319) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L319) · [Before (L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1887)

```diff
-       receiveFx(tt) {
+       cornerAt(rr, Wr, or, mr, xr) {
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1889-L1890` → after: `L321-L322`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R321) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L321-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L321-L322) · [Before (L1889-L1890)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1889-L1890)

```diff
-           santaFxKind: pt,
-           santaFxAt: ht
+           rot: Vr,
+           half: Zr
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1892-L1900` → after: `L324-L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R324) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L324-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L324-L333) · [Before (L1892-L1900)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1892-L1900)

```diff
-         if (this.api.particlesEnabled())
-           if ("caughtSanta" === pt) ht && this.burst(rh(ht));
-           else if ("toTunnel" === pt) this.later(300, (() => {
-           const [tt, pt, ht] = this.ahead();
-           this.burst([fh([tt, pt - 1, ht], 36)])
-         }));
-         else {
-           const [tt, pt, ht] = this.ahead();
-           this.burst(rh([tt, pt - .6, ht], .8))
+         const dr = gr[Vr],
+           Rr = xr => {
+             let [dr, Rr] = xr;
+             const gr = this.stairsAt(rr, Wr + dr, or, mr + Rr);
+             return null !== gr && gr.rot === Vr && gr.half === Zr
+           },
+           Er = this.stairsAt(rr, Wr + dr[0], or, mr + dr[1]);
+         if (null !== Er && Er.half === Zr) {
+           const rr = gr[Er.rot];
+           if (Sr(dr, rr) && !Rr([-rr[0], -rr[1]])) return nr(rr, Xr(dr)) ? "outerLeft" : "outerRight"
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1902-L1918` → after: `L335-L338`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R335) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L335-L338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L335-L338) · [Before (L1902-L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1902-L1918)

```diff
-       }
-       frame(tt) {
-         const {
-           cameraPosition: pt,
-           cameraDirection: ht
-         } = tt;
-         this.camera[0] = pt[0], this.camera[1] = pt[1], this.camera[2] = pt[2], this.look[0] = ht[0], this.look[1] = ht[1], this.look[2] = ht[2];
-         const Lt = performance.now(),
-           Rt = Math.min(.1, (Lt - (this.lastFrameAt || Lt)) / 1e3);
-         this.lastFrameAt = Lt;
-         for (const bt of this.layers) {
-           if (0 === bt.volume && 0 === bt.target && !bt.sound) continue;
-           bt.target > 0 && !bt.sound && (bt.sound = this.api.playSound(this.localPlayerId, Bh, 0, bt.rate, void 0, !0));
-           const tt = (bt.target > bt.volume ? 3 : 1.2) * Rt;
-           var At;
-           if (bt.volume = bt.target > bt.volume ? Math.min(bt.target, bt.volume + tt) : Math.max(bt.target, bt.volume - tt), bt.volume <= 0 && 0 === bt.target) this.silence(bt);
- ... (1 more removed lines; see GitHub link above)
+         const Br = this.stairsAt(rr, Wr - dr[0], or, mr - dr[1]);
+         if (null !== Br && Br.half === Zr) {
+           const rr = gr[Br.rot];
+           if (Sr(dr, rr) && !Rr(rr)) return nr(rr, Xr(dr)) ? "innerLeft" : "innerRight"
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1921-L1924` → after: `L342-L344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L342-L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L342-L344) · [Before (L1921-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1921-L1924)

```diff
-       dispose() {
-         for (const tt of this.timers) window.clearTimeout(tt);
-         this.timers.clear();
-         for (const tt of this.layers) tt.target = 0, this.silence(tt)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = Vr, this.rootIds = new Set(xr.d.map((rr => (0, mr.i)(rr))))
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1926` → after: `L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L346) · [Before (L1926)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1926)

```diff
-       silence(tt) {
+       handles(rr) {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1928-L1945` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L348-L349) · [Before (L1928-L1945)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1928-L1945)

```diff
-         null === (pt = tt.sound) || void 0 === pt || pt.stop(), tt.sound = null, tt.volume = 0
-       }
-       stopLater(tt) {
-         const pt = tt.sound,
-           ht = window.setTimeout((() => {
-             this.timers.delete(ht), tt.sound === pt && 0 === tt.target && this.silence(tt)
-           }), tt.volume / 1.2 * 1e3 + 150);
-         this.timers.add(ht)
-       }
-       ahead() {
-         const [tt, pt, ht] = this.camera, [Lt, Rt, At] = this.look;
-         return [tt + 1.8 * Lt, pt + 1.8 * Rt - .35, ht + 1.8 * At]
-       }
-       later(tt, pt) {
-         const ht = window.setTimeout((() => {
-           this.timers.delete(ht), pt()
- ... (2 more removed lines; see GitHub link above)
+         const or = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta;
+         return void 0 !== or && this.rootIds.has(or.rootId)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1947-L1953` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L351-L352) · [Before (L1947-L1953)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1947-L1953)

```diff
-       play(tt) {
-         for (const [pt, ht, Lt] of tt) 0 === pt ? this.api.playSound(this.localPlayerId, ih, ht, Lt) : this.later(pt, (() => {
-           this.api.playSound(this.localPlayerId, ih, ht, Lt)
-         }))
-       }
-       burst(tt) {
-         for (const pt of tt) this.api.playParticleEffect(jh(pt, this.particleShare))
+       affects(rr) {
+         return this.handles(rr)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1955-L1958` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L354-L355) · [Before (L1955-L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1955-L1958)

```diff
-     }
-     class Xh {
-       constructor(tt) {
-         this.api = tt, this.wait = null
+       placedBy(rr) {
+         return mr.g[rr].meta.rootName === xr.k ? null : xr.k
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L1960-L2011` → after: `L357-L369`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L357-L369)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L357-L369) · [Before (L1960-L2011)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L1960-L2011)

```diff
-       dm(tt) {
-         const pt = performance.now();
-         this.wait = {
-           min: tt.santaFlyoverMin,
-           max: tt.santaFlyoverMax,
-           start: tt.santaFlyoverStart,
-           until: pt + tt.santaFlyoverWaitMs,
-           loadedAt: null,
-           settledFrames: 0,
-           lastFrameAt: pt
-         }
-       }
-       frame(tt) {
-         const pt = this.wait;
-         if (!pt) return;
-         const ht = performance.now(),
- ... (36 more removed lines; see GitHub link above)
+       shape(rr, Wr, or, Vr, Zr) {
+         const {
+           rootId: dr,
+           rootName: Rr,
+           rot: gr
+         } = mr.g[Zr].meta;
+         let Xr = 0;
+         return xr.p[gr].forEach(((xr, Zr) => {
+           var Rr;
+           let [nr, Sr, Er] = xr;
+           const Br = null === (Rr = mr.g[rr(Wr + nr, or + Sr, Vr + Er)]) || void 0 === Rr ? void 0 : Rr.meta;
+           (null === Br || void 0 === Br ? void 0 : Br.rootId) === dr && Br.rot === gr && (Xr |= 1 << Zr)
+         })), (0, mr.i)((0, xr.c)(Rr, gr, Xr))
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2013-L2014` → after: `L371-L373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R371) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L371-L373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L371-L373) · [Before (L2013-L2014)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2013-L2014)

```diff
-       resend() {
-         this.sent = null, this.Km()
+     }, ...Zr.b.map((rr => new dr.e(rr))), new class {
+       constructor() {
+         this.reshapeOffsets = Lr
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2016-L2017` → after: `L375-L377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L375-L377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L375-L377) · [Before (L2016-L2017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2016-L2017)

```diff
-       dispose() {
-         window.removeEventListener("resize", this.resized), clearInterval(this.recheck), null !== this.timer && clearTimeout(this.timer)
+       handles(rr) {
+         const Wr = lr(rr);
+         return Dr.has(Wr) || Wr === Br.i
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2019-L2038` → after: `L379-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L379-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L379-L381) · [Before (L2019-L2038)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2019-L2038)

```diff
-       Km() {
-         var tt, pt, ht;
-         const Lt = (0, dh.O)().gameRender(),
-           Rt = null !== (tt = null === Lt || void 0 === Lt ? void 0 : Lt.backing) && void 0 !== tt ? tt : null === Lt || void 0 === Lt ? void 0 : Lt.canvas,
-           At = null !== (pt = null === Rt || void 0 === Rt ? void 0 : Rt.width) && void 0 !== pt ? pt : 0,
-           bt = null !== (ht = null === Rt || void 0 === Rt ? void 0 : Rt.height) && void 0 !== ht ? ht : 0;
-         if (At <= 0 || bt <= 0 || window.innerWidth <= 0 || window.innerHeight <= 0) return;
-         const Ut = window.innerWidth / window.innerHeight,
-           Gt = (0, sh.h)(At, bt),
-           et = this.sent;
-         if (et && Math.abs(Ut / et.aspect - 1) < .02 && Math.abs(Gt / et.tagScale - 1) < .02) return;
-         this.sent = {
-           aspect: Ut,
-           tagScale: Gt
-         };
-         const kt = {
- ... (4 more removed lines; see GitHub link above)
+       affects(rr) {
+         const Wr = lr(rr);
+         return pr.has(Wr) || Kr.has(Wr) || Wr === Ur || Wr === Br.i || void 0 !== Br.d[Wr]
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2040-L2058` → after: `L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R383) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L383) · [Before (L2040-L2058)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2040-L2058)

```diff
-     }
-     var uh = ht(43968),
-       Ph = ht(43974),
-       gh = ht(40628);
-     const Fh = [{
-         icon: "user-secret",
-         title: "secretSantaHud:introHideTitle",
-         line: "secretSantaHud:introHide"
-       }, {
-         icon: "gift",
-         title: "secretSantaHud:introFindTitle",
-         line: "secretSantaHud:introFind"
-       }, {
-         icon: "eyes",
-         title: "secretSantaHud:introWatchTitle",
-         line: "secretSantaHud:introWatch",
- ... (3 more removed lines; see GitHub link above)
+       shape(rr, Wr, or, xr, Vr, Zr) {
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2060-L2103` → after: `L385-L419`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L385-L419)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L385-L419) · [Before (L2060-L2103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2060-L2103)

```diff
-           t: tt
-         } = (0, mt.A)();
-         return (0, yt.jsxs)("div", {
-           className: "SecretSantaIntroSteps",
-           children: [Fh.map((pt => {
-             let {
-               icon: ht,
-               title: Lt,
-               line: Rt,
-               points: At
-             } = pt;
-             return (0, yt.jsxs)("div", {
-               className: "SecretSantaIntroStep",
-               children: [(0, yt.jsx)("span", {
-                 className: "SecretSantaIntroBadge",
-                 children: (0, yt.jsx)(Ht.e, {
- ... (28 more removed lines; see GitHub link above)
+           rootName: dr,
+           rot: Rr
+         } = mr.g[Vr].meta;
+         return dr === Br.i ? Zr ? Vr : function(rr, Wr, or, xr, Vr) {
+           const [Zr, dr] = Br.e[Vr - 1];
+           for (let Rr = 1; Rr <= Br.H; Rr++) {
+             const [gr, Xr] = [Wr - Zr * Rr, xr - dr * Rr], nr = rr(gr, or, Xr);
+             if (lr(nr) === Br.i && mr.g[nr].meta.rot === Vr && Nr(Wr, or, xr, gr, Xr)) return (0, mr.i)((0, Br._)(Vr, !Qr(nr)))
+           }
+           return (0, mr.i)((0, Br._)(Vr, !1))
+         }(rr, Wr, or, xr, Rr) : (0, mr.i)((0, Br.L)(dr, Rr, function(rr, Wr, or, xr, Vr) {
+           const [Zr, dr] = Br.e[Vr - 1], Rr = (Vr, Zr) => function(rr, Wr, or) {
+             var xr;
+             const Vr = null === (xr = mr.g[rr]) || void 0 === xr ? void 0 : xr.meta;
+             if (!Vr) return !1;
+             const Zr = Vr.rootName,
+ ... (19 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2105-L2110` → after: `L421`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R421) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L421) · [Before (L2105-L2110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2105-L2110)

```diff
-         this.element = null, this.fade = null, this.fadeLookedAt = -1 / 0, this.armedUntil = 0, this.stage = "off", this.stageAt = 0, this.introUntil = 0, this.snowCleared = !1, this.outFrom = 0, this.drawn = -1, this.drawnClosable = !1, this.bind = tt => {
-           this.element = tt, this.drawn = -1, this.drawnClosable = !1
-         }
-       }
-       isFirstMatches() {
-         return this.introCount() < 3
+         this.reshapeOffsets = Cr, this.rootId = (0, mr.i)(ar.i)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2112-L2134` → after: `L423-L443`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R423) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L423-L443)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L423-L443) · [Before (L2112-L2134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2112-L2134)

```diff
-       receiveFlyover(tt) {
-         this.armedUntil = performance.now() + tt + 3e3
-       }
-       close() {
-         const tt = performance.now();
-         this.closable(tt) && this.fadeOut(tt, 1)
-       }
-       frame(tt) {
-         const pt = performance.now(),
-           ht = this.snowAlpha(pt);
-         if ("off" === this.stage) {
-           if (!(ht >= 1 && (!tt || pt < this.armedUntil))) return void this.draw(0);
-           this.setStage("hold", pt)
-         }
-         const Lt = Math.min(1, (pt - this.stageAt) / 300);
-         if ("hold" === this.stage) {
- ... (7 more removed lines; see GitHub link above)
+       handles(rr) {
+         var Wr;
+         return (null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootId) === this.rootId
+       }
+       affects(rr) {
+         return this.handles(rr)
+       }
+       shape(rr, Wr, or, xr, Vr, Zr, dr) {
+         const Rr = Ar(Vr);
+         return Zr ? (0, mr.i)(wr(Rr.rot, this.reshapedHalf(rr, Wr, or, xr, Rr))) : (0, mr.i)(wr(Rr.rot, dr ? null : this.placedHalf(rr, Wr, or, xr, Rr.rot)))
+       }
+       placedHalf(rr, Wr, or, mr, xr) {
+         const [Vr, Zr] = Fr.b[xr];
+         for (const [dr, Rr] of [
+             ["right", 1],
+             ["left", -1]
+ ... (5 more added lines; see GitHub link above)
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2136-L2140` → after: `L445`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R445) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L445) · [Before (L2136-L2140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2136-L2140)

```diff
-         const Rt = this.outFrom * (1 - (pt - this.stageAt) / 200);
-         Rt <= 0 && this.setStage("off", pt), this.draw(Math.max(0, Rt))
-       }
-       closable(tt) {
-         return "intro" === this.stage && tt - this.stageAt >= 1e3
+         return null
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2142-L2147` → after: `L447-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R447) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L447-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L447-L453) · [Before (L2142-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2142-L2147)

```diff
-       setStage(tt, pt) {
-         this.stage = tt, this.stageAt = pt, this.drawClosable(!1)
-       }
-       startIntro(tt, pt) {
-         const ht = this.introCount();
-         kt.g.setItem(vh, ht + 1), this.introUntil = tt + (ht < 3 ? 9e3 : 3600), this.snowCleared = !1, this.setStage("intro", tt), this.stageAt = tt - 300 * pt
+       reshapedHalf(rr, Wr, or, mr, xr) {
+         if (null !== xr.half && Or(rr, Wr, or, mr, xr)) return xr.half;
+         for (const Vr of ["right", "left"]) {
+           const [Zr, dr] = (0, ar.h)(xr.rot, Vr), Rr = fr(rr, Wr + Zr, or, mr + dr);
+           if (null !== Rr && Rr.rot === xr.rot && Rr.half === ar.j[Vr]) return Vr
+         }
+         return null
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2149-L2150` → after: `L455-L457`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L455-L457)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L455-L457) · [Before (L2149-L2150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2149-L2150)

```diff
-       fadeOut(tt, pt) {
-         this.outFrom = Math.max(0, pt), this.setStage("out", tt)
+     }, new class {
+       constructor() {
+         this.reshapeOffsets = []
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2152` → after: `L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R459) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L459) · [Before (L2152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2152)

```diff
-       introCount() {
+       handles(rr) {
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2154-L2162` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L461-L462) · [Before (L2154-L2162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2154-L2162)

```diff
-         return null !== (tt = kt.g.getItem(vh)) && void 0 !== tt ? tt : 0
-       }
-       snowAlpha(tt) {
-         var pt, ht, Lt, Rt;
-         (null === (pt = this.fade) || void 0 === pt || !pt.isConnected) && tt - this.fadeLookedAt >= 250 && (this.fadeLookedAt = tt, this.fade = document.querySelector(`[${gh.c}]`));
-         const At = null === (ht = this.fade) || void 0 === ht ? void 0 : ht.style;
-         if (!At || "none" === At.display) return 0;
-         const bt = null !== (Lt = null === (Rt = At.backgroundColor.match(/\d+/g)) || void 0 === Rt ? void 0 : Rt.slice(0, 3).map(Number)) && void 0 !== Lt ? Lt : [];
-         return 3 === bt.length && bt.every((tt => tt >= 200)) && Number(At.opacity) || 0
+         const or = null === (Wr = mr.g[rr]) || void 0 === Wr ? void 0 : Wr.meta.rootId;
+         return void 0 !== or && !0 === mr.g[or].connectedTexture
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2164-L2166` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L464-L465) · [Before (L2164-L2166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2164-L2166)

```diff
-       draw(tt) {
-         const pt = Math.round(100 * tt) / 100;
-         this.element && pt !== this.drawn && (this.drawn = pt, this.element.style.opacity = String(pt), this.element.style.display = pt > 0 ? "flex" : "none")
+       affects() {
+         return !1
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2168-L2169` → after: `L467-L473`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L467-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L467-L473) · [Before (L2168-L2169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2168-L2169)

```diff
-       drawClosable(tt) {
-         this.element && tt !== this.drawnClosable && (this.drawnClosable = tt, this.element.classList.toggle("Closable", tt))
+       shape(rr, Wr, or, xr, Vr, Zr, dr) {
+         if (Zr) return Vr;
+         const {
+           rootId: Rr,
+           rootName: gr
+         } = mr.g[Vr].meta;
+         return dr ? (0, mr.i)((0, kr.e)(gr)) : Rr
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2213` → after: `L486-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L486-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L486-L490) · [Before (L2213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2213)

```diff
-       document.body.classList.toggle("SecretSantaPodium", tt)
+       for (const mr of cr) {
+         var Wr, or;
+         if (mr.handles(rr)) return null !== (Wr = null === (or = mr.placedBy) || void 0 === or ? void 0 : or.call(mr, rr)) && void 0 !== Wr ? Wr : null
+       }
+       return null
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2215-L2261` → after: `L492-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R492) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L492-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L492-L510) · [Before (L2215-L2261)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2215-L2261)

```diff
-     const xh = function(tt, pt, ht, Lt) {
-       let {
-         localPlayerId: bt
-       } = Lt;
-       const Ut = new vt((() => {
-           var tt;
-           null === (tt = Tt) || void 0 === tt || tt.wrapStarted()
-         })),
-         Gt = new Zh,
-         et = [0, 0, 0];
-       let kt = null,
-         mt = null,
-         Tt = null,
-         Ot = null,
-         rt = null,
-         ft = null,
- ... (31 more removed lines; see GitHub link above)
+   },
+   43300: (rr, Wr, or) => {
+     or.d(Wr, {
+       c: () => ar,
+       f: () => Kr,
+       h: () => pr
+     });
+     var mr = or(11845),
+       xr = or(11863),
+       Vr = or(11934),
+       Zr = or(43308),
+       dr = or(11927);
+     const Rr = (0, Zr.C)("pipe"),
+       gr = (0, Zr.C)("tank"),
+       Xr = (0, Zr.C)("port"),
+       nr = "Reactor Port";
+ ... (3 more added lines; see GitHub link above)
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2263-L2297` → after: `L512-L595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L512-L595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L512-L595) · [Before (L2263-L2297)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2263-L2297)

```diff
-         onCreate: tt => {
-           kt = tt, document.body.classList.add(Nh), Tt = new lh(tt, bt), Ot = new uh.b(tt, Ph.h), rt = new Xh(tt), ft = new Wh(tt);
-           const pt = new Lp(tt, (pt => {
-             const ht = {
-               santaGiveTarget: pt
-             };
-             tt.sendMessageToServer("secretSantaGive", ht), qt(pt)
-           }));
-           Kt = pt, mt = (0, At.L)((0, Rt.createElement)(Rt.Fragment, null, (0, Rt.createElement)(zp, {
-             controller: Ut
-           }), (0, Rt.createElement)(Et, {
-             controller: Ut,
-             aim: pt
-           }), (0, Rt.createElement)(wt, {
-             controller: Ut
-           }), (0, Rt.createElement)(yh, {
- ... (19 more removed lines; see GitHub link above)
+         makers: new Set(Wr),
+         roots: mr
+       }
+     }
+     const Er = {
+         water: Sr(!0, ["Condenser"], ["Centrifuge", "Synthesizer", Zr.b]),
+         cryo: Sr(!1, [Zr.b], [])
+       },
+       Br = new Set([...Er.water.roots, ...Er.cryo.roots]),
+       Nr = {
+         nx: [-1, 0, 0],
+         ny: [0, -1, 0],
+         nz: [0, 0, -1],
+         px: [1, 0, 0],
+         py: [0, 1, 0],
+         pz: [0, 0, 1]
+ ... (68 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2299-L2330` → after: `L597-L635`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L597-L635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L597-L635) · [Before (L2299-L2330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2299-L2330)

```diff
-           if ("secretSantaHint" === tt) Ut.receiveHint(pt), null === (ht = Tt) || void 0 === ht || ht.receiveHint(pt);
-           else if ("secretSantaStatus" === tt) {
-             var Lt;
-             Ut.receiveStatus(pt), null === (Lt = Tt) || void 0 === Lt || Lt.receiveStatus(pt)
-           } else if ("secretSantaWrap" === tt) {
-             it && ot(it, null);
-             const {
-               santaWrapMs: tt,
-               santaWrapDone: ht
-             } = pt;
-             Ut.receiveWrap(tt, ht)
-           } else if ("secretSantaMarket" === tt) {
-             var Rt;
-             null === (Rt = Tt) || void 0 === Rt || Rt.reset(), Ut.receiveMarket(pt)
-           } else if ("secretSantaBells" === tt) {
-             var At;
- ... (16 more removed lines; see GitHub link above)
+           return null !== (Wr = Qr.get(rr)) && void 0 !== Wr ? Wr : null
+         }(Nr)) && void 0 !== nr ? nr : 0) > 0
+       }))
+     }
+     class ar {
+       constructor() {
+         this.reshapeOffsets = Ur
+       }
+       handles(rr) {
+         return null !== Kr(rr)
+       }
+       affects(rr) {
+         var Wr, or;
+         return Br.has(null !== (Wr = null === (or = mr.g[rr]) || void 0 === or ? void 0 : or.meta.rootName) && void 0 !== Wr ? Wr : "")
+       }
+       placedBy(rr) {
+ ... (23 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2332-L2334` → after: `L637-L639`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R637) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L637-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L637-L639) · [Before (L2332-L2334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2332-L2334)

```diff
-             if (wh(tt), !tt) null === (Ot = ft) || void 0 === Ot || Ot.resend()
-           }
-         }
+             return !0 === (null === (Wr = lr(rr)) || void 0 === Wr ? void 0 : Wr.full)
+           }(Er) : Fr(rr, Wr, or, xr, Br, Nr);
+         return (0, mr.i)((0, Vr.k)(Br, Nr, pr))
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2338` → after: `L643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R643) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L643) · [Before (L2338)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2338)

```diff
-   43191: (tt, pt, ht) => {
+   43087: (rr, Wr, or) => {
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2340` → after: `L645`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L645) · [Before (L2340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2340)

```diff
-       d: () => Ut,
+       e: () => mr,
```

#### 65. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2343-L2350` → after: `L648-L667`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L648-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L648-L667) · [Before (L2343-L2350)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2343-L2350)

```diff
-     const Lt = 1400,
-       Rt = .45;
- 
-     function At(tt, pt) {
-       const ht = Math.max(tt, pt);
-       return ht < Lt ? Math.pow(Lt / ht, Rt) : 1
-     }
-     const bt = .9;
+     const mr = ["Chest", "Loot Chest", "Moonstone Chest"],
+       xr = [{
+         name: "Workbench",
+         exactMatch: !0
+       }, {
+         name: "Furnace",
+         exactMatch: !0
+       }, {
+         name: "Artisan Bench",
+         exactMatch: !0
+       }, {
+         name: "Potion Table",
+         exactMatch: !0
+       }, {
+         name: "Salvaging Table",
+         exactMatch: !0
+ ... (4 more added lines; see GitHub link above)
```

#### 66. `bundles/preprod.bloxd.io/chunks/js/318.js` (Changed code · before: `L2352-L2355` → after: `L669-L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73R669) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-576a75faeb60f402d4e03b67a95f6e332c9c19bca797d4791cfb6ff7c586ce73) · [After (L669-L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/318.js#L669-L670) · [Before (L2352-L2355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/318.js#L2352-L2355)

```diff
-     function Ut(tt, pt, ht, Lt, Rt, At) {
-       if (!(Rt > 0 && Rt < At && pt > 0)) return tt;
-       const Ut = 2 * ht * Lt * (Rt / At);
-       return Ut > 0 ? Math.min(tt, bt * Ut / pt) : tt
+     function Vr(rr) {
+       return xr.find((Wr => Wr.exactMatch ? rr === Wr.name : rr.includes(Wr.name)))
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/319.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/319.js` (8 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d)

#### 1. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/319.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/319.js#L4)

```diff
-   43448: (tt, pt, ht) => {
+   43383: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L7` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/319.js#L7) · [Before (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/319.js#L7)

```diff
-       f: () => At
+       h: () => pr
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L9-L10` → after: `L9-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L9-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/319.js#L9-L19) · [Before (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/319.js#L9-L10)

```diff
-     var Lt = ht(3474);
-     let Rt = null;
+     var mr = or(41414),
+       xr = or(41421),
+       Vr = or(41203),
+       Zr = or(41374),
+       dr = or(41405),
+       Rr = or(41402),
+       gr = or(41263),
+       Xr = or(41274),
+       nr = or(41523),
+       Sr = or(41603),
+       Er = or(41474);
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L12-L37` → after: `L21-L32`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L21-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/319.js#L21-L32) · [Before (L12-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/319.js#L12-L37)

```diff
-     function At(tt) {
-       return null !== Rt && tt === Rt
-     }
- 
-     function bt() {
-       this.Ctt = !1, this.stopPropagation = !1, this.jtt = !1, this.disabled = !1
-     }
-     class Ut {
-       constructor(tt, pt) {
-         this.version = "0.7.0";
-         var ht = Object.assign({}, new bt, pt || {});
-         this.element = tt || document, this.Ctt = !!ht.Ctt, this.stopPropagation = !!ht.stopPropagation, this.jtt = !!ht.jtt, this.disabled = !!ht.disabled, this.filterEvents = (tt, pt) => !0, this.ignoreEvent = tt => !1, this.down = new Lt.EventEmitter, this.up = new Lt.EventEmi … [truncated]
-           dx: 0,
-           dy: 0,
-           WRt: 0,
-           uRt: 0,
- ... (10 more removed lines; see GitHub link above)
+     function Br(rr, Wr) {
+       let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+       const mr = Wr.width,
+         xr = Wr.height;
+       if (rr instanceof Float32Array) {
+         let Wr = rr.byteLength / rr.BYTES_PER_ELEMENT;
+         const or = new Uint8Array(Wr);
+         for (; --Wr >= 0;) {
+           let mr = rr[Wr];
+           mr < 0 ? mr = 0 : mr > 1 && (mr = 1), or[Wr] = 255 * mr
+         }
+         rr = or
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L39-L44` → after: `L34-L43`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR34) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/319.js#L34-L43) · [Before (L39-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/319.js#L39-L44)

```diff
-       bind(tt) {
-         for (var pt = arguments.length, ht = new Array(pt > 1 ? pt - 1 : 0), Lt = 1; Lt < pt; Lt++) ht[Lt - 1] = arguments[Lt];
-         ht.forEach((pt => {
-           var ht = this._keyBindmap[pt] || [];
-           ht.includes(tt) || (ht.push(tt), this._keyBindmap[pt] = ht)
-         })), this.state[tt] = !!this.state[tt], this.pressCount[tt] = this.pressCount[tt] || 0, this.releaseCount[tt] = this.releaseCount[tt] || 0
+       const Vr = document.createElement("canvas");
+       Vr.width = mr, Vr.height = xr;
+       const Zr = Vr.getContext("2d");
+       if (!Zr) return null;
+       const dr = Zr.createImageData(mr, xr);
+       if (dr.data.set(rr), Zr.putImageData(dr, 0, 0), or) {
+         const rr = document.createElement("canvas");
+         rr.width = mr, rr.height = xr;
+         const Wr = rr.getContext("2d");
+         return Wr ? (Wr.translate(0, xr), Wr.scale(1, -1), Wr.drawImage(Vr, 0, 0), rr.toDataURL("image/png")) : null
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L46-L64` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/319.js#L45) · [Before (L46-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/319.js#L46-L64)

```diff
-       unbind(tt) {
-         for (var pt in this._keyBindmap) {
-           var ht = this._keyBindmap[pt],
-             Lt = ht.indexOf(tt);
-           Lt > -1 && ht.splice(Lt, 1)
-         }
-       }
-       getBindings() {
-         var tt = {};
-         for (var pt in this._keyBindmap) {
-           this._keyBindmap[pt].forEach((ht => {
-             tt[ht] = tt[ht] || [], tt[ht].push(pt)
-           }))
-         }
-         return tt
-       }
- ... (3 more removed lines; see GitHub link above)
+       return Vr.toDataURL("image/png")
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L68` → after: `L49-L54`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L49-L54)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/319.js#L49-L54) · [Before (L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/319.js#L68)

```diff
-       for (var pt in tt) tt[pt] = 0
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
+         or = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
+       const mr = rr.getInternalTexture();
+       if (!mr) return null;
+       const xr = rr._readPixelsSync(Wr, or);
+       return xr ? Br(xr, rr.getSize(), mr.invertY) : null
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/319.js` (Changed code · before: `L71-L78` → after: `L538-L539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911dR538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-dad14df226b0b69ae5421ca55aee786ed1f1d87f9dae85ca6707bd1cb765911d) · [After (L538-L539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/319.js#L538-L539) · [Before (L71-L78)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/319.js#L71-L78)

```diff
-     function et(tt) {
-       window.addEventListener("keydown", Kt.bind(null, tt, !0), !1), window.addEventListener("keyup", Kt.bind(null, tt, !1), !1);
-       var pt = {
-         passive: !0
-       };
-       tt.element.addEventListener("touchstart", Ot.bind(void 0, tt), {
-         passive: !1
-       }), tt.element.addEventListener("touchend", ft.bind(void 0, tt), pt), tt.element.addEventListener("mousedown", it.bind(null, tt, !0), pt), window.document.addEventListener("mouseup", it.bind(null, tt, !1), pt), tt.element.addEventListener("touchmove", qt.bind(null, tt), pt) … [truncated]
+     function Lr() {
+       Kr || (Kr = !0, (0, Rr.f)("BABYLON.Texture", pr), Dr.c._TextureParser = pr.Parse)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/320.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/320.js` (2 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68)

#### 1. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/320.js#L4-L8)

```diff
-   45667: (tt, pt, ht) => {
-     ht.d(pt, {
-       b: () => Ot,
-       c: () => et,
-       g: () => mt
+   52857: (rr, Wr, or) => {
+     or.r(Wr), or.d(Wr, {
+       default: () => mr
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/320.js` (Changed code · before: `L10-L281` → after: `L8-L63`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-f9ec9dbddc1cb41cb8454aacf1bf51e80712f180d1b7068e9608d2c48058fb68) · [After (L8-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/320.js#L8-L63) · [Before (L10-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/320.js#L10-L281)

```diff
-     var Lt = ht(43344),
-       Rt = ht(2395),
-       At = ht(1518),
-       bt = ht(45445),
-       Ut = ht(45451),
-       Gt = ht(45463);
-     const et = new Lt.e;
-     let kt = {};
- 
-     function mt(tt) {
-       return kt[tt]
-     }
-     const Tt = new At.e;
- 
-     function Ot(tt) {
-       return Tt.add(tt)
- ... (256 more removed lines; see GitHub link above)
+     const mr = {
+       welcome: or.p + "static/media/welcome.be414805a7c783d387a7.svg",
+       games_10: or.p + "static/media/games_10.dec8738350e8ca033dfd.svg",
+       games_25: or.p + "static/media/games_25.ee8d0b5789e37a993e67.svg",
+       games_100: or.p + "static/media/games_100.7c5a5363be5ad161affa.svg",
+       games_1000: or.p + "static/media/games_1000.0fe023ec367e2a894903.svg",
+       play_hour: or.p + "static/media/play_hour.e5c21282e59766955a85.svg",
+       play_3_hours: or.p + "static/media/play_3_hours.e1ad1717a53c198adf24.svg",
+       play_10_hours: or.p + "static/media/play_10_hours.6e77a3d24a27474ed76e.svg",
+       first_win: or.p + "static/media/first_win.61235402b633372c130b.svg",
+       wins_25: or.p + "static/media/wins_25.18a43f30215d6a26c84d.svg",
+       wins_250: or.p + "static/media/wins_250.ddee71edf476f3b4f320.svg",
+       try_again: or.p + "static/media/try_again.cc21320de2af593b8f51.svg",
+       losses_100: or.p + "static/media/losses_100.f8513593a160579d325e.svg",
+       losses_1000: or.p + "static/media/losses_1000.fdb33ec214bdc4028bcc.svg",
+       blocks_placed_100: or.p + "static/media/blocks_placed_100.51ed3e3a13f9cbc7af1d.svg",
+ ... (40 more added lines; see GitHub link above)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/321.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/321.js` (64 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80)

#### 1. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L4)

```diff
-   44129: (tt, pt, ht) => {
+   53220: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L8-L24` → after: `L8-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L8-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L19) · [Before (L8-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L8-L24)

```diff
-     let Lt = function(tt) {
-       return tt[tt.Info = 0] = "Info", tt[tt.Own = 1] = "Own", tt[tt.Present = 2] = "Present", tt[tt.Urgent = 3] = "Urgent", tt
-     }({});
-     const Rt = ["buildHint", "hutThrow", "cantCross", "buildOnYourSide", "friendFrozen", "warmGot"],
-       At = 2.5,
-       bt = 1500,
-       Ut = {
-         jingle: 3,
-         scatter: 2,
-         reindeer: 0,
-         mistletoe: 0
-       };
-     var Gt = ht(64),
-       et = ht(3981),
-       kt = ht(43968),
-       mt = ht(43974),
- ... (1 more removed lines; see GitHub link above)
+     var mr = or(53225),
+       xr = or(53265),
+       Vr = or(53273),
+       Zr = or(68),
+       dr = or(79),
+       Rr = or(53290),
+       gr = or(53296),
+       Xr = or(6953),
+       nr = or(53298),
+       Sr = or(2286),
+       Er = or(53300),
+       Br = or(53320),
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L26-L36` → after: `L21-L58`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L21-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L21-L58) · [Before (L26-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L26-L36)

```diff
-       rt = ht(40774),
-       ft = ht(1418),
-       Kt = ht(37614),
-       it = ht(1760);
- 
-     function qt(tt, pt) {
-       (0, Gt.useLayoutEffect)((() => {
-         if (!pt) return;
-         const ht = document.documentElement.classList;
-         return ht.add(tt), () => {
-           ht.remove(tt)
+       Ur = or(53277),
+       zr = or(53283),
+       Dr = or(1743),
+       pr = or(40653),
+       Kr = or(727),
+       Lr = or(3945),
+       lr = or(39673),
+       Qr = or(1725),
+       Fr = or(699),
+       ar = or(1374),
+       Cr = or(53375),
+       Ar = or(53231),
+       fr = or(53233),
+       wr = or(2321),
+       Or = or(3132),
+       kr = or(25),
+ ... (22 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L38-L66` → after: `L60`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R60) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L60)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L60) · [Before (L38-L66)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L38-L66)

```diff
-       }), [tt, pt])
-     }
-     var ot = ht(40803),
-       It = ht(26),
-       Qt = ht(39),
-       Yt = ht(43669);
-     const Bt = 180,
-       Dt = {
-         big: null,
-         lastBigAt: -1 / 0,
-         plate: null,
-         plateShownAt: 0,
-         waiting: []
-       };
- 
-     function Mt(tt, pt, ht) {
- ... (13 more removed lines; see GitHub link above)
+         return rr
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L68-L77` → after: `L62-L69`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R62) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L62-L69)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L62-L69) · [Before (L68-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L68-L77)

```diff
-       const {
-         plate: Gt
-       } = tt, et = null !== Gt && Gt.until > ht ? {
-         ...Gt,
-         until: Math.max(ht, Math.min(Gt.until, tt.plateShownAt + 1800))
-       } : Gt;
-       return {
-         ...tt,
-         plate: et,
-         waiting: Ut
+       eq(rr) {
+         return this.colour === rr.colour && this.playerName === rr.playerName && this.showName === rr.showName
+       }
+       get estimatedHeight() {
+         return -1
+       }
+       ignoreEvent() {
+         return !0
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L82-L101` → after: `L74-L97`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L74-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L74-L97) · [Before (L82-L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L82-L101)

```diff
-       let ht = tt;
-       if (ht.big && pt >= ht.big.until + Bt && (ht = {
-           ...ht,
-           big: null
-         }), ht.plate && pt < ht.plate.until + Bt) return ht;
-       const Lt = ht.waiting.filter((tt => pt - tt.at < 8e3));
-       if (0 === Lt.length) return null === ht.plate && 0 === ht.waiting.length ? ht : {
-         ...ht,
-         plate: null,
-         waiting: []
-       };
-       const [Rt, ...At] = Lt, bt = At.length > 0 ? Math.min(Rt.wire[3], 1800) : Rt.wire[3];
-       return {
-         ...ht,
-         plate: {
-           ...Rt,
- ... (4 more removed lines; see GitHub link above)
+       const or = [],
+         mr = [];
+       for (const [, Zr] of rr) {
+         const rr = Wr - Zr.lastMoved < vr;
+         if (or.push({
+             pos: Zr.head,
+             decoration: fr.d.widget({
+               widget: new Hr(Zr.colour, Zr.playerName, rr),
+               side: 1
+             })
+           }), Zr.anchor !== Zr.head) {
+           const rr = Math.min(Zr.anchor, Zr.head),
+             Wr = Math.max(Zr.anchor, Zr.head);
+           mr.push({
+             from: rr,
+             to: Wr,
+ ... (8 more added lines; see GitHub link above)
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L104-L119` → after: `L117-L172`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L117-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L117-L172) · [Before (L104-L119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L104-L119)

```diff
-     const lt = "fortsRoundChanged",
-       Xt = "fortsSelfChanged",
-       st = "fortsToastChanged",
-       dt = "fortsMarkersChanged",
-       Wt = "fortsRoundEndChanged",
-       ut = "fortsFrozenByChanged",
-       Pt = "fortsItemChanged",
-       gt = "fortsBoardChanged",
-       Ft = "fortsIntroChanged",
-       nt = ["", !1, 0, 0, []],
-       vt = "snowballFortsHintsSeen";
- 
-     function Zt() {
-       var tt;
-       return null !== (tt = Qt.g.getItem(vt)) && void 0 !== tt ? tt : []
-     }
+     const Tr = Ar.I.define({
+       create: () => ({
+         cursors: new Map,
+         nm: fr.d.none
+       }),
+       update(rr, Wr) {
+         let or = rr.cursors,
+           mr = !1;
+         if (Wr.docChanged) {
+           const rr = new Map;
+           for (const [mr, xr] of or) rr.set(mr, {
+             ...xr,
+             anchor: Wr.changes.mapPos(xr.anchor, 1),
+             head: Wr.changes.mapPos(xr.head, 1)
+           });
+           or = rr, mr = !0
+ ... (40 more added lines; see GitHub link above)
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L122-L124` → after: `L175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L175) · [Before (L122-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L122-L124)

```diff
-       var pt;
-       const ht = tt[1][0];
-       return null !== (pt = Rt.find((tt => tt === ht))) && void 0 !== pt ? pt : null
+       return rr.field(ir)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L126-L256` → after: `L177-L181`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L177-L181)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L177-L181) · [Before (L126-L256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L126-L256)

```diff
-     class Nt {
-       constructor() {
-         this.round = {
-           wire: ["none"],
-           endsAt: 0
-         }, this.self = {
-           reloadEndsAt: 0,
-           reloadMs: 1,
-           frozenEndsAt: 0,
-           frozenMs: 1,
-           thawing: !1,
-           protectedEndsAt: 0
-         }, this.toasts = Dt, this.intro = {
-           map: "",
-           isNew: !1,
-           modifier: "",
- ... (115 more removed lines; see GitHub link above)
+     const rW = 3e4;
+ 
+     function WW(rr, Wr) {
+       const or = (0, Zr.useRef)(null);
+       (0, Zr.useEffect)((() => {
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L258` → after: `L183-L189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L183-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L183-L189) · [Before (L258)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L258)

```diff
-         window.clearTimeout(this.toastTimer);
+         (null === (rr = or.current) || void 0 === rr ? void 0 : rr.path) !== Wr && (or.current = null)
+       }), [Wr]);
+       const mr = rr => {
+         var mr;
+         const xr = or.current;
+         if (null === rr || void 0 === rr || !rr.dom.isConnected || !xr || xr.path !== Wr) return;
+         or.current = null;
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L260` → after: `L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R191) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L191) · [Before (L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L260)

```diff
-           plate: ht
+           pn: Zr
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L262-L273` → after: `L193-L250`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L193-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L193-L250) · [Before (L262-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L262-L273)

```diff
-         ht && ht.key !== (null === (pt = this.toasts.plate) || void 0 === pt ? void 0 : pt.key) && function(tt) {
-           const pt = yt(tt),
-             ht = Zt();
-           pt && !ht.includes(pt) && Qt.g.setItem(vt, [...ht, pt])
-         }(ht.wire), tt !== this.toasts && (this.toasts = tt, It.m.bm(st, this.toasts, !0));
-         const Lt = function(tt) {
-           const pt = [tt.big, tt.plate].filter((tt => null !== tt)).map((tt => tt.until + Bt));
-           return pt.length > 0 ? Math.min(...pt) : null
-         }(tt);
-         null !== Lt && (this.toastTimer = window.setTimeout((() => {
-           this.setToasts(jt(this.toasts, performance.now()))
-         }), Math.max(0, Lt - performance.now())))
+         if (Zr && null !== Zr.text && performance.now() - Zr.at < rW) {
+           const Wr = function(rr, Wr) {
+             if (rr === Wr) return null;
+             const or = Math.min(rr.length, Wr.length);
+             let mr = 0;
+             for (; mr < or && rr[mr] === Wr[mr];) mr++;
+             let xr = 0;
+             for (; xr < or - mr && rr[rr.length - 1 - xr] === Wr[Wr.length - 1 - xr];) xr++;
+             return {
+               from: mr,
+               to: rr.length - xr,
+               insert: Wr.slice(mr, Wr.length - xr)
+             }
+           }(rr.state.doc.toString(), Zr.text);
+           null !== Wr && rr.dispatch({
+             changes: Wr,
+ ... (42 more added lines; see GitHub link above)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L276-L289` → after: `L253-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R253) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L253-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L253-L323) · [Before (L276-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L276-L289)

```diff
-     const wt = {
-         Ice: "snowballFortsHud:teamIce",
-         Snow: "snowballFortsHud:teamSnow"
-       },
-       xt = {
-         jingle: "snowballFortsHud:itemJingle",
-         reindeer: "snowballFortsHud:itemReindeer",
-         mistletoe: "snowballFortsHud:itemMistletoe",
-         scatter: "snowballFortsHud:itemScatter"
-       },
-       Ht = {
-         elfSpeed: {
-           name: "snowballFortsHud:modifierElfSpeed",
-           detail: "snowballFortsHud:modifierElfSpeedDetail"
+     var oW = or(4904),
+       mW = or(1329);
+ 
+     function xW(rr, Wr) {
+       const {
+         t: or
+       } = (0, mW.v)();
+       (0, Qr.e)("CodeEditorInsertText", (mr => {
+         let {
+           text: xr,
+           focus: Vr
+         } = mr;
+         const Zr = rr.current,
+           dr = null !== Zr && void 0 !== Zr && Zr.dom.isConnected ? function(rr, Wr) {
+             if (!jr(rr)) return null;
+             const {
+ ... (55 more added lines; see GitHub link above)
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L291-L293` → after: `L325-L326`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L325-L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L325-L326) · [Before (L291-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L291-L293)

```diff
-         moonJump: {
-           name: "snowballFortsHud:modifierMoonJump",
-           detail: "snowballFortsHud:modifierMoonJumpDetail"
+         ".cm-content": {
+           caretColor: EW
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L295-L303` → after: `L328-L329`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R328) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L328-L329)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L328-L329) · [Before (L295-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L295-L303)

```diff
-         crateParty: {
-           name: "snowballFortsHud:modifierCrateParty",
-           detail: "snowballFortsHud:modifierCratePartyDetail"
-         }
-       },
-       Vt = {
-         snowdrift: {
-           title: "snowballFortsHud:momentSnowdrift",
-           detail: "snowballFortsHud:momentSnowdriftDetail"
+         ".cm-cursor, .cm-dropCursor": {
+           borderLeftColor: EW
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L305-L307` → after: `L331-L332`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R331) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L331-L332)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L331-L332) · [Before (L305-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L305-L307)

```diff
-         crumble: {
-           title: "snowballFortsHud:momentCrumble",
-           detail: "snowballFortsHud:momentCrumbleDetail"
+         "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
+           backgroundColor: "#d7d8de"
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L309-L311` → after: `L334-L336`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R334) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L334-L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L334-L336) · [Before (L309-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L309-L311)

```diff
-         avalanche: {
-           title: "snowballFortsHud:momentAvalanche",
-           detail: "snowballFortsHud:momentAvalancheDetail"
+         ".cm-panels": {
+           backgroundColor: "#f0f0f1",
+           color: dW
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L313-L315` → after: `L338-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R338) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L338-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L338-L339) · [Before (L313-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L313-L315)

```diff
-         sleighRun: {
-           title: "snowballFortsHud:momentSleighRun",
-           detail: "snowballFortsHud:momentSleighRunDetail"
+         ".cm-panels.cm-panels-top": {
+           borderBottom: "2px solid #d4d4d6"
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L317-L319` → after: `L341-L342`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L341-L342)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L341-L342) · [Before (L317-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L317-L319)

```diff
-         hayDrop: {
-           title: "snowballFortsHud:momentHayDrop",
-           detail: "snowballFortsHud:momentHayDropDetail"
+         ".cm-panels.cm-panels-bottom": {
+           borderTop: "2px solid #d4d4d6"
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L321-L323` → after: `L344-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R344) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L344-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L344-L346) · [Before (L321-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L321-L323)

```diff
-         iceCracks: {
-           title: "snowballFortsHud:momentIceCracks",
-           detail: "snowballFortsHud:momentIceCracksDetail"
+         ".cm-searchMatch": {
+           backgroundColor: "#72a1ff40",
+           outline: "1px solid #457dff"
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L325-L327` → after: `L348-L349`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L348-L349)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L348-L349) · [Before (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L325-L327)

```diff
-         giftRun: {
-           title: "snowballFortsHud:momentGiftRun",
-           detail: "snowballFortsHud:momentGiftRunDetail"
+         ".cm-searchMatch.cm-searchMatch-selected": {
+           backgroundColor: "#6199ff2f"
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L329-L331` → after: `L351-L352`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R351) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L351-L352)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L351-L352) · [Before (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L329-L331)

```diff
-         sugarRush: {
-           title: "snowballFortsHud:momentSugarRush",
-           detail: "snowballFortsHud:momentRushDetail"
+         ".cm-activeLine": {
+           backgroundColor: "#383a420a"
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L333-L335` → after: `L354-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R354) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L354-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L354-L355) · [Before (L333-L335)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L333-L335)

```diff
-         toyDelivery: {
-           title: "snowballFortsHud:momentToyDelivery",
-           detail: "snowballFortsHud:momentToyDeliveryDetail"
+         ".cm-selectionMatch": {
+           backgroundColor: "#50a14f26"
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L337-L339` → after: `L357-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L357-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L357-L358) · [Before (L337-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L337-L339)

```diff
-         luggageDrop: {
-           title: "snowballFortsHud:momentLuggageDrop",
-           detail: "snowballFortsHud:momentLuggageDropDetail"
+         "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
+           backgroundColor: "#4078f233"
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L341-L343` → after: `L360-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R360) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L360-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L360-L363) · [Before (L341-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L341-L343)

```diff
-         shake: {
-           title: "snowballFortsHud:momentShake",
-           detail: "snowballFortsHud:momentShakeDetail"
+         ".cm-gutters": {
+           backgroundColor: nW,
+           color: RW,
+           border: "none"
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L345-L347` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L365-L366) · [Before (L345-L347)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L345-L347)

```diff
-         auroraRush: {
-           title: "snowballFortsHud:momentAuroraRush",
-           detail: "snowballFortsHud:momentRushDetail"
+         ".cm-activeLineGutter": {
+           backgroundColor: XW
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L349-L351` → after: `L368-L371`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L368-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L368-L371) · [Before (L349-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L349-L351)

```diff
-         yetiStomp: {
-           title: "snowballFortsHud:momentYetiStomp",
-           detail: "snowballFortsHud:momentYetiStompDetail"
+         ".cm-foldPlaceholder": {
+           backgroundColor: "transparent",
+           border: "none",
+           color: "#555"
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L353-L355` → after: `L373-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R373) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L373-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L373-L375) · [Before (L353-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L353-L355)

```diff
-         cookieDrop: {
-           title: "snowballFortsHud:momentCookieDrop",
-           detail: "snowballFortsHud:momentSleighRunDetail"
+         ".cm-tooltip": {
+           border: "none",
+           backgroundColor: SW
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L357-L359` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L377-L379) · [Before (L357-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L357-L359)

```diff
-         timber: {
-           title: "snowballFortsHud:momentTimber",
-           detail: "snowballFortsHud:momentTimberDetail"
+         ".cm-tooltip .cm-tooltip-arrow:before": {
+           borderTopColor: "transparent",
+           borderBottomColor: "transparent"
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L361-L363` → after: `L381-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L381-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L381-L383) · [Before (L361-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L361-L363)

```diff
-         mailRun: {
-           title: "snowballFortsHud:momentMailRun",
-           detail: "snowballFortsHud:momentMailRunDetail"
+         ".cm-tooltip .cm-tooltip-arrow:after": {
+           borderTopColor: SW,
+           borderBottomColor: SW
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L365-L367` → after: `L385-L389`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L385-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L385-L389) · [Before (L365-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L365-L367)

```diff
-         iceberg: {
-           title: "snowballFortsHud:momentIceberg",
-           detail: "snowballFortsHud:momentIcebergDetail"
+         ".cm-tooltip-autocomplete": {
+           "& > ul > li[aria-selected]": {
+             backgroundColor: XW,
+             color: dW
+           }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L369-L434` → after: `L391-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R391) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L391-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L391-L465) · [Before (L369-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L369-L434)

```diff
-       },
-       ct = {
-         throw: ["snowballFortsHud:toastThrow", ""],
-         blizzard: ["snowballFortsHud:toastBlizzard", "snowballFortsHud:toastBlizzardDetail"],
-         suddenDeath: ["snowballFortsHud:toastSuddenDeath", "snowballFortsHud:toastSuddenDeathDetail"],
-         buildHint: ["snowballFortsHud:toastBuildHint", "snowballFortsHud:toastBuildHintDetail"],
-         hutThrow: ["snowballFortsHud:toastHutThrow", "snowballFortsHud:toastHutThrowDetail"],
-         cantCross: ["snowballFortsHud:toastCantCross", "snowballFortsHud:toastCantCrossDetail"],
-         buildOnYourSide: ["snowballFortsHud:toastBuildOnYourSide", "snowballFortsHud:toastBuildOnYourSideDetail"],
-         friendFrozen: ["snowballFortsHud:toastFriendFrozen", "snowballFortsHud:toastFriendFrozenDetail"],
-         warmGot: ["snowballFortsHud:toastWarmGot", "snowballFortsHud:toastWarmGotDetail"],
-         fortDanger: ["snowballFortsHud:toastFortDanger", "snowballFortsHud:toastFortDangerDetail"],
-         lobbyStar: ["snowballFortsHud:toastLobbyStar", "snowballFortsHud:toastLobbyStarDetail"],
-         mvp: ["snowballFortsHud:toastMvp", "snowballFortsHud:toastMvpDetail"],
-         teamNeedsYou: ["snowballFortsHud:toastTeamNeedsYou", "snowballFortsHud:toastTeamNeedsYouDetail"],
-         warmReady: ["snowballFortsHud:toastWarmReady", "snowballFortsHud:toastInYourHotbar"],
- ... (50 more removed lines; see GitHub link above)
+       }, {
+         dark: !1
+       }),
+       NW = tr.c.define([{
+         tag: VW.k.keyword,
+         color: "#a626a4"
+       }, {
+         tag: [VW.k.name, VW.k.deleted, VW.k.character, VW.k.propertyName, VW.k.macroName],
+         color: ZW
+       }, {
+         tag: [VW.k.function(VW.k.variableName), VW.k.labelName],
+         color: "#4078f2"
+       }, {
+         tag: [VW.k.color, VW.k.constant(VW.k.name), VW.k.standard(VW.k.name)],
+         color: gW
+       }, {
+ ... (59 more added lines; see GitHub link above)
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L436-L480` → after: `L467-L523`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L467-L523)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L467-L523) · [Before (L436-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L436-L480)

```diff
-     function pp(tt) {
-       let {
-         className: pt
-       } = tt;
-       return (0, Jt.jsxs)("svg", {
-         className: pt,
-         viewBox: "0 0 24 28",
-         "aria-hidden": !0,
-         children: [(0, Jt.jsx)("circle", {
-           cx: "12",
-           cy: "19",
-           r: "7.5",
-           fill: "currentColor"
-         }), (0, Jt.jsx)("circle", {
-           cx: "12",
-           cy: "8.5",
- ... (29 more removed lines; see GitHub link above)
+     function lW(rr, Wr) {
+       return [KW, Vr.j.fromClass(class {
+         constructor(rr) {
+           this.view = rr, this.onDown = rr => {
+             const Wr = rr.target instanceof Element && null !== rr.target.closest(".cm-tooltip");
+             0 !== rr.button || Wr || this.view.state.field(KW) || this.view.dispatch({
+               effects: pW.of(!0)
+             })
+           }, this.onUp = () => {
+             this.view.state.field(KW) && this.view.dispatch({
+               effects: pW.of(!1)
+             })
+           }, rr.dom.addEventListener("mousedown", this.onDown), document.addEventListener("mouseup", this.onUp), window.addEventListener("blur", this.onUp)
+         }
+         destroy() {
+           this.view.dom.removeEventListener("mousedown", this.onDown), document.removeEventListener("mouseup", this.onUp), window.removeEventListener("blur", this.onUp)
+ ... (41 more added lines; see GitHub link above)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L483-L513` → after: `L526-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R526) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L526-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L526-L529) · [Before (L483-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L483-L513)

```diff
-     function hp(tt) {
-       let {
-         className: pt
-       } = tt;
-       return (0, Jt.jsxs)("svg", {
-         className: pt,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: [(0, Jt.jsx)("rect", {
-           x: "3",
-           y: "9",
-           width: "18",
-           height: "13",
-           fill: "#d7263d"
-         }), (0, Jt.jsx)("rect", {
-           x: "2",
- ... (15 more removed lines; see GitHub link above)
+     function QW(rr, Wr, or) {
+       const mr = or || "\n",
+         xr = rr.getSourceFile(Wr);
+       (null === xr || void 0 === xr ? void 0 : xr.text) !== mr && (xr && rr.deleteFile(Wr), rr.createFile(Wr, mr))
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L516-L545` → after: `L533-L549`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R533) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L533-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L533-L549) · [Before (L516-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L516-L545)

```diff
-     function Lp(tt) {
-       let {
-         className: pt
-       } = tt;
-       return (0, Jt.jsx)("svg", {
-         className: pt,
-         viewBox: "0 0 24 24",
-         "aria-hidden": !0,
-         children: (0, Jt.jsx)("path", {
-           d: "M12 2 L14.9 8.6 L22 9.3 L16.6 14 L18.2 21 L12 17.3 L5.8 21 L7.4 14 L2 9.3 L9.1 8.6 Z",
-           fill: "#ffd23f",
-           stroke: "#12202e",
-           strokeWidth: "1.4",
-           strokeLinejoin: "round"
-         })
-       })
- ... (14 more removed lines; see GitHub link above)
+     function aW(rr, Wr) {
+       let or;
+       const mr = new Map;
+       return xr => {
+         var Vr, Zr, dr;
+         null === (Vr = or) || void 0 === Vr || Vr.disconnect(), or = new AW;
+         const Rr = or.whenVisible,
+           gr = rr.languageService.getCompletionsAtPosition(Wr, xr.pos, {}),
+           Xr = rr.getSourceFile(Wr);
+         if (!gr) return {
+           from: xr.pos,
+           options: []
+         };
+         let nr = null !== (Zr = null === (dr = gr.optionalReplacementSpan) || void 0 === dr ? void 0 : dr.start) && void 0 !== Zr ? Zr : xr.pos;
+         if (!gr.optionalReplacementSpan) {
+           const rr = xr.state.doc.sliceString(0, xr.pos);
+ ... (1 more added lines; see GitHub link above)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L547-L613` → after: `L551-L577`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R551) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L551-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L551-L577) · [Before (L547-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L547-L613)

```diff
-       },
-       bp = (0, Gt.memo)((function(tt) {
-         let {
-           store: pt
-         } = tt;
-         const {
-           t: ht
-         } = (0, ft.A)(), Lt = (0, it.i)(Wt, pt.roundEnd), Rt = Math.max(0, Math.ceil((0, ot.i)(Lt.closesAt))), At = "roundEnd" === Lt.wire[0];
-         if (qt("FortsStateRoundOver", At), !At) return null;
-         const [, bt, Ut, Gt, et, kt, , mt, Tt, rt] = Lt.wire;
-         return (0, Jt.jsxs)("div", {
-           className: Ot()("FortsRoundEnd", `Result-${bt}`, Ut && `Winner-${Ut}`),
-           children: [(0, Jt.jsx)("div", {
-             className: "FortsRibbonWrap",
-             children: (0, Jt.jsx)("div", {
-               className: "FortsRibbon",
- ... (51 more removed lines; see GitHub link above)
+         const Sr = gr.entries.filter((rr => rr.kind !== Nr().ScriptElementKind.warning));
+         return {
+           from: nr,
+           options: Sr.map((or => {
+             var Vr, Zr, dr, gr;
+             const Sr = null !== (Vr = null === (Zr = or.replacementSpan) || void 0 === Zr ? void 0 : Zr.start) && void 0 !== Vr ? Vr : nr,
+               Er = or.replacementSpan ? or.replacementSpan.start + or.replacementSpan.length : xr.pos,
+               Br = null !== (dr = or.insertText) && void 0 !== dr ? dr : or.name;
+             let Ur;
+             const zr = () => (Ur || rr.getSourceFile(Wr) !== Xr || (Ur = rr.languageService.getCompletionEntryDetails(Wr, xr.pos, or.name, {}, or.source, {}, or.data)), Ur),
+               Dr = {
+                 label: or.name,
+                 info: () => {
+                   var rr;
+                   const Wr = Nr().displayPartsToString(null === (rr = zr()) || void 0 === rr ? void 0 : rr.documentation);
+                   return Wr ? document.createTextNode(Wr) : null
+ ... (11 more added lines; see GitHub link above)
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L615-L631` → after: `L579-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R579) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L579-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L579-L590) · [Before (L615-L631)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L615-L631)

```diff
-                 })]
-               }, pt)
-             }))
-           }), (0, Jt.jsxs)("div", {
-             className: "FortsNextRound",
-             children: [ht("snowballFortsHud:toLobby", {
-               seconds: Rt
-             }), mt && (0, Jt.jsx)("b", {
-               children: ht("snowballFortsHud:nextMap", {
-                 map: mt
-               })
-             })]
-           })]
-         }, Lt.key)
-       }));
-     var Up = ht(22),
- ... (1 more removed lines; see GitHub link above)
+                 }
+               };
+             return FW.set(Dr, {
+               details: zr,
+               whenVisible: Rr,
+               knownType: mr,
+               typeKey: `${or.name}\0${null!==(gr=or.source)&&void 0!==gr?gr:""}`
+             }), Dr
+           }))
+         }
+       }
+     }
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L633-L908` → after: `L592-L603`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R592) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L592-L603)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L592-L603) · [Before (L633-L908)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L633-L908)

```diff
-       gift: {
-         Icon: hp,
-         fill: "Gold"
-       },
-       crate: {
-         Icon: function(tt) {
-           let {
-             className: pt
-           } = tt;
-           return (0, Jt.jsxs)("svg", {
-             className: pt,
-             viewBox: "0 0 24 24",
-             "aria-hidden": !0,
-             children: [(0, Jt.jsx)("rect", {
-               x: "3",
-               y: "4",
- ... (260 more removed lines; see GitHub link above)
+       position: 80,
+       render(rr) {
+         const Wr = FW.get(rr);
+         if (!Wr) return null;
+         const or = document.createElement("span");
+         return or.className = "cm-completionDetail", or.textContent = Wr.knownType.get(Wr.typeKey) || "\xa0", Wr.whenVisible(or, (() => {
+           const rr = Wr.details();
+           if (rr) {
+             const mr = Nr().displayPartsToString(rr.displayParts);
+             Wr.knownType.set(Wr.typeKey, mr), or.textContent = mr || "\xa0"
+           }
+         })), or
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L911-L933` → after: `L606-L617`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R606) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L606-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L606-L617) · [Before (L911-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L911-L933)

```diff
- 
-     function kp(tt) {
-       let {
-         icon: pt,
-         className: ht
-       } = tt;
-       if (!pt || !(pt in ep)) return null;
-       const {
-         Icon: Lt,
-         fill: Rt
-       } = ep[pt];
-       return (0, Jt.jsx)("div", {
-         className: `FortsBadge Fill-${Rt}${ht?` ${ht}`:""}`,
-         children: (0, Jt.jsx)(Lt, {})
-       })
-     }
- ... (7 more removed lines; see GitHub link above)
+     class AW {
+       constructor() {
+         this.callbacks = new WeakMap, this.observer = "undefined" === typeof IntersectionObserver ? void 0 : new IntersectionObserver((rr => {
+           for (const mr of rr) {
+             var Wr, or;
+             if (mr.isIntersecting) null === (Wr = this.observer) || void 0 === Wr || Wr.unobserve(mr.target), null === (or = this.callbacks.get(mr.target)) || void 0 === or || or()
+           }
+         })), this.whenVisible = (rr, Wr) => {
+           this.observer ? (this.callbacks.set(rr, Wr), this.observer.observe(rr)) : Wr()
+         }
+       }
+       disconnect() {
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L935-L963` → after: `L619`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R619) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L619) · [Before (L935-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L935-L963)

```diff
-         const pt = performance.now();
-         if (ht.until <= pt) return;
-         const Lt = null !== (tt = Qt.g.getItem(mp)) && void 0 !== tt ? tt : 0;
-         Qt.g.setItem(mp, Lt + 1);
-         const At = Lt < 3;
-         Rt({
-           view: ht,
-           card: At,
-           until: At ? pt + 11e3 : ht.until,
-           closableAt: pt + 1e3
-         })
-       }), [ht]);
-       return {
-         shown: function(tt) {
-           const [, pt] = (0, Gt.useState)(0);
-           return (0, Gt.useEffect)((() => {
- ... (13 more removed lines; see GitHub link above)
+         null === (rr = this.observer) || void 0 === rr || rr.disconnect()
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L968-L980` → after: `L634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L634) · [Before (L968-L980)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L968-L980)

```diff
-       let {
-         view: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, ft.A)();
-       return (0, Jt.jsxs)(Jt.Fragment, {
-         children: [pt.map, pt.isNew && (0, Jt.jsx)("span", {
-           className: "FortsNewMap",
-           children: ht("clientGameLobby:new")
-         }), pt.modifier && `${pt.map?" \xb7 ":""}${ht(Ht[pt.modifier].name)}`]
-       })
-     }
+       let Wr = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L982-L1017` → after: `L636-L646`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L636-L646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L636-L646) · [Before (L982-L1017)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L982-L1017)

```diff
-     function rp(tt) {
-       var pt, ht;
-       let {
-         shown: Lt,
-         team: Rt,
-         close: At
-       } = tt;
-       const {
-         t: bt
-       } = (0, ft.A)(), {
-         isTouchScreen: Ut
-       } = (0, Up.l)(["isTouchScreen"]), et = (0, Gp.v)(), [kt, mt] = (0, Gt.useState)(null), {
-         top: Tt
-       } = (0, Kt.r)(kt), rt = null !== (pt = null === Lt || void 0 === Lt ? void 0 : Lt.card) && void 0 !== pt && pt;
-       qt("FortsStateIntro", rt);
-       const it = null !== (ht = null === Lt || void 0 === Lt ? void 0 : Lt.closableAt) && void 0 !== ht ? ht : 0;
- ... (20 more removed lines; see GitHub link above)
+       function or(rr, Wr) {
+         let or = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
+         const mr = [];
+         for (const xr of rr) {
+           let rr;
+           rr = "punctuation" === xr.kind ? kW.text : "parameterName" === xr.kind ? kW.parameterName : Wr, mr.push({
+             str: xr.text,
+             style: {
+               color: rr,
+               opacity: or ? .5 : void 0
+             }
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1019-L1048` → after: `L648-L659`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R648) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L648-L659)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L648-L659) · [Before (L1019-L1048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1019-L1048)

```diff
-         }), (0, Jt.jsx)("div", {
-           className: "FortsIntroLead",
-           children: bt("snowballFortsHud:youreOn")
-         }), (0, Jt.jsxs)("div", {
-           className: "FortsIntroTeam",
-           children: ["Ice" === Rt ? (0, Jt.jsx)(tp, {
-             className: "FortsIntroCrest"
-           }) : (0, Jt.jsx)(pp, {
-             className: "FortsIntroCrest"
-           }), bt(wt[Rt])]
-         }), (0, Jt.jsx)("div", {
-           className: "FortsIntroGoal",
-           children: bt("snowballFortsHud:introGoal")
-         }), (0, Jt.jsxs)("div", {
-           className: "FortsIntroSteps",
-           children: [(0, Jt.jsx)(Kp, {
- ... (14 more removed lines; see GitHub link above)
+         }
+         return mr
+       }
+       const mr = [];
+       if (mr.push(...or(rr.prefixDisplayParts, kW.text)), rr.parameters.length > 0) {
+         mr.push("\n");
+         for (let xr = 0; xr < rr.parameters.length; xr++) {
+           const Vr = rr.parameters[xr];
+           mr.push("\t"), mr.push(...or(Vr.displayParts, kW.parameter, null !== Wr && xr !== Wr)), mr.push("\n")
+         }
+       }
+       return mr.push(...or(rr.suffixDisplayParts, kW.suffix)), rr.documentation && (mr.push("\n\n"), mr.push(...or(rr.documentation, kW.docs))), mr
```

#### 44. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1052-L1074` → after: `L670`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R670) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L670)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L670) · [Before (L1052-L1074)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1052-L1074)

```diff
-       let {
-         shown: pt,
-         team: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, ft.A)();
-       if (!pt || pt.card) return null;
-       const Rt = Boolean(pt.view.map || pt.view.modifier);
-       return (0, Jt.jsxs)("div", {
-         className: Ot()("FortsTeamChip", `Team-${ht}`),
-         children: ["Ice" === ht ? (0, Jt.jsx)(tp, {
-           className: "FortsTeamChipCrest"
-         }) : (0, Jt.jsx)(pp, {
-           className: "FortsTeamChipCrest"
-         }), (0, Jt.jsx)("b", {
- ... (7 more removed lines; see GitHub link above)
+       return "/" + rr
```

#### 45. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1078-L1090` → after: `L674`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R674) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L674) · [Before (L1078-L1090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1078-L1090)

```diff
-       let {
-         icon: pt,
-         text: ht
-       } = tt;
-       return (0, Jt.jsxs)("div", {
-         className: "FortsStep",
-         children: [(0, Jt.jsx)(kp, {
-           icon: pt,
-           className: "FortsStepBadge"
-         }), (0, Jt.jsx)("span", {
-           children: ht
-         })]
-       })
+       return !!rr && ((0, Lr.o)(rr) || (0, Lr.m)(rr))
```

#### 46. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1095-L1119` → after: `L677-L686`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R677) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L677-L686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L677-L686) · [Before (L1095-L1119)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1095-L1119)

```diff
-     function op(tt) {
-       let {
-         store: pt,
-         roundOver: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, ft.A)(), {
-         wire: Rt,
-         startsAt: At
-       } = (0, it.i)(gt, pt.board), [bt, Ut, , Gt] = Rt, et = Gt > 0;
-       return !bt || ht && !et ? null : (0, Jt.jsx)(ip.e, {
-         status: (0, Jt.jsx)(qp.j, {
-           waiting: et,
-           waitingFor: Gt,
-           startsAt: At,
- ... (9 more removed lines; see GitHub link above)
+     function MW(rr, Wr, or) {
+       return () => {
+         let mr = [...Wr.languageService.getSemanticDiagnostics(or), ...Wr.languageService.getSyntacticDiagnostics(or)];
+         return mr = mr.filter((rr => !(0, Fr.E)(rr.start) && !(0, Fr.E)(rr.length) && !bW.has(rr.code))), rr || (mr = mr.filter((rr => !GW.has(rr.code)))), mr.map((rr => ({
+           from: rr.start,
+           to: rr.start + rr.length,
+           message: "string" === typeof rr.messageText ? rr.messageText : rr.messageText.messageText,
+           severity: tW.has(rr.code) ? "warning" : "error"
+         })))
+       }
```

#### 47. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1123-L1152` → after: `L690-L706`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R690) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L690-L706)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L690-L706) · [Before (L1123-L1152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1123-L1152)

```diff
-       let {
-         store: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, ft.A)(), Lt = (0, it.i)(gt, pt.board).wire[4];
-       return 0 === Lt.length ? null : (0, Jt.jsxs)("div", {
-         className: "FortsStarBoard",
-         children: [(0, Jt.jsxs)("div", {
-           className: "FortsStarBoardTitle",
-           children: [(0, Jt.jsx)(Lp, {
-             className: "FortsStarBoardIcon"
-           }), ht("snowballFortsHud:starBoard")]
-         }), Lt.map(((tt, pt) => {
-           let [ht, Lt] = tt;
-           return (0, Jt.jsxs)("div", {
- ... (14 more removed lines; see GitHub link above)
+       return Wr => {
+         const or = document.createElement("div");
+         or.className = "CodeEditorTooltip";
+         let mr = !1;
+         return queueMicrotask((() => {
+           mr || (dr.render((0, fW.jsx)(Sr.d, {
+             text: rr
+           }), or), Wr.requestMeasure())
+         })), {
+           dom: or,
+           destroy() {
+             mr = !0, queueMicrotask((() => {
+               dr.unmountComponentAtNode(or)
+             }))
+           }
+         }
+ ... (1 more added lines; see GitHub link above)
```

#### 48. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1161-L1202` → after: `L709-L729`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R709) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L709-L729)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L709-L729) · [Before (L1161-L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1161-L1202)

```diff
-     function Yp(tt) {
-       let {
-         store: pt
-       } = tt;
-       const {
-         t: ht
-       } = (0, ft.A)(), Lt = (0, it.i)(Pt, pt.item), Rt = (0, ot.i)(Lt.endsAt);
-       if (!Lt.item || Rt <= 0) return null;
-       const At = Ut[Lt.item];
-       return (0, Jt.jsxs)("div", {
-         className: Ot()("FortsItemChip", `Item-${Lt.item}`),
-         children: [(0, Jt.jsx)(kp, {
-           icon: Lt.item,
-           className: "FortsItemBadge"
-         }), (0, Jt.jsxs)("div", {
-           className: "FortsItemBody",
- ... (26 more removed lines; see GitHub link above)
+     function qW(rr, Wr, or) {
+       return mr => {
+         var xr;
+         if (!Wr) return [];
+         const Vr = null === (xr = mr.selection.zS[0]) || void 0 === xr ? void 0 : xr.head;
+         if (void 0 === Vr) return [];
+         const Zr = rr.languageService.getSignatureHelpItems(or, Vr, {});
+         if (!Zr || !Zr.items.length) return [];
+         const dr = Zr.applicableSpan.start - Zr.items[0].prefixDisplayParts.map((rr => rr.text)).join("").length,
+           Rr = Zr.applicableSpan.start,
+           gr = mr.doc.lineAt(Vr),
+           Xr = gr.from,
+           nr = Math.min(gr.to, Vr);
+         let Sr, Er;
+         return dr < Xr ? (Sr = Xr, Er = nr) : (Sr = dr, Er = Rr), [{
+           pos: Sr,
+ ... (5 more added lines; see GitHub link above)
```

#### 49. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1230-L1306` → after: `L732-L776`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R732) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L732-L776)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L732-L776) · [Before (L1230-L1306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1230-L1306)

```diff
-     function Cp(tt) {
-       let {
-         store: pt,
-         reticle: ht,
-         markers: Lt
-       } = tt;
-       const Rt = (0, it.i)(lt, pt.round),
-         At = (0, it.i)(Xt, pt.self),
-         bt = (0, it.i)(st, pt.toasts),
-         Ut = (0, it.i)(dt, pt.markers),
-         Gt = (0, it.i)(ut, pt.frozenBy),
-         et = "roundEnd" === (0, it.i)(Wt, pt.roundEnd).wire[0],
-         kt = "round" === Rt.wire[0] ? Rt.wire[1] : null,
-         mt = Tp(pt);
-       return (0, Jt.jsxs)(Jt.Fragment, {
-         children: [(0, Jt.jsx)(dp, {
- ... (61 more removed lines; see GitHub link above)
+     function HW(rr, Wr) {
+       return (or, mr, xr) => {
+         const Vr = rr.languageService.getQuickInfoAtPosition(Wr, mr);
+         if (!Vr) return [];
+         const Zr = Vr.textSpan.start,
+           dr = Vr.textSpan.start + Vr.textSpan.length;
+         if (mr < Zr || mr >= dr) return [];
+         if (Vr.kind === Nr().ScriptElementKind.memberFunctionElement || Vr.kind === Nr().ScriptElementKind.variableElement && "declare" === Vr.kindModifiers) {
+           const rr = Vr.displayParts.findIndex((rr => "space" === rr.kind)); - 1 !== rr && (Vr.displayParts = Vr.displayParts.slice(rr));
+           const Wr = {
+               prefixDisplayParts: [],
+               parameters: [],
+               suffixDisplayParts: [],
+               documentation: []
+             },
+             or = Vr.displayParts.findIndex((rr => "punctuation" === rr.kind && "(" === rr.text)); - 1 !== or && (Wr.prefixDisplayParts = Vr.displayParts.slice(0, or + 1), Vr.displayParts = Vr.displayParts.slice(or + 1));
+ ... (29 more added lines; see GitHub link above)
```

#### 50. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1308-L1397` → after: `L778-L782`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R778) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L778-L782)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L778-L782) · [Before (L1308-L1397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1308-L1397)

```diff
-         }), [At, Ut, et, ht]), "round" !== pt.wire[0]) return null;
-       const [, kt, mt, Tt, , rt] = pt.wire, it = mt / Tt * 100;
-       return (0, Jt.jsxs)("div", {
-         ref: bt,
-         className: Ot()("FortsTopBar", `You-${kt}`, `Phase-${rt}`),
-         style: null === Ut ? void 0 : {
-           top: Ut
-         },
-         children: [(0, Jt.jsxs)("div", {
-           className: "FortsCrest Ice",
-           children: [(0, Jt.jsx)(tp, {
-             className: "FortsCrestIcon"
-           }), (0, Jt.jsx)("span", {
-             children: Rt("snowballFortsHud:ice")
-           }), "Ice" === kt && (0, Jt.jsx)("em", {
-             children: Rt("snowballFortsHud:you")
- ... (74 more removed lines; see GitHub link above)
+         });
+         if (Vr.documentation) {
+           Rr.push("\n\n");
+           for (const rr of Vr.documentation) Rr.push({
+             str: rr.text,
```

#### 51. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1399` → after: `L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R784) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L784) · [Before (L1399)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1399)

```diff
-               strokeDasharray: Mp
+               color: kW.docs
```

#### 52. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1401-L1467` → after: `L786-L794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R786) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L786-L794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L786-L794) · [Before (L1401-L1467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1401-L1467)

```diff
-           }), (0, Jt.jsx)("circle", {
-             className: "FortsReticleDot",
-             r: "2.6"
-           }), (0, Jt.jsx)("path", {
-             className: "FortsReticleTicks",
-             d: "M13 13 L20 20 M-13 13 L-20 20 M13 -13 L20 -20 M-13 -13 L-20 -20"
-           })]
-         }), (0, Jt.jsx)(tp, {
-           className: "FortsReticleHit"
-         })]
-       })
-     }));
- 
-     function sp(tt) {
-       let {
-         self: pt,
- ... (51 more removed lines; see GitHub link above)
+           })
+         }
+         return [{
+           pos: Zr,
+           end: dr,
+           above: !0,
+           create: JW(Rr)
+         }]
+       }
```

#### 53. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1469-L1566` → after: `L796-L821`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L796-L821)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L796-L821) · [Before (L1469-L1566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1469-L1566)

```diff
-     const dp = (0, Gt.memo)((function(tt) {
-       let {
-         wire: pt,
-         markers: ht
-       } = tt;
-       const {
-         t: Lt
-       } = (0, ft.A)();
-       return (0, Jt.jsxs)("div", {
-         ref: ht.bindRoot,
-         className: "FortsMarkers",
-         children: [(0, Jt.jsxs)("div", {
-           ref: ht.bindThawBar,
-           className: "FortsThawBar",
-           children: [(0, Jt.jsx)("span", {
-             children: Lt("snowballFortsHud:thawingFriend")
- ... (82 more removed lines; see GitHub link above)
+     const uW = {
+       indentSize: 4,
+       tabSize: 4,
+       newLineCharacter: "\n",
+       convertTabsToSpaces: !0,
+       insertSpaceAfterCommaDelimiter: !0,
+       insertSpaceAfterSemicolonInForStatements: !0,
+       insertSpaceBeforeAndAfterBinaryOperators: !0,
+       insertSpaceAfterKeywordsInControlFlowStatements: !0,
+       insertSpaceAfterFunctionKeywordForAnonymousFunctions: !0,
+       insertSpaceBeforeFunctionParenthesis: !1,
+       insertSpaceAfterOpeningAndBeforeClosingNonemptyParenthesis: !1,
+       insertSpaceAfterOpeningAndBeforeClosingNonemptyBrackets: !1,
+       insertSpaceAfterOpeningAndBeforeClosingNonemptyBraces: !0,
+       insertSpaceAfterOpeningAndBeforeClosingTemplateStringBraces: !1,
+       insertSpaceAfterOpeningAndBeforeClosingJsxExpressionBraces: !1,
+ ... (10 more added lines; see GitHub link above)
```

#### 54. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1570-L1571` → after: `L825-L842`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R825) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L825-L842)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L825-L842) · [Before (L1570-L1571)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1570-L1571)

```diff
-         toast: pt,
-         className: ht
+         isLobbyCode: Wr,
+         code: or,
+         onChange: dr,
+         canEditCode: Sr,
+         setTemporaryMessage: Br,
+         close: Fr,
+         showTooltips: Hr,
+         lightMode: ur,
+         collabState: Yr,
+         onRemoteDocChange: sr,
+         files: yr,
+         activePath: ir,
+         pluginName: jr,
+         pluginFile: rW,
+         pluginSource: oW,
+         setActiveDocReplacer: mW,
+ ... (2 more added lines; see GitHub link above)
```

#### 55. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1573-L1616` → after: `L844-L883`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R844) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L844-L883)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L844-L883) · [Before (L1573-L1616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1573-L1616)

```diff
-       const {
-         t: Lt
-       } = (0, ft.A)(), Rt = function(tt) {
-         const [, pt] = (0, Gt.useState)(0);
-         (0, Gt.useEffect)((() => {
-           if (!tt) return;
-           const ht = [tt.until, tt.until + Bt].map((tt => window.setTimeout((() => {
-             pt((tt => tt + 1))
-           }), Math.max(0, tt - performance.now()))));
-           return () => {
-             for (const tt of ht) window.clearTimeout(tt)
-           }
-         }), [tt]);
-         const ht = performance.now();
-         if (!tt || ht >= tt.until + Bt) return "hidden";
-         return ht >= tt.until ? "leaving" : "shown"
- ... (28 more removed lines; see GitHub link above)
+       const [dW, RW] = (0, Zr.useState)(null), gW = null === Yr || void 0 === Yr ? void 0 : Yr.version, XW = null === Yr || void 0 === Yr ? void 0 : Yr.clientID, nW = (0, Zr.useRef)({
+         isLobbyCode: Wr,
+         files: yr,
+         code: or,
+         activePath: ir
+       }), SW = (0, Zr.useRef)(sr);
+       SW.current = sr;
+       const EW = (0, Zr.useRef)(null),
+         BW = (0, Zr.useRef)(Yr);
+       BW.current = Yr;
+       const NW = (0, Zr.useRef)(null),
+         DW = (0, Zr.useRef)(null),
+         pW = (0, Zr.useRef)(null),
+         KW = (0, Zr.useRef)(Fr);
+       KW.current = Fr;
+       const LW = (0, Zr.useRef)(or);
+ ... (24 more added lines; see GitHub link above)
```

#### 56. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1618-L1632` → after: `L885-L888`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R885) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L885-L888)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L885-L888) · [Before (L1618-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1618-L1632)

```diff
-           }
-           case "streakLost":
-           case "streakStopped":
-             return {
-               title: tt("streakLost" === pt[0] ? "snowballFortsHud:toastStreakLost" : "snowballFortsHud:toastStreakStopped"), detail: tt("snowballFortsHud:toastStreakEnded", {
-                 by: St(pt[1]),
-                 name: St(pt[2]),
-                 rows: pt[3]
-               })
-             };
-           case "streakYou":
-             return {
-               title: tt("snowballFortsHud:toastStreakYou", {
-                 count: pt[1]
-               }), detail: tt("snowballFortsHud:toastStreakYouDetail")
+           }, Vr = new Map, Zr = [];
+           if (rr) {
+             const rr = null !== Wr && void 0 !== Wr ? Wr : {
+               [Kr.f]: or || "\n"
```

#### 57. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1634-L1709` → after: `L890-L892`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L890-L892)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L890-L892) · [Before (L1634-L1709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1634-L1709)

```diff
-           case "streakEnemy":
-             return {
-               title: tt("snowballFortsHud:toastStreakEnemy", {
-                 name: St(pt[1])
-               }), detail: tt("snowballFortsHud:toastStreakEnemyDetail", {
-                 rows: pt[2]
-               })
-             };
-           case "crateDrop":
-             return {
-               title: pt[1] ? tt("snowballFortsHud:toastCrateFor", {
-                 team: tt(wt[pt[1]])
-               }) : tt("snowballFortsHud:toastCrateDrop"), detail: tt(pt[2] ? "snowballFortsHud:toastCrateFollow" : "snowballFortsHud:toastCrateCatchUp")
-             };
-           case "alreadyHaveItem":
-             return {
- ... (60 more removed lines; see GitHub link above)
+             for (const [Wr, or] of Object.entries(rr)) {
+               const rr = IW(Wr);
+               Vr.set(rr, or || "\n"), Zr.push(rr)
```

#### 58. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1711-L1716` → after: `L894-L901`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R894) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L894-L901)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L894-L901) · [Before (L1711-L1716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1711-L1716)

```diff
-           }
-           default: {
-             const [ht, Lt] = ct[pt[0]];
-             return {
-               title: tt(ht),
-               detail: Lt ? tt(Lt) : ""
+             const xr = IW(null !== mr && void 0 !== mr ? mr : Kr.f);
+             Vr.has(xr) ? Vr.set(xr, or || "\n") : (Vr.set(xr, or || "\n"), Zr.push(xr)), Vr.set("/node_modules/@bloxd/index.d.ts", Xr.default), Zr.push("/node_modules/@bloxd/index.d.ts");
+             for (const Wr of Object.values(pr.e)) {
+               Vr.set(Wr.typesVfsPath, Wr.types), Zr.push(Wr.typesVfsPath);
+               for (const [rr, or] of Object.entries(Wr.files)) {
+                 const mr = `/plugin-preview/${Wr.name}/${rr}`;
+                 Vr.set(mr, or || "\n"), Zr.push(mr)
+               }
```

#### 59. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1718-L1887` → after: `L903-L914`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R903) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L903-L914)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L903-L914) · [Before (L1718-L1887)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1718-L1887)

```diff
-           }
-         }
-       }(Lt, At), mt = (0, Jt.jsxs)("div", {
-         className: Ot()(ht, `Tone-${bt}`, {
-           Leaving: "leaving" === Rt,
-           HasIcon: !!Ut
-         }),
-         children: [(0, Jt.jsx)(kp, {
-           icon: Ut,
-           className: `${ht}Badge`
-         }), (0, Jt.jsxs)("div", {
-           className: `${ht}Text`,
-           children: [(0, Jt.jsx)("div", {
-             className: `${ht}Title`,
-             children: et
-           }), kt && (0, Jt.jsx)("div", {
- ... (154 more removed lines; see GitHub link above)
+           } else Vr.set(eW, or || "\n"), Zr.push(eW);
+           Vr.set("/globals.d.ts", rr ? gr.c : Rr.b), Vr.set("/lib.d.ts", nr.b), Zr.push("/globals.d.ts", "/lib.d.ts");
+           const dr = Er.d(Vr),
+             Sr = Er.f(dr, Zr, Nr(), xr);
+           RW({
+             Jn: Sr,
+             fsMap: Vr
+           })
+         }()
+       }), []), (0, Zr.useEffect)((() => {
+         var rr, mr;
+         if (!dW || !Wr) return;
```

#### 60. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1889-L1917` → after: `L916-L933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R916) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L916-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L916-L933) · [Before (L1889-L1917)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1889-L1917)

```diff
-           width: pt,
-           height: ht
-         } = this.viewport, Lt = Math.abs(tt.x - 50) / 100 >= Math.abs(tt.y - 50) / 100 - .001 && (tt.x < 10 || tt.x > 90);
-         for (let Rt = 0; Rt < 6; Rt++) {
-           if (!this.edgePlaced.some((Lt => Math.hypot((Lt.x - tt.x) / 100 * pt, (Lt.y - tt.y) / 100 * ht) < 48))) break;
-           Lt ? tt.y = Math.min(90, tt.y + 48 / ht * 100) : tt.x = Math.min(90, tt.x + 48 / pt * 100)
-         }
-         this.edgePlaced.push({
-           x: tt.x,
-           y: tt.y
-         })
-       }
-       showBar(tt) {
-         var pt;
-         if (!this.bar) return;
-         const ht = Math.round(tt);
- ... (13 more removed lines; see GitHub link above)
+           Jn: xr,
+           fsMap: Vr
+         } = dW;
+         if (function(rr, Wr, or) {
+             const mr = new Set;
+             for (const [xr, Vr] of Object.entries(or)) {
+               const or = IW(xr);
+               mr.add(or);
+               const Zr = Vr || "\n";
+               Wr.get(or) !== Zr && (Wr.set(or, Zr), QW(rr, or, Zr))
+             }
+             for (const xr of [...Wr.keys()]) "/globals.d.ts" === xr || "/lib.d.ts" === xr || xr.startsWith("/node_modules/") || xr.startsWith("/plugin-preview/") || mr.has(xr) || (Wr.delete(xr), rr.getSourceFile(xr) && rr.deleteFile(xr))
+           }(xr, Vr, null !== yr && void 0 !== yr ? yr : {
+             [Kr.f]: or || "\n"
+           }), jr) return void QW(xr, AW, oW || "\n");
+         const Zr = null !== (rr = null === (mr = EW.current) || void 0 === mr ? void 0 : mr.state.doc.toString()) && void 0 !== rr ? rr : or;
+ ... (2 more added lines; see GitHub link above)
```

#### 61. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1919-L1928` → after: `L935-L952`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L935-L952)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L935-L952) · [Before (L1919-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1919-L1928)

```diff
-         const et = bt <= At;
-         Gt.group.classList.contains("InRange") !== et && Gt.group.classList.toggle("InRange", et);
-         let kt = "";
-         if (bt <= 24) {
-           let tt = !1;
-           for (let bt = 0; bt <= 40; bt++) {
-             const Ut = bt / 40 * Math.PI * 2;
-             this.target[0] = ht + Math.cos(Ut) * At, this.target[1] = Lt + .06, this.target[2] = Rt + Math.sin(Ut) * At;
-             const Gt = pt.projectWorldPosToViewport(this.target);
-             Gt ? (kt += `${tt?"L":"M"}${Gt.x.toFixed(2)} ${Gt.y.toFixed(2)}`, tt = !0) : tt = !1
+         const {
+           Jn: rr
+         } = dW;
+         QW(rr, AW, (jr ? oW : or) || "\n")
+       }), [or, jr, oW, AW, dW]), (0, Zr.useEffect)((() => () => {
+         DW.current && (DW.current(), DW.current = null)
+       }), []), (0, Zr.useEffect)((() => (mW(((rr, Wr) => {
+         if (jr) return !1;
+         const or = EW.current,
+           mr = BW.current,
+           xr = mr ? (0, Lr.z)(mr.docKey) : null;
+         if (!or || !mr || NW.current !== mr.clientID || rr !== xr) return !1;
+         const Vr = or.state.doc.toString();
+         return Vr !== Wr && or.dispatch({
+           changes: {
+             from: 0,
+ ... (2 more added lines; see GitHub link above)
```

#### 62. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1930-L1970` → after: `L954-L961`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R954) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L954-L961)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L954-L961) · [Before (L1930-L1970)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1930-L1970)

```diff
-         }
-         if ((null === (Ut = Gt.paths[0]) || void 0 === Ut ? void 0 : Ut.getAttribute("d")) !== kt)
-           for (const At of Gt.paths) At.setAttribute("d", kt)
-       }
-       turnArrow(tt) {
-         const [pt, ht, Lt] = this.store.frozenBy;
-         if (!this.arrow || !pt || !this.api.checkValid(this.localPlayerId)) return;
-         const Rt = this.api.EY(this.localPlayerId),
-           At = Math.round(180 * (Math.atan2(ht - Rt[0], Lt - Rt[2]) - tt) / Math.PI);
-         At !== this.shownArrowDeg && (this.shownArrowDeg = At, this.arrow.style.transform = `rotate(${At}deg)`)
-       }
-     }
-     const vp = () => parseFloat(getComputedStyle(document.documentElement).fontSize) || 16,
-       Zp = tt => `${Math.max(0,(100-tt)/100*1.5).toFixed(1)}s`,
-       yp = "FortsHudActive";
-     class Np {
- ... (25 more removed lines; see GitHub link above)
+         }), !0
+       })), () => {
+         EW.current = null, NW.current = null, mW(null)
+       })), [mW, jr]);
+       const wW = Wr ? jr ? null : null !== ir && void 0 !== ir ? ir : Kr.f : zW.c,
+         OW = WW(EW, wW);
+       xW(EW, Br), (0, Qr.e)("FormatCode", (() => {
+         if (!dW || !EW.current || jr) return;
```

#### 63. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L1972-L2101` → after: `L963-L989`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R963) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L963-L989)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L963-L989) · [Before (L1972-L2101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L1972-L2101)

```diff
-           reloadEndsAt: tt,
-           frozenEndsAt: pt
-         } = this.store.self, ht = performance.now();
-         tt <= ht || pt > ht || "round" !== this.store.round.wire[0] || (this.flash("Denied", 300), this.api.playSound(this.localPlayerId, "step_snow1", .5, .7))
-       }
-       dispose() {
-         for (const tt of this.timers.values()) window.clearTimeout(tt);
-         document.body.classList.remove(yp), this.element = null
-       }
-       flash(tt, pt) {
-         const ht = this.element;
-         ht && (ht.classList.remove(tt), ht.offsetWidth, ht.classList.add(tt), window.clearTimeout(this.timers.get(tt)), this.timers.set(tt, window.setTimeout((() => {
-           ht.classList.remove(tt)
-         }), pt)))
-       }
-     }
- ... (114 more removed lines; see GitHub link above)
+           Jn: rr,
+           fsMap: or
+         } = dW, mr = rr.getSourceFile(AW).getFullText();
+         let xr = 0;
+         if (Wr && yr)
+           for (const [Wr, dr] of Object.entries(yr)) Wr !== (null !== ir && void 0 !== ir ? ir : Kr.f) && (xr += dr.length);
+         const Vr = function(rr, Wr, or, mr, xr) {
+           const Vr = rr.languageService.getFormattingEditsForDocument(mr, uW);
+           if (!Vr.length) return ar.b.error("Code is already formatted.");
+           Vr.sort(((rr, Wr) => Wr.span.start - rr.span.start));
+           let Zr = rr.getSourceFile(mr).getFullText();
+           for (const dr of Vr) Zr = Zr.slice(0, dr.span.start) + dr.zg + Zr.slice(dr.span.start + dr.span.length);
+           return Zr !== (or ? (0, lr.m)(Zr, xr) : (0, lr.j)(Zr)) ? ar.b.error("Formatting the code will go beyond the character limit.") : ar.b.value(Zr)
+         }(rr, 0, Wr, AW, xr);
+         if (Vr.isError()) return void Br({
+           message: Vr.asError().message,
+ ... (11 more added lines; see GitHub link above)
```

#### 64. `bundles/preprod.bloxd.io/chunks/js/321.js` (Changed code · before: `L2104` → after: `L1232`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80R1232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-20836b4d43f84d7217164b82e5c682fd3c8860af512ab83e980cbfd8fa459f80) · [After (L1232)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/321.js#L1232) · [Before (L2104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/321.js#L2104)

```diff
-       }
+       }, hW)
```

## `preprod.bloxd.io` · `bundles/preprod.bloxd.io/chunks/js/322.js` (8wx45.6e265ffb → u5xdw.1043d2f9)

- **File**: `bundles/preprod.bloxd.io/chunks/js/322.js` (83 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6)

#### 1. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L4)

```diff
-   44351: (tt, pt, ht) => {
+   53225: (rr, Wr, or) => {
```

#### 2. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L6)

```diff
-       b: () => et
+       c: () => hW,
+       e: () => FW,
+       i: () => DW,
+       k: () => Rr,
+       o: () => cW,
+       p: () => gr,
+       q: () => SW
```

#### 3. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L8-L9` → after: `L14-L48`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L14-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L14-L48) · [Before (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L8-L9)

```diff
-     var Lt = ht(6686);
-     const Rt = ["recordings", "videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"];
+     var mr = or(53231),
+       xr = or(53233),
+       Vr = or(53246);
+     class Zr {
+       constructor(rr, Wr, or, mr) {
+         this.state = rr, this.pos = Wr, this.explicit = or, this.view = mr, this.abortListeners = [], this.abortOnDocChange = !1
+       }
+       tokenBefore(rr) {
+         let Wr = (0, Vr.sb)(this.state).resolveInner(this.pos, -1);
+         for (; Wr && rr.indexOf(Wr.name) < 0;) Wr = Wr.parent;
+         return Wr ? {
+           from: Wr.from,
+           to: this.pos,
+           text: this.state.sliceDoc(Wr.from, this.pos),
+           type: Wr.type
+         } : null
+ ... (19 more added lines; see GitHub link above)
```

#### 4. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L12-L18` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L51-L53) · [Before (L12-L18)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L12-L18)

```diff
-       return new Promise(((pt, ht) => {
-         tt.onsuccess = () => {
-           pt(tt.result)
-         }, tt.onerror = () => {
-           ht(tt.error)
-         }
-       }))
+       let Wr = Object.keys(rr).join(""),
+         or = /\w/.test(Wr);
+       return or && (Wr = Wr.replace(/\w/g, "")), `[${or?"\\w":""}${Wr.replace(/[^\w\s]/g,"\\$&")}]`
```

#### 5. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L22-L29` → after: `L57-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L57-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L57-L87) · [Before (L22-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L22-L29)

```diff
-       return new Promise(((pt, ht) => {
-         tt.oncomplete = () => {
-           pt()
-         }, tt.onerror = () => {
-           ht(tt.error)
-         }, tt.onabort = () => {
-           var pt;
-           ht(null !== (pt = tt.error) && void 0 !== pt ? pt : new Error("IndexedDB transaction aborted"))
+       let Wr = rr.map((rr => "string" == typeof rr ? {
+           label: rr
+         } : rr)),
+         [or, mr] = Wr.every((rr => /^\w+$/.test(rr.label))) ? [/\w*$/, /\w+$/] : function(rr) {
+           let Wr = Object.create(null),
+             or = Object.create(null);
+           for (let {
+               label: xr
+             }
+             of rr) {
+             Wr[xr[0]] = !0;
+             for (let rr = 1; rr < xr.length; rr++) or[xr[rr]] = !0
+           }
+           let mr = dr(Wr) + dr(or) + "*$";
+           return [new RegExp("^" + mr), new RegExp(mr)]
+         }(Wr);
+ ... (15 more added lines; see GitHub link above)
```

#### 6. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L31` → after: `L89-L95`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R89) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L89-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L89-L95) · [Before (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L31)

```diff
-       }))
+         return Wr(or)
+       }
+     }
+     class Xr {
+       constructor(rr, Wr, or, mr) {
+         this.completion = rr, this.source = Wr, this.match = or, this.score = mr
+       }
```

#### 7. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L35` → after: `L99`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R99) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L99)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L99) · [Before (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L35)

```diff
-       return IDBKeyRange.bound([tt], [tt, []])
+       return rr.selection.main.from
```

#### 8. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L39` → after: `L103-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R103) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L103-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L103-L139) · [Before (L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L39)

```diff
-       return IDBKeyRange.bound([tt, pt], [tt, pt, []])
+       var or;
+       let {
+         source: mr
+       } = rr, xr = Wr && "^" != mr[0], Vr = "$" != mr[mr.length - 1];
+       return xr || Vr ? new RegExp(`${xr?"^":""}(?:${mr})${Vr?"$":""}`, null !== (or = rr.flags) && void 0 !== or ? or : rr.ignoreCase ? "i" : "") : rr
+     }
+     const Er = mr.c.define();
+ 
+     function Br(rr, Wr, or, xr) {
+       let {
+         main: Vr
+       } = rr.selection, Zr = or - Vr.from, dr = xr - Vr.from;
+       return {
+         ...rr.changeByRange((Rr => {
+           if (Rr != Vr && or != xr && rr.sliceDoc(Rr.from + Zr, Rr.from + dr) != rr.sliceDoc(or, xr)) return {
+             range: Rr
+ ... (21 more added lines; see GitHub link above)
```

#### 9. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L42-L43` → after: `L144-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L144-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L144-L154) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L42-L43)

```diff
-       constructor() {
-         this.db = null, this.opening = null, this.failed = !1, this.tailRecordings = new Set
+       constructor(rr) {
+         this.pattern = rr, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
+         for (let Wr = 0; Wr < rr.length;) {
+           let or = (0, mr.R)(rr, Wr),
+             xr = (0, mr.V)(or);
+           this.chars.push(or);
+           let Vr = rr.slice(Wr, Wr + xr),
+             Zr = Vr.toUpperCase();
+           this.folded.push((0, mr.R)(Zr == Vr ? Vr.toLowerCase() : Zr, 0)), Wr += xr
+         }
+         this.astral = rr.length != this.chars.length
```

#### 10. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L45-L46` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L156-L157) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L45-L46)

```diff
-       get working() {
-         return !this.failed
+       ret(rr, Wr) {
+         return this.score = rr, this.matched = Wr, this
```

#### 11. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L48-L52` → after: `L159-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L159-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L159-L178) · [Before (L48-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L48-L52)

```diff
-       static get supported() {
-         try {
-           return "undefined" !== typeof indexedDB
-         } catch {
-           return !1
+       match(rr) {
+         if (0 == this.pattern.length) return this.ret(-100, []);
+         if (rr.length < this.pattern.length) return null;
+         let {
+           chars: Wr,
+           folded: or,
+           any: xr,
+           precise: Vr,
+           byWord: Zr
+         } = this;
+         if (1 == Wr.length) {
+           let xr = (0, mr.R)(rr, 0),
+             Vr = (0, mr.V)(xr),
+             Zr = Vr == rr.length ? 0 : -100;
+           if (xr == Wr[0]);
+           else {
+ ... (4 more added lines; see GitHub link above)
```

#### 12. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L55-L58` → after: `L207-L214`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L207-L214)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L207-L214) · [Before (L55-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L55-L58)

```diff
-       putRecording(tt) {
-         this.write(["recordings"], (pt => {
-           pt.objectStore("recordings").put(tt)
-         }))
+       result(rr, Wr, or) {
+         let xr = [],
+           Vr = 0;
+         for (let Zr of Wr) {
+           let rr = Zr + (this.astral ? (0, mr.V)((0, mr.R)(or, Zr)) : 1);
+           Vr && xr[Vr - 1] == Zr ? xr[Vr - 1] = rr : (xr[Vr++] = Zr, xr[Vr++] = rr)
+         }
+         return this.ret(rr - or.length, xr)
```

#### 13. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L60-L67` → after: `L216-L219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R216) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L216-L219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L216-L219) · [Before (L60-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L60-L67)

```diff
-       putVideoSequence(tt, pt, ht) {
-         this.write(["recordings", "videoSequences"], (Lt => {
-           Lt.objectStore("recordings").put(tt), Lt.objectStore("videoSequences").put({
-             recordingId: tt.recordingId,
-             segmentId: pt,
-             sequence: ht
-           })
-         }))
+     }
+     class Kr {
+       constructor(rr) {
+         this.pattern = rr, this.matched = [], this.score = 0, this.folded = rr.toLowerCase()
```

#### 14. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L69-L74` → after: `L221-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L221-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L221-L225) · [Before (L69-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L69-L74)

```diff
-       appendVideo(tt, pt) {
-         this.write(["videoHeaders", "videoChunks"], (ht => {
-           ht.objectStore("videoHeaders").put(tt);
-           const Lt = ht.objectStore("videoChunks");
-           for (const tt of pt) Lt.put(tt)
-         }))
+       match(rr) {
+         if (rr.length < this.pattern.length) return null;
+         let Wr = rr.slice(0, this.pattern.length),
+           or = Wr == this.pattern ? 0 : Wr.toLowerCase() == this.folded ? -200 : null;
+         return null == or ? null : (this.matched = [0, Wr.length], this.score = or + (rr.length == this.pattern.length ? 0 : -100), this)
```

#### 15. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L76-L85` → after: `L227-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L227-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L227-L276) · [Before (L76-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L76-L85)

```diff
-       putVideoProgress(tt, pt) {
-         this.write(["videoProgress", "videoChunks"], (ht => {
-           if (ht.objectStore("videoProgress").put(tt), pt > 0) {
-             const {
-               recordingId: Lt,
-               segmentId: Rt
-             } = tt;
-             ht.objectStore("videoChunks").delete(IDBKeyRange.bound([Lt, Rt, 0], [Lt, Rt, pt], !1, !0))
-           }
-         }))
+     }
+     const Lr = mr.r.define({
+       combine: rr => (0, mr.X)(rr, {
+         activateOnTyping: !0,
+         activateOnCompletion: () => !1,
+         activateOnTypingDelay: 100,
+         selectOnOpen: !0,
+         override: null,
+         closeOnBlur: !0,
+         maxRenderedOptions: 100,
+         defaultKeymap: !0,
+         tooltipClass: () => "",
+         optionClass: () => "",
+         aboveCursor: !1,
+         icons: !0,
+         addToOptions: [],
+ ... (34 more added lines; see GitHub link above)
```

#### 16. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L87-L90` → after: `L278-L280`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L278-L280)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L278-L280) · [Before (L87-L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L87-L90)

```diff
-       removeVideoChunks(tt, pt) {
-         this.write(["videoChunks"], (ht => {
-           ht.objectStore("videoChunks").delete(Gt(tt, pt))
-         }))
+       return {
+         style: `${Sr}: ${dr/((Wr.bottom-Wr.top)/Zr.offsetHeight)}px; max-width: ${Rr/((Wr.right-Wr.left)/Zr.offsetWidth)}px`,
+         class: "cm-completionInfo-" + (nr ? gr ? "left-narrow" : "right-narrow" : Xr ? "left" : "right")
```

#### 17. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L92-L95` → after: `L282-L295`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L282-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L282-L295) · [Before (L92-L95)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L92-L95)

```diff
-       removeVideo(tt, pt) {
-         this.write(["videoHeaders", "videoChunks", "videoSequences", "videoProgress"], (ht => {
-           ht.objectStore("videoHeaders").delete([tt, pt]), ht.objectStore("videoChunks").delete(Gt(tt, pt)), ht.objectStore("videoSequences").delete([tt, pt]), ht.objectStore("videoProgress").delete([tt, pt])
-         }))
+     }
+     const Fr = mr.H.define();
+ 
+     function ar(rr, Wr, or) {
+       if (rr <= or) return {
+         from: 0,
+         to: rr
+       };
+       if (Wr < 0 && (Wr = 0), Wr <= rr >> 1) {
+         let rr = Math.floor(Wr / or);
+         return {
+           from: rr * or,
+           to: (rr + 1) * or
+         }
```

#### 18. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L97-L100` → after: `L297-L300`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R297) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L297-L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L297-L300) · [Before (L97-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L97-L100)

```diff
-       putTelemetry(tt) {
-         this.write(["telemetry"], (pt => {
-           pt.objectStore("telemetry").put(tt)
-         }))
+       let mr = Math.floor((rr - Wr) / or);
+       return {
+         from: rr - (mr + 1) * or,
+         to: rr - mr * or
```

#### 19. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L102-L105` → after: `L302-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L302-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L302-L365) · [Before (L102-L105)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L102-L105)

```diff
-       removeTelemetry(tt, pt) {
-         this.write(["telemetry"], (ht => {
-           ht.objectStore("telemetry").delete([tt, pt])
-         }))
+     }
+     class Cr {
+       constructor(rr, Wr, or) {
+         this.view = rr, this.stateField = Wr, this.applyCompletion = or, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
+           read: () => this.measureInfo(),
+           write: rr => this.placeInfo(rr),
+           key: this
+         }, this.space = null, this.currentClass = "";
+         let mr = rr.state.field(Wr),
+           {
+             options: xr,
+             selected: Vr
+           } = mr.open,
+           Zr = rr.state.facet(Lr);
+         this.optionContent = function(rr) {
+           let Wr = rr.addToOptions.slice();
+ ... (48 more added lines; see GitHub link above)
```

#### 20. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L107-L110` → after: `L367-L368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L367-L368) · [Before (L107-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L107-L110)

```diff
-       putDom(tt) {
-         this.write(["dom"], (pt => {
-           pt.objectStore("dom").put(tt)
-         }))
+       mount() {
+         this.updateSel()
```

#### 21. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L112-L118` → after: `L370-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L370-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L370-L372) · [Before (L112-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L112-L118)

```diff
-       queueDom(tt, pt, ht) {
-         this.write(["recordings", "dom", "domTail"], (Lt => {
-           Lt.objectStore("recordings").put(tt), Lt.objectStore("dom").put(pt), Lt.objectStore("domTail").delete(Gt(pt.recordingId, ht))
-         }), (Lt => {
-           console.warn(`Session replay couldn't journal page recording chunk ${pt.sequence}; a closing tab may lose it.`, Lt), this.write(["recordings", "domTail"], (Lt => {
-             Lt.objectStore("recordings").put(tt), Lt.objectStore("domTail").delete(Gt(pt.recordingId, ht))
-           }))
+       showOptions(rr, Wr) {
+         this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(rr, Wr, this.range)), this.list.addEventListener("scroll", (() => {
+           this.info && this.view.requestMeasure(this.placeInfoReq)
```

#### 22. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L121-L124` → after: `L375-L386`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R375) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L375-L386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L375-L386) · [Before (L121-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L121-L124)

```diff
-       putDomTail(tt) {
-         this.tailRecordings.add(tt.recordingId), this.write(["domTail"], (pt => {
-           pt.objectStore("domTail").put(tt)
-         }))
+       update(rr) {
+         var Wr;
+         let or = rr.state.field(this.stateField),
+           mr = rr.startState.field(this.stateField);
+         if (this.updateTooltipClass(rr.state), or != mr) {
+           let {
+             options: xr,
+             selected: Vr,
+             disabled: Zr
+           } = or.open;
+           mr.open && mr.open.options == xr || (this.range = ar(xr.length, Vr, rr.state.facet(Lr).maxRenderedOptions), this.showOptions(xr, or.id)), this.updateSel(), Zr != (null === (Wr = mr.open) || void 0 === Wr ? void 0 : Wr.disabled) && this.dom.classList.toggle("cm-tooltip-a … [truncated]
+         }
```

#### 23. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L126-L129` → after: `L388-L394`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L388-L394)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L388-L394) · [Before (L126-L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L126-L129)

```diff
-       removeDomTail(tt, pt) {
-         this.write(["domTail"], (ht => {
-           ht.objectStore("domTail").delete(Gt(tt, pt))
-         }))
+       updateTooltipClass(rr) {
+         let Wr = this.tooltipClass(rr);
+         if (Wr != this.currentClass) {
+           for (let rr of this.currentClass.split(" ")) rr && this.dom.classList.remove(rr);
+           for (let rr of Wr.split(" ")) rr && this.dom.classList.add(rr);
+           this.currentClass = Wr
+         }
```

#### 24. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L131-L134` → after: `L396-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R396) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L396-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L396-L397) · [Before (L131-L134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L131-L134)

```diff
-       removeDom(tt, pt) {
-         this.write(["dom"], (ht => {
-           ht.objectStore("dom").delete([tt, pt])
-         }))
+       positioned(rr) {
+         this.space = rr, this.info && this.view.requestMeasure(this.placeInfoReq)
```

#### 25. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L136-L139` → after: `L399-L417`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L399-L417)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L399-L417) · [Before (L136-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L136-L139)

```diff
-       putTimeline(tt) {
-         this.write(["timeline"], (pt => {
-           pt.objectStore("timeline").put(tt)
-         }))
+       updateSel() {
+         let rr = this.view.state.field(this.stateField),
+           Wr = rr.open;
+         (Wr.selected > -1 && Wr.selected < this.range.from || Wr.selected >= this.range.to) && (this.range = ar(Wr.options.length, Wr.selected, this.view.state.facet(Lr).maxRenderedOptions), this.showOptions(Wr.options, rr.id));
+         let or = this.updateSelectedOption(Wr.selected);
+         if (or) {
+           this.destroyInfo();
+           let {
+             completion: mr
+           } = Wr.options[Wr.selected], {
+             info: Vr
+           } = mr;
+           if (!Vr) return;
+           let Zr = "string" === typeof Vr ? document.createTextNode(Vr) : Vr(mr);
+           if (!Zr) return;
+           "then" in Zr ? Zr.then((Wr => {
+ ... (3 more added lines; see GitHub link above)
```

#### 26. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L141-L145` → after: `L419-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R419) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L419-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L419-L430) · [Before (L141-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L141-L145)

```diff
-       removeTimeline(tt, pt) {
-         0 !== pt.length && this.write(["timeline"], (ht => {
-           const Lt = ht.objectStore("timeline");
-           for (const Rt of pt) Lt.delete([tt, Rt])
-         }))
+       addInfoPane(rr, Wr) {
+         this.destroyInfo();
+         let or = this.info = document.createElement("div");
+         if (or.className = "cm-tooltip cm-completionInfo", or.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != rr.nodeType) or.appendChild(rr), this.infoDestroy = null;
+         else {
+           let {
+             dom: Wr,
+             destroy: mr
+           } = rr;
+           or.appendChild(Wr), this.infoDestroy = mr || null
+         }
+         this.dom.appendChild(or), this.view.requestMeasure(this.placeInfoReq)
```

#### 27. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L147-L149` → after: `L432-L440`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L432-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L432-L440) · [Before (L147-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L147-L149)

```diff
-       async listRecordings() {
-         const tt = await this.open();
-         return await At(tt.transaction("recordings", "readonly").objectStore("recordings").getAll())
+       updateSelectedOption(rr) {
+         let Wr = null;
+         for (let or = this.list.firstChild, mr = this.range.from; or; or = or.nextSibling, mr++) "LI" == or.nodeName && or.id ? mr == rr ? or.hasAttribute("aria-selected") || (or.setAttribute("aria-selected", "true"), Wr = or) : or.hasAttribute("aria-selected") && (or.removeAttri … [truncated]
+         return Wr && function(rr, Wr) {
+           let or = rr.getBoundingClientRect(),
+             mr = Wr.getBoundingClientRect(),
+             xr = or.height / rr.offsetHeight;
+           mr.top < or.top ? rr.scrollTop -= (or.top - mr.top) / xr : mr.bottom > or.bottom && (rr.scrollTop += (mr.bottom - or.bottom) / xr)
+         }(this.list, Wr), Wr
```

#### 28. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L151-L170` → after: `L442-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L442-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L442-L456) · [Before (L151-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L151-L170)

```diff
-       async read(tt) {
-         const pt = (await this.open()).transaction(["videoHeaders", "videoChunks", "videoSequences", "videoProgress", "telemetry", "dom", "domTail", "timeline"], "readonly"),
-           ht = Ut(tt.recordingId),
-           Lt = tt => At(pt.objectStore(tt).getAll(ht)),
-           [Rt, bt, Gt, et, kt, mt, Tt, Ot] = await Promise.all([Lt("videoHeaders"), Lt("videoChunks"), Lt("videoSequences"), Lt("videoProgress"), Lt("telemetry"), Lt("dom"), Lt("domTail"), Lt("timeline")]);
-         return {
-           recording: tt,
-           telemetry: kt,
-           dom: mt,
-           domTails: Tt,
-           timeline: Ot,
-           video: Rt.map((tt => {
-             var pt, ht, Lt;
-             return {
-               header: tt,
-               sequence: null !== (pt = null === (ht = Gt.find((pt => pt.segmentId === tt.segmentId))) || void 0 === ht ? void 0 : ht.sequence) && void 0 !== pt ? pt : null,
- ... (4 more removed lines; see GitHub link above)
+       measureInfo() {
+         let rr = this.dom.querySelector("[aria-selected]");
+         if (!rr || !this.info) return null;
+         let Wr = this.dom.getBoundingClientRect(),
+           or = this.info.getBoundingClientRect(),
+           mr = rr.getBoundingClientRect(),
+           xr = this.space;
+         if (!xr) {
+           let rr = this.dom.ownerDocument.documentElement;
+           xr = {
+             left: 0,
+             top: 0,
+             right: rr.clientWidth,
+             bottom: rr.clientHeight
+           }
```

#### 29. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L173-L177` → after: `L460-L461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R460) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L460-L461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L460-L461) · [Before (L173-L177)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L173-L177)

```diff
-       async deleteRecording(tt) {
-         const pt = (await this.open()).transaction([...Rt], "readwrite");
-         pt.objectStore("recordings").delete(tt);
-         for (const ht of Rt.slice(1)) pt.objectStore(ht).delete(Ut(tt));
-         await bt(pt)
+       placeInfo(rr) {
+         this.info && (rr ? (rr.style && (this.info.style.cssText = rr.style), this.info.className = "cm-tooltip cm-completionInfo " + (rr.class || "")) : this.info.style.cssText = "top: -1e6px")
```

#### 30. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L179-L182` → after: `L463-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L463-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L463-L474) · [Before (L179-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L179-L182)

```diff
-       async forgetSent(tt, pt) {
-         const ht = (await this.open()).transaction([...Rt], "readwrite"),
-           {
-             recordingId: Lt
+       createListBox(rr, Wr, or) {
+         const mr = document.createElement("ul");
+         mr.id = Wr, mr.setAttribute("role", "listbox"), mr.setAttribute("aria-expanded", "true"), mr.setAttribute("aria-label", this.view.state.phrase("Completions")), mr.addEventListener("mousedown", (rr => {
+           rr.target == mr && rr.preventDefault()
+         }));
+         let xr = null;
+         for (let Vr = or.from; Vr < or.to; Vr++) {
+           let {
+             completion: Zr,
+             match: dr
+           } = rr[Vr], {
+             section: Rr
```

#### 31. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L184-L203` → after: `L476-L482`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L476-L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L476-L482) · [Before (L184-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L184-L203)

```diff
-         ht.objectStore("recordings").put(tt);
-         for (const Rt of pt.videoSegmentIds) ht.objectStore("videoHeaders").delete([Lt, Rt]), ht.objectStore("videoChunks").delete(Gt(Lt, Rt)), ht.objectStore("videoSequences").delete([Lt, Rt]), ht.objectStore("videoProgress").delete([Lt, Rt]);
-         for (const Rt of pt.telemetrySequences) ht.objectStore("telemetry").delete([Lt, Rt]);
-         for (const Rt of pt.domSequences) ht.objectStore("dom").delete([Lt, Rt]);
-         for (const Rt of pt.domTailChunks) ht.objectStore("domTail").delete(Gt(Lt, Rt));
-         for (const Rt of pt.timelineUuids) ht.objectStore("timeline").delete([Lt, Rt]);
-         await bt(ht)
-       }
-       write(tt, pt) {
-         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : tt => {
-           this.fail(tt)
-         };
-         if (this.failed) return;
-         const Lt = Lt => {
-           try {
-             var Rt;
- ... (4 more removed lines; see GitHub link above)
+           if (Rr) {
+             let rr = "string" == typeof Rr ? Rr : Rr.name;
+             if (rr != xr && (Vr > or.from || 0 == or.from))
+               if (xr = rr, "string" != typeof Rr && Rr.header) mr.appendChild(Rr.header(Rr));
+               else {
+                 mr.appendChild(document.createElement("completion-section")).textContent = rr
+               }
```

#### 32. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L205-L208` → after: `L484-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R484) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L484-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L484-L493) · [Before (L205-L208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L205-L208)

```diff
-         };
-         null === this.db ? this.open().then(Lt, (tt => {
-           this.fail(tt)
-         })) : Lt(this.db)
+           const gr = mr.appendChild(document.createElement("li"));
+           gr.id = Wr + "-" + Vr, gr.setAttribute("role", "option");
+           let Xr = this.optionClass(Zr);
+           Xr && (gr.className = Xr);
+           for (let rr of this.optionContent) {
+             let Wr = rr(Zr, this.view.state, this.view, dr);
+             Wr && gr.appendChild(Wr)
+           }
+         }
+         return or.from && mr.classList.add("cm-completionListIncompleteTop"), or.to < rr.length && mr.classList.add("cm-completionListIncompleteBottom"), mr
```

#### 33. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L210-L211` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L495-L496) · [Before (L210-L211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L210-L211)

```diff
-       fail(tt) {
-         this.failed || (this.failed = !0, console.warn("Session replay can't keep its upload journal; what a closing tab leaves unsent will be lost.", tt), this.dropTails())
+       destroyInfo() {
+         this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
```

#### 34. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L213-L262` → after: `L498-L499`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L498-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L498-L499) · [Before (L213-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L213-L262)

```diff
-       dropTails() {
-         if (null === this.db || 0 === this.tailRecordings.size) return;
-         const tt = tt => {
-           console.warn("Session replay couldn't drop its page recording tails from its upload journal.", tt)
-         };
-         try {
-           const pt = this.db.transaction(["domTail"], "readwrite");
-           for (const tt of this.tailRecordings) pt.objectStore("domTail").delete(Ut(tt));
-           bt(pt).catch(tt)
-         } catch (pt) {
-           tt(pt)
-         }
-       }
-       open() {
-         return this.opening ??= new Promise(((tt, pt) => {
-           const ht = indexedDB.open(Lt.m, 5);
- ... (34 more removed lines; see GitHub link above)
+       destroy() {
+         this.destroyInfo()
```

#### 35. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L276-L278` → after: `L504-L508`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L504-L508)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L504-L508) · [Before (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L276-L278)

```diff
-       return new Blob([Rt.encode(`${JSON.stringify(tt)}\n`), pt], {
-         type: "text/plain"
-       })
+       return or => new Cr(or, rr, Wr)
+     }
+ 
+     function fr(rr) {
+       return 100 * (rr.boost || 0) + (rr.apply ? 10 : 0) + (rr.info ? 5 : 0) + (rr.type ? 1 : 0)
```

#### 36. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L281-L283` → after: `L511-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R511) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L511-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L511-L512) · [Before (L281-L283)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L281-L283)

```diff
-       constructor(tt, pt) {
-         let ht = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now;
-         this.token = tt, this.relay = pt, this.nowMs = ht, this.refused = !1, this.skipUntilMs = 0
+       constructor(rr, Wr, or, mr, xr, Vr) {
+         this.options = rr, this.attrs = Wr, this.tooltip = or, this.timestamp = mr, this.selected = xr, this.disabled = Vr
```

#### 37. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L285-L295` → after: `L514-L534`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L514-L534)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L514-L534) · [Before (L285-L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L285-L295)

```diff
-       async send(tt, pt, ht, Rt, bt) {
-         if (this.goesDirect(pt, ht)) return null;
-         const Ut = At({
-             token: this.token,
-             contentType: ht,
-             target: tt
-           }, pt),
-           Gt = {
-             method: "POST",
-             headers: {
-               "Content-Type": "text/plain"
+       setSelected(rr, Wr) {
+         return rr == this.selected || rr >= this.options.length ? this : new wr(this.options, cr(Wr, rr), this.tooltip, this.timestamp, rr, this.disabled)
+       }
+       static build(rr, Wr, or, mr, xr, Vr) {
+         if (mr && !Vr && rr.some((rr => rr.isPending))) return mr.setDisabled();
+         let Zr = function(rr, Wr) {
+           let or = [],
+             mr = null,
+             xr = null,
+             Vr = rr => {
+               or.push(rr);
+               let {
+                 section: Wr
+               } = rr.completion;
+               if (Wr) {
+                 mr || (mr = []);
+ ... (5 more added lines; see GitHub link above)
```

#### 38. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L297-L307` → after: `L536-L586`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L536-L586)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L536-L586) · [Before (L297-L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L297-L307)

```diff
-             body: Ut,
-             signal: Rt
-           };
-         let et;
-         try {
-           const tt = pt.byteLength <= Lt.d ? await Lt.e.fetch(this.relay.url, Gt, Ut.size, ht) : await fetch(this.relay.url, Gt);
-           if (!tt.ok) throw new Error(`HTTP ${tt.status}`);
-           if (et = await tt.json(), "refused" !== et.outcome && ("forwarded" !== et.outcome || !Number.isInteger(et.status))) throw new Error(`Unexpected relay answer ${JSON.stringify(et)}`)
-         } catch (kt) {
-           if (!0 === (null === bt || void 0 === bt ? void 0 : bt.aborted)) throw kt;
-           return console.warn("Session replay couldn't relay an upload through the part joiner; uploading straight to storage.", kt), this.skipUntilMs = this.nowMs() + 12e4, null
+             Zr = Wr.facet(Lr);
+           for (let nr of rr)
+             if (nr.hasResult()) {
+               let rr = nr.result.getMatch;
+               if (!1 === nr.result.filter)
+                 for (let Wr of nr.result.options) Vr(new Xr(Wr, nr.source, rr ? rr(Wr) : [], 1e9 - or.length));
+               else {
+                 let or, mr = Wr.sliceDoc(nr.from, nr.to),
+                   dr = Zr.filterStrict ? new Kr(mr) : new pr(mr);
+                 for (let Wr of nr.result.options)
+                   if (or = dr.match(Wr.label)) {
+                     let mr = Wr.displayLabel ? rr ? rr(Wr, or.matched) : [] : or.matched,
+                       Zr = or.score + (Wr.boost || 0);
+                     if (Vr(new Xr(Wr, nr.source, mr, Zr)), "object" == typeof Wr.section && "dynamic" === Wr.section.rank) {
+                       let {
+                         name: rr
+ ... (35 more added lines; see GitHub link above)
```

#### 39. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L309` → after: `L588-L592`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R588) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L588-L592)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L588-L592) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L309)

```diff
-         return "refused" === et.outcome ? (console.info(`Session replay's part joiner refused to relay (${et.reason}); uploading straight to storage.`), this.refused = !0, null) : et.status
+         return new wr(Zr, cr(or, dr), {
+           pos: rr.reduce(((rr, Wr) => Wr.hasResult() ? Math.min(rr, Wr.from) : rr), 1e8),
+           create: Jr,
+           above: xr.aboveCursor
+         }, mr ? mr.timestamp : Date.now(), dr, !1)
```

#### 40. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L311-L318` → after: `L594-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R594) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L594-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L594-L598) · [Before (L311-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L311-L318)

```diff
-       beacon(tt, pt, ht, Lt) {
-         if (this.goesDirect(pt, ht)) return null;
-         const Rt = At({
-           token: this.token,
-           contentType: ht,
-           target: tt
-         }, pt);
-         return Lt.sendUploadBeacon(this.relay.url, Rt, Rt.size)
+       map(rr) {
+         return new wr(this.options, this.attrs, {
+           ...this.tooltip,
+           pos: rr.mapPos(this.tooltip.pos)
+         }, this.timestamp, this.selected, this.disabled)
```

#### 41. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L320-L321` → after: `L600-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L600-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L600-L601) · [Before (L320-L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L320-L321)

```diff
-       goesDirect(tt, pt) {
-         return this.refused || this.nowMs() < this.skipUntilMs || tt.byteLength > this.relay.maxBytes || "video/mp4" === pt
+       setDisabled() {
+         return new wr(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
```

#### 42. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L329-L330` → after: `L605-L606`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R605) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L605-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L605-L606) · [Before (L329-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L329-L330)

```diff
-       constructor() {
-         this.relays = new Map
+       constructor(rr, Wr, or) {
+         this.active = rr, this.id = Wr, this.open = or
```

#### 43. `bundles/preprod.bloxd.io/chunks/js/322.js` (Changed code · before: `L332-L334` → after: `L608-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/a49c116b0e0a3b3a3929034125d6db8a642f1720...build/preprod.bloxd.io/u5xdw.1043d2f9#diff-6958addef94c8ffa5d46192703112e3d5d5cd12bc0b2b64874efbeb1662f76b6) · [After (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/preprod.bloxd.io/u5xdw.1043d2f9/bundles/preprod.bloxd.io/chunks/js/322.js#L608-L609) · [Before (L332-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/a49c116b0e0a3b3a3929034125d6db8a642f1720/bundles/preprod.bloxd.io/chunks/js/322.js#L332-L334)

```diff
-       for (tt) {
-         let pt = this.relays.get(tt.recordingId);
-         return void 0 === pt && (pt = Ut(tt.partJoiner), this.relays.set(tt.recordingId, pt)), pt
+       static start() {
+         return new Or(br, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
```
