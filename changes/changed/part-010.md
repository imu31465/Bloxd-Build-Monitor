# Changed — Bundle Modifications Report (Part 010 / 084)

- **Updated at**: `2026-12-24T23:35 JST`
- **Part**: `10 / 84` (**316** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 009](part-009.md) · [Part 011 →](part-011.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/136.js` (teh2lt.de3f7299 → 4rici8.5a649d89 · continued)

- **File**: `bundles/bloxd.io/chunks/js/136.js` (32 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036)

#### 22. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4478-L4479` → after: `L345-L346`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R345) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L345-L346)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L345-L346) · [Before (L4478-L4479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4478-L4479)

```diff
-     function yV(VV, GV) {
-       return VV.index > 0 && new RegExp(`[${GV}]`).test(VV.input[VV.index - 1])
+     function li() {
+       Ri.worldReset(), Wi.worldReset()
```

#### 23. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4483-L4491` → after: `L368-L383`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L368-L383)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L368-L383) · [Before (L4483-L4491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4483-L4491)

```diff
-       return function(VV) {
-         return void 0 !== VV && "function" !== typeof VV
-       }(FV) ? function(VV, GV, FV) {
-         const kV = GV.flags.replace(/[gy]/g, ""),
-           iV = new RegExp(`[^${FV}](?:${GV.source})`, `${kV}g`),
-           lV = [],
-           fV = FV => {
-             const kV = FV.index + FV[0].length;
-             return ("" === FV[0] ? MV(VV, GV, kV) : kV) - 1
+       const ei = Ui => {
+           (0, Ri.c)(ui(), (() => {
+             "inGame" === ui() ? ii.whenSettled(Ui) : Ui()
+           }))
+         },
+         Wi = mi.h.subscribe("appManagerUpdated|gameState", (ui => {
+           if ("inGame" !== ui)
+             for (const Ui of ii.left()) ei(Ui);
+           else ii.entered()
+         }));
+       return {
+         wait: {
+           afterJoin: ei,
+           joining: () => {
+             const Ui = ui();
+             return (0, Ri.g)(Ui) || "inGame" === Ui && !ii.settled
```

#### 24. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4493-L4496` → after: `L385-L398`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R385) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L385-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L385-L398) · [Before (L4493-L4496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4493-L4496)

```diff
-           KV = new RegExp(`(?:${GV.source})`, `${kV}y`).exec(VV);
-         if (KV) {
-           if (lV.push(KV), !GV.global) return lV;
-           iV.lastIndex = fV(KV)
+           idle: Ui
+         },
+         settledIdle: (ii, ui) => {
+           let Ri = null,
+             Wi = !1;
+           return ei((() => {
+             Wi || (Ri = Ui(ii, ui))
+           })), () => {
+             var ii;
+             Wi = !0, null === (ii = Ri) || void 0 === ii || ii()
+           }
+         },
+         stop: () => {
+           mi.h.unsubscribe(Wi)
```

#### 25. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4498-L4505` → after: `L400-L431`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R400) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L400-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L400-L431) · [Before (L4498-L4505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4498-L4505)

```diff
-         for (let yV = iV.exec(VV); yV; yV = iV.exec(VV)) {
-           const FV = MV(VV, GV, yV.index) - yV.index;
-           if (yV[0] = yV[0].slice(FV), yV.index += FV, lV.push(yV), !GV.global) break;
-           iV.lastIndex = fV(yV)
-         }
-         return lV
-       }(VV, GV, FV.notAfter) : function(VV, GV, FV) {
-         const kV = new RegExp(GV.source, `${GV.flags.replace(/[gy]/g,"")}g`),
+       }
+     }
+     const Ii = () => ei.c.get("gameState"),
+       vi = Gi(Wi.j, Ii, li.f),
+       Si = Gi(Wi.l, Ii, li.f),
+       Pi = vi.wait,
+       Di = Si.wait,
+       Zi = Si.settledIdle
+   },
+   39034: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       b: () => li
+     });
+     var ei = Ui(13801),
+       Ri = Ui(39037),
+       Wi = Ui(8195),
+ ... (16 more added lines; see GitHub link above)
```

#### 26. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4507-L4513` → after: `L433-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R433) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L433-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L433-L479) · [Before (L4507-L4513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4507-L4513)

```diff
-         for (let lV = kV.exec(VV); lV; lV = kV.exec(VV))
-           if (!FV || FV(lV)) {
-             if (iV.push(lV), !GV.global) break;
-             "" === lV[0] && (kV.lastIndex = MV(VV, GV, kV.lastIndex))
-           } else kV.lastIndex = MV(VV, GV, lV.index);
-         return iV
-       }(VV, GV, FV)
+         ui.has(Gi) || (ui.add(Gi), Ii.push(...Ri((0, ei.g)(Gi).filter((ii => ii !== Wi)))));
+         const [vi, Si] = null !== (li = [...ei.b].find((ii => {
+           let [, ui] = ii;
+           return ui.includes(Gi)
+         }))) && void 0 !== li ? li : [void 0, []];
+         if (void 0 !== vi && !Ui.has(vi)) {
+           Ui.add(vi);
+           for (const ii of Si) ui.has(ii) || (ui.add(ii), Ii.push(...Ri((0, ei.g)(ii))))
+         }
+         Ii.length > 0 && (0, mi.b)(Ii, ii)
+       }
+     }({
+       ...Ui(39022).e,
+       fetchFile: Ri.c,
+       canPlay: ii => !!Wi.Howler.codecs(ii)
+     })
+ ... (31 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4516-L4520` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L482-L483) · [Before (L4516-L4520)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4516-L4520)

```diff
-     function dV(VV, GV, FV, kV) {
-       let iV = "",
-         lV = 0;
-       for (const fV of IV(VV, GV, FV)) iV += VV.slice(lV, fV.index) + kV(fV), lV = fV.index + fV[0].length;
-       return iV + VV.slice(lV)
+     function Qi(ii) {
+       Di = ii, Yi()
```

#### 28. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4523-L4527` → after: `L486-L487`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L486-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L486-L487) · [Before (L4523-L4527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4523-L4527)

```diff
-     function XV(VV, GV, FV) {
-       const kV = [];
-       let iV = 0;
-       for (const lV of IV(VV, GV, FV)) kV.push(VV.slice(iV, lV.index)), iV = lV.index + lV[0].length;
-       return [...kV, VV.slice(iV)]
+     function zi(ii) {
+       ii !== Zi && (0, ei.q)("audio") && (0, ei.m)("audio", "lava: muffle " + (ii ? "on" : "off")), Zi = ii, Yi()
```

#### 29. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4530-L4532` → after: `L490-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R490) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L490-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L490-L510) · [Before (L4530-L4532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4530-L4532)

```diff
-     function MV(VV, GV, FV) {
-       var kV;
-       return FV + (GV.unicode && (null !== (kV = VV.codePointAt(FV)) && void 0 !== kV ? kV : 0) > 65535 ? 2 : 1)
+     function Yi() {
+       const ii = Zi ? "lava" : Di ? "water" : null;
+       if (ii === Si) return;
+       const {
+         ctx: ui,
+         masterGain: Ui
+       } = Ri.howlerOutput;
+       if (!ui || !Ui) return Si = null, void((0, ei.q)("audio") && (0, ei.m)("audio", `muffle: no audio output yet, not muffled (${null!==ii&&void 0!==ii?ii:"out"})`));
+       Si = ii, null !== Pi && (clearTimeout(Pi), Pi = null), Ii && Ii.context === ui && vi || (Ii = ui.createBiquadFilter(), Ii.type = "lowpass", Ii.Q.value = Wi[null !== ii && void 0 !== ii ? ii : "water"].q, vi = !1);
+       const {
+         frequency: Qi,
+         Q: zi
+       } = Ii, Yi = ui.currentTime;
+       if (Qi.cancelScheduledValues(Yi), ii) {
+         const {
+           hz: Ri,
+ ... (5 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4534-L4538` → after: `L512-L514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L512-L514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L512-L514) · [Before (L4534-L4538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4534-L4538)

```diff
-   },
-   54588: VV => {
-     function GV(VV) {
-       var GV = new Error("Cannot find module '" + VV + "'");
-       throw GV.code = "MODULE_NOT_FOUND", GV
+ 
+     function di() {
+       Di = !1, Zi = !1, Si = null, null !== Pi && (clearTimeout(Pi), Pi = null), si()
```

#### 31. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4540` → after: `L516-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L516-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L516-L532) · [Before (L4540)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4540)

```diff
-     GV.keys = () => [], GV.resolve = GV, GV.id = 54588, VV.exports = GV
+ 
+     function si() {
+       if (Pi = null, !vi || !Ii) return;
+       vi = !1;
+       const {
+         masterGain: ii
+       } = Ri.howlerOutput, ui = Ii.context;
+       ii && ii.context === ui && (ii.connect(ui.destination), Oi(ii, Ii)), Ii.disconnect(), (0, ei.q)("audio") && (0, ei.m)("audio", "muffle: low-pass out of the graph")
+     }
+ 
+     function Oi(ii, ui) {
+       try {
+         ii.disconnect(ui)
+       } catch {}
+     }(0, Ri.whenAudioOutput)((function() {
+       (Di || Zi) && Yi()
+ ... (1 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/136.js` (Changed code · before: `L4542-L4549` → after: `L534-L608`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036R534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0cdf42286e51664aff28504e88873db6904cdbe4f45327213c1357f0fa053036) · [After (L534-L608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/136.js#L534-L608) · [Before (L4542-L4549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/136.js#L4542-L4549)

```diff
-   54533: () => {},
-   54578: () => {},
-   54554: () => {},
-   54596: () => {},
-   54569: () => {},
-   54561: () => {},
-   54551: () => {},
-   54584: () => {}
+   39046: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Wi,
+       d: () => ei
+     });
+     class ei {
+       constructor(ii) {
+         this.multipliers = {}, this._onUpdate = void 0, this._onUpdate = ii
+       }
+       setMultiplierType(ii, ui) {
+         var Ui;
+         this.multipliers[ii] = ui, null === (Ui = this._onUpdate) || void 0 === Ui || Ui.call(this)
+       }
+       removeMultiplier(ii) {
+         var ui;
+         delete this.multipliers[ii], null === (ui = this._onUpdate) || void 0 === ui || ui.call(this)
+ ... (59 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/137.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/137.js` (4 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a)

#### 1. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/137.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/137.js#L2)

```diff
- export const ids = [137];
+ export const ids = [133, 137];
```

#### 2. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L4-L9` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/137.js#L4-L6) · [Before (L4-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/137.js#L4-L9)

```diff
-   10331: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => MV,
-       e: () => LV,
-       i: () => XV,
-       m: () => jV
+   42171: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       recoverAudio: () => li
```

#### 3. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L11-L111` → after: `L8-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L8-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/137.js#L8-L10) · [Before (L11-L111)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/137.js#L11-L111)

```diff
-     var kV = FV(76),
-       iV = FV(7961),
-       lV = FV(2019),
-       fV = FV(7957),
-       KV = FV(10336),
-       yV = FV(1472);
-     const IV = "shaderPackListingView",
-       dV = "shaderPackListingFilterOpen";
- 
-     function XV() {
-       var VV;
-       const [GV, FV] = (0, KV.c)(IV, iV.O[0]);
-       return [null !== (VV = iV.O.find((VV => VV === GV))) && void 0 !== VV ? VV : iV.O[0], FV]
-     }
- 
-     function MV() {
- ... (85 more removed lines; see GitHub link above)
+     var ei = Ui(1153),
+       Ri = Ui(8195),
+       Wi = Ui(7481);
```

#### 4. `bundles/bloxd.io/chunks/js/137.js` (Changed code · before: `L372-L385` → after: `L15-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493aR15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-6a09dfe0684e796645fa89c3590def8efa80891503befbb6eee5cb96f565493a) · [After (L15-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/137.js#L15-L209) · [Before (L372-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/137.js#L372-L385)

```diff
-       return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
-     }
- 
-     function OV(VV, GV) {
-       return `shaderPacks/${VV}/${GV}.json`
-     }
- 
-     function tV(VV, GV, FV, kV) {
-       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
-     }
- 
-     function qV(VV, GV, FV, kV) {
-       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
-     }
+       const Ui = Ri.howlerOutput.ctx;
+       if (!Ui) return;
+       if (null === (ui = mi) || void 0 === ui || ui.abort(), mi = null, "hidden" !== document.visibilityState && ("running" === Ui.state ? (0, Ri.howlerResumed)() : (0, Ri.resumeHowler)(), ii()), "running" === Ui.state) return;
+       const li = new AbortController;
+       mi = li;
+       const Gi = ii => {
+         "running" !== Ui.state ? (0, ei.b)(ii.timeStamp, Ri.resumeHowler) : li.abort()
+       };
+       for (const ei of Wi.c) document.addEventListener(ei, Gi, {
+         capture: !0,
+         signal: li.signal
+       });
+       Ui.addEventListener("statechange", (() => {
+         "running" === Ui.state && li.abort()
+       }), {
+         signal: li.signal
+ ... (179 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/138.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/138.js` (15 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4)

#### 1. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L2` → after: `L3`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R3) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L3)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L3) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L2)

```diff
- export const ids = [138, 202];
+ export const ids = [138];
```

#### 2. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L4-L176` → after: `L5-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R5) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L5-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L5-L14) · [Before (L4-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L4-L176)

```diff
-   44575: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       ShaderPackCategory: () => dG
-     });
-     var kV = FV(76),
-       iV = FV(1979),
-       lV = FV(1565),
-       fV = FV(116),
-       KV = FV(10375),
-       yV = FV(1035),
-       IV = FV(5846),
-       dV = FV(10411),
-       XV = FV(10405),
-       MV = FV(10419),
-       LV = FV(10409),
-       jV = FV(5822),
- ... (157 more removed lines; see GitHub link above)
+   8198: (ii, ui, Ui) => {
+     var ei;
+     ! function() {
+       var Ri = function() {
+         this.init()
+       };
+       Ri.prototype = {
+         init: function() {
+           var ii = this || Wi;
+           return ii._counter = 1e3, ii._html5AudioPool = [], ii.html5PoolSize = 10, ii._codecs = {}, ii._howls = [], ii._muted = !1, ii._volume = 1, ii._canPlayEvent = "canplaythrough", ii._navigator = "undefined" !== typeof window && window.navigator ? window.navigator : null, i … [truncated]
```

#### 3. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L178-L179` → after: `L16-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L16-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L16-L29) · [Before (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L178-L179)

```diff
-         onKeyDown: VV => {
-           "Enter" === VV.key && VV.target === VV.currentTarget && (VV.preventDefault(), fV(GV))
+         volume: function(ii) {
+           var ui = this || Wi;
+           if (ii = parseFloat(ii), ui.ctx || Di(), "undefined" !== typeof ii && ii >= 0 && ii <= 1) {
+             if (ui._volume = ii, ui._muted) return ui;
+             ui.usingWebAudio && ui.masterGain.gain.setValueAtTime(ii, Wi.ctx.currentTime);
+             for (var Ui = 0; Ui < ui._howls.length; Ui++)
+               if (!ui._howls[Ui]._webAudio)
+                 for (var ei = ui._howls[Ui]._getSoundIds(), Ri = 0; Ri < ei.length; Ri++) {
+                   var mi = ui._howls[Ui]._soundById(ei[Ri]);
+                   mi && mi._node && (mi._node.volume = mi._volume * ii)
+                 }
+             return ui
+           }
+           return ui._volume
```

#### 4. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L181-L187` → after: `L31-L40`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L31-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L31-L40) · [Before (L181-L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L181-L187)

```diff
-         children: kV
-       }) : (0, aV.jsx)(UV.LinkPreserveSearch, {
-         to: GV,
-         className: FV,
-         target: "newTab" === iV ? "_blank" : void 0,
-         onClick: () => {
-           "inPlace" === iV && lV()
+         mute: function(ii) {
+           var ui = this || Wi;
+           ui.ctx || Di(), ui._muted = ii, ui.usingWebAudio && ui.masterGain.gain.setValueAtTime(ii ? 0 : ui._volume, Wi.ctx.currentTime);
+           for (var Ui = 0; Ui < ui._howls.length; Ui++)
+             if (!ui._howls[Ui]._webAudio)
+               for (var ei = ui._howls[Ui]._getSoundIds(), Ri = 0; Ri < ei.length; Ri++) {
+                 var mi = ui._howls[Ui]._soundById(ei[Ri]);
+                 mi && mi._node && (mi._node.muted = !!ii || mi._muted)
+               }
+           return ui
```

#### 5. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L189-L434` → after: `L42-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R42) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L42-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L42-L163) · [Before (L189-L434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L189-L434)

```diff
-         children: kV
-       })
-     }
-     var xV = FV(1414),
-       sV = FV.n(xV),
-       NV = FV(8120),
-       zV = FV(1897),
-       bV = FV(10360);
-     const hV = {
-         ready: "shaderPack:statusReady",
-         readyAfterReload: "shaderPack:statusReadyAfterReload",
-         noWebGpu: "shaderPack:statusNoWebGpu",
-         offNoWebGpu: "shaderPack:statusOffNoWebGpu",
-         failed: "shaderPack:statusFailed",
-         failedRecheck: "shaderPack:statusFailedRecheck",
-         wrongApiVersion: "shaderPack:statusWrongApiVersion",
- ... (230 more removed lines; see GitHub link above)
+         stop: function() {
+           for (var ii = this || Wi, ui = 0; ui < ii._howls.length; ui++) ii._howls[ui].stop();
+           return ii
+         },
+         unload: function() {
+           for (var ii = this || Wi, ui = ii._howls.length - 1; ui >= 0; ui--) ii._howls[ui].unload();
+           return ii.usingWebAudio && ii.ctx && "undefined" !== typeof ii.ctx.close && (ii.ctx.close(), ii.ctx = null, Di()), ii
+         },
+         codecs: function(ii) {
+           return (this || Wi)._codecs[ii.replace(/^x-/, "")]
+         },
+         _setup: function() {
+           var ii = this || Wi;
+           if (ii.state = ii.ctx && ii.ctx.state || "suspended", ii._autoSuspend(), !ii.usingWebAudio)
+             if ("undefined" !== typeof Audio) try {
+               "undefined" === typeof(new Audio).oncanplaythrough && (ii._canPlayEvent = "canplay")
+ ... (106 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L436-L445` → after: `L165-L168`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L165-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L165-L168) · [Before (L436-L445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L436-L445)

```diff
-       }), []);
-       const jG = null !== bV && void 0 !== bV ? bV : PV ? null : AV(OV, qV),
-         RG = IG(OV),
-         eG = null !== RG && void 0 !== RG ? RG : CV,
-         gG = {
-           checking: sV,
-           webGpuUsable: uV,
-           changePending: (0, IV.d)(),
-           compiler: JV,
-           t: wV
+       };
+       var Wi = new Ri,
+         mi = function(ii) {
+           ii.src && 0 !== ii.src.length ? this.init(ii) : console.error("An array of source files must be passed with any new Howl.")
```

#### 7. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L447-L492` → after: `L170-L293`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R170) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L170-L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L170-L293) · [Before (L447-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L447-L492)

```diff
-       return (0, aV.jsxs)("div", {
-         className: "ShaderPackCategory SettingsMenuRightInner",
-         children: [(0, aV.jsx)("div", {
-           className: "ShaderPackIntro",
-           children: wV("shaderPack:intro")
-         }), (0, aV.jsx)(mV, {
-           value: jG,
-           onChange: function(VV) {
-             const GV = AV(OV, qV);
-             VV !== GV && ("custom" === VV && null === CV || (0, kG.reportAnalyticsClick)({
-               id: KG[VV],
-               value: GV
-             }), "custom" !== VV ? function(VV) {
-               if ("low" === VV && cV) return LG("low", (async () => {
-                 if (!await (0, dV.switchShaderPack)(null, JV)) return void dG(wV("shaderPack:saveFailed"));
-                 (0, RV.noteShaderPackPresetV2BackToArm)();
- ... (30 more removed lines; see GitHub link above)
+       mi.prototype = {
+         init: function(ii) {
+           var ui = this;
+           return Wi.ctx || Di(), ui._autoplay = ii.autoplay || !1, ui._format = "string" !== typeof ii.format ? ii.format : [ii.format], ui._html5 = ii.html5 || !1, ui._muted = ii.mute || !1, ui._loop = ii.loop || !1, ui._pool = ii.pool || 5, ui._preload = "boolean" !== typeof ii … [truncated]
+             method: ii.xhr && ii.xhr.method ? ii.xhr.method : "GET",
+             headers: ii.xhr && ii.xhr.headers ? ii.xhr.headers : null,
+             withCredentials: !(!ii.xhr || !ii.xhr.withCredentials) && ii.xhr.withCredentials
+           }, ui._duration = 0, ui._state = "unloaded", ui._sounds = [], ui._endTimers = {}, ui._queue = [], ui._playLock = !1, ui._onend = ii.onend ? [{
+             fn: ii.onend
+           }] : [], ui._onfade = ii.onfade ? [{
+             fn: ii.onfade
+           }] : [], ui._onload = ii.onload ? [{
+             fn: ii.onload
+           }] : [], ui._onloaderror = ii.onloaderror ? [{
+             fn: ii.onloaderror
+           }] : [], ui._onplayerror = ii.onplayerror ? [{
+ ... (108 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L494-L719` → after: `L295-L396`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R295) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L295-L396)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L295-L396) · [Before (L494-L719)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L494-L719)

```diff
-               } else dG(wV("shaderPack:saveFailed"))
-             })) : oV(eV.N))
-           },
-           busy: PV || QV,
-           presetsDisabled: sV || !0 !== uV,
-           lowOffered: cV,
-           onlyNone: zV,
-           ownPackName: null !== (GV = null === eG || void 0 === eG ? void 0 : eG.manifest.name) && void 0 !== GV ? GV : null,
-           t: wV
-         }), zV ? (0, aV.jsx)("div", {
-           className: "SettingsBoxWarning",
-           children: wV(null !== OV ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
-         }) : !1 === uV && !TV(jG, OV, cV) && (0, aV.jsx)("div", {
-           className: "SettingsBoxWarning",
-           children: wV(ZV ? "shaderPack:needsWebGpuDisabledUntilRestart" : WV ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
-         }), null !== VG && (0, aV.jsxs)("div", {
- ... (210 more removed lines; see GitHub link above)
+               };
+               "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA" === Xi.src && (Xi.src = Ui._src, Xi.load());
+               var Yi = window && window.ejecta || !Xi.readyState && Wi._navigator.isCocoonJS;
+               if (Xi.readyState >= 3 || Yi) zi();
+               else {
+                 Ui._playLock = !0, Ui._state = "loading";
+                 var di = function() {
+                   Ui._state = "loaded", zi(), Xi.removeEventListener(Wi._canPlayEvent, di, !1)
+                 };
+                 Xi.addEventListener(Wi._canPlayEvent, di, !1), Ui._clearTimer(li._id)
+               }
+             }
+             return li._id
+           }
+           Ui._ended(li)
+         },
+ ... (86 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L845-L933` → after: `L635-L636`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R635) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L635-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L635-L636) · [Before (L845-L933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L845-L933)

```diff
- 
-     function gV(VV, GV) {
-       return VV.withFeatures.includes(GV) ? "with" : VV.withoutFeatures.includes(GV) ? "without" : null
-     }
- 
-     function YV(VV) {
-       return null === VV ? "with" : "with" === VV ? "without" : null
-     }
- 
-     function wV(VV) {
-       return "with" === VV ? "only" : null === VV ? "include" : void 0
-     }
- 
-     function oV(VV, GV) {
-       const FV = gV(VV, GV),
-         kV = VV => VV.filter((VV => VV !== GV));
- ... (73 more removed lines; see GitHub link above)
+       var li = function(ii) {
+         this._parent = ii, this.init()
```

#### 10. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L935-L1056` → after: `L638-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R638) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L638-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L638-L669) · [Before (L935-L1056)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L935-L1056)

```diff
- 
-     function uV(VV) {
-       return Math.round(100 * Math.max(0, 1 - 1 / VV))
-     }
- 
-     function rV(VV, GV, FV, iV) {
-       const lV = [];
-       VV.isBanned && lV.push({
-         tone: "warning",
-         text: iV("shaderPackListing:ownerBanned"),
-         detail: null
-       });
-       const {
-         pending: fV
-       } = VV;
-       if (null === VV.brokenError || fV && !fV.error || lV.push({
- ... (106 more removed lines; see GitHub link above)
+       li.prototype = {
+         init: function() {
+           var ii = this,
+             ui = ii._parent;
+           return ii._muted = ui._muted, ii._loop = ui._loop, ii._volume = ui._volume, ii._rate = ui._rate, ii._seek = 0, ii._paused = !0, ii._ended = !0, ii._sprite = "__default", ii._id = ++Wi._counter, ui._sounds.push(ii), ii.create(), ii
+         },
+         create: function() {
+           var ii = this,
+             ui = ii._parent,
+             Ui = Wi._muted || ii._muted || ii._parent._muted ? 0 : ii._volume;
+           return ui._webAudio ? (ii._node = "undefined" === typeof Wi.ctx.createGain ? Wi.ctx.createGainNode() : Wi.ctx.createGain(), ii._node.gain.setValueAtTime(Ui, Wi.ctx.currentTime), ii._node.paused = !0, ii._node.connect(Wi.masterGain)) : Wi.noAudio || (ii._node = Wi._obtai … [truncated]
+         },
+         reset: function() {
+           var ii = this,
+             ui = ii._parent;
+           return ii._muted = ui._muted, ii._loop = ui._loop, ii._volume = ui._volume, ii._rate = ui._rate, ii._seek = 0, ii._rateSeek = 0, ii._paused = !0, ii._ended = !0, ii._sprite = "__default", ii._id = ++Wi._counter, ii
+ ... (16 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1058-L1102` → after: `L671-L695`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L671-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L671-L695) · [Before (L1058-L1102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L1058-L1102)

```diff
-       }(lV);
-       if (!fV) return null;
-       let yV = !1;
-       fV.lost.then((() => {
-         yV = !0
-       }));
-       try {
-         const FV = await Promise.all(GV.validationModules.map((GV => async function(VV, GV, FV) {
-           GV.pushErrorScope("validation");
-           const kV = GV.createShaderModule({
-               code: FV.code
-             }),
-             iV = GV.popErrorScope(),
-             {
-               messages: lV
-             } = await kV.getCompilationInfo(),
- ... (29 more removed lines; see GitHub link above)
+       };
+       var Gi = {},
+         Ii = function(ii) {
+           var ui = ii._src;
+           if (Gi[ui]) return ii._duration = Gi[ui].duration, void Pi(ii);
+           if (/^data:[^;]+;base64,/.test(ui)) {
+             for (var Ui = atob(ui.split(",")[1]), ei = new Uint8Array(Ui.length), Ri = 0; Ri < Ui.length; ++Ri) ei[Ri] = Ui.charCodeAt(Ri);
+             Si(ei.buffer, ii)
+           } else {
+             var Wi = new XMLHttpRequest;
+             Wi.open(ii._xhr.method, ui, !0), Wi.withCredentials = ii._xhr.withCredentials, Wi.responseType = "arraybuffer", ii._xhr.headers && Object.keys(ii._xhr.headers).forEach((function(ui) {
+               Wi.setRequestHeader(ui, ii._xhr.headers[ui])
+             })), Wi.onload = function() {
+               var ui = (Wi.status + "")[0];
+               "0" === ui || "2" === ui || "3" === ui ? Si(Wi.response, ii) : ii._emit("loaderror", null, "Failed loading audio file with status: " + Wi.status + ".")
+             }, Wi.onerror = function() {
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1147-L1149` → after: `L698-L705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R698) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L698-L705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L698-L705) · [Before (L1147-L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L1147-L1149)

```diff
-         large: {
-           width: 1920,
-           height: 1080
+         Si = function(ii, ui) {
+           var Ui = function() {
+               ui._emit("loaderror", null, "Decoding audio data failed.")
+             },
+             ei = function(ii) {
+               ii && ui._sounds.length > 0 ? (Gi[ui._src] = ii, Pi(ui, ii)) : Ui()
+             };
+           "undefined" !== typeof Promise && 1 === Wi.ctx.decodeAudioData.length ? Wi.ctx.decodeAudioData(ii).then(ei).catch(Ui) : Wi.ctx.decodeAudioData(ii, ei, Ui)
```

#### 13. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1151-L1153` → after: `L707-L733`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L707-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L707-L733) · [Before (L1151-L1153)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L1151-L1153)

```diff
-         thumb: {
-           width: 640,
-           height: 360
+         Pi = function(ii, ui) {
+           ui && !ii._duration && (ii._duration = ui.duration), 0 === Object.keys(ii._sprite).length && (ii._sprite = {
+             __default: [0, 1e3 * ii._duration]
+           }), "loaded" !== ii._state && (ii._state = "loaded", ii._emit("load"), ii._loadQueue())
+         },
+         Di = function() {
+           if (Wi.usingWebAudio) {
+             try {
+               "undefined" !== typeof AudioContext ? Wi.ctx = new AudioContext : "undefined" !== typeof webkitAudioContext ? Wi.ctx = new webkitAudioContext : Wi.usingWebAudio = !1
+             } catch (Ri) {
+               Wi.usingWebAudio = !1
+             }
+             Wi.ctx || (Wi.usingWebAudio = !1);
+             var ii = /iP(hone|od|ad)/.test(Wi._navigator && Wi._navigator.platform),
+               ui = Wi._navigator && Wi._navigator.appVersion.match(/OS (\d+)_(\d+)_?(\d+)?/),
+               Ui = ui ? parseInt(ui[1], 10) : null;
+ ... (11 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1155-L1192` → after: `L735-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L735-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L735-L737) · [Before (L1155-L1192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L1155-L1192)

```diff
-       },
-       lV = ["popular", "updated", "newest"],
-       fV = 3,
-       KV = 32,
-       yV = 300;
- 
-     function IV(VV, GV) {
-       return VV.slice(0, GV).replace(/[\uD800-\uDBFF]$/, "")
-     }
-     const dV = 64,
-       XV = 512,
-       MV = 18e5;
- 
-     function LV(VV) {
-       const GV = VV,
-         FV = null === GV || void 0 === GV ? void 0 : GV.files;
- ... (22 more removed lines; see GitHub link above)
+       }.apply(ui, [])) || (ii.exports = ei), ui.Howler = Wi, ui.Howl = mi, "undefined" !== typeof Ui.g ? (Ui.g.HowlerGlobal = Ri, Ui.g.Howler = Wi, Ui.g.Howl = mi, Ui.g.Sound = li) : "undefined" !== typeof window && (window.HowlerGlobal = Ri, window.Howler = Wi, window.Howl = mi, … [truncated]
+     }(),
+     function() {
```

#### 15. `bundles/bloxd.io/chunks/js/138.js` (Changed code · before: `L1194-L1207` → after: `L739-L893`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-8a5a9cae7ca8b1d6f113ef92e0ed2af1dcf6a16a1132b935cc22133e5b471aa4) · [After (L739-L893)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/138.js#L739-L893) · [Before (L1194-L1207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/138.js#L1194-L1207)

```diff
-       return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
-     }
- 
-     function OV(VV, GV) {
-       return `shaderPacks/${VV}/${GV}.json`
-     }
- 
-     function tV(VV, GV, FV, kV) {
-       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
-     }
- 
-     function qV(VV, GV, FV, kV) {
-       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
-     }
+       HowlerGlobal.prototype._pos = [0, 0, 0], HowlerGlobal.prototype._orientation = [0, 0, -1, 0, 1, 0], HowlerGlobal.prototype.stereo = function(ii) {
+         var ui = this;
+         if (!ui.ctx || !ui.ctx.listener) return ui;
+         for (var Ui = ui._howls.length - 1; Ui >= 0; Ui--) ui._howls[Ui].stereo(ii);
+         return ui
+       }, HowlerGlobal.prototype.pos = function(ii, ui, Ui) {
+         var ei = this;
+         return ei.ctx && ei.ctx.listener ? (ui = "number" !== typeof ui ? ei._pos[1] : ui, Ui = "number" !== typeof Ui ? ei._pos[2] : Ui, "number" !== typeof ii ? ei._pos : (ei._pos = [ii, ui, Ui], "undefined" !== typeof ei.ctx.listener.positionX ? (ei.ctx.listener.positionX.setT … [truncated]
+       }, HowlerGlobal.prototype.orientation = function(ii, ui, Ui, ei, Ri, Wi) {
+         var mi = this;
+         if (!mi.ctx || !mi.ctx.listener) return mi;
+         var li = mi._orientation;
+         return ui = "number" !== typeof ui ? li[1] : ui, Ui = "number" !== typeof Ui ? li[2] : Ui, ei = "number" !== typeof ei ? li[3] : ei, Ri = "number" !== typeof Ri ? li[4] : Ri, Wi = "number" !== typeof Wi ? li[5] : Wi, "number" !== typeof ii ? li : (mi._orientation = [ii, u … [truncated]
+       }, Howl.prototype.init = (ii = Howl.prototype.init, function(ui) {
+         var Ui = this;
+         return Ui._orientation = ui.orientation || [1, 0, 0], Ui._stereo = ui.stereo || null, Ui._pos = ui.pos || null, Ui._pannerAttr = {
+ ... (139 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/139.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/139.js` (39 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28)

#### 1. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L4-L7` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L4-L6) · [Before (L4-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L4-L7)

```diff
-   43874: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => LV,
-       installListedShaderPack: () => MV
+   9918: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => bu
```

#### 2. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L9-L27` → after: `L8-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L8-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L8-L203) · [Before (L9-L27)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L9-L27)

```diff
-     var kV = FV(7961),
-       iV = FV(8124),
-       lV = FV(1572),
-       fV = FV(10375),
-       KV = FV(8120),
-       yV = FV(5846),
-       IV = FV(5860),
-       dV = FV(10411),
-       XV = FV(10405);
-     async function MV(VV) {
-       const GV = await (0, fV.loadPageShaderPackCompiler)();
-       if (null === GV) return {
-         kind: "failed",
-         reason: "compiler"
-       };
-       const FV = await LV(VV, GV);
- ... (3 more removed lines; see GitHub link above)
+     Ui(8242);
+     var ei = Ui(80),
+       Ri = Ui(2020),
+       Wi = Ui(1470),
+       mi = Ui(1845),
+       li = Ui(1956),
+       Gi = Ui(1939),
+       Ii = Ui(1390),
+       vi = Ui(1397),
+       Si = Ui(1148),
+       Pi = Ui(9925),
+       Di = Ui(9929),
+       Zi = Ui(8225),
+       Xi = Ui(9941),
+       Qi = (Ui(9931), Ui(9952)),
+       zi = Ui(2013),
+ ... (180 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L30-L31` → after: `L206-L372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L206-L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L206-L372) · [Before (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L30-L31)

```diff
-     async function LV(VV, GV) {
-       const FV = await async function(VV) {
+     var yi = Ui(10188);
+ 
+     function Ki() {}
+     const ci = (0, ei.memo)((function(ii) {
+       let {
+         game: ui,
+         assets: Ui,
+         review: ei,
+         footer: Ri
+       } = ii;
+       const {
+         t: li
+       } = (0, Wi.H)(), {
+         schematicId: Gi,
+         items: Ii
+       } = ui, [{
+ ... (151 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L33-L34` → after: `L374-L376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L374-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L374-L376) · [Before (L33-L34)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L33-L34)

```diff
-           packId: GV,
-           sourceHash: FV
+           game: ui,
+           assets: Ui,
+           loadMoreOfGame: ei
```

#### 5. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L36-L47` → after: `L378-L533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L378-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L378-L533) · [Before (L36-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L36-L47)

```diff
-         try {
-           const VV = await fetch(`${lV.clientSideServerUrls.s3Url}/${(0,kV.U)(GV,FV)}`, {
-             headers: {
-               Accept: "application/json"
-             }
-           });
-           if (!VV.ok) return console.error(`Failed to download shader pack ${GV} (${VV.status})`), null;
-           const iV = await VV.json();
-           return "object" !== typeof iV || null === iV ? (console.error(`Shader pack ${GV}'s source isn't an object`), null) : iV
-         } catch (iV) {
-           return console.error(`Failed to download shader pack ${GV}`, iV), null
-         }
+         const {
+           t: Ri
+         } = (0, Wi.H)(), [mi, li] = xi("creatorMonetise:onSaleFailed"), {
+           schematicId: Ii,
+           more: vi
+         } = ui;
+         return (0, qi.jsx)(ci, {
+           game: ui,
+           assets: Ui,
+           footer: null !== vi && (0, qi.jsx)(Gi.e, {
+             className: "StudioMonetiseProductsMore",
+             loading: mi,
+             onClick: () => {
+               li(ei(Ii, vi.from))
+             },
+             children: Ri("creatorMonetise:onSaleMoreOfGame", {
+ ... (140 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L49-L51` → after: `L535-L628`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L535-L628)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L535-L628) · [Before (L49-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L49-L51)

```diff
-       if (null === FV) return {
-         kind: "failed",
-         reason: "download"
+       return (0, qi.jsxs)(qi.Fragment, {
+         children: [(0, qi.jsxs)(Yi.e, {
+           level: 2,
+           surface: "panel",
+           as: "section",
+           className: "StudioMonetiseOnboarding",
+           children: [(0, qi.jsx)(Gi.I, {}), (0, qi.jsxs)("header", {
+             className: "StudioMonetiseHero",
+             children: [(0, qi.jsx)("span", {
+               className: "StudioMonetiseHeroIcon",
+               children: (0, qi.jsx)(mi.e, {
+                 name: "sparkle"
+               })
+             }), (0, qi.jsx)("h1", {
+               className: "StudioMonetiseHeroTitle",
+               children: Ui ? li("creatorMonetise:onboardingTitle") : (0, Zi.l)(li, ui)
+ ... (78 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L54-L55` → after: `L735-L790`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R735) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L735-L790)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L735-L790) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L54-L55)

```diff
-         apiVersion: fV,
-         keepCircleShadows: yV
+         milestones: Ri,
+         rolledOver: Wi,
+         barPosition: mi
+       } = ii, li = Ri.length - 1, Gi = Math.max(0, li - (Ui - 1)), Ii = 0 === Gi ? 0 : Ri[Gi - 1].payoutUsd, vi = 0 === Gi ? 0 : Ri[Gi - 1].barSuperGems, Si = Ui + ei, Pi = [];
+       for (let Ti = Gi, qi = Ii; Pi.length < Si; Ti++) {
+         var Di, Zi;
+         const ii = Ti < Ri.length ? Ri[Ti] : null;
+         qi = null !== (Di = null === ii || void 0 === ii ? void 0 : ii.payoutUsd) && void 0 !== Di ? Di : Qu(qi);
+         const ui = Ti < li ? "reached" : Ti === li ? "next" : "ahead",
+           ei = Math.max(0, Pi.length + 1 - Ui);
+         Pi.push({
+           usd: qi,
+           barSuperGems: null !== (Zi = null === ii || void 0 === ii ? void 0 : ii.barSuperGems) && void 0 !== Zi ? Zi : zu(qi),
+           state: ui,
+           distance: ei
+         })
+ ... (40 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L57-L74` → after: `L792-L799`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R792) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L792-L799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L792-L799) · [Before (L57-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L57-L74)

```diff
-       if (!(0, KV.h)(fV)) return {
-         kind: "failed",
-         reason: "apiVersion"
-       };
-       const IV = (0, iV.u)(FV.files);
-       if ("string" === typeof IV) return console.error(`A listed shader pack breaks the pack rules: ${IV}`), {
-         kind: "failed",
-         reason: "invalid"
-       };
-       const MV = await (0, XV.h)(GV, IV);
-       if (!1 === (null === MV || void 0 === MV ? void 0 : MV.ok)) return {
-         kind: "failed",
-         reason: "errors"
-       };
-       const LV = {
-         manifest: (0, kV.r)(VV, {
- ... (2 more removed lines; see GitHub link above)
+       const {
+         t: Ui
+       } = (0, Wi.H)(), ei = function(ii) {
+         return null !== ii.priceSuperGems && ii.barSuperGems < ii.priceSuperGems ? ii.priceSuperGems : null
+       }(ui);
+       return (0, qi.jsxs)("span", {
+         className: wi()("CreatorPayoutLineCount", {
+           CreatorPayoutLineCountLost: null !== ei && ui.barSuperGems <= 0
```

#### 9. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L76` → after: `L801-L944`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R801) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L801-L944)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L801-L944) · [Before (L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L76)

```diff
-         files: IV
+         children: [(0, qi.jsx)(Ci.k, {}), null !== ei && (0, qi.jsx)("s", {
+           className: "CreatorPayoutLineStruck",
+           children: ei.toLocaleString()
+         }), ui.barSuperGems.toLocaleString(), null !== ui.reason && (0, qi.jsx)("span", {
+           className: "CreatorPayoutLineReason",
+           children: Ui(`creatorPayout:reason_${ui.reason}`)
+         })]
+       })
+     }
+ 
+     function ru(ii, ui) {
+       var Ui, ei;
+       switch (ui.kind) {
+         case "adjustment":
+           return null !== (Ui = ui.note) && void 0 !== Ui ? Ui : ii("creatorPayout:lineAdjustment");
+         case "superGemSale":
+ ... (128 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L78-L82` → after: `L946-L1078`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R946) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L946-L1078)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L946-L1078) · [Before (L78-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L78-L82)

```diff
-       return {
-         kind: "loaded",
-         stored: (0, dV.toStoredShaderPack)(LV, MV, {
-           packId: VV.packId,
-           sourceHash: VV.sourceHash
+     const Fu = (0, ei.memo)((function(ii) {
+       let {
+         usd: ui,
+         barSuperGems: Ui,
+         state: Ri,
+         leftPercent: li,
+         distance: Gi
+       } = ii;
+       const {
+         t: Ii
+       } = (0, Wi.H)(), vi = (0, ei.useRef)(null), Si = "next" === Ri;
+       return (0, yu.e)(vi, Si), (0, qi.jsxs)("li", {
+         ref: vi,
+         className: wi()("CreatorPayoutTrackMilestone", `CreatorPayoutTrackMilestone_${Ri}`, Gi > 0 && `CreatorPayoutTrackMilestone_far${Gi}`),
+         style: {
+           left: `${li}%`
+ ... (117 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L84` → after: `L1080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1080) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1080) · [Before (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L84)

```diff
-       }
+       })
```

#### 12. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L86-L115` → after: `L1082-L1259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1082-L1259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1082-L1259) · [Before (L86-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L86-L115)

```diff
-   },
-   54410: (VV, GV, FV) => {
-     FV.d(GV, {
-       followListingUpdates: () => jV
-     });
-     var kV = FV(162),
-       iV = FV(21),
-       lV = FV(2019),
-       fV = FV(1475),
-       KV = FV(10375),
-       yV = FV(8120),
-       IV = FV(5846),
-       dV = FV(43874),
-       XV = FV(10411),
-       MV = FV(10419);
-     const LV = ["apiVersion", "invalid", "errors"];
- ... (14 more removed lines; see GitHub link above)
+ 
+     function au(ii) {
+       let {
+         progress: ui,
+         joined: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, Wi.H)(), Ri = tu(ui, (0, Si.n)(Ii.s) ? ou : cu), {
+         fill: li,
+         unlockedUsd: vi
+       } = Ri;
+       return (0, qi.jsxs)(qi.Fragment, {
+         children: [(0, qi.jsx)(xu, {
+           track: Ri
+         }), Ui && (0, qi.jsxs)("div", {
+ ... (162 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L117-L147` → after: `L1261-L1264`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1261-L1264)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1261-L1264) · [Before (L117-L147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L117-L147)

```diff
-             sourceHash: iV,
-             name: lV,
-             ownerName: fV,
-             description: KV
-           } = FV;
-           return iV !== GV.sourceHash && iV !== GV.rejectedSourceHash ? {
-             kind: "update",
-             sourceHash: iV,
-             name: lV,
-             ownerName: fV,
-             description: KV
-           } : lV !== VV.manifest.name || fV !== VV.manifest.author || (KV || null) !== (null !== (kV = VV.manifest.description) && void 0 !== kV ? kV : null) ? {
-             kind: "rename",
-             name: lV,
-             ownerName: fV,
-             description: KV
- ... (15 more removed lines; see GitHub link above)
+             userContext: Ui,
+             isUserContextUpdating: Ri
+           } = (0, vi.d)(), [Wi, mi] = (0, Vi.h)((async () => {
+             const ii = await (0, Xi.i)(Ui, null);
```

#### 14. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L174-L178` → after: `L1267-L1304`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1267) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1267-L1304)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1267-L1304) · [Before (L174-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L174-L178)

```diff
-               listing: {
-                 ...GV,
-                 rejectedSourceHash: iV
-               }
-             } : void 0
+               games: Hi([], ii.items)
+             }
+           }), [Ui], ii && !Ri, "Failed to load the creator product review queue", {
+             keepOnReload: () => !0
+           }), [li, Gi] = xi("creatorMonetise:queueFailed");
+           return {
+             state: Wi,
+             loadingMore: li,
+             loadMore: ii => {
+               Gi((0, Xi.i)(Ui, ii).then((ii => {
+                 mi((ui => ({
+                   items: [...ui.items, ...ii.items],
+                   cursor: ii.cursor,
+                   games: Hi(ui.games, ii.items)
+                 })))
+               })))
+ ... (22 more added lines; see GitHub link above)
```

#### 15. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L180-L182` → after: `L1306-L1373`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1306) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1306-L1373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1306-L1373) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L180-L182)

```diff
-         }
-       }(VV, GV, RV, gV);
-       return void 0 === YV || (await (0, XV.replaceShaderPack)(VV, YV, gV) ? (null !== YV && YV.files === VV.files || (0, IV.f)(), !0) : (console.warn("Didn't apply the shader pack listing's update: the stored pack changed or couldn't be written"), JSON.stringify(await (0, MV.i)( … [truncated]
+         }(ai, (0, ei.useCallback)((ii => {
+           Ji(ii), wi()
+         }), [Ji, wi])),
+         [Li, Ci] = (0, ei.useState)(!1);
+       if (!Li && "loaded" === Bi.state.status && Bi.state.data.games.length > 0 && Ci(!0), "loading" === zi.kind || ai && "loading" === Bi.state.status || Fi) return (0, qi.jsx)("div", {
+         className: "StudioPage",
+         children: (0, qi.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, qi.jsx)(li.e, {})
+         })
+       });
+       if ("error" === zi.kind) return (0, qi.jsx)("div", {
+         className: "StudioPage",
+         children: (0, qi.jsx)("div", {
+           className: "StudioPageMessage AnimFadeIn",
+           children: ii("creatorMonetise:failedToLoad")
+ ... (52 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L185` → after: `L1376`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1376) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1376) · [Before (L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L185)

```diff
-   10405: (VV, GV, FV) => {
+   9757: (ii, ui, Ui) => {
```

#### 17. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L191-L197` → after: `L1382-L1435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1382) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1382-L1435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1382-L1435) · [Before (L191-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L191-L197)

```diff
-     var kV = FV(5868),
-       iV = FV(10409),
-       lV = FV(10411),
-       fV = FV(10393),
-       KV = FV(817);
-     const yV = 100,
-       IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     var ei = Ui(80);
+ 
+     function Ri(ii, ui, Ui, Ri) {
+       let {
+         keepOnReload: Wi,
+         keepOnFailedReload: mi = !1
+       } = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : {};
+       const [li, Gi] = (0, ei.useState)({
+         status: "loading"
+       });
+       (0, ei.useEffect)((() => {
+         if (!Ui) return;
+         let ui = !1;
+         return Gi((ii => "loaded" === ii.status && !0 === (null === Wi || void 0 === Wi ? void 0 : Wi(ii.data)) ? ii : {
+           status: "loading"
+         })), ii().then((ii => {
+ ... (38 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L200-L210` → after: `L1438-L1669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1438) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1438-L1669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1438-L1669) · [Before (L200-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L200-L210)

```diff
-       var GV;
-       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
-         kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
-       return kV ? {
-         forWarnings: kV,
-         errors: FV,
-         warnings: []
-       } : {
-         forWarnings: kV,
-         errors: VV.errors,
-         warnings: FV
+       let {
+         children: ui,
+         className: Ui,
+         padDefaultFocus: Ri = !1,
+         onScrolledToEnd: Gi
+       } = ii;
+       const Ii = (0, ei.useRef)(null),
+         {
+           after: vi
+         } = (0, mi.e)(Ii, "y");
+       return (0, ei.useEffect)((() => {
+         vi || null === Gi || void 0 === Gi || Gi()
+       }), [vi, Gi]), (0, li.jsx)("div", {
+         ref: Ii,
+         className: Wi()("ScrollToEndText", Ui, {
+           ScrollToEndTextMoreBelow: vi
+ ... (216 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L214-L230` → after: `L1694-L1699`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1694) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1694-L1699)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1694-L1699) · [Before (L214-L230)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L214-L230)

```diff
-     function XV(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
-       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
-     }
-     async function MV(VV, GV, FV, iV) {
-       if (GV.errors.length > 0) return jV(VV, GV.errors, GV);
-       const lV = await
-       function(VV) {
-         return (0, KV.b)(VV, "validate the shader pack")
-       }(iV);
-       if (!lV) return null;
-       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
-       const fV = await async function(VV) {
-         try {
-           return await VV.requestDevice()
-         } catch (GV) {
- ... (1 more removed lines; see GitHub link above)
+     function mi(ii) {
+       const ui = Math.abs(ii),
+         Ui = ii < 0 ? "-" : "";
+       for (const {
+           threshold: ei,
+           suffix: Ri
```

#### 20. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L232-L262` → after: `L1701-L1713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1701) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1701-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1701-L1713) · [Before (L232-L262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L232-L262)

```diff
-       }(lV);
-       if (!fV) return null;
-       let yV = !1;
-       fV.lost.then((() => {
-         yV = !0
-       }));
-       try {
-         const FV = await Promise.all(GV.validationModules.map((GV => async function(VV, GV, FV) {
-           GV.pushErrorScope("validation");
-           const kV = GV.createShaderModule({
-               code: FV.code
-             }),
-             iV = GV.popErrorScope(),
-             {
-               messages: lV
-             } = await kV.getCompilationInfo(),
- ... (15 more removed lines; see GitHub link above)
+         of Wi)
+         if (ui >= ei) {
+           const ii = ui / ei;
+           if (ii >= 1e3) return `${Ui}${ui.toExponential(2).replace("e+","e")}`;
+           let Wi;
+           return Wi = ii >= 100 ? Math.floor(ii).toString() : ii >= 10 ? ii.toFixed(1).replace(/\.0$/, "") : ii.toFixed(2).replace(/\.?0+$/, ""), `${Ui}${Wi}${Ri}`
+         } return `${Ui}${ui}`
+     }
+   },
+   8201: (ii, ui, Ui) => {
+     function ei(ii) {
+       return {
+         notAfter: ii
```

#### 21. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L265-L279` → after: `L1716-L1739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1716) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1716-L1739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1716-L1739) · [Before (L265-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L265-L279)

```diff
-     async function LV(VV, GV) {
-       var FV, kV;
-       let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
-       if (!(0, lV.shaderPackNeedsCheck)(VV, GV) || (0, lV.isOtherApiVersion)(VV) || null !== (FV = VV.validation) && void 0 !== FV && FV.failedInGame) return VV;
-       const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
-       if (!IV) return VV;
-       const dV = !1 === (null === (kV = VV.validation) || void 0 === kV ? void 0 : kV.ok) && !VV.validation.fromRecheck,
-         XV = {
-           ...VV,
-           validation: dV ? IV : {
-             ...IV,
-             fromRecheck: !0
-           }
-         };
-       return await (0, lV.replaceShaderPack)(VV, XV, GV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), XV
+     Ui.d(ui, {
+       c: () => Gi,
+       d: () => Ii,
+       h: () => li,
+       j: () => ei,
+       l: () => Ri,
+       p: () => Wi,
+       r: () => mi,
+       u: () => vi,
+       y: () => Si
+     });
+     const Ri = ei("\\w$."),
+       Wi = ei("\\w.,");
+ 
+     function mi(ii) {
+       return ui => Gi(ui, ii)
+ ... (8 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L284-L289` → after: `L1890-L1895`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1890) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1890-L1895)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1890-L1895) · [Before (L284-L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L284-L289)

```diff
-         headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
-         ok: 0 === GV.length,
-         errors: GV.slice(0, yV),
-         moreErrors: Math.max(0, GV.length - yV),
-         offInStrict: FV.offInStrict,
-         warnings: FV.warnings
+         window: {
+           from: Wi,
+           to: mi
+         },
+         atStep: Ii.filter(vi),
+         elsewhere: Si
```

#### 23. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L293` → after: `L1918`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1918) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1918)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1918) · [Before (L293)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L293)

```diff
-   7961: (VV, GV, FV) => {
+   9783: (ii, ui, Ui) => {
```

#### 24. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L295` → after: `L1920`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1920) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1920)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1920) · [Before (L295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L295)

```diff
-       A: () => iV,
+       C: () => ti,
```

#### 25. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L297-L301` → after: `L1922-L1924`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1922) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1922-L1924)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1922-L1924) · [Before (L297-L301)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L297-L301)

```diff
-       H: () => lV,
-       J: () => KV,
-       K: () => fV,
-       O: () => kV,
-       S: () => MV,
+       I: () => di,
+       M: () => Oi,
+       Q: () => Yi,
```

#### 26. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L305` → after: `L1927-L1928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1927-L1928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1927-L1928) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L305)

```diff
-       Y: () => IV,
+       W: () => Di,
+       d: () => Zi,
```

#### 27. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L307` → after: `L1930-L1931`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1930-L1931)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1930-L1931) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L307)

```diff
-       i: () => gV,
+       f: () => mi,
+       j: () => Xi,
```

#### 28. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L309` → after: `L1933`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1933) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1933)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1933) · [Before (L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L309)

```diff
-       n: () => LV,
+       o: () => vi,
```

#### 29. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L311-L312` → after: `L1935`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1935) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1935)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1935) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L311-L312)

```diff
-       r: () => jV,
-       v: () => qV,
+       u: () => Ri,
```

#### 30. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L315-L333` → after: `L1938-L1949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1938) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1938-L1949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1938-L1949) · [Before (L315-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L315-L333)

```diff
-     const kV = ["forest", "desert", "water", "night", "cave"];
-     const iV = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       lV = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     var ei = Ui(8201);
+     const Ri = 2e3,
+       Wi = 2e4;
+ 
+     function mi(ii) {
+       return ii.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
+     }
+ 
+     function li(ii) {
+       return ii.replace(/\$/g, "\\$")
+     }
+     const Gi = /[.!?](?=\s|\*|_|$)|\n|$/g;
```

#### 31. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L336` → after: `L1952-L1954`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1952-L1954)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1952-L1954) · [Before (L336)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L336)

```diff
-       return VV.slice(0, GV).replace(/[\uD800-\uDBFF]$/, "")
+       Gi.lastIndex = ui;
+       const Ui = Gi.exec(ii);
+       return Ui.index + Ui[0].length
```

#### 32. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L343-L345` → after: `L1958`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1958) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1958)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1958) · [Before (L343-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L343-L345)

```diff
-       const GV = VV,
-         FV = null === GV || void 0 === GV ? void 0 : GV.files;
-       return "number" === typeof(null === GV || void 0 === GV ? void 0 : GV.apiVersion) && "string" === typeof GV.name && (null === GV.author || "string" === typeof GV.author) && (void 0 === GV.keepCircleShadows || "boolean" === typeof GV.keepCircleShadows) && "object" === typeof … [truncated]
+       return (0, ei.y)(ii, /\s+/g, (0, ei.r)(".!?")).flatMap((ii => ii.split("\n")))
```

#### 33. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L349-L355` → after: `L1962-L1975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1962) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1962-L1975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1962-L1975) · [Before (L349-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L349-L355)

```diff
-       return {
-         apiVersion: GV.apiVersion,
-         name: VV.name,
-         author: VV.ownerName,
-         description: VV.description || null,
-         keepCircleShadows: !0 === GV.keepCircleShadows
-       }
+       let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ui;
+       const ei = [...ii.matchAll(/[.!?](?!\d)(?=\s|$)/g)].map((ii => ii.index)),
+         Ri = ei.filter((ii => ii < ui)),
+         Wi = ei.find((ii => ii >= Ui));
+       return [0 === Ri.length ? 0 : Ri.at(-1) + 1, void 0 === Wi ? ii.length : Wi + 1]
+     }
+ 
+     function Pi(ii, ui) {
+       const Ui = ii.charCodeAt(ui - 1);
+       return ii.slice(0, ui > 0 && ui < ii.length && Ui >= 55296 && Ui <= 56319 ? ui - 1 : ui)
+     }
+ 
+     function Di(ii, ui) {
+       return `${ui}${ii.replace(/\\/g,"\\\\").split(ui).join(`\\${ui}`)}${ui}`
```

#### 34. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L361` → after: `L1979`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1979) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1979)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1979) · [Before (L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L361)

```diff
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
+       return ii.charAt(0).toUpperCase() + ii.slice(1)
```

#### 35. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L367-L368` → after: `L1983-L1987`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1983) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1983-L1987)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1983-L1987) · [Before (L367-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L367-L368)

```diff
-       var GV;
-       return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
+       return Math.round(ii).toLocaleString("en-US")
+     }
+ 
+     function Qi(ii) {
+       return ii.replace(/([a-z\d])([A-Z])/g, "$1 $2").toLowerCase().split(/[^a-z\d]+/).filter((ii => "" !== ii))
```

#### 36. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L372` → after: `L1992`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1992) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1992) · [Before (L372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L372)

```diff
-       return `shaderPacks/${VV}/${GV}.json`
+       return Qi(ii).filter((ii => ii.length >= zi && !/\d/.test(ii))).map((ii => `${ii} ${ui}`))
```

#### 37. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L375-L376` → after: `L1995-L1996`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1995) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1995-L1996)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1995-L1996) · [Before (L375-L376)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L375-L376)

```diff
-     function tV(VV, GV, FV, kV) {
-       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
+     function di(ii) {
+       return ii.split(/[\s:_]+/).filter((ii => "" !== ii)).map(mi).join("[`:_\\s]+")
```

#### 38. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L379-L380` → after: `L1999-L2033`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R1999) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L1999-L2033)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L1999-L2033) · [Before (L379-L380)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L379-L380)

```diff
-     function qV(VV, GV, FV, kV) {
-       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
+     function si(ii) {
+       return Qi(ii.split(".").pop())
+     }
+ 
+     function Oi(ii) {
+       return ii.replace(/([a-z0-9])([A-Z])/g, "$1 $2").toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim()
+     }
+ 
+     function ti(ii) {
+       let ui = null;
+       return () => {
+         const Ui = ui ??= ii();
+         return Ui.catch((() => {
+           ui === Ui && (ui = null)
+         })), Ui
+       }
+ ... (19 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/139.js` (Changed code · before: `L382` → after: `L2035-L2085`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28R2035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-0a74309c92fc1a4f1d62d630022a49e0cee6b3b0e9a9f44b6354321d756dbe28) · [After (L2035-L2085)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/139.js#L2035-L2085) · [Before (L382)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/139.js#L382)

```diff
-   }
+ 
+     function Gi(ii, ui) {
+       const Ui = new Map,
+         ei = new Map;
+       ii.forEach((ii => {
+         Ui.set(ii, 0), ei.set(ii, [])
+       })), ui.forEach((ii => {
+         var ui, Ri;
+         Ui.set(ii.toKey, (null !== (ui = Ui.get(ii.toKey)) && void 0 !== ui ? ui : 0) + 1), null === (Ri = ei.get(ii.fromKey)) || void 0 === Ri || Ri.push(ii.toKey)
+       }));
+       const Ri = ii.filter((ii => 0 === Ui.get(ii))),
+         Wi = [];
+       for (let li = 0; li < Ri.length; li++) {
+         var mi;
+         const ii = Ri[li];
+         Wi.push(ii), null === (mi = ei.get(ii)) || void 0 === mi || mi.forEach((ii => {
+ ... (35 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/140.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/140.js` (23 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846)

#### 1. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L4` → after: `L4-L11`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4-L11)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4-L11) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L4)

```diff
-   54408: (VV, GV, FV) => {
+   54835: ii => {
+     function ui(ii) {
+       var ui = new Error("Cannot find module '" + ii + "'");
+       throw ui.code = "MODULE_NOT_FOUND", ui
+     }
+     ui.keys = () => [], ui.resolve = ui, ui.id = 54835, ii.exports = ui
+   },
+   54903: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L6` → after: `L13-L14`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R13) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L13-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L13-L14) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L6)

```diff
-       startHarnessShaderPack: () => XV
+       c: () => ei,
+       f: () => Ri
```

#### 3. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L8-L79` → after: `L16-L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R16) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L16-L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L16-L19) · [Before (L8-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L8-L79)

```diff
-     var kV = FV(7961),
-       iV = FV(8124),
-       lV = FV(5888),
-       fV = FV(10375),
-       KV = FV(8120),
-       yV = FV(42096),
-       IV = FV(10393),
-       dV = FV(10405);
-     async function XV(VV, GV) {
-       const {
-         stored: FV,
-         info: XV
-       } = await async function(VV, GV) {
-         const FV = await async function(VV) {
-           const GV = await fetch(VV);
-           if (!GV.ok) throw new Error(`Couldn't fetch the shader pack at ${VV}: HTTP ${GV.status}`);
- ... (56 more removed lines; see GitHub link above)
+     const ei = "Sends one question to the AI",
+       Ri = {
+         title: ei,
+         "data-asks-ai": !0
```

#### 4. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L90` → after: `L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L22) · [Before (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L90)

```diff
-   10405: (VV, GV, FV) => {
+   54812: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L92-L94` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L24) · [Before (L92-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L92-L94)

```diff
-       b: () => dV,
-       e: () => LV,
-       h: () => XV
+       d: () => ei
```

#### 6. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L96-L102` → after: `L26-L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R26) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L26-L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L26-L35) · [Before (L96-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L96-L102)

```diff
-     var kV = FV(5868),
-       iV = FV(10409),
-       lV = FV(10411),
-       fV = FV(10393),
-       KV = FV(817);
-     const yV = 100,
-       IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+     const ei = String.raw`
+ 	/** The ID of the player running the code.
+ 	 *
+ 	 * Lobby code usually has nobody running it, so this is null.
+ 	 */
+ 	declare const myId: string | null
+ 	/** The position of the code block or press to code board */
+ 	declare const thisPos: [number, number, number]
+ 	/** The owner of the current custom lobby */
+ 	declare const lobbyOwnerId: string | null
```

#### 7. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L104-L117` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L37-L41) · [Before (L104-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L104-L117)

```diff
-     function dV(VV) {
-       var GV;
-       const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
-         kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
-       return kV ? {
-         forWarnings: kV,
-         errors: FV,
-         warnings: []
-       } : {
-         forWarnings: kV,
-         errors: VV.errors,
-         warnings: FV
-       }
-     }
+ 	interface Console {
+ 		/** Log a message to chat. */
+ 		log(message: any): void
+ 	}
+ 	declare const console: Console
```

#### 8. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L119-L185` → after: `L43-L1871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L43-L1871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L43-L1871) · [Before (L119-L185)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L119-L185)

```diff
-     function XV(VV, GV, FV) {
-       let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
-       return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
-     }
-     async function MV(VV, GV, FV, iV) {
-       if (GV.errors.length > 0) return jV(VV, GV.errors, GV);
-       const lV = await
-       function(VV) {
-         return (0, KV.b)(VV, "validate the shader pack")
-       }(iV);
-       if (!lV) return null;
-       if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
-       const fV = await async function(VV) {
-         try {
-           return await VV.requestDevice()
-         } catch (GV) {
- ... (51 more removed lines; see GitHub link above)
+ 	interface GameApi {
+ 		/** The ID of the player running the code.
+ 		 *
+ 		 * Lobby code usually has nobody running it, so this is null.
+ 		 */
+ 		myId: string | null
+ 		/** The position of the code block or press to code board */
+ 		thisPos: [number, number, number]
+ 		/** The owner of the current custom lobby */
+ 		lobbyOwnerId: string | null
+ 		/**
+  * Get position of a player / entity.
+  * @param entityId
+  */
+ getPosition(entityId: EntityId): Pos
+ /**
+ ... (1813 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L187` → after: `L1873-L4452`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R1873) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L1873-L4452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L1873-L4452) · [Before (L187)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L187)

```diff
-     function jV(VV, GV, FV) {
+ calcExplosionForce(eId: EntityId, explosionType: ExplosionType, knockbackFactor: number, explosionRadius: number, explosionPos: number[], ignoreProjectiles: boolean): { force: Pos; forceFrac: number; }
+ /**
+  * Add a custom killfeed message to the killfeed
+  * @param killer - The entity ID or a custom name and colour for the killer
+  * @param victim - The entity ID or a custom name and colour for the victim
+  * @param withItem - The item used
+  */
+ addCustomKillfeedMessage(killer: { eId: EntityId } | { name: string; colour: string }, victim: { eId: EntityId } | { name: string; colour: string }, withItem: string): void
+ /**
+  * Get the position of a player's target block and the block adjacent to it (e.g. where a block would be placed)
+  *
+  *
+  * Note: This position is a tick ahead of the client's block target info (noa.targetedBlock),
+  * since the client updates the blocktarget before the entities tick (and since it uses the renderposition of the camera)
+  *
+  * This normally doesn't matter but if you are client predicting something based on noa.targetedBlock
+ ... (2564 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L189-L194` → after: `L4454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4454) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4454) · [Before (L189-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L189-L194)

```diff
-         headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
-         ok: 0 === GV.length,
-         errors: GV.slice(0, yV),
-         moreErrors: Math.max(0, GV.length - yV),
-         offInStrict: FV.offInStrict,
-         warnings: FV.warnings
+         notAfter: ii
```

#### 11. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L200-L212` → after: `L4458-L4461`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4458-L4461)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4458-L4461) · [Before (L200-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L200-L212)

```diff
-       A: () => iV,
-       E: () => tV,
-       H: () => lV,
-       J: () => KV,
-       K: () => fV,
-       O: () => kV,
-       S: () => MV,
-       T: () => dV,
-       U: () => OV,
-       V: () => XV,
-       Y: () => IV,
-       e: () => RV,
-       i: () => gV,
+       c: () => Gi,
+       d: () => Ii,
+       h: () => li,
+       j: () => ei,
```

#### 12. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L214-L215` → after: `L4463`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4463)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4463) · [Before (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L214-L215)

```diff
-       n: () => LV,
-       q: () => oV,
+       p: () => Wi,
```

#### 13. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L217` → after: `L4465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4465) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4465) · [Before (L217)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L217)

```diff
-       v: () => qV,
+       u: () => vi,
```

#### 14. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L220-L238` → after: `L4468-L4469`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4468-L4469)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4468-L4469) · [Before (L220-L238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L220-L238)

```diff
-     const kV = ["forest", "desert", "water", "night", "cave"];
-     const iV = {
-         full: {
-           width: 3840,
-           height: 2160
-         },
-         large: {
-           width: 1920,
-           height: 1080
-         },
-         thumb: {
-           width: 640,
-           height: 360
-         }
-       },
-       lV = ["popular", "updated", "newest"],
- ... (3 more removed lines; see GitHub link above)
+     const Ri = ei("\\w$."),
+       Wi = ei("\\w.,");
```

#### 15. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L240-L241` → after: `L4471-L4472`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4471) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4471-L4472)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4471-L4472) · [Before (L240-L241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L240-L241)

```diff
-     function IV(VV, GV) {
-       return VV.slice(0, GV).replace(/[\uD800-\uDBFF]$/, "")
+     function mi(ii) {
+       return ui => Gi(ui, ii)
```

#### 16. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L248-L250` → after: `L4476`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4476)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4476) · [Before (L248-L250)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L248-L250)

```diff
-       const GV = VV,
-         FV = null === GV || void 0 === GV ? void 0 : GV.files;
-       return "number" === typeof(null === GV || void 0 === GV ? void 0 : GV.apiVersion) && "string" === typeof GV.name && (null === GV.author || "string" === typeof GV.author) && (void 0 === GV.keepCircleShadows || "boolean" === typeof GV.keepCircleShadows) && "object" === typeof … [truncated]
+       return ui => !ii.test(ui.input.slice(0, ui.index))
```

#### 17. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L254-L260` → after: `L4480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4480) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4480) · [Before (L254-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L254-L260)

```diff
-       return {
-         apiVersion: GV.apiVersion,
-         name: VV.name,
-         author: VV.ownerName,
-         description: VV.description || null,
-         keepCircleShadows: !0 === GV.keepCircleShadows
-       }
+       return ii.index > 0 && new RegExp(`[${ui}]`).test(ii.input[ii.index - 1])
```

#### 18. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L265-L266` → after: `L4483-L4514`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4483) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4483-L4514)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4483-L4514) · [Before (L265-L266)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L265-L266)

```diff
-     function gV(VV) {
-       return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
+     function Ii(ii, ui, Ui) {
+       return function(ii) {
+         return void 0 !== ii && "function" !== typeof ii
+       }(Ui) ? function(ii, ui, Ui) {
+         const ei = ui.flags.replace(/[gy]/g, ""),
+           Ri = new RegExp(`[^${Ui}](?:${ui.source})`, `${ei}g`),
+           Wi = [],
+           mi = Ui => {
+             const ei = Ui.index + Ui[0].length;
+             return ("" === Ui[0] ? Pi(ii, ui, ei) : ei) - 1
+           },
+           li = new RegExp(`(?:${ui.source})`, `${ei}y`).exec(ii);
+         if (li) {
+           if (Wi.push(li), !ui.global) return Wi;
+           Ri.lastIndex = mi(li)
+         }
+ ... (16 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L271-L273` → after: `L4517-L4521`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4517) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4517-L4521)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4517-L4521) · [Before (L271-L273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L271-L273)

```diff
-     function oV(VV) {
-       var GV;
-       return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
+     function vi(ii, ui, Ui, ei) {
+       let Ri = "",
+         Wi = 0;
+       for (const mi of Ii(ii, ui, Ui)) Ri += ii.slice(Wi, mi.index) + ei(mi), Wi = mi.index + mi[0].length;
+       return Ri + ii.slice(Wi)
```

#### 20. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L276-L277` → after: `L4524-L4528`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4524) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4524-L4528)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4524-L4528) · [Before (L276-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L276-L277)

```diff
-     function OV(VV, GV) {
-       return `shaderPacks/${VV}/${GV}.json`
+     function Si(ii, ui, Ui) {
+       const ei = [];
+       let Ri = 0;
+       for (const Wi of Ii(ii, ui, Ui)) ei.push(ii.slice(Ri, Wi.index)), Ri = Wi.index + Wi[0].length;
+       return [...ei, ii.slice(Ri)]
```

#### 21. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L280-L281` → after: `L4531-L4533`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4531) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4531-L4533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4531-L4533) · [Before (L280-L281)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L280-L281)

```diff
-     function tV(VV, GV, FV, kV) {
-       return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
+     function Pi(ii, ui, Ui) {
+       var ei;
+       return Ui + (ui.unicode && (null !== (ei = ii.codePointAt(Ui)) && void 0 !== ei ? ei : 0) > 65535 ? 2 : 1)
```

#### 22. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L283-L285` → after: `L4535-L4539`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4535-L4539)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4535-L4539) · [Before (L283-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L283-L285)

```diff
- 
-     function qV(VV, GV, FV, kV) {
-       return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
+   },
+   54879: ii => {
+     function ui(ii) {
+       var ui = new Error("Cannot find module '" + ii + "'");
+       throw ui.code = "MODULE_NOT_FOUND", ui
```

#### 23. `bundles/bloxd.io/chunks/js/140.js` (Changed code · before: `L287` → after: `L4541-L4550`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846R4541) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e9508f25de47ef3fbde5a6916b64991b1dacf2aea30d1d3abb26e276626b6846) · [After (L4541-L4550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/140.js#L4541-L4550) · [Before (L287)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/140.js#L287)

```diff
-   }
+     ui.keys = () => [], ui.resolve = ui, ui.id = 54879, ii.exports = ui
+   },
+   54833: () => {},
+   54868: () => {},
+   54853: () => {},
+   54888: () => {},
+   54864: () => {},
+   54861: () => {},
+   54844: () => {},
+   54871: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/141.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/141.js` (11 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5)

#### 1. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L4)

```diff
-   7969: (VV, GV, FV) => {
+   10554: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L9-L14` → after: `L8-L9`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L8-L9)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L8-L9) · [Before (L9-L14)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L9-L14)

```diff
-       h: () => dV,
-       l: () => gV,
-       o: () => LV,
-       r: () => eV,
-       v: () => XV,
-       y: () => MV
+       g: () => Si,
+       h: () => Zi
```

#### 3. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L16-L81` → after: `L11-L20`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L11-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L11-L20) · [Before (L16-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L16-L81)

```diff
-     var kV = FV(76),
-       iV = FV(7972),
-       lV = FV(2019),
-       fV = FV(4854),
-       KV = FV(1472);
-     const yV = {
-         kind: "loading"
-       },
-       IV = "own";
-     const dV = new class {
-       constructor() {
-         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
-       }
-       getState() {
-         return this.states
-       }
- ... (50 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(8217),
+       Wi = Ui(1996),
+       mi = Ui(8208),
+       li = Ui(10562),
+       Gi = Ui(1397);
+     const Ii = "shaderPackListingView",
+       vi = "shaderPackListingFilterOpen";
+ 
+     function Si() {
```

#### 4. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L83-L85` → after: `L22-L36`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R22) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L22-L36)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L22-L36) · [Before (L83-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L83-L85)

```diff
-       let {
-         refresh: FV = !1
-       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const [ui, Ui] = (0, li.e)(Ii, Ri.Q[0]);
+       return [null !== (ii = Ri.Q.find((ii => ii === ui))) && void 0 !== ii ? ii : Ri.Q[0], Ui]
+     }
+ 
+     function Pi() {
+       (0, ei.useEffect)((() => () => {
+         window.location.pathname.startsWith(mi.Z) || (0, mi.l)()
+       }), [])
+     }
+ 
+     function Di() {
+       return (0, li.e)(vi, !1)
+     }
+ 
+     function Zi() {
```

#### 5. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L89` → after: `L40-L47`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R40) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L40-L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L40-L47) · [Before (L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L89)

```diff
-       } = (0, KV.e)(), XV = null !== VV && void 0 !== VV ? VV : IV, MV = (0, fV.d)(dV);
+       } = (0, Gi.d)(), [Ui, Ri] = (0, ei.useState)(null), mi = (0, ei.useRef)(new Set);
+ 
+       function li(ii, ui) {
+         Ri((Ui => {
+           const ei = new Set(Ui);
+           return ui ? ei.add(ii) : ei.delete(ii), ei
+         }))
+       }
```

#### 6. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L91-L110` → after: `L49-L56`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R49) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L49-L56)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L49-L56) · [Before (L91-L110)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L91-L110)

```diff
-         lV || dV.load(iV, XV, FV)
-       }), [iV, lV, XV, FV]), null !== (GV = MV.get(XV)) && void 0 !== GV ? GV : yV
-     }
- 
-     function MV(VV, GV) {
-       const FV = XV();
-       return GV || !VV ? GV : "loaded" === FV.kind ? null !== FV.status.tab : null
-     }
-     const LV = iV.e ? {
-       icon: "file-lines",
-       labelKey: "creatorMonetise:accept",
-       lineKey: "creatorMonetise:acceptLine"
-     } : {
-       icon: "sparkle",
-       labelKey: "creatorMonetise:enableButton",
-       lineKey: "creatorMonetise:enableLine"
- ... (4 more removed lines; see GitHub link above)
+         if (ui) return;
+         let Ui = !1;
+         return Wi.d.getFavouriteShaderPacks(ii).then((ii => {
+           Ui || Ri(new Set(ii))
+         })).catch((ii => {
+           console.error("Failed to get favourite shader packs", ii), Ui || Ri(new Set)
+         })), () => {
+           Ui = !0
```

#### 7. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L112-L123` → after: `L58-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L58-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L58-L68) · [Before (L112-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L112-L123)

```diff
-         prefetch(VV) {
-           const GV = {
-             userContext: VV,
-             response: this.fetch(VV)
-           };
-           this.prefetched = GV;
-           const FV = () => {
-             this.prefetched === GV && (this.prefetched = null)
-           };
-           return GV.response.then((VV => {
-             "ok" !== VV.outcome && FV()
-           }), FV), FV
+       }), [ii, ui]), {
+         isFavourite: ii => null === Ui ? null : Ui.has(ii),
+         toggle: function(ui) {
+           if (null === Ui || mi.current.has(ui)) return;
+           mi.current.add(ui);
+           const ei = !Ui.has(ui);
+           li(ui, ei), (ei ? Wi.d.favouriteShaderPack(ii, ui) : Wi.d.unfavouriteShaderPack(ii, ui)).catch((ii => {
+             console.error("Failed to change a favourite shader pack", ii), li(ui, !ei)
+           })).finally((() => {
+             mi.current.delete(ui)
+           }))
```

#### 8. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L125-L131` → after: `L70-L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R70) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L70-L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L70-L259) · [Before (L125-L131)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L125-L131)

```diff
-         load(VV) {
-           const GV = this.prefetched;
-           return this.prefetched = null, (null === GV || void 0 === GV ? void 0 : GV.userContext) === VV ? GV.response : this.fetch(VV)
-         }
-         fetch(VV) {
-           const GV = lV.e.makeSocialApiRequest("/social/creator-monetisation/agreement", VV, {}, {
-             retries: 2
+       }
+     }
+   },
+   8208: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       D: () => Yi,
+       E: () => ji,
+       H: () => Si,
+       L: () => Vi,
+       N: () => Qi,
+       R: () => oi,
+       V: () => Ki,
+       Z: () => mi,
+       _: () => ci,
+       b: () => Gi,
+       cb: () => Ii,
+ ... (174 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L133-L163` → after: `L261-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L261-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L261-L279) · [Before (L133-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L133-L163)

```diff
-           return GV.catch((VV => {
-             console.error("Failed to load the creator agreement", VV)
-           })), GV
-         }
-       },
-       RV = ["accountLogin", "creatorRank"];
- 
-     function eV(VV, GV) {
-       const {
-         userContext: FV
-       } = (0, KV.e)(), lV = null !== VV.agreement ? 0 : RV.filter((GV => !VV.requirements[GV])).length, fV = GV && 0 === lV;
-       return (0, kV.useEffect)((() => {
-         if (fV && iV.e) return jV.prefetch(FV)
-       }), [fV, FV]), {
-         unmetCount: lV,
-         canAccept: fV
- ... (15 more removed lines; see GitHub link above)
+         Wi.push({
+           tone: "info",
+           text: li,
+           detail: null
+         })
+       }
+       return ii.listed || Wi.push({
+         tone: "info",
+         text: Ri("shaderPackListing:ownerUnlisted"),
+         detail: null
+       }), Wi
+     }
+ 
+     function oi(ii) {
+       return Math.max(1, Math.round(ii / 1024))
+     }
+ ... (3 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L166-L323` → after: `L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L282) · [Before (L166-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L166-L323)

```diff
-   7967: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => AV
-     });
-     var kV = FV(2054),
-       iV = FV(76),
-       lV = FV(1565),
-       fV = FV(1472),
-       KV = FV(1463),
-       yV = FV(2910),
-       IV = FV(2043),
-       dV = FV(1988),
-       XV = FV(1455),
-       MV = FV(1422),
-       LV = FV(1979),
-       jV = FV(5393),
- ... (142 more removed lines; see GitHub link above)
+   10562: (ii, ui, Ui) => {
```

#### 11. `bundles/bloxd.io/chunks/js/141.js` (Changed code · before: `L327` → after: `L286-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5R286) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-acdf9ffef1f2e0b65bf2e0d0b16fece1b822a2d043e8ad466f01f48fa6d334b5) · [After (L286-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/141.js#L286-L385) · [Before (L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/141.js#L327)

```diff
-     const kV = !0
+     var ei = Ui(80),
+       Ri = Ui(45);
+ 
+     function Wi(ii, ui) {
+       var Ui;
+       const [Wi, mi] = (0, ei.useState)(null !== (Ui = Ri.i.getItem(ii)) && void 0 !== Ui ? Ui : ui);
+       return [Wi, ui => {
+         Ri.i.setItem(ii, ui), mi(ui)
+       }]
+     }
+   },
+   8217: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       C: () => Ri,
+       G: () => ti,
+       K: () => Wi,
+ ... (84 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/142.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/142.js` (30 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0)

#### 1. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L2)

```diff
- export const ids = [142];
+ export const ids = [142, 204];
```

#### 2. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L4-L6` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L4-L6) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L4-L6)

```diff
-   7988: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => MV
+   44547: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       ShaderPackCategory: () => Pu
```

#### 3. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L8-L16` → after: `L8-L70`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L8-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L8-L70) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L8-L16)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(1897),
-       fV = FV(1988),
-       KV = FV(5241),
-       yV = FV(862),
-       IV = FV(5179),
-       dV = FV(6555),
-       XV = FV(1444);
+     var ei = Ui(80),
+       Ri = Ui(1939),
+       Wi = Ui(1470),
+       mi = Ui(121),
+       li = Ui(10607),
+       Gi = Ui(1017),
+       Ii = Ui(6157),
+       vi = Ui(10652),
+       Si = Ui(10641),
+       Pi = Ui(10660),
+       Di = Ui(10646),
+       Zi = Ui(6131),
+       Xi = Ui(6167),
+       Qi = Ui(8208),
+       zi = Ui(10669),
+       Yi = Ui(10690),
+ ... (47 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L20` → after: `L74-L81`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R74) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L74-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L74-L81) · [Before (L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L20)

```diff
-         game: GV
+         value: ui,
+         onChange: Ui,
+         busy: ei,
+         presetsDisabled: Ri,
+         lowOffered: Wi = !1,
+         onlyNone: mi,
+         ownPackName: li,
+         t: Gi
```

#### 5. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L22-L32` → after: `L83-L96`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R83) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L83-L96)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L83-L96) · [Before (L22-L32)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L22-L32)

```diff
-       const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         kV = (0, IV.h)(GV, FV),
-         MV = (0, KV.g)(kV),
-         LV = void 0 !== MV.blurhash;
-       return (0, XV.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
-           loaderType: "Secondary"
-         }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
-           className: iV()("SchematicImage", dV.h, {
-             SchematicImageFadeIn: MV.fadeIn && !LV
+       const Ii = Ti.map((ii => {
+         const ui = ni[ii];
+         return {
+           value: ii,
+           label: (0, ji.jsxs)(ji.Fragment, {
+             children: [(0, ji.jsx)("span", {
+               className: "ShaderPackChoiceTitle",
+               children: Gi(ui.title)
+             }), (0, ji.jsx)("span", {
+               className: "ShaderPackChoiceSubtitle",
+               children: "custom" === ii && null !== li ? (0, si.i)(Gi, "shaderPack:customSubtitlePack", {
+                 name: li
+               }) : Gi(ui.subtitle)
+             })]
```

#### 6. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L34-L43` → after: `L98-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R98) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L98-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L98-L106) · [Before (L34-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L34-L43)

```diff
-           style: (0, dV.g)(MV),
-           children: (0, XV.jsx)(dV.d, {
-             image: MV
-           })
-         }), MV.failed && (0, XV.jsx)("div", {
-           className: "SchematicImageError",
-           children: (0, XV.jsx)(lV.e, {
-             name: "face-dizzy"
-           })
-         })]
+           disabled: ei || mi && "none" !== ii || (0, Di.isShaderPackPreset)(ii) && Ri && !("low" === ii && Wi)
+         }
+       }));
+       return (0, ji.jsx)(di.e, {
+         className: "ShaderPackChoices",
+         options: Ii,
+         value: ui,
+         onChange: Ui,
+         ariaLabel: Gi("settingsMenu:shaderPack")
```

#### 7. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L46-L72` → after: `L109-L125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L109-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L109-L125) · [Before (L46-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L46-L72)

```diff
-   },
-   7979: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => TV
-     });
-     FV(7981);
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(481),
-       KV = FV(1387),
-       yV = FV(786),
-       IV = FV(1565),
-       dV = FV(1472),
-       XV = FV(2019),
-       MV = FV(7988),
- ... (11 more removed lines; see GitHub link above)
+     var Hi = Ui(10598),
+       Ei = Ui(2020),
+       fi = Ui(2013),
+       Ni = Ui(22),
+       yi = Ui(2616),
+       Ki = Ui(2190),
+       ci = Ui(1329),
+       oi = Ui(1347),
+       Fi = Ui(135),
+       xi = Ui(10469);
+ 
+     function ai() {
+       const {
+         gameState: ii
+       } = (0, Ni.j)(["gameState"]);
+       return "landingPage" === ii || "studio" === ii ? "inPlace" : mi.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
+ ... (1 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L77-L81` → after: `L230-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R230) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L230-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L230-L240) · [Before (L77-L81)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L77-L81)

```diff
-       } = (0, IV.D)(), GV = (0, eV.useNavigatePreserveSearch)(), FV = (0, oV.i)(), iV = (0, kV.useMemo)((() => [...wV.c].sort(((GV, kV) => {
-         var iV, lV;
-         const fV = (null !== (iV = (0, oV.d)(kV, FV)) && void 0 !== iV ? iV : 0) - (null !== (lV = (0, oV.d)(GV, FV)) && void 0 !== lV ? lV : 0);
-         return 0 !== fV ? fV : (0, tV.n)(GV, VV).localeCompare((0, tV.n)(kV, VV))
-       }))), [FV, VV]);
+       } = ii;
+       const Ii = function(ii, ui, Ui, ei, Ri) {
+           const Wi = (0, vi.storedPackOutcome)(ii, Ri);
+           return "none" === Wi.kind ? "noCompiler" === Wi.reason ? ui ? "checking" : "noCompiler" : "presetOff" === Wi.reason ? (0, vi.shaderPackNeedsCheck)(ii, Ri) ? ri(ui, Ui) : "failedRecheck" : "otherApiVersion" === Wi.reason ? "wrongApiVersion" : "failed" : (0, Oi.x)() ? "ha … [truncated]
+         }(ei, Ri, Wi, mi, li),
+         Pi = "failed" === Ii || "failedRecheck" === Ii,
+         Di = Pi || "wrongApiVersion" === Ii || "noCompiler" === Ii,
+         Zi = "ready" === Ii || "readyAfterReload" === Ii,
+         Xi = Zi ? ei.validation.offInStrict : [],
+         Qi = Pi ? (0, Si.c)(ei.validation) : null,
+         zi = null !== (ui = null === Qi || void 0 === Qi ? void 0 : Qi.warnings) && void 0 !== ui ? ui : Zi && null !== (Ui = ei.validation.warnings) && void 0 !== Ui ? Ui : [];
```

#### 9. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L83-L117` → after: `L242-L268`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L242-L268)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L242-L268) · [Before (L83-L117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L83-L117)

```diff
-         children: [(0, qV.jsx)("div", {
-           className: "StudioPageHeader",
-           children: (0, qV.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: VV("studio:firstPartyGames")
-           })
-         }), (0, qV.jsx)(jV.b, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
-             header: VV("general:game")
-           }, {
-             key: "ccu",
-             header: VV("studio:metricCcu")
-           }],
-           rows: iV,
- ... (19 more removed lines; see GitHub link above)
+         children: [(0, ji.jsxs)("div", {
+           className: wi()("ShaderPackStatus", {
+             Ready: "ready" === Ii,
+             Failed: Di
+           }),
+           children: ["ready" === Ii && (0, ji.jsx)(Li.e, {
+             name: "circle-check"
+           }), Di && (0, ji.jsx)(Li.e, {
+             name: "triangle-exclamation"
+           }), "harnessBuild" === Ii ? (0, Oi.g)() : Gi(Uu(Ii, ei, !0 === (null === Qi || void 0 === Qi ? void 0 : Qi.forWarnings)), {
+             packVersion: String(ei.manifest.apiVersion),
+             version: String(Bi.c)
+           })]
+         }), Qi && (0, ji.jsx)(Ci.e, {
+           diagnostics: Qi.errors,
+           more: ei.validation.moreErrors,
+ ... (11 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L122-L123` → after: `L273-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L273-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L273-L276) · [Before (L122-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L122-L123)

```diff
-     function TV() {
-       const {
+     function Ru(ii) {
+       let {
+         webGpuUsable: ui,
+         changePending: Ui,
```

#### 11. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L125-L159` → after: `L278-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L278-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L278-L282) · [Before (L125-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L125-L159)

```diff
-       } = (0, IV.D)(), GV = (0, eV.useNavigatePreserveSearch)(), {
-         userContext: FV,
-         isUserContextUpdating: iV
-       } = (0, dV.e)(), {
-         isCreating: wV,
-         create: oV
-       } = (0, gV.j)(), [TV, cV] = (0, kV.useState)(null), [pV, aV] = (0, kV.useState)(null), [BV, mV] = (0, kV.useState)(!1);
-       (0, kV.useEffect)((() => {
-         iV || (mV(!1), XV.e.getPublishedGamePreviews(FV, {
-           searchQuery: null,
-           pageNumber: 1,
-           pageSize: 50,
-           onlyFavouriteGames: !1,
-           onlyOwnedGames: !0,
-           onlyApprovedGames: !1,
-           schematicIdsToExclude: [],
- ... (19 more removed lines; see GitHub link above)
+       } = ii;
+       const Ri = function(ii) {
+         let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return !1 !== ii || ti.f ? ui ? "readyAfterReload" : "ready" : "offNoWebGpu"
+       }(ui, Ui);
```

#### 12. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L161` → after: `L284-L313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L284-L313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L284-L313) · [Before (L161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L161)

```diff
-         className: "StudioPage StudioGameList",
+         className: wi()("ShaderPackStatus", {
+           Ready: "ready" === Ri
+         }),
+         children: ["ready" === Ri && (0, ji.jsx)(Li.e, {
+           name: "circle-check"
+         }), ei(iu[Ri])]
+       })
+     }
+     var Wu = Ui(1970),
+       mu = Ui(1082);
+ 
+     function lu(ii) {
+       let {
+         pack: ui,
+         keptAside: Ui,
+         removeDisabled: ei,
+ ... (14 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L163-L167` → after: `L315-L337`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L315-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L315-L337) · [Before (L163-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L163-L167)

```diff
-           className: "StudioPageHeader",
-           children: [(0, qV.jsx)("h1", {
-             className: "StudioPageTitle",
-             children: VV("studio:myGames")
-           }), (0, qV.jsxs)(LV.h, {
+           className: "ShaderPackSummaryHeader",
+           children: [(0, ji.jsxs)("div", {
+             children: [(0, ji.jsx)("div", {
+               className: "ShaderPackName",
+               children: Ii
+             }), vi && (0, ji.jsx)("div", {
+               className: "ShaderPackAuthor",
+               children: (0, si.i)(li, "shaderPack:byAuthor", {
+                 author: vi
+               })
+             }), Si && (0, ji.jsx)("div", {
+               className: "ShaderPackDescription",
+               children: Si
+             }), ui.listing && (0, ji.jsx)("div", {
+               className: "ShaderPackAuthor",
+               children: (0, ji.jsx)(bi, {
+ ... (7 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L169-L172` → after: `L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R339) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L339) · [Before (L169-L172)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L169-L172)

```diff
-             loading: wV,
-             children: [(0, qV.jsx)(YV.e, {
-               name: "plus"
-             }), " ", VV("homePage:createCustomGame")]
+             children: li("shaderPack:removePack")
```

#### 15. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L174-L231` → after: `L341-L345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L341-L345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L341-L345) · [Before (L174-L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L174-L231)

```diff
-         }), CV && (0, qV.jsx)("div", {
-           className: "StudioPageLoader AnimFadeIn",
-           children: (0, qV.jsx)(RV.c, {})
-         }), BV && (0, qV.jsx)("div", {
-           className: "StudioPageMessage AnimFadeIn",
-           children: VV("studio:failedToLoadGames")
-         }), UV && (0, qV.jsx)("div", {
-           className: "StudioPageMessage AnimFadeIn",
-           children: VV("studio:noGamesYet")
-         }), !CV && !BV && !UV && (0, qV.jsx)(jV.b, {
-           className: "StudioTable AnimFadeIn",
-           columns: [{
-             key: "game",
-             header: VV("general:game")
-           }, {
-             key: "status",
- ... (42 more removed lines; see GitHub link above)
+         }), !Ui && !mi && (0, ji.jsx)(eu, {
+           stored: ui,
+           t: li,
+           ...Gi
+         })]
```

#### 16. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L234-L244` → after: `L348-L355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R348) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L348-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L348-L355) · [Before (L234-L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L234-L244)

```diff
-   },
-   7996: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => dV,
-       c: () => IV
-     });
-     var kV = FV(786),
-       iV = FV(1565),
-       lV = FV(1878),
-       fV = FV(2069),
-       KV = FV(1444);
+     var Gu = Ui(39229);
+     const Iu = {
+       none: "settings.shader_pack_preset.none",
+       low: "settings.shader_pack_preset.low",
+       high: "settings.shader_pack_preset.high",
+       ultra: "settings.shader_pack_preset.ultra",
+       custom: "settings.shader_pack_preset.custom"
+     };
```

#### 17. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L248` → after: `L374`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L374)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L374) · [Before (L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L248)

```diff
-         ccu: GV
+         setApplySettingsCallback: Ui
```

#### 18. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L252-L263` → after: `L378-L551`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R378) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L378-L551)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L378-L551) · [Before (L252-L263)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L252-L263)

```diff
-       } = (0, iV.D)(), fV = FV("studio:liveCcu", {
-         players: (0, kV.I)(GV)
-       });
-       return (0, KV.jsx)(lV.i, {
-         tooltipInner: fV,
-         hoverOnly: !0,
-         children: (0, KV.jsx)("span", {
-           className: "StudioTableThumbnailCcu SmallTextBold",
-           role: "img",
-           "aria-label": fV,
-           children: (0, kV.I)(GV)
-         })
+       } = (0, Wi.H)(), si = Mi(ai()), [Oi, ti] = (0, ei.useState)(null), Ti = vu(Xi.shaderPackPresetV2ShowsLow) && null === Oi, ri = vu(Xi.shaderPackPresetV2OffersLow), ni = (0, ei.useRef)(!1);
+       (0, ei.useEffect)((() => {
+         Ti && (ni.current = !0)
+       }), [Ti]);
+       const [Ei, fi] = (0, ei.useState)(null), [Ni, yi] = (0, ei.useState)(null), [Ki, ci] = (0, ei.useState)(null), [oi] = (0, ei.useState)(Gi.k), [Fi, xi] = (0, ei.useState)(!1), [Ai, Ji] = (0, ei.useState)(!0), [wi, Bi] = (0, ei.useState)(!1), Li = (0, mu.e)(), [Ci, iu] = (0,  … [truncated]
+         loading: uu,
+         error: Uu,
+         setError: Pu,
+         onFiles: Du
+       } = (0, Hi.i)((async ii => {
+         const ui = await (0, li.loadPageShaderPackCompiler)();
+         if (!ui) return void Pu(di("shaderPack:compilerUnavailable"));
+         yi(ui);
+         const Ui = (0, vi.toStoredShaderPack)(ii, await (0, Si.i)(ui, ii.files));
+         await (0, vi.saveShaderPack)(Ui, ui) ? (fi(null), ti(Ui), Zu(Oi, Ui, ui)) : Pu(di("shaderPack:saveFailed"))
+       }));
+ ... (158 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L269-L271` → after: `L574-L576`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R574) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L574-L576)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L574-L576) · [Before (L269-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L269-L271)

```diff
-         thumbnail: GV,
-         name: FV,
-         ccu: kV = null
+         diagnostics: ui,
+         more: Ui = 0,
+         t: ei
```

#### 20. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L273-L282` → after: `L578-L601`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L578-L601)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L578-L601) · [Before (L273-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L273-L282)

```diff
-       return (0, KV.jsxs)("div", {
-         className: "StudioTableGameCell",
-         children: [(0, KV.jsxs)("div", {
-           className: "StudioTableThumbnail",
-           children: [GV, null !== kV && (0, KV.jsx)(yV, {
-             ccu: kV
-           })]
-         }), (0, KV.jsx)("span", {
-           className: "StudioTableGameName",
-           children: FV
+       return (0, Wi.jsxs)("ul", {
+         className: "ShaderPackDiagnostics",
+         children: [ui.map(((ii, ui) => {
+           const Ui = (0, Ri.g)(ii),
+             li = function(ii, ui) {
+               const Ui = (0, Ri.e)(null !== ii && void 0 !== ii ? ii : []);
+               if (0 === Ui.length) return null;
+               return Ui.map((ii => ii.map((ii => ui(mi[ii]))).join(", "))).join("; ")
+             }(ii.variants, ei);
+           return (0, Wi.jsxs)("li", {
+             children: [Ui && (0, Wi.jsx)("span", {
+               className: "ShaderPackDiagnosticLocation",
+               children: Ui
+             }), ii.message, li && (0, Wi.jsx)("span", {
+               className: "ShaderPackDiagnosticVariants",
+               children: ei("shaderPack:onlyIn", {
+ ... (8 more added lines; see GitHub link above)
```

#### 21. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L289` → after: `L608-L611`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R608) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L608-L611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L608-L611) · [Before (L289)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L289)

```diff
-         game: GV
+         className: ui,
+         label: Ui,
+         diagnostics: Ri,
+         t: mi
```

#### 22. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L291-L294` → after: `L613-L622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R613) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L613-L622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L613-L622) · [Before (L291-L294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L291-L294)

```diff
-       return (0, KV.jsx)("img", {
-         className: "StudioTableThumbnailImage",
-         src: (0, fV.j)(GV),
-         alt: ""
+       return 0 === Ri.length ? null : (0, Wi.jsxs)(Wi.Fragment, {
+         children: [(0, Wi.jsxs)("div", {
+           className: ui,
+           children: [(0, Wi.jsx)(ei.e, {
+             name: "triangle-exclamation"
+           }), " ", mi(Ui)]
+         }), (0, Wi.jsx)(li, {
+           diagnostics: Ri,
+           t: mi
+         })]
```

#### 23. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L298` → after: `L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L626) · [Before (L298)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L298)

```diff
-   7990: (VV, GV, FV) => {
+   10598: (ii, ui, Ui) => {
```

#### 24. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L300` → after: `L628-L629`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R628) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L628-L629) · [Before (L300)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L300)

```diff
-       b: () => KV
+       e: () => Xi,
+       i: () => Qi
```

#### 25. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L302-L303` → after: `L631-L632`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R631) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L631-L632) · [Before (L302-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L302-L303)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 26. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L305` → after: `L634-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R634) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L634-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L634-L642) · [Before (L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L305)

```diff
-       fV = FV(1444);
+       mi = Ui(8324),
+       li = Ui(1956),
+       Gi = Ui(1845),
+       Ii = Ui(1470),
+       vi = Ui(10603),
+       Si = Ui(6469),
+       Pi = Ui(8369),
+       Di = Ui(8386),
+       Zi = Ui(1366);
```

#### 27. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L309-L314` → after: `L646-L649`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R646) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L646-L649)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L646-L649) · [Before (L309-L314)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L309-L314)

```diff
-         columns: GV,
-         rows: FV,
-         getRowKey: iV,
-         renderRow: KV,
-         className: yV,
-         style: IV
+         busy: ui,
+         disabled: Ui,
+         onFiles: ei,
+         footer: Ri
```

#### 28. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L316-L323` → after: `L651-L669`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R651) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L651-L669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L651-L669) · [Before (L316-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L316-L323)

```diff
-       return (0, fV.jsxs)("table", {
-         className: lV()("Table", yV),
-         style: IV,
-         children: [(0, fV.jsx)("thead", {
-           children: (0, fV.jsx)("tr", {
-             children: GV.map((VV => (0, fV.jsx)("th", {
-               children: VV.header
-             }, VV.key)))
+       const {
+         t: vi
+       } = (0, Ii.H)(), {
+         getRootProps: Si,
+         getInputProps: Pi,
+         isDragActive: Xi,
+         open: Qi
+       } = (0, mi.b)({
+         onDrop: ei,
+         noClick: !0,
+         noKeyboard: !0,
+         useFsAccessApi: !1,
+         disabled: Ui
+       });
+       return (0, Zi.jsxs)("div", {
+         ...Si({
+ ... (3 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L325-L328` → after: `L671-L698`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R671) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L671-L698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L671-L698) · [Before (L325-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L325-L328)

```diff
-         }), (0, fV.jsx)("tbody", {
-           children: FV.map(((VV, GV) => (0, fV.jsx)(kV.Fragment, {
-             children: KV(VV, GV)
-           }, iV(VV))))
+         }),
+         children: [(0, Zi.jsx)("input", {
+           ...Pi({
+             webkitdirectory: "true"
+           })
+         }), (0, Zi.jsxs)("div", {
+           className: "ShaderPackDropZoneBody",
+           children: [ui && (0, Zi.jsx)(li.e, {}), !ui && (0, Zi.jsxs)(Zi.Fragment, {
+             children: [(0, Zi.jsx)("div", {
+               className: "ShaderPackDropZoneIcon",
+               children: (0, Zi.jsx)(Gi.e, {
+                 name: "up-from-bracket"
+               })
+             }), (0, Zi.jsx)("div", {
+               className: "ShaderPackDropZoneInstructions",
+               children: vi((0, Di.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
+ ... (12 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/142.js` (Changed code · before: `L333` → after: `L777-L1208`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0R777) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-d19df4524e250909c5ad29125ebe6ad8742e8d7fd4fc7f06e6f6ba84cd6581d0) · [After (L777-L1208)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/142.js#L777-L1208) · [Before (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/142.js#L333)

```diff
-   7981: () => {}
+   8208: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       D: () => Yi,
+       E: () => ji,
+       H: () => Si,
+       L: () => Vi,
+       N: () => Qi,
+       R: () => oi,
+       V: () => Ki,
+       Z: () => mi,
+       _: () => ci,
+       b: () => Gi,
+       cb: () => Ii,
+       e: () => di,
+       eb: () => li,
+       fb: () => Ni,
+ ... (416 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/143.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/143.js` (7 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8)

#### 1. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L4-L466` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/143.js#L4) · [Before (L4-L466)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/143.js#L4-L466)

```diff
-   7988: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => MV
-     });
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(1897),
-       fV = FV(1988),
-       KV = FV(5241),
-       yV = FV(862),
-       IV = FV(5179),
-       dV = FV(6555),
-       XV = FV(1444);
- 
-     function MV(VV) {
-       let {
- ... (447 more removed lines; see GitHub link above)
+   43869: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L469-L470` → after: `L7`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R7) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/143.js#L7) · [Before (L469-L470)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/143.js#L469-L470)

```diff
-       f: () => dV,
-       j: () => IV
+       installListedShaderPack: () => Pi
```

#### 3. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L472-L477` → after: `L9-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L9-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/143.js#L9-L197) · [Before (L472-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/143.js#L472-L477)

```diff
-     var kV = FV(9704),
-       iV = FV(786),
-       lV = FV(1565),
-       fV = FV(4260),
-       KV = FV(1878),
-       yV = FV(1444);
+     var ei = Ui(8217),
+       Ri = Ui(8383),
+       Wi = Ui(1478),
+       mi = Ui(10607),
+       li = Ui(8378),
+       Gi = Ui(6157),
+       Ii = Ui(6167),
+       vi = Ui(10652),
+       Si = Ui(10641);
+     async function Pi(ii) {
+       const ui = await (0, mi.loadPageShaderPackCompiler)();
+       if (null === ui) return {
+         kind: "failed",
+         reason: "compiler"
+       };
+       const Ui = await Di(ii, ui);
+ ... (173 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L480-L492` → after: `L200-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L200-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/143.js#L200-L340) · [Before (L480-L492)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/143.js#L480-L492)

```diff
-       const GV = (0, kV.b)(VV);
-       return 0 === GV ? (0, iV.I)(Math.round(VV)) : VV.toLocaleString(void 0, {
-         minimumFractionDigits: GV,
-         maximumFractionDigits: GV
-       })
-     }
-     const dV = [{
-       id: "superGems",
-       icon: (0, yV.jsx)(fV.l, {})
-     }, {
-       id: "memberCores",
-       icon: (0, yV.jsx)(fV.i, {})
-     }];
+       var ui;
+       const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
+         ei = ii.errors.length > 0 && 0 === ii.moreErrors && ii.errors.every((ii => null !== ii.file && Ii.some((ui => ii.message.includes(ui))) && Ui.some((ui => ui.file === ii.file && ui.line === ii.line))));
+       return ei ? {
+         forWarnings: ei,
+         errors: Ui,
+         warnings: []
+       } : {
+         forWarnings: ei,
+         errors: ii.errors,
+         warnings: Ui
+       }
+     }
+ 
+     function Si(ii, ui, Ui) {
+       let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
+ ... (125 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L495-L549` → after: `L343-L358`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R343) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L343-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/143.js#L343-L358) · [Before (L495-L549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/143.js#L495-L549)

```diff
-       let {
-         earnings: GV
-       } = VV;
-       const {
-         t: FV
-       } = (0, lV.D)();
-       return null === GV ? (0, yV.jsx)("td", {
-         children: "-"
-       }) : (0, yV.jsxs)("td", {
-         className: "StudioLeaderboardEarnings",
-         children: [(0, yV.jsx)("div", {
-           className: "StudioLeaderboardEarningsTotal",
-           children: IV(GV.total)
-         }), (0, yV.jsx)("div", {
-           className: "StudioLeaderboardEarningsParts",
-           children: dV.map((VV => {
- ... (39 more removed lines; see GitHub link above)
+       const ui = ii,
+         Ui = null === ui || void 0 === ui ? void 0 : ui.files;
+       return "number" === typeof(null === ui || void 0 === ui ? void 0 : ui.apiVersion) && "string" === typeof ui.name && (null === ui.author || "string" === typeof ui.author) && (void 0 === ui.keepCircleShadows || "boolean" === typeof ui.keepCircleShadows) && "object" === typeof … [truncated]
+     }
+ 
+     function Zi(ii, ui) {
+       return {
+         apiVersion: ui.apiVersion,
+         name: ii.name,
+         author: ii.ownerName,
+         description: ii.description || null,
+         keepCircleShadows: !0 === ui.keepCircleShadows
+       }
+     }
+     const Xi = "Bloxdhub",
+       Qi = "https://bloxdhub.com/shaders";
```

#### 6. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L552-L577` → after: `L361-L365`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R361) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L361-L365)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/143.js#L361-L365) · [Before (L552-L577)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/143.js#L552-L577)

```diff
-       let {
-         columns: GV,
-         rows: FV,
-         getRowKey: iV,
-         renderRow: KV,
-         className: yV,
-         style: IV
-       } = VV;
-       return (0, fV.jsxs)("table", {
-         className: lV()("Table", yV),
-         style: IV,
-         children: [(0, fV.jsx)("thead", {
-           children: (0, fV.jsx)("tr", {
-             children: GV.map((VV => (0, fV.jsx)("th", {
-               children: VV.header
-             }, VV.key)))
- ... (10 more removed lines; see GitHub link above)
+       return `https://bloxdhub.com/workshop/${encodeURIComponent(ii)}`
+     }
+     const Yi = "Screenshot generation failed.",
+       di = "Its screenshots couldn't be generated:";
+ 
```

#### 7. `bundles/bloxd.io/chunks/js/143.js` (Changed code · before: `L579-L607` → after: `L367-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8R367) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-c410012f12053c55bf73e51a8ece01f45853d2335cb416392fe5cef393d6a0c8) · [After (L367-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/143.js#L367-L381) · [Before (L579-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/143.js#L579-L607)

```diff
-       return Math.round(10 * VV) >= 1e3 ? 0 : Math.round(100 * VV) < 100 ? 2 : 1
-     }
- 
-     function iV(VV) {
-       const {
-         earningsPerPlayer_total: GV,
-         earningsPerPlayer_superGems: FV,
-         earningsPerPlayer_memberCores: kV
-       } = VV;
-       return void 0 === GV || void 0 === FV || void 0 === kV ? null : {
-         total: GV,
-         superGems: FV,
-         memberCores: kV
-       }
-     }
-     FV.d(GV, {
- ... (13 more removed lines; see GitHub link above)
+       var ui;
+       return ii === Yi || null !== (ui = null === ii || void 0 === ii ? void 0 : ii.startsWith(di)) && void 0 !== ui && ui
+     }
+ 
+     function Oi(ii, ui) {
+       return `shaderPacks/${ii}/${ui}.json`
+     }
+ 
+     function ti(ii, ui, Ui, ei) {
+       return null === ui.renderId ? Ti(ii, ui.baselineVersion, Ui, ei) : `${ii}/${function(ii,ui,Ui,ei){return`shaderPacks/${ii}/${ui}/${Ui}-${ei}.webp`}(ui.packId,ui.renderId,Ui,ei)}`
+     }
+ 
+     function Ti(ii, ui, Ui, ei) {
+       return `${ii}/${function(ii,ui,Ui){return`shaderPacks/baseline/${ii}/${ui}-${Ui}.webp`}(ui,Ui,ei)}`
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/144.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/144.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5)

#### 1. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L4)

```diff
-   7988: (VV, GV, FV) => {
+   54686: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L6)

```diff
-       d: () => MV
+       startHarnessShaderPack: () => Si
```

#### 3. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L8-L44` → after: `L8-L87`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L8-L87)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L8-L87) · [Before (L8-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L8-L44)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(1897),
-       fV = FV(1988),
-       KV = FV(5241),
-       yV = FV(862),
-       IV = FV(5179),
-       dV = FV(6555),
-       XV = FV(1444);
- 
-     function MV(VV) {
-       let {
-         game: GV
-       } = VV;
-       const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         kV = (0, IV.h)(GV, FV),
- ... (21 more removed lines; see GitHub link above)
+     var ei = Ui(8217),
+       Ri = Ui(8383),
+       Wi = Ui(6185),
+       mi = Ui(10607),
+       li = Ui(8378),
+       Gi = Ui(42198),
+       Ii = Ui(10630),
+       vi = Ui(10641);
+     async function Si(ii, ui) {
+       const {
+         stored: Ui,
+         info: Si
+       } = await async function(ii, ui) {
+         const Ui = await async function(ii) {
+           const ui = await fetch(ii);
+           if (!ui.ok) throw new Error(`Couldn't fetch the shader pack at ${ii}: HTTP ${ui.status}`);
+ ... (64 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L47` → after: `L90`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R90) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L90)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L90) · [Before (L47)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L47)

```diff
-   39262: (VV, GV, FV) => {
+   10641: (ii, ui, Ui) => {
```

#### 5. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L49-L246` → after: `L92-L93`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R92) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L92-L93)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L92-L93) · [Before (L49-L246)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L49-L246)

```diff
-       b: () => MV
-     });
-     var kV = FV(1649),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(1996),
-       KV = FV(1992),
-       yV = FV(2841),
-       IV = FV(2605),
-       dV = FV(1444);
- 
-     function XV(VV) {
-       return Array.isArray(VV) ? VV.map((VV => "object" === typeof VV && "style" in VV && VV.style ? {
-         ...VV,
-         style: {
-           ...VV.style,
- ... (182 more removed lines; see GitHub link above)
+       c: () => vi,
+       g: () => Di,
```

#### 6. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L249-L323` → after: `L96-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R96) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L96-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L96-L195) · [Before (L249-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L249-L323)

```diff
-     var kV = FV(65264),
-       iV = FV(45286),
-       lV = FV(27);
-     const fV = "clientGame:mapVote";
-     class KV {
-       constructor(VV, GV) {
-         this.wX = VV, this.api = GV, this.view = {
-           hidden: !1,
-           pending: null
-         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = VV => {
-           this.unsent = !0, this.set({
-             hidden: !0,
-             pending: VV
-           }), this.flush()
-         }, this.addMap = (VV, GV) => {
-           this.api.sendMessageToServer(kV.e, {
- ... (59 more removed lines; see GitHub link above)
+     var ei = Ui(6174),
+       Ri = Ui(10646),
+       Wi = Ui(10652),
+       mi = Ui(10630),
+       li = Ui(792);
+     const Gi = 100,
+       Ii = ["Not implemented as constant expression", "invalid `switch` case selector value"];
+ 
+     function vi(ii) {
+       var ui;
+       const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
+         ei = ii.errors.length > 0 && 0 === ii.moreErrors && ii.errors.every((ii => null !== ii.file && Ii.some((ui => ii.message.includes(ui))) && Ui.some((ui => ui.file === ii.file && ui.line === ii.line))));
+       return ei ? {
+         forWarnings: ei,
+         errors: Ui,
+         warnings: []
+ ... (84 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L326` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L198) · [Before (L326)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L326)

```diff
-   65313: (VV, GV, FV) => {
+   8217: (ii, ui, Ui) => {
```

#### 8. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L328` → after: `L200-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L200-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L200-L218) · [Before (L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L328)

```diff
-       d: () => kG
+       C: () => Ri,
+       G: () => ti,
+       K: () => Wi,
+       L: () => li,
+       N: () => mi,
+       Q: () => ei,
+       S: () => Pi,
+       U: () => vi,
+       Y: () => Oi,
+       Z: () => Si,
+       _: () => Ii,
+       c: () => Xi,
+       g: () => zi,
+       k: () => Qi,
+       o: () => Di,
+       p: () => si,
+ ... (3 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L330-L355` → after: `L220`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L220)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L220) · [Before (L330-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L330-L355)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
-       lV = FV.n(iV),
-       fV = FV(65264),
-       KV = FV(42367),
-       yV = FV(1897),
-       IV = FV(39262),
-       dV = FV(2718),
-       XV = FV(2705),
-       MV = FV(7988),
-       LV = FV(1649),
-       jV = FV(4254),
-       RV = FV(2612),
-       eV = FV(7008),
-       gV = FV(5400),
-       YV = FV(1966),
- ... (10 more removed lines; see GitHub link above)
+     const ei = ["forest", "desert", "water", "night", "cave"];
```

#### 10. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L357-L363` → after: `L222-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R222) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L222-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L222-L269) · [Before (L357-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L357-L363)

```diff
-       [fV.b]: {
-         price: 150,
-         games: ["bedwars", "shooting"],
-         liveFlag: pV.O
-       }
-     };
-     new RegExp("^[A-Za-z0-9_-]{1,64}$");
+         full: {
+           width: 3840,
+           height: 2160
+         },
+         large: {
+           width: 1920,
+           height: 1080
+         },
+         thumb: {
+           width: 640,
+           height: 360
+         }
+       },
+       Wi = ["popular", "updated", "newest"],
+       mi = 3,
+       li = 32,
+ ... (32 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L367-L385` → after: `L273-L277`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L273-L277)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L273-L277) · [Before (L367-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L367-L385)

```diff
-       let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : BV;
-       return null !== (GV = (0, aV.d)(FV, VV)) && void 0 !== GV ? GV : null
-     }
-     var DV = FV(45286),
-       CV = FV(2316),
-       UV = FV(4784);
-     var JV = FV(4260),
-       EV = FV(2645),
-       uV = FV(1795),
-       rV = FV(1628),
-       ZV = FV(4713),
-       WV = FV(1444);
-     const vV = 1e4,
-       SV = 6e4;
-     let PV = null;
- 
- ... (3 more removed lines; see GitHub link above)
+       return ii === Yi || null !== (ui = null === ii || void 0 === ii ? void 0 : ii.startsWith(di)) && void 0 !== ui && ui
+     }
+ 
+     function Oi(ii, ui) {
+       return `shaderPacks/${ii}/${ui}.json`
```

#### 12. `bundles/bloxd.io/chunks/js/144.js` (Changed code · before: `L389-L1210` → after: `L281-L286`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5R281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea6fdf9fdbb3b3d310ae70822675f022b28094ae4368281c67dda31af0c95bd5) · [After (L281-L286)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/144.js#L281-L286) · [Before (L389-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/144.js#L389-L1210)

```diff
-       const {
-         t: lV
-       } = (0, AV.D)(), [KV, yV] = (0, kV.useState)(!1), [IV, dV] = (0, kV.useState)(!1), XV = iV && "open" === (null === VV || void 0 === VV ? void 0 : VV[0]) ? VV[1] : null, MV = iV && "pending" === (null === VV || void 0 === VV ? void 0 : VV[0]);
-       (0, kV.useEffect)((() => {
-         if (!iV) return;
-         GV.showAddMap(!0);
-         const VV = setInterval((() => {
-           GV.showAddMap(!0)
-         }), vV);
-         return () => {
-           clearInterval(VV), GV.showAddMap(!1)
-         }
-       }), [iV, GV]), (0, kV.useEffect)((() => {
-         if (!IV) return;
-         const VV = setTimeout((() => {
-           dV(!1)
- ... (806 more removed lines; see GitHub link above)
+       return null === ui.renderId ? Ti(ii, ui.baselineVersion, Ui, ei) : `${ii}/${function(ii,ui,Ui,ei){return`shaderPacks/${ii}/${ui}/${Ui}-${ei}.webp`}(ui.packId,ui.renderId,Ui,ei)}`
+     }
+ 
+     function Ti(ii, ui, Ui, ei) {
+       return `${ii}/${function(ii,ui,Ui){return`shaderPacks/baseline/${ii}/${ui}-${Ui}.webp`}(ui,Ui,ei)}`
+     }
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/145.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/145.js` (27 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977)

#### 1. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L4-L6` → after: `L4-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L4-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L4-L13) · [Before (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L4-L6)

```diff
-   38862: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       CreateCustomLobby: () => DV
+   8225: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       c: () => Qi,
+       f: () => Pi,
+       i: () => Di,
+       k: () => Ii,
+       l: () => Xi,
+       n: () => Si,
+       p: () => Zi,
+       t: () => vi
```

#### 2. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L8-L92` → after: `L15-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L15-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L15-L25) · [Before (L8-L92)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L8-L92)

```diff
-     var kV = FV(1649),
-       iV = (FV(38864), FV(7126)),
-       lV = FV(76),
-       fV = FV(2351),
-       KV = FV(1414),
-       yV = FV.n(KV),
-       IV = FV(5288),
-       dV = FV(1475),
-       XV = FV(1572),
-       MV = FV(3108),
-       LV = FV(1979),
-       jV = FV(38867),
-       RV = FV(1565),
-       eV = FV(138),
-       gV = FV(2043),
-       YV = FV(21),
- ... (69 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(1996),
+       Wi = Ui(5062),
+       mi = Ui(1397);
+     const li = {
+         kind: "loading"
+       },
+       Gi = "own";
+     const Ii = new class {
+       constructor() {
+         this.states = new Map, this.listeners = new Set, this.fetching = new Set, this.generations = new Map, this.userContext = null
```

#### 3. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L94-L102` → after: `L27-L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L27-L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L27-L28) · [Before (L94-L102)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L94-L102)

```diff
- 
-       function VG(VV, GV) {
-         zV({
-           ...NV,
-           listedOptions: {
-             ...NV.listedOptions,
-             [VV]: GV
-           }
-         })
+       getState() {
+         return this.states
```

#### 4. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L104-L112` → after: `L30-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L30-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L30-L33) · [Before (L104-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L104-L112)

```diff
- 
-       function GG(VV, GV) {
-         zV({
-           ...NV,
-           worldOptions: {
-             ...NV.worldOptions,
-             [VV]: GV
-           }
-         })
+       subscribe(ii) {
+         return this.listeners.add(ii), () => {
+           this.listeners.delete(ii)
+         }
```

#### 5. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L114-L154` → after: `L35-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L35-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L35-L41) · [Before (L114-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L114-L154)

```diff
- 
-       function FG(VV) {
-         zV({
-           ...NV,
-           mapOptions: {
-             ...NV.mapOptions,
-             ...VV
-           }
-         })
-       }(0, lV.useEffect)((() => {
-         MV.d.getNewStarterName().then((VV => {
-           zV((GV => "" !== GV.baseOptions.name ? GV : {
-             ...GV,
-             baseOptions: {
-               ...GV.baseOptions,
-               name: VV
- ... (25 more removed lines; see GitHub link above)
+       load(ii, ui, Ui) {
+         ii !== this.userContext && (this.userContext = ii, this.states = new Map, this.fetching.clear(), this.generations.clear());
+         const ei = this.states.get(ui);
+         if (this.fetching.has(ui) || "loaded" === (null === ei || void 0 === ei ? void 0 : ei.kind) && !Ui) return;
+         this.fetching.add(ui), "loaded" !== (null === ei || void 0 === ei ? void 0 : ei.kind) && this.set(ui, li);
+         const Wi = ui === Gi ? {} : {
+             dbId: ui
```

#### 6. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L156-L199` → after: `L43-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R43) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L43-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L43-L55) · [Before (L156-L199)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L156-L199)

```diff
-           spawnReset: {
-             isEnabled: () => NV.worldOptions.enableSpawnReset,
-             Um: VV => {
-               GG("enableSpawnReset", VV)
-             }
-           },
-           smpMarketplace: {
-             isEnabled: () => NV.worldOptions.enableSmpMarketplace,
-             Um: VV => {
-               GG("enableSmpMarketplace", VV)
-             }
-           },
-           survivalGuns: {
-             isEnabled: () => NV.worldOptions.enableSurvivalGuns,
-             Um: VV => {
-               GG("enableSurvivalGuns", VV)
- ... (28 more removed lines; see GitHub link above)
+           mi = this.generations.get(ui),
+           Ii = Ui => {
+             var ei;
+             ii === this.userContext && (this.fetching.delete(ui), mi === this.generations.get(ui) && ("loaded" !== Ui.kind && "loaded" === (null === (ei = this.states.get(ui)) || void 0 === ei ? void 0 : ei.kind) || this.set(ui, Ui)))
+           };
+         Ri.d.makeSocialApiRequest("/social/creator-monetisation/status", ii, Wi, {
+           retries: 2
+         }).then((ii => {
+           Ii("ok" === ii.outcome ? {
+             kind: "loaded",
+             status: ii.status
+           } : {
+             kind: "error"
```

#### 7. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L201-L448` → after: `L57-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R57) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L57-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L57-L59) · [Before (L201-L448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L201-L448)

```diff
-         });
-       return (0, mV.jsxs)("div", {
-         className: yV()("CreateCustomLobby", {
-           CreateCustomLobbySuccess: "Success" === rV,
-           AdvancedMode: nV
-         }),
-         children: [(0, mV.jsx)(BV.d, {
-           children: EV(PV ? "homePage:createWorld" : "homePage:createCustomLobby")
-         }), "Success" === rV && (0, mV.jsxs)("div", {
-           className: "CreateCustomLobbySuccessOverlay",
-           children: [(0, mV.jsxs)("div", {
-             className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
-             children: [(0, mV.jsx)(cV.e, {
-               name: "check"
-             }), (0, mV.jsx)(wV.c, {})]
-           }), (0, mV.jsx)("div", {
- ... (232 more removed lines; see GitHub link above)
+         })).catch((ii => {
+           console.error("Failed to load creator monetisation status", ii), Ii({
+             kind: "error"
```

#### 8. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L450-L499` → after: `L61-L77`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L61-L77)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L61-L77) · [Before (L450-L499)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L450-L499)

```diff
-         }), (0, mV.jsxs)("div", {
-           className: "CreateCustomLobbyFooter",
-           children: [(0, mV.jsx)(LV.h, {
-             className: "CreateCustomLobbyButton",
-             padDefaultFocus: !0,
-             loading: "Enter" !== rV,
-             onClick: () => {
-               !async function() {
-                 if ("Enter" === rV) {
-                   ZV("Loading"), vV("");
-                   try {
-                     await MV.d.createCustomLobby(NV), ZV("Success")
-                   } catch (VV) {
-                     vV(VV.message), console.error(VV.message), ZV("Enter")
-                   }
-                 }
- ... (34 more removed lines; see GitHub link above)
+         }))
+       }
+       answered(ii, ui) {
+         ii === this.userContext && (this.setAnswer(ui.dbId, ui), this.setAnswer(Gi, ui))
+       }
+       setAnswer(ii, ui) {
+         var Ui;
+         this.generations.set(ii, (null !== (Ui = this.generations.get(ii)) && void 0 !== Ui ? Ui : 0) + 1), this.set(ii, {
+           kind: "loaded",
+           status: ui
+         })
+       }
+       set(ii, ui) {
+         this.states = new Map(this.states).set(ii, ui);
+         for (const Ui of this.listeners) Ui()
+       }
+ ... (1 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L503-L532` → after: `L82-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R82) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L82-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L82-L127) · [Before (L503-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L503-L532)

```diff
-         locked: GV,
-         children: FV
-       } = VV;
-       const kV = (0, lV.useRef)(null),
-         yV = (0, fV.g)(kV, "y");
-       return (0, KV.jsx)("div", {
-         ref: kV,
-         className: iV()("CreateCustomLobbyBody", {
-           CreateCustomLobbyBodyMoreAbove: yV.before,
-           CreateCustomLobbyBodyMoreBelow: yV.after
-         }),
-         "data-pad-ignore": GV || void 0,
-         children: FV
-       })
-     }
-   },
- ... (14 more removed lines; see GitHub link above)
+         refresh: Ui = !1
+       } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+       const {
+         userContext: Ri,
+         isUserContextUpdating: vi
+       } = (0, mi.d)(), Si = null !== ii && void 0 !== ii ? ii : Gi, Pi = (0, Wi.d)(Ii);
+       return (0, ei.useEffect)((() => {
+         vi || Ii.load(Ri, Si, Ui)
+       }), [Ri, vi, Si, Ui]), null !== (ui = Pi.get(Si)) && void 0 !== ui ? ui : li
+     }
+     const Si = {
+       icon: "file-lines",
+       labelKey: "creatorMonetise:accept",
+       lineKey: "creatorMonetise:acceptLine"
+     };
+     const Pi = new class {
+ ... (30 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L534-L541` → after: `L129`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L129)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L129) · [Before (L534-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L534-L541)

```diff
-     function MV(VV) {
-       let {
-         loading: GV,
-         schematics: FV,
-         onSchematicPicked: kV,
-         selectedSchematicIdList: iV = [],
-         disableAutoExport: yV
-       } = VV;
+     function Zi(ii, ui) {
```

#### 11. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L543-L568` → after: `L131-L138`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R131) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L131-L138)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L131-L138) · [Before (L543-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L543-L568)

```diff
-         t: IV
-       } = (0, lV.D)();
-       return (0, XV.jsxs)("div", {
-         className: "SchematicList",
-         children: [GV && (0, XV.jsx)(fV.c, {}), !GV && 0 === FV.length && (0, XV.jsx)("div", {
-           className: "NoSchematicsText",
-           children: IV("worldBuilder:noSavedSchematic")
-         }), !GV && FV.map((VV => (0, XV.jsx)(KV.f, {
-           source: {
-             type: "schematic",
-             schematic: VV
-           },
-           gameWidth: "25%",
-           useLongRatio: !0,
-           onClick: () => {
-             kV(VV)
- ... (10 more removed lines; see GitHub link above)
+         userContext: Ui
+       } = (0, mi.d)(), Ri = null !== ii.agreement ? 0 : Di.filter((ui => !ii.requirements[ui])).length, Wi = ui && 0 === Ri;
+       return (0, ei.useEffect)((() => {
+         if (Wi) return Pi.prefetch(Ui)
+       }), [Wi, Ui]), {
+         unmetCount: Ri,
+         canAccept: Wi
+       }
```

#### 12. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L571-L614` → after: `L141-L144`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L141-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L141-L144) · [Before (L571-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L571-L614)

```diff
-     function LV(VV) {
-       let {
-         ownedSchematics: GV,
-         currentWorldSchematicId: FV,
-         onClose: iV
-       } = VV;
-       const {
-         t: fV
-       } = (0, lV.D)(), [KV, LV] = (0, kV.useState)(null);
-       return (0, XV.jsxs)("div", {
-         className: "SchematicListWindow",
-         children: [null === KV && (0, XV.jsxs)(XV.Fragment, {
-           children: [(0, XV.jsx)(dV.d, {
-             role: "heading",
-             "aria-level": 1,
-             children: fV("worldBuilder:schematicList")
- ... (28 more removed lines; see GitHub link above)
+     function Xi(ii, ui) {
+       var Ui;
+       return ii("creatorMonetise:creatorTitle", {
+         name: null !== (Ui = ui.name) && void 0 !== Ui ? Ui : ui.dbId
```

#### 13. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L617-L632` → after: `L147-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L147-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L147-L151) · [Before (L617-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L617-L632)

```diff
- 
-     function jV(VV) {
-       let {
-         ownedSchematics: GV,
-         currentWorldSchematicId: FV,
-         onClose: kV
-       } = VV;
-       iV.NotificationProvider.showCustomPopup({
-         body: VV => (0, XV.jsx)(LV, {
-           ownedSchematics: GV,
-           currentWorldSchematicId: FV,
-           onClose: VV
-         }),
-         middleScreenPopupClassName: "SchematicPopup",
-         onClose: kV,
-         unlockPointerKey: "schematicListPopup"
+     async function Qi(ii, ui) {
+       return await Ri.d.makeSocialApiRequest("/social/creator-monetisation/accept", ii, {
+         agreementVersion: ui
+       }, {
+         retries: 1
```

#### 14. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L636-L638` → after: `L155-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R155) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L155-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L155-L157) · [Before (L636-L638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L636-L638)

```diff
-   7988: (VV, GV, FV) => {
-     FV.d(GV, {
-       d: () => MV
+   8219: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => qi
```

#### 15. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L640-L648` → after: `L159-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L159-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L159-L173) · [Before (L640-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L640-L648)

```diff
-     var kV = FV(1414),
-       iV = FV.n(kV),
-       lV = FV(1897),
-       fV = FV(1988),
-       KV = FV(5241),
-       yV = FV(862),
-       IV = FV(5179),
-       dV = FV(6555),
-       XV = FV(1444);
+     var ei = Ui(2020),
+       Ri = Ui(80),
+       Wi = Ui(1470),
+       mi = Ui(1397),
+       li = Ui(1390),
+       Gi = Ui(2886),
+       Ii = Ui(2013),
+       vi = Ui(1956),
+       Si = Ui(1382),
+       Pi = Ui(1329),
+       Di = Ui(1939),
+       Zi = Ui(5668),
+       Xi = Ui(2038),
+       Qi = Ui(1845),
+       zi = Ui(1366);
```

#### 16. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L652` → after: `L177-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L177-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L177-L182) · [Before (L652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L652)

```diff
-         game: GV
+         tab: ui,
+         icon: Ui,
+         active: ei,
+         rainbow: Ri = !1,
+         className: Wi,
+         children: mi
```

#### 17. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L654-L675` → after: `L184-L195`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L184-L195)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L184-L195) · [Before (L654-L675)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L654-L675)

```diff
-       const FV = (0, yV.is99NightsCrazyGamesBundle)() ? "large" : "small",
-         kV = (0, IV.h)(GV, FV),
-         MV = (0, KV.g)(kV),
-         LV = void 0 !== MV.blurhash;
-       return (0, XV.jsxs)("div", {
-         className: "SchematicImageContainer",
-         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
-           loaderType: "Secondary"
-         }), !MV.failed && (null !== MV.src || LV) && (0, XV.jsx)("div", {
-           className: iV()("SchematicImage", dV.h, {
-             SchematicImageFadeIn: MV.fadeIn && !LV
-           }),
-           style: (0, dV.g)(MV),
-           children: (0, XV.jsx)(dV.d, {
-             image: MV
-           })
- ... (6 more removed lines; see GitHub link above)
+       const li = (0, Ii.useNavigatePreserveSearch)(),
+         Gi = Ri ? Di.K : Di.U;
+       return (0, zi.jsxs)(Gi, {
+         className: Wi,
+         active: ei,
+         href: Xi.A[ui],
+         onClick: () => {
+           li(Xi.A[ui])
+         },
+         children: [(0, zi.jsx)(Qi.e, {
+           name: Ui
+         }), mi]
```

#### 18. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L678-L684` → after: `L198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R198) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L198) · [Before (L678-L684)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L678-L684)

```diff
-   },
-   8111: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => eV
-     });
-     var kV = FV(76),
-       iV = FV(1414),
+     var di = Ui(1320),
```

#### 19. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L686-L695` → after: `L200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L200) · [Before (L686-L695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L686-L695)

```diff
-       fV = FV(8070),
-       KV = FV(1988),
-       yV = FV(1565),
-       IV = FV(6152),
-       dV = FV(6328),
-       XV = FV(1897),
-       MV = FV(6159),
-       LV = FV(8115),
-       jV = FV(8133),
-       RV = FV(1444);
+       Oi = Ui(8225);
```

#### 20. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L699-L703` → after: `L204-L205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L204-L205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L204-L205) · [Before (L699-L703)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L699-L703)

```diff
-         folderName: GV,
-         onTexturePackUpdated: iV,
-         disabled: eV = !1,
-         maxFileSizeMb: gV,
-         packOwner: YV
+         active: ui,
+         isPortrait: Ui
```

#### 21. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L707-L795` → after: `L209-L222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L209-L222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L209-L222) · [Before (L707-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L707-L795)

```diff
-       } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
-       async function pV(VV) {
-         OV(!0), TV([]), cV.current = null;
-         try {
-           const {
-             texturePackJson: GV,
-             warnings: kV
-           } = await (0, IV.l)(VV);
-           if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
-           if (void 0 !== gV) {
-             const VV = JSON.stringify(GV).length / 1048576;
-             if (VV > gV) return void qV(wV("customTexturePack:packTooBig", {
-               size: VV.toFixed(1),
-               max: gV
-             }))
-           }
- ... (73 more removed lines; see GitHub link above)
+       } = (0, Wi.H)(), Ri = (0, Oi.t)();
+       if ("loaded" !== Ri.kind) return null;
+       const mi = "monetiseOnboarding" === Ri.status.tab;
+       return (0, zi.jsxs)(Yi, {
+         tab: "monetise",
+         icon: "sparkle",
+         active: ui,
+         rainbow: mi,
+         className: si()({
+           StudioMonetiseTab: mi
+         }),
+         children: [mi && (0, zi.jsx)("span", {
+           className: si()("StudioMonetiseTabLabel", {
+             StudioMonetiseTabLabelShimmer: !ui
```

#### 22. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L797-L831` → after: `L224-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L224-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L224-L225) · [Before (L797-L831)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L797-L831)

```diff
-           children: [(0, RV.jsx)("input", {
-             ...BV({
-               webkitdirectory: "true"
-             })
-           }), oV && (0, RV.jsx)("div", {
-             className: "CustomTextureFolderUploadLoading",
-             children: (0, RV.jsx)(KV.c, {})
-           }), !oV && !mV && GV && (0, RV.jsxs)(RV.Fragment, {
-             children: [(0, RV.jsx)("div", {
-               className: "CustomTextureFolderUploadIcon Active",
-               children: (0, RV.jsx)(XV.e, {
-                 name: "folder-image"
-               })
-             }), (0, RV.jsx)("div", {
-               className: "CustomTextureFolderUploadInstructions Active",
-               children: GV
- ... (19 more removed lines; see GitHub link above)
+           children: ei("creatorMonetise:tab")
+         }), !mi && !Ui && ei("creatorMonetise:tab")]
```

#### 23. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L834-L845` → after: `L228-L240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L228-L240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L228-L240) · [Before (L834-L845)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L834-L845)

```diff
-   },
-   8133: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => dV,
-       c: () => IV
-     });
-     var kV = FV(76),
-       iV = FV(1979),
-       lV = FV(1565),
-       fV = FV(116),
-       KV = FV(6088),
-       yV = FV(1444);
+     const Ti = [{
+       id: "myGames",
+       icon: "joystick",
+       title: "studio:myGames"
+     }, {
+       id: "leaderboard",
+       icon: "trophy",
+       title: "studio:leaderboard"
+     }, {
+       id: "docs",
+       icon: "file-lines",
+       title: "general:docs"
+     }];
```

#### 24. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L859-L904` → after: `L245-L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L245-L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L245-L247) · [Before (L859-L904)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L859-L904)

```diff
-       } = (0, lV.D)(), XV = (0, kV.useRef)(null);
-       return (0, yV.jsxs)("div", {
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, yV.jsx)("input", {
-           ref: XV,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(VV) {
-             const GV = Array.from(VV.target.files);
-             VV.target.value = "", fV(GV)
-           }
-         }), IV() && (0, yV.jsx)(iV.d, {
-           disabled: GV,
-           onClick: FV,
- ... (30 more removed lines; see GitHub link above)
+       } = (0, Wi.H)(), ui = (0, Ii.useNavigatePreserveSearch)(), Ui = (0, ei.x)(), {
+         isUserContextUpdating: Qi
+       } = (0, mi.d)(), di = (0, Gi.j)("studio"), si = (0, li.y)(), Oi = (qi = Ui.pathname).startsWith(Xi.z) ? null : qi.startsWith(Xi.A.docs) ? "docs" : qi.startsWith(Xi.A.leaderboard) ? "leaderboard" : qi.startsWith(Xi.A.monetise) ? "monetise" : "myGames";
```

#### 25. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L906-L930` → after: `L249-L257`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L249-L257)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L249-L257) · [Before (L906-L930)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L906-L930)

```diff
-       const [, GV] = (0, lV.useReducer)((VV => VV + 1), 0);
- 
-       function FV(VV) {
-         dV.e.setFromJson(VV, "player");
-         const FV = dV.e.saveTexturePack(),
-           kV = dV.e.toJson();
-         FV.then((VV => {
-           VV && (0, LV.d)(kV)
-         })), GV()
-       }
-       async function fV(VV) {
-         if (dV.e.getId() !== VV.metaData.id) {
-           if (dV.e.getId() === iV.r.CUSTOM && dV.e.getFromFolderName()) {
-             const VV = XV.NotificationProvider.showPromptPopup({
-               title: "settingsMenu:loseChangesTitle",
-               subtitle: "settingsMenu:loseChangesSubtitle",
- ... (9 more removed lines; see GitHub link above)
+       const gi = function(ii) {
+         return ii.startsWith(Xi.z) ? {
+           title: "studio:backToStudio",
+           icon: "arrow-left",
+           to: Xi.A.myGames
+         } : {
+           title: "studio:leaveStudio",
+           icon: "left-from-bracket",
+           to: "/"
```

#### 26. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L932-L963` → after: `L259`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R259) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L259) · [Before (L932-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L932-L963)

```diff
-       }
-       const KV = kV.e,
-         yV = [KV, ...Object.values(iV.r).filter((VV => VV !== KV))];
-       return (0, jV.jsx)(jV.Fragment, {
-         children: (0, jV.jsxs)("div", {
-           className: "TexturePackCategory SettingsMenuRightInner",
-           children: [(0, jV.jsx)("div", {
-             className: "TexturePackList",
-             children: yV.map((VV => (0, jV.jsx)(eV, {
-               id: VV,
-               isSelected: VV === dV.e.getId(),
-               setSelected: fV
-             }, VV)))
-           }), dV.e.getId() === iV.r.CUSTOM && (0, jV.jsx)(MV.c, {
-             folderName: null !== (VV = dV.e.getFromFolderName()) && void 0 !== VV ? VV : null,
-             onTexturePackUpdated: function(VV) {
- ... (16 more removed lines; see GitHub link above)
+       }(Ui.pathname);
```

#### 27. `bundles/bloxd.io/chunks/js/145.js` (Changed code · before: `L965-L1103` → after: `L261-L306`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977R261) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-dd03f5928c928db5eb3769c6f67ce4191ba0f0658d1ef9698ff0b9c232b4e977) · [After (L261-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/145.js#L261-L306) · [Before (L965-L1103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/145.js#L965-L1103)

```diff
-         (0, kV.j)(GV).then((VV => {
-           var GV;
-           VV && (oV.current = VV, MV(!1), RV(oV.current.metaData.name), gV(oV.current.metaData.author), wV(null !== (GV = oV.current.metaData.previewImage) && void 0 !== GV ? GV : ""))
-         })).catch((VV => {
-           console.warn(`Failed to fetch texture pack ${GV}`, VV)
-         }))
-       }), [GV]), (0, jV.jsxs)(yV.e, {
-         level: 3,
-         "data-pad-focusable": !0,
-         "aria-disabled": dV || void 0,
-         className: KV()("TexturePack", {
-           Selected: FV,
-           Custom: GV === iV.r.CUSTOM,
-           Disabled: dV
-         }),
-         onClick: () => {
- ... (123 more removed lines; see GitHub link above)
+         Pi.h.close({
+           gameState: "studio"
+         })
+       }), []), (0, zi.jsxs)("div", {
+         className: "StudioLayout AnimFadeIn",
+         children: [di && (0, zi.jsx)("aside", {
+           className: "StudioLayoutLeft",
+           children: (0, zi.jsx)(Zi.b, {})
+         }), (0, zi.jsxs)("div", {
+           className: "StudioLayoutRight",
+           children: [(0, zi.jsxs)("div", {
+             className: "StudioTop",
+             children: [(0, zi.jsx)(Si.d, {
+               show: !0,
+               socialBarIsDocked: di
+             }), (0, zi.jsxs)("nav", {
+ ... (30 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/146.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/146.js` (22 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af)

#### 1. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L4)

```diff
-   38867: (VV, GV, FV) => {
+   8251: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L6-L7` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L6) · [Before (L6-L7)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L6-L7)

```diff
-       d: () => MV,
-       f: () => jV
+       b: () => Pi
```

#### 3. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L9-L125` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L8) · [Before (L9-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L9-L125)

```diff
-     var kV = FV(76),
-       iV = FV(1863),
-       lV = FV(1565),
-       fV = FV(1988),
-       KV = FV(6512),
-       yV = FV(8007),
-       IV = FV(1649),
-       dV = FV(1683),
-       XV = FV(1444);
- 
-     function MV(VV) {
-       let {
-         loading: GV,
-         schematics: FV,
-         onSchematicPicked: kV,
-         selectedSchematicIdList: iV = [],
- ... (101 more removed lines; see GitHub link above)
+     var ei = Ui(1320),
```

#### 4. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L127-L133` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L10-L16) · [Before (L127-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L127-L133)

```diff
-       lV = FV(1897),
-       fV = FV(1988),
-       KV = FV(5241),
-       yV = FV(862),
-       IV = FV(5179),
-       dV = FV(6555),
-       XV = FV(1444);
+       Wi = Ui(1845),
+       mi = Ui(1956),
+       li = Ui(5526),
+       Gi = Ui(829),
+       Ii = Ui(5444),
+       vi = Ui(6831),
+       Si = Ui(1366);
```

#### 5. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L140-L141` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L23-L24) · [Before (L140-L141)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L140-L141)

```diff
-         kV = (0, IV.h)(GV, FV),
-         MV = (0, KV.g)(kV),
+         ei = (0, Ii.c)(ui, Ui),
+         Pi = (0, li.f)(ei),
```

#### 6. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L145` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L28) · [Before (L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L145)

```diff
-         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
+         children: [Pi.isLoading && !Di && (0, Si.jsx)(mi.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L148` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L31) · [Before (L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L148)

```diff
-           className: iV()("SchematicImage", dV.h, {
+           className: Ri()("SchematicImage", vi.j, {
```

#### 8. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L164-L166` → after: `L47-L49`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L47-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L47-L49) · [Before (L164-L166)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L164-L166)

```diff
-   8111: (VV, GV, FV) => {
-     FV.d(GV, {
-       c: () => eV
+   8233: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => gi
```

#### 9. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L168-L169` → after: `L51-L53`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR51) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L51-L53)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L51-L53) · [Before (L168-L169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L168-L169)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
+     Ui(8242);
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 10. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L171-L189` → after: `L55-L74`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR55) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L55-L74)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L55-L74) · [Before (L171-L189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L171-L189)

```diff
-       fV = FV(8070),
-       KV = FV(1988),
-       yV = FV(1565),
-       IV = FV(6152),
-       dV = FV(6328),
-       XV = FV(1897),
-       MV = FV(6159),
-       LV = FV(8115),
-       jV = FV(8133),
-       RV = FV(1444);
- 
-     function eV(VV) {
-       let {
-         folderName: GV,
-         onTexturePackUpdated: iV,
-         disabled: eV = !1,
- ... (3 more removed lines; see GitHub link above)
+       mi = Ui(476),
+       li = Ui(1294),
+       Gi = Ui(764),
+       Ii = Ui(1470),
+       vi = Ui(1397),
+       Si = Ui(1996),
+       Pi = Ui(8251),
+       Di = Ui(1939),
+       Zi = Ui(8257),
+       Xi = Ui(1956),
+       Qi = Ui(2013),
+       zi = Ui(3092),
+       Yi = Ui(1845),
+       di = Ui(1292),
+       si = Ui(4753),
+       Oi = Ui(8259),
+ ... (4 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L192-L206` → after: `L77-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L77-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L77-L116) · [Before (L192-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L192-L206)

```diff
-       } = (0, yV.D)(), [oV, OV] = (0, kV.useState)(!1), [tV, qV] = (0, kV.useState)(null), [AV, TV] = (0, kV.useState)([]), cV = (0, kV.useRef)(null);
-       async function pV(VV) {
-         OV(!0), TV([]), cV.current = null;
-         try {
-           const {
-             texturePackJson: GV,
-             warnings: kV
-           } = await (0, IV.l)(VV);
-           if ("customGame" === YV && (0, dV.l)(GV)) return void qV(wV(dV.c));
-           if (void 0 !== gV) {
-             const VV = JSON.stringify(GV).length / 1048576;
-             if (VV > gV) return void qV(wV("customTexturePack:packTooBig", {
-               size: VV.toFixed(1),
-               max: gV
-             }))
+       } = (0, Ii.H)(), ui = (0, Qi.useNavigatePreserveSearch)(), Ui = (0, si.j)(), Ri = (0, ei.useMemo)((() => [...di.e].sort(((ui, ei) => {
+         var Ri, Wi;
+         const mi = (null !== (Ri = (0, si.c)(ei, Ui)) && void 0 !== Ri ? Ri : 0) - (null !== (Wi = (0, si.c)(ui, Ui)) && void 0 !== Wi ? Wi : 0);
+         return 0 !== mi ? mi : (0, ti.s)(ui, ii).localeCompare((0, ti.s)(ei, ii))
+       }))), [Ui, ii]);
+       return (0, Ti.jsxs)(Ti.Fragment, {
+         children: [(0, Ti.jsx)("div", {
+           className: "StudioPageHeader",
+           children: (0, Ti.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: ii("studio:firstPartyGames")
+           })
+         }), (0, Ti.jsx)(Zi.e, {
+           className: "StudioTable AnimFadeIn",
+           columns: [{
+             key: "game",
+ ... (24 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L344` → after: `L125-L159`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L125-L159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L125-L159) · [Before (L344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L344)

```diff
-       } = (0, lV.D)(), XV = (0, kV.useRef)(null);
+       } = (0, Ii.H)(), ui = (0, Qi.useNavigatePreserveSearch)(), {
+         userContext: Ui,
+         isUserContextUpdating: Ri
+       } = (0, vi.d)(), {
+         isCreating: di,
+         create: si
+       } = (0, zi.j)(), [gi, ri] = (0, ei.useState)(null), [ki, ji] = (0, ei.useState)(null), [ni, Vi] = (0, ei.useState)(!1);
+       (0, ei.useEffect)((() => {
+         Ri || (Vi(!1), Si.d.getPublishedGamePreviews(Ui, {
+           searchQuery: null,
+           pageNumber: 1,
+           pageSize: 50,
+           onlyFavouriteGames: !1,
+           onlyOwnedGames: !0,
+           onlyApprovedGames: !1,
+           schematicIdsToExclude: [],
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L346-L355` → after: `L161-L229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L161-L229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L161-L229) · [Before (L346-L355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L346-L355)

```diff
-         className: "PackPickButtons",
-         "data-pad-mouse-only": !0,
-         children: [(0, yV.jsx)("input", {
-           ref: XV,
-           type: "file",
-           accept: ".zip,application/zip",
-           hidden: !0,
-           onChange: function(VV) {
-             const GV = Array.from(VV.target.files);
-             VV.target.value = "", fV(GV)
+         className: "StudioPage StudioGameList",
+         children: [(0, Ti.jsxs)("div", {
+           className: "StudioPageHeader",
+           children: [(0, Ti.jsx)("h1", {
+             className: "StudioPageTitle",
+             children: ii("studio:myGames")
+           }), (0, Ti.jsxs)(Di.j, {
+             onClick: si,
+             loading: di,
+             children: [(0, Ti.jsx)(Yi.e, {
+               name: "plus"
+             }), " ", ii("homePage:createCustomGame")]
+           })]
+         }), Ei && (0, Ti.jsx)("div", {
+           className: "StudioPageLoader AnimFadeIn",
+           children: (0, Ti.jsx)(Xi.e, {})
+ ... (53 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L357-L367` → after: `L231`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR231) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L231) · [Before (L357-L367)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L357-L367)

```diff
-         }), IV() && (0, yV.jsx)(iV.d, {
-           disabled: GV,
-           onClick: FV,
-           children: dV("general:chooseFolder")
-         }), (0, yV.jsx)(iV.d, {
-           disabled: GV,
-           onClick: () => {
-             (0, KV.d)(XV.current)
-           },
-           children: dV("general:chooseZip")
-         })]
+         }), Ni && (0, Ti.jsx)(qi, {})]
```

#### 15. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L371` → after: `L235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L235) · [Before (L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L371)

```diff
-   8107: (VV, GV, FV) => {
+   8259: (ii, ui, Ui) => {
```

#### 16. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L492-L566` → after: `L240-L248`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR240) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L240-L248)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L240-L248) · [Before (L492-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L492-L566)

```diff
-     var kV = FV(8120);
-     const iV = [VV => VV.strict ? "strict" : "nonStrict", VV => VV.program];
- 
-     function lV(VV, GV) {
-       let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
-       const kV = {};
-       for (const iV in FV) kV[iV] = `\0${iV}\0`;
-       return VV(GV, kV).replace(/\0(\w+)\0/g, ((VV, GV) => FV[GV]))
-     }
- 
-     function fV(VV) {
-       return null === VV.file ? null : VV.line > 0 ? `${VV.file}:${VV.line}` : VV.file
-     }
- 
-     function KV(VV) {
-       const GV = new Map(VV.map((VV => [yV(VV).join("."), VV])));
- ... (59 more removed lines; see GitHub link above)
+     var ei = Ui(764),
+       Ri = Ui(1470),
+       Wi = Ui(1815),
+       mi = Ui(2038),
+       li = Ui(1366);
+ 
+     function Gi(ii) {
+       let {
+         ccu: ui
```

#### 17. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L570-L579` → after: `L252-L272`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR252) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L252-L272)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L252-L272) · [Before (L570-L579)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L570-L579)

```diff
-       } = (0, RV.D)(), [kV, iV] = (0, XV.useState)(null), {
-         getRootProps: lV,
-         getInputProps: fV,
-         isDragActive: KV
-       } = (0, yV.c)({
-         onDrop: VV => {
-           VV.length > 0 && iV(VV[0])
-         },
-         useFsAccessApi: !1
-       }), IV = kV && kV.size > 1024 * jV.zc;
+       } = (0, Ri.H)(), mi = Ui("studio:liveCcu", {
+         players: (0, ei.Q)(ui)
+       });
+       return (0, li.jsx)(Wi.i, {
+         tooltipInner: mi,
+         hoverOnly: !0,
+         children: (0, li.jsx)("span", {
+           className: "StudioTableThumbnailCcu SmallTextBold",
+           role: "img",
+           "aria-label": mi,
+           children: (0, ei.Q)(ui)
+         })
+       })
+     }
+ 
+     function Ii(ii) {
+ ... (5 more added lines; see GitHub link above)
```

#### 18. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L581` → after: `L274`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR274) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L274) · [Before (L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L581)

```diff
-         className: "SchematicUploadContainer",
+         className: "StudioTableGameCell",
```

#### 19. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L583-L613` → after: `L276-L278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR276) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L276-L278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L276-L278) · [Before (L583-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L583-L613)

```diff
-           ...lV({
-             className: dV()("SchematicUpload", {
-               ActiveDrag: KV
-             })
-           }),
-           children: [(0, wV.jsx)("input", {
-             ...fV({
-               accept: ".bloxdschem"
-             })
-           }), !KV && kV ? (0, wV.jsxs)(wV.Fragment, {
-             children: [(0, wV.jsx)("div", {
-               className: dV()("SchematicUploadIcon", "Active", {
-                 TooBig: IV
-               }),
-               children: (0, wV.jsx)(eV.e, {
-                 name: "file-lines"
- ... (15 more removed lines; see GitHub link above)
+           className: "StudioTableThumbnail",
+           children: [ui, null !== ei && (0, li.jsx)(Gi, {
+             ccu: ei
```

#### 20. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L615-L623` → after: `L280-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR280) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L280-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L280-L282) · [Before (L615-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L615-L623)

```diff
-         }), (0, wV.jsx)(LV.h, {
-           disabled: IV || !kV,
-           className: "SchematicUploadButton",
-           onClick: () => {
-             !IV && kV && GV(kV)
-           },
-           children: IV ? FV("worldBuilder:fileTooBig", {
-             maxSizeKb: jV.zc
-           }) : FV("worldBuilder:upload")
+         }), (0, li.jsx)("span", {
+           className: "StudioTableGameName",
+           children: Ui
```

#### 21. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L630-L672` → after: `L289-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR289) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L289-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L289-L328) · [Before (L630-L672)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L630-L672)

```diff
-         ownedSchematics: GV,
-         onClose: FV,
-         onChosenPreset: kV,
-         onChosenFile: iV
-       } = VV;
-       const {
-         t: lV
-       } = (0, RV.D)();
-       return (0, wV.jsxs)(wV.Fragment, {
-         children: [(0, wV.jsx)(YV.d, {
-           role: "heading",
-           "aria-level": 1,
-           children: lV("worldBuilder:loadSchematic")
-         }), (0, wV.jsxs)("div", {
-           className: "SchematicPopupBody",
-           children: [(0, wV.jsx)("h2", {
- ... (27 more removed lines; see GitHub link above)
+         game: ui
+       } = ii;
+       return (0, li.jsx)("img", {
+         className: "StudioTableThumbnailImage",
+         src: (0, mi.o)(ui),
+         alt: ""
+       })
+     }
+   },
+   8257: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => li
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+ ... (24 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/146.js` (Changed code · before: `L1055-L1159` → after: `L333`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3afR333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-83c0862426a4a70946f3baa5b431d148ba281a092db2c6fcfecf66720db1e3af) · [After (L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/146.js#L333) · [Before (L1055-L1159)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/146.js#L1055-L1159)

```diff
-   8143: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       return fV(VV, GV)
-     }
- 
-     function iV(VV, GV) {
-       return fV(lV(VV), lV(GV))
-     }
- 
-     function lV(VV) {
-       var GV, FV, kV, iV, lV;
-       return {
-         textureOverrides: null !== (GV = VV.textureOverrides) && void 0 !== GV ? GV : {},
-         modelOverrides: null !== (FV = VV.modelOverrides) && void 0 !== FV ? FV : {},
-         skyBoxes: null !== (kV = VV.skyBoxes) && void 0 !== kV ? kV : {},
-         customCss: null !== (iV = VV.customCss) && void 0 !== iV ? iV : {
- ... (89 more removed lines; see GitHub link above)
+   8242: () => {}
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/147.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/147.js` (12 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05)

#### 1. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L4-L61` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L4) · [Before (L4-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L4-L61)

```diff
-   10094: (VV, GV, FV) => {
-     function kV(VV, GV) {
-       return VV.active.reduce(((VV, GV) => VV + GV.cores), GV)
-     }
- 
-     function iV(VV, GV, FV) {
-       const iV = GV - VV.freeCores;
-       if (iV <= 0) return null;
-       const lV = kV(VV, GV);
-       if (VV.ownedCores < GV) return {
-         shortBy: iV,
-         kind: "ownTooFew",
-         owned: VV.ownedCores,
-         delegated: lV - GV,
-         upgradeTo: lV
-       };
- ... (42 more removed lines; see GitHub link above)
+   8251: (ii, ui, Ui) => {
```

#### 2. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L63-L71` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L6) · [Before (L63-L71)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L63-L71)

```diff
-       c: () => iV,
-       f: () => fV,
-       i: () => kV,
-       j: () => lV
-     })
-   },
-   10060: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       default: () => rV
+       b: () => Pi
```

#### 3. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L73-L459` → after: `L8`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L8) · [Before (L73-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L73-L459)

```diff
-     var kV = FV(76),
-       iV = FV(10066),
-       lV = FV(10068),
-       fV = FV(10076),
-       KV = FV(10078),
-       yV = FV(7623),
-       IV = FV(1565),
-       dV = FV(1897),
-       XV = FV(1988),
-       MV = FV(10083),
-       LV = FV(1979),
-       jV = FV(10036),
-       RV = FV(1472),
-       eV = FV(4886),
-       gV = FV(10091),
-       YV = FV(10094),
- ... (371 more removed lines; see GitHub link above)
+     var ei = Ui(1320),
```

#### 4. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L461-L467` → after: `L10-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R10) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L10-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L10-L16) · [Before (L461-L467)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L461-L467)

```diff
-       lV = FV(1897),
-       fV = FV(1988),
-       KV = FV(5241),
-       yV = FV(862),
-       IV = FV(5179),
-       dV = FV(6555),
-       XV = FV(1444);
+       Wi = Ui(1845),
+       mi = Ui(1956),
+       li = Ui(5526),
+       Gi = Ui(829),
+       Ii = Ui(5444),
+       vi = Ui(6831),
+       Si = Ui(1366);
```

#### 5. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L474-L475` → after: `L23-L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L23-L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L23-L24) · [Before (L474-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L474-L475)

```diff
-         kV = (0, IV.h)(GV, FV),
-         MV = (0, KV.g)(kV),
+         ei = (0, Ii.c)(ui, Ui),
+         Pi = (0, li.f)(ei),
```

#### 6. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L479` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L28) · [Before (L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L479)

```diff
-         children: [MV.isLoading && !LV && (0, XV.jsx)(fV.c, {
+         children: [Pi.isLoading && !Di && (0, Si.jsx)(mi.e, {
```

#### 7. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L482` → after: `L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L31) · [Before (L482)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L482)

```diff
-           className: iV()("SchematicImage", dV.h, {
+           className: Ri()("SchematicImage", vi.j, {
```

#### 8. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L498` → after: `L47-L403`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R47) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L47-L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L47-L403) · [Before (L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L498)

```diff
-   10038: (VV, GV, FV) => {
+   9907: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       default: () => Fi
+     });
+     Ui(8242);
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(476),
+       li = Ui(9905),
+       Gi = Ui(1294),
+       Ii = Ui(764),
+       vi = Ui(1292),
+       Si = Ui(1470),
+       Pi = Ui(1996),
+       Di = Ui(6855),
+ ... (341 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L500` → after: `L405-L406`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L405-L406)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L405-L406) · [Before (L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L500)

```diff
-       d: () => KV
+       d: () => vi,
+       f: () => Ii
```

#### 10. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L502-L513` → after: `L408-L430`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R408) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L408-L430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L408-L430) · [Before (L502-L513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L502-L513)

```diff
-     var kV = FV(76),
-       iV = FV(2054),
-       lV = FV(2645),
-       fV = FV(1422);
- 
-     function KV() {
-       const VV = (0, iV.o)();
-       (0, kV.useEffect)((() => {
-         lV.gameBridge.send("leaveGame", {
-           reloadPath: null
-         }), fV.f.close({
-           gameState: "landingPage"
+     var ei = Ui(764),
+       Ri = Ui(1470),
+       Wi = Ui(1815),
+       mi = Ui(2038),
+       li = Ui(1366);
+ 
+     function Gi(ii) {
+       let {
+         ccu: ui
+       } = ii;
+       const {
+         t: Ui
+       } = (0, Ri.H)(), mi = Ui("studio:liveCcu", {
+         players: (0, ei.Q)(ui)
+       });
+       return (0, li.jsx)(Wi.i, {
+ ... (7 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L515-L518` → after: `L432-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R432) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L432-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L432-L532) · [Before (L515-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L515-L518)

```diff
-       }), [VV.key])
-     }
-   },
-   10036: (VV, GV, FV) => {
+       })
+     }
+ 
+     function Ii(ii) {
+       let {
+         thumbnail: ui,
+         name: Ui,
+         ccu: ei = null
+       } = ii;
+       return (0, li.jsxs)("div", {
+         className: "StudioTableGameCell",
+         children: [(0, li.jsxs)("div", {
+           className: "StudioTableThumbnail",
+           children: [ui, null !== ei && (0, li.jsx)(Gi, {
+             ccu: ei
+           })]
+ ... (85 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/147.js` (Changed code · before: `L522-L542` → after: `L536-L607`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05R536) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-4634e2dc0515f89b04ab591dbeebdcdb3e3414e0ca8395d82dc19f17bb023e05) · [After (L536-L607)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/147.js#L536-L607) · [Before (L522-L542)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/147.js#L522-L542)

```diff
-     var kV = FV(797),
-       iV = FV(2043),
-       lV = FV(7053),
-       fV = FV(10038),
-       KV = FV(1472);
- 
-     function yV() {
-       let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-       const GV = (0, iV.useNavigatePreserveSearch)(),
-         {
-           userContext: FV
-         } = (0, KV.e)();
-       (0, fV.d)();
-       const yV = () => {
-         const lV = (0, iV.getPreviousLocation)();
-         null !== VV ? GV(lV === VV ? -1 : VV) : null === lV || lV.startsWith("/play") ? GV((0, kV.h)({
- ... (5 more removed lines; see GitHub link above)
+     const ei = {
+       1: Ui(9742),
+       2: Ui(9748),
+       3: Ui(9755)
+     }
+   },
+   8257: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => li
+     });
+     var ei = Ui(80),
+       Ri = Ui(1320),
+       Wi = Ui.n(Ri),
+       mi = Ui(1366);
+ 
+     function li(ii) {
+ ... (56 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/148.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/148.js` (102 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162)

#### 1. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L2)

```diff
- export const ids = [148, 277];
+ export const ids = [148];
```

#### 2. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L4)

```diff
-   42647: (VV, GV, FV) => {
+   8251: (ii, ui, Ui) => {
```

#### 3. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L6-L10` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L6) · [Before (L6-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L6-L10)

```diff
-       b: () => YV,
-       f: () => qV,
-       g: () => tV,
-       k: () => gV,
-       o: () => OV
+       b: () => Pi
```

#### 4. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L12-L31` → after: `L8-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R8) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L8-L16) · [Before (L12-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L12-L31)

```diff
-     var kV = FV(76),
-       iV = FV(89),
-       lV = FV(4056),
-       fV = FV(42242),
-       KV = FV(12934),
-       yV = FV(2645),
-       IV = FV(5006),
-       dV = FV(1754),
-       XV = FV(21),
-       MV = FV(481),
-       LV = FV(1428),
-       jV = FV(1966),
-       RV = FV(12943),
-       eV = (FV(42217), FV(1444));
-     const gV = Object.entries(lV.g),
-       YV = 3e4;
- ... (4 more removed lines; see GitHub link above)
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(1845),
+       mi = Ui(1956),
+       li = Ui(5526),
+       Gi = Ui(829),
+       Ii = Ui(5444),
+       vi = Ui(6831),
+       Si = Ui(1366);
```

#### 5. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L34-L48` → after: `L19-L44`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L19-L44)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L19-L44) · [Before (L34-L48)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L34-L48)

```diff
-       let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : wV();
-       if ("all" === VV || yV.gameBridge.latest("connectedGame").replay) return gV.map((VV => {
-         let [GV] = VV;
-         return GV
-       }));
-       if (null === GV) return [];
-       const FV = new Set;
-       for (const lV of GV.ids) {
-         var kV, iV;
-         FV.add(null === (kV = GV.byId[lV]) || void 0 === kV || null === (iV = kV.cosmetics) || void 0 === iV ? void 0 : iV.profileEffect)
-       }
-       return gV.flatMap((VV => {
-         let [GV] = VV;
-         return FV.has(GV) ? [GV] : []
-       }))
+       let {
+         game: ui
+       } = ii;
+       const Ui = (0, Gi.is99NightsCrazyGamesBundle)() ? "large" : "small",
+         ei = (0, Ii.c)(ui, Ui),
+         Pi = (0, li.f)(ei),
+         Di = void 0 !== Pi.blurhash;
+       return (0, Si.jsxs)("div", {
+         className: "SchematicImageContainer",
+         children: [Pi.isLoading && !Di && (0, Si.jsx)(mi.e, {
+           loaderType: "Secondary"
+         }), !Pi.failed && (null !== Pi.src || Di) && (0, Si.jsx)("div", {
+           className: Ri()("SchematicImage", vi.j, {
+             SchematicImageFadeIn: Pi.fadeIn && !Di
+           }),
+           style: (0, vi.g)(Pi),
+ ... (10 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L52-L63` → after: `L61-L68`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L61-L68)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L61-L68) · [Before (L52-L63)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L52-L63)

```diff
-       var GV;
-       const FV = wV(),
-         kV = oV(VV, FV).filter((VV => !(0, IV.l)((0, IV.b)(VV)))),
-         iV = null === FV ? void 0 : function(VV) {
-           var GV, FV, kV;
-           return null === VV.localId ? void 0 : null !== (GV = null === (FV = VV.byId[VV.localId]) || void 0 === FV || null === (kV = FV.cosmetics) || void 0 === kV ? void 0 : kV.profileEffect) && void 0 !== GV ? GV : void 0
-         }(FV),
-         lV = null !== (GV = kV.find((VV => VV === iV))) && void 0 !== GV ? GV : kV[0];
-       return void 0 === lV ? void 0 : gV.findIndex((VV => {
-         let [GV] = VV;
-         return GV === lV
-       }))
+       return Array.isArray(ii) ? ii.map((ii => "object" === typeof ii && "style" in ii && ii.style ? {
+         ...ii,
+         style: {
+           ...ii.style,
+           colour: void 0,
+           color: void 0
+         }
+       } : ii)) : ii
```

#### 7. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L66-L145` → after: `L71-L104`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R71) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L71-L104)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L71-L104) · [Before (L66-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L66-L145)

```diff
-     function tV() {
-       const [VV, GV] = (0, kV.useState)(null), FV = (0, kV.useRef)((() => {})), iV = (0, KV.g)("chat effect", (VV => {
-         const kV = "all" === (0, dV.n)("chatWarm") ? "all" : "present",
-           iV = (0, KV.f)(Object.values(fV.b), YV, {
-             lowPriority: !0
-           });
-         let lV = "drew",
-           yV = null,
-           jV = !1,
-           eV = !1,
-           wV = !1,
-           tV = !1,
-           qV = !1;
-         const AV = () => {
-             var VV;
-             if (tV) return;
- ... (64 more removed lines; see GitHub link above)
+     function Pi(ii) {
+       var ui, Ui;
+       let {
+         title: Ri,
+         buttonText: Pi,
+         onClick: Di,
+         analyticsClick: Zi,
+         touchPressOn: Xi,
+         compact: Qi = !1
+       } = ii;
+       return (0, vi.jsxs)(ei.e, {
+         level: 2,
+         className: Wi()("ShopHyperOffer", {
+           Compact: Qi
+         }),
+         "data-pad-focusable": !0,
+ ... (18 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L150` → after: `L118-L123`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L118-L123)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L118-L123) · [Before (L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L150)

```diff
-         index: GV
+         columns: ui,
+         rows: Ui,
+         getRowKey: Ri,
+         renderRow: li,
+         className: Gi,
+         style: Ii
```

#### 9. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L152-L171` → after: `L125-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R125) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L125-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L125-L139) · [Before (L152-L171)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L152-L171)

```diff
-       const FV = gV[GV];
-       if (void 0 === FV) return null;
-       const [, kV] = FV;
-       return (0, iV.createPortal)((0, eV.jsx)("div", {
-         className: "ChatMessages ChatEffectPrewarm",
-         "aria-hidden": !0,
-         children: (0, eV.jsxs)("div", {
-           className: "MessageWrapper ChatMsgSelectWrapper Still",
-           children: [(0, eV.jsx)(kV, {
-             className: "ChatMessageBackground",
-             simple: !0
-           }), (0, eV.jsx)("div", {
-             className: "TextFromServer",
-             children: (0, eV.jsx)("div", {
-               className: "IndividualText",
-               children: "Bloxd: gg"
- ... (4 more removed lines; see GitHub link above)
+       return (0, mi.jsxs)("table", {
+         className: Wi()("Table", Gi),
+         style: Ii,
+         children: [(0, mi.jsx)("thead", {
+           children: (0, mi.jsx)("tr", {
+             children: ui.map((ii => (0, mi.jsx)("th", {
+               children: ii.header
+             }, ii.key)))
+           })
+         }), (0, mi.jsx)("tbody", {
+           children: Ui.map(((ii, ui) => (0, mi.jsx)(ei.Fragment, {
+             children: li(ii, ui)
+           }, Ri(ii))))
+         })]
+       })
```

#### 10. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L174` → after: `L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L142) · [Before (L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L174)

```diff
-   42367: (VV, GV, FV) => {
+   42275: (ii, ui, Ui) => {
```

#### 11. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L180-L182` → after: `L149-L150`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L149-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L149-L150) · [Before (L180-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L180-L182)

```diff
-       o: () => MV,
-       q: () => wV,
-       t: () => gV
+       p: () => Di,
+       q: () => Ii
```

#### 12. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L184-L192` → after: `L152-L155`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R152) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L152-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L152-L155) · [Before (L184-L192)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L184-L192)

```diff
-     var kV = FV(39246),
-       iV = FV(4327),
-       lV = FV(4334),
-       fV = FV(12809),
-       KV = FV(1966),
-       yV = FV(6679),
-       IV = FV(76),
-       dV = FV(89),
-       XV = FV(1444);
+     var ei = Ui(31),
+       Ri = Ui(1771);
+     const Wi = "clientGameKillfeedChanged";
+     let mi = null;
```

#### 13. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L195-L198` → after: `L158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R158) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L158) · [Before (L195-L198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L195-L198)

```diff
-       var VV;
-       return (0, KV.f)(iV.d, (0, iV.A)()), (0, XV.jsx)(XV.Fragment, {
-         children: null === (VV = (0, iV.A)()) || void 0 === VV ? void 0 : VV.content
-       })
+       return (0, Ri.d)() ? null : mi
```

#### 14. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L201-L215` → after: `L161-L162`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L161-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L161-L162) · [Before (L201-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L201-L215)

```diff
-     function LV(VV) {
-       var GV;
-       let {
-         show: FV
-       } = VV;
-       (0, KV.f)(iV.d, (0, iV.A)());
-       const yV = null === (GV = (0, iV.A)()) || void 0 === GV ? void 0 : GV.menu;
-       return (0, IV.useEffect)((() => {
-         var VV;
-         FV || (null === yV || void 0 === yV || null === (VV = yV.onClose) || void 0 === VV || VV.call(yV), (0, lV.p)())
-       }), [FV, yV]), (0, IV.useEffect)((() => FV ? (0, fV.h)(lV.w, lV.i) : void 0), [FV]), (0, XV.jsx)(kV.b, {
-         showing: FV,
-         globallyUniqueKey: "clientGameMenu",
-         children: null === yV || void 0 === yV ? void 0 : yV.content
-       })
+     function Gi() {
+       ei.h.dS(Wi)
```

#### 15. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L220-L221` → after: `L166-L174`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R166) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L166-L174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L166-L174) · [Before (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L220-L221)

```diff
-       let GV = jV.get(VV);
-       return GV || (GV = new yV.b, jV.set(VV, GV)), GV
+       return mi = ii, Gi(), () => {
+         mi === ii && (mi = null, Gi())
+       }
+     }
+     const vi = "clientGameHeldItemLabelChanged";
+     let Si = null;
+ 
+     function Pi() {
+       return (0, Ri.d)() ? null : Si
```

#### 16. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L225-L233` → after: `L178-L204`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L178-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L178-L204) · [Before (L225-L233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L225-L233)

```diff
-       let {
-         placement: GV = "bottom"
-       } = VV;
-       const FV = (0, IV.useRef)(null);
-       return (0, IV.useLayoutEffect)((() => RV(GV).claim(FV.current)), [GV]), (0, XV.jsx)("div", {
-         ref: FV,
-         id: `clientGameHud-${GV}`,
-         style: {
-           display: "contents"
+       return Si = ii, ei.h.dS(vi), () => {
+         Si === ii && (Si = null, ei.h.dS(vi))
+       }
+     }
+   },
+   65361: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       e: () => Wi,
+       h: () => mi
+     });
+     var ei = Ui(31),
+       Ri = Ui(1867);
+     class Wi {
+       constructor(ii, ui) {
+         this.sliceEvent = ii, this.slices = ui, this.seq = 0
+       }
+ ... (11 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L235` → after: `L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L206) · [Before (L235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L235)

```diff
-       })
+       }
```

#### 18. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L238-L239` → after: `L209-L210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R209) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L209-L210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L209-L210) · [Before (L238-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L238-L239)

```diff
-     function gV(VV) {
-       return (0, yV.f)(RV(VV))
+     function mi(ii, ui) {
+       return (0, Ri.c)(ii.sliceEvent(ui), (() => ii.get(ui)))
```

#### 19. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L244-L245` → after: `L224-L226`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L224-L226)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L224-L226) · [Before (L244-L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L244-L245)

```diff
-         children: GV,
-         placement: FV = "bottom"
+         place: ui,
+         hidden: Ui = !1,
+         children: ei
```

#### 20. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L247-L260` → after: `L228-L239`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R228) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L228-L239)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L228-L239) · [Before (L247-L260)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L247-L260)

```diff
-       const kV = gV(FV);
-       return kV ? (0, dV.createPortal)(GV, kV) : null
-     }
-     const wV = new yV.b;
- 
-     function oV() {
-       const VV = (0, yV.f)(wV);
-       return (0, XV.jsx)("div", {
-         className: "ClientGameTopCentre",
-         style: null === VV ? void 0 : {
-           "--top-hud-floor": `${VV}px`
-         },
-         children: (0, XV.jsx)(eV, {
-           placement: "topCentre"
+       return "OverHotbar" !== ui ? (0, mi.jsx)("div", {
+         className: Ri()("ClientGameCentreSlot", ui, {
+           Hidden: Ui
+         }),
+         children: ei
+       }) : (0, mi.jsx)(Wi.g, {
+         children: (0, mi.jsx)("div", {
+           className: "ClientGameOverHotbar",
+           children: (0, mi.jsx)("div", {
+             className: "ClientGameCentreSlot OverHotbar",
+             children: ei
+           })
```

#### 21. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L265` → after: `L244`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R244) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L244) · [Before (L265)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L265)

```diff
-   42164: (VV, GV, FV) => {
+   65337: (ii, ui, Ui) => {
```

#### 22. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L267-L271` → after: `L246-L328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R246) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L246-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L246-L328) · [Before (L267-L271)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L267-L271)

```diff
-       b: () => aV,
-       f: () => TV,
-       g: () => cV,
-       h: () => qV,
-       j: () => AV
+       d: () => mi,
+       e: () => Gi
+     });
+     var ei = Ui(65339),
+       Ri = Ui(45332),
+       Wi = Ui(31);
+     const mi = "clientGame:mapVote";
+     class li {
+       constructor(ii, ui) {
+         this.dS = ii, this.api = ui, this.view = {
+           hidden: !1,
+           pending: null
+         }, this.unsent = !1, this.spacingTimer = null, this.cardsKey = "", this.pendingTimer = null, this.vote = ii => {
+           this.unsent = !0, this.set({
+             hidden: !0,
+             pending: ii
+ ... (67 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L273-L274` → after: `L330-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R330) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L330-L331) · [Before (L273-L274)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L273-L274)

```diff
-     var kV = FV(76),
-       iV = FV(1414),
+     var ei = Ui(80),
+       Ri = Ui(1320),
```

#### 24. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L276-L292` → after: `L333-L381`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L333-L381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L333-L381) · [Before (L276-L292)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L276-L292)

```diff
-       fV = FV(5036),
-       KV = FV(481),
-       yV = FV(4304),
-       IV = FV(6467),
-       dV = FV(27),
-       XV = FV(2674),
-       MV = FV(36),
-       LV = FV(2696),
-       jV = FV(21),
-       RV = FV(2612),
-       eV = FV(1909),
-       gV = FV(12964),
-       YV = FV(2636),
-       wV = FV(1565),
-       oV = FV(42171),
-       OV = FV(1444);
- ... (1 more removed lines; see GitHub link above)
+       mi = Ui(65339),
+       li = Ui(42352),
+       Gi = Ui(1845),
+       Ii = Ui(39317),
+       vi = Ui(2691),
+       Si = Ui(2679),
+       Pi = Ui(8251),
+       Di = Ui(1557),
+       Zi = Ui(4460),
+       Xi = Ui(2586),
+       Qi = Ui(7288),
+       zi = Ui(5671),
+       Yi = Ui(1928),
+       di = Ui(1598),
+       si = Ui(1609),
+       Oi = Ui(22),
+ ... (33 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L295-L299` → after: `L384-L385`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R384) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L384-L385)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L384-L385) · [Before (L295-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L295-L299)

```diff
-       const {
-         loadingOverlayVisible: VV,
-         menuStack: GV
-       } = (0, jV.l)(["loadingOverlayVisible", "menuStack"]), FV = (0, IV.c)();
-       return VV || GV.length > 0 || FV
+       var ii, ui;
+       return null !== (ii = null === (ui = Vi(mi.c)) || void 0 === ui ? void 0 : ui.price) && void 0 !== ii ? ii : null
```

#### 26. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L302-L308` → after: `L388-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R388) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L388-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L388-L391) · [Before (L302-L308)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L302-L308)

```diff
-     function AV(VV, GV, FV) {
-       const iV = (0, kV.useRef)(FV);
-       iV.current = FV;
-       const lV = (0, kV.useRef)({
-         card: VV,
-         ms: 0
-       });
+     function bi(ii, ui, Ui, Ri) {
+       const {
+         t: Wi
+       } = (0, qi.H)(), [li, Gi] = (0, ei.useState)(!1), [Ii, vi] = (0, ei.useState)(!1), Si = Ri && "open" === (null === ii || void 0 === ii ? void 0 : ii[0]) ? ii[1] : null, Pi = Ri && "pending" === (null === ii || void 0 === ii ? void 0 : ii[0]);
```

#### 27. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L310-L319` → after: `L393-L397`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L393-L397)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L393-L397) · [Before (L310-L319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L310-L319)

```diff
-         if (GV || null === VV) return;
-         lV.current.card !== VV && (lV.current = {
-           card: VV,
-           ms: 0
-         });
-         const FV = lV.current,
-           kV = performance.now(),
-           fV = setTimeout((() => {
-             iV.current()
-           }), tV - FV.ms);
+         if (!Ri) return;
+         ui.showAddMap(!0);
+         const ii = setInterval((() => {
+           ui.showAddMap(!0)
+         }), xi);
```

#### 28. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L321` → after: `L399-L407`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R399) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L399-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L399-L407) · [Before (L321)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L321)

```diff
-           clearTimeout(fV), FV.ms += performance.now() - kV
+           clearInterval(ii), ui.showAddMap(!1)
+         }
+       }), [Ri, ui]), (0, ei.useEffect)((() => {
+         if (!Ii) return;
+         const ii = setTimeout((() => {
+           vi(!1)
+         }), Hi.d);
+         return () => {
+           clearTimeout(ii)
```

#### 29. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L337-L359` → after: `L410-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R410) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L410-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L410-L447) · [Before (L337-L359)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L337-L359)

```diff
-       const RV = qV();
-       AV("done" === iV ? null : iV, RV, (() => {
-         IV("movement" === iV && (0, eV.k)() ? "padActions" : "done")
-       }));
-       const gV = MV.j.getItem(KV.nc) > 2,
-         YV = (!VV || GV) && XV && !1 !== FV,
-         wV = "padActions" === iV && LV,
-         tV = (0, kV.useRef)(null);
-       (0, oV.f)(!gV && !RV && YV, tV), (0, oV.f)(!gV && !RV && wV);
-       const TV = !gV && YV;
-       return (0, kV.useEffect)((() => {
-         TV && !RV && dV.i.wX("controlsTutorialShown", "movement")
-       }), [TV, RV]), gV ? (0, OV.jsx)(BV, {
-         showingMovementControls: !1
-       }) : (0, OV.jsxs)(OV.Fragment, {
-         children: [YV ? (0, OV.jsxs)("div", {
- ... (7 more removed lines; see GitHub link above)
+       const Di = Pi || void 0 !== ii && null !== ii && "open" !== ii[0];
+       (0, ei.useEffect)((() => {
+         Di && Ii && vi(!1)
+       }), [Di, Ii]), (0, ei.useEffect)((() => {
+         null === Si && Gi(!1)
+       }), [Si]);
+       return {
+         maps: Si,
+         adding: Pi || Ii,
+         pickerOpen: li && null !== Si,
+         pressAdd: () => {
+           (0, Ei.g)({
+             id: "map_vote.add_map"
+           }), Gi(!0)
+         },
+         pressBack: () => {
+ ... (22 more added lines; see GitHub link above)
```

#### 30. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L361-L398` → after: `L449-L458`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L449-L458)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L449-L458) · [Before (L361-L398)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L361-L398)

```diff
-             header: "Jump",
-             noaAction: "jump"
-           })]
-         }) : null, wV && (0, OV.jsx)(pV, {
-           covered: RV
-         }), (0, OV.jsx)(BV, {
-           showingMovementControls: "done" !== iV
-         })]
-       })
-     }));
- 
-     function cV() {
-       const VV = (0, eV.x)();
-       return (0, OV.jsxs)("div", {
-         className: "KeyControlDiv",
-         children: [(0, OV.jsx)("div", {
- ... (22 more removed lines; see GitHub link above)
+             name: Ri,
+             src: `/textures/games/${Ui}/${li}`
+           })).then((ii => {
+             (0, Ei.g)({
+               id: "map_vote.add_map_confirm",
+               value: null !== ii ? "buy" : null !== Ii && void 0 !== Ii ? Ii : "unknown"
+             }), null !== ii && (Gi(!1), vi(!0), ui.addMap(ei, ii))
+           }))
+         }
+       }
```

#### 31. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L403` → after: `L463-L464`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R463) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L463-L464)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L463-L464) · [Before (L403)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L403)

```diff
-         covered: GV
+         name: ui,
+         src: Ui
```

#### 32. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L407` → after: `L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R468) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L468) · [Before (L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L407)

```diff
-       } = (0, wV.D)(), kV = (0, yV.l)("useInventory");
+       } = (0, qi.H)();
```

#### 33. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L409-L423` → after: `L470-L479`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L470-L479)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L470-L479) · [Before (L409-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L409-L423)

```diff
-         className: lV()("ControlsTutorialDiv", {
-           Covered: GV
-         }),
-         children: [(0, OV.jsx)(aV, {
-           header: FV("controller:tutorialMine"),
-           noaAction: "primary-fire"
-         }), (0, OV.jsx)(aV, {
-           header: FV("controller:tutorialPlace"),
-           noaAction: "alt-fire"
-         }), !1 !== kV && (0, OV.jsx)(aV, {
-           header: FV("controller:tutorialInventory"),
-           noaAction: "OpenInventory"
-         }), (0, OV.jsx)(aV, {
-           header: FV("controller:tutorialPause"),
-           noaAction: "OpenSettings"
+         className: "MapAddConfirmCard",
+         children: [(0, Fi.jsx)("img", {
+           alt: "",
+           src: Ui
+         }), (0, Fi.jsx)("div", {
+           className: "MapAddConfirmName",
+           children: ui
+         }), (0, Fi.jsx)("div", {
+           className: "MapAddConfirmText",
+           children: ei("mapPick:confirmText")
```

#### 34. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L430-L431` → after: `L486`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R486) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L486)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L486) · [Before (L430-L431)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L430-L431)

```diff
-         header: GV,
-         noaAction: FV
+         price: ui
```

#### 35. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L433-L440` → after: `L488-L490`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R488) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L488-L490)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L488-L490) · [Before (L433-L440)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L433-L440)

```diff
-       return (0, OV.jsxs)("div", {
-         className: "KeyControlDiv",
-         children: [(0, OV.jsx)("div", {
-           className: "KeyHeader",
-           children: GV
-         }), (0, OV.jsx)(RV.e, {
-           noaAction: FV
-         })]
+       return (0, Fi.jsxs)("span", {
+         className: "MapAddPrice",
+         children: [(0, Fi.jsx)(Ni.k, {}), ui]
```

#### 36. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L446` → after: `L496-L498`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R496) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L496-L498)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L496-L498) · [Before (L446)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L446)

```diff
-         showingMovementControls: GV
+         adding: ui,
+         price: Ui,
+         onOpen: ei
```

#### 37. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L449-L487` → after: `L501-L512`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R501) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L501-L512)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L501-L512) · [Before (L449-L487)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L449-L487)

```diff
-         isTouchScreen: FV
-       } = (0, jV.l)(["isTouchScreen"]), iV = (0, eV.x)(), lV = (0, YV.b)("OpenShop"), [fV, KV] = (0, kV.useState)(!1), IV = `SeenShopControls|${(0,LV.g)("connectedGame",(VV=>VV.gameNameWithVariation))}`, RV = () => (!(0, eV.k)() || null !== (0, gV.e)("OpenShop")) && !MV.j.getItem … [truncated]
-         KV(!1)
-       }), 7e3));
-       (0, kV.useEffect)((() => {
-         let VV;
-         const GV = dV.i.subscribe("showShopTutorial", (() => {
-           RV() && (VV = wV())
-         }));
-         return () => {
-           clearTimeout(VV), dV.i.unsubscribe(GV)
-         }
-       }), [GV]);
-       const oV = (0, kV.useRef)();
-       return (0, yV.h)("currencyAmounts", (VV => {
-         if (RV()) {
- ... (23 more removed lines; see GitHub link above)
+         t: Ri
+       } = (0, qi.H)();
+       return (0, Fi.jsxs)("button", {
+         type: "button",
+         className: "MapAddHeaderButton",
+         disabled: ui,
+         ...(0, gi.h)(ei, "pointerup"),
+         children: [(0, Fi.jsx)(Gi.e, {
+           name: "plus"
+         }), Ri(ui ? "mapPick:adding" : "mapPick:addMapShort"), !ui && (0, Fi.jsx)(wi, {
+           price: Ui
+         })]
```

#### 38. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L540-L545` → after: `L516-L554`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R516) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L516-L554)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L516-L554) · [Before (L540-L545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L540-L545)

```diff
-     function cV() {
-       (0, kV.useEffect)((() => {
-         (0, AV.g)((() => {
-           for (const VV of Object.values(TV))(0, qV.m)(VV)
-         }))
-       }), [])
+     function Li(ii) {
+       let {
+         maps: ui,
+         imageDir: Ui,
+         onPick: ei,
+         onBack: Ri
+       } = ii;
+       const {
+         t: Wi
+       } = (0, qi.H)();
+       return (0, Fi.jsxs)("div", {
+         className: "MapAddPicker",
+         children: [(0, Fi.jsxs)("div", {
+           className: "MapVoteHeader MapAddPickerHeader",
+           children: [(0, Fi.jsx)("span", {
+             className: "MapVoteTitle",
+ ... (23 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L563-L599` → after: `L557-L584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R557) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L557-L584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L557-L584) · [Before (L563-L599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L563-L599)

```diff
-     function MV() {
-       const VV = 2e3,
-         [GV, FV] = (0, lV.useState)(null),
-         [kV, iV] = (0, lV.useState)(null),
-         fV = (0, lV.useRef)(null);
-       (0, IV.d)("showBottomMessage", (GV => {
-         let {
-           message: FV,
-           timeoutLength: kV = VV,
-           type: lV,
-           raised: KV
-         } = GV;
-         iV({
-           message: FV,
-           type: lV,
-           raised: KV
- ... (21 more removed lines; see GitHub link above)
+     function Ci(ii) {
+       let {
+         name: ui,
+         src: Ui,
+         onPick: Ri
+       } = ii;
+       const [Wi, mi] = (0, ei.useState)(!1);
+       return (0, Fi.jsxs)(Di.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: "MapAddPickerMap",
+         ...(0, gi.h)(Ri, "pointerup"),
+         children: [(0, Fi.jsx)("span", {
+           className: "MapAddPickerMapImage",
+ ... (12 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L606-L620` → after: `L587-L605`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L587-L605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L587-L605) · [Before (L606-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L606-L620)

```diff
-     function gV() {
-       let VV;
-       const GV = () => {
-           clearTimeout(VV), VV = setTimeout((() => {
-             jV.gameBridge.latest("connectedGame").replay || (LV.i.wX("kickedForAfk"), jV.gameBridge.send("leaveGame", {
-               reloadPath: "/"
-             }), (0, RV.navigatePreserveSearch)("/"))
-           }), 3e5)
-         },
-         FV = () => {
-           clearTimeout(VV)
-         };
-       return window.addEventListener("focus", FV), window.addEventListener("blur", GV), () => {
-         window.removeEventListener("blur", GV), window.removeEventListener("focus", FV), clearTimeout(VV)
-       }
+     function iu(ii) {
+       var ui;
+       let {
+         addedBy: Ui
+       } = ii;
+       const {
+         t: ei
+       } = (0, qi.H)(), Ri = null === (ui = (0, Ti.j)("players").byId[Ui]) || void 0 === ui ? void 0 : ui.name, Wi = Ri ? ei("mapPick:addedBy", {
+         player: (0, ci.i)(Ri, yi.gameBridge.latest("hiddenPlayerNames"))
+       }) : ei("mapPick:addedTag");
+       return (0, Fi.jsxs)("span", {
+         className: "MapVoteCardAdded",
+         children: [(0, Fi.jsx)(Gi.e, {
+           name: "plus"
+         }), (0, Fi.jsx)("span", {
+           className: "MapVoteCardAddedText",
+ ... (3 more added lines; see GitHub link above)
```

#### 41. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L622-L627` → after: `L607-L609`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R607) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L607-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L607-L609) · [Before (L622-L627)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L622-L627)

```diff
-     var YV = FV(42164),
-       wV = FV(21),
-       oV = FV(4304),
-       OV = FV(36),
-       tV = FV(1565);
-     const qV = "SeenSurvivalTouchArm";
+     var uu = Ui(65399);
+     const Uu = "mapVoteStrip",
+       eu = 8;
```

#### 42. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L630-L639` → after: `L612-L613`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R612) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L612-L613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L612-L613) · [Before (L630-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L630-L639)

```diff
-       return (0, XV.jsx)("svg", {
-         className: "TouchHand",
-         viewBox: "0 0 64 64",
-         "aria-hidden": !0,
-         children: (0, XV.jsx)("path", {
-           d: "M24 6c3 0 5 2 5 5v17l2-1c0-3 2-5 5-5s5 2 5 5l2-1c1-2 3-3 5-3 3 0 5 2 5 5l1 0c3 0 5 2 5 5v9c0 11-8 20-19 20h-4c-7 0-12-3-16-9L8 39c-2-3-1-6 2-7 2-1 5 0 6 2l3 4V11c0-3 2-5 5-5z",
-           strokeWidth: "3",
-           strokeLinejoin: "round"
-         })
-       })
+       const ii = (0, di.u)();
+       return 1 === ii.length && ii[0] === Uu && ((0, di.y)(Uu), !0)
```

#### 43. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L641` → after: `L615-L626`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R615) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L615-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L615-L626) · [Before (L641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L641)

```diff
-     const TV = (0, lV.memo)((function() {
+ 
+     function Wu(ii) {
+       var ui, Ui, Ri, Pi, Zi;
+       let {
+         maps: di,
+         myVoteWeight: Ti,
+         votes: ji,
+         imageDir: ni,
+         mutationLabel: Vi,
+         className: Hi,
+         mapAdd: fi
+       } = ii;
```

#### 44. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L644-L653` → after: `L629-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R629) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L629-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L629-L642) · [Before (L644-L653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L644-L653)

```diff
-       } = (0, tV.D)(), GV = (0, YV.h)(), [FV, kV] = (0, lV.useState)((() => !OV.j.getItem(qV))), iV = (0, lV.useRef)(0);
-       if ((0, lV.useEffect)((() => {
-           if (!FV || GV) return;
-           OV.j.setItem(qV, !0);
-           const VV = performance.now(),
-             lV = setTimeout((() => {
-               kV(!1)
-             }), 9e3 - iV.current);
-           return () => {
-             clearTimeout(lV), iV.current += performance.now() - VV
+       } = (0, qi.H)(), yi = Ti > 1, ci = (0, vi.d)(), oi = !yi && ci, [xi, Ji] = (0, ei.useState)(null), wi = (0, Yi.i)(ri.d, ji.getView()), {
+         isTouchScreen: Ci,
+         loadingOverlayVisible: iu
+       } = (0, Oi.j)(["isTouchScreen", "loadingOverlayVisible"]), eu = (0, ti.l)().length > 0, Wu = (0, uu.e)(xi, Ci), lu = function() {
+         const ii = !1,
+           [ui, Ui] = (0, ei.useState)(!0 === Ai);
+         return (0, ei.useEffect)((() => {
+           let ii = !0;
+           return (0, Ki.l)(ki.N, {
+             maxAgeMs: ai
+           }).catch((() => null)).then((ui => {
+             Ai = null !== ui && void 0 !== ui ? ui : Ai, ii && Ui(!0 === Ai)
+           })), () => {
+             ii = !1
```

#### 45. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L655-L704` → after: `L644-L647`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R644) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L644-L647)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L644-L647) · [Before (L655-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L655-L704)

```diff
-         }), [FV, GV]), !FV) return null;
-       const fV = [
-         ["Stick", VV("controls:touchCardMove")],
-         ["Swipe", VV("controls:touchCardLook")],
-         ["Hold", VV("controls:touchCardBreak")],
-         ["Jump", VV("controls:touchCardJump")]
-       ];
-       return (0, XV.jsx)("div", {
-         className: KV()("TouchControlsCard", {
-           Covered: GV
-         }),
-         children: fV.map((VV => {
-           let [GV, FV] = VV;
-           return (0, XV.jsxs)("div", {
-             className: "TouchCardTile",
-             children: [(0, XV.jsxs)("div", {
- ... (34 more removed lines; see GitHub link above)
+         }), [ii]), ui
+       }(), Gu = bi(fi, ji, ni, lu), Iu = Mi(), vu = lu && null !== Iu && (null !== Gu.maps || Gu.adding);
+       ! function(ii) {
+         const ui = (0, ei.useRef)(!1);
```

#### 46. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L706-L721` → after: `L649-L737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L649-L737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L649-L737) · [Before (L706-L721)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L706-L721)

```diff
-           if (fV) return (0, aV.d)()
-         }), [fV]), (0, lV.useEffect)((() => {
-           if (!fV) return;
-           const VV = new Map,
-             GV = new Map,
-             FV = FV => {
-               if (iV.current.covered) return;
-               const lV = BV();
-               for (const IV of Array.from(FV.changedTouches)) {
-                 const FV = (fV = lV, KV = IV.clientX, yV = IV.clientY, KV >= fV.left && KV <= fV.right && yV >= fV.top && yV <= fV.bottom);
-                 GV.set(IV.identifier, {
-                   x: IV.clientX,
-                   onStick: FV
-                 }), "break" !== iV.current.step || FV || VV.set(IV.identifier, setTimeout((() => {
-                   kV("done")
-                 }), 700))
+           ii && !ui.current && (ui.current = !0, (0, Ei.g)({
+             id: "map_vote.add_map_shown"
+           }))
+         }), [ii])
+       }(vu && !Gu.adding && !wi.hidden && !iu && !eu);
+       const Su = (0, zi.c)(),
+         Pu = !Ci && !wi.hidden && !eu && !Su;
+       (0, Qi.b)(!0, Pu, Uu, !0);
+       const Du = Pu && !iu;
+       (0, ei.useEffect)((() => {
+         if (!Du) return;
+         const ii = ii => {
+           var ui;
+           ii.isTrusted && "mouse" === ii.pointerType && ii.target === (null === (ui = (0, si.jb)().gameRender()) || void 0 === ui ? void 0 : ui.canvas) && Ru() && ji.setHidden(!0)
+         };
+         return window.addEventListener("pointerdown", ii, {
+ ... (73 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L723-L728` → after: `L739-L743`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L739-L743)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L739-L743) · [Before (L723-L728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L723-L728)

```diff
-               var fV, KV, yV
-             },
-             lV = VV => {
-               for (const FV of Array.from(VV.changedTouches)) {
-                 const VV = GV.get(FV.identifier);
-                 void 0 === VV || iV.current.covered || ("move" === iV.current.step && VV.onStick ? kV("look") : "look" === iV.current.step && !VV.onStick && Math.abs(FV.clientX - VV.x) > 30 && kV("break"))
+             }), vu && (0, Fi.jsx)(Bi, {
+               adding: Gu.adding,
+               price: Iu,
+               onOpen: () => {
+                 Gu.adding || Gu.pressAdd()
```

#### 48. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L731-L802` → after: `L769-L780`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R769) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L769-L780)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L769-L780) · [Before (L731-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L731-L802)

```diff
-             KV = FV => {
-               for (const kV of Array.from(FV.changedTouches)) clearTimeout(VV.get(kV.identifier)), VV.delete(kV.identifier), GV.delete(kV.identifier)
-             };
-           return document.addEventListener("touchstart", FV, {
-             passive: !0
-           }), document.addEventListener("touchmove", lV, {
-             passive: !0
-           }), document.addEventListener("touchend", KV, {
-             passive: !0
-           }), document.addEventListener("touchcancel", KV, {
-             passive: !0
-           }), () => {
-             document.removeEventListener("touchstart", FV), document.removeEventListener("touchmove", lV), document.removeEventListener("touchend", KV), document.removeEventListener("touchcancel", KV);
-             for (const GV of VV.values()) clearTimeout(GV)
-           }
-         }), [fV]), (0, lV.useEffect)((() => {
- ... (56 more removed lines; see GitHub link above)
+             children: di.map(((ii, ui) => (0, Fi.jsx)(mu, {
+               map: ii,
+               chance: (0, mi.o)(di, ui),
+               mine: Xu === ii[0],
+               onVote: ii => {
+                 ji.vote(ii), Ru()
+               },
+               showHeads: !Ci,
+               imageDir: ni,
+               mutationLabel: Vi(ii[3]),
+               addShown: lu
+             }, ii[0])))
```

#### 49. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L805-L815` → after: `L783-L784`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R783) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L783-L784)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L783-L784) · [Before (L805-L815)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L805-L815)

```diff
-       })),
-       DV = (0, lV.memo)((function() {
-         const VV = (0, oV.l)("survivalOnboarding"),
-           {
-             isTouchScreen: GV
-           } = (0, wV.l)(["isTouchScreen"]);
-         return VV ? (0, XV.jsxs)(XV.Fragment, {
-           children: [GV && "coach" === VV.touch && (0, XV.jsx)(mV, {}), GV && "card" === VV.touch && (0, XV.jsx)(TV, {})]
-         }) : null
-       }));
-     var CV = FV(2812);
+       })
+     }
```

#### 50. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L819` → after: `L788-L795`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R788) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L788-L795)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L788-L795) · [Before (L819)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L819)

```diff
-         goals: GV
+         map: ui,
+         chance: Ui,
+         mine: Ri,
+         onVote: mi,
+         showHeads: li,
+         imageDir: Ii,
+         mutationLabel: vi,
+         addShown: Si
```

#### 51. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L823-L829` → after: `L799-L806`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R799) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L799-L806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L799-L806) · [Before (L823-L829)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L823-L829)

```diff
-       } = (0, tV.D)(), {
-         steps: kV,
-         current: iV
-       } = GV, lV = kV.filter((VV => VV.done)).length, fV = kV[iV];
-       return (0, XV.jsxs)("div", {
-         className: KV()("StarterGoalsCard", {
-           AllDone: void 0 === fV
+       } = (0, qi.H)(), [Xi, Qi, zi, , Yi, , , di, si, Oi] = ui, [ti, Ti] = (0, ei.useState)(!1);
+       return (0, Fi.jsxs)(Di.e, {
+         as: "button",
+         level: 2,
+         surface: "tint",
+         type: "button",
+         className: Wi()("MapVoteCard", {
+           Mine: Ri
```

#### 52. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L832-L841` → after: `L813-L836`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R813) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L813-L836)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L813-L836) · [Before (L832-L841)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L832-L841)

```diff
-           className: "StarterGoalsHeader",
-           children: [(0, XV.jsx)("span", {
-             children: FV("classicGame:starterGoalsTitle")
-           }), (0, XV.jsxs)("span", {
-             children: [lV, "/", kV.length]
-           })]
-         }), fV && (0, XV.jsxs)("div", {
-           className: "StarterGoalsStep",
-           children: [(0, XV.jsx)("div", {
-             className: "StarterGoalsIcon",
+           className: "MapVoteCardImage",
+           children: [null !== si && (0, Fi.jsx)(Pi.b, {
+             game: {
+               schematicId: si
+             }
+           }), null === si && !ti && (0, Fi.jsx)("img", {
+             alt: "",
+             src: `/textures/games/${Ii}/${zi}`,
+             onError: () => {
+               Ti(!0)
+             }
+           }), Yi && (0, Fi.jsx)("span", {
+             className: "MapVoteCardNew",
+             children: Zi("clientGameLobby:new")
+           }), Oi && Si && (0, Fi.jsx)(iu, {
+             addedBy: Oi
+ ... (8 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L843-L844` → after: `L838`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R838) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L838)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L838) · [Before (L843-L844)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L843-L844)

```diff
-               itemName: fV.icon,
-               amount: 0
+               name: "check"
```

#### 54. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L846-L852` → after: `L840-L849`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R840) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L840-L849)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L840-L849) · [Before (L846-L852)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L846-L852)

```diff
-           }), (0, XV.jsxs)("div", {
-             className: "StarterGoalsText",
-             children: [(0, XV.jsx)("div", {
-               children: FV(fV.textKey)
-             }), (0, XV.jsx)("div", {
-               className: "StarterGoalsHint",
-               children: FV(fV.hintKey)
+           })]
+         }), (0, Fi.jsxs)("div", {
+           className: "MapVoteCardInfo",
+           children: [(0, Fi.jsx)("span", {
+             className: "MapVoteCardName",
+             children: Qi
+           }), (0, Fi.jsxs)("span", {
+             className: "MapVoteCardVotes",
+             children: [di.length, (0, Fi.jsx)(Gi.e, {
+               name: "user"
```

#### 55. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L855-L889` → after: `L852-L857`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R852) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L852-L857)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L852-L857) · [Before (L855-L889)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L855-L889)

```diff
-         }, fV.textKey)]
-       })
-     }
-     var JV = FV(1897);
-     const EV = (0, lV.memo)((function() {
-       return (0, cV.d)(), (0, XV.jsx)(uV, {})
-     }));
-     class uV extends lV.Component {
-       constructor(VV) {
-         super(VV), this.showQueue = [], this.slideDuration = 1, this.state = {
-           showQueue: [],
-           currState: null
-         }, this.currMessage = null, this.justShowed = !1
-       }
-       componentDidMount() {
-         this.sub = LV.i.subscribe("TopRightHelper", (VV => {
- ... (19 more removed lines; see GitHub link above)
+         }), (0, Fi.jsx)("div", {
+           className: "MapVoteCardBar",
+           children: (0, Fi.jsx)("i", {
+             style: {
+               width: `${Ui}%`
+             }
```

#### 56. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L891-L928` → after: `L859-L866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R859) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L859-L866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L859-L866) · [Before (L891-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L891-L928)

```diff
-         }), 1e3 * (this.currMessage.duration || 8)))
-       }
-       render() {
-         let VV, GV, FV, kV, iV, lV = !0;
-         if (this.state.showQueue.length > 0 && null === this.state.currState ? (this.currMessage = this.state.showQueue[0], this.justShowed = !0, VV = "slideIn") : "slideOut" === this.state.currState ? VV = "slideOut" : null === this.currMessage && (lV = !1), this.currMessage) {
-           const lV = this.currMessage.color || "rgb(102, 102, 102)";
-           GV = {
-             width: this.currMessage.width || "250px",
-             height: this.currMessage.height || "70px",
-             animation: "1s " + ("slideOut" === VV ? "HelperSlideKeyFrameReverse" : "HelperSlideKeyFrame")
-           }, FV = {
-             backgroundColor: lV
-           }, kV = {
-             animation: "2s " + ("slideOut" === VV ? "CloseNotification" : "ExpandNotification")
-           }, iV = {
-             fontSize: this.currMessage.fontSize || "16px",
- ... (22 more removed lines; see GitHub link above)
+         }), (0, Fi.jsxs)("div", {
+           className: "MapVoteCardFooter",
+           children: [li && (0, Fi.jsx)(lu, {
+             voters: di
+           }), (0, Fi.jsx)("span", {
+             className: "MapVoteCardChance",
+             children: Zi("clientGameLobby:chance", {
+               percent: Ui
```

#### 57. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L931-L962` → after: `L869`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R869) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L869)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L869) · [Before (L931-L962)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L931-L962)

```diff
-         }) : null
-       }
-     }
-     var rV = FV(3989),
-       ZV = FV(10336),
-       WV = FV(2897),
-       vV = FV(12982),
-       SV = FV(6467),
-       PV = FV(169),
-       HV = FV(481),
-       nV = FV(2820),
-       xV = FV(2696);
-     const sV = -2;
-     var NV = FV(39257),
-       zV = FV(1909);
-     const bV = (VV, GV) => (null === VV || void 0 === VV ? void 0 : VV.idx) === GV ? VV.amount : null,
- ... (16 more removed lines; see GitHub link above)
+         })]
```

#### 58. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L964` → after: `L871`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R871) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L871)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L871) · [Before (L964)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L964)

```diff
-     };
+     }
```

#### 59. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L968-L972` → after: `L875`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R875) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L875) · [Before (L968-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L968-L972)

```diff
-         idx: GV,
-         draggedInfo: FV,
-         specialItemInfo: kV,
-         craftFlyHoldbackInfo: iV,
-         ...lV
+         voters: ui
```

#### 60. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L974-L983` → after: `L877-L886`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R877) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L877-L886)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L877-L886) · [Before (L974-L983)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L974-L983)

```diff
-       const fV = GV === sV ? kV : null;
-       return (0, XV.jsx)(GG, {
-         idx: GV,
-         draggedHeld: bV(FV, GV),
-         specialHeld: bV(kV, GV),
-         craftHeld: bV(iV, GV),
-         specialName: null === fV || void 0 === fV ? void 0 : fV.name,
-         specialAmount: null === fV || void 0 === fV ? void 0 : fV.amount,
-         specialAttributes: null === fV || void 0 === fV ? void 0 : fV.attributes,
-         ...lV
+       const Ui = (0, Ti.j)("players");
+       return (0, Fi.jsx)("span", {
+         className: "MapVoteCardHeads",
+         children: ui.slice(0, eu).map((ii => {
+           var ui;
+           const ei = null === (ui = Ui.byId[ii]) || void 0 === ui ? void 0 : ui.cosmetics;
+           return ei && (0, Fi.jsx)(Zi.b, {
+             cosmetics: ei
+           }, ii)
+         }))
```

#### 61. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L986-L1062` → after: `L889-L905`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R889) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L889-L905)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L889-L905) · [Before (L986-L1062)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L986-L1062)

```diff
-     const GG = (0, lV.memo)((function(VV) {
-       var GV, FV, kV;
-       let {
-         idx: iV,
-         setHovered: lV,
-         pointerDown: fV,
-         pointerUp: yV,
-         draggedHeld: IV,
-         specialHeld: dV,
-         craftHeld: MV,
-         specialName: LV,
-         specialAmount: RV,
-         specialAttributes: eV,
-         defaultIconB64: gV = null,
-         variation: YV,
-         isSelected: wV = !1,
- ... (61 more removed lines; see GitHub link above)
+   },
+   65347: (ii, ui, Ui) => {
+     Ui.d(ui, {
+       l: () => Di,
+       e: () => Xi,
+       i: () => Zi
+     });
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(1845),
+       mi = Ui(1557),
+       li = Ui(1939),
+       Gi = Ui(7291),
+       Ii = Ui(8257),
+       vi = Ui(4573),
+       Si = Ui(65353),
+ ... (1 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1067` → after: `L909-L915`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R909) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L909-L915)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L909-L915) · [Before (L1067)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L1067)

```diff
-         slotIdx: fV
+         titleId: ui,
+         title: Ui,
+         meta: ei,
+         leading: Ii,
+         className: Si,
+         children: Di,
+         footer: Zi
```

#### 63. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1069-L1155` → after: `L917-L949`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R917) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L917-L949)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L917-L949) · [Before (L1069-L1155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L1069-L1155)

```diff
-       const yV = (0, xV.g)("hotbar", (VV => {
-           var GV;
-           return null !== (GV = VV.items[fV]) && void 0 !== GV ? GV : null
-         })),
-         MV = (0, xV.g)("hotbar", (VV => VV.ammo)),
-         [LV, jV] = (0, lV.useState)(!1),
-         RV = (0, lV.useRef)(null),
-         [eV, gV] = (0, lV.useState)(null),
-         [YV, wV] = (0, lV.useState)(null),
-         OV = (0, oV.e)("maxAuraLevel"),
-         tV = (0, SV.c)(),
-         qV = (0, rV.b)(),
-         AV = (0, lV.useCallback)((() => {
-           if (clearTimeout(RV.current), yV) {
-             var VV, GV, FV, kV;
-             const KV = yV.displayName,
- ... (71 more removed lines; see GitHub link above)
+       return (0, Pi.jsx)(Gi.d, {
+         close: vi.m,
+         togglePointerLock: !1,
+         className: "MatchBoardOverlay",
+         children: (0, Pi.jsxs)(mi.e, {
+           as: "section",
+           level: 3,
+           surface: "page",
+           className: Ri()("MatchBoard", Si),
+           role: "dialog",
+           "aria-modal": "true",
+           "aria-labelledby": ui,
+           children: [(0, Pi.jsxs)("header", {
+             className: "MatchBoardHeader",
+             children: [Ii, (0, Pi.jsxs)("h2", {
+               id: ui,
+ ... (17 more added lines; see GitHub link above)
```

#### 64. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1157` → after: `L951`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R951) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L951)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L951) · [Before (L1157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L1157)

```diff
-         }) : null
+         })
```

#### 65. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1178-L1179` → after: `L957-L963`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L957-L963)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L957-L963) · [Before (L1178-L1179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L1178-L1179)

```diff
-         anim: kV,
-         onComplete: iV
+         columns: ui,
+         teamStyle: Ui,
+         rows: ei,
+         getRowKey: Wi,
+         renderRow: li,
+         className: Gi,
+         card: vi = !1
```

#### 66. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1181-L1212` → after: `L965-L967`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R965) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L965-L967)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L965-L967) · [Before (L1181-L1212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L1181-L1212)

```diff
-       const fV = null !== (GV = kV.delayMs) && void 0 !== GV ? GV : 0,
-         yV = null !== (FV = kV.durationMs) && void 0 !== FV ? FV : 350,
-         [IV, dV] = (0, lV.useState)(kV.from),
-         [MV, LV] = (0, lV.useState)(0 === fV),
-         [jV, RV] = (0, lV.useState)(!1),
-         eV = (0, lV.useRef)(!1);
-       return (0, lV.useEffect)((() => {
-         let VV, GV;
-         const FV = () => {
-             eV.current = !0, LV(!0), VV = requestAnimationFrame((() => {
-               GV = requestAnimationFrame((() => {
-                 dV({
-                   x: kV.to.x,
-                   y: kV.to.y
-                 }), RV(!0)
-               }))
- ... (16 more removed lines; see GitHub link above)
+       const Si = (0, Pi.jsx)(Ii.e, {
+         className: Ri()("MatchBoardTable", {
+           Team: void 0 !== Ui
```

#### 67. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L1214-L20644` → after: `L969-L972`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R969) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L969-L972)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L969-L972) · [Before (L1214-L20644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L1214-L20644)

```diff
-         style: {
-           left: IV.x,
-           top: IV.y,
-           "--fly-duration": `${yV}ms`
-         },
-         children: (0, XV.jsx)(CV.e, {
-           itemName: kV.itemName,
-           amount: kV.amount
-         })
-       })
-     }
-     var IG = FV(1422),
-       dG = FV(1428),
-       XG = FV(472),
-       MG = FV(6416),
-       LG = FV(6425);
- ... (19415 more removed lines; see GitHub link above)
+         columns: ui,
+         rows: ei,
+         getRowKey: Wi,
+         renderRow: li
```

#### 68. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L20646-L21311` → after: `L974-L984`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R974) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L974-L984)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L974-L984) · [Before (L20646-L21311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L20646-L21311)

```diff
-       const pV = tV ? qV : GV,
-         aV = OV && tV && (0, XV.f)(),
-         BV = VV => {
-           null !== pV && (0, XV.g)(pV, {
-             useShareSheet: VV,
-             shareText: wV("socialBar:worldLinkShareText"),
-             onOutcome: VV => {
-               if ((0, dV.reportAnalyticsClick)({
-                   id: "world_social.copy_link",
-                   value: "copied" !== VV || tV ? VV : "code"
-                 }), "copied" === VV) TV();
-               else if ("failed" === VV) {
-                 var GV;
-                 null === (GV = cV.current) || void 0 === GV || GV.focus(), KV.i.showMessage({
-                   translationKey: "partyBar:copyFailed"
-                 })
- ... (650 more removed lines; see GitHub link above)
+       return vi ? (0, Pi.jsx)(mi.e, {
+         level: 2,
+         surface: "content",
+         className: Ri()("MatchBoardColumn", Gi),
+         style: Ui,
+         children: Si
+       }) : (0, Pi.jsx)("div", {
+         className: Ri()("MatchBoardColumn", Gi),
+         style: Ui,
+         children: Si
+       })
```

#### 69. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21315` → after: `L988-L1020`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R988) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L988-L1020)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L988-L1020) · [Before (L21315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21315)

```diff
-       return null !== VV && VV >= 3 && VV < kV[0]
+       let {
+         playerId: ui,
+         name: Ui,
+         mine: ei,
+         dead: Wi,
+         values: mi,
+         lead: li,
+         note: Gi,
+         style: Ii
+       } = ii;
+       return (0, Pi.jsxs)("tr", {
+         className: Ri()({
+           Mine: ei,
+           Dead: Wi
+         }),
+         style: Ii,
+ ... (17 more added lines; see GitHub link above)
```

#### 70. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21318` → after: `L1023`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1023) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1023)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1023) · [Before (L21318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21318)

```diff
-   42650: (VV, GV, FV) => {
+   65441: (ii, ui, Ui) => {
```

#### 71. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21320-L21322` → after: `L1025`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1025) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1025)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1025) · [Before (L21320-L21322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21320-L21322)

```diff
-       d: () => fV,
-       h: () => lV,
-       l: () => iV
+       b: () => Ii
```

#### 72. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21324-L21334` → after: `L1027-L1032`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1027) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1027-L1032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1027-L1032) · [Before (L21324-L21334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21324-L21334)

```diff
-     const kV = [.25, .5, 1, 2, 4, 8, 16];
- 
-     function iV(VV, GV) {
-       const FV = kV;
-       let iV = FV.indexOf(VV);
-       return -1 === iV && (iV = FV.findIndex((GV => GV >= VV)), -1 === iV && (iV = FV.length - 1)), "up" === GV ? FV[Math.min(iV + 1, FV.length - 1)] : FV[Math.max(iV - 1, 0)]
-     }
- 
-     function lV(VV) {
-       return VV <= kV[0]
-     }
+     var ei = Ui(1320),
+       Ri = Ui.n(ei),
+       Wi = Ui(1845),
+       mi = Ui(1366);
+     const li = 19,
+       Gi = 2 * Math.PI * li;
```

#### 73. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21337` → after: `L1035-L1065`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1035) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1035-L1065)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1035-L1065) · [Before (L21337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21337)

```diff
-       return VV >= kV[kV.length - 1]
+       let {
+         secondsLeft: ui,
+         totalSeconds: Ui,
+         done: ei,
+         className: Ii
+       } = ii;
+       const vi = Ui > 0 ? Math.min(1, ui / Ui) : 0;
+       return (0, mi.jsxs)("div", {
+         className: Ri()("MatchCountdownRing", Ii),
+         children: [(0, mi.jsxs)("svg", {
+           viewBox: "0 0 44 44",
+           children: [(0, mi.jsx)("circle", {
+             className: "MatchCountdownRingTrack",
+             cx: "22",
+             cy: "22",
+             r: li
+ ... (15 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21340` → after: `L1068`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1068)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1068) · [Before (L21340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21340)

```diff
-   42173: (VV, GV, FV) => {
+   65435: (ii, ui, Ui) => {
```

#### 75. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21342-L21348` → after: `L1070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1070) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1070) · [Before (L21342-L21348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21342-L21348)

```diff
-       e: () => dV,
-       i: () => lV,
-       j: () => MV,
-       k: () => KV,
-       m: () => yV,
-       q: () => LV,
-       t: () => IV
+       d: () => Gi
```

#### 76. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21350-L21373` → after: `L1072-L1076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1072-L1076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1072-L1076) · [Before (L21350-L21373)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21350-L21373)

```diff
-     var kV = FV(27),
-       iV = FV(1837);
-     const lV = "clientGameKillfeedChanged";
-     let fV = null;
- 
-     function KV() {
-       return (0, iV.d)() ? null : fV
-     }
- 
-     function yV() {
-       kV.i.wX(lV)
-     }
- 
-     function IV(VV) {
-       return fV = VV, yV(), () => {
-         fV === VV && (fV = null, yV())
- ... (8 more removed lines; see GitHub link above)
+     var ei = Ui(1845),
+       Ri = Ui(1557),
+       Wi = Ui(65441),
+       mi = Ui(65353),
+       li = Ui(1366);
```

#### 77. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21376-L21378` → after: `L1079-L1117`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1079) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1079-L1117)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1079-L1117) · [Before (L21376-L21378)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21376-L21378)

```diff
-       return XV = VV, kV.i.wX(dV), () => {
-         XV === VV && (XV = null, kV.i.wX(dV))
-       }
+       let {
+         killerId: ui,
+         eyebrow: Ui,
+         title: Gi,
+         detail: Ii,
+         state: vi
+       } = ii;
+       return (0, li.jsxs)(Ri.e, {
+         level: 3,
+         surface: "panel",
+         className: "MatchDeathKiller",
+         children: [null !== ui && (0, li.jsx)("div", {
+           className: "MatchDeathHead",
+           children: (0, li.jsx)(mi.e, {
+             playerId: ui
+           })
+ ... (23 more added lines; see GitHub link above)
```

#### 78. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21381` → after: `L1120`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1120)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1120) · [Before (L21381)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21381)

```diff
-   42121: (VV, GV, FV) => {
+   65430: (ii, ui, Ui) => {
```

#### 79. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21383-L21386` → after: `L1122`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1122)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1122) · [Before (L21383-L21386)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21383-L21386)

```diff
-       d: () => KV,
-       h: () => fV,
-       l: () => yV,
-       o: () => IV
+       e: () => Wi
```

#### 80. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21388-L21413` → after: `L1124-L1125`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1124) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1124-L1125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1124-L1125) · [Before (L21388-L21413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21388-L21413)

```diff
-     let kV = 0;
-     const iV = new Set;
- 
-     function lV() {
-       for (const VV of [...iV]) VV()
-     }
- 
-     function fV(VV) {
-       let GV = !0;
-       kV++, 1 === kV && lV();
-       const FV = () => {
-         GV && (GV = !1, null === VV || void 0 === VV || VV.removeEventListener("abort", FV), kV--, 0 === kV && lV())
-       };
-       return null !== VV && void 0 !== VV && VV.aborted ? FV() : null === VV || void 0 === VV || VV.addEventListener("abort", FV, {
-         once: !0
-       }), FV
- ... (10 more removed lines; see GitHub link above)
+     var ei = Ui(80),
+       Ri = Ui(4573);
```

#### 81. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21416-L21531` → after: `L1128-L1132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1128) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1128-L1132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1128-L1132) · [Before (L21416-L21531)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21416-L21531)

```diff
-       return iV.add(VV), () => {
-         iV.delete(VV)
-       }
-     }
-   },
-   38965: (VV, GV, FV) => {
-     FV.r(GV), FV.d(GV, {
-       soundManager: () => gV,
-       soundVolumes: () => RV
-     });
-     var kV = FV(13507),
-       iV = FV(7941),
-       lV = FV(13505),
-       fV = FV(38968),
-       KV = FV(39006),
-       yV = FV(27),
- ... (100 more removed lines; see GitHub link above)
+       (0, ei.useEffect)((() => {
+         if (!ii) return;
+         const ui = (0, Ri.B)(Ri.w);
+         return () => {
+           ui(), (0, Ri.i)()
```

#### 82. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21533-L21545` → after: `L1134`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1134)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1134) · [Before (L21533-L21545)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21533-L21545)

```diff
-         return iV
-       }
-       makeSound(VV, GV) {
-         (0, LV.e)(GV);
-         const FV = new eV(GV, IV.e.get("soundVolume"));
-         return VV[GV] = FV, FV
-       }
-       freeSoundsAfterGame() {
-         (0, jV.b)(), this.idlePreloadGeneration++, this.idlePreloads.clear(), this.freeSounds()
-       }
-       freeSounds() {
-         for (const [VV, GV] of Object.entries(this.stereoSounds)) !dV.e.has((0, kV.j)(VV)) && GV.loaded() && (GV.unloadOnceIdle(), delete this.stereoSounds[VV])
-       }
+       }), [ii])
```

#### 83. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21548` → after: `L1137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1137) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1137) · [Before (L21548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21548)

```diff
-   41548: (VV, GV, FV) => {
+   65423: (ii, ui, Ui) => {
```

#### 84. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21551-L21553` → after: `L1140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1140) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1140) · [Before (L21551-L21553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21551-L21553)

```diff
-       h: () => pV,
-       l: () => aV,
-       p: () => BV
+       f: () => mi
```

#### 85. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21555-L21613` → after: `L1142-L1143`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1142) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1142-L1143)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1142-L1143) · [Before (L21555-L21613)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21555-L21613)

```diff
-     var kV = FV(41553),
-       iV = FV(10735),
-       lV = FV(10825),
-       fV = FV(41556),
-       KV = FV(41559),
-       yV = FV(41562),
-       IV = FV(11174),
-       dV = FV(11293),
-       XV = FV(41566),
-       MV = FV(11505),
-       LV = FV(10590),
-       jV = FV(11773),
-       RV = FV(41575),
-       eV = FV(41579),
-       gV = FV(11797),
-       YV = FV(41584),
- ... (43 more removed lines; see GitHub link above)
+     var ei = Ui(80);
+     const Ri = 3e3;
```

#### 86. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21615-L21619` → after: `L1145-L1146`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1145) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1145-L1146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1145-L1146) · [Before (L21615-L21619)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21615-L21619)

```diff
-     function pV(VV) {
-       if (VV !== TV) {
-         TV = VV;
-         for (const VV of cV) VV()
-       }
+     function Wi(ii, ui) {
+       return ii >= ui - Ri
```

#### 87. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21622` → after: `L1149`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1149) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1149) · [Before (L21622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21622)

```diff
-     function aV(VV) {
+     function mi(ii, ui) {
```

#### 88. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21624-L21630` → after: `L1151-L1158`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1151) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1151-L1158)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1151-L1158) · [Before (L21624-L21630)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21624-L21630)

```diff
-       return "string" === typeof VV && TV && null !== (GV = AV.get(VV.toLowerCase())) && void 0 !== GV ? GV : null
-     }
- 
-     function BV(VV) {
-       return cV.add(VV), () => {
-         cV.delete(VV)
-       }
+       const Ri = (0, ei.useRef)(performance.now()),
+         mi = (0, ei.useRef)(ui);
+       !ui && mi.current && (Ri.current = performance.now()), mi.current = ui;
+       const li = (0, ei.useRef)(null);
+       return ii && Wi(ii.at, Ri.current) && (li.current = {
+         diedAt: Ri.current,
+         wire: ii.wire
+       }), (null === (Ui = li.current) || void 0 === Ui ? void 0 : Ui.diedAt) === Ri.current ? li.current.wire : null
```

#### 89. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21633` → after: `L1161`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1161) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1161)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1161) · [Before (L21633)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21633)

```diff
-   42481: (VV, GV, FV) => {
+   65415: (ii, ui, Ui) => {
```

#### 90. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21635-L21636` → after: `L1163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1163) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1163) · [Before (L21635-L21636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21635-L21636)

```diff
-       e: () => fV,
-       i: () => lV
+       e: () => Wi
```

#### 91. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21638-L21643` → after: `L1165-L1170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1165-L1170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1165-L1170) · [Before (L21638-L21643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21638-L21643)

```diff
-     var kV = FV(41665);
-     let iV = null;
- 
-     function lV(VV) {
-       iV = VV
-     }
+     var ei = Ui(65394);
+     const Ri = {
+       offsetVar: "--clientGameKillfeedOffset",
+       gapRem: .3,
+       find: () => document.querySelector(".InGameUi .Killfeed")
+     };
```

#### 92. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21645-L21653` → after: `L1172-L1173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1172-L1173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1172-L1173) · [Before (L21645-L21653)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21645-L21653)

```diff
-     function fV() {
-       const VV = iV;
-       if (void 0 === (null === VV || void 0 === VV ? void 0 : VV.UW)) return null;
-       if ((0, kV.j)(VV)) return !1;
-       try {
-         return VV.UW()
-       } catch (GV) {
-         return (0, kV.m)(VV, GV), !1
-       }
+     function Wi(ii, ui) {
+       (0, ei.b)(null === ui ? null : ii, ui, Ri)
```

#### 93. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21656` → after: `L1176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1176) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1176) · [Before (L21656)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21656)

```diff
-   41492: (VV, GV, FV) => {
+   65420: (ii, ui, Ui) => {
```

#### 94. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21658-L21669` → after: `L1178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1178) · [Before (L21658-L21669)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21658-L21669)

```diff
-       D: () => cV,
-       E: () => pV,
-       H: () => tV,
-       I: () => AV,
-       c: () => DV,
-       f: () => wV,
-       h: () => mV,
-       l: () => TV,
-       p: () => OV,
-       s: () => qV,
-       v: () => oV,
-       z: () => CV
+       b: () => Ri
```

#### 95. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21671-L21760` → after: `L1180`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1180) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1180)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1180) · [Before (L21671-L21760)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21671-L21760)

```diff
-     var kV = FV(7209);
-     const iV = 30,
-       lV = 4,
-       fV = 10,
-       KV = 5,
-       yV = 3;
-     let IV = 0,
-       dV = [],
-       XV = !1,
-       MV = !1,
-       LV = null,
-       jV = !1,
-       RV = Number.NEGATIVE_INFINITY,
-       eV = [],
-       gV = [],
-       YV = [];
- ... (74 more removed lines; see GitHub link above)
+     var ei = Ui(80);
```

#### 96. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21763-L21778` → after: `L1183-L1191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1183) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1183-L1191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1183-L1191) · [Before (L21763-L21778)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21763-L21778)

```diff
-       return eV.push(VV), () => {
-         eV = eV.filter((GV => GV !== VV))
-       }
-     }
- 
-     function CV(VV) {
-       BV() && (gV.push(VV), gV.length > KV && gV.shift());
-       for (const kV of YV) kV.draws++, kV.costMs += VV, kV.maxMs = Math.max(kV.maxMs, VV);
-       if (0 === eV.length) return;
-       const GV = eV;
-       eV = [];
-       for (const kV of GV) try {
-         kV()
-       } catch (FV) {
-         console.warn("[bloxd-previews] an after-draw callback threw", FV)
-       }
+       const [ui, Ui] = (0, ei.useReducer)((ii => ii + 1), 0);
+       (0, ei.useEffect)((() => {
+         const ui = ii - performance.now();
+         if (0 === ii || ui <= 0) return;
+         const ei = window.setTimeout(Ui, Math.ceil(ui));
+         return () => {
+           window.clearTimeout(ei)
+         }
+       }), [ii, ui])
```

#### 97. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21781-L21796` → after: `L1194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1194) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1194) · [Before (L21781-L21796)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21781-L21796)

```diff
-   42640: (VV, GV, FV) => {
-     function kV(VV) {
-       return VV.includes("Leaf Bed")
-     }
- 
-     function iV(VV) {
-       return / Bed(?: Head)?(?:\||$)/.test(VV) && !kV(VV)
-     }
- 
-     function lV(VV) {
-       return VV.includes(" Strongbed")
-     }
- 
-     function fV(VV) {
-       return kV(VV) || iV(VV) || lV(VV)
-     }
+   65339: (ii, ui, Ui) => {
```

#### 98. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21798` → after: `L1196`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1196)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1196) · [Before (L21798)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21798)

```diff
-       b: () => fV,
+       c: () => li,
```

#### 99. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21801-L21806` → after: `L1199-L1200`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1199-L1200)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1199-L1200) · [Before (L21801-L21806)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21801-L21806)

```diff
-       k: () => iV
-     })
-   },
-   42632: (VV, GV, FV) => {
-     FV.d(GV, {
-       b: () => KV
+       l: () => ei,
+       o: () => Ri
```

#### 100. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21808-L21810` → after: `L1202`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1202) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1202)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1202) · [Before (L21808-L21810)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21808-L21810)

```diff
-     var kV = FV(42640),
-       iV = FV(9799);
-     let lV = null;
+     const ei = "lobbyMapVote";
```

#### 101. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21812-L21843` → after: `L1204-L1206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1204) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1204-L1206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1204-L1206) · [Before (L21812-L21843)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21812-L21843)

```diff
-     function fV() {
-       if (null !== lV) return lV;
-       const VV = [],
-         GV = [],
-         FV = [],
-         fV = [];
-       for (const lV of Object.keys(iV.r))(0, kV.f)(lV) ? VV.push(lV) : (0, kV.k)(lV) && GV.push(lV), (0, kV.h)(lV) && FV.push(lV), (lV.includes(" Bed Head") || lV.includes(" Strongbed Head")) && fV.push(lV);
-       return lV = {
-         leafBeds: VV,
-         woolBeds: GV,
-         strongBeds: FV,
-         beds: [...VV, ...GV, ...FV],
-         bedHeads: fV
-       }, lV
-     }
-     const KV = {
- ... (16 more removed lines; see GitHub link above)
+     function Ri(ii, ui) {
+       const Ui = ii.reduce(((ii, ui) => ii + ui[5]), 0);
+       return 0 === Ui ? 0 === ii.length ? 0 : Math.round(100 / ii.length) : Math.round(ii[ui][5] / Ui * 100)
```

#### 102. `bundles/bloxd.io/chunks/js/148.js` (Changed code · before: `L21845-L21865` → after: `L1208-L1210`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162R1208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-e659346fd591923a8de17b38152ffb6b05fd552b4bbce0c734b8fefef603f162) · [After (L1208-L1210)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/148.js#L1208-L1210) · [Before (L21845-L21865)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/148.js#L21845-L21865)

```diff
-   },
-   14136: VV => {
-     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAICAYAAADA+m62AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAHklEQVR4nGNY3x/6nxjMQH2Fcyq8/hODaWA11d0IAPvLyX36T0UzAAAAAElFTkSuQmCC"
-   },
-   22196: VV => {
-     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAJUAAAC4CAYAAADqkK6nAAAAAXNSR0IArs4c6QAAAuxJREFUeJzt1jFOFHEchuEfxpqeaGusuYDhCpbewMbEwmNYmNBwA0quYLgAtaGF2HuBtVpEWHBNXnBXnqeanUzxT+bNtzMDsOl21nhm8eCnYBvd2c6zxzwFT8N9S7WYmfn0am9mZl6+2H2M87DhLi5/zMzM5/Pvy1u3GrJU5FYt1WJm … [truncated]
-   },
-   24114: VV => {
-     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJUlEQVR4nGMwsIpkIAYz0FThfyjGymcgVSFMEJtCsBjJCgcgeABOGmAZtndiFgAAAABJRU5ErkJggg=="
-   },
-   24119: VV => {
-     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJ0lEQVR4nGMwsIpkIAYzQBn/kTBWMQYsgtgwA+0UMuBTNIgU4g1wAE6xgffL0CuLAAAAAElFTkSuQmCC"
-   },
-   24122: VV => {
-     VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAoAAAAKCAYAAACNMs+9AAAACXBIWXMAAAPoAAAD6AG1e1JrAAAAJElEQVR4nGMwsIpkIAYzkKrwPxLGKsZAc4UMaJh8hdQPHoIKAboeZhN3YNlSAAAAAElFTkSuQmCC"
-   },
- ... (5 more removed lines; see GitHub link above)
+     const Wi = "lobbyMapAdd",
+       mi = "lobbyMapAddShown",
+       li = "addMapToVote"
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/149.js` (teh2lt.de3f7299 → 4rici8.5a649d89)

- **File**: `bundles/bloxd.io/chunks/js/149.js` (90 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353)

#### 1. `bundles/bloxd.io/chunks/js/149.js` (Changed code · before: `L4-L8` → after: `L4-L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/64d34e2de7d9f2bee821387ecefc9ae6d25cd812...build/bloxd.io/4rici8.5a649d89#diff-ea07873ccbf661e20348b847f989a143a83424086e988cac9e6286c5422ba353) · [After (L4-L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/4rici8.5a649d89/bundles/bloxd.io/chunks/js/149.js#L4-L6) · [Before (L4-L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/64d34e2de7d9f2bee821387ecefc9ae6d25cd812/bundles/bloxd.io/chunks/js/149.js#L4-L8)

```diff
-   8022: (VV, GV, FV) => {
-     FV.d(GV, {
-       e: () => MV,
-       g: () => XV,
-       k: () => LV
+   38883: (ii, ui, Ui) => {
+     Ui.r(ui), Ui.d(ui, {
+       CreateCustomLobby: () => Hi
```
