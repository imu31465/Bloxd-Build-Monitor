# Changed — Bundle Modifications Report (Part 020 / 082)

- **Updated at**: `2026-12-08T00:22 JST`
- **Part**: `20 / 82` (**292** changed item(s) on this page)
- **Navigation**: [Index (`changes/changed.md`)](../changed.md) · [← Part 019](part-019.md) · [Part 021 →](part-021.md)

## `bloxd.io` · `bundles/bloxd.io/chunks/js/320.js` (g2svyd.62c6887b → c6caxy.bad429cd · continued)

- **File**: `bundles/bloxd.io/chunks/js/320.js` (112 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d)

#### 2. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L8-L16` → after: `L4133-L4595`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4133) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4133-L4595)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L4133-L4595) · [Before (L8-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L8-L16)

```diff
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(40170),
-       Ps = ts(40282),
-       Os = ts(43787),
-       zs = ts(43710),
-       hs = ts(40220),
-       ps = ts(43765),
-       xs = ts(43608);
+     var Yb = Qb(44315);
+ 
+     function Vb(bb, Lb) {
+       Lb.WHITEBALANCE && bb.push("whiteBalanceMatrix"), Lb.EXPOSURE && bb.push("exposureLinear"), Lb.CONTRAST && bb.push("contrast"), Lb.COLORGRADING && bb.push("colorTransformSettings"), (Lb.VIGNETTE || Lb.DITHER) && bb.push("vInverseScreenSize"), Lb.VIGNETTE && (bb.push("vignet … [truncated]
+     }
+ 
+     function Hb(bb, Lb) {
+       Lb.COLORGRADING && bb.push("txColorTransform")
+     }
+   },
+   44312: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Kb,
+       g: () => ob
+     });
+     var Yb = Qb(44185),
+ ... (447 more added lines; see GitHub link above)
```

#### 3. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L18-L39` → after: `L4597-L5737`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR4597) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L4597-L5737)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L4597-L5737) · [Before (L18-L39)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L18-L39)

```diff
-       var ss, Cs;
-       let ts, Ds, qs, fs, Hs, Ts, Ms, ws, Xs, As, Ss, us, ns, vs = Os.e,
-         ls = [],
-         Vs = [],
-         Gs = [],
-         as = [],
-         Fs = [],
-         Bs = [],
-         bs = [],
-         cs = [],
-         Ks = [],
-         Rs = [],
-         Ls = [],
-         gs = [],
-         Us = [],
-         ys = [],
- ... (6 more removed lines; see GitHub link above)
+         var bb;
+         let Lb, Qb, mb, Xb, Gb, Tb, ib, xb, eb, Kb, pb, Mb, ob, jb, Ib, Eb, Ob, Bb, hb, tb, Cb, qb, ub, cb, yb, Wb, Db, Ub, Zb = [],
+           nb = [],
+           vb = [],
+           Rb = [],
+           db = [],
+           bL = [],
+           LL = [],
+           QL = [],
+           YL = [],
+           VL = [],
+           HL = [],
+           SL = [],
+           rL = [],
+           fL = [],
+           mL = [],
+ ... (1125 more added lines; see GitHub link above)
```

#### 4. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L41-L43` → after: `L5739-L5872`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR5739) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L5739-L5872)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L5739-L5872) · [Before (L41-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L41-L43)

```diff
-       return ss = class extends vs {
-         get range() {
-           return this._range
+       let Fb = Qb;
+       for (; Fb;) Ab.push(Fb), Fb = Object.getPrototypeOf(Fb);
+       for (const Vb of Ab)
+         if (Hb(Vb, Yb)) {
+           const bb = Vb[Yb];
+           for (const Lb in bb) mb[Lb] = bb[Lb]
+         } return Vb.set(Qb, mb), mb
+     }
+   },
+   44189: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       A: () => Fb,
+       E: () => Sb,
+       c: () => lb,
+       d: () => Hb,
+       g: () => ab,
+ ... (118 more added lines; see GitHub link above)
```

#### 5. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L45-L46` → after: `L5874-L5966`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR5874) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L5874-L5966)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L5874-L5966) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L45-L46)

```diff
-         set range(ss) {
-           this._range = ss, this._inverseSquaredRange = 1 / (this.range * this.range)
+       }
+     }
+     ab.filter = function(bb) {
+       return (Lb, Qb) => ib(Lb, Qb, ((Lb, Qb) => function() {
+         for (var Yb = arguments.length, Vb = new Array(Yb), Hb = 0; Hb < Yb; Hb++) Vb[Hb] = arguments[Hb];
+         return bb(...Vb) ? Lb(...Vb) : Qb.apply(this, Vb)
+       }))
+     }
+   },
+   44202: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       b: () => mb
+     });
+     var Yb = Qb(44066),
+       Vb = Qb(44211),
+       Hb = Qb(40749),
+ ... (77 more added lines; see GitHub link above)
```

#### 6. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L48-L49` → after: `L5968-L6022`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR5968) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L5968-L6022)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L5968-L6022) · [Before (L48-L49)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L48-L49)

```diff
-         get intensityMode() {
-           return this._intensityMode
+         return Lb
+       }
+       static ParseProperties(bb, Lb, Qb, Yb) {
+         Yb || (Yb = "");
+         const Vb = (0, rb.h)(Lb);
+         for (const rb in Vb) {
+           const fb = Vb[rb],
+             Ab = bb[fb.sourceName || rb],
+             Fb = fb.type;
+           if (void 0 !== Ab && null !== Ab && ("uniqueId" !== rb || mb.AllowLoadingUniqueId)) {
+             const bb = Lb;
+             switch (Fb) {
+               case 0:
+                 bb[rb] = Ab;
+                 break;
+               case 1:
+ ... (39 more added lines; see GitHub link above)
```

#### 7. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L51-L52` → after: `L6024-L6132`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6024) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6024-L6132)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6024-L6132) · [Before (L51-L52)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L51-L52)

```diff
-         set intensityMode(ss) {
-           this._intensityMode = ss, this._computePhotometricScale()
+       }
+       static Parse(bb, Lb, Qb) {
+         let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const Hb = bb();
+         return Vb.e && Vb.e.AddTagsTo(Hb, Lb.tags), mb.ParseProperties(Lb, Hb, Qb, Yb), Hb
+       }
+       static Clone(bb, Lb) {
+         return fb(bb, Lb, !1, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {})
+       }
+       static Instanciate(bb, Lb) {
+         return fb(bb, Lb, !0)
+       }
+     }
+     mb.AllowLoadingUniqueId = !1, mb._ImageProcessingConfigurationParser = bb => {
+       throw (0, Yb.h)("ImageProcessingConfiguration")
+     }, mb._FresnelParametersParser = bb => {
+ ... (93 more added lines; see GitHub link above)
```

#### 8. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L54-L55` → after: `L6134-L6163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6134) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6134-L6163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6134-L6163) · [Before (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L54-L55)

```diff
-         get radius() {
-           return this._radius
+       }
+       indexOf(bb) {
+         const Lb = this.data.indexOf(bb);
+         return Lb >= this.length ? -1 : Lb
+       }
+       contains(bb) {
+         return -1 !== this.indexOf(bb)
+       }
+     }
+     Yb._GlobalId = 0;
+     class Vb extends Yb {
+       constructor() {
+         super(...arguments), this._duplicateId = 0
+       }
+       push(bb) {
+         super.push(bb), bb.__smartArrayFlags || (bb.__smartArrayFlags = {}), bb.__smartArrayFlags[this._id] = this._duplicateId
+ ... (14 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L57-L58` → after: `L6165-L6223`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6165-L6223)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6165-L6223) · [Before (L57-L58)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L57-L58)

```diff
-         set radius(ss) {
-           this._radius = ss, this._computePhotometricScale()
+       }
+     }
+   },
+   44211: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Vb
+     });
+     class Yb {
+       static Eval(bb, Lb) {
+         return "true" === (bb = bb.match(/\([^()]*\)/g) ? bb.replace(/\([^()]*\)/g, (bb => (bb = bb.slice(1, bb.length - 1), Yb._HandleParenthesisContent(bb, Lb)))) : Yb._HandleParenthesisContent(bb, Lb)) || "false" !== bb && Yb.Eval(bb, Lb)
+       }
+       static _HandleParenthesisContent(bb, Lb) {
+         let Qb;
+         Lb = Lb || (bb => "true" === bb);
+         const Vb = bb.split("||");
+         for (const Hb in Vb)
+ ... (43 more added lines; see GitHub link above)
```

#### 10. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L60-L61` → after: `L6225-L6273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6225) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6225-L6273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6225-L6273) · [Before (L60-L61)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L60-L61)

```diff
-         get renderPriority() {
-           return (0, ks.d)(this, Cs, "f")
+         return bb._tags
+       }
+       static AddTagsTo(bb, Lb) {
+         if (!Lb) return;
+         if ("string" !== typeof Lb) return;
+         const Qb = Lb.split(" ");
+         for (const Yb of Qb) Vb._AddTagTo(bb, Yb)
+       }
+       static _AddTagTo(bb, Lb) {
+         "" !== (Lb = Lb.trim()) && "true" !== Lb && "false" !== Lb && (Lb.match(/[\s]/) || Lb.match(/^([!]|([|]|[&]){2})/) || (Vb.EnableFor(bb), bb._tags[Lb] = !0))
+       }
+       static RemoveTagsFrom(bb, Lb) {
+         if (!Vb.HasTags(bb)) return;
+         const Qb = Lb.split(" ");
+         for (const Yb in Qb) Vb._RemoveTagFrom(bb, Qb[Yb])
+       }
+ ... (33 more added lines; see GitHub link above)
```

#### 11. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L63-L64` → after: `L6275-L6299`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6275-L6299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6275-L6299) · [Before (L63-L64)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L63-L64)

```diff
-         set renderPriority(ss) {
-           (0, ks.e)(this, Cs, ss, "f")
+         return Lb
+       }
+       _rebuild() {
+         const bb = this._vertexBuffers[Yb.j.PositionKind];
+         bb && (bb._rebuild(), this._buildIndexBuffer())
+       }
+       _prepareFrame() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null,
+           Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
+         const Qb = this._scene.activeCamera;
+         return !!Qb && (Lb = Lb || this._getActivePostProcesses(Qb._postProcesses), !(!Lb || 0 === Lb.length || !this._scene.postProcessesEnabled) && (Lb[0].activate(Qb, bb, null !== Lb && void 0 !== Lb), !0))
+       }
+       directRender(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
+ ... (9 more added lines; see GitHub link above)
```

#### 12. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L66-L67` → after: `L6301-L6313`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6301) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6301-L6313)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6301-L6313) · [Before (L66-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L66-L67)

```diff
-         get shadowEnabled() {
-           return this._shadowEnabled
+         rb.setDepthBuffer(!0), rb.setDepthWrite(!0)
+       }
+       _finalizeFrame(bb, Lb, Qb, Yb) {
+         let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         const Hb = this._scene.activeCamera;
+         if (!Hb) return;
+         if (this.onBeforeRenderObservable.notifyObservers(this), 0 === (Yb = Yb || this._getActivePostProcesses(Hb._postProcesses)).length || !this._scene.postProcessesEnabled) return;
+         const Sb = this._scene.MG();
+         for (let rb = 0, fb = Yb.length; rb < fb; rb++) {
+           const mb = Yb[rb];
+           if (rb < fb - 1 ? mb._outputTexture = Yb[rb + 1].activate(Hb, Lb?.texture) : (Lb ? (Sb.bindFramebuffer(Lb, Qb, void 0, void 0, Vb), mb._outputTexture = Lb) : (Sb.restoreDefaultFramebuffer(), mb._outputTexture = null), Sb._debugInsertMarker?.(`post process ${Yb[rb].name} … [truncated]
+           const Ab = mb.apply();
+           Ab && (mb.onBeforeRenderObservable.notifyObservers(Ab), this._prepareBuffers(), Sb.bindBuffers(this._vertexBuffers, this._indexBuffer, Ab), Sb.drawElementsType(0, 0, 6), mb.onAfterRenderObservable.notifyObservers(Ab))
```

#### 13. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L69-L70` → after: `L6315-L6368`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6315) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6315-L6368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6315-L6368) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L69-L70)

```diff
-         set shadowEnabled(ss) {
-           this._shadowEnabled !== ss && (this._shadowEnabled = ss, this._markMeshesAsLightDirty())
+         Sb.setDepthBuffer(!0), Sb.setDepthWrite(!0), Sb.setAlphaMode(0)
+       }
+       dispose() {
+         const bb = this._vertexBuffers[Yb.j.PositionKind];
+         bb && (bb.dispose(), this._vertexBuffers[Yb.j.PositionKind] = null), this._indexBuffer && (this._scene.MG()._releaseBuffer(this._indexBuffer), this._indexBuffer = null)
+       }
+     }
+   },
+   44367: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => mb
+     });
+     var Yb = Qb(44306),
+       Vb = Qb(40628);
+     const Hb = [],
+       Sb = [];
+ ... (38 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L72-L73` → after: `L6370-L6372`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6370) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6370-L6372)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6370-L6372) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L72-L73)

```diff
-         get includedOnlyMeshes() {
-           return this._includedOnlyMeshes
+         if (mb.setStencilBuffer(!1), Hb && this._edgesRenderers.length) {
+           for (let bb = 0; bb < this._edgesRenderers.length; bb++) this._edgesRenderers.data[bb].render();
+           mb.setAlphaMode(0)
```

#### 15. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L75-L76` → after: `L6374-L6400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6374) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6374-L6400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6374-L6400) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L75-L76)

```diff
-         set includedOnlyMeshes(ss) {
-           this._includedOnlyMeshes = ss, this._hookArrayForIncludedOnly(ss)
+         mb.setStencilBuffer(Ab)
+       }
+       _renderOpaqueSorted(bb) {
+         mb._RenderSorted(bb, this._opaqueSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
+       }
+       _renderAlphaTestSorted(bb) {
+         mb._RenderSorted(bb, this._alphaTestSortCompareFn, this._scene.activeCamera, !1, this.disableDepthPrePass)
+       }
+       _renderTransparentSorted(bb) {
+         mb._RenderSorted(bb, this._transparentSortCompareFn, this._scene.activeCamera, !0, this.disableDepthPrePass)
+       }
+       static _RenderSorted(bb, Lb, Qb, Yb, Hb) {
+         let Ab, Fb = 0;
+         const wb = Qb ? Qb.globalPosition : mb._ZeroVector;
+         if (Yb && Lb !== mb.PainterSortCompare)
+           for (; Fb < bb.length; Fb++) Ab = bb.data[Fb], Ab._alphaIndex = Ab.getMesh().alphaIndex, Ab._distanceToCamera = Vb.l.Distance(Ab.W9().tAb.centerWorld, wb);
+ ... (11 more added lines; see GitHub link above)
```

#### 16. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L78-L79` → after: `L6402-L6418`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6402-L6418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6402-L6418) · [Before (L78-L79)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L78-L79)

```diff
-         get excludedMeshes() {
-           return this._excludedMeshes
+       }
+       static _DrawSorted(bb, Lb, Qb, Yb) {
+         let Vb;
+         const Hb = bb[0].getMesh().N_();
+         for (let Sb = 0; Sb < Lb; Sb++) {
+           if (Vb = bb[Sb], Hb._activeMeshesFrozenButKeepClipping && !Vb.isInFrustum(Hb._frustumPlanes)) continue;
+           let Lb = !1;
+           if (Qb) {
+             const bb = Vb.OG();
+             if (bb && bb.needDepthPrePass && !Yb) {
+               Lb = !0;
+               const Qb = bb.N_().MG();
+               Qb.setColorWrite(!1), Qb.setAlphaMode(0), Vb.render(!1), Qb.setColorWrite(!0)
+             }
+           }
+           const rb = Vb._renderingMesh;
+ ... (1 more added lines; see GitHub link above)
```

#### 17. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L81-L82` → after: `L6420-L6434`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6420) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6420-L6434)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6420-L6434) · [Before (L81-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L81-L82)

```diff
-         set excludedMeshes(ss) {
-           this._excludedMeshes = ss, this._hookArrayForExcluded(ss)
+       }
+       static _StableSort(bb, Lb, Qb) {
+         for (let Yb = 0; Yb < Lb; Yb += 16) {
+           const Vb = Math.min(Yb + 16, Lb);
+           for (let Lb = Yb + 1; Lb < Vb; Lb++) {
+             const Vb = bb[Lb];
+             let Hb = Yb,
+               Sb = Lb;
+             for (; Hb < Sb;) {
+               const Lb = Hb + Sb >>> 1;
+               Qb(Vb, bb[Lb]) < 0 ? Sb = Lb : Hb = Lb + 1
+             }
+             for (let Qb = Lb; Qb > Hb; Qb--) bb[Qb] = bb[Qb - 1];
+             bb[Hb] = Vb
+           }
```

#### 18. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L84-L85` → after: `L6436-L6460`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6436) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6436-L6460)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6436-L6460) · [Before (L84-L85)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L84-L85)

```diff
-         get excludeWithLayerMask() {
-           return this._excludeWithLayerMask
+         if (!(Lb <= 16)) {
+           fb(Hb, Lb);
+           try {
+             let Yb = bb,
+               Vb = Hb;
+             for (let bb = 16; bb < Lb; bb *= 2) {
+               for (let Sb = 0; Sb < Lb; Sb += 2 * bb) {
+                 const Hb = Math.min(Sb + bb, Lb),
+                   rb = Math.min(Sb + 2 * bb, Lb);
+                 let fb = Sb,
+                   mb = Hb,
+                   Ab = Sb;
+                 if (Hb < rb && Qb(Yb[Hb], Yb[Hb - 1]) < 0)
+                   for (; fb < Hb && mb < rb;) Vb[Ab++] = Qb(Yb[mb], Yb[fb]) < 0 ? Yb[mb++] : Yb[fb++];
+                 for (; fb < Hb;) Vb[Ab++] = Yb[fb++];
+                 for (; mb < rb;) Vb[Ab++] = Yb[mb++]
+ ... (9 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L87-L88` → after: `L6462-L6503`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6462) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6462-L6503)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6462-L6503) · [Before (L87-L88)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L87-L88)

```diff
-         set excludeWithLayerMask(ss) {
-           this._excludeWithLayerMask = ss, this._resyncMeshes()
+       }
+       static defaultTransparentSortCompare(bb, Lb) {
+         return bb._alphaIndex > Lb._alphaIndex ? 1 : bb._alphaIndex < Lb._alphaIndex ? -1 : mb.backToFrontSortCompare(bb, Lb)
+       }
+       static backToFrontSortCompare(bb, Lb) {
+         return bb._distanceToCamera < Lb._distanceToCamera ? 1 : bb._distanceToCamera > Lb._distanceToCamera ? -1 : 0
+       }
+       static frontToBackSortCompare(bb, Lb) {
+         return bb._distanceToCamera < Lb._distanceToCamera ? -1 : bb._distanceToCamera > Lb._distanceToCamera ? 1 : 0
+       }
+       static PainterSortCompare(bb, Lb) {
+         const Qb = bb.getMesh(),
+           Yb = Lb.getMesh();
+         return Qb.material && Yb.material ? Qb.material.uniqueId - Yb.material.uniqueId : Qb.uniqueId - Yb.uniqueId
+       }
+       prepare() {
+ ... (26 more added lines; see GitHub link above)
```

#### 20. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L90-L91` → after: `L6505-L6513`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6505) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6505-L6513)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6505-L6513) · [Before (L90-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L90-L91)

```diff
-         get includeOnlyWithLayerMask() {
-           return this._includeOnlyWithLayerMask
+         this._scene.onAfterParticlesRenderingObservable.notifyObservers(this._scene)
+       }
+       _renderSprites() {
+         if (!this._scene.spritesEnabled || 0 === this._spriteManagers.length) return;
+         const bb = this._scene.activeCamera;
+         this._scene.onBeforeSpritesRenderingObservable.notifyObservers(this._scene);
+         for (let Lb = 0; Lb < this._spriteManagers.length; Lb++) {
+           const Qb = this._spriteManagers.data[Lb];
+           0 !== (bb && bb.layerMask & Qb.layerMask) && Qb.render()
```

#### 21. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L93-L94` → after: `L6515-L6553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6515) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6515-L6553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6515-L6553) · [Before (L93-L94)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L93-L94)

```diff
-         set includeOnlyWithLayerMask(ss) {
-           this._includeOnlyWithLayerMask = ss, this._resyncMeshes()
+         this._scene.onAfterSpritesRenderingObservable.notifyObservers(this._scene)
+       }
+     }
+     mb._ZeroVector = Vb.l.Zero()
+   },
+   44362: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       d: () => Hb
+     });
+     var Yb = Qb(44367);
+     class Vb {}
+     class Hb {
+       get disableDepthPrePass() {
+         return this._disableDepthPrePass
+       }
+       set disableDepthPrePass(bb) {
+ ... (23 more added lines; see GitHub link above)
```

#### 22. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L96-L97` → after: `L6555-L6599`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6555-L6599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6555-L6599) · [Before (L96-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L96-L97)

```diff
-         get lightmapMode() {
-           return this._lightmapMode
+       }
+       get renderingGroups() {
+         return this._renderingGroups
+       }
+       getRenderingGroup(bb) {
+         const Lb = bb || 0;
+         return this._prepareRenderingGroup(Lb), this._renderingGroups[Lb]
+       }
+       _clearDepthStencilBuffer() {
+         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._depthStencilBufferAlreadyCleaned || (this._scene.MG().clear(null, !1, bb, Lb), this._depthStencilBufferAlreadyCleaned = !0)
+       }
+       render(bb, Lb, Qb, Yb) {
+         let Vb = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4],
+           Sb = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
+ ... (29 more added lines; see GitHub link above)
```

#### 23. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L99-L100` → after: `L6601-L6622`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6601) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6601-L6622)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6601-L6622) · [Before (L99-L100)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L99-L100)

```diff
-         set lightmapMode(ss) {
-           this._lightmapMode !== ss && (this._lightmapMode = ss, this._markMeshesAsLightDirty())
+       }
+       reset() {
+         if (!this.maintainStateBetweenFrames)
+           for (let bb = Hb.MIN_RENDERINGGROUPS; bb < Hb.MAX_RENDERINGGROUPS; bb++) {
+             const Lb = this._renderingGroups[bb];
+             Lb && Lb.prepare()
+           }
+       }
+       resetSprites() {
+         if (!this.maintainStateBetweenFrames)
+           for (let bb = Hb.MIN_RENDERINGGROUPS; bb < Hb.MAX_RENDERINGGROUPS; bb++) {
+             const Lb = this._renderingGroups[bb];
+             Lb && Lb.prepareSprites()
+           }
+       }
+       dispose() {
+ ... (6 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L102-L103` → after: `L6624-L6643`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6624) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6624-L6643)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6624-L6643) · [Before (L102-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L102-L103)

```diff
-         getViewMatrix(ss) {
-           return null
+       }
+       _prepareRenderingGroup(bb) {
+         void 0 === this._renderingGroups[bb] && (this._renderingGroups[bb] = new Yb.d(bb, this._scene, this._customOpaqueSortCompareFn[bb], this._customAlphaTestSortCompareFn[bb], this._customTransparentSortCompareFn[bb]), this._renderingGroups[bb].disableDepthPrePass = this._dis … [truncated]
+       }
+       dispatchSprites(bb) {
+         this.maintainStateBetweenFrames && bb._wasDispatched || (bb._wasDispatched = !0, this.getRenderingGroup(bb.renderingGroupId).dispatchSprites(bb))
+       }
+       dispatchParticles(bb) {
+         this.maintainStateBetweenFrames && bb._wasDispatched || (bb._wasDispatched = !0, this.getRenderingGroup(bb.renderingGroupId).dispatchParticles(bb))
+       }
+       dispatch(bb, Lb, Qb) {
+         void 0 === Lb && (Lb = bb.getMesh()), this.maintainStateBetweenFrames && bb._wasDispatched || (bb._wasDispatched = !0, this.getRenderingGroup(Lb.renderingGroupId).dispatch(bb, Lb, Qb))
+       }
+       setRenderingOrder(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
+           Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null,
+ ... (4 more added lines; see GitHub link above)
```

#### 25. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L105-L106` → after: `L6645-L6652`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6645) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6645-L6652)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6645-L6652) · [Before (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L105-L106)

```diff
-         getProjectionMatrix(ss, Cs) {
-           return null
+       }
+       setRenderingAutoClearDepthStencil(bb, Lb) {
+         let Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Yb = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
+         this._autoClearDepthStencil[bb] = {
+           autoClear: Lb,
+           depth: Qb,
+           stencil: Yb
```

#### 26. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L108-L109` → after: `L6654-L6705`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6654) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6654-L6705)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6654-L6705) · [Before (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L108-L109)

```diff
-         constructor(ts, os, Es) {
-           super(ts, os, !1), this.diffuse = ((0, ks.k)(this, ls), (0, ks.k)(this, Vs, new Ps.c(1, 1, 1))), this.specular = ((0, ks.k)(this, Gs), (0, ks.k)(this, as, new Ps.c(1, 1, 1))), this.falloffType = ((0, ks.k)(this, Fs), (0, ks.k)(this, Bs, ss.FALLOFF_DEFAULT)), this.intens … [truncated]
+       }
+       getAutoClearDepthStencilSetup(bb) {
+         return this._autoClearDepthStencil[bb]
+       }
+     }
+     Hb.MAX_RENDERINGGROUPS = 4, Hb.MIN_RENDERINGGROUPS = 0, Hb.AUTOCLEAR = !0
+   },
+   44093: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => Yb
+     });
+     class Yb {
+       constructor(bb) {
+         this._supportBlendParametersPerTarget = bb, this._blendFunctionParameters = new Array(32), this._blendEquationParameters = new Array(16), this._blendConstants = new Array(4), this._isBlendConstantsDirty = !1, this._alphaBlend = Array(8).fill(!1), this._numTargetEnabled =  … [truncated]
+       }
+       get isDirty() {
+ ... (36 more added lines; see GitHub link above)
```

#### 27. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L111-L112` → after: `L6707-L6713`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6707) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6707-L6713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6707-L6713) · [Before (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L111-L112)

```diff
-         transferTexturesToEffect(ss, Cs) {
-           return this
+         const Yb = bb;
+         if (this._isAlphaBlendDirty) {
+           for (let Vb = 0; Vb < Lb; Vb++) {
+             const Lb = Vb < this._numTargetEnabled ? Vb : 0;
+             this._alphaBlend[Lb] && 0 === (Qb & 1 << Vb) ? Yb.enableIndexed(bb.BLEND, Vb) : Yb.disableIndexed(bb.BLEND, Vb)
+           }
+           this._isAlphaBlendDirty = !1
```

#### 28. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L114-L121` → after: `L6715-L6718`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6715) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6715-L6718)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6715-L6718) · [Before (L114-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L114-L121)

```diff
-         _bindLight(ss, Cs, ts, ks) {
-           let os = !(arguments.length > 4 && void 0 !== arguments[4]) || arguments[4];
-           const Es = ss.toString();
-           let Os = !1;
-           if (this._uniformBuffer.bindToEffect(ts, "Light" + Es), this._renderId !== Cs.getRenderId() || this._lastUseSpecular !== ks || !this._uniformBuffer.useUbo) {
-             this._renderId = Cs.getRenderId(), this._lastUseSpecular = ks;
-             const ss = this.getScaledIntensity();
-             this.transferToEffect(ts, Es), this.diffuse.scaleToRef(ss, Ps.h.Color3[0]), this._uniformBuffer.updateColor4("vLightDiffuse", Ps.h.Color3[0], this.range, Es), ks && (this.specular.scaleToRef(ss, Ps.h.Color3[1]), this._uniformBuffer.updateColor4("vLightSpecular", Ps.h. … [truncated]
+         if (this._isBlendFunctionParametersDirty) {
+           for (let bb = 0; bb < Lb; bb++) {
+             const Lb = bb < this._numTargetEnabled ? 4 * bb : 0;
+             Yb.blendFuncSeparateIndexed(bb, this._blendFunctionParameters[Lb + 0], this._blendFunctionParameters[Lb + 1], this._blendFunctionParameters[Lb + 2], this._blendFunctionParameters[Lb + 3])
```

#### 29. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L123-L125` → after: `L6720-L6725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6720) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6720-L6725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6720-L6725) · [Before (L123-L125)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L123-L125)

```diff
-           if (this.transferTexturesToEffect(ts, Es), Cs.shadowsEnabled && this.shadowEnabled && os) {
-             const ss = this.getShadowGenerator(Cs.activeCamera) ?? this.getShadowGenerator();
-             ss && (ss.bindShadowLight(Es, ts), Os = !0)
+           this._isBlendFunctionParametersDirty = !1
+         }
+         if (this._isBlendEquationParametersDirty) {
+           for (let bb = 0; bb < Lb; bb++) {
+             const Lb = bb < this._numTargetEnabled ? 2 * bb : 0;
+             Yb.blendEquationSeparateIndexed(bb, this._blendEquationParameters[Lb + 0], this._blendEquationParameters[Lb + 1])
```

#### 30. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L127` → after: `L6727`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6727)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6727) · [Before (L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L127)

```diff
-           Os ? this._uniformBuffer.update() : this._uniformBuffer.bindUniformBuffer()
+           this._isBlendEquationParametersDirty = !1
```

#### 31. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L129-L130` → after: `L6729-L6794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6729) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6729-L6794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6729-L6794) · [Before (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L129-L130)

```diff
-         getClassName() {
-           return "Light"
+       }
+       setAlphaMode(bb, Lb) {
+         let Qb = 32774;
+         switch (bb) {
+           case 0:
+             break;
+           case 7:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 1, Lb);
+             break;
+           case 8:
+           case 14:
+             this.setAlphaBlendFunctionParameters(1, 771, 1, 771, Lb);
+             break;
+           case 2:
+             this.setAlphaBlendFunctionParameters(770, 771, 1, 1, Lb);
+             break;
+ ... (50 more added lines; see GitHub link above)
```

#### 32. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L132-L136` → after: `L6796-L6866`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6796-L6866)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6796-L6866) · [Before (L132-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L132-L136)

```diff
-         toString(ss) {
-           let Cs = "Name: " + this.name;
-           if (Cs += ", type: " + ["Point", "Directional", "Spot", "Hemispheric", "Clustered"][this.getTypeID()], this.animations)
-             for (let ts = 0; ts < this.animations.length; ts++) Cs += ", animation[0]: " + this.animations[ts].toString(ss);
-           return Cs
+         this.setAlphaEquationParameters(Qb, Qb, Lb)
+       }
+     }
+   },
+   44393: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb
+     });
+     class Yb {}
+     Yb._IsPickingAvailable = !1
+   },
+   44283: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => rQ,
+       g: () => HQ
+     });
+ ... (55 more added lines; see GitHub link above)
```

#### 33. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L138-L139` → after: `L6868-L6959`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6868) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6868-L6959)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6868-L6959) · [Before (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L138-L139)

```diff
-         _syncParentEnabledState() {
-           super._syncParentEnabledState(), this.gR() || this._resyncMeshes()
+         return null
+       }
+     }
+     var mb = Qb(44211),
+       Ab = Qb(40628),
+       Fb = Qb(44312),
+       wb = Qb(44326),
+       Xb = Qb(44333);
+     class Gb {
+       constructor(bb, Lb, Qb, Yb, Vb, Hb) {
+         this.source = bb, this.pointerX = Lb, this.pointerY = Qb, this.meshUnderPointer = Yb, this.sourceEvent = Vb, this.additionalData = Hb
+       }
+       static CreateNew(bb, Lb, Qb) {
+         const Yb = bb.N_();
+         return new Gb(bb, Yb.pointerX, Yb.pointerY, Yb.meshUnderPointer || bb, Lb, Qb)
+       }
+ ... (76 more added lines; see GitHub link above)
```

#### 34. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L141-L142` → after: `L6961-L6978`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6961) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6961-L6978)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6961-L6978) · [Before (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L141-L142)

```diff
-         wG(ss) {
-           super.wG(ss), this._resyncMeshes()
+       }
+       static _CreatePointerEvent(bb, Lb, Qb, Yb, Vb, Hb, Sb) {
+         const rb = this._CreateMouseEvent(bb, Lb, Qb, Yb, Vb, Hb);
+         bb === Pb.Mouse ? (rb.deviceType = Pb.Mouse, rb.pointerId = 1, rb.pointerType = "mouse") : (rb.deviceType = Pb.Touch, rb.pointerId = Sb ?? Lb, rb.pointerType = "touch");
+         let fb = 0;
+         return fb += Vb.pollInput(bb, Lb, gb.LeftClick), fb += 2 * Vb.pollInput(bb, Lb, gb.RightClick), fb += 4 * Vb.pollInput(bb, Lb, gb.MiddleClick), rb.buttons = fb, Qb === gb.Move ? rb.type = "pointermove" : Qb >= gb.LeftClick && Qb <= gb.RightClick && (rb.type = 1 === Yb ? " … [truncated]
+       }
+       static _CreateWheelEvent(bb, Lb, Qb, Yb, Vb, Hb) {
+         const Sb = this._CreateMouseEvent(bb, Lb, Qb, Yb, Vb, Hb);
+         switch (Sb.pointerId = 1, Sb.type = "wheel", Sb.deltaMode = jb.b.DOM_DELTA_PIXEL, Sb.deltaX = 0, Sb.deltaY = 0, Sb.deltaZ = 0, Qb) {
+           case gb.MouseWheelX:
+             Sb.deltaX = Yb;
+             break;
+           case gb.MouseWheelY:
+             Sb.deltaY = Yb;
+             break;
+ ... (2 more added lines; see GitHub link above)
```

#### 35. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L144-L146` → after: `L6980-L7027`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR6980) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L6980-L7027)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L6980-L7027) · [Before (L144-L146)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L144-L146)

```diff
-         getShadowGenerator() {
-           let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-           return null === this._shadowGenerators ? null : this._shadowGenerators.get(ss) ?? null
+         return Sb
+       }
+       static _CreateMouseEvent(bb, Lb, Qb, Yb, Vb, Hb) {
+         const Sb = this._CreateEvent(Hb),
+           rb = Vb.pollInput(bb, Lb, gb.Horizontal),
+           fb = Vb.pollInput(bb, Lb, gb.Vertical);
+         return Hb ? (Sb.movementX = 0, Sb.movementY = 0, Sb.offsetX = Sb.movementX - Hb.getBoundingClientRect().x, Sb.offsetY = Sb.movementY - Hb.getBoundingClientRect().y) : (Sb.movementX = Vb.pollInput(bb, Lb, 10), Sb.movementY = Vb.pollInput(bb, Lb, 11), Sb.offsetX = 0, Sb.off … [truncated]
+       }
+       static _CreateKeyboardEvent(bb, Lb, Qb, Yb) {
+         const Vb = this._CreateEvent(Yb);
+         return this._CheckNonCharacterKeys(Vb, Qb), Vb.deviceType = Pb.Keyboard, Vb.deviceSlot = 0, Vb.inputIndex = bb, Vb.type = 1 === Lb ? "keydown" : "keyup", Vb.key = String.fromCharCode(bb), Vb.keyCode = bb, Vb
+       }
+       static _CheckNonCharacterKeys(bb, Lb) {
+         const Qb = Lb.isDeviceAvailable(Pb.Keyboard),
+           Yb = Qb && 1 === Lb.pollInput(Pb.Keyboard, 0, 18),
+           Vb = Qb && 1 === Lb.pollInput(Pb.Keyboard, 0, 17),
+ ... (32 more added lines; see GitHub link above)
```

#### 36. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L148-L149` → after: `L7029-L7063`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7029) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7029-L7063)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7029-L7063) · [Before (L148-L149)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L148-L149)

```diff
-         getShadowGenerators() {
-           return this._shadowGenerators
+       }
+     }
+     const Ob = Object.keys(gb).length / 2;
+     class Bb {
+       constructor(bb, Lb, Qb, Vb) {
+         this._inputs = [], this._keyboardActive = !1, this._pointerActive = !1, this._usingSafari = Yb.g.IsSafari(), this._usingMacOs = (0, lb.f)() && /(Mac|iPhone|iPod|iPad)/i.test(navigator.platform), this._keyboardDownEvent = bb => {}, this._keyboardUpEvent = bb => {}, this._k … [truncated]
+           this._enableEvents()
+         })
+       }
+       pollInput(bb, Lb, Qb) {
+         const Vb = this._inputs[bb][Lb];
+         if (!Vb) throw `Unable to find device ${Pb[bb]}`;
+         bb >= Pb.DualShock && bb <= Pb.DualSense && this._updateDevice(bb, Lb, Qb);
+         const Hb = Vb[Qb];
+         if (void 0 === Hb) throw `Unable to find input ${Qb} for device ${Pb[bb]} in slot ${Lb}`;
+         return Qb === gb.Move && Yb.g.Warn("Unable to provide information for PointerInput.Move.  Try using PointerInput.Horizontal or PointerInput.Vertical for move data."), Hb
+ ... (19 more added lines; see GitHub link above)
```

#### 37. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L151-L152` → after: `L7065-L7072`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7065) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7065-L7072)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7065-L7072) · [Before (L151-L152)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L151-L152)

```diff
-         getAbsolutePosition() {
-           return Es.r.Zero()
+       }
+       _disableEvents() {
+         this._elementToAttachTo && (this._elementToAttachTo.removeEventListener("blur", this._keyboardBlurEvent), this._elementToAttachTo.removeEventListener("blur", this._pointerBlurEvent), this._elementToAttachTo.removeEventListener("keydown", this._keyboardDownEvent), this._el … [truncated]
+       }
+       _checkForConnectedDevices() {
+         if (navigator.getGamepads) {
+           const bb = navigator.getGamepads();
+           for (const Lb of bb) Lb && this._addGamePad(Lb)
```

#### 38. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L154-L155` → after: `L7074-L7090`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7074) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7074-L7090)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7074-L7090) · [Before (L154-L155)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L154-L155)

```diff
-         canAffectMesh(ss) {
-           return !ss || !(this.includedOnlyMeshes && this.includedOnlyMeshes.length > 0 && -1 === this.includedOnlyMeshes.indexOf(ss)) && (!(this.excludedMeshes && this.excludedMeshes.length > 0 && -1 !== this.excludedMeshes.indexOf(ss)) && ((0 === this.includeOnlyWithLayerMask | … [truncated]
+         "function" === typeof matchMedia && matchMedia("(pointer:fine)").matches && this._addPointerDevice(Pb.Mouse, 0, 0, 0)
+       }
+       _addGamePad(bb) {
+         const Lb = this._getGamepadDeviceType(bb.id),
+           Qb = bb.index;
+         this._gamepads = this._gamepads || new Array(bb.index + 1), this._registerDevice(Lb, Qb, bb.buttons.length + bb.axes.length), this._gamepads[Qb] = Lb
+       }
+       _addPointerDevice(bb, Lb, Qb, Yb) {
+         this._pointerActive || (this._pointerActive = !0), this._registerDevice(bb, Lb, Ob);
+         const Vb = this._inputs[bb][Lb];
+         Vb[0] = Qb, Vb[1] = Yb
+       }
+       _registerDevice(bb, Lb, Qb) {
+         if (void 0 === Lb) throw `Unable to register device ${Pb[bb]} to undefined slot.`;
+         if (this._inputs[bb] || (this._inputs[bb] = {}), !this._inputs[bb][Lb]) {
+           const Yb = new Array(Qb);
+ ... (1 more added lines; see GitHub link above)
```

#### 39. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L157-L162` → after: `L7092-L7116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7092) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7092-L7116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7092-L7116) · [Before (L157-L162)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L157-L162)

```diff
-         dispose(ss) {
-           let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._shadowGenerators) {
-             const ss = this._shadowGenerators.values();
-             for (let Cs = ss.next(); !0 !== Cs.done; Cs = ss.next()) {
-               Cs.value.dispose()
+       }
+       _unregisterDevice(bb, Lb) {
+         this._inputs[bb][Lb] && (delete this._inputs[bb][Lb], this._onDeviceDisconnected(bb, Lb))
+       }
+       _handleKeyActions() {
+         this._keyboardDownEvent = bb => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Pb.Keyboard, 0, 255));
+           const Lb = this._inputs[Pb.Keyboard][0];
+           if (Lb) {
+             Lb[bb.keyCode] = 1;
+             const Qb = bb;
+             Qb.inputIndex = bb.keyCode, this._usingMacOs && bb.metaKey && "Meta" !== bb.key && (this._metaKeys.includes(bb.keyCode) || this._metaKeys.push(bb.keyCode)), this._onInputChanged(Pb.Keyboard, 0, Qb)
+           }
+         }, this._keyboardUpEvent = bb => {
+           this._keyboardActive || (this._keyboardActive = !0, this._registerDevice(Pb.Keyboard, 0, 255));
+           const Lb = this._inputs[Pb.Keyboard][0];
+ ... (9 more added lines; see GitHub link above)
```

#### 40. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L164` → after: `L7118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7118) · [Before (L164)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L164)

```diff
-             this._shadowGenerators = null
+             this._onInputChanged(Pb.Keyboard, 0, Qb)
```

#### 41. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L166-L168` → after: `L7120-L7128`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7120-L7128)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7120-L7128) · [Before (L166-L168)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L166-L168)

```diff
-           if (this.JY().stopAnimation(this), this._parentContainer) {
-             const ss = this._parentContainer.lights.indexOf(this);
-             ss > -1 && this._parentContainer.lights.splice(ss, 1), this._parentContainer = null
+         }, this._keyboardBlurEvent = () => {
+           if (this._keyboardActive) {
+             const bb = this._inputs[Pb.Keyboard][0];
+             for (let Lb = 0; Lb < bb.length; Lb++)
+               if (0 !== bb[Lb]) {
+                 bb[Lb] = 0;
+                 const Qb = Ib.CreateDeviceEvent(Pb.Keyboard, 0, Lb, 0, this, this._elementToAttachTo);
+                 this._onInputChanged(Pb.Keyboard, 0, Qb)
+               } this._usingMacOs && this._metaKeys.splice(0, this._metaKeys.length)
```

#### 42. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L170-L275` → after: `L7130-L7205`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7130) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7130-L7205)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7130-L7205) · [Before (L170-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L170-L275)

```diff
-           for (const ts of this.JY().meshes) ts._removeLightSource(this, !0);
-           this._uniformBuffer.dispose(), this.JY().removeLight(this), super.dispose(ss, Cs)
-         }
-         getTypeID() {
-           return 0
-         }
-         getScaledIntensity() {
-           return this._photometricScale * this.intensity
-         }
-         clone(Cs) {
-           let ts = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
-           const ks = ss.GetConstructorFromName(this.getTypeID(), Cs, this.JY());
-           if (!ks) return null;
-           const os = xs.c.Clone(ks, this);
-           return Cs && (os.name = Cs), ts && (os.parent = ts), os.wG(this.isEnabled()), this.onClonedObservable.notifyObservers(os), os
-         }
- ... (90 more removed lines; see GitHub link above)
+         }, this._elementToAttachTo.addEventListener("keydown", this._keyboardDownEvent), this._elementToAttachTo.addEventListener("keyup", this._keyboardUpEvent), this._elementToAttachTo.addEventListener("blur", this._keyboardBlurEvent)
+       }
+       _handlePointerActions() {
+         this._maxTouchPoints = (0, lb.f)() && navigator.maxTouchPoints || 2, this._activeTouchIds || (this._activeTouchIds = new Array(this._maxTouchPoints));
+         for (let Yb = 0; Yb < this._maxTouchPoints; Yb++) this._activeTouchIds[Yb] = -1;
+         this._pointerMoveEvent = bb => {
+           const Lb = this._getPointerType(bb);
+           let Qb = Lb === Pb.Mouse ? 0 : this._activeTouchIds.indexOf(bb.pointerId);
+           if (Lb === Pb.Touch && -1 === Qb) {
+             if (0 === bb.buttons) return;
+             const Vb = this._activeTouchIds.indexOf(-1);
+             if (!(Vb >= 0)) return void Yb.g.Warn(`Max number of touches exceeded.  Ignoring touches in excess of ${this._maxTouchPoints}`);
+             Qb = Vb, this._activeTouchIds[Vb] = bb.pointerId, this._onDeviceConnected(Lb, Qb)
+           }
+           this._inputs[Lb] || (this._inputs[Lb] = {}), this._inputs[Lb][Qb] || this._addPointerDevice(Lb, Qb, bb.clientX, bb.clientY);
+           const Vb = this._inputs[Lb][Qb];
+ ... (60 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L277-L288` → after: `L7207-L7229`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7207) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7207-L7229)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7207-L7229) · [Before (L277-L288)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L277-L288)

```diff
-               break;
-             case ss.LIGHTTYPEID_DIRECTIONALLIGHT:
-               switch (ks) {
-                 case ss.INTENSITYMODE_ILLUMINANCE:
-                   Cs = 1;
-                   break;
-                 case ss.INTENSITYMODE_LUMINANCE: {
-                   let ss = this.radius;
-                   ss = Math.max(ss, .001);
-                   Cs = 2 * Math.PI * (1 - Math.cos(ss));
-                   break
-                 }
+           } else this._pointerCancelTouch(bb.pointerId)
+         }, this._pointerLeaveEvent = bb => {
+           "pen" === bb.pointerType && this._pointerCancelTouch(bb.pointerId)
+         }, this._wheelEventName = "onwheel" in document.createElement("div") ? "wheel" : void 0 !== document.onmousewheel ? "mousewheel" : "DOMMouseScroll";
+         let bb = !1;
+         const Lb = function() {};
+         try {
+           const Qb = Object.defineProperty({}, "passive", {
+             get: function() {
+               bb = !0
+             }
+           });
+           this._elementToAttachTo.addEventListener("test", Lb, Qb), this._elementToAttachTo.removeEventListener("test", Lb, Qb)
+         } catch (Qb) {}
+         this._pointerBlurEvent = () => {
+           if (this.isDeviceAvailable(Pb.Mouse)) {
+ ... (7 more added lines; see GitHub link above)
```

#### 44. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L295-L387` → after: `L7232-L7240`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7232) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7232-L7240)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7232-L7240) · [Before (L295-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L295-L387)

```diff
-           return Cs
-         }
-         _reorderLightsInScene() {
-           const ss = this.JY();
-           0 != this._renderPriority && (ss.requireLightSorting = !0), this.JY().sortLightsByPriority()
-         }
-         areLightTexturesReady() {
-           return !0
-         }
-         _isReady() {
-           return !0
-         }
-       }, Cs = new WeakMap, (() => {
-         const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(vs[Symbol.metadata] ?? null) : void 0;
-         ts = [(0, os.f)()], Ds = [(0, os.f)()], qs = [(0, os.C)()], fs = [(0, os.C)()], Hs = [(0, os.C)()], Ts = [(0, os.C)()], Ms = [(0, os.C)()], ws = [(0, os.C)()], Xs = [(0, os.c)("_reorderLightsInScene")], As = [(0, os.C)("shadowEnabled")], Ss = [(0, os.C)("excludeWithLayerM … [truncated]
-           kind: "getter",
- ... (77 more removed lines; see GitHub link above)
+           if (this.isDeviceAvailable(Pb.Touch)) {
+             const bb = this._inputs[Pb.Touch];
+             for (let Lb = 0; Lb < this._activeTouchIds.length; Lb++) {
+               const Qb = this._activeTouchIds[Lb];
+               if (this._elementToAttachTo.hasPointerCapture?.(Qb) && this._elementToAttachTo.releasePointerCapture(Qb), -1 !== Qb && 1 === bb[Lb]?.[gb.LeftClick]) {
+                 bb[Lb][gb.LeftClick] = 0;
+                 const Yb = Ib.CreateDeviceEvent(Pb.Touch, Lb, gb.LeftClick, 0, this, this._elementToAttachTo, Qb);
+                 this._onInputChanged(Pb.Touch, Lb, Yb), this._activeTouchIds[Lb] = -1, this._onDeviceDisconnected(Pb.Touch, Lb)
+               }
```

#### 45. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L389-L400` → after: `L7242-L7305`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7242) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7242-L7305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7242-L7305) · [Before (L389-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L389-L400)

```diff
-           },
-           metadata: Cs
-         }, Bs, bs), (0, ks.h)(null, null, fs, {
-           kind: "field",
-           name: "intensity",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "intensity" in ss,
-             get: ss => ss.intensity,
-             set: (ss, Cs) => {
-               ss.intensity = Cs
+           }
+         }, this._pointerWheelEvent = bb => {
+           const Lb = Pb.Mouse;
+           this._inputs[Lb] || (this._inputs[Lb] = []), this._inputs[Lb][0] || (this._pointerActive = !0, this._registerDevice(Lb, 0, Ob));
+           const Qb = this._inputs[Lb][0];
+           if (Qb) {
+             Qb[gb.MouseWheelX] = bb.deltaX || 0, Qb[gb.MouseWheelY] = bb.deltaY || bb.wheelDelta || 0, Qb[gb.MouseWheelZ] = bb.deltaZ || 0;
+             const Yb = bb;
+             void 0 === bb.pointerId && (bb.pointerId = this._mouseId), 0 !== Qb[gb.MouseWheelX] && (Yb.inputIndex = gb.MouseWheelX, this._onInputChanged(Lb, 0, Yb)), 0 !== Qb[gb.MouseWheelY] && (Yb.inputIndex = gb.MouseWheelY, this._onInputChanged(Lb, 0, Yb)), 0 !== Qb[gb.MouseWh … [truncated]
+           }
+         }, this._usingMacOs && this._isUsingChromium && (this._pointerMacOsChromeOutEvent = bb => {
+           bb.buttons > 1 && this._pointerCancelEvent(bb)
+         }, this._elementToAttachTo.addEventListener("lostpointercapture", this._pointerMacOsChromeOutEvent)), this._elementToAttachTo.addEventListener(this._eventPrefix + "move", this._pointerMoveEvent), this._elementToAttachTo.addEventListener(this._eventPrefix + "down", this._p … [truncated]
+           passive: !1
+         }), this._pointerInputClearObserver = this._engine.onEndFrameObservable.add((() => {
+           if (this.isDeviceAvailable(Pb.Mouse)) {
+ ... (48 more added lines; see GitHub link above)
```

#### 46. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L402-L413` → after: `L7307-L7319`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7307) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7307-L7319)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7307-L7319) · [Before (L402-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L402-L413)

```diff
-           },
-           metadata: Cs
-         }, cs, Ks), (0, ks.h)(null, null, ws, {
-           kind: "field",
-           name: "_renderPriority",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "_renderPriority" in ss,
-             get: ss => ss._renderPriority,
-             set: (ss, Cs) => {
-               ss._renderPriority = Cs
+           }
+           this._registeredManagers.push(bb)
+         }, this.unregisterManager = bb => {
+           const Lb = this._registeredManagers.indexOf(bb);
+           Lb > -1 && this._registeredManagers.splice(Lb, 1)
+         };
+         const Lb = Object.keys(Pb).length / 2;
+         this._devices = new Array(Lb);
+         const Qb = (bb, Lb) => {
+             this._devices[bb] || (this._devices[bb] = new Array), this._devices[bb][Lb] || (this._devices[bb][Lb] = Lb);
+             for (const Qb of this._registeredManagers) {
+               const Yb = new hb(this._deviceInputSystem, bb, Lb);
+               Qb._addDevice(Yb)
```

#### 47. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L416-L427` → after: `L7322-L7324`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7322-L7324)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7322-L7324) · [Before (L416-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L416-L427)

```diff
-           metadata: Cs
-         }, Rs, Ls), (0, ks.h)(null, null, As, {
-           kind: "field",
-           name: "_shadowEnabled",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "_shadowEnabled" in ss,
-             get: ss => ss._shadowEnabled,
-             set: (ss, Cs) => {
-               ss._shadowEnabled = Cs
-             }
+           Yb = (bb, Lb) => {
+             this._devices[bb]?.[Lb] && delete this._devices[bb][Lb];
+             for (const Qb of this._registeredManagers) Qb._removeDevice(bb, Lb)
```

#### 48. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L429-L439` → after: `L7326-L7536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7326) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7326-L7536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7326-L7536) · [Before (L429-L439)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L429-L439)

```diff
-           metadata: Cs
-         }, ys, Ws), (0, ks.h)(null, null, Ss, {
-           kind: "field",
-           name: "_excludeWithLayerMask",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "_excludeWithLayerMask" in ss,
-             get: ss => ss._excludeWithLayerMask,
-             set: (ss, Cs) => {
-               ss._excludeWithLayerMask = Cs
+           Vb = (bb, Lb, Qb) => {
+             if (Qb)
+               for (const Yb of this._registeredManagers) Yb._onInputChanged(bb, Lb, Qb)
+           };
+         "undefined" !== typeof _native ? this._deviceInputSystem = new Eb(Qb, Yb, Vb) : this._deviceInputSystem = new Bb(bb, Qb, Yb, Vb)
+       }
+       dispose() {
+         this._deviceInputSystem.dispose()
+       }
+     }
+     class Cb {
+       getDeviceSource(bb, Lb) {
+         if (void 0 === Lb) {
+           if (void 0 === this._firstDevice[bb]) return null;
+           Lb = this._firstDevice[bb]
+         }
+ ... (195 more added lines; see GitHub link above)
```

#### 49. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L441-L452` → after: `L7538-L7584`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7538) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7538-L7584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7538-L7584) · [Before (L441-L452)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L441-L452)

```diff
-           },
-           metadata: Cs
-         }, is, rs), (0, ks.h)(null, null, us, {
-           kind: "field",
-           name: "_includeOnlyWithLayerMask",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "_includeOnlyWithLayerMask" in ss,
-             get: ss => ss._includeOnlyWithLayerMask,
-             set: (ss, Cs) => {
-               ss._includeOnlyWithLayerMask = Cs
+             Yb.hasSpecificTrigger(8) && window.setTimeout((() => {
+               const bb = Qb.wX(this._unTranslatedPointerX, this._unTranslatedPointerY, (bb => bb.CT && bb.isVisible && bb.isReady() && bb.actionManager && bb.actionManager.hasSpecificTrigger(8) && bb === this._pickedDownMesh), !1, Qb.cameraToUseForPointers);
+               bb?.pickedMesh && Yb && 0 !== this._activePointerIdsCount && Date.now() - this._startingPointerTime > cb.LongPressDelay && !this._isPointerSwiping() && (this._startingPointerTime = 0, Yb.processTrigger(8, Gb.CreateNew(bb.pickedMesh, Lb)))
+             }), cb.LongPressDelay)
+           }
+         } else
+           for (const Hb of Qb._pointerDownStage) bb = Hb.action(this._unTranslatedPointerX, this._unTranslatedPointerY, bb, Lb, !1);
+         let Yb;
+         const Vb = xb.c.POINTERDOWN;
+         bb ? (Qb.onPointerDown && Qb.onPointerDown(Lb, bb, Vb), Yb = new xb.f(Vb, Lb, bb), this._setRayOnPointerInfo(bb, Lb)) : Yb = new xb.f(Vb, Lb, null, this), Qb.onPointerObservable.hasObservers() && Qb.onPointerObservable.notifyObservers(Yb, Vb)
+       }
+       _isPointerSwiping() {
+         return this._isSwiping
+       }
+       simulatePointerUp(bb, Lb, Qb) {
+         const Yb = new PointerEvent("pointerup", Lb);
+ ... (31 more added lines; see GitHub link above)
```

#### 50. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L454-L465` → after: `L7586-L7634`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7586) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7586-L7634)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7586-L7634) · [Before (L454-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L454-L465)

```diff
-           },
-           metadata: Cs
-         }, Zs, Qs), (0, ks.h)(null, null, ns, {
-           kind: "field",
-           name: "_lightmapMode",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "_lightmapMode" in ss,
-             get: ss => ss._lightmapMode,
-             set: (ss, Cs) => {
-               ss._lightmapMode = Cs
+           }
+         }
+       }
+       isPointerCaptured() {
+         let bb = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
+         return this._pointerCaptures[bb]
+       }
+       attachControl() {
+         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
+           Qb = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
+           Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
+         const Vb = this._scene,
+           Hb = Vb.MG();
+         Yb || (Yb = Hb.getInputElement()), this._alreadyAttached && this.detachControl(), Yb && (this._alreadyAttachedTo = Yb), this._deviceSourceManager = new Cb(Hb), this._initActionManager = bb => {
+           if (!this._meshPickProceed) {
+ ... (33 more added lines; see GitHub link above)
```

#### 51. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L467-L473` → after: `L7636-L7725`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7636) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7636-L7725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7636-L7725) · [Before (L467-L473)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L467-L473)

```diff
-           },
-           metadata: Cs
-         }, Is, Ys), Cs && Object.defineProperty(ss, Symbol.metadata, {
-           enumerable: !0,
-           configurable: !0,
-           writable: !0,
-           value: Cs
+           }
+           rb || Yb(Vb, this._currentPickResult)
+         }, this._onPointerMove = bb => {
+           if (this._updatePointerPosition(bb), this._latestPointerMoveEvents.set(bb.pointerId, {
+               event: bb,
+               pointerX: this._pointerX,
+               pointerY: this._pointerY,
+               unTranslatedPointerX: this._unTranslatedPointerX,
+               unTranslatedPointerY: this._unTranslatedPointerY
+             }), this._isSwiping || -1 === this._swipeButtonPressed || (this._isSwiping = Math.abs(this._startingPointerPosition.x - this._pointerX) > cb.DragMovementThreshold || Math.abs(this._startingPointerPosition.y - this._pointerY) > cb.DragMovementThreshold), Hb.isPointerLo … [truncated]
+           if (!Vb.cameraToUseForPointers && !Vb.activeCamera) return;
+           if (Vb.skipPointerMovePicking) return void this._processPointerMove(new Xb.d, bb);
+           this._ensurePointerMovePredicate();
+           const Lb = Vb._registeredActions > 0 || Vb.constantlyUpdateMeshUnderPointer ? this._pickMove(bb) : null;
+           this._processPointerMove(Lb, bb)
+         }, this._onPointerDown = bb => {
+ ... (74 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L475-L488` → after: `L7727-L7749`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7727) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7727-L7749)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7727-L7749) · [Before (L475-L488)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L475-L488)

```diff
-       })(), ss.FALLOFF_DEFAULT = ps.d.FALLOFF_DEFAULT, ss.FALLOFF_PHYSICAL = ps.d.FALLOFF_PHYSICAL, ss.FALLOFF_GLTF = ps.d.FALLOFF_GLTF, ss.FALLOFF_STANDARD = ps.d.FALLOFF_STANDARD, ss.LIGHTMAP_DEFAULT = ps.d.LIGHTMAP_DEFAULT, ss.LIGHTMAP_SPECULAR = ps.d.LIGHTMAP_SPECULAR, ss.LIG … [truncated]
-     })()
-   },
-   43787: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => xs
-     });
-     var ks = ts(43585),
-       os = ts(40170),
-       Es = ts(43588),
-       Ps = ts(40199),
-       Os = ts(40194),
-       zs = ts(43468),
-       hs = ts(43608);
+       }
+       getPointerOverMesh() {
+         return this.meshUnderPointer
+       }
+       _invalidateMesh(bb) {
+         this._pointerOverMesh === bb && (this._pointerOverMesh = null), this._pickedDownMesh === bb && (this._pickedDownMesh = null), this._pickedUpMesh === bb && (this._pickedUpMesh = null);
+         for (const Lb in this._meshUnderPointerId) this._meshUnderPointerId[Lb] === bb && delete this._meshUnderPointerId[Lb]
+       }
+     }
+     cb.DragMovementThreshold = 10, cb.LongPressDelay = 500, cb.DoubleClickDelay = 300, cb.ExclusiveDoubleClickMode = !1;
+     var yb = Qb(44137),
+       Wb = Qb(40749),
+       Db = Qb(41345);
+     class Ub {
+       static get UniqueId() {
+         const bb = this._UniqueIdCounter;
+ ... (7 more added lines; see GitHub link above)
```

#### 53. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L491` → after: `L7752`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7752) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7752)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7752) · [Before (L491)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L491)

```diff
-         this._doNotSerialize = !1, this._isDisposed = !1, this._sceneRootNodesIndex = -1, this._isEnabled = !0, this._isParentEnabled = !0, this._isReady = !0, this._onEnabledStateChangedObservable = new Ps.e, this._onEffectiveEnabledStateChangedObservable = null, this._onClonedO … [truncated]
+         this.pointerDownFastCheck = !1, this.pointerUpFastCheck = !1, this.pointerMoveFastCheck = !1, this.skipPointerMovePicking = !1, this.skipPointerDownPicking = !1, this.skipPointerUpPicking = !1
```

#### 54. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L494-L524` → after: `L7755-L7794`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7755) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7755-L7794)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7755-L7794) · [Before (L494-L524)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L494-L524)

```diff
-     let xs = (() => {
-       var ss;
-       let Cs, ts, xs, Ds, qs, fs = [],
-         Hs = [],
-         Ts = [],
-         Ms = [],
-         ws = [],
-         Xs = [],
-         As = [],
-         Ss = [],
-         us = [],
-         ns = [];
-       return ss = class {
-         static AddNodeConstructor(ss, Cs) {
-           this._NodeConstructors[ss] = Cs
-         }
- ... (15 more removed lines; see GitHub link above)
+     var db, bL, LL, QL, YL, VL, HL, SL, rL, fL, mL, AL, FL, wL, XL, GL, TL, kL, iL, aL, lL, NL, sL, xL, zL, PL, gL, JL, eL, KL, pL, ML, oL, jL, IL, EL, OL, BL, hL, tL, CL, qL, uL, cL, yL, WL, DL, UL, ZL, nL, vL, RL, dL, bQ = Qb(42366),
+       LQ = Qb(40674);
+     const QQ = new Ab.m,
+       YQ = new Ab.m;
+     var VQ;
+     ! function(bb) {
+       bb[bb.BackwardCompatible = 0] = "BackwardCompatible", bb[bb.Intermediate = 1] = "Intermediate", bb[bb.Aggressive = 2] = "Aggressive"
+     }(VQ || (VQ = {}));
+     class HQ {
+       static DefaultMaterialFactory(bb) {
+         throw (0, sb.h)("StandardMaterial")
+       }
+       static CollisionCoordinatorFactory() {
+         throw (0, sb.h)("DefaultCollisionCoordinator")
+       }
+       get clearColor() {
+ ... (24 more added lines; see GitHub link above)
```

#### 55. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L526-L527` → after: `L7796-L8044`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR7796) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L7796-L8044)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L7796-L8044) · [Before (L526-L527)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L526-L527)

```diff
-         gR() {
-           return this._nodeDataStorage._isDisposed
+       }
+       set forceWireframe(bb) {
+         this._forceWireframe !== bb && (this._forceWireframe = bb, this.markAllMaterialsAsDirty(16))
+       }
+       get forceWireframe() {
+         return this._forceWireframe
+       }
+       set skipFrustumClipping(bb) {
+         this._skipFrustumClipping !== bb && (this._skipFrustumClipping = bb)
+       }
+       get skipFrustumClipping() {
+         return this._skipFrustumClipping
+       }
+       set forcePointsCloud(bb) {
+         this._forcePointsCloud !== bb && (this._forcePointsCloud = bb, this.markAllMaterialsAsDirty(16))
+       }
+ ... (233 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L529-L533` → after: `L8046-L8198`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8046) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8046-L8198)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8046-L8198) · [Before (L529-L533)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L529-L533)

```diff
-         set parent(ss) {
-           if (this._parentNode === ss) return;
-           const Cs = this._parentNode;
-           if (this._parentNode && void 0 !== this._parentNode._children && null !== this._parentNode._children) {
-             const Cs = this._parentNode._children.indexOf(this); - 1 !== Cs && this._parentNode._children.splice(Cs, 1), ss || this._nodeDataStorage._isDisposed || this._addToSceneRootNodes()
+       }
+       Hrb(bb) {
+         this._components.push(bb), this._transientComponents.push(bb);
+         const Lb = bb;
+         Lb.addFromContainer && Lb.serialize && this._serializableComponents.push(Lb)
+       }
+       _getComponent(bb) {
+         for (const Lb of this._components)
+           if (Lb.name === bb) return Lb;
+         return null
+       }
+       get uniqueId() {
+         return this._uniqueId
+       }
+       constructor(bb, Lb) {
+         this._inputManager = new cb(this), this.cameraToUseForPointers = null, this._isScene = !0, this._blockEntityCollection = !1, this.autoClear = !0, this.autoClearDepthAndStencil = !0, this._clearColor = new Wb.e(.2, .2, .3, 1), this.onClearColorChangedObservable = new Sb.c, … [truncated]
+ ... (137 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L535` → after: `L8200-L8211`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8200) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8200-L8211)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8200-L8211) · [Before (L535)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L535)

```diff
-           this._parentNode = ss, this._isDirty = !0, this._parentNode && (void 0 !== this._parentNode._children && null !== this._parentNode._children || (this._parentNode._children = new Array), this._parentNode._children.push(this), Cs || this._removeFromSceneRootNodes()), this … [truncated]
+           const Hb = Yb.hasThinInstances || "InstancedMesh" === Yb.getClassName() || "InstancedLinesMesh" === Yb.getClassName() || Qb.getCaps().instancedArrays && Yb.instances.length > 0;
+           for (let bb = 0, Lb = this._isReadyForMeshStage; bb < Lb.length; bb++) {
+             Lb[bb].action(Yb, Hb) || (Vb = !1)
+           }
+           if (!Lb) continue;
+           const Sb = Yb.material || this.defaultMaterial;
+           if (Sb)
+             if (Sb._storeEffectOnSubMeshes)
+               for (const bb of Yb.bC) {
+                 const Lb = bb.OG();
+                 Lb && Lb.hasRenderTargetTextures && null != Lb.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Lb) && (this._processedMaterials.push(Lb), this._materialsRenderTargets.concatWithNoDuplicate(Lb.getRenderTargetTextures()))
+               } else Sb.hasRenderTargetTextures && null != Sb.getRenderTargetTextures && -1 === this._processedMaterials.indexOf(Sb) && (this._processedMaterials.push(Sb), this._materialsRenderTargets.concatWithNoDuplicate(Sb.getRenderTargetTextures()))
```

#### 58. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L537-L538` → after: `L8213-L8219`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8213) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8213-L8219)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8213-L8219) · [Before (L537-L538)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L537-L538)

```diff
-         get parent() {
-           return this._parentNode
+         if (Lb) {
+           for (bb = 0; bb < this._materialsRenderTargets.length; ++bb) {
+             this._materialsRenderTargets.data[bb].isReadyForRendering() || (Vb = !1)
+           }
+           for (bb = 0; bb < this.customRenderTargets.length; ++bb) {
+             this.customRenderTargets[bb].isReadyForRendering() || (Vb = !1)
+           }
```

#### 59. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L540-L541` → after: `L8221-L8222`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8221) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8221-L8222)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8221-L8222) · [Before (L540-L541)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L540-L541)

```diff
-         get inheritVisibility() {
-           return this._nodeDataStorage._inheritVisibility
+         for (bb = 0; bb < this.geometries.length; bb++) {
+           2 === this.geometries[bb].delayLoadState && (Vb = !1)
```

#### 60. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L543-L544` → after: `L8224-L8355`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8224) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8224-L8355)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8224-L8355) · [Before (L543-L544)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L543-L544)

```diff
-         set inheritVisibility(ss) {
-           this._nodeDataStorage._inheritVisibility = ss
+         if (this.activeCameras && this.activeCameras.length > 0)
+           for (const Hb of this.activeCameras) Hb.isReady(!0) || (Vb = !1);
+         else this.activeCamera && (this.activeCamera.isReady(!0) || (Vb = !1));
+         for (const Hb of this.YC) Hb.isReady() || (Vb = !1);
+         if (this.proceduralTexturesEnabled)
+           for (const Hb of this.proceduralTextures) Hb.isReady() || (Vb = !1);
+         if (this.layers)
+           for (const Hb of this.layers) Hb.isReady() || (Vb = !1);
+         if (this.effectLayers)
+           for (const Hb of this.effectLayers) Hb.isLayerReady() || (Vb = !1);
+         for (const Hb of this._isReadyChecks) Hb.isReady() || (Vb = !1);
+         return Qb.areAllEffectsReady() || (Vb = !1), Qb.currentRenderPassId = Yb, Vb
+       }
+       resetCachedMaterial() {
+         this._cachedMaterial = null, this._cachedEffect = null, this._cachedVisibility = null
+       }
+ ... (116 more added lines; see GitHub link above)
```

#### 61. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L546-L547` → after: `L8357-L8363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8357) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8357-L8363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8357-L8363) · [Before (L546-L547)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L546-L547)

```diff
-         get isVisible() {
-           return !(this.inheritVisibility && this._parentNode && !this._parentNode.isVisible) && this._nodeDataStorage._isVisible
+       }
+       h_(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qb = this.meshes.indexOf(bb);
+         if (-1 !== Qb && (this.meshes.splice(Qb, 1), bb.parent || bb._removeFromSceneRootNodes()), this._inputManager._invalidateMesh(bb), this.onMeshRemovedObservable.notifyObservers(bb), Lb) {
+           const Lb = bb.getChildMeshes();
+           for (const bb of Lb) this.h_(bb)
```

#### 62. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L549-L550` → after: `L8365-L8377`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8365-L8377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8365-L8377) · [Before (L549-L550)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L549-L550)

```diff
-         set isVisible(ss) {
-           this._nodeDataStorage._isVisible = ss
+         return Qb
+       }
+       addTransformNode(bb) {
+         this._blockEntityCollection || bb.N_() === this && -1 !== bb._indexInSceneTransformNodesArray || (bb._indexInSceneTransformNodesArray = this.transformNodes.length, this.transformNodes.push(bb), bb.parent || bb._addToSceneRootNodes(), this.onNewTransformNodeAddedObservable … [truncated]
+       }
+       removeTransformNode(bb) {
+         const Lb = bb._indexInSceneTransformNodesArray;
+         if (-1 !== Lb) {
+           if (Lb !== this.transformNodes.length - 1) {
+             const bb = this.transformNodes[this.transformNodes.length - 1];
+             this.transformNodes[Lb] = bb, bb._indexInSceneTransformNodesArray = Lb
+           }
+           bb._indexInSceneTransformNodesArray = -1, this.transformNodes.pop(), bb.parent || bb._removeFromSceneRootNodes()
```

#### 63. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L552-L553` → after: `L8379-L8393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8379) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8379-L8393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8379-L8393) · [Before (L552-L553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L552-L553)

```diff
-         _serializeAsParent(ss) {
-           ss.parentId = this.uniqueId
+         return this.onTransformNodeRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeSkeleton(bb) {
+         const Lb = this.skeletons.indexOf(bb);
+         return -1 !== Lb && (this.skeletons.splice(Lb, 1), this.onSkeletonRemovedObservable.notifyObservers(bb), this._executeActiveContainerCleanup(this._activeSkeletons)), Lb
+       }
+       removeMorphTargetManager(bb) {
+         const Lb = this.morphTargetManagers.indexOf(bb);
+         return -1 !== Lb && this.morphTargetManagers.splice(Lb, 1), Lb
+       }
+       removeLight(bb) {
+         const Lb = this.lights.indexOf(bb);
+         if (-1 !== Lb) {
+           for (const Lb of this.meshes) Lb._removeLightSource(bb, !1);
+           this.lights.splice(Lb, 1), this.sortLightsByPriority(), bb.parent || bb._removeFromSceneRootNodes(), this.onLightRemovedObservable.notifyObservers(bb)
```

#### 64. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L555-L556` → after: `L8395-L8400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8395) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8395-L8400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8395-L8400) · [Before (L555-L556)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L555-L556)

```diff
-         _addToSceneRootNodes() {
-           -1 === this._nodeDataStorage._sceneRootNodesIndex && (this._nodeDataStorage._sceneRootNodesIndex = this._scene.rootNodes.length, this._scene.rootNodes.push(this))
+         return Lb
+       }
+       removeCamera(bb) {
+         const Lb = this.cameras.indexOf(bb);
+         if (-1 !== Lb && (this.cameras.splice(Lb, 1), bb.parent || bb._removeFromSceneRootNodes()), this.activeCameras) {
+           const Lb = this.activeCameras.indexOf(bb); - 1 !== Lb && this.activeCameras.splice(Lb, 1)
```

#### 65. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L558-L562` → after: `L8402-L8426`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8402-L8426)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8402-L8426) · [Before (L558-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L558-L562)

```diff
-         _removeFromSceneRootNodes() {
-           if (-1 !== this._nodeDataStorage._sceneRootNodesIndex) {
-             const ss = this._scene.rootNodes,
-               Cs = ss.length - 1;
-             ss[this._nodeDataStorage._sceneRootNodesIndex] = ss[Cs], ss[this._nodeDataStorage._sceneRootNodesIndex]._nodeDataStorage._sceneRootNodesIndex = this._nodeDataStorage._sceneRootNodesIndex, this._scene.rootNodes.pop(), this._nodeDataStorage._sceneRootNodesIndex = -1
+         return this.activeCamera === bb && (this.cameras.length > 0 ? this.activeCamera = this.cameras[0] : this.activeCamera = null), this.onCameraRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeParticleSystem(bb) {
+         const Lb = this.YC.indexOf(bb);
+         return -1 !== Lb && (this.YC.splice(Lb, 1), this._executeActiveContainerCleanup(this._activeParticleSystems)), this.onParticleSystemRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeAnimation(bb) {
+         const Lb = this.animations.indexOf(bb);
+         return -1 !== Lb && this.animations.splice(Lb, 1), Lb
+       }
+       stopAnimation(bb, Lb, Qb) {}
+       removeAnimationGroup(bb) {
+         const Lb = this.animationGroups.indexOf(bb);
+         return -1 !== Lb && this.animationGroups.splice(Lb, 1), this.onAnimationGroupRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeMultiMaterial(bb) {
+ ... (9 more added lines; see GitHub link above)
```

#### 66. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L565-L566` → after: `L8430-L8462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8430) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8430-L8462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8430-L8462) · [Before (L565-L566)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L565-L566)

```diff
-         get animationPropertiesOverride() {
-           return this._animationPropertiesOverride ? this._animationPropertiesOverride : this._scene.animationPropertiesOverride
+         return this.onMaterialRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeActionManager(bb) {
+         const Lb = this.actionManagers.indexOf(bb);
+         return -1 !== Lb && this.actionManagers.splice(Lb, 1), Lb
+       }
+       removeTexture(bb) {
+         const Lb = this.textures.indexOf(bb);
+         return -1 !== Lb && this.textures.splice(Lb, 1), this.onTextureRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeFrameGraph(bb) {
+         const Lb = this.frameGraphs.indexOf(bb);
+         return -1 !== Lb && this.frameGraphs.splice(Lb, 1), this.onFrameGraphRemovedObservable.notifyObservers(bb), Lb
+       }
+       removeObjectRenderer(bb) {
+         const Lb = this.objectRenderers.indexOf(bb);
+ ... (17 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L568-L569` → after: `L8464-L8553`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8464-L8553)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8464-L8553) · [Before (L568-L569)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L568-L569)

```diff
-         set animationPropertiesOverride(ss) {
-           this._animationPropertiesOverride = ss
+       }
+       sortLightsByPriority() {
+         this.requireLightSorting && this.lights.sort(nb.c.CompareLightsPriority)
+       }
+       addCamera(bb) {
+         this._blockEntityCollection || (this.cameras.push(bb), Vb.d.SetImmediate((() => {
+           this.onNewCameraAddedObservable.notifyObservers(bb)
+         })), bb.parent || bb._addToSceneRootNodes())
+       }
+       addSkeleton(bb) {
+         this._blockEntityCollection || (this.skeletons.push(bb), Vb.d.SetImmediate((() => {
+           this.onNewSkeletonAddedObservable.notifyObservers(bb)
+         })))
+       }
+       addParticleSystem(bb) {
+         this._blockEntityCollection || (this.YC.push(bb), Vb.d.SetImmediate((() => {
+ ... (74 more added lines; see GitHub link above)
```

#### 68. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L571-L572` → after: `L8555-L8616`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8555) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8555-L8616)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8555-L8616) · [Before (L571-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L571-L572)

```diff
-         getClassName() {
-           return "Node"
+         if (bb)
+           for (let Qb = 0; Qb < this.multiMaterials.length; Qb++) {
+             const bb = this.multiMaterials[Qb];
+             if (Lb(bb)) return bb
+           }
+         return null
+       }
+       getMaterialByUniqueID(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this.getMaterialByUniqueId(bb, Lb)
+       }
+       getMaterialByUniqueId(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         return this._getMaterial(Lb, (Lb => Lb.uniqueId === bb))
+       }
+       getMaterialById(bb) {
+ ... (46 more added lines; see GitHub link above)
```

#### 69. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L574-L575` → after: `L8618-L8624`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8618) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8618-L8624)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8618-L8624) · [Before (L574-L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L574-L575)

```diff
-         set onDispose(ss) {
-           this._onDisposeObserver && this.mY.remove(this._onDisposeObserver), this._onDisposeObserver = this.mY.add(ss)
+         return null
+       }
+       getBoneByName(bb) {
+         for (let Lb = 0; Lb < this.skeletons.length; Lb++) {
+           const Qb = this.skeletons[Lb];
+           for (let Lb = 0; Lb < Qb.bones.length; Lb++)
+             if (Qb.bones[Lb].name === bb) return Qb.bones[Lb]
```

#### 70. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L577-L578` → after: `L8626-L8679`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8626) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8626-L8679)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8626-L8679) · [Before (L577-L578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L577-L578)

```diff
-         get onEnabledStateChangedObservable() {
-           return this._nodeDataStorage._onEnabledStateChangedObservable
+         return null
+       }
+       getLightByName(bb) {
+         for (let Lb = 0; Lb < this.lights.length; Lb++)
+           if (this.lights[Lb].name === bb) return this.lights[Lb];
+         return null
+       }
+       getLightById(bb) {
+         for (let Lb = 0; Lb < this.lights.length; Lb++)
+           if (this.lights[Lb].id === bb) return this.lights[Lb];
+         return null
+       }
+       getLightByUniqueId(bb) {
+         for (let Lb = 0; Lb < this.lights.length; Lb++)
+           if (this.lights[Lb].uniqueId === bb) return this.lights[Lb];
+         return null
+ ... (38 more added lines; see GitHub link above)
```

#### 71. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L580-L582` → after: `L8681-L8739`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8681) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8681-L8739)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8681-L8739) · [Before (L580-L582)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L580-L582)

```diff
-         get onEffectiveEnabledStateChangedObservable() {
-           var ss;
-           return (ss = this._nodeDataStorage)._onEffectiveEnabledStateChangedObservable ?? (ss._onEffectiveEnabledStateChangedObservable = new Ps.e)
+         return this._geometriesByUniqueId && (this._geometriesByUniqueId[bb.uniqueId] = void 0), this.geometries.pop(), this.onGeometryRemovedObservable.notifyObservers(bb), !0
+       }
+       getGeometries() {
+         return this.geometries
+       }
+       getMeshById(bb) {
+         for (let Lb = 0; Lb < this.meshes.length; Lb++)
+           if (this.meshes[Lb].id === bb) return this.meshes[Lb];
+         return null
+       }
+       getMeshesById(bb) {
+         return this.meshes.filter((function(Lb) {
+           return Lb.id === bb
+         }))
+       }
+       getTransformNodeById(bb) {
+ ... (43 more added lines; see GitHub link above)
```

#### 72. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L584-L585` → after: `L8741-L8808`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8741) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8741-L8808)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8741-L8808) · [Before (L584-L585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L584-L585)

```diff
-         get onClonedObservable() {
-           return this._nodeDataStorage._onClonedObservable
+         return null
+       }
+       getNodeById(bb) {
+         const Lb = this.getMeshById(bb);
+         if (Lb) return Lb;
+         const Qb = this.getTransformNodeById(bb);
+         if (Qb) return Qb;
+         const Yb = this.getLightById(bb);
+         if (Yb) return Yb;
+         const Vb = this.getCameraById(bb);
+         if (Vb) return Vb;
+         const Hb = this.getBoneById(bb);
+         return Hb || null
+       }
+       getNodeByName(bb) {
+         const Lb = this.getMeshByName(bb);
+ ... (52 more added lines; see GitHub link above)
```

#### 73. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L587-L590` → after: `L8810-L8818`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8810) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8810-L8818)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8810-L8818) · [Before (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L587-L590)

```diff
-         constructor(ss) {
-           let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-             ts = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
-           this._isDirty = !1, this._nodeDataStorage = new ps, this.name = (0, ks.k)(this, fs, void 0), this.id = ((0, ks.k)(this, Hs), (0, ks.k)(this, Ts, void 0)), this.uniqueId = ((0, ks.k)(this, Ms), (0, ks.k)(this, ws, void 0)), this.state = ((0, ks.k)(this, Xs), (0, ks.k)(th … [truncated]
+         return null
+       }
+       getMorphTargetByName(bb) {
+         for (let Lb = 0; Lb < this.morphTargetManagers.length; ++Lb) {
+           const Qb = this.morphTargetManagers[Lb];
+           for (let Lb = 0; Lb < Qb.numTargets; ++Lb) {
+             const Yb = Qb.getTarget(Lb);
+             if (Yb.name === bb) return Yb
+           }
```

#### 74. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L592-L593` → after: `L8820-L8825`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8820) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8820-L8825)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8820-L8825) · [Before (L592-L593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L592-L593)

```diff
-         JY() {
-           return this._scene
+         return null
+       }
+       getPostProcessByName(bb) {
+         for (let Lb = 0; Lb < this.postProcesses.length; ++Lb) {
+           const Qb = this.postProcesses[Lb];
+           if (Qb.name === bb) return Qb
```

#### 75. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L595-L596` → after: `L8827-L8853`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8827) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8827-L8853)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8827-L8853) · [Before (L595-L596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L595-L596)

```diff
-         zH() {
-           return this._scene.zH()
+         return null
+       }
+       isActiveMesh(bb) {
+         return -1 !== this._activeMeshes.indexOf(bb)
+       }
+       get uid() {
+         return this._uid || (this._uid = Yb.g.RandomId()), this._uid
+       }
+       addExternalData(bb, Lb) {
+         return this._externalData || (this._externalData = new fb), this._externalData.add(bb, Lb)
+       }
+       getExternalData(bb) {
+         return this._externalData ? this._externalData.get(bb) : null
+       }
+       getOrAddExternalDataWithFactory(bb, Lb) {
+         return this._externalData || (this._externalData = new fb), this._externalData.getOrAddWithFactory(bb, Lb)
+ ... (11 more added lines; see GitHub link above)
```

#### 76. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L598-L602` → after: `L8855-L8912`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8855) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8855-L8912)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8855-L8912) · [Before (L598-L602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L598-L602)

```diff
-         addBehavior(ss) {
-           let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           return -1 !== this._behaviors.indexOf(ss) || (ss.init(), this._scene.isLoading && !Cs ? this._scene.onDataLoadedObservable.addOnce((() => {
-             this._behaviors.includes(ss) && ss.attach(this)
-           })) : ss.attach(this), this._behaviors.push(ss)), this
+       }
+       freeProcessedMaterials() {
+         this._processedMaterials.dispose()
+       }
+       get blockfreeActiveMeshesAndRenderingGroups() {
+         return this._preventFreeActiveMeshesAndRenderingGroups
+       }
+       set blockfreeActiveMeshesAndRenderingGroups(bb) {
+         this._preventFreeActiveMeshesAndRenderingGroups !== bb && (bb && (this.freeActiveMeshes(), this.freeRenderingGroups()), this._preventFreeActiveMeshesAndRenderingGroups = bb)
+       }
+       freeActiveMeshes() {
+         if (!this.blockfreeActiveMeshesAndRenderingGroups && (this._activeMeshes.dispose(), this.activeCamera && this.activeCamera._activeMeshes && this.activeCamera._activeMeshes.dispose(), this.activeCameras))
+           for (let bb = 0; bb < this.activeCameras.length; bb++) {
+             const Lb = this.activeCameras[bb];
+             Lb && Lb._activeMeshes && Lb._activeMeshes.dispose()
+           }
+ ... (42 more added lines; see GitHub link above)
```

#### 77. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L604-L606` → after: `L8914-L8925`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8914) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8914-L8925)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8914-L8925) · [Before (L604-L606)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L604-L606)

```diff
-         removeBehavior(ss) {
-           const Cs = this._behaviors.indexOf(ss);
-           return -1 === Cs || (this._behaviors.splice(Cs, 1), ss.detach()), this
+         return this.executeWhenReady((() => {
+           if (this.activeCamera) {
+             if (this._frustumPlanes || this.updateTransformMatrix(), this._evaluateActiveMeshes(), this._activeMeshesFrozen = !0, this._activeMeshesFrozenButKeepClipping = Hb, this._skipEvaluateActiveMeshesCompletely = bb, Yb)
+               for (let bb = 0; bb < this._activeMeshes.length; bb++) this._activeMeshes.data[bb]._freeze();
+             Lb && Lb()
+           } else Qb && Qb("No active camera found")
+         })), this
+       }
+       unfreezeActiveMeshes() {
+         for (let bb = 0; bb < this.meshes.length; bb++) {
+           const Lb = this.meshes[bb];
+           Lb._internalAbstractMeshDataInfo && (Lb._internalAbstractMeshDataInfo._isActive = !1)
```

#### 78. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L608-L609` → after: `L8927-L8950`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8927) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8927-L8950)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8927-L8950) · [Before (L608-L609)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L608-L609)

```diff
-         get behaviors() {
-           return this._behaviors
+         if (this._freezeActiveMeshesCancel?.(), this._freezeActiveMeshesCancel = null, this.frameGraph) {
+           const bb = this.frameGraph.getTasksByClassName(["FrameGraphObjectRendererTask", "FrameGraphGeometryRendererTask"]);
+           for (const Lb of bb) Lb.objectRenderer._unfreezeActiveMeshes()
+         } else
+           for (let bb = 0; bb < this._activeMeshes.length; bb++) this._activeMeshes.data[bb]._unFreeze();
+         return this._activeMeshesFrozen = !1, this
+       }
+       _executeActiveContainerCleanup(bb) {
+         (!this._engine.snapshotRendering || 1 !== this._engine.snapshotRenderingMode) && this._activeMeshesFrozen && this._activeMeshes.length || this.onBeforeRenderObservable.addOnce((() => bb.dispose()))
+       }
+       _evaluateActiveMeshes() {
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) return void(this._activeMeshes.length > 0 && (this.activeCamera?._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._acti … [truncated]
+         if (this._activeMeshesFrozen && this._activeMeshes.length) {
+           if (!this._skipEvaluateActiveMeshesCompletely) {
+             const bb = this._activeMeshes.length;
+             for (let Lb = 0; Lb < bb; Lb++) {
+ ... (8 more added lines; see GitHub link above)
```

#### 79. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L611-L614` → after: `L8952-L8955`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8952) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8952-L8955)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8952-L8955) · [Before (L611-L614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L611-L614)

```diff
-         getBehaviorByName(ss) {
-           for (const Cs of this._behaviors)
-             if (Cs.name === ss) return Cs;
-           return null
+         if (!this.activeCamera) return;
+         this.onBeforeActiveMeshesEvaluationObservable.notifyObservers(this), this.activeCamera._activeMeshes.reset(), this._activeMeshes.reset(), this._renderingManager.reset(), this._processedMaterials.reset(), this._activeParticleSystems.reset(), this._activeSkeletons.reset(),  … [truncated]
+         for (let Vb = 0, Hb = this._beforeEvaluateActiveMeshStage; Vb < Hb.length; Vb++) {
+           Hb[Vb].action()
```

#### 80. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L616-L617` → after: `L8957-L8975`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8957) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8957-L8975)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8957-L8975) · [Before (L616-L617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L616-L617)

```diff
-         getWorldMatrix() {
-           return this._currentRenderId !== this._scene.getRenderId() && this.computeWorldMatrix(), this._worldMatrix
+         const bb = this.getActiveMeshCandidates(),
+           Lb = bb.length,
+           Qb = yb.e.Enabled,
+           Yb = this.customLODSelector;
+         for (let Vb = 0; Vb < Lb; Vb++) {
+           const Lb = bb.data[Vb],
+             Hb = !Yb && !Lb.P_ && !Lb._internalMeshDataInfo?._LODLevels.length;
+           let Sb, rb;
+           if ((Hb || (Sb = Lb._internalAbstractMeshDataInfo._currentLOD.get(this.activeCamera), Sb ? Sb[1] = -1 : (Sb = [Lb, -1], Lb._internalAbstractMeshDataInfo._currentLOD.set(this.activeCamera, Sb))), !Lb.isBlocked) && (Qb && this._totalVertices.addCount(Lb.getTotalVertices() … [truncated]
+             if (Lb.computeWorldMatrix(), Lb.actionManager && Lb.actionManager.hasSpecificTriggers2(12, 13) && this._meshesForIntersections.pushNoDuplicate(Lb), Hb) rb = Lb;
+             else if (rb = Yb ? Yb(Lb, this.activeCamera) : Lb.getLOD(this.activeCamera), Sb[0] = rb, Sb[1] = this._frameId, void 0 === rb || null === rb) continue;
+             if (rb !== Lb && 0 !== rb.billboardMode && rb.computeWorldMatrix(), Lb._preActivate(), Lb.isVisible && Lb.visibility > 0 && 0 !== (Lb.layerMask & this.activeCamera.layerMask) && (this._skipFrustumClipping || Lb.oG || Lb.isInFrustum(this._frustumPlanes))) {
+               this._activeMeshes.push(Lb), this.activeCamera._activeMeshes.push(Lb), rb !== Lb && rb._activate(this._renderId, !1);
+               for (let bb = 0, Qb = this._preActiveMeshStage; bb < Qb.length; bb++) {
+                 Qb[bb].action(Lb)
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 81. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L619-L620` → after: `L8977-L8985`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8977) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8977-L8985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8977-L8985) · [Before (L619-L620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L619-L620)

```diff
-         _getWorldMatrixDeterminant() {
-           return this._worldMatrixDeterminantIsDirty && (this._worldMatrixDeterminantIsDirty = !1, this._worldMatrixDeterminant = this._worldMatrix.determinant()), this._worldMatrixDeterminant
+         if (this.onAfterActiveMeshesEvaluationObservable.notifyObservers(this), this.particlesEnabled) {
+           this.onBeforeParticlesRenderingObservable.notifyObservers(this);
+           for (let bb = 0; bb < this.YC.length; bb++) {
+             const Lb = this.YC[bb];
+             if (!Lb.isStarted() || !Lb.emitter) continue;
+             const Qb = Lb.emitter;
+             Qb.position && !Qb.isEnabled() || (this._activeParticleSystems.push(Lb), Lb.animate(), this._renderingManager.dispatchParticles(Lb))
+           }
+           this.onAfterParticlesRenderingObservable.notifyObservers(this)
```

#### 82. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L622-L623` → after: `L8987-L9001`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR8987) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L8987-L9001)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L8987-L9001) · [Before (L622-L623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L622-L623)

```diff
-         get worldMatrixFromCache() {
-           return this._worldMatrix
+       }
+       _prepareSkeleton(bb) {
+         this._skeletonsEnabled && bb.skeleton && (this._activeSkeletons.pushNoDuplicate(bb.skeleton) && (bb.skeleton.prepare(), this._activeBones.addCount(bb.skeleton.bones.length, !1)), bb.computeBonesUsingShaders || this._softwareSkinnedMeshes.pushNoDuplicate(bb) && this.frameG … [truncated]
+       }
+       _activeMesh(bb, Lb) {
+         this._prepareSkeleton(Lb);
+         let Qb = bb.SFb || bb.P_ || this.dispatchAllSubMeshesOfActiveMeshes || this._skipFrustumClipping || Lb.oG;
+         if (Lb && Lb.bC && Lb.bC.length > 0) {
+           const Yb = this.getActiveSubMeshCandidates(Lb),
+             Vb = Yb.length;
+           Qb = Qb || 1 === Vb;
+           for (let Hb = 0; Hb < Vb; Hb++) {
+             const Vb = Yb.data[Hb];
+             this._evaluateSubMesh(Vb, Lb, bb, Qb)
+           }
```

#### 83. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L625-L626` → after: `L9003-L9031`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9003) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9003-L9031)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9003-L9031) · [Before (L625-L626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L625-L626)

```diff
-         _initCache() {
-           this._cache = {}
+       }
+       updateTransformMatrix(bb) {
+         const Lb = this.activeCamera;
+         if (Lb)
+           if (Lb._renderingMultiview) {
+             const Qb = Lb._rigCameras[0],
+               Yb = Lb._rigCameras[1];
+             this.setTransformMatrix(Qb.getViewMatrix(), Qb.getProjectionMatrix(bb), Yb.getViewMatrix(), Yb.getProjectionMatrix(bb))
+           } else this.setTransformMatrix(Lb.getViewMatrix(), Lb.getProjectionMatrix(bb))
+       }
+       _bindFrameBuffer(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         this._useCurrentFrameBuffer || (bb && bb._multiviewTexture ? bb._multiviewTexture._bindFrameBuffer() : bb && bb.outputRenderTarget ? bb.outputRenderTarget._bindFrameBuffer() : this._engine._currentFrameBufferIsDefaultFrameBuffer() || this._engine.restoreDefaultFramebuffer … [truncated]
+       }
+       _clearFrameBuffer(bb) {
+         if (bb && bb._multiviewTexture);
+ ... (13 more added lines; see GitHub link above)
```

#### 84. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L628-L629` → after: `L9033-L9036`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9033) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9033-L9036)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9033-L9036) · [Before (L628-L629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L628-L629)

```diff
-         updateCache(ss) {
-           !ss && this.isSynchronized() || this._updateCache()
+         this.updateTransformMatrix(), this.onBeforeCameraRenderObservable.notifyObservers(this.activeCamera), this._engine.currentRenderPassId = bb.outputRenderTarget?.renderPassId ?? bb.renderPassId ?? 0, this._evaluateActiveMeshes();
+         for (let Yb = 0; Yb < this._softwareSkinnedMeshes.length; Yb++) {
+           const bb = this._softwareSkinnedMeshes.data[Yb];
+           bb.applySkeleton(bb.skeleton)
```

#### 85. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L631-L632` → after: `L9038-L9040`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9038) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9038-L9040)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9038-L9040) · [Before (L631-L632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L631-L632)

```diff
-         _getActionManagerForTrigger(ss) {
-           return this.parent ? this.parent._getActionManagerForTrigger(ss, !1) : null
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.concatWithNoDuplicate(this._materialsRenderTargets), bb.customRenderTargets && bb.customRenderTargets.length > 0 && this._renderTargets.concatWithNoDuplicate(bb.customRenderTargets), Lb  … [truncated]
+         for (let Yb = 0, rb = this._gatherActiveCameraRenderTargetsStage; Yb < rb.length; Yb++) {
+           rb[Yb].action(this._renderTargets)
```

#### 86. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L634-L636` → after: `L9042-L9066`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9042) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9042-L9066)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9042-L9066) · [Before (L634-L636)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L634-L636)

```diff
-         _updateCache(ss) {}
-         _isSynchronized() {
-           return !0
+         let Hb = !1;
+         if (this.renderTargetsEnabled) {
+           let bb;
+           if (this._intermediateRendering = !0, this._renderTargets.length > 0) {
+             Yb.g.StartPerformanceCounter("Render targets", this._renderTargets.length > 0);
+             const Lb = this.getBoundingBoxRenderer?.();
+             for (let Qb = 0; Qb < this._renderTargets.length; Qb++) {
+               const Yb = this._renderTargets.data[Qb];
+               if (Yb._shouldRender()) {
+                 this._renderId++;
+                 const Qb = Yb.activeCamera && Yb.activeCamera !== this.activeCamera;
+                 Lb && !bb && (bb = Lb.renderList.length > 0 ? Lb.renderList.data.slice() : [], bb.length = Lb.renderList.length), Yb.render(Qb, this.dumpNextRenderTargets), Hb = !0
+               }
+             }
+             Lb && bb && (Lb.renderList.data = bb, Lb.renderList.length = bb.length), Yb.g.EndPerformanceCounter("Render targets", this._renderTargets.length > 0), this._renderId++
+           }
+ ... (9 more added lines; see GitHub link above)
```

#### 87. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L638-L639` → after: `L9068-L9070`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9068) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9068-L9070)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9068-L9070) · [Before (L638-L639)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L638-L639)

```diff
-         _markSyncedWithParent() {
-           this._parentNode && (this._parentUpdateId = this._parentNode._childUpdateId)
+         Hb && !this.prePass && (this._bindFrameBuffer(this._activeCamera, !1), this.updateTransformMatrix()), this.onAfterRenderTargetsRenderObservable.notifyObservers(this), !this.postProcessManager || bb._multiviewTexture || this.prePass || this.postProcessManager._prepareFrame … [truncated]
+         for (let Yb = 0, rb = this._beforeCameraDrawStage; Yb < rb.length; Yb++) {
+           rb[Yb].action(this.activeCamera)
```

#### 88. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L641-L642` → after: `L9072-L9076`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9072) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9072-L9076)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9072-L9076) · [Before (L641-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L641-L642)

```diff
-         isSynchronizedWithParent() {
-           return !this._parentNode || !this._parentNode._isDirty && this._parentUpdateId === this._parentNode._childUpdateId && this._parentNode.isSynchronized()
+         this.onBeforeDrawPhaseObservable.notifyObservers(this);
+         const Sb = Vb.snapshotRendering && 1 === Vb.snapshotRenderingMode;
+         Sb && this.finalizeSceneUbo(), this._renderingManager.render(null, null, !0, !Sb), this.onAfterDrawPhaseObservable.notifyObservers(this);
+         for (let Yb = 0, rb = this._afterCameraDrawStage; Yb < rb.length; Yb++) {
+           rb[Yb].action(this.activeCamera)
```

#### 89. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L644-L645` → after: `L9078-L9080`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9078) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9078-L9080)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9078-L9080) · [Before (L644-L645)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L644-L645)

```diff
-         isSynchronized() {
-           return !(this._parentNode && !this.isSynchronizedWithParent()) && this._isSynchronized()
+         if (this.postProcessManager && !bb._multiviewTexture) {
+           const Lb = bb.outputRenderTarget ? bb.outputRenderTarget.renderTarget : void 0;
+           this.postProcessManager._finalizeFrame(bb.isIntermediate, Lb)
```

#### 90. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L647-L648` → after: `L9082-L9083`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9082) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9082-L9083)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9082-L9083) · [Before (L647-L648)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L647-L648)

```diff
-         isReady() {
-           return this._nodeDataStorage._isReady
+         for (let Yb = 0, rb = this._afterCameraPostProcessStage; Yb < rb.length; Yb++) {
+           rb[Yb].action(this.activeCamera)
```

#### 91. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L650-L651` → after: `L9085-L9093`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9085) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9085-L9093)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9085-L9093) · [Before (L650-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L650-L651)

```diff
-         FEs(ss) {
-           return this._currentRenderId = Number.MAX_VALUE, this._isDirty = !0, this
+         this._renderTargets.reset(), this.onAfterCameraRenderObservable.notifyObservers(this.activeCamera)
+       }
+       _processSubCameras(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (0 === bb.cameraRigMode || bb._renderingMultiview) return bb._renderingMultiview && !this._multiviewSceneUbo && this._createMultiviewUbo(), this._renderForCamera(bb, void 0, Lb), void this.onAfterRenderCameraObservable.notifyObservers(bb);
+         if (bb._useMultiviewToSingleView) this._renderMultiviewToSingleView(bb);
+         else {
+           this.onBeforeCameraRenderObservable.notifyObservers(bb);
+           for (let Lb = 0; Lb < bb._rigCameras.length; Lb++) this._renderForCamera(bb._rigCameras[Lb], bb)
```

#### 92. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L653-L654` → after: `L9095-L9113`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9095) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9095-L9113)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9095-L9113) · [Before (L653-L654)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L653-L654)

```diff
-         isEnabled() {
-           return !1 === (!(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0]) ? this._nodeDataStorage._isEnabled : !!this._nodeDataStorage._isEnabled && this._nodeDataStorage._isParentEnabled
+         this._activeCamera = bb, this.updateTransformMatrix(), this.onAfterRenderCameraObservable.notifyObservers(bb)
+       }
+       _checkIntersections() {
+         for (let bb = 0; bb < this._meshesForIntersections.length; bb++) {
+           const Lb = this._meshesForIntersections.data[bb];
+           if (Lb.actionManager)
+             for (let bb = 0; Lb.actionManager && bb < Lb.actionManager.actions.length; bb++) {
+               const Qb = Lb.actionManager.actions[bb];
+               if (12 === Qb.trigger || 13 === Qb.trigger) {
+                 const bb = Qb.getTriggerParameter(),
+                   Yb = bb.mesh ? bb.mesh : bb,
+                   Vb = Yb.QFb(Lb, bb.usePreciseIntersection),
+                   Hb = Lb._intersectionsInProgress.indexOf(Yb);
+                 Vb && -1 === Hb ? 12 === Qb.trigger ? (Qb._executeCurrent(Gb.CreateNew(Lb, void 0, Yb)), Lb._intersectionsInProgress.push(Yb)) : 13 === Qb.trigger && Lb._intersectionsInProgress.push(Yb) : !Vb && Hb > -1 && (13 === Qb.trigger && Qb._executeCurrent(Gb.CreateNew(Lb, … [truncated]
+                   const Lb = bb.mesh ? bb.mesh : bb;
+                   return Yb === Lb
+ ... (3 more added lines; see GitHub link above)
```

#### 93. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L656-L658` → after: `L9115-L9130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9115) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9115-L9130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9115-L9130) · [Before (L656-L658)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L656-L658)

```diff
-         _hasEffectiveEnabledStateObservers() {
-           const ss = this._nodeDataStorage._onEffectiveEnabledStateChangedObservable;
-           return !!ss && ss.hasObservers()
+       }
+       _advancePhysicsEngineStep(bb) {}
+       _animate(bb) {}
+       animate() {
+         if (this._engine.isDeterministicLockStep()) {
+           let bb = Math.max(HQ.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HQ.MaxDeltaTime)) + this._timeAccumulator;
+           const Lb = this._engine.getTimeStep(),
+             Qb = 1e3 / Lb / 1e3;
+           let Yb = 0;
+           const Vb = this._engine.getLockstepMaxSteps();
+           let Hb = Math.floor(bb / Lb);
+           for (Hb = Math.min(Hb, Vb); bb > 0 && Yb < Hb;) this.onBeforeStepObservable.notifyObservers(this), this._animationRatio = Lb * Qb, this._animate(Lb), this.onAfterAnimationsObservable.notifyObservers(this), this.Pbb && this._advancePhysicsEngineStep(Lb), this.onAfterStep … [truncated]
+           this._timeAccumulator = bb < 0 ? 0 : bb
+         } else {
+           const bb = this.useConstantAnimationDeltaTime ? 16 : Math.max(HQ.MinDeltaTime, Math.min(this._engine.getDeltaTime(), HQ.MaxDeltaTime));
+           this._animationRatio = .06 * bb, this._animate(), this.onAfterAnimationsObservable.notifyObservers(this), this.Pbb && this._advancePhysicsEngineStep(bb)
```

#### 94. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L660-L667` → after: `L9132-L9140`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9132-L9140)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9132-L9140) · [Before (L660-L667)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L660-L667)

```diff
-         _syncParentEnabledState() {
-           const ss = this._hasEffectiveEnabledStateObservers(),
-             Cs = ss ? this.isEnabled() : null;
-           if (this._nodeDataStorage._isParentEnabled = !this._parentNode || this._parentNode.isEnabled(), this._children)
-             for (const ts of this._children) ts._syncParentEnabledState();
-           if (ss) {
-             const ss = this.isEnabled();
-             ss !== Cs && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
+       }
+       _clear() {
+         (this.autoClearDepthAndStencil || this.autoClear) && this._engine.clear(this._clearColor, this.autoClear || this.forceWireframe || this.forcePointsCloud, this.autoClearDepthAndStencil, this.autoClearDepthAndStencil)
+       }
+       _checkCameraRenderTarget(bb) {
+         if (bb?.outputRenderTarget && !bb?.isRigCamera && (bb.outputRenderTarget._cleared = !1), bb?.rigCameras?.length)
+           for (let Lb = 0; Lb < bb.rigCameras.length; ++Lb) {
+             const Qb = bb.rigCameras[Lb].outputRenderTarget;
+             Qb && (Qb._cleared = !1)
```

#### 95. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L670-L676` → after: `L9160-L9169`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9160) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9160-L9169)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9160-L9169) · [Before (L670-L676)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L670-L676)

```diff
-         wG(ss) {
-           if (this._nodeDataStorage._isEnabled === ss) return;
-           const Cs = this._hasEffectiveEnabledStateObservers(),
-             ts = Cs ? this.isEnabled() : null;
-           if (this._nodeDataStorage._isEnabled = ss, this._syncParentEnabledState(), this._nodeDataStorage._onEnabledStateChangedObservable.notifyObservers(ss), Cs) {
-             const ss = this.isEnabled();
-             ss !== ts && this._nodeDataStorage._onEffectiveEnabledStateChangedObservable.notifyObservers(ss)
+       }
+       _renderWithFrameGraphAfterBeforeRender(bb) {
+         this.onBeforeRenderTargetsRenderObservable.notifyObservers(this), this._renderTargets.reset();
+         const Lb = this._frameGraph?.findMainCamera() ?? null;
+         if (this.renderTargetsEnabled) {
+           this.environmentTexture && this.environmentTexture.isRenderTarget && this._renderTargets.pushNoDuplicate(this.environmentTexture), this._renderTargets.concatWithNoDuplicate(this.customRenderTargets), Yb.g.StartPerformanceCounter("Custom render targets", this._renderTarg … [truncated]
+           for (let bb = 0; bb < this._renderTargets.length; bb++) {
+             const Qb = this._renderTargets.data[bb],
+               Yb = Qb.activeCamera || Lb;
+             this._renderRenderTarget(Qb, Yb, !0, this.dumpNextRenderTargets)
```

#### 96. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L679-L680` → after: `L9173-L9175`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9173) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9173-L9175)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9173-L9175) · [Before (L679-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L679-L680)

```diff
-         isDescendantOf(ss) {
-           return !!this.parent && (this.parent === ss || this.parent.isDescendantOf(ss))
+         this.onAfterRenderTargetsRenderObservable.notifyObservers(this);
+         for (let Qb = 0, Yb = this._beforeClearStage; Qb < Yb.length; Qb++) {
+           Yb[Qb].action()
```

#### 97. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L682-L688` → after: `L9177-L9189`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9177) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9177-L9189)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9177-L9189) · [Before (L682-L688)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L682-L688)

```diff
-         _getDescendants(ss) {
-           let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
-             ts = arguments.length > 2 ? arguments[2] : void 0;
-           if (this._children)
-             for (let ks = 0; ks < this._children.length; ks++) {
-               const os = this._children[ks];
-               ts && !ts(os) || ss.push(os), Cs || os._getDescendants(ss, !1, ts)
+         if (this._engine.snapshotRendering && 1 === this._engine.snapshotRenderingMode) this._activeParticleSystems.reset(), this._activeSkeletons.reset(), this._softwareSkinnedMeshes.reset();
+         else {
+           const Lb = this.getActiveMeshCandidates(),
+             Qb = Lb.length;
+           if (this._activeMeshesFrozen) {
+             if (!this._skipEvaluateActiveMeshesCompletely)
+               for (let bb = 0; bb < Qb; bb++) {
+                 const Qb = Lb.data[bb];
+                 Qb._internalAbstractMeshDataInfo._wasActiveLastFrame && Qb.computeWorldMatrix()
+               }
+             if (this.particlesEnabled) {
+               const bb = this._activeParticleSystems.length;
+               for (let Lb = 0; Lb < bb; Lb++) this._activeParticleSystems.data[Lb].animate()
```

#### 98. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L691-L697` → after: `L9206-L9213`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9206) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9206-L9213)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9206-L9213) · [Before (L691-L697)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L691-L697)

```diff
-         getDescendants(ss, Cs) {
-           const ts = [];
-           return this._getDescendants(ts, ss, Cs), ts
-         }
-         getChildMeshes(ss, Cs) {
-           const ts = [];
-           return this._getDescendants(ts, ss, (ss => (!Cs || Cs(ss)) && void 0 !== ss.cullingStrategy)), ts
+         this.frameGraph?.execute()
+       }
+       _renderRenderTarget(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+           Yb = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
+         if (this._intermediateRendering = !0, bb._shouldRender()) {
+           if (this._renderId++, this.activeCamera = Lb, !this.activeCamera) throw new Error("Active camera not set");
+           this._engine.setViewport(this.activeCamera.viewport), this.updateTransformMatrix(), bb.render(Qb, Yb)
```

#### 99. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L699-L701` → after: `L9215-L9225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9215) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9215-L9225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9215-L9225) · [Before (L699-L701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L699-L701)

```diff
-         getChildren(ss) {
-           let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           return this.getDescendants(Cs, ss)
+         this._intermediateRendering = !1
+       }
+       render() {
+         let bb = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0],
+           Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         if (this.nC) return;
+         const Qb = this._renderingMeshEvaluationDepth;
+         try {
+           this._renderFrame(bb, Lb)
+         } finally {
+           this._renderingMeshEvaluationDepth = Qb
```

#### 100. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L703-L704` → after: `L9227-L9233`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9227) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9227-L9233)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9227-L9233) · [Before (L703-L704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L703-L704)

```diff
-         _setReady(ss) {
-           ss !== this._nodeDataStorage._isReady && (ss ? (this.onReady && this.onReady(this), this._nodeDataStorage._isReady = !0) : this._nodeDataStorage._isReady = !1)
+       }
+       _renderFrame(bb, Lb) {
+         if (this.onReadyObservable.hasObservers() && null === this._executeWhenReadyTimeoutId && this._checkIsReady(), kb.b.N_ = this._getFloatingOriginScene, this._frameId++, this._defaultFrameBufferCleared = !1, this._checkCameraRenderTarget(this.activeCamera), this.activeCamer … [truncated]
+           for (const Qb of this.activeCameras) this._checkCameraRenderTarget(Qb);
+         this._registerTransientComponents(), this._activeParticles.fetchNewFrame(), this._totalVertices.fetchNewFrame(), this._activeIndices.fetchNewFrame(), this._activeBones.fetchNewFrame(), this._meshesForIntersections.reset(), this.resetCachedMaterial(), this.onBeforeAnimatio … [truncated]
+         for (let Qb = 0, Yb = this._beforeCameraUpdateStage; Qb < Yb.length; Qb++) {
+           Yb[Qb].action()
```

#### 101. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L706-L709` → after: `L9235-L9262`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9235) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9235-L9262)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9235-L9262) · [Before (L706-L709)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L706-L709)

```diff
-         getAnimationByName(ss) {
-           for (let Cs = 0; Cs < this.animations.length; Cs++) {
-             const ts = this.animations[Cs];
-             if (ts.name === ss) return ts
+         if (bb)
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let Qb = 0; Qb < this.activeCameras.length; Qb++) {
+               const bb = this.activeCameras[Qb];
+               if (bb.update(), 0 !== bb.cameraRigMode)
+                 for (let Lb = 0; Lb < bb._rigCameras.length; Lb++) bb._rigCameras[Lb].update()
+             } else if (this.activeCamera && (this.activeCamera.update(), 0 !== this.activeCamera.cameraRigMode))
+               for (let Qb = 0; Qb < this.activeCamera._rigCameras.length; Qb++) this.activeCamera._rigCameras[Qb].update();
+         if (this.customRenderFunction) this._renderId++, this._engine.currentRenderPassId = 0, this._renderingMeshEvaluationDepth++, this.customRenderFunction(bb, Lb);
+         else {
+           this.onBeforeRenderObservable.notifyObservers(this), this._renderingMeshEvaluationDepth++, this.onBeforeRenderTargetsRenderObservable.notifyObservers(this);
+           const bb = this.activeCameras?.length ? this.activeCameras[0] : this.activeCamera;
+           if (this.renderTargetsEnabled) {
+             Yb.g.StartPerformanceCounter("Custom render targets", this.customRenderTargets.length > 0);
+             for (let Lb = 0; Lb < this.customRenderTargets.length; Lb++) {
+               const Qb = this.customRenderTargets[Lb],
+ ... (12 more added lines; see GitHub link above)
```

#### 102. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L711` → after: `L9264-L9273`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9264) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9264-L9273)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9264-L9273) · [Before (L711)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L711)

```diff
-           return null
+           if (this.activeCameras && this.activeCameras.length > 0)
+             for (let Lb = 0; Lb < this.activeCameras.length; Lb++) this._processSubCameras(this.activeCameras[Lb], Lb > 0);
+           else {
+             if (!this.activeCamera) throw new Error("No camera defined");
+             this._processSubCameras(this.activeCamera, !!this.activeCamera.outputRenderTarget)
+           }
+         }
+         this._inputManager._updateMeshUnderPointer(), this._checkIntersections();
+         for (let Qb = 0, Yb = this._afterRenderStage; Qb < Yb.length; Qb++) {
+           Yb[Qb].action()
```

#### 103. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L713-L716` → after: `L9275-L9278`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9275) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9275-L9278)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9275-L9278) · [Before (L713-L716)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L713-L716)

```diff
-         createAnimationRange(Cs, ts, ks) {
-           if (!this._ranges[Cs]) {
-             this._ranges[Cs] = ss._AnimationRangeFactory(Cs, ts, ks);
-             for (let ss = 0, os = this.animations.length; ss < os; ss++) this.animations[ss] && this.animations[ss].createRange(Cs, ts, ks)
+         if (this.afterRender && this.afterRender(), this.onAfterRenderObservable.notifyObservers(this), this._toBeDisposed.length) {
+           for (let bb = 0; bb < this._toBeDisposed.length; bb++) {
+             const Lb = this._toBeDisposed[bb];
+             Lb && Lb.dispose()
```

#### 104. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L719-L722` → after: `L9282-L9294`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9282-L9294)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9282-L9294) · [Before (L719-L722)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L719-L722)

```diff
-         deleteAnimationRange(ss) {
-           let Cs = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
-           for (let ts = 0, ks = this.animations.length; ts < ks; ts++) this.animations[ts] && this.animations[ts].deleteRange(ss, Cs);
-           this._ranges[ss] = null
+         this.dumpNextRenderTargets && (this.dumpNextRenderTargets = !1), this._activeBones.addCount(0, !0), this._activeIndices.addCount(0, !0), this._activeParticles.addCount(0, !0), this._engine.restoreDefaultFramebuffer()
+       }
+       freezeMaterials() {
+         for (let bb = 0; bb < this.materials.length; bb++) this.materials[bb].freeze()
+       }
+       unfreezeMaterials() {
+         for (let bb = 0; bb < this.materials.length; bb++) this.materials[bb].unfreeze()
+       }
+       dispose() {
+         if (this.nC) return;
+         if (this._isDisposing = !0, this.beforeRender = null, this.afterRender = null, this.metadata = null, this.skeletons.length = 0, this.morphTargetManagers.length = 0, this._transientComponents.length = 0, this._isReadyForMeshStage.clear(), this._beforeEvaluateActiveMeshStag … [truncated]
+           for (const bb of this._activeAnimatables) bb.onAnimationEndObservable.clear(), bb.onAnimationEnd = null;
+           this.stopAllAnimations()
```

#### 105. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L724-L725` → after: `L9296-L9303`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9296) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9296-L9303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9296-L9303) · [Before (L724-L725)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L724-L725)

```diff
-         getAnimationRange(ss) {
-           return this._ranges[ss] || null
+         this.resetCachedMaterial(), this.activeCamera && (this.activeCamera._activeMeshes.dispose(), this.activeCamera = null), this.activeCameras = null, this._activeMeshes.dispose(), this._renderingManager.dispose(), this._processedMaterials.dispose(), this._activeParticleSyste … [truncated]
+         const bb = this._activeRequests.slice();
+         for (const Hb of bb) Hb.abort();
+         this._activeRequests.length = 0;
+         try {
+           this.x_.notifyObservers(this)
+         } catch (Vb) {
+           bQ.d.Error("An error occurred while calling onDisposeObservable!", Vb)
```

#### 106. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L727-L733` → after: `L9305-L9320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9305) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9305-L9320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9305-L9320) · [Before (L727-L733)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L727-L733)

```diff
-         clone(Cs, ts, ks) {
-           const os = hs.c.Clone((() => new ss(Cs, this.JY())), this);
-           if (ts && (os.parent = ts), !ks) {
-             const ss = this.getDescendants(!0);
-             for (let ts = 0; ts < ss.length; ts++) {
-               const ks = ss[ts];
-               ks.clone(Cs + "." + ks.name, os)
+         this.detachControl();
+         const Lb = this._engine.getInputElement?.();
+         if (Lb)
+           for (let Hb = 0; Hb < this.cameras.length; Hb++) this.cameras[Hb].detachControl();
+         this._disposeList(this.animationGroups), this._disposeList(this.lights), this._defaultMaterial && this._defaultMaterial.dispose(), this._disposeList(this.multiMaterials), this._disposeList(this.materials), this._disposeList(this.meshes, (bb => bb.dispose(!0))), this._disp … [truncated]
+         const Qb = this.cameras;
+         this._disposeList(Qb), this._disposeList(this.YC), this._disposeList(this.postProcesses), this._disposeList(this.textures), this._disposeList(this.morphTargetManagers), this._disposeList(this.frameGraphs), this._sceneUbo.dispose(), this._multiviewSceneUbo && this._multivi … [truncated]
+         let Yb = this._engine.scenes.indexOf(this);
+         if (Yb > -1 && this._engine.scenes.splice(Yb, 1), this._floatingOriginScene = void 0, 0 === this._engine.scenes.length && (0, kb.g)(), Nb.e._LastCreatedScene === this) {
+           Nb.e._LastCreatedScene = null;
+           let bb = Nb.e.Instances.length - 1;
+           for (; bb >= 0;) {
+             const Lb = Nb.e.Instances[bb];
+             if (Lb.scenes.length > 0) {
+               Nb.e._LastCreatedScene = Lb.scenes[this._engine.scenes.length - 1];
+               break
```

#### 107. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L738-L742` → after: `L9325-L9339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9325-L9339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9325-L9339) · [Before (L738-L742)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L738-L742)

```diff
-         getAnimationRanges() {
-           const ss = [];
-           let Cs;
-           for (Cs in this._ranges) ss.push(this._ranges[Cs]);
-           return ss
+         Yb = this._engine._virtualScenes.indexOf(this), Yb > -1 && this._engine._virtualScenes.splice(Yb, 1), this._engine.wipeCaches(!0), this.x_.clear(), this.onBeforeRenderObservable.clear(), this.onAfterRenderObservable.clear(), this.onBeforeRenderTargetsRenderObservable.clea … [truncated]
+       }
+       _disposeList(bb, Lb) {
+         const Qb = bb.slice(0);
+         Lb = Lb ?? (bb => bb.dispose());
+         for (const Yb of Qb) Lb(Yb);
+         bb.length = 0
+       }
+       get nC() {
+         return this._isDisposed
+       }
+       clearCachedVertexData() {
+         for (let bb = 0; bb < this.meshes.length; bb++) {
+           const Lb = this.meshes[bb].geometry;
+           Lb && Lb.clearCachedData()
```

#### 108. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L744-L746` → after: `L9341-L9344`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9341-L9344)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9341-L9344) · [Before (L744-L746)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L744-L746)

```diff
-         beginAnimation(ss, Cs, ts, ks) {
-           const os = this.getAnimationRange(ss);
-           return os ? this._scene.beginAnimation(this, os.from, os.to, Cs, ts, ks) : null
+       }
+       cleanCachedTextureBuffer() {
+         for (const bb of this.textures) {
+           bb._buffer && (bb._buffer = null)
```

#### 109. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L748-L756` → after: `L9346-L9357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9346) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9346-L9357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9346-L9357) · [Before (L748-L756)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L748-L756)

```diff
-         serializeAnimationRanges() {
-           const ss = [];
-           for (const Cs in this._ranges) {
-             const ts = this._ranges[Cs];
-             if (!ts) continue;
-             const ks = {};
-             ks.name = Cs, ks.from = ts.from, ks.to = ts.to, ss.push(ks)
-           }
-           return ss
+       }
+       getWorldExtends(bb) {
+         const Lb = new Ab.l(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
+           Qb = new Ab.l(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
+         bb = bb || (() => !0);
+         const Yb = this.meshes.filter(bb);
+         for (const Vb of Yb) {
+           if (Vb.computeWorldMatrix(!0), !Vb.bC || 0 === Vb.bC.length || Vb.infiniteDistance) continue;
+           const bb = Vb.W9(),
+             Yb = bb.boundingBox.minimumWorld,
+             Hb = bb.boundingBox.maximumWorld;
+           Ab.l.CheckExtends(Yb, Lb, Qb), Ab.l.CheckExtends(Hb, Lb, Qb)
```

#### 110. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L758-L802` → after: `L9359-L9364`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9359-L9364)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9359-L9364) · [Before (L758-L802)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L758-L802)

```diff
-         computeWorldMatrix(ss) {
-           return this._worldMatrix || (this._worldMatrix = os.b.Identity()), this._worldMatrix
-         }
-         dispose(ss) {
-           let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-           if (this._nodeDataStorage._isDisposed = !0, !ss) {
-             const ts = this.getDescendants(!0);
-             for (const ks of ts) ks.dispose(ss, Cs)
-           }
-           this.parent ? this.parent = null : this._removeFromSceneRootNodes(), this.mY.notifyObservers(this), this.mY.clear(), this.onEnabledStateChangedObservable.clear(), this._nodeDataStorage._onEffectiveEnabledStateChangedObservable?.clear(), this.onClonedObservable.clear();
-           for (const ts of this._behaviors) ts.detach();
-           this._behaviors.length = 0, this.metadata = null
-         }
-         static ParseAnimationRanges(ss, Cs, ts) {
-           if (Cs.LT)
-             for (let ks = 0; ks < Cs.LT.length; ks++) {
- ... (29 more removed lines; see GitHub link above)
+         return Lb.x === Number.MAX_VALUE ? {
+           min: Ab.l.Zero(),
+           max: Ab.l.Zero()
+         } : {
+           min: Lb,
+           max: Qb
```

#### 111. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L804-L875` → after: `L9366-L9623`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9366) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9366-L9623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9366-L9623) · [Before (L804-L875)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L804-L875)

```diff
-       }, (() => {
-         const os = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Cs = [(0, Es.C)()], ts = [(0, Es.C)()], xs = [(0, Es.C)()], Ds = [(0, Es.C)()], qs = [(0, Es.C)()], (0, ks.h)(null, null, Cs, {
-           kind: "field",
-           name: "name",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "name" in ss,
-             get: ss => ss.name,
-             set: (ss, Cs) => {
-               ss.name = Cs
-             }
-           },
-           metadata: os
-         }, fs, Hs), (0, ks.h)(null, null, ts, {
- ... (56 more removed lines; see GitHub link above)
+       }
+       createPickingRay(bb, Lb, Qb, Yb) {
+         throw (0, sb.h)("Ray")
+       }
+       createPickingRayToRef(bb, Lb, Qb, Yb, Vb) {
+         throw (0, sb.h)("Ray")
+       }
+       createPickingRayInCameraSpace(bb, Lb, Qb) {
+         throw (0, sb.h)("Ray")
+       }
+       createPickingRayInCameraSpaceToRef(bb, Lb, Qb, Yb) {
+         throw (0, sb.h)("Ray")
+       }
+       wX(bb, Lb, Qb, Yb, Vb, Hb) {
+         const Sb = (0, sb.h)("Ray", !0);
+         return Sb && bQ.d.Warn(Sb), new Xb.d
+ ... (242 more added lines; see GitHub link above)
```

#### 112. `bundles/bloxd.io/chunks/js/320.js` (Changed code · before: `L877-L880` → after: `L9625-L9692`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363dR9625) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-85aece65af355d05d7e3b7074b9563dd066b09afef03c82bf70e475d3244363d) · [After (L9625-L9692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/320.js#L9625-L9692) · [Before (L877-L880)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/320.js#L877-L880)

```diff
-       })(), ss._AnimationRangeFactory = (ss, Cs, ts) => {
-         throw (0, zs.j)("AnimationRange")
-       }, ss._NodeConstructors = {}, ss
-     })()
+       }
+       clear() {
+         this.length = 0
+       }
+     }
+   },
+   44185: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Sb,
+       g: () => rb,
+       i: () => Yb,
+       l: () => Vb,
+       m: () => Hb
+     });
+ 
+     function Yb(bb, Lb, Qb, Yb, Vb, Hb) {
+ ... (52 more added lines; see GitHub link above)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/321.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/321.js` (9 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49)

#### 1. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L2` → after: `L2`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R2) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/321.js#L2) · [Before (L2)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/321.js#L2)

```diff
- export const ids = [321];
+ export const ids = [321, 713];
```

#### 2. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/321.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/321.js#L4)

```diff
-   44618: (ss, Cs, ts) => {
+   44028: (bb, Lb, Qb) => {
```

#### 3. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/321.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/321.js#L6)

```diff
-       c: () => Ws
+       e: () => Yb
```

#### 4. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L19-L20` → after: `L9-L10`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R9) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L9-L10)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/321.js#L9-L10) · [Before (L19-L20)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/321.js#L19-L20)

```diff
-       constructor() {
-         this._zoomStopsAnimation = !1, this._idleRotationSpeed = .05, this._idleRotationWaitTime = 2e3, this._idleRotationSpinupTime = 2e3, this.targetAlpha = null, this._attachedCamera = null, this._isPointerDown = !1, this._lastFrameTime = null, this._lastInteractionTime = -1 / … [truncated]
+       static GetShadersRepository() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersRepository : Yb.ShadersRepositoryWGSL
```

#### 5. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L22-L23` → after: `L12-L13`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R12) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L12-L13)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/321.js#L12-L13) · [Before (L22-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/321.js#L22-L23)

```diff
-       get name() {
-         return "AutoRotation"
+       static GetShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.ShadersStore : Yb.ShadersStoreWGSL
```

#### 6. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L25-L343` → after: `L15-L16`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R15) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L15-L16)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/321.js#L15-L16) · [Before (L25-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/321.js#L25-L343)

```diff
-       set zoomStopsAnimation(ss) {
-         this._zoomStopsAnimation = ss
-       }
-       get zoomStopsAnimation() {
-         return this._zoomStopsAnimation
-       }
-       set idleRotationSpeed(ss) {
-         this._idleRotationSpeed = ss
-       }
-       get idleRotationSpeed() {
-         return this._idleRotationSpeed
-       }
-       set idleRotationWaitTime(ss) {
-         this._idleRotationWaitTime = ss
-       }
-       get idleRotationWaitTime() {
- ... (303 more removed lines; see GitHub link above)
+       static GetIncludesShadersStore() {
+         return 0 === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0) ? Yb.IncludesShadersStore : Yb.IncludesShadersStoreWGSL
```

#### 7. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L346-L2135` → after: `L19`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R19) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L19)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/321.js#L19) · [Before (L346-L2135)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/321.js#L346-L2135)

```diff
-     Ms.EasingFunction = new class extends fs {
-       constructor() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 2;
-         super(), this.exponent = ss
-       }
-       easeInCore(ss) {
-         return this.exponent <= 0 ? ss : (Math.exp(this.exponent * ss) - 1) / (Math.exp(this.exponent) - 1)
-       }
-     }, Ms.EasingMode = fs.EASINGMODE_EASEINOUT, Ms.IgnoreBoundsSizeMode = 0, Ms.FitFrustumSidesMode = 1;
-     var ws = ts(43782),
-       Xs = ts(43779),
-       As = ts(43799),
-       Ss = ts(43686);
-     let us = (() => {
-         var ss;
-         let Cs, ts = [],
- ... (1774 more removed lines; see GitHub link above)
+     Yb.ShadersRepository = "src/Shaders/", Yb.ShadersStore = {}, Yb.IncludesShadersStore = {}, Yb.ShadersRepositoryWGSL = "src/ShadersWGSL/", Yb.ShadersStoreWGSL = {}, Yb.IncludesShadersStoreWGSL = {}
```

#### 8. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L2137-L2147` → after: `L21-L23`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R21) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L21-L23)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/321.js#L21-L23) · [Before (L2137-L2147)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/321.js#L2137-L2147)

```diff
-   43803: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ks.e
-     });
-     var ks = ts(43808);
-     (0, ks.h)()
-   },
-   43808: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => ps,
-       h: () => Ds
+   68036: (bb, Lb, Qb) => {
+     Qb.r(Lb), Qb.d(Lb, {
+       postprocessVertexShader: () => Sb
```

#### 9. `bundles/bloxd.io/chunks/js/321.js` (Changed code · before: `L2149-L2235` → after: `L25-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49R25) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-3a9d8e44a3f49e3e32e85a29ce6756a795948416e5b72ddff15519aafc8a4a49) · [After (L25-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/321.js#L25-L31) · [Before (L2149-L2235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/321.js#L2149-L2235)

```diff
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(40170),
-       Ps = ts(40282),
-       Os = ts(43814),
-       zs = ts(43787),
-       hs = ts(40220);
-     let ps = (() => {
-         var ss;
-         let Cs, ts, zs = Os.c,
-           hs = [],
-           ps = [],
-           xs = [],
-           Ds = [];
-         return ss = class extends zs {
-           constructor(ss, Cs, ts, os) {
- ... (71 more removed lines; see GitHub link above)
+     var Yb = Qb(44028);
+     const Vb = "postprocessVertexShader",
+       Hb = "attribute vec2 position;uniform vec2 scale;varying vec2 vUV;const vec2 madd=vec2(0.5,0.5);\n#define CUSTOM_VERTEX_DEFINITIONS\nvoid main(void) {\n#define CUSTOM_VERTEX_MAIN_BEGIN\nvUV=(position*madd+madd)*scale;gl_Position=vec4(position,0.0,1.0);\n#define CUSTOM_VERTE … [truncated]
+     Yb.e.ShadersStore[Vb] || (Yb.e.ShadersStore[Vb] = Hb);
+     const Sb = {
+       name: Vb,
+       shader: Hb
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/322.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/322.js` (68 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c)

#### 1. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L4)

```diff
-   43940: (ss, Cs, ts) => {
+   44258: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L6` → after: `L6-L12`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L6-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L6-L12) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L6)

```diff
-       c: () => os
+       e: () => wb,
+       g: () => Fb,
+       j: () => fb,
+       l: () => Xb,
+       n: () => mb,
+       r: () => rb,
+       u: () => Ab
```

#### 3. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L8` → after: `L14-L15`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR14) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L14-L15)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L14-L15) · [Before (L8)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L8)

```diff
-     var ks = ts(43596);
+     var Yb = Qb(42366),
+       Vb = Qb(44260);
```

#### 4. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L10-L37` → after: `L17-L21`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR17) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L17-L21)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L17-L21) · [Before (L10-L37)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L10-L37)

```diff
-     function os(ss) {
-       return class extends ss {
-         constructor() {
-           super(...arguments);
-           const ss = new.target;
-           if (!ss[Symbol.metadata]) {
-             const Cs = Object.getPrototypeOf(ss)?.[Symbol.metadata];
-             ss[Symbol.metadata] = Cs ? Object.create(Cs) : {}
-           }
-           const Cs = (0, ks.c)(ss[Symbol.metadata]);
-           Cs._imageProcessingConfiguration || (Cs._imageProcessingConfiguration = {
-             type: 9,
-             sourceName: void 0
-           })
-         }
-         get imageProcessingConfiguration() {
- ... (12 more removed lines; see GitHub link above)
+     function Hb(bb, Lb, Qb, Yb) {
+       switch (Lb) {
+         case 5120: {
+           let Lb = bb.getInt8(Qb);
+           return Yb && (Lb = Math.max(Lb / 127, -1)), Lb
```

#### 5. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L39-L40` → after: `L23-L25`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR23) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L23-L25)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L23-L25) · [Before (L39-L40)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L39-L40)

```diff
-         set cameraColorCurvesEnabled(ss) {
-           this.imageProcessingConfiguration.colorCurvesEnabled = ss
+         case 5121: {
+           let Lb = bb.getUint8(Qb);
+           return Yb && (Lb /= 255), Lb
```

#### 6. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L42-L43` → after: `L27-L29`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR27) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L27-L29)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L27-L29) · [Before (L42-L43)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L42-L43)

```diff
-         get cameraColorGradingEnabled() {
-           return this.imageProcessingConfiguration.colorGradingEnabled
+         case 5122: {
+           let Lb = bb.getInt16(Qb, !0);
+           return Yb && (Lb = Math.max(Lb / 32767, -1)), Lb
```

#### 7. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L45-L46` → after: `L31-L33`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR31) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L31-L33)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L31-L33) · [Before (L45-L46)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L45-L46)

```diff
-         set cameraColorGradingEnabled(ss) {
-           this.imageProcessingConfiguration.colorGradingEnabled = ss
+         case 5123: {
+           let Lb = bb.getUint16(Qb, !0);
+           return Yb && (Lb /= 65535), Lb
```

#### 8. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L48-L67` → after: `L35-L107`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L35-L107)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L35-L107) · [Before (L48-L67)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L48-L67)

```diff
-         get cameraToneMappingEnabled() {
-           return this._imageProcessingConfiguration.toneMappingEnabled
-         }
-         set cameraToneMappingEnabled(ss) {
-           this._imageProcessingConfiguration.toneMappingEnabled = ss
-         }
-         get cameraExposure() {
-           return this._imageProcessingConfiguration.exposure
-         }
-         set cameraExposure(ss) {
-           this._imageProcessingConfiguration.exposure = ss
-         }
-         get cameraContrast() {
-           return this._imageProcessingConfiguration.contrast
-         }
-         set cameraContrast(ss) {
- ... (4 more removed lines; see GitHub link above)
+         case 5131:
+           return (0, Vb.c)(bb.getUint16(Qb, !0));
+         case 5124:
+           return bb.getInt32(Qb, !0);
+         case 5125:
+           return bb.getUint32(Qb, !0);
+         case 5126:
+           return bb.getFloat32(Qb, !0);
+         default:
+           throw new Error(`Invalid component type ${Lb}`)
+       }
+     }
+ 
+     function Sb(bb, Lb, Qb, Yb, Hb) {
+       switch (Lb) {
+         case 5120:
+ ... (57 more added lines; see GitHub link above)
```

#### 9. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L69-L70` → after: `L109-L116`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR109) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L109-L116)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L109-L116) · [Before (L69-L70)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L69-L70)

```diff
-         set cameraColorGradingTexture(ss) {
-           this._imageProcessingConfiguration.colorGradingTexture = ss
+       } else {
+         const Xb = ArrayBuffer.isView(bb) ? new DataView(bb.buffer, bb.byteOffset, bb.byteLength) : new DataView(bb),
+           Gb = rb(Vb);
+         for (let bb = 0; bb < fb; bb += Yb) {
+           for (let bb = 0, Qb = Lb; bb < Yb; bb++, Qb += Gb) Fb[bb] = wb[bb] = Hb(Xb, Vb, Qb, mb);
+           Ab(wb, bb);
+           for (let bb = 0, Qb = Lb; bb < Yb; bb++, Qb += Gb) Fb[bb] !== wb[bb] && Sb(Xb, Vb, Qb, mb, wb[bb]);
+           Lb += Qb
```

#### 10. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L72-L73` → after: `L118-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR118) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L118-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L118-L133) · [Before (L72-L73)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L72-L73)

```diff
-         get cameraColorCurves() {
-           return this._imageProcessingConfiguration.colorCurves
+       }
+     }
+ 
+     function mb(bb, Lb, Qb, Vb, Hb, Sb, mb, Ab) {
+       const Fb = Lb * rb(Qb),
+         wb = mb * Lb;
+       if (5126 !== Qb || Hb !== Fb) {
+         const Yb = new Float32Array(wb);
+         return fb(bb, Vb, Hb, Lb, Qb, wb, Sb, ((bb, Qb) => {
+           for (let Vb = 0; Vb < Lb; Vb++) Yb[Qb + Vb] = bb[Vb]
+         })), Yb
+       }
+       if (!(bb instanceof Array || bb instanceof Float32Array) || 0 !== Vb || bb.length !== wb) {
+         if (bb instanceof Array) {
+           const Lb = Vb / 4;
+           return bb.slice(Lb, Lb + wb)
```

#### 11. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L75-L76` → after: `L135-L137`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L135-L137)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L135-L137) · [Before (L75-L76)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L75-L76)

```diff
-         set cameraColorCurves(ss) {
-           this._imageProcessingConfiguration.colorCurves = ss
+         if (ArrayBuffer.isView(bb)) {
+           const Lb = bb.byteOffset + Vb;
+           return 0 !== (3 & Lb) && (Yb.d.Warn("Float array must be aligned to 4-bytes border"), Ab = !0), Ab ? new Float32Array(bb.buffer.slice(Lb, Lb + wb * Float32Array.BYTES_PER_ELEMENT)) : new Float32Array(bb.buffer, Lb, wb)
```

#### 12. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L88-L91` → after: `L144-L178`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L144-L178)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L144-L178) · [Before (L88-L91)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L88-L91)

```diff
-     function os(ss) {
-       return class extends ss {
-         constructor() {
-           super(...arguments), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING … [truncated]
+     function Ab(bb, Lb, Qb, Vb, Hb, Sb, mb) {
+       const Ab = rb(Qb),
+         Fb = function(bb) {
+           switch (bb) {
+             case 5120:
+               return Int8Array;
+             case 5121:
+               return Uint8Array;
+             case 5122:
+               return Int16Array;
+             case 5123:
+             case 5131:
+               return Uint16Array;
+             case 5124:
+               return Int32Array;
+             case 5125:
+ ... (19 more added lines; see GitHub link above)
```

#### 13. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L95-L97` → after: `L197-L225`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR197) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L197-L225)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L197-L225) · [Before (L95-L97)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L95-L97)

```diff
-     class Es extends ks.e {
-       constructor() {
-         super(), this.IMAGEPROCESSING = !1, this.WHITEBALANCE = !1, this.VIGNETTE = !1, this.VIGNETTEBLENDMODEMULTIPLY = !1, this.VIGNETTEBLENDMODEOPAQUE = !1, this.TONEMAPPING = 0, this.CONTRAST = !1, this.COLORCURVES = !1, this.COLORGRADING = !1, this.COLORGRADING3D = !1, this. … [truncated]
+ 
+     function Fb(bb, Lb, Qb, Vb, Hb, Sb, mb, Ab) {
+       const Fb = Lb * rb(Qb),
+         wb = mb * Lb;
+       if (Ab.length !== wb) throw new Error("Output length is not valid");
+       if (5126 === Qb && Hb === Fb)
+         if (bb instanceof Array) {
+           const Lb = Vb / 4;
+           Ab.set(bb, Lb)
+         } else if (ArrayBuffer.isView(bb)) {
+         const Lb = bb.byteOffset + Vb;
+         if (0 !== (3 & Lb)) return Yb.d.Warn("Float array must be aligned to 4-bytes border"), void Ab.set(new Float32Array(bb.buffer.slice(Lb, Lb + wb * Float32Array.BYTES_PER_ELEMENT)));
+         const Qb = new Float32Array(bb.buffer, Lb, wb);
+         Ab.set(Qb)
+       } else {
+         const Lb = new Float32Array(bb, Vb, wb);
+ ... (13 more added lines; see GitHub link above)
```

#### 14. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L101` → after: `L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR237) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L237) · [Before (L101)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L101)

```diff
-   43905: (ss, Cs, ts) => {
+   44070: (bb, Lb, Qb) => {
```

#### 15. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L103` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L239-L243) · [Before (L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L103)

```diff
-       b: () => xs
+       c: () => Pb,
+       f: () => xb,
+       l: () => zb,
+       j: () => ob,
+       o: () => jb
```

#### 16. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L105-L112` → after: `L245`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR245) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L245)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L245) · [Before (L105-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L105-L112)

```diff
-     var ks = ts(43585),
-       os = ts(43845),
-       Es = ts(43588),
-       Ps = ts(43886),
-       Os = ts(43838),
-       zs = ts(43908),
-       hs = ts(43881);
-     class ps extends Os.e {
+     class Yb {
```

#### 17. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L114` → after: `L247`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L247) · [Before (L114)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L114)

```diff
-         super(...arguments), this.DETAIL = !1, this.DETAILDIRECTUV = 0, this.DETAIL_NORMALBLENDMETHOD = 0
+         this.children = []
```

#### 18. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L116-L204` → after: `L249-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR249) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L249-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L249-L269) · [Before (L116-L204)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L116-L204)

```diff
-     }
-     let xs = (() => {
-       var ss, Cs, ts, Os;
-       let xs, Ds, qs, fs, Hs, Ts, Ms = zs.b,
-         ws = [],
-         Xs = [],
-         As = [],
-         Ss = [],
-         us = [],
-         ns = [],
-         vs = [],
-         ls = [],
-         Vs = [],
-         Gs = [],
-         as = [],
-         Fs = [];
- ... (73 more removed lines; see GitHub link above)
+       isValid(bb) {
+         return !0
+       }
+       process(bb, Lb, Qb) {
+         let Yb = "";
+         if (this.line) {
+           let Qb = this.line;
+           const Vb = Lb.processor;
+           if (Vb) {
+             Vb.lineProcessor && (Qb = Vb.lineProcessor(Qb, Lb.isFragment, Lb.processingContext));
+             const Yb = Lb.processor?.attributeKeywordName ?? "attribute",
+               Hb = Lb.isFragment && Lb.processor?.varyingFragmentKeywordName ? Lb.processor?.varyingFragmentKeywordName : !Lb.isFragment && Lb.processor?.varyingVertexKeywordName ? Lb.processor?.varyingVertexKeywordName : "varying";
+             if (!Lb.isFragment && Vb.attributeProcessor && this.line.startsWith(Yb)) Qb = Vb.attributeProcessor(this.line, bb, Lb.processingContext);
+             else if (Vb.varyingProcessor && (Vb.varyingCheck?.(this.line, Lb.isFragment) || !Vb.varyingCheck && this.line.startsWith(Hb))) Qb = Vb.varyingProcessor(this.line, Lb.isFragment, bb, Lb.processingContext);
+             else if (Vb.uniformProcessor && Vb.uniformRegexp && Vb.uniformRegexp.test(this.line)) Lb.lookForClosingBracketForUniformBuffer || (Qb = Vb.uniformProcessor(this.line, Lb.isFragment, bb, Lb.processingContext));
+             else if (Vb.uniformBufferProcessor && Vb.uniformBufferRegexp && Vb.uniformBufferRegexp.test(this.line)) Lb.lookForClosingBracketForUniformBuffer || (Qb = Vb.uniformBufferProcessor(this.line, Lb.isFragment, Lb.processingContext), Lb.lookForClosingBracketForUniformBuffe … [truncated]
+ ... (5 more added lines; see GitHub link above)
```

#### 19. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L207-L299` → after: `L273-L276`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR273) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L273-L276)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L273-L276) · [Before (L207-L299)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L207-L299)

```diff
-       }, Cs = new WeakMap, ts = new WeakMap, Os = new WeakMap, (() => {
-         const Cs = "function" === typeof Symbol && Symbol.metadata ? Object.create(Ms[Symbol.metadata] ?? null) : void 0;
-         xs = [(0, Es.t)("detailTexture"), (0, Es.c)("_markAllSubMeshesAsTexturesDirty")], Ds = [(0, Es.C)()], qs = [(0, Es.C)()], fs = [(0, Es.C)()], Hs = [(0, Es.C)(), (0, Es.c)("_markAllSubMeshesAsTexturesDirty")], Ts = [(0, Es.C)(), (0, Es.c)("_markAllSubMeshesAsTexturesDirty" … [truncated]
-           kind: "accessor",
-           name: "texture",
-           static: !1,
-           private: !1,
-           access: {
-             has: ss => "texture" in ss,
-             get: ss => ss.texture,
-             set: (ss, Cs) => {
-               ss.texture = Cs
-             }
-           },
-           metadata: Cs
-         }, ws, Xs), (0, ks.h)(ss, null, Hs, {
- ... (77 more removed lines; see GitHub link above)
+         for (const Vb of this.children) Yb += Vb.process(bb, Lb, Qb);
+         return this.additionalDefineKey && (bb[this.additionalDefineKey] = this.additionalDefineValue || "true", Qb[this.additionalDefineKey] = bb[this.additionalDefineKey]), Yb
+       }
+     }
```

#### 20. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L301-L303` → after: `L278-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR278) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L278-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L278-L279) · [Before (L301-L303)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L301-L303)

```diff
-       constructor(ss) {
-         if (this.VERTEXOUTPUT_INVARIANT = !1, this._keys = [], this._isDirty = !0, this._areLightsDirty = !0, this._areLightsDisposed = !1, this._areAttributesDirty = !0, this._areTexturesDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, … [truncated]
-           for (const Cs in ss) Object.prototype.hasOwnProperty.call(ss, Cs) && this._setDefaultValue(Cs)
+       constructor() {
+         this._lines = []
```

#### 21. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L305-L306` → after: `L281-L282`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR281) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L281-L282)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L281-L282) · [Before (L305-L306)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L305-L306)

```diff
-       get isDirty() {
-         return this._isDirty
+       get currentLine() {
+         return this._lines[this.lineIndex]
```

#### 22. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L308-L309` → after: `L284-L285`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR284) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L284-L285)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L284-L285) · [Before (L308-L309)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L308-L309)

```diff
-       markAsProcessed() {
-         this._isDirty = !1, this._areAttributesDirty = !1, this._areTexturesDirty = !1, this._areFresnelDirty = !1, this._areLightsDirty = !1, this._areLightsDisposed = !1, this._areMiscDirty = !1, this._arePrePassDirty = !1, this._areImageProcessingDirty = !1
+       get canRead() {
+         return this.lineIndex < this._lines.length - 1
```

#### 23. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L311-L312` → after: `L287-L311`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR287) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L287-L311)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L287-L311) · [Before (L311-L312)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L311-L312)

```diff
-       markAsUnprocessed() {
-         this._isDirty = !0
+       set lines(bb) {
+         this._lines.length = 0;
+         for (const Lb of bb) {
+           if (!Lb || "\r" === Lb) continue;
+           if ("#" === Lb[0]) {
+             this._lines.push(Lb);
+             continue
+           }
+           const bb = Lb.trim();
+           if (!bb) continue;
+           if (bb.startsWith("//")) {
+             this._lines.push(Lb);
+             continue
+           }
+           const Qb = bb.indexOf(";");
+           if (-1 === Qb) this._lines.push(bb);
+ ... (9 more added lines; see GitHub link above)
```

#### 24. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L314-L315` → after: `L313-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR313) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L313-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L313-L320) · [Before (L314-L315)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L314-L315)

```diff
-       markAllAsDirty() {
-         this._areTexturesDirty = !0, this._areAttributesDirty = !0, this._areLightsDirty = !0, this._areFresnelDirty = !0, this._areMiscDirty = !0, this._arePrePassDirty = !0, this._areImageProcessingDirty = !0, this._isDirty = !0
+     }
+     class Hb extends Yb {
+       process(bb, Lb, Qb) {
+         for (let Yb = 0; Yb < this.children.length; Yb++) {
+           const Vb = this.children[Yb];
+           if (Vb.isValid(bb)) return Vb.process(bb, Lb, Qb)
+         }
+         return ""
```

#### 25. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L317-L318` → after: `L322-L325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L322-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L322-L325) · [Before (L317-L318)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L317-L318)

```diff
-       markAsImageProcessingDirty() {
-         this._areImageProcessingDirty = !0, this._isDirty = !0
+     }
+     class Sb extends Yb {
+       isValid(bb) {
+         return this.testExpression.isTrue(bb)
```

#### 26. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L320-L322` → after: `L327-L330`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L327-L330)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L327-L330) · [Before (L320-L322)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L320-L322)

```diff
-       markAsLightDirty() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._areLightsDirty = !0, this._areLightsDisposed = this._areLightsDisposed || ss, this._isDirty = !0
+     }
+     class rb {
+       isTrue(bb) {
+         return !0
```

#### 27. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L324-L325` → after: `L332-L340`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L332-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L332-L340) · [Before (L324-L325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L324-L325)

```diff
-       markAsAttributesDirty() {
-         this._areAttributesDirty = !0, this._isDirty = !0
+       static postfixToInfix(bb) {
+         const Lb = [];
+         for (const Qb of bb)
+           if (void 0 === rb._OperatorPriority[Qb]) Lb.push(Qb);
+           else {
+             const bb = Lb[Lb.length - 1],
+               Yb = Lb[Lb.length - 2];
+             Lb.length -= 2, Lb.push(`(${Yb}${Qb}${bb})`)
+           } return Lb[Lb.length - 1]
```

#### 28. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L327-L328` → after: `L342-L375`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR342) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L342-L375)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L342-L375) · [Before (L327-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L327-L328)

```diff
-       markAsTexturesDirty() {
-         this._areTexturesDirty = !0, this._isDirty = !0
+       static infixToPostfix(bb) {
+         const Lb = rb._InfixToPostfixCache.get(bb);
+         if (Lb) return Lb.accessTime = Date.now(), Lb.result;
+         if (!bb.includes("&&") && !bb.includes("||") && !bb.includes(")") && !bb.includes("(")) return [bb];
+         const Qb = [];
+         let Yb = -1;
+         const Vb = () => {
+             Ab = Ab.trim(), "" !== Ab && (Qb.push(Ab), Ab = "")
+           },
+           Hb = bb => {
+             Yb < rb._Stack.length - 1 && (rb._Stack[++Yb] = bb)
+           },
+           Sb = () => rb._Stack[Yb],
+           fb = () => -1 === Yb ? "!!INVALID EXPRESSION!!" : rb._Stack[Yb--];
+         let mb = 0,
+           Ab = "";
+ ... (18 more added lines; see GitHub link above)
```

#### 29. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L330-L331` → after: `L377-L379`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR377) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L377-L379)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L377-L379) · [Before (L330-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L330-L331)

```diff
-       markAsFresnelDirty() {
-         this._areFresnelDirty = !0, this._isDirty = !0
+       static ClearCache() {
+         const bb = Array.from(rb._InfixToPostfixCache.entries()).sort(((bb, Lb) => bb[1].accessTime - Lb[1].accessTime));
+         for (let Lb = 0; Lb < rb.InfixToPostfixCacheCleanupSize; Lb++) rb._InfixToPostfixCache.delete(bb[Lb][0])
```

#### 30. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L333-L334` → after: `L381-L391`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR381) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L381-L391)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L381-L391) · [Before (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L333-L334)

```diff
-       markAsMiscDirty() {
-         this._areMiscDirty = !0, this._isDirty = !0
+     }
+     rb.InfixToPostfixCacheLimitSize = 5e4, rb.InfixToPostfixCacheCleanupSize = 25e3, rb._InfixToPostfixCache = new Map, rb._OperatorPriority = {
+       ")": 0,
+       "(": 1,
+       "||": 2,
+       "&&": 3
+     }, rb._Stack = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
+     class fb extends rb {
+       constructor(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         super(), this.define = bb, this.not = Lb
```

#### 31. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L336-L337` → after: `L393-L395`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR393) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L393-L395)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L393-L395) · [Before (L336-L337)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L336-L337)

```diff
-       markAsPrePassDirty() {
-         this._arePrePassDirty = !0, this._isDirty = !0
+       isTrue(bb) {
+         let Lb = void 0 !== bb[this.define];
+         return this.not && (Lb = !Lb), Lb
```

#### 32. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L339-L343` → after: `L397-L400`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR397) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L397-L400)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L397-L400) · [Before (L339-L343)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L339-L343)

```diff
-       rebuild() {
-         this._keys.length = 0;
-         for (const ss of Object.keys(this)) "_" !== ss[0] && this._keys.push(ss);
-         if (this._externalProperties)
-           for (const ss in this._externalProperties) - 1 === this._keys.indexOf(ss) && this._keys.push(ss)
+     }
+     class mb extends rb {
+       isTrue(bb) {
+         return this.leftOperand.isTrue(bb) || this.rightOperand.isTrue(bb)
```

#### 33. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L345-L351` → after: `L402-L405`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR402) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L402-L405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L402-L405) · [Before (L345-L351)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L345-L351)

```diff
-       isEqual(ss) {
-         if (this._keys.length !== ss._keys.length) return !1;
-         for (let Cs = 0; Cs < this._keys.length; Cs++) {
-           const ts = this._keys[Cs];
-           if (this[ts] !== ss[ts]) return !1
-         }
-         return !0
+     }
+     class Ab extends rb {
+       isTrue(bb) {
+         return this.leftOperand.isTrue(bb) && this.rightOperand.isTrue(bb)
```

#### 34. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L353-L358` → after: `L407-L410`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR407) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L407-L410)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L407-L410) · [Before (L353-L358)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L353-L358)

```diff
-       cloneTo(ss) {
-         this._keys.length !== ss._keys.length && (ss._keys = this._keys.slice(0));
-         for (let Cs = 0; Cs < this._keys.length; Cs++) {
-           const ts = this._keys[Cs];
-           ss[ts] = this[ts]
-         }
+     }
+     class Fb extends rb {
+       constructor(bb, Lb, Qb) {
+         super(), this.define = bb, this.operand = Lb, this.testValue = Qb
```

#### 35. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L360-L361` → after: `L412-L413`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR412) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L412-L413)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L412-L413) · [Before (L360-L361)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L360-L361)

```diff
-       reset() {
-         for (const ss of this._keys) this._setDefaultValue(ss)
+       toString() {
+         return `${this.define} ${this.operand} ${this.testValue}`
```

#### 36. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L363-L368` → after: `L415-L422`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR415) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L415-L422)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L415-L422) · [Before (L363-L368)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L363-L368)

```diff
-       _setDefaultValue(ss) {
-         const Cs = this._externalProperties?.[ss]?.type ?? typeof this[ss],
-           ts = this._externalProperties?.[ss]?.default;
-         switch (Cs) {
-           case "number":
-             this[ss] = ts ?? 0;
+       isTrue(bb) {
+         let Lb = !1;
+         const Qb = parseInt(void 0 != bb[this.define] ? bb[this.define] : this.define),
+           Yb = parseInt(void 0 != bb[this.testValue] ? bb[this.testValue] : this.testValue);
+         if (isNaN(Qb) || isNaN(Yb)) return !1;
+         switch (this.operand) {
+           case ">":
+             Lb = Qb > Yb;
```

#### 37. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L370-L371` → after: `L424-L425`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR424) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L424-L425)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L424-L425) · [Before (L370-L371)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L370-L371)

```diff
-           case "string":
-             this[ss] = ts ?? "";
+           case "<":
+             Lb = Qb < Yb;
```

#### 38. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L373-L389` → after: `L427-L437`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR427) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L427-L437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L427-L437) · [Before (L373-L389)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L373-L389)

```diff
-           default:
-             this[ss] = ts ?? !1
-         }
-       }
-       toString() {
-         let ss = "";
-         for (let Cs = 0; Cs < this._keys.length; Cs++) {
-           const ts = this._keys[Cs],
-             ks = this[ts];
-           switch (typeof ks) {
-             case "number":
-             case "string":
-               ss += "#define " + ts + " " + ks + "\n";
-               break;
-             default:
-               ks && (ss += "#define " + ts + "\n")
- ... (1 more removed lines; see GitHub link above)
+           case "<=":
+             Lb = Qb <= Yb;
+             break;
+           case ">=":
+             Lb = Qb >= Yb;
+             break;
+           case "==":
+             Lb = Qb === Yb;
+             break;
+           case "!=":
+             Lb = Qb !== Yb
```

#### 39. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L394-L401` → after: `L442-L451`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR442) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L442-L451)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L442-L451) · [Before (L394-L401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L394-L401)

```diff
-   },
-   43929: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Os,
-       h: () => Ps,
-       l: () => Es
-     });
-     var ks, os = ts(40170);
+     var wb = Qb(44066),
+       Xb = Qb(44060);
+     const Gb = /defined\s*?\((.+?)\)/g,
+       Tb = /defined\s*?\[(.+?)\]/g,
+       kb = /#include\s?<(.+)>(\((.*)\))*(\[(.*)\])*/g,
+       ib = /__decl__/,
+       ab = /light\{X\}.(\w*)/g,
+       lb = /\{X\}/g,
+       Nb = [],
+       sb = /(#ifdef)|(#else)|(#elif)|(#endif)|(#ifndef)|(#if)/;
```

#### 40. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L403-L407` → after: `L453-L454`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR453) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L453-L454)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L453-L454) · [Before (L403-L407)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L403-L407)

```diff
-     function Es(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 16777215;
-       const ks = Cs(ss);
-       if (!Number.isInteger(ks) || ks < 0 || ks > ts) throw new Error(`Invalid geometry object ID ${ks} for mesh "${ss.name}". Object IDs must be integers between 0 and 0x${ts.toString(16).toUpperCase()}.`);
-       return ks
+     function xb(bb) {
+       bb.processor && bb.processor.initializeShaders && bb.processor.initializeShaders(bb.processingContext)
```

#### 41. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L410-L475` → after: `L457-L485`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR457) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L457-L485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L457-L485) · [Before (L410-L475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L410-L475)

```diff
-     function Ps(ss, Cs) {
-       const ts = Cs(ss);
-       if (!Number.isInteger(ts) || ts < 0 || ts > 255 || 0 !== ts && 0 === (63 & ts)) throw new Error(`Invalid geometry mesh-blending tag ${ts} for mesh "${ss.name}". Tags must be 0 or contain a group ID between 1 and 63.`);
-       return ts
-     }! function(ss) {
-       ss[ss.Zero = 0] = "Zero", ss[ss.One = 1] = "One", ss[ss.MaxViewZ = 2] = "MaxViewZ", ss[ss.NoClear = 3] = "NoClear"
-     }(ks || (ks = {}));
-     class Os {
-       static CreateConfiguration(ss) {
-         return Os._Configurations[ss] = {
-           defines: {},
-           previousWorldMatrices: {},
-           previousViewProjection: os.b.Zero(),
-           currentViewProjection: os.b.Zero(),
-           previousBones: {},
-           lastUpdateFrameId: -1,
- ... (50 more removed lines; see GitHub link above)
+     function zb(bb, Lb, Qb, Yb) {
+       Lb.processor?.preProcessShaderCode && (bb = Lb.processor.preProcessShaderCode(bb, Lb.isFragment)), ob(bb, Lb, (bb => {
+         Lb.processCodeAfterIncludes && (bb = Lb.processCodeAfterIncludes(Lb.isFragment ? "fragment" : "vertex", bb, Lb.defines));
+         const Vb = function(bb, Lb, Qb) {
+           let Yb = function(bb, Lb) {
+             if (Lb.processor?.noPrecision) return bb;
+             const Qb = Lb.shouldUseHighPrecisionShader; - 1 === bb.indexOf("precision highp float") ? bb = Qb ? "precision highp float;\n" + bb : "precision mediump float;\n" + bb : Qb || (bb = bb.replace("precision highp float", "precision mediump float"));
+             return bb
+           }(bb, Lb);
+           if (!Lb.processor) return Yb;
+           if (0 === Lb.processor.shaderLanguage && -1 !== Yb.indexOf("#version 3") && (Yb = Yb.replace("#version 300 es", ""), !Lb.processor.parseGLES3)) return Yb;
+           const Vb = Lb.defines,
+             Hb = Mb(Lb, Qb);
+           Lb.processor.preProcessor && (Yb = Lb.processor.preProcessor(Yb, Vb, Hb, Lb.isFragment, Lb.processingContext));
+           const Sb = {};
+           Yb = pb(Yb, Hb, Lb, Sb), Lb.processor.postProcessor && (Yb = Lb.processor.postProcessor(Yb, Vb, Lb.isFragment, Lb.processingContext, Qb ? {
+ ... (13 more added lines; see GitHub link above)
```

#### 42. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L477` → after: `L487-L510`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR487) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L487-L510)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L487-L510) · [Before (L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L477)

```diff
-       static MarkAsDirty(ss, Cs) {
+     }
+ 
+     function gb(bb) {
+       const Lb = /defined\((.+)\)/.exec(bb);
+       if (Lb && Lb.length) return new fb(Lb[1].trim(), "!" === bb[0]);
+       const Qb = ["==", "!=", ">=", "<=", "<", ">"];
+       let Yb = "",
+         Vb = 0;
+       for (Yb of Qb)
+         if (Vb = bb.indexOf(Yb), Vb > -1) break;
+       if (-1 === Vb) return new fb(bb);
+       const Hb = bb.substring(0, Vb).trim(),
+         Sb = bb.substring(Vb + Yb.length).trim();
+       return new Fb(Hb, Yb, Sb)
+     }
+ 
+ ... (8 more added lines; see GitHub link above)
```

#### 43. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L479-L507` → after: `L512-L518`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR512) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L512-L518)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L512-L518) · [Before (L479-L507)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L479-L507)

```diff
-           if (ts.sK)
-             for (const Cs of ts.sK) Cs._removeDrawWrapper(ss)
-       }
-       static PrepareDefines(ss, Cs, ts) {
-         if (!ts._arePrePassDirty) return;
-         const ks = Os._Configurations[ss];
-         if (!ks) return;
-         ts.PREPASS = !0;
-         let os = 0;
-         for (let Es = 0; Es < Os.GeometryTextureDescriptions.length; Es++) {
-           const ss = Os.GeometryTextureDescriptions[Es],
-             Cs = ss.define,
-             Ps = ss.defineIndex,
-             zs = ks.defines[Ps];
-           void 0 !== zs ? (ts[Cs] = !0, ts[Ps] = zs, os++) : (ts[Cs] = !1, delete ts[Ps])
-         }
- ... (13 more removed lines; see GitHub link above)
+           if ("||" !== Vb && "&&" !== Vb) Qb.push(Vb);
+           else if (Qb.length >= 2) {
+           let bb = Qb[Qb.length - 1],
+             Lb = Qb[Qb.length - 2];
+           Qb.length -= 2;
+           const Yb = "&&" == Vb ? new Ab : new mb;
+           "string" === typeof bb && (bb = bb.replace(Tb, "defined($1)")), "string" === typeof Lb && (Lb = Lb.replace(Tb, "defined($1)")), Yb.leftOperand = "string" === typeof Lb ? gb(Lb) : Lb, Yb.rightOperand = "string" === typeof bb ? gb(bb) : bb, Qb.push(Yb)
```

#### 44. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L509-L511` → after: `L520-L532`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L520-L532)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L520-L532) · [Before (L509-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L509-L511)

```diff
-         if (void 0 !== zs.defines.PREPASS_MESH_BLEND_TAG_INDEX) {
-           const ss = zs.meshBlendTagProvider ? Ps(ts, zs.meshBlendTagProvider) : ts.meshBlendingTag;
-           Cs.setInt("meshBlendTag", ss)
+         let Yb = Qb[Qb.length - 1];
+         return "string" === typeof Yb && (Yb = Yb.replace(Tb, "defined($1)")), "string" === typeof Yb ? gb(Yb) : Yb
+       }(Vb), Qb
+     }
+ 
+     function eb(bb, Lb, Qb, Vb) {
+       let Hb;
+       for (; Kb(bb, Qb, Vb);) {
+         Hb = bb.currentLine;
+         const Sb = Hb.substring(0, 5).toLowerCase();
+         if ("#else" === Sb) {
+           const Qb = new Yb;
+           return Lb.children.push(Qb), void Kb(bb, Qb, Vb)
```

#### 45. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L513-L522` → after: `L534-L536`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR534) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L534-L536)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L534-L536) · [Before (L513-L522)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L513-L522)

```diff
-         if (void 0 !== zs.defines.PREPASS_VELOCITY_INDEX || void 0 !== zs.defines.PREPASS_VELOCITY_LINEAR_INDEX) {
-           const ss = zs._currentWorldMatrices ?? (zs._currentWorldMatrices = {}),
-             os = zs._worldMatrixFrameIds ?? (zs._worldMatrixFrameIds = {});
-           if (ss[ts.uniqueId] || (ss[ts.uniqueId] = ks.clone(), zs.previousWorldMatrices[ts.uniqueId] = ks.clone()), os[ts.uniqueId] !== ps.frameId && (zs.previousWorldMatrices[ts.uniqueId].UW(ss[ts.uniqueId]), os[ts.uniqueId] = ps.frameId), ss[ts.uniqueId].UW(ks), -1 === zs.last … [truncated]
-             const ss = ts.skeleton;
-             if (!ss.isUsingTextureForMatrices || -1 === Cs.getUniformIndex("boneTextureInfo")) {
-               const ks = ss.getTransformMatrices(ts);
-               ks && (zs.previousBones[ts.uniqueId] || (zs.previousBones[ts.uniqueId] = ks.slice()), Cs.setMatrices("mPreviousBones", zs.previousBones[ts.uniqueId]), zs.previousBones[ts.uniqueId].set(ks))
-             }
-           }
+         if ("#elif" === Sb) {
+           const bb = Jb(Hb, 5);
+           Lb.children.push(bb), Qb = bb
```

#### 46. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L526-L754` → after: `L540-L572`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR540) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L540-L572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L540-L572) · [Before (L526-L754)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L526-L754)

```diff
-     Os.GeometryTextureDescriptions = [{
-       type: 0,
-       name: "IrradianceLegacy",
-       clearType: 0,
-       define: "PREPASS_IRRADIANCE_LEGACY",
-       defineIndex: "PREPASS_IRRADIANCE_LEGACY_INDEX"
-     }, {
-       type: 1,
-       name: "WorldPosition",
-       clearType: 0,
-       define: "PREPASS_POSITION",
-       defineIndex: "PREPASS_POSITION_INDEX"
-     }, {
-       type: 2,
-       name: "Velocity",
-       clearType: 0,
- ... (213 more removed lines; see GitHub link above)
+ 
+     function Kb(bb, Lb, Qb) {
+       for (; bb.canRead;) {
+         bb.lineIndex++;
+         const Vb = bb.currentLine;
+         if (Vb.indexOf("#") >= 0) {
+           const Yb = sb.exec(Vb);
+           if (Yb && Yb.length) {
+             switch (Yb[0]) {
+               case "#ifdef": {
+                 const Yb = new Hb;
+                 Lb.children.push(Yb);
+                 const Sb = Jb(Vb, 6);
+                 Yb.children.push(Sb), eb(bb, Yb, Sb, Qb);
+                 break
+               }
+ ... (17 more added lines; see GitHub link above)
```

#### 47. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L758` → after: `L575`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR575) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L575) · [Before (L758)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L758)

```diff
-             break
+             continue
```

#### 48. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L761-L817` → after: `L578-L581`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR578) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L578-L581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L578-L581) · [Before (L761-L817)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L761-L817)

```diff
-       }
-       _collectPointNames(ss, Cs) {
-         if (Cs)
-           for (const ts in Cs) this._codeInjectionPoints[ss] || (this._codeInjectionPoints[ss] = {}), this._codeInjectionPoints[ss][ts] = !0
-       }
-       _injectCustomCode(ss, Cs) {
-         return (ts, ks) => {
-           Cs && (ks = Cs(ts, ks)), this._uboDeclaration && (ks = ks.replace("#define ADDITIONAL_UBO_DECLARATION", this._uboDeclaration)), this._vertexDeclaration && (ks = ks.replace("#define ADDITIONAL_VERTEX_DECLARATION", this._vertexDeclaration)), this._fragmentDeclaration && ( … [truncated]
-           const os = this._codeInjectionPoints?.[ts];
-           if (!os) return ks;
-           let zs = null;
-           for (let Cs in os) {
-             let os = "";
-             for (const ks of this._activePlugins) {
-               const Os = this._material.shaderLanguage;
-               let hs = ks.getCustomCode(ts, Os)?.[Cs];
- ... (41 more removed lines; see GitHub link above)
+         const Sb = new Yb;
+         if (Sb.line = Vb, Lb.children.push(Sb), "#" === Vb[0] && "d" === Vb[1]) {
+           const bb = Vb.replace(";", "").split(" ");
+           Sb.additionalDefineKey = bb[1], 3 === bb.length && (Sb.additionalDefineValue = bb[2])
```

#### 49. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L823-L827` → after: `L587-L590`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR587) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L587-L590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L587-L590) · [Before (L823-L827)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L823-L827)

```diff
-     function hs(ss, Cs) {
-       return ss.replace(/\$(\d+)/g, ((ss, ts) => {
-         const ks = Number(ts);
-         return ks < Cs.length ? Cs[ks] : ""
-       }))
+     function pb(bb, Lb, Qb, Hb) {
+       const Sb = new Yb,
+         rb = new Vb;
+       return rb.lineIndex = -1, rb.lines = bb.split("\n"), Kb(rb, Sb, Hb), Sb.process(Lb, Qb, Hb)
```

#### 50. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L972-L985` → after: `L593-L598`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR593) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L593-L598)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L593-L598) · [Before (L972-L985)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L972-L985)

```diff
-     function fs() {
-       qs || (qs = !0, (0, xs.g)("BABYLON.MaterialPluginBase", Ds))
-     }
-   },
-   43830: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => ks
-     });
-     class ks {
-       constructor() {
-         this.previousWorldMatrices = {}, this.previousBones = {}
-       }
-       static AddUniforms(ss) {
-         ss.push("previousWorld", "previousViewProjection", "mPreviousBones")
+     function Mb(bb, Lb) {
+       const Qb = bb.defines,
+         Yb = {};
+       for (const Vb of Qb) {
+         const bb = Vb.replace("#define", "").replace(";", "").trim().split(" ");
+         Yb[bb[0]] = bb.length > 1 ? bb[1] : ""
```

#### 51. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L987-L992` → after: `L600-L642`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR600) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L600-L642)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L600-L642) · [Before (L987-L992)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L987-L992)

```diff
-       static AddSamplers(ss) {}
-       bindForSubMesh(ss, Cs, ts, ks, os) {
-         if (Cs.prePassRenderer && Cs.prePassRenderer.enabled && Cs.prePassRenderer.currentRTisSceneRT && (-1 !== Cs.prePassRenderer.getIndex(2) || -1 !== Cs.prePassRenderer.getIndex(11))) {
-           this.previousWorldMatrices[ts.uniqueId] || (this.previousWorldMatrices[ts.uniqueId] = ks.clone()), this.previousViewProjection || (this.previousViewProjection = Cs.getTransformMatrix().clone(), this.currentViewProjection = Cs.getTransformMatrix().clone());
-           const os = Cs.zH();
-           this.currentViewProjection.updateFlag !== Cs.getTransformMatrix().updateFlag ? (this._lastUpdateFrameId = os.frameId, this.previousViewProjection.UW(this.currentViewProjection), this.currentViewProjection.UW(Cs.getTransformMatrix())) : this._lastUpdateFrameId !== os.fra … [truncated]
+       return 0 === bb.processor?.shaderLanguage && (Yb.GL_ES = "true"), Yb.__VERSION__ = bb.version, Yb[bb.platformName] = "true", (0, Xb.m)(Yb, Lb?.isNDCHalfZRange, Lb?.Irb, Lb?.useExactSrgbConversions), Yb
+     }
+ 
+     function ob(bb, Lb, Qb) {
+       let Yb;
+       for (Nb.length = 0; null !== (Yb = kb.exec(bb));) Nb.push(Yb);
+       let Vb = [bb],
+         Hb = !1;
+       for (const rb of Nb) {
+         let bb = rb[1];
+         if (-1 !== bb.indexOf("__decl__") && (bb = bb.replace(ib, ""), Lb.supportsUniformBuffers && (bb = bb.replace("Vertex", "Ubo").replace("Fragment", "Ubo")), bb += "Declaration"), !Lb.includesShadersStore[bb]) {
+           const Yb = Lb.shadersRepository + "ShadersInclude/" + bb + ".fx";
+           return void jb.loadFile(Yb, (Yb => {
+             Lb.includesShadersStore[bb] = Yb, ob(Vb.join(""), Lb, Qb)
+           }))
+         } {
+ ... (27 more added lines; see GitHub link above)
```

#### 52. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L996-L1002` → after: `L649-L651`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR649) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L649-L651)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L649-L651) · [Before (L996-L1002)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L996-L1002)

```diff
-   },
-   43938: (ss, Cs, ts) => {
-     function ks(ss) {
-       return class extends ss {
-         constructor() {
-           super(...arguments), this.PREPASS = !1, this.PREPASS_COLOR = !1, this.PREPASS_COLOR_INDEX = -1, this.PREPASS_IRRADIANCE_LEGACY = !1, this.PREPASS_IRRADIANCE_LEGACY_INDEX = -1, this.PREPASS_IRRADIANCE = !1, this.PREPASS_IRRADIANCE_INDEX = -1, this.PREPASS_ALBEDO = !1, th … [truncated]
-         }
+     const jb = {
+       loadFile: (bb, Lb, Qb, Yb, Vb, Hb) => {
+         throw (0, wb.h)("FileTools")
```

#### 53. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1016` → after: `L655`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR655) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L655)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L655) · [Before (L1016)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L1016)

```diff
-   43826: (ss, Cs, ts) => {
+   44060: (bb, Lb, Qb) => {
```

#### 54. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1019` → after: `L658-L661`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR658) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L658-L661)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L658-L661) · [Before (L1019)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L1019)

```diff
-       g: () => Ks
+       i: () => Hb,
+       m: () => rb,
+       q: () => Sb,
+       s: () => fb
```

#### 55. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1021-L1054` → after: `L663-L680`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR663) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L663-L680)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L663-L680) · [Before (L1021-L1054)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L1021-L1054)

```diff
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(43692),
-       Ps = ts(43680),
-       Os = ts(40282),
-       zs = ts(43716),
-       hs = ts(43830),
-       ps = ts(43834),
-       xs = ts(43697),
-       Ds = ts(43845),
-       qs = ts(43838),
-       fs = ts(43895),
-       Hs = ts(43886),
-       Ts = ts(43900),
-       Ms = ts(43905),
-       ws = ts(43883),
- ... (18 more removed lines; see GitHub link above)
+     var Yb = Qb(44066);
+     const Vb = {};
+ 
+     function Hb(bb, Lb) {
+       return (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "") + (Lb ? Lb + "\n" : "") + bb
+     }
+ 
+     function Sb(bb, Lb, Qb, Hb, Sb, rb, fb) {
+       const mb = fb || Vb.loadFile;
+       if (!mb) throw (0, Yb.h)("FileTools");
+       return mb(bb, Lb, Qb, Hb, Sb, rb)
+     }
+ 
+     function rb(bb, Lb, Qb, Yb) {
+       if (bb) return Lb ? bb.IS_NDC_HALF_ZRANGE = "" : delete bb.IS_NDC_HALF_ZRANGE, Qb ? bb.USE_REVERSE_DEPTHBUFFER = "" : delete bb.USE_REVERSE_DEPTHBUFFER, void(Yb ? bb.USE_EXACT_SRGB_CONVERSIONS = "" : delete bb.USE_EXACT_SRGB_CONVERSIONS);
+       {
+ ... (2 more added lines; see GitHub link above)
```

#### 56. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1057-L1428` → after: `L683-L928`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR683) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L683-L928)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L683-L928) · [Before (L1057-L1428)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L1057-L1428)

```diff
-     class cs extends((0, Vs.c)(fs.b)) {}
-     let Ks = (() => {
-         var ss, Cs, ps, qs, vs, ls, Vs, Gs, as, Bs, Ks, Rs, Ls, gs, Us, ys, Ws, is, rs, Zs, Qs, Is, Ys, ds, es, Ns, ms, sC, CC, tC, kC, oC, EC;
-         let PC, OC, zC, hC, pC, xC, DC, qC, fC, HC, TC, MC, wC, XC, AC, SC, uC, nC, vC, lC, VC, GC, aC, FC, BC, bC, cC, KC, RC, LC, gC, UC, yC, WC, iC, rC, ZC, QC, JC, IC, YC, dC, eC, NC, mC, jC, st, Ct, tt, kt, ot, Et, Pt, Ot, zt, ht, pt, xt, Dt, qt, ft, Ht, Tt, Mt, wt, Xt, At,  … [truncated]
-           Ft = [],
-           Bt = [],
-           bt = [],
-           ct = [],
-           Kt = [],
-           Rt = [],
-           Lt = [],
-           gt = [],
-           Ut = [],
-           yt = [],
-           Wt = [],
-           it = [],
- ... (356 more removed lines; see GitHub link above)
+ 
+     function fb(bb, Lb) {
+       let Qb = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
+         Yb = arguments.length > 3 ? arguments[3] : void 0;
+       switch (bb) {
+         case 3: {
+           const bb = new Int8Array(Lb);
+           return Yb && bb.set(new Int8Array(Yb)), bb
+         }
+         case 0: {
+           const bb = new Uint8Array(Lb);
+           return Yb && bb.set(new Uint8Array(Yb)), bb
+         }
+         case 4: {
+           const bb = "number" !== typeof Lb ? new Int16Array(Lb) : new Int16Array(Qb ? Lb / 2 : Lb);
+           return Yb && bb.set(new Int16Array(Yb)), bb
+ ... (230 more added lines; see GitHub link above)
```

#### 57. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1430-L1549` → after: `L930-L1013`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR930) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L930-L1013)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L930-L1013) · [Before (L1430-L1549)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L1430-L1549)

```diff
-           isReadyForSubMesh(Cs, ts) {
-             let ks = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-             this._uniformBufferLayoutBuilt || this.buildUniformLayout();
-             const os = ts._drawWrapper;
-             if (os.effect && this.isFrozen && os._wasPreviouslyReady && os._wasPreviouslyUsingInstances === ks) return !0;
-             ts.materialDefines || (this._callbackPluginEventGeneric(4, this._eventInfo), ts.materialDefines = new bs(this._eventInfo.defineNames));
-             const Es = this.JY(),
-               Ps = ts.materialDefines;
-             if (this._isReadyForSubMesh(ts)) return !0;
-             const Os = Es.zH();
-             if (Ps._needNormals = (0, As.R)(Es, Cs, Ps, !0, this._maxSimultaneousLights, this._disableLighting), !(0, As.c)(Es, Cs, this._maxSimultaneousLights, this._disableLighting)) return !1;
-             (0, As._)(Es, Ps);
-             const ps = this.needAlphaBlendingForMesh(Cs) && this.JY().useOrderIndependentTransparency;
-             if ((0, As.cb)(Es, Ps, this.canRenderToMRT && !ps), (0, As.$)(Es, Ps, ps), ns.e.PrepareDefines(Os.currentRenderPassId, Cs, Ps), Ps._areTexturesDirty) {
-               this._eventInfo.hasRenderTargetTextures = !1, this._callbackPluginEventHasRenderTargetTextures(this._eventInfo), this._cacheHasRenderTargetTextures = this._eventInfo.hasRenderTargetTextures, Ps._needUVs = !1;
-               for (let ss = 1; ss <= 6; ++ss) Ps["MAINUV" + ss] = !1;
- ... (104 more removed lines; see GitHub link above)
+         };
+         if (Fb?._features.forceBitmapOverHTMLImageElement) return Pb(Hb, (Yb => {
+           Fb.createImageBitmap(new Blob([Yb], {
+             type: rb
+           }), {
+             premultiplyAlpha: "none",
+             colorSpaceConversion: "none",
+             ...Ab
+           }).then((bb => {
+             Lb(bb), wb && URL.revokeObjectURL(Hb)
+           })).catch((Lb => {
+             Qb && Qb("Error while trying to load image: " + bb, Lb)
+           }))
+         }), void 0, Vb || void 0, !0, ((bb, Lb) => {
+           Xb(Lb)
+         })), null;
+ ... (68 more added lines; see GitHub link above)
```

#### 58. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1557-L1585` → after: `L1016-L1097`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1016) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1016-L1097)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1016-L1097) · [Before (L1557-L1585)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L1557-L1585)

```diff
-           bindForSubMesh(Cs, ts, ks) {
-             const os = this.JY(),
-               Es = ks.materialDefines;
-             if (!Es) return;
-             const zs = ks.effect;
-             if (!zs) return;
-             this._activeEffect = zs, ts.getMeshUniformBuffer().bindToEffect(zs, "Mesh"), ts.transferToEffect(Cs), this._uniformBuffer.bindToEffect(zs, "Material"), this.prePassConfiguration.bindForSubMesh(this._activeEffect, os, ts, Cs, this.isFrozen), ns.e.Bind(os.zH().currentRe … [truncated]
-             const hs = os.activeCamera;
-             hs ? this._uniformBuffer.updateFloat4("cameraInfo", hs.minZ, hs.maxZ, 0, 0) : this._uniformBuffer.updateFloat4("cameraInfo", 0, 0, 0, 0);
-             const ps = this.textureRepetitionHexTilingParams;
-             this._uniformBuffer.updateFloat4("vTextureRepetitionHexTilingParams", ps[0], ps[1], ps[2], ps[3]), this._eventInfo.subMesh = ks, this._callbackPluginEventHardBindForSubMesh(this._eventInfo), Es.OBJECTSPACE_NORMALMAP && (Cs.toNormalMatrix(this._normalMatrix), this.bind … [truncated]
-             const xs = this._mustRebind(os, zs, ks, ts.visibility),
-               Ds = os.zH()._features.needToAlwaysBindUniformBuffers;
-             (0, As.d)(ts, zs), this._vertexPullingMetadata && (0, Xs.d)(zs, this._vertexPullingMetadata);
-             const qs = this._uniformBuffer;
-             if (xs) {
- ... (13 more removed lines; see GitHub link above)
+           zb()
+         }
+         return Tb
+       },
+       zb = (bb, Lb, Qb, Yb, Vb) => {
+         const Sb = new FileReader,
+           rb = {
+             onCompleteObservable: new Hb.c,
+             abort: () => Sb.abort()
+           };
+         return Sb.onloadend = () => rb.onCompleteObservable.notifyObservers(rb), Vb && (Sb.onerror = () => {
+           Vb(new ab(`Unable to read ${bb.name}`, bb))
+         }), Sb.onload = bb => {
+           Lb(bb.target.result)
+         }, Qb && (Sb.onprogress = Qb), Yb ? Sb.readAsArrayBuffer(bb) : Sb.readAsText(bb), rb
+       },
+ ... (66 more added lines; see GitHub link above)
```

#### 59. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L1588-L2674` → after: `L1122-L1235`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1122) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1122-L1235)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1122-L1235) · [Before (L1588-L2674)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L1588-L2674)

```diff
-                 this.pointsCloud && qs.updateFloat("pointSize", this.pointSize), qs.updateColor4("vSpecularColor", this.specularColor, this.specularPower), qs.updateColor3("vEmissiveColor", ss.EmissiveTextureEnabled ? this.emissiveColor : Os.c.BlackReadOnly), qs.updateColor4("vDi … [truncated]
-               }
-               os.texturesEnabled && (this._diffuseTexture && ss.DiffuseTextureEnabled && zs.setTexture("diffuseSampler", this._diffuseTexture), this._ambientTexture && ss.AmbientTextureEnabled && zs.setTexture("ambientSampler", this._ambientTexture), this._opacityTexture && ss.Op … [truncated]
-             } else Ds && (this._needToBindSceneUbo = !0);
-             !xs && this.isFrozen && !Ds || !os.lightsEnabled || this._disableLighting || (0, As.m)(os, ts, zs, Es, this._maxSimultaneousLights), !xs && this.isFrozen || ((os.fogEnabled && ts.applyFog && os.fogMode !== Ps.h.FOGMODE_NONE || this._reflectionTexture || this._refracti … [truncated]
-           }
-           _canBindRunFollower(Cs, ts, ks, os, Es) {
-             const Ps = Cs.prePassRenderer;
-             return this.isFrozen && this._storeEffectOnSubMeshes && this._uniformBufferLayoutBuilt && !this._needToBindSceneUbo && this.isReadyForSubMesh === ss.prototype.isReadyForSubMesh && this.bindForSubMesh === ss.prototype.bindForSubMesh && this._mustRebind === fs.b.prototy … [truncated]
-           }
-           _bindRunFollower(ss, Cs, ts, ks) {
-             this._activeEffect = ks, Cs.getMeshUniformBuffer().bindToEffect(ks, "Mesh"), Cs.transferToEffect(ss);
-             const os = this._uniformBuffer;
-             os.bindToEffect(ks, "Material");
-             const Es = this._scene.activeCamera;
-             Es ? os.updateFloat4("cameraInfo", Es.minZ, Es.maxZ, 0, 0) : os.updateFloat4("cameraInfo", 0, 0, 0, 0);
- ... (1071 more removed lines; see GitHub link above)
+               };
+             ab(0)
+           };
+         if (Sb && Sb.enableSceneOffline && !bb.startsWith("blob:")) {
+           const Yb = bb => {
+               bb && bb.status > 400 ? fb && fb(bb) : Tb()
+             },
+             Vb = () => {
+               Sb && Sb.loadFile(lb.BaseUrl + bb, (bb => {
+                 !Xb && Lb && Lb(bb), Gb.onCompleteObservable.notifyObservers(Gb)
+               }), Qb ? bb => {
+                 !Xb && Qb && Qb(bb)
+               } : void 0, Yb, rb)
+             };
+           Sb.open(Vb, Yb)
+         } else Tb();
+ ... (98 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2677` → after: `L1238`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1238) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1238) · [Before (L2677)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L2677)

```diff
-       Rs || (Rs = !0, (0, xs.i)(), (0, Gs.g)("BABYLON.StandardMaterial", Ks), Ps.h.DefaultMaterialFactory = ss => new Ks("default material", ss))
+       Eb || (Eb = !0, Ib(Mb, ob, lb, Kb, eb, Pb, xb, zb, gb, Nb), Ab.e.loadFile = Pb, Ab.e.loadImage = xb, Fb.o.loadFile = Pb)
```

#### 61. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2681-L2686` → after: `L1241-L1267`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1241) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1241-L1267)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1241-L1267) · [Before (L2681-L2686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L2681-L2686)

```diff
-   43934: (ss, Cs, ts) => {
-     function ks(ss) {
-       return class extends ss {
-         constructor() {
-           super(...arguments), this.MAINUV1 = !1, this.MAINUV2 = !1, this.MAINUV3 = !1, this.MAINUV4 = !1, this.MAINUV5 = !1, this.MAINUV6 = !1, this.UV1 = !1, this.UV2 = !1, this.UV3 = !1, this.UV4 = !1, this.UV5 = !1, this.UV6 = !1
-         }
+   44260: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       c: () => rb,
+       g: () => Hb,
+       j: () => Sb
+     });
+     let Yb = null;
+ 
+     function Vb() {
+       if (Yb) return Yb;
+       const bb = new ArrayBuffer(4),
+         Lb = new Float32Array(bb),
+         Qb = new Uint32Array(bb),
+         Vb = new Uint32Array(512),
+         Hb = new Uint32Array(512);
+       for (let Yb = 0; Yb < 256; ++Yb) {
+ ... (11 more added lines; see GitHub link above)
```

#### 62. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2690-L2691` → after: `L1302-L1323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1302) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1302-L1323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1302-L1323) · [Before (L2690-L2691)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L2690-L2691)

```diff
-       b: () => ks
-     })
+       e: () => Hb,
+       h: () => Vb,
+       i: () => Yb
+     });
+     const Yb = bb => {
+         const Lb = ArrayBuffer.isView(bb) ? new Uint8Array(bb.buffer, bb.byteOffset, bb.byteLength) : new Uint8Array(bb);
+         return "function" === typeof Lb.toBase64 ? Lb.toBase64() : function(bb) {
+           const Lb = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
+           let Qb, Yb, Vb, Hb, Sb, rb, fb, mb = "",
+             Ab = 0;
+           for (; Ab < bb.length;) Qb = bb[Ab++], Yb = Ab < bb.length ? bb[Ab++] : Number.NaN, Vb = Ab < bb.length ? bb[Ab++] : Number.NaN, Hb = Qb >> 2, Sb = (3 & Qb) << 4 | Yb >> 4, rb = (15 & Yb) << 2 | Vb >> 6, fb = 63 & Vb, isNaN(Yb) ? rb = fb = 64 : isNaN(Vb) && (fb = 64), m … [truncated]
+           return mb
+         }(Lb)
+       },
+       Vb = bb => atob(bb),
+       Hb = bb => "function" === typeof Uint8Array.fromBase64 ? Uint8Array.fromBase64(bb).buffer : function(bb) {
+ ... (6 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2693` → after: `L1325`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1325) · [Before (L2693)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L2693)

```diff
-   43921: (ss, Cs, ts) => {
+   44076: (bb, Lb, Qb) => {
```

#### 64. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2695` → after: `L1327-L1328`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1327) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1327-L1328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1327-L1328) · [Before (L2695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L2695)

```diff
-       d: () => ks
+       d: () => Vb,
+       f: () => Sb
```

#### 65. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2698-L2707` → after: `L1332-L1345`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1332) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1332-L1345)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1332-L1345) · [Before (L2698-L2707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L2698-L2707)

```diff
-       constructor(ss, Cs) {
-         this._webGL = {
-           load: ss,
-           loaded: !1,
-           loadPromise: null
-         }, this._webGPU = {
-           load: Cs,
-           loaded: !1,
-           loadPromise: null
-         }
+       static SetImmediate(bb) {
+         0 === Yb.length && setTimeout((() => {
+           const bb = Yb;
+           Yb = [];
+           for (const Lb of bb) Lb()
+         }), 1), Yb.push(bb)
+       }
+     }
+ 
+     function Hb(bb, Lb, Qb) {
+       try {
+         if (bb()) return Lb(), !0
+       } catch (Yb) {
+         return Qb?.(Yb), !0
```

#### 66. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2709-L2712` → after: `L1347-L1401`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1347) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1347-L1401)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1347-L1401) · [Before (L2709-L2712)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L2709-L2712)

```diff
-       getLoadCallback(ss) {
-         const Cs = 1 === ss ? this._webGPU : this._webGL;
-         return Cs.loaded ? void 0 : async () => {
-           await this._loadAsync(Cs)
+       return !1
+     }
+     const Sb = function(bb, Lb, Qb) {
+       let Yb = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 16,
+         Vb = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 3e4,
+         Sb = arguments.length > 6 ? arguments[6] : void 0;
+       if ((!(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5]) && Hb(bb, Lb, Qb)) return null;
+       const rb = setInterval((() => {
+         Hb(bb, Lb, Qb) ? clearInterval(rb) : (Vb -= Yb, Vb < 0 && (clearInterval(rb), Qb?.(new Error("Operation timed out after maximum retries. " + (Sb || "")), !0)))
+       }), Yb);
+       return () => clearInterval(rb)
+     }
+   },
+   44234: (bb, Lb, Qb) => {
+     Qb.d(Lb, {
+       e: () => Yb
+ ... (39 more added lines; see GitHub link above)
```

#### 67. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2715-L2724` → after: `L1404-L1416`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1404) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1404-L1416)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1404-L1416) · [Before (L2715-L2724)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L2715-L2724)

```diff
-       async _loadAsync(ss) {
-         if (ss.loaded) return;
-         let Cs = ss.loadPromise;
-         const ts = null === Cs;
-         ts && (Cs = Promise.all(ss.load()), ss.loadPromise = Cs);
-         let ks = !1;
-         try {
-           await Cs, ks = !0
-         } finally {
-           ts && this._completeLoad(ss, ks)
+       static async FetchAsync(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
+         const Qb = Lb.method ?? "GET";
+         if ("undefined" !== typeof fetch) {
+           const {
+             url: Vb,
+             headers: Hb
+           } = Yb._CollectCustomizations(Yb._CleanUrl(bb), Lb.headers ?? {});
+           return await fetch(Vb, {
+             method: Qb,
+             headers: Hb,
+             body: Lb.body ?? void 0
+           })
```

#### 68. `bundles/bloxd.io/chunks/js/322.js` (Changed code · before: `L2727-L2728` → after: `L1504-L1505`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239cR1504) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-e4f17b7badd776000c6bb4aa88abfa37513a6b23f792cf0db9e37d4744df239c) · [After (L1504-L1505)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/322.js#L1504-L1505) · [Before (L2727-L2728)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/322.js#L2727-L2728)

```diff
-       _completeLoad(ss, Cs) {
-         ss.loaded = Cs, ss.loadPromise = null
+       getResponseHeader(bb) {
+         return this._xhr.getResponseHeader(bb)
```

## `bloxd.io` · `bundles/bloxd.io/chunks/js/323.js` (g2svyd.62c6887b → c6caxy.bad429cd)

- **File**: `bundles/bloxd.io/chunks/js/323.js` (105 changed item(s) total)
- **GitHub File Diff**: [View file diff on GitHub](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3)

#### 1. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L4` → after: `L4`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R4) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L4) · [Before (L4)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L4)

```diff
-   43856: (ss, Cs, ts) => {
+   44297: (bb, Lb, Qb) => {
```

#### 2. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L6` → after: `L6`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R6) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L6) · [Before (L6)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L6)

```diff
-       e: () => ks
+       b: () => Hb
```

#### 3. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L9-L12` → after: `L11-L22`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R11) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L11-L22)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L11-L22) · [Before (L9-L12)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L9-L12)

```diff
-       constructor(ss, Cs, ts) {
-         this.bu = ss, this.bv = Cs, this.distance = ts, this.faceId = 0, this.subMeshId = 0, this._internalSubMeshId = 0
-       }
-     }
+       static Instantiate(bb) {
+         if (this.RegisteredExternalClasses && this.RegisteredExternalClasses[bb]) return this.RegisteredExternalClasses[bb];
+         const Lb = (0, Vb.c)(bb);
+         if (Lb) return Lb;
+         Yb.d.Warn(bb + " not found, you may have missed an import.");
+         const Qb = bb.split(".");
+         let Hb = "undefined" !== typeof window ? window : "undefined" !== typeof globalThis ? globalThis : this;
+         for (let Yb = 0, Vb = Qb.length; Yb < Vb; Yb++) Hb = Hb[Qb[Yb]];
+         return "function" !== typeof Hb ? null : Hb
+       }
+     }
+     Hb.RegisteredExternalClasses = {}
```

#### 4. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L14-L144` → after: `L24`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R24) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L24)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L24) · [Before (L14-L144)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L14-L144)

```diff
-   43863: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       c: () => Ps
-     });
-     var ks = ts(40182),
-       os = ts(40170),
-       Es = ts(40179);
-     class Ps {
-       constructor(ss, Cs, ts) {
-         this.vectors = (0, ks.b)(8, os.r.Zero), this.center = os.r.Zero(), this.centerWorld = os.r.Zero(), this.extendSize = os.r.Zero(), this.extendSizeWorld = os.r.Zero(), this.directions = (0, ks.b)(3, os.r.Zero), this.vectorsWorld = (0, ks.b)(8, os.r.Zero), this.minimumWorld  … [truncated]
-       }
-       reConstruct(ss, Cs, ts) {
-         const ks = ss.x,
-           Es = ss.y,
-           Ps = ss.z,
-           Os = Cs.x,
- ... (115 more removed lines; see GitHub link above)
+   44091: (bb, Lb, Qb) => {
```

#### 5. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L148-L150` → after: `L28`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R28) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L28)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L28) · [Before (L148-L150)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L148-L150)

```diff
-     var ks = ts(40182),
-       os = ts(40170),
-       Es = ts(43863);
+     var Yb = Qb(44044);
```

#### 6. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L152-L207` → after: `L30-L31`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R30) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L30-L31)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L30-L31) · [Before (L152-L207)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L152-L207)

```diff
-       constructor(ss, Cs, ts) {
-         this.center = os.r.Zero(), this.centerWorld = os.r.Zero(), this.minimum = os.r.Zero(), this.maximum = os.r.Zero(), this.reConstruct(ss, Cs, ts)
-       }
-       reConstruct(ss, Cs, ts) {
-         this.minimum.UW(ss), this.maximum.UW(Cs);
-         const ks = os.r.Distance(ss, Cs);
-         Cs.addToRef(ss, this.center).scaleInPlace(.5), this.radius = .5 * ks, this._update(ts || os.b.IdentityReadOnly)
-       }
-       scale(ss) {
-         const Cs = Ps._TmpVector3,
-           ts = this.maximum.subtractToRef(this.minimum, Cs[0]),
-           ks = ts.length();
-         ts.normalizeFromLength(ks);
-         const os = ks * ss,
-           Es = ts.scaleInPlace(.5 * os),
-           Os = this.center.subtractToRef(Es, Cs[1]),
- ... (40 more removed lines; see GitHub link above)
+       static get Now() {
+         return (0, Yb.g)() && window.performance && window.performance.now ? window.performance.now() : Date.now()
```

#### 7. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L296-L305` → after: `L35`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R35) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L35)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L35) · [Before (L296-L305)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L296-L305)

```diff
-   43883: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Es,
-       e: () => zs,
-       i: () => Os,
-       j: () => Ps
-     });
-     var ks = ts(43726),
-       os = ts(40170);
- 
+   44115: (bb, Lb, Qb) => {
```

#### 8. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L307` → after: `L37-L41`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R37) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L37-L41)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L37-L41) · [Before (L307)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L307)

```diff
-       -1 === ss.indexOf("vClipPlane") && ss.push("vClipPlane"), -1 === ss.indexOf("vClipPlane2") && ss.push("vClipPlane2"), -1 === ss.indexOf("vClipPlane3") && ss.push("vClipPlane3"), -1 === ss.indexOf("vClipPlane4") && ss.push("vClipPlane4"), -1 === ss.indexOf("vClipPlane5") &&  … [truncated]
+       let Lb = 1;
+       do {
+         Lb *= 2
+       } while (Lb < bb);
+       return Lb === bb
```

#### 9. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L311-L317` → after: `L45`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R45) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L45)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L45) · [Before (L311-L317)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L311-L317)

```diff
-       const ks = !!(ss.clipPlane ?? Cs.clipPlane),
-         os = !!(ss.clipPlane2 ?? Cs.clipPlane2),
-         Es = !!(ss.clipPlane3 ?? Cs.clipPlane3),
-         Ps = !!(ss.clipPlane4 ?? Cs.clipPlane4),
-         Os = !!(ss.clipPlane5 ?? Cs.clipPlane5),
-         zs = !!(ss.clipPlane6 ?? Cs.clipPlane6);
-       ks && ts.push("#define CLIPPLANE"), os && ts.push("#define CLIPPLANE2"), Es && ts.push("#define CLIPPLANE3"), Ps && ts.push("#define CLIPPLANE4"), Os && ts.push("#define CLIPPLANE5"), zs && ts.push("#define CLIPPLANE6")
+       return bb * (1 - Qb) + Lb * Qb
```

#### 10. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L320-L328` → after: `L48-L51`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R48) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L48-L51)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L48-L51) · [Before (L320-L328)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L320-L328)

```diff
-     function Os(ss, Cs, ts) {
-       let ks = !1;
-       const os = !!(ss.clipPlane ?? Cs.clipPlane),
-         Es = !!(ss.clipPlane2 ?? Cs.clipPlane2),
-         Ps = !!(ss.clipPlane3 ?? Cs.clipPlane3),
-         Os = !!(ss.clipPlane4 ?? Cs.clipPlane4),
-         zs = !!(ss.clipPlane5 ?? Cs.clipPlane5),
-         hs = !!(ss.clipPlane6 ?? Cs.clipPlane6);
-       return ts.CLIPPLANE !== os && (ts.CLIPPLANE = os, ks = !0), ts.CLIPPLANE2 !== Es && (ts.CLIPPLANE2 = Es, ks = !0), ts.CLIPPLANE3 !== Ps && (ts.CLIPPLANE3 = Ps, ks = !0), ts.CLIPPLANE4 !== Os && (ts.CLIPPLANE4 = Os, ks = !0), ts.CLIPPLANE5 !== zs && (ts.CLIPPLANE5 = zs, ks = … [truncated]
+     function Hb(bb) {
+       const Lb = Sb(bb),
+         Qb = rb(bb);
+       return Lb - bb > bb - Qb ? Qb : Lb
```

#### 11. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L331-L333` → after: `L54-L55`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R54) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L54-L55)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L54-L55) · [Before (L331-L333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L331-L333)

```diff
-     function zs(ss, Cs, ts) {
-       let ks = Cs.clipPlane ?? ts.clipPlane;
-       hs(ss, "vClipPlane", ks), ks = Cs.clipPlane2 ?? ts.clipPlane2, hs(ss, "vClipPlane2", ks), ks = Cs.clipPlane3 ?? ts.clipPlane3, hs(ss, "vClipPlane3", ks), ks = Cs.clipPlane4 ?? ts.clipPlane4, hs(ss, "vClipPlane4", ks), ks = Cs.clipPlane5 ?? ts.clipPlane5, hs(ss, "vClipPlane5 … [truncated]
+     function Sb(bb) {
+       return bb--, bb |= bb >> 1, bb |= bb >> 2, bb |= bb >> 4, bb |= bb >> 8, bb |= bb >> 16, ++bb
```

#### 12. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L336-L340` → after: `L58-L59`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R58) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L58-L59)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L58-L59) · [Before (L336-L340)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L336-L340)

```diff
-     function hs(ss, Cs, ts) {
-       if (ts) {
-         const Es = ks.c.JY()?.floatingOriginOffset || os.r.ZeroReadOnly;
-         ss.setFloat4(Cs, ts.normal.x, ts.normal.y, ts.normal.z, ts.d + os.r.Dot(ts.normal, Es))
-       }
+     function rb(bb) {
+       return bb |= bb >> 1, bb |= bb >> 2, bb |= bb >> 4, bb |= bb >> 8, (bb |= bb >> 16) - (bb >> 1)
```

#### 13. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L342-L387` → after: `L61-L72`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R61) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L61-L72)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L61-L72) · [Before (L342-L387)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L342-L387)

```diff
-   },
-   43900: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       b: () => ks
-     });
-     class ks {
-       constructor() {
-         this._defines = {}, this._currentRank = 32, this._maxRank = -1, this._mesh = null
-       }
-       unBindMesh() {
-         this._mesh = null
-       }
-       addFallback(ss, Cs) {
-         this._defines[ss] || (ss < this._currentRank && (this._currentRank = ss), ss > this._maxRank && (this._maxRank = ss), this._defines[ss] = new Array), this._defines[ss].push(Cs)
-       }
-       addCPUSkinningFallback(ss, Cs) {
- ... (30 more removed lines; see GitHub link above)
+ 
+     function fb(bb, Lb) {
+       let Qb;
+       switch (arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2) {
+         case 1:
+           Qb = rb(bb);
+           break;
+         case 2:
+           Qb = Hb(bb);
+           break;
+         default:
+           Qb = Sb(bb)
```

#### 14. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L393-L1557` → after: `L77-L82`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R77) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L77-L82)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L77-L82) · [Before (L393-L1557)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L393-L1557)

```diff
-       e: () => ws
-     });
-     var ks = ts(43585),
-       os = ts(43588),
-       Es = ts(43686),
-       Ps = ts(40199),
-       Os = ts(40194),
-       zs = ts(43852),
-       hs = ts(43710),
-       ps = ts(41872),
-       xs = ts(40841),
-       Ds = ts(43875),
-       qs = ts(43608);
-     let fs = (() => {
-       var ss;
-       let Cs, ts, Es, Ps, Os, zs, hs, ps, xs, Ds, fs, Hs, Ts = [];
- ... (1149 more removed lines; see GitHub link above)
+       d: () => rb,
+       g: () => fb,
+       i: () => Yb,
+       l: () => Vb,
+       n: () => Hb
+     })
```

#### 15. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1559` → after: `L84`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R84) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L84)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L84) · [Before (L1559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1559)

```diff
-   43886: (ss, Cs, ts) => {
+   44290: (bb, Lb, Qb) => {
```

#### 16. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1561` → after: `L86-L89`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R86) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L86-L89)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L86-L89) · [Before (L1561)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1561)

```diff
-       e: () => os
+       e: () => lb,
+       f: () => sb,
+       g: () => ib,
+       k: () => ab
```

#### 17. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1563` → after: `L91-L103`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R91) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L91-L103)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L91-L103) · [Before (L1563)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1563)

```diff
-     var ks = ts(43484);
+     var Yb, Vb = Qb(40655),
+       Hb = Qb(44044),
+       Sb = Qb(42366),
+       rb = Qb(42357),
+       fb = Qb(44091),
+       mb = Qb(44066),
+       Ab = Qb(44234),
+       Fb = Qb(40647),
+       wb = Qb(44226),
+       Xb = Qb(44076),
+       Gb = Qb(44297),
+       Tb = Qb(41507),
+       kb = Qb(44115);
```

#### 18. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1565-L1575` → after: `L105-L106`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R105) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L105-L106)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L105-L106) · [Before (L1565-L1575)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1565-L1575)

```diff
-       static get DiffuseTextureEnabled() {
-         return this._DiffuseTextureEnabled
-       }
-       static set DiffuseTextureEnabled(ss) {
-         this._DiffuseTextureEnabled !== ss && (this._DiffuseTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
-       }
-       static get BaseWeightTextureEnabled() {
-         return this._BaseWeightTextureEnabled
-       }
-       static set BaseWeightTextureEnabled(ss) {
-         this._BaseWeightTextureEnabled !== ss && (this._BaseWeightTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static get BaseUrl() {
+         return wb.e.BaseUrl
```

#### 19. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1577-L1578` → after: `L108-L109`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R108) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L108-L109)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L108-L109) · [Before (L1577-L1578)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1577-L1578)

```diff
-       static get BaseDiffuseRoughnessTextureEnabled() {
-         return this._BaseDiffuseRoughnessTextureEnabled
+       static set BaseUrl(bb) {
+         wb.e.BaseUrl = bb
```

#### 20. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1580-L1581` → after: `L111-L112`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R111) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L111-L112)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L111-L112) · [Before (L1580-L1581)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1580-L1581)

```diff
-       static set BaseDiffuseRoughnessTextureEnabled(ss) {
-         this._BaseDiffuseRoughnessTextureEnabled !== ss && (this._BaseDiffuseRoughnessTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static get CleanUrl() {
+         return wb.e.CleanUrl
```

#### 21. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1583-L1584` → after: `L114-L115`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R114) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L114-L115)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L114-L115) · [Before (L1583-L1584)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1583-L1584)

```diff
-       static get DetailTextureEnabled() {
-         return this._DetailTextureEnabled
+       static set CleanUrl(bb) {
+         wb.e.CleanUrl = bb
```

#### 22. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1586-L1587` → after: `L117-L118`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R117) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L117-L118)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L117-L118) · [Before (L1586-L1587)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1586-L1587)

```diff
-       static set DetailTextureEnabled(ss) {
-         this._DetailTextureEnabled !== ss && (this._DetailTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static IsAbsoluteUrl(bb) {
+         return 0 === bb.indexOf("//") || -1 !== bb.indexOf("://") && (-1 !== bb.indexOf(".") && (-1 !== bb.indexOf("/") && (!(bb.indexOf(":") > bb.indexOf("/")) && (bb.indexOf("://") < bb.indexOf(".") || (0 === bb.indexOf("data:") || 0 === bb.indexOf("blob:"))))))
```

#### 23. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1589-L1590` → after: `L120-L121`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R120) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L120-L121)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L120-L121) · [Before (L1589-L1590)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1589-L1590)

```diff
-       static get DecalMapEnabled() {
-         return this._DecalMapEnabled
+       static set ScriptBaseUrl(bb) {
+         wb.e.ScriptBaseUrl = bb
```

#### 24. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1592-L1593` → after: `L123-L124`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R123) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L123-L124)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L123-L124) · [Before (L1592-L1593)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1592-L1593)

```diff
-       static set DecalMapEnabled(ss) {
-         this._DecalMapEnabled !== ss && (this._DecalMapEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static get ScriptBaseUrl() {
+         return wb.e.ScriptBaseUrl
```

#### 25. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1595-L1596` → after: `L126-L127`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R126) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L126-L127)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L126-L127) · [Before (L1595-L1596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1595-L1596)

```diff
-       static get AmbientTextureEnabled() {
-         return this._AmbientTextureEnabled
+       static set CDNBaseUrl(bb) {
+         Yb.ScriptBaseUrl = bb, Yb.AssetBaseUrl = bb
```

#### 26. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1598-L1599` → after: `L129-L130`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R129) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L129-L130)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L129-L130) · [Before (L1598-L1599)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1598-L1599)

```diff
-       static set AmbientTextureEnabled(ss) {
-         this._AmbientTextureEnabled !== ss && (this._AmbientTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static set ScriptPreprocessUrl(bb) {
+         wb.e.ScriptPreprocessUrl = bb
```

#### 27. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1601-L1602` → after: `L132-L133`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R132) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L132-L133)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L132-L133) · [Before (L1601-L1602)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1601-L1602)

```diff
-       static get OpacityTextureEnabled() {
-         return this._OpacityTextureEnabled
+       static get ScriptPreprocessUrl() {
+         return wb.e.ScriptPreprocessUrl
```

#### 28. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1604-L1605` → after: `L135-L136`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R135) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L135-L136)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L135-L136) · [Before (L1604-L1605)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1604-L1605)

```diff
-       static set OpacityTextureEnabled(ss) {
-         this._OpacityTextureEnabled !== ss && (this._OpacityTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static get DefaultRetryStrategy() {
+         return wb.e.DefaultRetryStrategy
```

#### 29. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1607-L1608` → after: `L138-L139`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R138) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L138-L139)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L138-L139) · [Before (L1607-L1608)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1607-L1608)

```diff
-       static get ReflectionTextureEnabled() {
-         return this._ReflectionTextureEnabled
+       static set DefaultRetryStrategy(bb) {
+         wb.e.DefaultRetryStrategy = bb
```

#### 30. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1610-L1611` → after: `L141-L142`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R141) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L141-L142)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L141-L142) · [Before (L1610-L1611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1610-L1611)

```diff
-       static set ReflectionTextureEnabled(ss) {
-         this._ReflectionTextureEnabled !== ss && (this._ReflectionTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static get CorsBehavior() {
+         return wb.e.CorsBehavior
```

#### 31. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1613-L1614` → after: `L144-L145`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R144) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L144-L145)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L144-L145) · [Before (L1613-L1614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1613-L1614)

```diff
-       static get EmissiveTextureEnabled() {
-         return this._EmissiveTextureEnabled
+       static set CorsBehavior(bb) {
+         wb.e.CorsBehavior = bb
```

#### 32. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1616-L1617` → after: `L147-L148`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R147) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L147-L148)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L147-L148) · [Before (L1616-L1617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1616-L1617)

```diff
-       static set EmissiveTextureEnabled(ss) {
-         this._EmissiveTextureEnabled !== ss && (this._EmissiveTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static get UseFallbackTexture() {
+         return Fb.e.UseFallbackTexture
```

#### 33. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1619-L1620` → after: `L150-L151`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R150) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L150-L151)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L150-L151) · [Before (L1619-L1620)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1619-L1620)

```diff
-       static get SpecularTextureEnabled() {
-         return this._SpecularTextureEnabled
+       static set UseFallbackTexture(bb) {
+         Fb.e.UseFallbackTexture = bb
```

#### 34. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1622-L1623` → after: `L153-L154`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R153) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L153-L154)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L153-L154) · [Before (L1622-L1623)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1622-L1623)

```diff
-       static set SpecularTextureEnabled(ss) {
-         this._SpecularTextureEnabled !== ss && (this._SpecularTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static get RegisteredExternalClasses() {
+         return Gb.b.RegisteredExternalClasses
```

#### 35. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1625-L1626` → after: `L156-L157`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R156) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L156-L157)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L156-L157) · [Before (L1625-L1626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1625-L1626)

```diff
-       static get BumpTextureEnabled() {
-         return this._BumpTextureEnabled
+       static set RegisteredExternalClasses(bb) {
+         Gb.b.RegisteredExternalClasses = bb
```

#### 36. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1628-L1629` → after: `L159-L160`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R159) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L159-L160)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L159-L160) · [Before (L1628-L1629)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1628-L1629)

```diff
-       static set BumpTextureEnabled(ss) {
-         this._BumpTextureEnabled !== ss && (this._BumpTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static get fallbackTexture() {
+         return Fb.e.FallbackTexture
```

#### 37. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1631-L1632` → after: `L162-L163`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R162) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L162-L163)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L162-L163) · [Before (L1631-L1632)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1631-L1632)

```diff
-       static get LightmapTextureEnabled() {
-         return this._LightmapTextureEnabled
+       static set fallbackTexture(bb) {
+         Fb.e.FallbackTexture = bb
```

#### 38. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1634-L1635` → after: `L165-L167`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R165) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L165-L167)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L165-L167) · [Before (L1634-L1635)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1634-L1635)

```diff
-       static set LightmapTextureEnabled(ss) {
-         this._LightmapTextureEnabled !== ss && (this._LightmapTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static FetchToRef(bb, Lb, Qb, Yb, Vb, Hb) {
+         const Sb = 4 * ((Math.abs(bb) * Qb % Qb | 0) + (Math.abs(Lb) * Yb % Yb | 0) * Qb);
+         Hb.r = Vb[Sb] / 255, Hb.g = Vb[Sb + 1] / 255, Hb.b = Vb[Sb + 2] / 255, Hb.a = Vb[Sb + 3] / 255
```

#### 39. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1637-L1638` → after: `L169-L170`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R169) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L169-L170)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L169-L170) · [Before (L1637-L1638)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1637-L1638)

```diff
-       static get RefractionTextureEnabled() {
-         return this._RefractionTextureEnabled
+       static Mix(bb, Lb, Qb) {
+         return 0
```

#### 40. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1640-L1641` → after: `L172-L173`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R172) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L172-L173)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L172-L173) · [Before (L1640-L1641)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1640-L1641)

```diff
-       static set RefractionTextureEnabled(ss) {
-         this._RefractionTextureEnabled !== ss && (this._RefractionTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static Instantiate(bb) {
+         return Gb.b.Instantiate(bb)
```

#### 41. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1643-L1644` → after: `L175-L176`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R175) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L175-L176)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L175-L176) · [Before (L1643-L1644)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1643-L1644)

```diff
-       static get ColorGradingTextureEnabled() {
-         return this._ColorGradingTextureEnabled
+       static SetImmediate(bb) {
+         Xb.d.SetImmediate(bb)
```

#### 42. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1646-L1686` → after: `L178-L179`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R178) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L178-L179)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L178-L179) · [Before (L1646-L1686)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1646-L1686)

```diff
-       static set ColorGradingTextureEnabled(ss) {
-         this._ColorGradingTextureEnabled !== ss && (this._ColorGradingTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
-       }
-       static get FresnelEnabled() {
-         return this._FresnelEnabled
-       }
-       static set FresnelEnabled(ss) {
-         this._FresnelEnabled !== ss && (this._FresnelEnabled = ss, ks.d.MarkAllMaterialsAsDirty(4))
-       }
-       static get ClearCoatTextureEnabled() {
-         return this._ClearCoatTextureEnabled
-       }
-       static set ClearCoatTextureEnabled(ss) {
-         this._ClearCoatTextureEnabled !== ss && (this._ClearCoatTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
-       }
-       static get ClearCoatBumpTextureEnabled() {
- ... (25 more removed lines; see GitHub link above)
+       static IsExponentOfTwo(bb) {
+         return !0
```

#### 43. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1688-L1689` → after: `L181-L182`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R181) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L181-L182)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L181-L182) · [Before (L1688-L1689)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1688-L1689)

```diff
-       static set ThicknessTextureEnabled(ss) {
-         this._ThicknessTextureEnabled !== ss && (this._ThicknessTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static FloatRound(bb) {
+         return Math.fround(bb)
```

#### 44. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1691-L1692` → after: `L184-L186`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R184) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L184-L186)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L184-L186) · [Before (L1691-L1692)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1691-L1692)

```diff
-       static get RefractionIntensityTextureEnabled() {
-         return this._ThicknessTextureEnabled
+       static GetFilename(bb) {
+         const Lb = bb.lastIndexOf("/");
+         return Lb < 0 ? bb : bb.substring(Lb + 1)
```

#### 45. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1694-L1695` → after: `L188-L191`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R188) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L188-L191)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L188-L191) · [Before (L1694-L1695)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1694-L1695)

```diff
-       static set RefractionIntensityTextureEnabled(ss) {
-         this._RefractionIntensityTextureEnabled !== ss && (this._RefractionIntensityTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static GetFolderPath(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
+         const Qb = bb.lastIndexOf("/");
+         return Qb < 0 ? Lb ? bb : "" : bb.substring(0, Qb + 1)
```

#### 46. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1697-L1698` → after: `L193-L194`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R193) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L193-L194)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L193-L194) · [Before (L1697-L1698)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1697-L1698)

```diff
-       static get TranslucencyIntensityTextureEnabled() {
-         return this._TranslucencyIntensityTextureEnabled
+       static ToDegrees(bb) {
+         return 180 * bb / Math.PI
```

#### 47. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1700-L1701` → after: `L196-L197`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R196) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L196-L197)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L196-L197) · [Before (L1700-L1701)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1700-L1701)

```diff
-       static set TranslucencyIntensityTextureEnabled(ss) {
-         this._TranslucencyIntensityTextureEnabled !== ss && (this._TranslucencyIntensityTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static ToRadians(bb) {
+         return bb * Math.PI / 180
```

#### 48. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1703-L1704` → after: `L199-L203`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R199) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L199-L203)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L199-L203) · [Before (L1703-L1704)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1703-L1704)

```diff
-       static get TranslucencyColorTextureEnabled() {
-         return this._TranslucencyColorTextureEnabled
+       static SmoothAngleChange(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : .9;
+         const Yb = this.ToRadians(bb),
+           Vb = this.ToRadians(Lb);
+         return this.ToDegrees(Math.atan2((1 - Qb) * Math.sin(Vb) + Qb * Math.sin(Yb), (1 - Qb) * Math.cos(Vb) + Qb * Math.cos(Yb)))
```

#### 49. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1706-L1707` → after: `L205-L206`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R205) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L205-L206)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L205-L206) · [Before (L1706-L1707)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1706-L1707)

```diff
-       static set TranslucencyColorTextureEnabled(ss) {
-         this._TranslucencyColorTextureEnabled !== ss && (this._TranslucencyColorTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static MakeArray(bb, Lb) {
+         return !0 === Lb || void 0 !== bb && null != bb ? Array.isArray(bb) ? bb : [bb] : null
```

#### 50. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1709-L1710` → after: `L208-L209`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R208) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L208-L209)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L208-L209) · [Before (L1709-L1710)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1709-L1710)

```diff
-       static get IridescenceTextureEnabled() {
-         return this._IridescenceTextureEnabled
+       static GetPointerPrefix(bb) {
+         return (0, Hb.g)() && !window.PointerEvent ? "mouse" : "pointer"
```

#### 51. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1712-L1713` → after: `L211-L212`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R211) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L211-L212)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L211-L212) · [Before (L1712-L1713)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1712-L1713)

```diff
-       static set IridescenceTextureEnabled(ss) {
-         this._IridescenceTextureEnabled !== ss && (this._IridescenceTextureEnabled = ss, ks.d.MarkAllMaterialsAsDirty(1))
+       static SetCorsBehavior(bb, Lb) {
+         (0, wb.t)(bb, Lb)
```

#### 52. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1715-L1759` → after: `L214-L215`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R214) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L214-L215)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L214-L215) · [Before (L1715-L1759)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1715-L1759)

```diff
-     }
-     os._DiffuseTextureEnabled = !0, os._BaseWeightTextureEnabled = !0, os._BaseDiffuseRoughnessTextureEnabled = !0, os._DetailTextureEnabled = !0, os._DecalMapEnabled = !0, os._AmbientTextureEnabled = !0, os._OpacityTextureEnabled = !0, os._ReflectionTextureEnabled = !0, os._Emis … [truncated]
-   },
-   43881: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       $: () => Zs,
-       B: () => as,
-       E: () => qs,
-       G: () => Ds,
-       J: () => is,
-       M: () => Ls,
-       O: () => Ks,
-       R: () => cs,
-       T: () => Xs,
-       W: () => Bs,
-       _: () => rs,
- ... (29 more removed lines; see GitHub link above)
+       static SetReferrerPolicyBehavior(bb, Lb) {
+         Lb.referrerPolicy = bb
```

#### 53. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1761-L1799` → after: `L217-L218`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R217) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L217-L218)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L217-L218) · [Before (L1761-L1799)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1761-L1799)

```diff
-     }
-     const hs = {
-         r: 0,
-         g: 0,
-         b: 0
-       },
-       ps = {
-         NUM_MORPH_INFLUENCERS: 0,
-         NORMAL: !1,
-         TANGENT: !1,
-         UV: !1,
-         UV2: !1,
-         COLOR: !1
-       };
- 
-     function xs(ss, Cs, ts) {
- ... (23 more removed lines; see GitHub link above)
+       static get PreprocessUrl() {
+         return wb.e.PreprocessUrl
```

#### 54. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1801-L1854` → after: `L220-L221`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R220) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L220-L221)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L220-L221) · [Before (L1801-L1854)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1801-L1854)

```diff
-     }
- 
-     function fs(ss) {
-       let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-       ss.push("world0"), ss.push("world1"), ss.push("world2"), ss.push("world3"), Cs && (ss.push("previousWorld0"), ss.push("previousWorld1"), ss.push("previousWorld2"), ss.push("previousWorld3"))
-     }
- 
-     function Hs(ss, Cs) {
-       const ts = ss.morphTargetManager;
-       ss && ts && Cs.setFloatArray("morphTargetInfluences", ts.influences)
-     }
- 
-     function Ts(ss, Cs) {
-       Cs.bindToEffect(ss, "Scene")
-     }
- 
- ... (38 more removed lines; see GitHub link above)
+       static set PreprocessUrl(bb) {
+         wb.e.PreprocessUrl = bb
```

#### 55. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1856-L1881` → after: `L223-L224`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R223) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L223-L224)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L223-L224) · [Before (L1856-L1881)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1856-L1881)

```diff
-     }
- 
-     function Xs(ss, Cs, ts) {
-       Cs._needUVs = !0, Cs[ts] = !0, ss.optimizeUVAllocation && ss.getTextureMatrix().isIdentityAs3x2() ? (Cs[ts + "DIRECTUV"] = ss.coordinatesIndex + 1, Cs["MAINUV" + (ss.coordinatesIndex + 1)] = !0) : Cs[ts + "DIRECTUV"] = 0
-     }
- 
-     function As(ss, Cs, ts) {
-       const ks = ss.getTextureMatrix();
-       Cs.Hks(ts + "Matrix", ks)
-     }
- 
-     function Ss(ss, Cs, ts) {
-       ts.BAKED_VERTEX_ANIMATION_TEXTURE && ts.INSTANCES && ss.push("bakedVertexAnimationSettingsInstanced")
-     }
- 
-     function us(ss, Cs, ts) {
- ... (10 more removed lines; see GitHub link above)
+       static LoadImage(bb, Lb, Qb, Yb, Vb, Hb) {
+         return (0, wb.n)(bb, Lb, Qb, Yb, Vb, Hb)
```

#### 56. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1883-L1896` → after: `L226-L227`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R226) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L226-L227)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L226-L227) · [Before (L1883-L1896)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1883-L1896)

```diff
-     }
- 
-     function ns(ss, Cs, ts, ks, os) {
-       let Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5];
-       ss._bindLight(Cs, ts, ks, os, Es)
-     }
-     const vs = 4,
-       ls = new WeakMap;
- 
-     function Vs(ss, Cs, ts, ks) {
-       let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4;
-       const Es = Math.min(Cs.lightSources.length, os);
-       for (let Ps = 0; Ps < Es; Ps++) {
-         ns(Cs.lightSources[Ps], Ps, ss, ts, "boolean" === typeof ks ? ks : ks.SPECULARTERM, Cs.receiveShadows)
+       static LoadFile(bb, Lb, Qb, Yb, Vb, Hb) {
+         return (0, wb.k)(bb, Lb, Qb, Yb, Vb, Hb)
```

#### 57. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1898-L1927` → after: `L229-L237`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R229) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L229-L237)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L229-L237) · [Before (L1898-L1927)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1898-L1927)

```diff
-     }
- 
-     function Gs(ss, Cs, ts, ks) {
-       ts.NUM_BONE_INFLUENCERS > 0 && (ks.addCPUSkinningFallback(0, Cs), ss.push("matricesIndices"), ss.push("matricesWeights"), ts.NUM_BONE_INFLUENCERS > 4 && (ss.push("matricesIndicesExtra"), ss.push("matricesWeightsExtra")))
-     }
- 
-     function as(ss, Cs) {
-       (Cs.INSTANCES || Cs.THIN_INSTANCES) && fs(ss, !!Cs.PREPASS_VELOCITY), Cs.INSTANCESCOLOR && ss.push("instanceColor")
-     }
- 
-     function Fs(ss, Cs) {
-       let ts = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 4,
-         ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
-         os = 0;
-       for (let Es = 0; Es < ts && ss["LIGHT" + Es]; Es++) Es > 0 && (os = ks + Es, Cs.addFallback(os, "LIGHT" + Es)), ss.SHADOWS || (ss["SHADOW" + Es] && Cs.addFallback(ks, "SHADOW" + Es), ss["SHADOWPCF" + Es] && Cs.addFallback(ks, "SHADOWPCF" + Es), ss["SHADOWPCSS" + Es] && Cs.a … [truncated]
-       return os
- ... (14 more removed lines; see GitHub link above)
+       static async LoadFileAsync(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         return await new Promise(((Qb, Yb) => {
+           (0, wb.k)(bb, (bb => {
+             Qb(bb)
+           }), void 0, void 0, Lb, ((bb, Lb) => {
+             Yb(Lb)
+           }))
+         }))
```

#### 58. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L1929-L2032` → after: `L239-L243`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R239) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L239-L243)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L239-L243) · [Before (L1929-L2032)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L1929-L2032)

```diff
-     }
- 
-     function bs(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
-       if (!ss.lightsEnabled || ks) return !0;
-       const os = Cs.lightSources,
-         Es = Math.min(os.length, ts);
-       for (let Ps = 0; Ps < Es; Ps++)
-         if (!os[Ps].areLightTexturesReady()) return !1;
-       return !0
-     }
- 
-     function cs(ss, Cs, ts, os) {
-       let Es = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 4,
-         Ps = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
-       if (!ts._areLightsDirty) return ts._needNormals;
- ... (88 more removed lines; see GitHub link above)
+       static GetAssetUrl(bb) {
+         if (!bb) return "";
+         if (Yb.AssetBaseUrl && bb.startsWith(Yb._DefaultAssetsUrl)) {
+           const Lb = Yb.AssetBaseUrl.endsWith("/") ? Yb.AssetBaseUrl.slice(0, -1) : Yb.AssetBaseUrl;
+           return bb.replace(Yb._DefaultAssetsUrl, Lb)
```

#### 59. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2035-L2048` → after: `L247-L269`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R247) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L247-L269)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L247-L269) · [Before (L2035-L2048)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2035-L2048)

```diff
-       ts.lightmapMode != Es.d.LIGHTMAP_DEFAULT ? (Os.lightmapMode = !0, os["LIGHTMAPEXCLUDED" + ks] = !0, os["LIGHTMAPNOSPECULAR" + ks] = ts.lightmapMode == Es.d.LIGHTMAP_SHADOWSONLY) : (os["LIGHTMAPEXCLUDED" + ks] = !1, os["LIGHTMAPNOSPECULAR" + ks] = !1)
-     }
- 
-     function Ls(ss, Cs, ts, ks, os) {
-       let Es = arguments.length > 5 && void 0 !== arguments[5] ? arguments[5] : null,
-         Os = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         zs = function(ss, Cs) {
-           let ts = !1;
-           if (ss.activeCamera) {
-             const ks = Cs.CAMERA_ORTHOGRAPHIC ? 1 : 0,
-               os = Cs.CAMERA_PERSPECTIVE ? 1 : 0,
-               Es = 1 === ss.activeCamera.mode ? 1 : 0,
-               Ps = 0 === ss.activeCamera.mode ? 1 : 0;
-             (ks ^ Es || os ^ Ps) && (Cs.CAMERA_ORTHOGRAPHIC = 1 === Es, Cs.CAMERA_PERSPECTIVE = 1 === Ps, ts = !0)
+       static GetBabylonScriptURL(bb, Lb) {
+         if (!bb) return "";
+         if (bb.startsWith(Yb._DefaultCdnUrl))
+           if (Yb.ScriptBaseUrl) {
+             const Lb = Yb.ScriptBaseUrl.endsWith("/") ? Yb.ScriptBaseUrl.slice(0, -1) : Yb.ScriptBaseUrl;
+             bb = bb.replace(Yb._DefaultCdnUrl, Lb)
+           } else if (Yb._CdnVersion) {
+           const Lb = `${Yb._DefaultCdnUrl}/v${Yb._CdnVersion}`;
+           bb.startsWith(Lb) || (bb = bb.replace(Yb._DefaultCdnUrl, Lb))
+         }
+         return bb = Yb.ScriptPreprocessUrl(bb), Lb && !Yb.IsAbsoluteUrl(bb) && (bb = Yb.GetAbsoluteUrl(bb)), bb
+       }
+       static LoadBabylonScript(bb, Lb, Qb, Vb) {
+         bb = Yb.GetBabylonScriptURL(bb), Yb.LoadScript(bb, Lb, Qb)
+       }
+       static async LoadBabylonScriptAsync(bb) {
+ ... (7 more added lines; see GitHub link above)
```

#### 60. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2050-L2081` → after: `L271-L275`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R271) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L271-L275)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L271-L275) · [Before (L2050-L2081)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2050-L2081)

```diff
-           return ts
-         }(ss, ks);
-       !1 !== Es && (zs = (0, Ps.i)(ts, ss, ks)), ks.DEPTHPREPASS !== !Cs.getColorWrite() && (ks.DEPTHPREPASS = !ks.DEPTHPREPASS, zs = !0), ks.INSTANCES !== os && (ks.INSTANCES = os, zs = !0), ks.THIN_INSTANCES !== Os && (ks.THIN_INSTANCES = Os, zs = !0), zs && ks.markAsUnprocesse … [truncated]
-     }
-     const gs = 40,
-       Us = 64,
-       ys = new WeakMap,
-       Ws = new WeakSet;
- 
-     function is(ss, Cs, ts, os) {
-       let Es = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
-         Ps = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-         Os = !(arguments.length > 6 && void 0 !== arguments[6]) || arguments[6];
-       if (!Cs._areAttributesDirty && Cs._needNormals === Cs._normals && Cs._needUVs === Cs._uvs) return !1;
-       Cs._normals = Cs._needNormals, Cs._uvs = Cs._needUVs, Cs.NORMAL = Cs._needNormals && ss.isVerticesDataPresent("normal"), Cs._needNormals && ss.isVerticesDataPresent("tangent") && (Cs.TANGENT = !0);
-       for (let ks = 1; ks <= 6; ++ks) Cs["UV" + ks] = !!Cs._needUVs && ss.isVerticesDataPresent(`uv${1===ks?"":ks}`);
- ... (16 more removed lines; see GitHub link above)
+           Yb.LoadFile(bb, (bb => {
+             try {
+               Function(bb).apply(null), Lb && Lb()
+             } catch (Yb) {
+               Qb && Qb("LoadScript Error", Yb)
```

#### 61. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2083-L2174` → after: `L277-L279`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R277) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L277-L279)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L277-L279) · [Before (L2083-L2174)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2083-L2174)

```diff
-             const Ps = !0 === Cs.MULTIVIEW,
-               Os = 2 * Cs.BonesPerMesh + (Ps ? 1 : 0);
-             if (ys.get(ss.skeleton) !== Os) {
-               ys.set(ss.skeleton, Os);
-               const ts = os.zH().getCaps().maxVertexUniformVectors;
-               if (ts && !Ws.has(ss.skeleton)) {
-                 const os = 4 * Cs.BonesPerMesh,
-                   Es = Ps ? Us : gs,
-                   Os = Math.max(ts - Es, 0);
-                 (os > Os || Ps && 3 * os > ts) && (Ws.add(ss.skeleton), ks.e.Warn(`Skeleton "${ss.skeleton.name}": ${ss.skeleton.bones.length} bones stored as vertex uniforms use ${os} of ~${Os} usable uniform vectors${Ps?" (multiview)":""} on a device reporting ${ts}. This can e … [truncated]
-               }
-             }
-           }
-         } else Cs.NUM_BONE_INFLUENCERS = 0, Cs.BonesPerMesh = 0, void 0 !== Cs.BONETEXTURE && (Cs.BONETEXTURE = !1)
-       }(ss, Cs), Es && function(ss, Cs) {
-         const ts = ss.morphTargetManager;
- ... (76 more removed lines; see GitHub link above)
+           }), void 0, void 0, !1, ((bb, Lb) => {
+             Qb && Qb("LoadScript Error", Lb)
+           }))
```

#### 62. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2180-L2228` → after: `L282-L320`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R282) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L282-L320)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L282-L320) · [Before (L2180-L2228)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2180-L2228)

```diff
-       Cs.PREPASS != ks && (Cs.markAsUnprocessed(), Cs.markAsImageProcessingDirty())
-     }
- 
-     function Is(ss, Cs, ts, ks) {
-       let os = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : null,
-         Es = arguments.length > 5 && void 0 !== arguments[5] && arguments[5],
-         Ps = arguments.length > 6 && void 0 !== arguments[6] && arguments[6],
-         Os = arguments.length > 7 && void 0 !== arguments[7] && arguments[7],
-         zs = arguments.length > 8 && void 0 !== arguments[8] && arguments[8],
-         hs = arguments.length > 9 && void 0 !== arguments[9] && arguments[9];
-       os && os.push("Light" + ss), Es || (Cs.push("vLightData" + ss, "vLightDiffuse" + ss, "vLightSpecular" + ss, "vLightDirection" + ss, "vLightWidth" + ss, "vLightHeight" + ss, "vLightFalloff" + ss, "vLightGround" + ss, "vSliceData" + ss, "vSliceRanges" + ss, "lightMatrix" + ss … [truncated]
-     }
- 
-     function Ys(ss, Cs, ts) {
-       const ks = ["vReflectionMicrosurfaceInfos", "vReflectionDominantDirection", "reflectionMatrix", "vReflectionInfos", "vReflectionPosition", "vReflectionSize", "vReflectionColor", "vReflectionFilteringInfo"];
-       ts && ks.push("vSphericalX", "vSphericalY", "vSphericalZ", "vSphericalXX_ZZ", "vSphericalYY_ZZ", "vSphericalZZ", "vSphericalXY", "vSphericalYZ", "vSphericalZX", "vSphericalL00", "vSphericalL1_1", "vSphericalL10", "vSphericalL11", "vSphericalL2_2", "vSphericalL2_1", "vSpheri … [truncated]
- ... (33 more removed lines; see GitHub link above)
+       static _LoadScriptWeb(bb, Lb, Qb, Yb) {
+         let Vb = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
+         if ("function" === typeof importScripts) {
+           try {
+             importScripts(bb), Lb && Lb()
+           } catch (fb) {
+             Qb?.(`Unable to load script '${bb}' in worker`, fb)
+           }
+           return
+         }
+         if (!(0, Hb.g)()) return void Qb?.(`Cannot load script '${bb}' outside of a window or a worker`);
+         const Sb = document.getElementsByTagName("head")[0],
+           rb = document.createElement("script");
+         Vb ? (rb.setAttribute("type", "module"), rb.innerText = bb) : (rb.setAttribute("type", "text/javascript"), rb.setAttribute("src", bb)), Yb && (rb.id = Yb), rb.onload = () => {
+           Lb && Lb()
+         }, rb.onerror = Lb => {
+ ... (23 more added lines; see GitHub link above)
```

#### 63. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2230-L2231` → after: `L322-L323`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R322) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L322-L323)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L322-L323) · [Before (L2230-L2231)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2230-L2231)

```diff
-       getEffect() {
-         return this._storeEffectOnSubMeshes ? this._activeEffect : super.getEffect()
+       static ReadFile(bb, Lb, Qb, Yb, Vb) {
+         return (0, wb.o)(bb, Lb, Qb, Yb, Vb)
```

#### 64. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2233-L2234` → after: `L325-L327`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R325) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L325-L327)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L325-L327) · [Before (L2233-L2234)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2233-L2234)

```diff
-       isReady(ss, Cs) {
-         return !!ss && (!this._storeEffectOnSubMeshes || (!ss.sK || 0 === ss.sK.length || this.isReadyForSubMesh(ss, ss.sK[0], Cs)))
+       static FileAsURL(bb) {
+         const Lb = new Blob([bb]);
+         return window.URL.createObjectURL(Lb)
```

#### 65. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2236-L2238` → after: `L329-L331`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R329) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L329-L331)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L329-L331) · [Before (L2236-L2238)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2236-L2238)

```diff
-       _isReadyForSubMesh(ss) {
-         const Cs = ss.materialDefines;
-         return !(this.checkReadyOnEveryCall || !ss.effect || !Cs || Cs._renderId !== this.JY().getRenderId())
+       static Format(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
+         return bb.toFixed(Lb)
```

#### 66. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2240-L2241` → after: `L333-L334`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R333) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L333-L334)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L333-L334) · [Before (L2240-L2241)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2240-L2241)

```diff
-       bindOnlyWorldMatrix(ss) {
-         this._activeEffect.setMatrix("world", ss)
+       static DeepCopy(bb, Lb, Qb, Yb) {
+         rb.d.DeepCopy(bb, Lb, Qb, Yb)
```

#### 67. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2243-L2244` → after: `L336-L339`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R336) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L336-L339)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L336-L339) · [Before (L2243-L2244)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2243-L2244)

```diff
-       bindOnlyNormalMatrix(ss) {
-         this._activeEffect.setMatrix("normalMatrix", ss)
+       static IsEmpty(bb) {
+         for (const Lb in bb)
+           if (Object.prototype.hasOwnProperty.call(bb, Lb)) return !1;
+         return !0
```

#### 68. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2246-L2247` → after: `L341-L348`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R341) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L341-L348)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L341-L348) · [Before (L2246-L2247)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2246-L2247)

```diff
-       bind(ss, Cs) {
-         Cs && this.bindForSubMesh(ss, Cs, Cs.sK[0])
+       static RegisterTopRootEvents(bb, Lb) {
+         for (let Yb = 0; Yb < Lb.length; Yb++) {
+           const Vb = Lb[Yb];
+           bb.addEventListener(Vb.name, Vb.handler, !1);
+           try {
+             window.parent && window.parent.addEventListener(Vb.name, Vb.handler, !1)
+           } catch (Qb) {}
+         }
```

#### 69. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2249-L2252` → after: `L350-L357`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R350) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L350-L357)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L350-L357) · [Before (L2249-L2252)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2249-L2252)

```diff
-       _afterBind(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           ts = arguments.length > 2 ? arguments[2] : void 0;
-         super._afterBind(ss, Cs, ts), this.JY()._cachedEffect = Cs, ts ? ts._drawWrapper._forceRebindOnNextCall = !1 : this._drawWrapper._forceRebindOnNextCall = !1
+       static UnregisterTopRootEvents(bb, Lb) {
+         for (let Yb = 0; Yb < Lb.length; Yb++) {
+           const Vb = Lb[Yb];
+           bb.removeEventListener(Vb.name, Vb.handler);
+           try {
+             bb.parent && bb.parent.removeEventListener(Vb.name, Vb.handler)
+           } catch (Qb) {}
+         }
```

#### 70. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2254-L2256` → after: `L359-L360`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R359) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L359-L360)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L359-L360) · [Before (L2254-L2256)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2254-L2256)

```diff
-       _mustRebind(ss, Cs, ts) {
-         let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1;
-         return ts._drawWrapper._forceRebindOnNextCall || ss.isCachedMaterialInvalid(this, Cs, ks)
+       static async DumpFramebuffer(bb, Lb, Qb, Yb) {
+         throw (0, mb.h)("DumpTools")
```

#### 71. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2258-L2259` → after: `L362-L363`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R362) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L362-L363)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L362-L363) · [Before (L2258-L2259)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2258-L2259)

```diff
-       dispose(ss, Cs, ts) {
-         this._activeEffect = void 0, super.dispose(ss, Cs, ts)
+       static DumpData(bb, Lb, Qb, Yb) {
+         throw (0, mb.h)("DumpTools")
```

#### 72. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2261-L2295` → after: `L365-L366`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R365) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L365-L366)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L365-L366) · [Before (L2261-L2295)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2261-L2295)

```diff
-     }
-   },
-   43913: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => Es,
-       g: () => os
-     });
-     const ks = new WeakMap;
- 
-     function os(ss) {
-       const Cs = ss.getVertexBuffers();
-       if (!Cs) return null;
-       let ts = ks.get(ss);
-       if (ts) {
-         let ss = !1;
-         for (const ks in Cs)
- ... (19 more removed lines; see GitHub link above)
+       static async DumpDataAsync(bb, Lb, Qb) {
+         throw (0, mb.h)("DumpTools")
```

#### 73. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2297-L2325` → after: `L368-L393`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R368) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L368-L393)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L368-L393) · [Before (L2297-L2325)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2297-L2325)

```diff
-       return ts
-     }
- 
-     function Es(ss, Cs) {
-       Cs.forEach(((Cs, ts) => {
-         const ks = `vp_${ts}_info`;
-         ss.setFloat4(ks, Cs.offset, Cs.stride, Cs.type, Cs.normalized ? 1 : 0)
-       }))
-     }
-   },
-   43872: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       e: () => Os,
-       f: () => zs
-     });
-     var ks = ts(43585),
- ... (13 more removed lines; see GitHub link above)
+       static _IsOffScreenCanvas(bb) {
+         return void 0 !== bb.convertToBlob
+       }
+       static ToBlob(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           Vb = arguments.length > 3 ? arguments[3] : void 0;
+         Yb._IsOffScreenCanvas(bb) || bb.toBlob || (bb.toBlob = function(bb, Lb, Qb) {
+           setTimeout((() => {
+             const Yb = atob(this.toDataURL(Lb, Qb).split(",")[1]),
+               Vb = Yb.length,
+               Hb = new Uint8Array(Vb);
+             for (let bb = 0; bb < Vb; bb++) Hb[bb] = Yb.charCodeAt(bb);
+             bb(new Blob([Hb]))
+           }))
+         }), Yb._IsOffScreenCanvas(bb) ? bb.convertToBlob({
+           type: Qb,
+ ... (10 more added lines; see GitHub link above)
```

#### 74. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2328-L2333` → after: `L405-L423`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R405) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L405-L423)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L405-L423) · [Before (L2328-L2333)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2328-L2333)

```diff
-         static extractMinAndMax(ss, Cs, ts, ks, os, Es) {
-           for (let Ps = Cs, Os = Cs * ks; Ps < Cs + ts; Ps++, Os += ks) {
-             const Cs = ss[Os],
-               ts = ss[Os + 1],
-               ks = ss[Os + 2];
-             os.minimizeInPlaceFromFloats(Cs, ts, ks), Es.maximizeInPlaceFromFloats(Cs, ts, ks)
+       }
+       static EncodeScreenshotCanvasData(bb, Lb) {
+         let Qb = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "image/png",
+           Vb = arguments.length > 3 ? arguments[3] : void 0,
+           Hb = arguments.length > 4 ? arguments[4] : void 0;
+         if ("string" !== typeof Vb && Lb) {
+           if (Lb) {
+             if (Yb._IsOffScreenCanvas(bb)) return void bb.convertToBlob({
+               type: Qb,
+               quality: Hb
+             }).then((bb => {
+               const Qb = new FileReader;
+               Qb.readAsDataURL(bb), Qb.onloadend = () => {
+                 const bb = Qb.result;
+                 Lb(bb)
+               }
+ ... (3 more added lines; see GitHub link above)
```

#### 75. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2335-L2377` → after: `L425-L427`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R425) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L425-L427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L425-L427) · [Before (L2335-L2377)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2335-L2377)

```diff
-         }
-       }, (() => {
-         const Ps = "function" === typeof Symbol && Symbol.metadata ? Object.create(null) : void 0;
-         Cs = [Es.d.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0]) && !Array.isArray(arguments.length <= 1 ? void 0 : arguments[1])
-         }))], ts = [Es.d.filter((function() {
-           return !Array.isArray(arguments.length <= 0 ? void 0 : arguments[0])
-         }))], (0, ks.h)(ss, null, Cs, {
-           kind: "method",
-           name: "extractMinAndMaxIndexed",
-           static: !0,
-           private: !1,
-           access: {
-             has: ss => "extractMinAndMaxIndexed" in ss,
-             get: ss => ss.extractMinAndMaxIndexed
-           },
- ... (27 more removed lines; see GitHub link above)
+         } else this.ToBlob(bb, (function(bb) {
+           bb && Yb.DownloadBlob(bb, Vb), Lb && Lb("")
+         }), Qb, Hb)
```

#### 76. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2379-L2388` → after: `L429-L435`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R429) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L429-L435)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L429-L435) · [Before (L2379-L2388)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2379-L2388)

```diff
-     }
- 
-     function zs(ss, Cs, ts) {
-       let ks = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null,
-         Es = arguments.length > 4 ? arguments[4] : void 0;
-       const Os = new os.r(Number.MAX_VALUE, Number.MAX_VALUE, Number.MAX_VALUE),
-         zs = new os.r(-Number.MAX_VALUE, -Number.MAX_VALUE, -Number.MAX_VALUE);
-       return Es || (Es = 3), Ps.extractMinAndMax(ss, Cs, ts, Es, Os, zs), ks && (Os.x -= Os.x * ks.x + ks.y, Os.y -= Os.y * ks.x + ks.y, Os.z -= Os.z * ks.x + ks.y, zs.x += zs.x * ks.x + ks.y, zs.y += zs.y * ks.x + ks.y, zs.z += zs.z * ks.x + ks.y), {
-         minimum: Os,
-         maximum: zs
+       static Download(bb, Lb) {
+         if ("undefined" === typeof URL) return;
+         const Qb = window.URL.createObjectURL(bb),
+           Yb = document.createElement("a");
+         document.body.appendChild(Yb), Yb.style.display = "none", Yb.href = Qb, Yb.download = Lb, Yb.addEventListener("click", (() => {
+           Yb.parentElement && Yb.parentElement.removeChild(Yb)
+         })), Yb.click(), window.URL.revokeObjectURL(Qb)
```

#### 77. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2390-L2405` → after: `L437-L438`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R437) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L437-L438)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L437-L438) · [Before (L2390-L2405)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2390-L2405)

```diff
-     }
-   },
-   43852: (ss, Cs, ts) => {
-     ts.d(Cs, {
-       d: () => ps
-     });
-     var ks, os = ts(43716),
-       Es = ts(43856),
-       Ps = ts(43860),
-       Os = ts(43872),
-       zs = ts(43875),
-       hs = ts(43468);
-     class ps {
-       get materialDefines() {
-         const ss = this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.defines : this._getDrawWrapper()?.defines;
-         return "string" === typeof ss ? null : ss
+       static BackCompatCameraNoPreventDefault(bb) {
+         return "boolean" === typeof bb[0] ? bb[0] : "boolean" === typeof bb[1] && bb[1]
```

#### 78. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2407-L2408` → after: `L440-L441`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R440) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L440-L441)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L440-L441) · [Before (L2407-L2408)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2407-L2408)

```diff
-       set materialDefines(ss) {
-         (this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)).defines = ss
+       static CreateScreenshot(bb, Lb, Qb, Yb) {
+         throw (0, mb.h)("ScreenshotTools")
```

#### 79. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2410-L2414` → after: `L443-L444`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R443) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L443-L444)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L443-L444) · [Before (L2410-L2414)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2410-L2414)

```diff
-       _getDrawWrapper(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         ss = ss ?? this._engine.currentRenderPassId;
-         let ts = this._drawWrappers[ss];
-         return !ts && Cs && (this._drawWrappers[ss] = ts = new zs.e(this._mesh.JY().zH())), ts
+       static async CreateScreenshotAsync(bb, Lb, Qb) {
+         throw (0, mb.h)("ScreenshotTools")
```

#### 80. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2416-L2418` → after: `L446-L447`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R446) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L446-L447)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L446-L447) · [Before (L2416-L2418)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2416-L2418)

```diff
-       _removeDrawWrapper(ss) {
-         let Cs = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
-         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && this._drawWrappers[ss]?.dispose(Cs), this._drawWrappers[ss] = void 0
+       static CreateScreenshotUsingRenderTarget(bb, Lb, Qb, Yb) {
+         throw (0, mb.h)("ScreenshotTools")
```

#### 81. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2420-L2421` → after: `L449-L450`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R449) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L449-L450)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L449-L450) · [Before (L2420-L2421)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2420-L2421)

```diff
-       get effect() {
-         return this._mainDrawWrapperOverride ? this._mainDrawWrapperOverride.effect : this._getDrawWrapper()?.effect ?? null
+       static async CreateScreenshotUsingRenderTargetAsync(bb, Lb, Qb) {
+         throw (0, mb.h)("ScreenshotTools")
```

#### 82. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2423-L2424` → after: `L452-L453`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R452) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L452-L453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L452-L453) · [Before (L2423-L2424)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2423-L2424)

```diff
-       get _drawWrapper() {
-         return this._mainDrawWrapperOverride ?? this._getDrawWrapper(void 0, !0)
+       static RandomId() {
+         return (0, Tb.b)()
```

#### 83. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2426-L2427` → after: `L455-L456`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R455) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L455-L456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L455-L456) · [Before (L2426-L2427)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2426-L2427)

```diff
-       get _drawWrapperOverride() {
-         return this._mainDrawWrapperOverride
+       static IsBase64(bb) {
+         return (0, wb.g)(bb)
```

#### 84. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2429-L2430` → after: `L458-L459`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R458) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L458-L459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L458-L459) · [Before (L2429-L2430)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2429-L2430)

```diff
-       _setMainDrawWrapperOverride(ss) {
-         this._mainDrawWrapperOverride = ss
+       static DecodeBase64(bb) {
+         return (0, wb.b)(bb)
```

#### 85. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2432-L2437` → after: `L461-L462`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R461) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L461-L462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L461-L462) · [Before (L2432-L2437)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2432-L2437)

```diff
-       setEffect(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
-           ts = arguments.length > 2 ? arguments[2] : void 0,
-           ks = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
-         const os = this._drawWrapper;
-         os.setEffect(ss, Cs, ks), void 0 !== ts && (os.materialContext = ts), ss || (os.defines = null, os.materialContext = void 0)
+       static get errorsCount() {
+         return Sb.d.errorsCount
```

#### 86. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2439-L2445` → after: `L464-L465`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R464) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L464-L465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L464-L465) · [Before (L2439-L2445)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2439-L2445)

```diff
-       resetDrawCache(ss) {
-         let Cs = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
-         if (this._drawWrappers) {
-           if (void 0 !== ss) return void this._removeDrawWrapper(ss, !0, Cs);
-           for (const ss of this._drawWrappers) ss?.dispose(Cs)
-         }
-         this._drawWrappers = []
+       static Log(bb) {
+         Sb.d.Log(bb)
```

#### 87. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2447-L2448` → after: `L467-L468`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R467) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L467-L468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L467-L468) · [Before (L2447-L2448)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2447-L2448)

```diff
-       static AddToMesh(ss, Cs, ts, ks, os, Es, Ps) {
-         return new ps(ss, Cs, ts, ks, os, Es, Ps, !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7])
+       static Warn(bb) {
+         Sb.d.Warn(bb)
```

#### 88. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2450-L2453` → after: `L470-L471`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R470) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L470-L471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L470-L471) · [Before (L2450-L2453)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2450-L2453)

```diff
-       constructor(ss, Cs, ts, ks, os, Es, Ps) {
-         let Os = !(arguments.length > 7 && void 0 !== arguments[7]) || arguments[7],
-           zs = !(arguments.length > 8 && void 0 !== arguments[8]) || arguments[8];
-         this.materialIndex = ss, this.verticesStart = Cs, this.verticesCount = ts, this.indexStart = ks, this.indexCount = os, this._mainDrawWrapperOverride = null, this._linesIndexCount = 0, this._linesIndexBuffer = null, this._lastColliderWorldVertices = null, this._lastCollide … [truncated]
+       static Error(bb) {
+         Sb.d.Error(bb)
```

#### 89. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2455-L2456` → after: `L473-L474`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R473) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L473-L474)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L473-L474) · [Before (L2455-L2456)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2455-L2456)

```diff
-       get IsGlobal() {
-         return 0 === this.verticesStart && this.verticesCount === this._mesh.getTotalVertices() && 0 === this.indexStart && this.indexCount === this._mesh.getTotalIndices()
+       static get LogCache() {
+         return Sb.d.LogCache
```

#### 90. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2458-L2459` → after: `L476-L477`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R476) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L476-L477)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L476-L477) · [Before (L2458-L2459)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2458-L2459)

```diff
-       P_() {
-         return this.IsGlobal || this._mesh.hasThinInstances ? this._mesh.P_() : this._boundingInfo
+       static ClearLogCache() {
+         Sb.d.ClearLogCache()
```

#### 91. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2461-L2462` → after: `L479-L480`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R479) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L479-L480)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L479-L480) · [Before (L2461-L2462)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2461-L2462)

```diff
-       setBoundingInfo(ss) {
-         return this._boundingInfo = ss, this
+       static set LogLevels(bb) {
+         Sb.d.LogLevels = bb
```

#### 92. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2464-L2465` → after: `L482-L483`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R482) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L482-L483)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L482-L483) · [Before (L2464-L2465)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2464-L2465)

```diff
-       getMesh() {
-         return this._mesh
+       static set PerformanceLogLevel(bb) {
+         (bb & Yb.PerformanceUserMarkLogLevel) !== Yb.PerformanceUserMarkLogLevel ? (bb & Yb.PerformanceConsoleLogLevel) !== Yb.PerformanceConsoleLogLevel ? (Yb.StartPerformanceCounter = Yb._StartPerformanceCounterDisabled, Yb.EndPerformanceCounter = Yb._EndPerformanceCounterDisab … [truncated]
```

#### 93. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2467-L2468` → after: `L485-L493`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R485) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L485-L493)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L485-L493) · [Before (L2467-L2468)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2467-L2468)

```diff
-       getRenderingMesh() {
-         return this._renderingMesh
+       static _StartPerformanceCounterDisabled(bb, Lb) {}
+       static _EndPerformanceCounterDisabled(bb, Lb) {}
+       static _StartUserMark(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         if (!Yb._Performance) {
+           if (!(0, Hb.g)()) return;
+           Yb._Performance = window.performance
+         }
+         Lb && Yb._Performance.mark && Yb._Performance.mark(bb + "-Begin")
```

#### 94. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2470-L2471` → after: `L495-L496`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R495) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L495-L496)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L495-L496) · [Before (L2470-L2471)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2470-L2471)

```diff
-       getReplacementMesh() {
-         return this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null
+       static _EndUserMark(bb) {
+         (!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && Yb._Performance.mark && (Yb._Performance.mark(bb + "-End"), Yb._Performance.measure(bb, bb + "-Begin", bb + "-End"))
```

#### 95. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2473-L2475` → after: `L498-L500`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R498) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L498-L500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L498-L500) · [Before (L2473-L2475)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2473-L2475)

```diff
-       getEffectiveMesh() {
-         const ss = this._mesh._internalAbstractMeshDataInfo._actAsRegularMesh ? this._mesh : null;
-         return ss || this._renderingMesh
+       static _StartPerformanceConsole(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         Lb && (Yb._StartUserMark(bb, Lb), console.time && console.time(bb))
```

#### 96. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2477-L2485` → after: `L502-L504`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R502) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L502-L504)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L502-L504) · [Before (L2477-L2485)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2477-L2485)

```diff
-       qH() {
-         let ss = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
-         const Cs = this._renderingMesh.getMaterialForRenderPass(this._engine.currentRenderPassId) ?? this._renderingMesh.material;
-         if (!Cs) return ss && this._mesh.JY()._hasDefaultMaterial ? this._mesh.JY().defaultMaterial : null;
-         if (this._isMultiMaterial(Cs)) {
-           const ss = Cs.getSubMaterial(this.materialIndex);
-           return this._currentMaterial !== ss && (this._currentMaterial = ss, this.resetDrawCache()), ss
-         }
-         return Cs
+       static _EndPerformanceConsole(bb) {
+         let Lb = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
+         Lb && (Yb._EndUserMark(bb, Lb), console.timeEnd(bb))
```

#### 97. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2487-L2500` → after: `L506-L511`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R506) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L506-L511)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L506-L511) · [Before (L2487-L2500)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2487-L2500)

```diff
-       _isMultiMaterial(ss) {
-         return void 0 !== ss.getSubMaterial
-       }
-       refreshBoundingInfo() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
-         if (this._lastColliderWorldVertices = null, this.IsGlobal || !this._renderingMesh || !this._renderingMesh.geometry) return this;
-         if (ss || (ss = this._renderingMesh.getVerticesData(os.m.PositionKind)), !ss) return this._boundingInfo = this._mesh.P_(), this;
-         const Cs = this._renderingMesh.DOs();
-         let ts;
-         if (0 === this.indexStart && this.indexCount === Cs.length) {
-           const ss = this._renderingMesh.P_();
-           ts = {
-             minimum: ss.minimum.clone(),
-             maximum: ss.maximum.clone()
+       static _StartMarkNative(bb) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.startPerformanceCounter)
+           if (Yb._NativePerformanceCounterHandles.has(bb)) Yb.Warn(`Performance counter with name ${bb} is already started.`);
+           else {
+             const Lb = _native.startPerformanceCounter(bb);
+             Yb._NativePerformanceCounterHandles.set(bb, Lb)
```

#### 98. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2566-L2572` → after: `L514-L517`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R514) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L514-L517)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L514-L517) · [Before (L2566-L2572)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2566-L2572)

```diff
-       _intersectUnIndexedLines(ss, Cs, ts, ks, os) {
-         let Ps = null;
-         for (let Os = this.verticesStart; Os < this.verticesStart + this.verticesCount; Os += 2) {
-           const ts = Cs[Os],
-             zs = Cs[Os + 1],
-             hs = ss.intersectionSegment(ts, zs, ks);
-           if (!(hs < 0) && ((os || !Ps || hs < Ps.distance) && (Ps = new Es.e(null, null, hs), Ps.faceId = Os / 2, os))) break
+       static _EndMarkNative(bb) {
+         if ((!(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1]) && _native?.endPerformanceCounter) {
+           const Lb = Yb._NativePerformanceCounterHandles.get(bb);
+           Lb ? (_native.endPerformanceCounter(Lb), Yb._NativePerformanceCounterHandles.delete(bb)) : Yb.Warn(`Performance counter with name ${bb} was not started.`)
```

#### 99. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2576-L2596` → after: `L520-L529`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R520) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L520-L529)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L520-L529) · [Before (L2576-L2596)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2576-L2596)

```diff
-       _intersectTriangles(ss, Cs, ts, ks, os, Es, Ps) {
-         let Os = null,
-           zs = -1;
-         for (let hs = this.indexStart; hs < this.indexStart + this.indexCount - (3 - ks); hs += ks) {
-           zs++;
-           const ks = ts[hs],
-             ps = ts[hs + 1],
-             xs = ts[hs + 2];
-           if (os && 4294967295 === xs) {
-             hs += 2;
-             continue
-           }
-           const Ds = Cs[ks],
-             qs = Cs[ps],
-             fs = Cs[xs];
-           if (!Ds || !qs || !fs) continue;
- ... (5 more removed lines; see GitHub link above)
+       static get Now() {
+         return fb.b.Now
+       }
+       static GetClassName(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qb = null;
+         if (!Lb && bb.getClassName) Qb = bb.getClassName();
+         else {
+           if (bb instanceof Object) {
+             Qb = (Lb ? bb : Object.getPrototypeOf(bb)).constructor.__bjsclassName__
```

#### 100. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2601-L2611` → after: `L535-L548`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R535) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L535-L548)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L535-L548) · [Before (L2601-L2611)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2601-L2611)

```diff
-       _intersectUnIndexedTriangles(ss, Cs, ts, ks, os) {
-         let Es = null;
-         for (let Ps = this.verticesStart; Ps < this.verticesStart + this.verticesCount; Ps += 3) {
-           const ts = Cs[Ps],
-             Os = Cs[Ps + 1],
-             zs = Cs[Ps + 2];
-           if (os && !os(ts, Os, zs, ss, -1, -1, -1)) continue;
-           const hs = ss.intersectsTriangle(ts, Os, zs);
-           if (hs) {
-             if (hs.distance < 0) continue;
-             if ((ks || !Es || hs.distance < Es.distance) && (Es = hs, Es.faceId = Ps / 3, ks)) break
+       static First(bb, Lb) {
+         for (const Qb of bb)
+           if (Lb(Qb)) return Qb;
+         return null
+       }
+       static getFullClassName(bb) {
+         let Lb = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
+           Qb = null,
+           Yb = null;
+         if (!Lb && bb.getClassName) Qb = bb.getClassName();
+         else {
+           if (bb instanceof Object) {
+             const Vb = Lb ? bb : Object.getPrototypeOf(bb);
+             Qb = Vb.constructor.__bjsclassName__, Yb = Vb.constructor.__bjsmoduleName__
```

#### 101. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2614` → after: `L552`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R552) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L552)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L552) · [Before (L2614)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2614)

```diff
-         return Es
+         return Qb ? (null != Yb ? Yb + "." : "") + Qb : null
```

#### 102. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2616-L2617` → after: `L554-L559`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R554) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L554-L559)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L554-L559) · [Before (L2616-L2617)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2616-L2617)

```diff
-       _rebuild() {
-         this._linesIndexBuffer && (this._linesIndexBuffer = null)
+       static async DelayAsync(bb) {
+         await new Promise((Lb => {
+           setTimeout((() => {
+             Lb()
+           }), bb)
+         }))
```

#### 103. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2619-L2626` → after: `L561-L562`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R561) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L561-L562)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L561-L562) · [Before (L2619-L2626)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2619-L2626)

```diff
-       clone(ss, Cs) {
-         const ts = new ps(this.materialIndex, this.verticesStart, this.verticesCount, this.indexStart, this.indexCount, ss, Cs, !1);
-         if (!this.IsGlobal) {
-           const ss = this.P_();
-           if (!ss) return ts;
-           ts._boundingInfo = new Ps.b(ss.minimum, ss.maximum)
-         }
-         return ts
+       static IsSafari() {
+         return !!(0, Hb.f)() && /^((?!chrome|android).)*safari/i.test(navigator.userAgent)
```

#### 104. `bundles/bloxd.io/chunks/js/323.js` (Changed code · before: `L2628-L2646` → after: `L564-L568`)

- **Links**: [Diff Hunk](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3R564) · [File Diff](https://github.com/imu31465/Bloxd-Build-Monitor/compare/24ebba91819cfc8d2502484e3f6d0d0f34e82712...build/bloxd.io/c6caxy.bad429cd#diff-dc0c13ed72ed7128d86f6785943c7ad7c18d908dc765370cd764dcf9951e23c3) · [After (L564-L568)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/build/bloxd.io/c6caxy.bad429cd/bundles/bloxd.io/chunks/js/323.js#L564-L568) · [Before (L2628-L2646)](https://github.com/imu31465/Bloxd-Build-Monitor/blob/24ebba91819cfc8d2502484e3f6d0d0f34e82712/bundles/bloxd.io/chunks/js/323.js#L2628-L2646)

```diff
-       dispose() {
-         let ss = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
-         this._linesIndexBuffer && (this._mesh.JY().zH()._releaseBuffer(this._linesIndexBuffer), this._linesIndexBuffer = null);
-         const Cs = this._mesh.sK.indexOf(this);
-         this._mesh.sK.splice(Cs, 1), this.resetDrawCache(void 0, ss)
-       }
-       getClassName() {
-         return "SubMesh"
-       }
-       static CreateFromIndices(ss, Cs, ts, ks, os) {
-         let Es = !(arguments.length > 5 && void 0 !== arguments[5]) || arguments[5],
-           Ps = Number.MAX_VALUE,
-           Os = -Number.MAX_VALUE;
-         const zs = (os || ks).DOs();
-         for (let hs = Cs; hs < Cs + ts; hs++) {
-           const ss = zs[hs];
- ... (3 more removed lines; see GitHub link above)
+     }
+ 
+     function ab(bb, Lb) {
+       return Qb => {
+         Qb.__bjsclassName__ = bb, Qb.__bjsmoduleName__ = null != Lb ? Lb : null
```
